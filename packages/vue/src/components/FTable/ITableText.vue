<script setup lang="ts" generic="T, K extends keyof T">
import {
    type EffectScope,
    computed,
    effectScope,
    nextTick,
    onScopeDispose,
    ref,
    useTemplateRef,
    watch,
    watchEffect,
} from "vue";
import {
    type ValidationResult,
    type ValidityEvent,
    type ValidityNativeEvent,
    ElementIdService,
    ValidationService,
    assertRef,
} from "@fkui/logic";
import { useElementHover, useEventListener, useFocusWithin } from "@vueuse/core";
import { IPopupError } from "../../internal-components";
import { type ComponentValidityEvent } from "../../types";
import { dispatchComponentValidityEvent } from "../../utils";
import { isColumnTypeNumber } from "./columns/helpers";
import { inputFieldConfig } from "./input-fields-config";
import { addInputValidators } from "./input-validators";
import { isAlphanumeric } from "./is-alphanumeric";
import { isVisible } from "./is-visible";
import { type PopupError } from "./popup-error";
import { punycodeToUnicode } from "./punycode-to-unicode";
import { useStartStopEdit } from "./start-stop-edit";
import { type NormalizedTableColumnNumber, type NormalizedTableColumnText } from "./table-column";

interface ValidationFacade {
    validateElement(element: string | Element | null): Promise<ValidationResult>;
    dispatchComponentValidityEvent: (element: Element, detail: ComponentValidityEvent) => void;
}

const {
    row,
    column,
    activeErrorAnchor = undefined,
} = defineProps<{
    row: T;
    column: NormalizedTableColumnText<T, K> | NormalizedTableColumnNumber<T, K>;
    activeErrorAnchor?: HTMLElement;
}>();

const emit = defineEmits<{
    onError: [error: PopupError];
    closeError: [error: PopupError];
}>();

const viewValue = ref("");
const inEdit = ref(false);
const cellId = ElementIdService.generateElementId();
const inputId = ElementIdService.generateElementId();

const validity = ref<Pick<ValidityEvent, "isValid" | "validationMessage" | "validityMode">>({
    isValid: true,
    validationMessage: "",
    validityMode: "INITIAL",
});

let validationFacade: ValidationFacade = {
    validateElement: () => Promise.resolve({ isValid: true, error: "", isSubmitted: false, isTouched: false }),
    dispatchComponentValidityEvent: () => undefined,
};

const hasError = computed(() => validity.value.validityMode === "ERROR");
const viewModeAriaInvalid = computed(() => (!inEdit.value && hasError.value ? true : undefined));
const viewModeErrorMessage = computed(() =>
    !inEdit.value && hasError.value ? validity.value.validationMessage : undefined,
);
let initialValidity = { ...validity.value };

const divClasses = computed(() => {
    return {
        "table-ng__editable": true,
        "table-ng__editable__numeric": column.tnum,
    };
});

const wrapperClasses = computed(() => {
    return {
        "table-ng__cell": true,
        "table-ng__cell--text": true,
        "table-ng__cell--valid": !hasError.value,
        "table-ng__cell--error": hasError.value,
        "table-ng__cell--align-left": column.align === "left",
        "table-ng__cell--align-right": column.align === "right",
    };
});

const staticClasses = computed(() => {
    return {
        "table-ng__cell": true,
        "table-ng__cell--static": true,
        "table-ng__cell--align-left": column.align === "left",
        "table-ng__cell--align-right": column.align === "right",
        "table-ng__cell--numeric": column.tnum,
    };
});

const inputClasses = computed(() => {
    return {
        "table-ng__textedit": true,
    };
});

const ariaLabel = computed(() => {
    let value = column.label(row);

    if (hasError.value) {
        value += ` ${validity.value.validationMessage}`;
    }

    return value.length > 0 ? value : undefined;
});

const columnAttributes = computed(() => {
    if (column.attributes && typeof column.attributes === "function") {
        return column.attributes(row);
    }
    return column.attributes;
});

const configAttributes = computed(() => {
    let decimals: number | undefined = undefined;

    if (isColumnTypeNumber(column)) {
        decimals = column.decimals;
    }
    return inputFieldConfig[column.type].attributes({ decimals });
});

const visible = computed((): boolean => isVisible(column.visible, row));

const tdElement = useTemplateRef("td");
const inputElement = useTemplateRef("input");
const arrowAnchorElement = useTemplateRef("arrowAnchor");
const { stopEdit } = useStartStopEdit();
const isHovered = useElementHover(tdElement, { delayEnter: 200 });
const { focused } = useFocusWithin(tdElement);

const openPopupError = computed(() => {
    if (!tdElement.value) {
        return false;
    }
    return tdElement.value === activeErrorAnchor;
});

let initialViewValue = "";
let pendingStopEditReason: "enter" | "tab" | "shift-tab" | null = null;

