<script setup lang="ts">
import { computed, inject, onMounted, onUnmounted, useId } from "vue";
import { tabsContextKey } from "./tabs-context";

const props = defineProps<{
    title: string;
}>();

const id = useId();
const tabsContext = inject(tabsContextKey);

if (!tabsContext) {
    throw new Error("XTab must be used inside a XTabs component.");
}

onMounted(() => {
    tabsContext.registerTab({
        id,
        title: props.title,
    });
});

onUnmounted(() => {
    tabsContext.unregisterTab(id);
});

const isActive = computed(() => tabsContext.activeTabId.value === id);
</script>

<template>
    <div
        v-show="isActive"
        :id="`panel-${id}`"
        role="tabpanel"
        class="tabpanel"
        :aria-labelledby="`tab-${id}`"
        tabindex="0"
    >
        <!-- @slot Tab panel content -->
        <slot></slot>
    </div>
</template>
