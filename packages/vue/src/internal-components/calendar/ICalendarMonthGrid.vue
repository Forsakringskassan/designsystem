<!-- eslint-disable vue/component-api-style -- technical debt: should be migrated from options to composition api -->
<script lang="ts">
import { type PropType, defineComponent } from "vue";
import { type FDate, getWeekdayNamings, groupByWeek } from "@fkui/date";
import { debounce } from "@fkui/logic";
import { useAbortSignal } from "../../composables";
import { getDayEndOffset, getDayStartOffset } from "./get-day-offset";

export default defineComponent({
    name: "ICalendarMonthGrid",
    props: {
        /**
         * Focused month.
         */
        value: {
            type: Object as PropType<FDate>,
            required: true,
        },
        /**
         * Hide week numbers.
         */
        hideWeekNumbers: {
            type: Boolean,
            required: false,
        },
    },
    setup() {
        return {
            abortSignal: useAbortSignal(),
        };
    },
    data() {
        return {
            weekdays: getWeekdayNamings(),
            focused: false,
            resizeObserver: undefined as ResizeObserver | undefined,
            internalHideWeekNumbers: false,
            showShortWeekdays: false,
        };
    },
    computed: {
        ariaLabel(): string {
            return `${this.value.monthName} ${String(this.value.year)}`;
        },
        totalCols(): number {
            return this.hideWeekNumbers ? 7 : 8;
        },
        weeks(): Array<{ week: number; days: FDate[] }> {
            return groupByWeek(this.value.startOfMonth(), this.value.endOfMonth());
        },
    },
    mounted() {
        /* eslint-disable-next-line @typescript-eslint/unbound-method -- technical debt */
        this.resizeObserver = new ResizeObserver(debounce(this.onResize, 100, { signal: this.abortSignal }));
        this.resizeObserver.observe(this.$el);
        this.onResize();
    },
    unmounted() {
        if (this.resizeObserver) {
            this.resizeObserver.disconnect();
        }
    },
    methods: {
        onResize(): void {
            const component = this.$el as HTMLElement;
            this.internalHideWeekNumbers = this.hideWeekNumbers || component.offsetWidth < 320;
            this.showShortWeekdays = component.offsetWidth < 640;
        },
        onFocusin() {
            this.focused = true;
        },
        onFocusout(e: FocusEvent) {
            const component = this.$el as HTMLElement;
            const relatedTarget = e.relatedTarget as Node;

            if (!component.contains(relatedTarget)) {
                this.focused = false;
            }
        },
        getDayStartOffset(days: FDate[]): number {
            return getDayStartOffset(days);
        },
        getDayEndOffset(days: FDate[]): number {
            return getDayEndOffset(days);
        },
    },
});
</script>

<template>
    <table class="calendar-month__table" role="grid" :aria-label @focusin="onFocusin" @focusout="onFocusout">
        <colgroup>
            <col v-if="!internalHideWeekNumbers" class="calendar-month__col--week" />
            <col class="calendar-month__col--day" />
            <col class="calendar-month__col--day" />
            <col class="calendar-month__col--day" />
            <col class="calendar-month__col--day" />
            <col class="calendar-month__col--day" />
            <col class="calendar-month__col--day" />
            <col class="calendar-month__col--day" />
        </colgroup>

        <thead>
            <tr>
                <th
                    v-if="!internalHideWeekNumbers"
                    scope="col"
                    aria-hidden="true"
                    class="calendar-month__header-cell"
                ></th>

                <th
                    v-for="weekday in weekdays"
                    :key="weekday.name"
                    scope="col"
                    aria-hidden="true"
                    class="calendar-month__header-cell"
                >
                    <abbr v-if="showShortWeekdays" :title="weekday.name">{{ weekday.shortName }}</abbr>
                    <span v-else>{{ weekday.name }}</span>
                </th>
            </tr>
        </thead>

        <tbody>
            <tr v-for="week in weeks" :key="week.week">
                <td
                    v-if="!internalHideWeekNumbers"
                    class="calendar-month__cell calendar-month__cell--week-number"
                    aria-hidden="true"
                >
                    {{ week.week }}
                </td>

                <td
                    v-if="getDayStartOffset(week.days)"
                    class="calendar-month__cell"
                    :colspan="getDayStartOffset(week.days)"
                ></td>

                <td v-for="day in week.days" :key="day.toString()" class="calendar-month__cell" role="none">
                    <!--
                    @slot Slot for rendering of day content. Slot scope is available through `v-slot="{ <propertyName> }"`, e.g. `v-slot="{ date, focused }"`.
                    @binding {FDate} date Date of day.
                    @binding {bool} focused If month component is focused or not.
                    -->
                    <slot :date="day" :focused></slot>
                </td>

                <td
                    v-if="getDayEndOffset(week.days)"
                    class="calendar-month__cell"
                    :colspan="getDayEndOffset(week.days)"
                    aria-hidden="true"
                ></td>
            </tr>

            <tr v-if="weeks.length < 5" aria-hidden="true">
                <td class="calendar-month__cell" :colspan="totalCols" aria-hidden="true"></td>
            </tr>

            <tr v-if="weeks.length < 6" aria-hidden="true">
                <td class="calendar-month__cell" :colspan="totalCols" aria-hidden="true"></td>
            </tr>
        </tbody>
    </table>
</template>