function setUpValidation(el: HTMLInputElement): void {
    addInputValidators(el, column.type);
    ValidationService.addValidatorsToElement(el, column.validation);

    validationFacade = {
        validateElement: (el) => ValidationService.validateElement(el),
        dispatchComponentValidityEvent,
    };
}

function setUpFakeValidation(el: HTMLInputElement): void {
    assertRef(inputElement);
    const input = inputElement.value;

    function emitFakeValidity(nativeEvent: ValidityNativeEvent): void {
        // Removing a focused input fires blur after the input is gone.
        if (inputElement.value !== input) {
            return;
        }

        const fakeEvent = new CustomEvent<ValidityEvent>("validity", {
            detail: {
                isValid: true,
                nativeEvent,
                validityMode: "INITIAL",
                validationMessage: "",
                target: input,
                elementId: String(input.id),
            },
        });

        onValidity(fakeEvent);
    }

    const nativeEvents: ValidityNativeEvent[] = ["change", "blur"];

    for (const nativeEvent of nativeEvents) {
        useEventListener(el, nativeEvent, () => {
            emitFakeValidity(nativeEvent);
        });
    }

    validationFacade = {
        validateElement: () => {
            emitFakeValidity("validate");
            return Promise.resolve({
                isValid: true,
                error: "",
                isSubmitted: false,
                isTouched: false,
            });
        },
        dispatchComponentValidityEvent: () => undefined,
    };

    useEventListener(el, "input", onPendingValidity);
    useEventListener(el, "component-validity", (e) => {
        e.stopPropagation();
    });
}

let fakeValidationScope: EffectScope | undefined;

onScopeDispose(() => {
    fakeValidationScope?.stop();
});

// The input only exists while `column.editable(row)` is true, so it can appear (or be recreated) after mount.
watch(
    inputElement,
    (el) => {
        fakeValidationScope?.stop();
        fakeValidationScope = undefined;

        if (!el) {
            return;
        }

        viewValue.value = fromColumnValue();

        if (column.hasValidation) {
            setUpValidation(el);
        } else {
            fakeValidationScope = effectScope();
            fakeValidationScope.run(() => {
                setUpFakeValidation(el);
            });
        }

        // wait for .value to be set before validation
        void nextTick().then(() => validationFacade.validateElement(el));
    },
    { flush: "post" },
);

watch(
    () => column.value(row),
    () => {
        if (!inEdit.value) {
            viewValue.value = fromColumnValue();
        }
    },
);

watchEffect(() => {
    if (hasError.value) {
        emit("onError", {
            anchor: tdElement.value ?? undefined,
            arrowAnchor: arrowAnchorElement.value ?? undefined,
            message: validity.value.validationMessage,
            hasFocus: focused.value,
            hasHover: isHovered.value,
            inEdit: inEdit.value,
        });
    } else {
        emit("closeError", {
            anchor: tdElement.value ?? undefined,
            arrowAnchor: arrowAnchorElement.value ?? undefined,
            message: validity.value.validationMessage,
            hasFocus: focused.value,
            hasHover: isHovered.value,
            inEdit: inEdit.value,
        });
    }
});

function onStartEdit(value: string): void {
    if (inEdit.value) {
        return;
    }

    inEdit.value = true;
    assertRef(tdElement);
    assertRef(inputElement);

    const { width } = tdElement.value.getBoundingClientRect();
    initialViewValue = viewValue.value;
    initialValidity = { ...validity.value };
    viewValue.value = value;
    tdElement.value.style.setProperty("width", `${String(width)}px`);

    inputElement.value.tabIndex = 0;
    inputElement.value.focus();
}

function onStopEdit(options: { reason: "enter" | "escape" | "tab" | "shift-tab" | "blur" }): void {
    const { reason } = options;
    inEdit.value = false;
    assertRef(inputElement);
    inputElement.value.tabIndex = -1;

    assertRef(tdElement);
    tdElement.value.style.removeProperty("width");

    if (reason === "blur") {
        tdElement.value.tabIndex = 0;
    } else if (reason === "tab" || reason === "shift-tab") {
        tdElement.value.tabIndex = 0;

        // Wait for tabIndex to be applied before focusing the cell.
        void nextTick().then(() => {
            tdElement.value?.focus();
        });
    }

    void stopEdit(inputElement.value, reason);
}

function fromColumnValue(): string {
    assertRef(validity);
    const value = column.value(row);

    if (validity.value.isValid) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any -- type of value must always match between column.value() and column.formater()
        return column.formatter(value as any) ?? value.toString();
    }

    return value.toString();
}

function displayValue(): string {
    const value = fromColumnValue();
    return column.type === "text:email" ? punycodeToUnicode(value) : value;
}

function toColumnValue(value: string): unknown {
    assertRef(validity);

    if (validity.value.isValid) {
        return column.parser(value) ?? value;
    }

    return value;
}

