<!-- eslint-disable vue/component-api-style -- technical debt: should be migrated from options to composition api -->
<script lang="ts">
import { type PropType, defineComponent } from "vue";
import { type ValidityEvent, ElementIdService, ValidationService, isSet } from "@fkui/logic";
import { IPopupError } from "../../internal-components/IPopupError";
import { IComboboxDropdown, IComboboxToggleButton } from "../../internal-components/combobox";
import { dispatchComponentValidityEvent, renderSlotText } from "../../utils";
import { FIcon } from "../FIcon";
import { FLabel } from "../FLabel";
import { resolveWidthClass } from "./f-text-field.logic";
import { useTextFieldSetup } from "./use-text-field-setup";
import { type FormatFunction, type ParseFunction } from "./index";

export default defineComponent({
    name: "FTextField",
    components: { FLabel, FIcon, IPopupError, IComboboxDropdown, IComboboxToggleButton },
    inheritAttrs: false,
    props: {
        /**
         * The id for the input id attribute.
         * The id for the label for attribute.
         * If the prop is not set a random value will be generated.
         */
        id: {
            type: String,
            required: false,
            default: () => ElementIdService.generateElementId(),
        },
        /**
         * Show the component inline.
         */
        inline: {
            type: Boolean,
            required: false,
        },
        /**
         * The value for the input.
         * If the prop is not used or set to undefined
         * or null then the default value will be used.
         */
        modelValue: {
            type: [String, Number, null],
            required: false,
            default: "",
        },
        /**
         * The type used for the input.
         * If the prop is not set text will be used.
         */
        type: {
            type: String,
            required: false,
            default: "text",
        },
        /**
         * - The `formatter` function must only be used on a component that uses validation.
         * - The `formatter` function acts differently depending on if the `parser` function is defined or not.
         *
         * | formatter without parser | formatter with parser |
         * | ----- | -----|
         * | modelvalue = parsed viewvalue using formatter function | modelvalue = parsed viewvalue using parser function |
         * | viewvalue = modelvalue (where modelvalue is already parsed) | viewvalue = formatted modelvalue using formatter function (where modelvalue is already parsed) |
         */
        formatter: {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any -- We cannot know which type is used.
            type: Function as PropType<FormatFunction<any>>,
            required: false,
            default: undefined,
        },
        /**
         * - The `parser` function must only be used on a component that uses validation.
         * - The `parser` function acts differently depending on if the `formatter` function is defined or not.
         *   - For parser combined with formatter, refer to formatter prop doc.
         *
         * | parser without formatter |
         * | ----- |
         * | modelvalue = parsed viewvalue using parser function |
         * | viewvalue = never updated except when modelvalue differs from parsed viewvalue |
         */
        parser: {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any -- We cannot know which type is used.
            type: Function as PropType<ParseFunction<any>>,
            required: false,
            default: undefined,
        },
        /**
         * Set responsive width for label section.
         *
         * ```
         * label-width="md-9 lg-6"
         * ```
         */
        labelWidth: {
            type: String,
            required: false,
            default: "sm-12",
        },
        /**
         * Set responsive width for input section that wraps input element and icons.
         *
         * ```
         * input-width="md-6 lg-3"
         * ```
         */
        inputWidth: {
            type: String,
            required: false,
            default: "sm-12",
        },
        /**
         * List of options.
         *
         * When set, the user can select a value from the list of options and filter while typing.
         *
         * If options will be set at a later time, initially specify as an empty array.
         *
         * If a formatter is used by the component, make sure the options are formatted as well.
         */
        options: {
            type: Array as PropType<string[] | undefined>,
            required: false,
            default: () => undefined,
        },
        /**
         * Disables the text field.
         */
        disabled: {
            type: Boolean,
            required: false,
        },
    },
    emits: [
        /**
         * @type {string}
         */
        "blur",
        /**
         * @type {string}
         */
        "change",
        /* V-model event.
         * @type {string}
         */
        "update:modelValue",
    ],
    setup(props) {
        // a shared setup is used because components extending this component need to redeclare the same setup
        const {
            textFieldTableMode,
            viewValue,
            onOptionSelected,
            dropdownId,
            dropdownIsOpen,
            dropdownOptions,
            activeOptionId,
            activeOption,
            toggleDropdown,
            selectOption,
            closeDropdown,
        } = useTextFieldSetup(props);

        return {
            textFieldTableMode,
            viewValue,
            onOptionSelected,
            dropdownId,
            dropdownIsOpen,
            dropdownOptions,
            activeOptionId,
            activeOption,
            toggleDropdown,
            selectOption,
            closeDropdown,
        };
    },
    data(): {
        showErrorPopup: boolean;
        lastModelValue: unknown;
        validationMessage: string;
        validityMode: string;
        isAfterInitialRender: boolean;
        defaultText: string;
        descriptionText: string;
        descriptionScreenReaderText: string;
        discreteDescriptionText: string;
        discreteDescriptionScreenReaderText: string;
        dropdownOpenedWithoutVisibleError: boolean;
    } {
        return {
            showErrorPopup: false,
            lastModelValue: "",
            validationMessage: "",
            validityMode: "INITIAL",
            isAfterInitialRender: false,

            // internal default texts possible to override when extending component
            defaultText: "",
            descriptionText: "",
            descriptionScreenReaderText: "",
            discreteDescriptionText: "",
            discreteDescriptionScreenReaderText: "",
            dropdownOpenedWithoutVisibleError: false,
        };
    },
    computed: {
        showPopupError(): boolean {
            return this.textFieldTableMode && this.hasError && this.showErrorPopup;
        },
        labelClass(): string {
            return this.textFieldTableMode ? "sr-only" : "";
        },
        isValid(): boolean {
            return this.validityMode === "VALID";
        },
        hasError(): boolean {
            if (this.dropdownIsOpen && this.dropdownOpenedWithoutVisibleError) {
                return false;
            }

            return this.validityMode === "ERROR";
        },
        rootClass(): Record<string, boolean> {
            return {
                "text-field--error": this.hasError,
                "text-field--inline": this.inline,
                "text-field--table": this.textFieldTableMode,
            };
        },
        labelWrapperClass(): string | undefined {
            return resolveWidthClass(this.labelWidth, this.inline);
        },
        inputWrapperClass(): string | undefined {
            return resolveWidthClass(this.inputWidth, this.inline);
        },
        isModelUpdatedProgrammatically(): boolean {
            return this.lastModelValue !== this.modelValue;
        },
    },
    watch: {
        modelValue: {
            immediate: true,
            handler() {
                /* eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- technical debt */
                if (this.modelValue === undefined || this.modelValue === null) {
                    this.viewValue = "";
                    return;
                }

                if (!this.isModelUpdatedProgrammatically) {
                    return;
                }

                this.setViewValueToFormattedValueOrFallbackToValue();
                this.lastModelValue = this.modelValue;
            },
        },
        dropdownIsOpen: {
            handler() {
                if (this.dropdownIsOpen) {
                    this.dropdownOpenedWithoutVisibleError = this.validityMode === "INITIAL";
                }
            },
        },
    },
    beforeUpdate() {
        this.isAfterInitialRender = true;
    },
    methods: {
        onDropdownSelect(value: string): void {
            this.selectOption(value);
            this.$emit("update:modelValue", value);
            this.$emit("change", value);
        },
        onDropdownClose(): void {
            this.closeDropdown();
        },
        onInputSelect(event: Event): void {
            const targetEvent = event as CustomEvent<string>;
            this.$emit("update:modelValue", targetEvent.detail);
            this.$emit("change", targetEvent.detail);
        },
        getErrorPopupAnchor(): HTMLElement {
            return this.$refs.input as HTMLElement;
        },
        closePopupError(): void {
            this.showErrorPopup = false;
        },
        async onChange(): Promise<void> {
            // change event can be triggered when unmounted, check ref existance
            if (!this.$refs.input) {
                return;
            }

            // trigger v-model update when not handled by onValidity event
            const element = this.$refs.input as HTMLInputElement;
            if (Object.hasOwn(element.dataset, "validation")) {
                return;
            }

            this.$emit("update:modelValue", this.viewValue);

            await this.$nextTick(); // wait for model update before triggering change event
            this.$emit("change", this.viewValue);
        },
        onFocus() {
            this.showErrorPopup = true;
        },
        async onBlur(): Promise<void> {
            this.showErrorPopup = false;
            // blur event can be triggered when unmounted, check ref existance
            if (!this.$refs.input) {
                return;
            }

            // trigger v-model update when not handled by onValidity event
            const element = this.$refs.input as HTMLInputElement;
            if (Object.hasOwn(element.dataset, "validation")) {
                return;
            }

            this.$emit("update:modelValue", this.viewValue);
            await this.$nextTick(); // wait for model update before triggering blur event
            this.$emit("blur", this.viewValue);
        },
        async onValidity({ detail }: CustomEvent<ValidityEvent>): Promise<void> {
            this.validationMessage = detail.validationMessage;
            this.validityMode = detail.validityMode;

            if (detail.nativeEvent === "change" || detail.nativeEvent === "blur") {
                let newModelValue;
                if (detail.isValid) {
                    newModelValue = this.resolveNewModelValue(this.viewValue);
                } else {
                    newModelValue = this.viewValue;
                }
                this.lastModelValue = newModelValue;
                this.$emit("update:modelValue", newModelValue);
                await this.$nextTick(); // wait for model update before triggering change, blur event

                this.$emit(detail.nativeEvent, newModelValue);
                if (detail.isValid) {
                    this.syncViewValueAfterModelUpdate(newModelValue);
                }
            }

            this.triggerComponentValidityEvent(detail);
        },
        onPendingValidity(): void {
            this.validityMode = "INITIAL";
        },
        async onValidationConfigUpdate(): Promise<void> {
            if (!this.isAfterInitialRender) {
                return;
            }

            await this.$nextTick();

            if (!this.$refs.input) {
                return;
            }

            // revalidate field when config is updated
            /* eslint-disable-next-line @typescript-eslint/no-floating-promises -- technical debt */
            ValidationService.validateElement(this.$refs.input as HTMLElement);
        },
        resolveNewModelValue(viewValue: string): unknown {
            const trimmedViewValue = viewValue.trim();

            if (trimmedViewValue === "") {
                return "";
            }
            if (isSet(this.parser)) {
                return this.parser(trimmedViewValue) ?? trimmedViewValue;
            }
            if (isSet(this.formatter)) {
                return this.formatter(trimmedViewValue) ?? trimmedViewValue;
            }
            return trimmedViewValue;
        },
        syncViewValueAfterModelUpdate(newModelValue: unknown): void | never {
            if (newModelValue === "") {
                this.viewValue = "";
            } else if (isSet(this.parser)) {
                if (isSet(this.formatter)) {
                    /* eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing -- technical debt */
                    this.viewValue = this.formatter(newModelValue) || this.viewValue;
                }
            } else {
                this.viewValue = String(newModelValue);
            }
        },
        triggerComponentValidityEvent(validityEvent: ValidityEvent) {
            /* validity event can be triggered when unmounted, the slot must not be rendered then as the parent context may be gone */
            if (!this.$refs.input) {
                return;
            }

            const errorMessage = renderSlotText(this.$slots.default, {}, { stripClasses: [] }) ?? this.defaultText;
            const element = this.$el.querySelector(`#${validityEvent.elementId}`);
            if (element) {
                dispatchComponentValidityEvent(element, {
                    ...validityEvent,
                    errorMessage,
                    focusElementId: validityEvent.elementId,
                });
            }
        },

        setViewValueToFormattedValueOrFallbackToValue(): void {
            if (!isSet(this.formatter)) {
                this.viewValue = String(this.modelValue);
                return;
            }

            /**
             * A formatter function expects a proper parsed value as input.
             * If the modelvalue is a `string` type, it can be both valid or invalid.
             * Otherwise it is expected to be a type understood by the formatter, i.e. `number`.
             */
            const parsedValue =
                isSet(this.parser) && typeof this.modelValue === "string"
                    ? this.parser(this.modelValue)
                    : this.modelValue;

            const formattedValue = isSet(parsedValue) ? this.formatter(parsedValue) : undefined;
            this.viewValue = isSet(formattedValue) ? formattedValue : String(this.modelValue);
        },
    },
});
</script>

