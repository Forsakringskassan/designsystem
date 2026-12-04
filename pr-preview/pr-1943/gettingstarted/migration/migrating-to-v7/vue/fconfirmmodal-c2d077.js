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

// virtual-entry:virtual:docs/gettingstarted/migration/migrating-to-v7/vue/fconfirmmodal.md:fconfirmmodal-c2d077.js
import { defineComponent as _defineComponent } from "vue";
import { FButton, useModal } from "@fkui/vue";
import { createTextVNode as _createTextVNode, withCtx as _withCtx, openBlock as _openBlock, createBlock as _createBlock } from "vue";
var exampleComponent = /* @__PURE__ */ _defineComponent({
  __name: "fconfirmmodal",
  setup(__props, { expose: __expose }) {
    __expose();
    const { confirmModal } = useModal();
    async function onClick() {
      const confirmed = await confirmModal({
        heading: "Ta bort frukt",
        content: "\xC4r du s\xE4ker att du vill ta bort frukten?",
        confirm: "Ja, ta bort",
        dismiss: "Nej, beh\xE5ll"
      });
      if (confirmed) {
      }
    }
    const __returned__ = { confirmModal, onClick, get FButton() {
      return FButton;
    } };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
function render(_ctx, _cache, $props, $setup, $data, $options) {
  return _openBlock(), _createBlock($setup["FButton"], {
    variant: "secondary",
    onClick: $setup.onClick
  }, {
    default: _withCtx(() => [..._cache[0] || (_cache[0] = [
      _createTextVNode(
        " Ta bort ",
        -1
        /* CACHED */
      )
    ])]),
    _: 1
    /* STABLE */
  });
}
exampleComponent.render = render;
setup({
  rootComponent: exampleComponent,
  selector: "#example-c2d077"
});
export {
  render
};
