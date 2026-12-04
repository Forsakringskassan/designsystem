<script setup lang="ts">
import { computed } from "vue";
import { LiveExample, createElement } from "@forsakringskassan/docs-live-example";
import XTabs from "../XTabs.vue";

const components = {
    XTabs,
};
const template = computed(() => {
    return createElement("x-tabs", {});
});
</script>

<template>
    <live-example :components :template> </live-example>
</template>