<template>
    <div class="text-field" :class="rootClass">
        <div :class="labelWrapperClass">
            <f-label :for="id" :class="labelClass">
                <template #default>
                    <!-- @slot Slot for label content. -->
                    <slot name="default">
                        <span v-if="defaultText !== ''">{{ defaultText }}</span>
                    </slot>
                </template>

                <template v-if="$slots.tooltip" #tooltip>
                    <!-- @slot Slot for tooltip. -->
                    <slot name="tooltip"></slot>
                </template>

                <template #description="{ descriptionClass, formatDescriptionClass }">
                    <!--
                    @slot Optional slot for description. See {@link FLabel} for details.
                    @binding {string[]} description-class CSS classes for primary description content.
                    @binding {string[]} format-description-class CSS classes for format description.
                -->
                    <slot name="description" :description-class :format-description-class>
                        <span v-if="descriptionText" :class="descriptionClass">
                            <span v-if="descriptionScreenReaderText" class="sr-only">{{
                                descriptionScreenReaderText
                            }}</span>
                            <span>{{ descriptionText }}</span>
                        </span>
                        <span v-if="discreteDescriptionText" :class="formatDescriptionClass">
                            <span v-if="discreteDescriptionScreenReaderText" class="sr-only">{{
                                discreteDescriptionScreenReaderText
                            }}</span>
                            <span>{{ discreteDescriptionText }}</span>
                        </span>
                    </slot>
                </template>

                <template #error-message>
                    <!--
                    @slot Slot for displaying single or several error messages.
                    @binding {boolean} hasError Set to true when a validation error is present
                    @binding {string} validationMessage Descriptive validation error message for current error
                -->
                    <slot name="error-message" v-bind="{ hasError, validationMessage }">
                        <template v-if="hasError">{{ validationMessage }}</template>
                    </slot>
                </template>
            </f-label>
        </div>

        <div class="text-field__input-wrapper" :class="inputWrapperClass">
            <!-- @slot Slot for adding content to the left of the input element. -->
            <slot name="input-left" />

            <div class="text-field__icon-wrapper">
                <!-- [html-validate-disable-next fkui/required-max-length -- the consumer need to set this] -->
                <input
                    :id
                    ref="input"
                    v-model="viewValue"
                    :disabled
                    :type
                    class="text-field__input"
                    v-bind="$attrs"
                    @optionSelect="onInputSelect"
                    @blur="onBlur"
                    @focus="onFocus"
                    @change="onChange"
                    @validation-config-update="onValidationConfigUpdate"
                    @validity="onValidity"
                    @pending-validity="onPendingValidity"
                />
                <f-icon
                    v-if="hasError && textFieldTableMode"
                    ref="icon"
                    class="text-field__icon input-icon text-field__append-inner text-field__error-popup-icon"
                    name="error"
                ></f-icon>
                <i-popup-error
                    v-if="textFieldTableMode"
                    :anchor="getErrorPopupAnchor()"
                    :is-open="showPopupError"
                    :error-message="validationMessage"
                    layout="f-interactive-table"
                    @close="closePopupError"
                ></i-popup-error>
                <div v-if="$slots['append-inner']" class="text-field__append-inner">
                    <!-- @slot Slot for add content inside the input to the right -->
                    <slot name="append-inner"></slot>
                </div>
                <div v-if="options" class="text-field__append-inner">
                    <i-combobox-toggle-button
                        :disabled
                        :is-open="dropdownIsOpen"
                        :aria-controls="dropdownIsOpen ? dropdownId : undefined"
                        :aria-expanded="dropdownIsOpen"
                        @toggle="toggleDropdown"
                    ></i-combobox-toggle-button>
                </div>
            </div>

            <!-- @slot Slot for adding content to the right of the input element. -->
            <slot name="input-right" />
        </div>

        <i-combobox-dropdown
            v-if="options && $refs.input"
            :id="dropdownId"
            :is-open="dropdownIsOpen"
            :options="dropdownOptions"
            :active-option
            :active-option-id
            :input-node="$refs.input as HTMLInputElement"
            @select="onDropdownSelect"
            @close="onDropdownClose"
        ></i-combobox-dropdown>
    </div>
</template>