function updateColumnValue(): void {
    const oldValue = column.value(row);
    const newValue = toColumnValue(viewValue.value);

    if (oldValue !== newValue) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any -- type of value must always match between column.parse() and column.update()
        column.update(row, newValue as any, oldValue as any);
    }
}

function onClickCell(event: MouseEvent): void {
    assertRef(tdElement);

    /* eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion -- false positive */
    if (event.target && tdElement.value.contains(event.target as Node)) {
        onStartEdit(fromColumnValue());
    }
}

function onViewingKeydown(event: KeyboardEvent): void {
    if (isAlphanumeric(event)) {
        event.stopPropagation();
        onStartEdit("");
    }

    if (event.key !== "Enter") {
        return;
    }

    event.preventDefault();
    event.stopPropagation();
    onStartEdit(fromColumnValue());
}

function onEditingKeydown(event: KeyboardEvent): void {
    assertRef(inputElement);
    event.stopPropagation();

    switch (event.key) {
        case "Enter": {
            event.preventDefault();
            if (viewValue.value === initialViewValue) {
                validity.value = { ...initialValidity };
                onStopEdit({ reason: "enter" });
            } else {
                pendingStopEditReason = "enter";
                void validationFacade.validateElement(inputElement.value);
            }
            break;
        }
        case "Escape": {
            onStopEdit({ reason: "escape" });
            viewValue.value = initialViewValue;
            inputElement.value.value = initialViewValue; // required for validationservice to pick up value instantly
            void validationFacade.validateElement(inputElement.value);
            break;
        }
        case "Tab": {
            event.preventDefault();
            pendingStopEditReason = event.shiftKey ? "shift-tab" : "tab";
            void validationFacade.validateElement(inputElement.value);
            break;
        }
    }
}

function onKeydown(event: KeyboardEvent): void {
    const editing = document.activeElement === inputElement.value;

    if (editing) {
        onEditingKeydown(event);
    } else {
        onViewingKeydown(event);
    }
}

function updateValidity(eventDetail: ValidityEvent): void {
    const { isValid, validationMessage, validityMode } = eventDetail;
    validity.value = { isValid, validationMessage, validityMode };

    assertRef(inputElement);
    validationFacade.dispatchComponentValidityEvent(inputElement.value, {
        ...eventDetail,
        errorMessage: validationMessage,
        focusElementId: cellId,
    });
}

function onValidity(event: CustomEvent<ValidityEvent>): void {
    const nativeEvent = event.detail.nativeEvent;
    const reason = pendingStopEditReason ?? (nativeEvent === "blur" ? "blur" : null);
    pendingStopEditReason = null;

    if (inEdit.value && reason) {
        onStopEdit({ reason });
        updateValidity(event.detail);
        updateColumnValue();
        return;
    }

    if (nativeEvent === "input") {
        updateValidity(event.detail);
        updateColumnValue();
        return;
    }

    if (nativeEvent === "validate") {
        updateValidity(event.detail);
    }
}

function onPendingValidity(): void {
    assertRef(validity);
    validity.value.validityMode = "INITIAL";
}
</script>

<template>
    <!-- html-validate-disable-next no-deprecated-aria-attr -- aria does not yet provide an alternative -->
    <td
        v-if="column.editable(row)"
        :id="cellId"
        ref="td"
        tabindex="-1"
        :class="wrapperClasses"
        :aria-invalid="viewModeAriaInvalid"
        @click.stop="onClickCell"
        @keydown="onKeydown"
    >
        <template v-if="visible">
            <div :class="divClasses">
                <span class="table-ng__editable__text" :class="{ 'table-ng__editable__text--wrap': column.wrap }">{{
                    displayValue()
                }}</span>
                <span v-if="viewModeErrorMessage" class="sr-only">{{ viewModeErrorMessage }}</span>
                <input
                    :id="inputId"
                    ref="input"
                    v-model="viewValue"
                    :class="inputClasses"
                    type="text"
                    maxlength="40"
                    tabindex="-1"
                    :aria-label
                    v-bind="{ ...configAttributes, ...columnAttributes }"
                    :aria-hidden="!inEdit"
                    @validity="onValidity"
                    @pending-validity="onPendingValidity"
                />
                <span ref="arrowAnchor" aria-hidden="true" />
            </div>
            <i-popup-error
                :anchor="tdElement"
                :is-open="openPopupError"
                :error-message="validity.validationMessage"
                :arrow-anchor="arrowAnchorElement"
                layout="f-table"
            ></i-popup-error>
        </template>
    </td>
    <td v-else ref="td" tabindex="-1" :class="staticClasses" @keydown.space.prevent>
        <div
            v-if="visible"
            class="table-ng__cell--static__text"
            :class="{ 'table-ng__cell--static__text--wrap': column.wrap }"
        >
            {{ displayValue() }}
        </div>
    </td>
</template>
