import type { InjectionKey, Ref } from "vue";

/**
 * @internal
 */
export interface TabInfo {
    id: string;
    title: string;
}

/**
 * @internal
 */
export interface TabsContext {
    activeTabId: Ref<string>;
    registerTab: (tab: TabInfo) => void;
    unregisterTab: (id: string) => void;
}

/**
 * @internal
 */
export const tabsContextKey: InjectionKey<TabsContext> = Symbol("TabsContext");
