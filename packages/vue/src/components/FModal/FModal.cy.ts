import { type DefineComponent, defineComponent } from "vue";
import { FButton, FFormModal, FModal, FSelectField } from "..";
import {
    FFormModalPageObject,
    FModalPageObject,
    FSelectFieldPageObject,
} from "../../cypress";
import { colorSchemes } from "../../cypress/color-scheme";
import { openModal } from "../../utils";

const VIEWPORT = {
    width: 800,
    height: 600,
};

function generateModalMarkup(): string {
    return /* HTML */ `
        <div class="f-modal-example">
            <div class="row">
                <div class="col col--md-6">
                    <f-select-field
                        v-model="type"
                        v-test="'open-example-modal-type-select-field'"
                    >
                        <template #label> Modaltyp: </template>
                        <option value>Standard</option>
                        <option value="information">Informationsmodal</option>
                        <option value="warning">Varningsmodal</option>
                        <option value="error">Felmodal</option>
                    </f-select-field>
                </div>
                <div class="col col--md-6">
                    <f-select-field v-model="size">
                        <template #label> Storlek (desktop): </template>
                        <option value>Standard</option>
                        <option value="small">Small (default)</option>
                        <option value="medium">Medium</option>
                        <option value="large">Large</option>
                        <option value="fullscreen">Fullscreen</option>
                    </f-select-field>
                </div>
            </div>
            <div class="row">
                <div class="col col--md-6">
                    <f-select-field v-model="fullscreen">
                        <template #label> Fullskärm (mobil): </template>
                        <option :value="true">Ja</option>
                        <option :value="false">Standard (nej)</option>
                    </f-select-field>
                </div>
                <div class="col col--md-6">
                    <f-select-field v-model="modalContent">
                        <template #label> Mängd innehåll: </template>
                        <option :value="content.minimal">Minimal</option>
                        <option :value="content.normal">Normal</option>
                        <option :value="content.maximal">Maximal</option>
                    </f-select-field>
                </div>
            </div>
            <f-button
                data-test="open-example-modal-button"
                variant="secondary"
                size="large"
                @click="onClickOpenModal"
            >
                Öppna modal
            </f-button>
        </div>
    `;
}

const content = {
    minimal: ["Lorem ipsum dolor sit amet."],
    normal: [
        [
            "Träutensilierna i ett tryckeri äro ingalunda en oviktig faktor, för trevnadens, ordningens och",
            "ekonomiens upprätthållande, och dock är det icke sällan som sorgliga erfarenheter göras på grund af",
            "det oförstånd med hvilket kaster, formbräden och regaler tillverkas och försäljas Kaster som äro",
            "dåligt hopkomna och af otillräckligt.",
        ].join(" "),
    ],
    maximal: [
        [
            "Träutensilierna i ett tryckeri äro ingalunda en oviktig faktor, för trevnadens, ordningens och",
            "ekonomiens upprätthållande, och dock är det icke sällan som sorgliga erfarenheter göras på grund af",
            "det oförstånd med hvilket kaster, formbräden och regaler tillverkas och försäljas Kaster som äro",
            "dåligt hopkomna och af otillräckligt.",
        ].join(" "),
        [
            "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
            "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
            "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
            "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
        ].join(" "),
        [
            "Bacon ipsum dolor amet kielbasa salami pork chop prosciutto.",
            "Cupim tri-tip swine shank jowl.",
            "Shoulder boudin picanha beef ribs frankfurter ground round.",
            "Tenderloin buffalo spare ribs, t-bone bresaola boudin pork porchetta short loin.",
            "Biltong corned beef tail, andouille pancetta turkey meatloaf cow bresaola turducken boudin.",
            "Tenderloin jowl ham, pork shankle kevin pork loin.",
        ].join(" "),
        [
            "Cupcake ipsum dolor sit amet bear claw sesame snaps powder.",
            "Marzipan biscuit cookie cheesecake croissant.",
            "Oat cake pie candy canes donut jelly beans chocolate bar.",
            "Tootsie roll soufflé cake biscuit carrot cake donut tootsie roll bear claw dragée.",
        ].join(" "),
    ],
};

