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

// virtual-entry:virtual:docs/gettingstarted/migration/migrating-to-v7/vue/fformmodal.md:fformmodal-0f9340.js
import { defineComponent as _defineComponent } from "vue";
import { ref } from "vue";
import { FButton, FFormModal, FTextField } from "@fkui/vue";
import { createTextVNode as _createTextVNode, withCtx as _withCtx, createVNode as _createVNode, Fragment as _Fragment, openBlock as _openBlock, createElementBlock as _createElementBlock } from "vue";
var exampleComponent = /* @__PURE__ */ _defineComponent({
  __name: "fformmodal",
  setup(__props, { expose: __expose }) {
    __expose();
    const isOpen = ref(false);
    const person = ref({ name: "" });
    function onSubmit({ data }) {
    }
    const __returned__ = { isOpen, person, onSubmit, get FButton() {
      return FButton;
    }, get FFormModal() {
      return FFormModal;
    }, get FTextField() {
      return FTextField;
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
        default: _withCtx(() => [..._cache[3] || (_cache[3] = [
          _createTextVNode(
            " L\xE4gg till ",
            -1
            /* CACHED */
          )
        ])]),
        _: 1
        /* STABLE */
      }),
      _createVNode($setup["FFormModal"], {
        "is-open": $setup.isOpen,
        value: $setup.person,
        onSubmit: $setup.onSubmit,
        onClose: _cache[2] || (_cache[2] = ($event) => $setup.isOpen = false)
      }, {
        header: _withCtx(() => [..._cache[4] || (_cache[4] = [
          _createTextVNode(
            " L\xE4gg till person ",
            -1
            /* CACHED */
          )
        ])]),
        "input-text-fields": _withCtx(() => [
          _createVNode($setup["FTextField"], {
            modelValue: $setup.person.name,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.person.name = $event)
          }, {
            default: _withCtx(() => [..._cache[5] || (_cache[5] = [
              _createTextVNode(
                " Namn ",
                -1
                /* CACHED */
              )
            ])]),
            _: 1
            /* STABLE */
          }, 8, ["modelValue"])
        ]),
        _: 1
        /* STABLE */
      }, 8, ["is-open", "value"])
    ],
    64
    /* STABLE_FRAGMENT */
  );
}
exampleComponent.render = render;
setup({
  rootComponent: exampleComponent,
  selector: "#example-0f9340"
});
export {
  render
};
