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

// virtual-entry:virtual:docs/functions/functions/debounce.md:debounce-584fa1.js
import { defineComponent as _defineComponent } from "vue";
import { onUnmounted } from "vue";
import { debounce } from "@fkui/logic";
var exampleComponent = /* @__PURE__ */ _defineComponent({
  __name: "debounce",
  setup(__props, { expose: __expose }) {
    __expose();
    const controller = new AbortController();
    const { signal } = controller;
    function onResize() {
    }
    window.addEventListener("resize", debounce(onResize, 100, { signal }), {
      signal
    });
    onUnmounted(() => {
      controller.abort();
    });
    const __returned__ = { controller, signal, onResize, onUnmounted, get debounce() {
      return debounce;
    } };
    Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
    return __returned__;
  }
});
setup({
  rootComponent: exampleComponent,
  selector: "#example-584fa1"
});
