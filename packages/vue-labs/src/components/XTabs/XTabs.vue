<script setup lang="ts">
import { provide, ref } from "vue";
import { type TabInfo, tabsContextKey } from "./tabs-context";

const tabs = ref<TabInfo[]>([]);
const activeTabId = ref<string>("");

function registerTab(tab: TabInfo): void {
    tabs.value.push(tab);
    // Automatically select the first tab
    if (!activeTabId.value) {
        activeTabId.value = tab.id;
    }
}

function unregisterTab(id: string): void {
    const index = tabs.value.findIndex((tab) => tab.id === id);
    if (index !== -1) {
        tabs.value.splice(index, 1);
    }
}

function selectTab(tab: TabInfo): void {
    activeTabId.value = tab.id;
}

provide(tabsContextKey, {
    activeTabId,
    registerTab,
    unregisterTab,
});
</script>

<template>
    <div class="tabs">
        <div role="tablist" class="tablist">
            <button
                v-for="tab in tabs"
                :id="`tab-${tab.id}`"
                :key="tab.id"
                role="tab"
                type="button"
                class="tab"
                :aria-controls="`panel-${tab.id}`"
                :aria-selected="activeTabId === tab.id"
                :tabindex="activeTabId === tab.id ? undefined : -1"
                @click="selectTab(tab)"
            >
                {{ tab.title }}
            </button>
        </div>

        <!-- @slot Tab panels -->
        <slot></slot>
    </div>
</template>