/* test modal opened with openModal(), the modal must be the root element */
const TestModal = defineComponent({
    components: { FButton, FModal },
    props: {
        fullscreen: { type: Boolean, default: false },
        type: { type: String, default: "" },
        size: { type: String, default: "" },
        focus: { type: String, default: "on" },
        modalContent: { type: Array, default: () => [] },
    },
    emits: ["close"],
    template: /* HTML */ `
        <f-modal
            data-test="modul-open"
            aria-close-text="Stäng"
            :fullscreen="fullscreen"
            :type="type"
            :size="size"
            :focus="focus"
            @close="$emit('close')"
        >
            <template #header> Träutensilierna </template>
            <template #content>
                <p v-for="paragraph in modalContent" :key="paragraph">
                    {{ paragraph }}
                </p>
            </template>
            <template #footer>
                <div class="button-group">
                    <f-button
                        data-test="closeButton"
                        size="large"
                        variant="secondary"
                        class="button-group__item"
                        @click="$emit('close')"
                    >
                        Stäng sekundär
                    </f-button>
                    <f-button
                        size="large"
                        variant="primary"
                        class="button-group__item"
                        @click="$emit('close')"
                    >
                        Stäng
                    </f-button>
                </div>
            </template>
        </f-modal>
    `,
});

function createComponent(focusStrategy = "on"): DefineComponent {
    return defineComponent({
        template: generateModalMarkup(),
        components: { FButton, FSelectField },
        data() {
            return {
                fullscreen: false,
                type: "",
                size: "",
                modalContent: content.normal,
                content,
            };
        },
        methods: {
            onClickOpenModal() {
                void openModal(this, TestModal, {
                    props: {
                        fullscreen: this.fullscreen,
                        type: this.type,
                        size: this.size,
                        focus: focusStrategy,
                        modalContent: this.modalContent,
                    },
                });
            },
        },
    });
}

