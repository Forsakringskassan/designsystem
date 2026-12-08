// docs/src/setup.ts
import { createApp, h } from "vue";
import {
  ErrorPlugin,
  FErrorHandlingApp,
  FormatPlugin,
  TestPlugin,
  TranslationPlugin,
  ValidationPlugin,
  setRunningContext
} from "@fkui/vue";
function setup(options) {
  const { rootComponent, selector } = options;
  const app = createApp({
    render() {
      return h(FErrorHandlingApp, { defaultComponent: rootComponent });
    }
  });
  setRunningContext(app);
  app.use(ErrorPlugin, {
    captureWarnings: true,
    logToConsole: true
  });
  app.use(ValidationPlugin);
  app.use(TestPlugin);
  app.use(TranslationPlugin);
  app.use(FormatPlugin);
  app.mount(selector);
}

// virtual-entry:virtual:docs/gettingstarted/migration/migrating-to-v7/vue/fconfirmmodal.md:fconfirmmodal-048b59.js
import { defineComponent as _defineComponent } from "vue";
import { ref } from "vue";
import { FButton, FConfirmModal } from "@fkui/vue";
import { createTextVNode as _createTextVNode, withCtx as _withCtx, createVNode as _createVNode, Fragment as _Fragment, openBlock as _openBlock, createElementBlock as _createElementBlock } from "vue";
var exampleComponent = /* @__PURE__ */ _defineComponent({
  __name: "fconfirmmodal",
  setup(__props, { expose: __expose }) {
    __expose();
    const isOpen = ref(false);
    const buttons = [
      { label: "Ja, ta bort", event: "confirm", type: "primary" },
      { label: "Nej, beh\xE5ll", event: "dismiss", type: "secondary" }
    ];
    function onConfirm() {
    }
    const __returned__ = { isOpen, buttons, onConfirm, get FButton() {
      return FButton;
    }, get FConfirmModal() {
      return FConfirmModal;
    } };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
function render(_ctx, _cache, $props, $setup, $data, $options) {
  return _openBlock(), _createElementBlock(
    _Fragment,
    null,
    [
      _createVNode($setup["FButton"], {
        variant: "secondary",
        onClick: _cache[0] || (_cache[0] = ($event) => $setup.isOpen = true)
      }, {
        default: _withCtx(() => [..._cache[2] || (_cache[2] = [
          _createTextVNode(
            " Ta bort ",
            -1
            /* CACHED */
          )
        ])]),
        _: 1
        /* STABLE */
      }),
      _createVNode($setup["FConfirmModal"], {
        "is-open": $setup.isOpen,
        heading: "Ta bort frukt",
        content: "\xC4r du s\xE4ker att du vill ta bort frukten?",
        buttons: $setup.buttons,
        onConfirm: $setup.onConfirm,
        onClose: _cache[1] || (_cache[1] = ($event) => $setup.isOpen = false)
      }, null, 8, ["is-open"])
    ],
    64
    /* STABLE_FRAGMENT */
  );
}
exampleComponent.render = render;
setup({
  rootComponent: exampleComponent,
  selector: "#example-048b59"
});
export {
  render
};
