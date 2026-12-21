<!-- eslint-disable vue/component-api-style -- technical debt: should be migrated from options to composition api -->
<script lang="ts">
import { defineComponent } from "vue";
import { FButton, IPopup, findHTMLElementFromVueRef } from "@fkui/vue";

export default defineComponent({
    name: "IPopupExample",
    components: { FButton, IPopup },
    data() {
        return {
            isOpen: false,
        };
    },
    methods: {
        onClickOpen() {
            this.isOpen = true;
        },
        onClickClose() {
            this.isOpen = false;
        },
        onClose() {
            this.isOpen = false;
        },
        anchor(): HTMLElement | undefined {
            return findHTMLElementFromVueRef(this.$refs.popupAnchor);
        },
    },
});
</script>

<template>
    <div>
        <f-button ref="popupAnchor" size="medium" variant="secondary" @click="onClickOpen">
            Öppna popup
        </f-button>

        <i-popup :is-open :anchor="anchor()" focus keyboard-trap @close="onClose">
            <div class="my-awesome-popup">
                <p>
                    Träutensilierna i ett tryckeri äro ingalunda en oviktig faktor, för trevnadens,
                    ordningens och ekonomiens upprätthållande, och dock är det icke sällan som
                    sorgliga erfarenheter göras på grund af det oförstånd med hvilket kaster,
                    formbräden och regaler tillverkas och försäljas Kaster som äro dåligt hopkomna
                    och af otillräckligt.
                </p>
                <f-button size="medium" variant="tertiary" @click="onClickClose">
                    Stäng popup
                </f-button>
            </div>
        </i-popup>
    </div>
</template>

<style lang="scss">
.my-awesome-popup {
    border: 1px dashed lightgray;
    padding: 2rem;
    background: var(--fkds-color-background-primary);
    color: var(--fkds-color-text-primary);
}

.popup--overlay .my-awesome-popup {
    width: 25rem;
}

.popup--inline .my-awesome-popup {
    width: 100%;
}
</style>
