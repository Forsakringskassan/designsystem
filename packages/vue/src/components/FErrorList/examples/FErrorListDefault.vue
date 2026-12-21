<!-- eslint-disable vue/component-api-style -- technical debt: should be migrated from options to composition api -->
<script lang="ts">
import { defineComponent } from "vue";
import { FErrorList, FTextField } from "@fkui/vue";

export default defineComponent({
    name: "FErrorListDefault",
    components: { FErrorList, FTextField },
    data() {
        return {
            items: [
                { id: "fornamn", title: "Förnamn" },
                { id: "efternamn", title: "Efternamn" },
            ],
        };
    },
});
</script>

<template>
    <div>
        <f-error-list :items>
            <template #title> Något har blivit fel. Gå till: </template>
        </f-error-list>

        <f-text-field id="fornamn" v-validation.maxLength> Förnamn </f-text-field>
        <f-text-field id="efternamn" v-validation.maxLength> Efternamn </f-text-field>
    </div>
</template>