describe("FModal", () => {
    const modalType = {
        standard: "Standard",
        information: "information",
        warning: "warning",
        error: "error",
    };

    const modalSelector = new FSelectFieldPageObject(
        '[data-test="open-example-modal-type-select-field"]',
    );
    const openModalButton = '[data-test="open-example-modal-button"]';
    const modal = new FModalPageObject('[data-test="modul-open"]');

    beforeEach(() => {
        cy.clearLocalStorage();

        cy.mount(createComponent());
    });

    afterEach(() => {
        /* the modal is opened with openModal() and is not unmounted together
         * with the component, close it if a test left it open */
        cy.get("body").then((body) => {
            if (body.find(modal.selector).length > 0) {
                modal.closeCross().realClick();
            }
        });
        modal.el().should("not.exist");
    });

    it("should provide a page object that can access any necessary elements", () => {
        modalSelector.dropdown().select(modalType.standard);
        modal.el().should("not.exist");
        cy.get(openModalButton).realClick();
        modal.el().should("be.visible");

        modal.title().should("contain.text", "Träutensilierna");
        modal
            .body()
            .invoke("text")
            .should("match", /^Träutensilierna i ett .* af otillräckligt\.$/);
        modal.primaryButton().should("have.trimmedText", "Stäng");
        modal.secondaryButton().should("have.trimmedText", "Stäng sekundär");
        modal.closeCross().should("have.trimmedText", "Stäng");

        /* technical debt: this assertion is kind of useless, it tests the fallback behavior instead of something useful */
        modal.typeOfModal().should("be.equal", "");
    });

    describe("Visual", () => {
        for (const colorScheme of colorSchemes) {
            it(`standard ${colorScheme.description}`, () => {
                cy.prefersColorScheme(colorScheme.value);
                cy.forcedColors(colorScheme.mode);
                modalSelector.dropdown().select(modalType.standard);
                cy.get(openModalButton).realClick();
                modal.el().toMatchScreenshot({
                    baseDelay: 500,
                });
            });
        }

        for (const colorScheme of colorSchemes) {
            it(`information ${colorScheme.description}`, () => {
                cy.prefersColorScheme(colorScheme.value);
                cy.forcedColors(colorScheme.mode);
                modalSelector.dropdown().select(modalType.information);
                cy.get(openModalButton).realClick();
                modal.el().toMatchScreenshot({
                    baseDelay: 500,
                });
            });
        }

        for (const colorScheme of colorSchemes) {
            it(`warning ${colorScheme.description}`, () => {
                cy.prefersColorScheme(colorScheme.value);
                cy.forcedColors(colorScheme.mode);
                modalSelector.dropdown().select(modalType.warning);
                cy.get(openModalButton).realClick();
                modal.el().toMatchScreenshot({
                    baseDelay: 500,
                });
            });
        }

        for (const colorScheme of colorSchemes) {
            it(`error ${colorScheme.description}`, () => {
                cy.prefersColorScheme(colorScheme.value);
                cy.forcedColors(colorScheme.mode);
                modalSelector.dropdown().select(modalType.error);
                cy.get(openModalButton).realClick();
                modal.el().toMatchScreenshot({
                    baseDelay: 500,
                });
            });
        }
    });

    it("should close window on cross clicked", () => {
        modalSelector.dropdown().select(modalType.standard);
        cy.get(openModalButton).realClick();
        modal.closeCross().realClick();
        modal.el().should("not.exist");
    });

    it("should close window on primary button clicked", () => {
        modalSelector.dropdown().select(modalType.standard);
        cy.get(openModalButton).realClick();
        modal.primaryButton().realClick();
        modal.el().should("not.exist");
    });

    it("should close window on secondary button clicked", () => {
        modalSelector.dropdown().select(modalType.standard);
        cy.get(openModalButton).realClick();
        modal.secondaryButton().realClick();
        modal.el().should("not.exist");
    });

    describe("focus", () => {
        it("default should set focus when modal is opened and closed", () => {
            cy.mount(createComponent("on"));
            cy.get(openModalButton).realClick();

            cy.focused().should("have.class", "modal__title");

            modal.primaryButton().realClick();
            cy.focused().should(
                "have.attr",
                "data-test",
                "open-example-modal-button",
            );
        });

        it("default should set focus on button that opened modal when modal is closed", () => {
            cy.mount(createComponent("on"));
            cy.get(openModalButton).realClick();
            modal.secondaryButton().realClick();
            cy.get(openModalButton).should("have.focus");
        });

        it("should be able to disable focus strategy", () => {
            cy.mount(createComponent("off"));
            cy.get('[data-test="open-example-modal-button"]').realClick();
            cy.focused().should(
                "have.attr",
                "data-test",
                "open-example-modal-button",
            );
            modal.primaryButton().realClick();
            cy.focused().should("not.exist");
        });

        it("should be able to disable close focus", () => {
            cy.mount(createComponent("open"));
            cy.get('[data-test="open-example-modal-button"]').realClick();
            cy.focused().should("have.class", "modal__title");
            modal.primaryButton().realClick();
            cy.focused().should("not.exist");
        });
    });
});

it("should retain scroll by default when closed", () => {
    const template = /* HTML */ `
        <div class="container">
            <div style="background-color: yellow; height: 1000px"></div>
            <f-button
                data-test="open-edit-modal-button"
                variant="secondary"
                size="large"
                @click="onClick"
            >
                Open edit modal
            </f-button>
        </div>
    `;

    const testComponent = defineComponent({
        components: { FButton },
        template,
        methods: {
            onClick() {
                /* eslint-disable-next-line @typescript-eslint/no-unsafe-argument -- false positives, the proper type of vue components are not passed to typescript-eslint */
                void openModal(this, FFormModal);
            },
        },
    });

    cy.viewport(VIEWPORT.width, VIEWPORT.height);
    cy.mount(testComponent);
    cy.get('[data-test="open-edit-modal-button"]').realClick();
    const modal = new FFormModalPageObject(".modal");
    modal.primaryButton().realClick();
    modal.el().should("not.exist");
    cy.window().its("scrollY").should("not.equal", 0);
});
