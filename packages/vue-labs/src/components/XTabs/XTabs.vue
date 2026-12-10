<script setup lang="ts">
import { type ShallowRef, nextTick, onMounted, provide, ref, useTemplateRef } from "vue";
import { FIcon } from "@fkui/vue";
import { type TabInfo, tabsContextKey } from "./tabs-context";

const tablist = useTemplateRef("tablist") as Readonly<ShallowRef<HTMLDivElement>>;
const leftOverflowButton = useTemplateRef("leftOverflowButton");
const rightOverflowButton = useTemplateRef("rightOverflowButton");

const tabs = ref<TabInfo[]>([]);
const activeTabId = ref<string>("");

onMounted(async () => {
    await nextTick();
    updateOverflowButtonsVisibility();
});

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

function selectTab(event: PointerEvent, tab: TabInfo): void {
    activeTabId.value = tab.id;
    scrollTabIntoView(event.target as Element);
}

function scrollTabIntoView(tab: Element): void {
    if (isTabCutOffLeft(tablist.value.getBoundingClientRect(), tab)) {
        scrollOverflow(tab, "left");
    } else if (isTabCutOffRight(tablist.value.getBoundingClientRect(), tab)) {
        scrollOverflow(tab, "right");
    } else {
        updateOverflowButtonsVisibility();
    }
}

function scrollWithOverflowButton(direction: "left" | "right"): void {
    const tab = findArrowToTab(direction);
    if (!tab) {
        return;
    }

    scrollOverflow(tab, direction);
}

function findArrowToTab(direction: "left" | "right"): Element | undefined {
    const tabs = Array.from(tablist.value.children);
    const tablistRect = tablist.value.getBoundingClientRect();

    if (direction === "right") {
        const nextTab = tabs.find((tab) => {
            return isTabCutOffRight(tablistRect, tab);
        });

        return nextTab;
    }
    const prevTab = [...tabs].findLast((tab) => {
        return isTabCutOffLeft(tablistRect, tab);
    });

    return prevTab;
}

function scrollOverflow(tab: Element, direction: "left" | "right"): void {
    // Prescroll a bit to trigger buttons to disappear for
    // calculation to be correct when scrolling fully.
    if (direction === "left") {
        tablist.value.scrollLeft -= 1;
    } else {
        tablist.value.scrollLeft += 1;
    }

    updateOverflowButtonsVisibility();
    scrollToTab(tab, direction);
    updateOverflowButtonsVisibility();
}

function scrollToTab(tab: Element, direction: "left" | "right"): void {
    const tabListRect = tablist.value.getBoundingClientRect();

    // Scroll so that the hidden tab is visible
    if (direction === "right") {
        tablist.value.scrollLeft += tab.getBoundingClientRect().right - tabListRect.right;
    } else {
        tablist.value.scrollLeft -= tabListRect.left - tab.getBoundingClientRect().left;
    }
}

function isTabCutOffLeft(tabListRect: DOMRect, tab: Element): boolean {
    return tab.getBoundingClientRect().left < tabListRect.left - 1; // 1px error margin
}

function isTabCutOffRight(tabListRect: DOMRect, tab: Element): boolean {
    return tab.getBoundingClientRect().right > tabListRect.right + 1; // 1px error margin
}

function updateOverflowButtonsVisibility(): void {
    if (!leftOverflowButton.value || !rightOverflowButton.value) {
        return;
    }

    const showRightButton = tablist.value.scrollWidth - tablist.value.clientWidth - tablist.value.scrollLeft > 1; // 1px error margin
    rightOverflowButton.value.hidden = !showRightButton;
    const showLeftButton = tablist.value.scrollLeft > 0;
    leftOverflowButton.value.hidden = !showLeftButton;
}

provide(tabsContextKey, {
    activeTabId,
    registerTab,
    unregisterTab,
});
</script>

<template>
    <div class="tabs">
        <div class="tablist-wrapper">
            <button
                ref="leftOverflowButton"
                type="button"
                class="tabs-overflow-button tabs-overflow-button--left"
                aria-hidden="true"
                aria-label="More tabs left"
                tabindex="-1"
                @click="scrollWithOverflowButton('left')"
            >
                <f-icon class="tabs-overflow-button-icon tabs-overflow-button-icon--left" name="arrow-right">
                    <title>Left arrow</title>
                </f-icon>
            </button>
            <div ref="tablist" role="tablist" class="tablist">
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
                    @click="selectTab($event, tab)"
                >
                    {{ tab.title }}
                </button>
            </div>
            <button
                ref="rightOverflowButton"
                type="button"
                class="tabs-overflow-button tabs-overflow-button--right"
                aria-hidden="true"
                aria-label="More tabs right"
                tabindex="-1"
                @click="scrollWithOverflowButton('right')"
            >
                <f-icon class="tabs-overflow-button-icon tabs-overflow-button-icon--right" name="arrow-right">
                    <title>Right arrow</title>
                </f-icon>
            </button>
        </div>

        <!-- @slot Tab panels -->
        <slot></slot>
    </div>
</template>
