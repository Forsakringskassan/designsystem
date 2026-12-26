// packages/vue-labs/dist/esm/index.esm.js
import { computed, createBlock, createCommentVNode, createElementBlock, createElementVNode, createTextVNode, createVNode, defineComponent, guardReactiveProps, normalizeClass, normalizeProps, onUnmounted, openBlock, ref, renderSlot, resolveDirective, toDisplayString, unref, withCtx, withDirectives } from "vue";
import { TranslationService, ValidationService, alertScreenReader, debounce, isEmpty, isSet, stripWhitespace } from "@fkui/logic";
import { EventBus, FButton, FFileItem, FFileSelector, FIcon, FTextField, TranslationMixin, useTextFieldSetup, useTranslate } from "@fkui/vue";
var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod, mod.exports), cb = null), mod.exports);
var require_global_this = /* @__PURE__ */ __commonJSMin(((exports, module, this$1) => {
  var check = function(it) {
    return it && it.Math === Math && it;
  };
  module.exports = check(typeof globalThis == "object" && globalThis) || check(typeof window == "object" && window) || check(typeof self == "object" && self) || check(typeof global == "object" && global) || check(typeof this$1 == "object" && this$1) || /* @__PURE__ */ (function() {
    return this;
  })() || Function("return this")();
}));
var require_fails = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  module.exports = function(exec) {
    try {
      return !!exec();
    } catch (error) {
      return true;
    }
  };
}));
var require_descriptors = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  module.exports = !require_fails()(function() {
    return Object.defineProperty({}, 1, { get: function() {
      return 7;
    } })[1] !== 7;
  });
}));
var require_function_bind_native = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  module.exports = !require_fails()(function() {
    var test = function() {
    }.bind();
    return typeof test != "function" || test.hasOwnProperty("prototype");
  });
}));
var require_function_call = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var NATIVE_BIND = require_function_bind_native();
  var call = Function.prototype.call;
  module.exports = NATIVE_BIND ? call.bind(call) : function() {
    return call.apply(call, arguments);
  };
}));
var require_object_property_is_enumerable = /* @__PURE__ */ __commonJSMin(((exports) => {
  var $propertyIsEnumerable = {}.propertyIsEnumerable;
  var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
  exports.f = getOwnPropertyDescriptor && !$propertyIsEnumerable.call({ 1: 2 }, 1) ? function propertyIsEnumerable(V) {
    var descriptor = getOwnPropertyDescriptor(this, V);
    return !!descriptor && descriptor.enumerable;
  } : $propertyIsEnumerable;
}));
var require_create_property_descriptor = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  module.exports = function(bitmap, value) {
    return {
      enumerable: !(bitmap & 1),
      configurable: !(bitmap & 2),
      writable: !(bitmap & 4),
      value
    };
  };
}));
var require_is_callable = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var documentAll = typeof document == "object" && document.all;
  module.exports = typeof documentAll == "undefined" && documentAll !== void 0 ? function(argument) {
    return typeof argument == "function" || argument === documentAll;
  } : function(argument) {
    return typeof argument == "function";
  };
}));
var require_is_object = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var isCallable = require_is_callable();
  function isObject(it) {
    "@babel/helpers - typeof";
    return typeof it == "object" ? it !== null : isCallable(it);
  }
  module.exports = isObject;
}));
var require_is_null_or_undefined = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  module.exports = function(it) {
    return it === null || it === void 0;
  };
}));
var require_require_object_coercible = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var isNullOrUndefined = require_is_null_or_undefined();
  var $TypeError = TypeError;
  module.exports = function(it) {
    if (isNullOrUndefined(it)) throw new $TypeError("Can't call method on " + (it === null ? "null" : "undefined"));
    return it;
  };
}));
var require_to_object = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var isObject = require_is_object();
  var requireObjectCoercible = require_require_object_coercible();
  var $Object = Object;
  module.exports = function(argument) {
    requireObjectCoercible(argument);
    return isObject(argument) ? argument : $Object(argument);
  };
}));
var require_function_uncurry_this = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var NATIVE_BIND = require_function_bind_native();
  var FunctionPrototype = Function.prototype;
  var call = FunctionPrototype.call;
  var uncurryThisWithBind = NATIVE_BIND && FunctionPrototype.bind.bind(call);
  module.exports = NATIVE_BIND ? uncurryThisWithBind : function(fn) {
    return function() {
      return call.apply(fn, arguments);
    };
  };
}));
var require_classof_raw = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var uncurryThis = require_function_uncurry_this();
  var toString = uncurryThis({}.toString);
  var stringSlice = uncurryThis("".slice);
  module.exports = function(it) {
    return stringSlice(toString(it), 8, -1);
  };
}));
var require_indexed_object = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var uncurryThis = require_function_uncurry_this();
  var fails = require_fails();
  var classof = require_classof_raw();
  var $Object = Object;
  var split = uncurryThis("".split);
  module.exports = fails(function() {
    return !$Object("z").propertyIsEnumerable(0);
  }) ? function(it) {
    return classof(it) === "String" ? split(it, "") : $Object(it);
  } : $Object;
}));
var require_to_indexed_object = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var toObject = require_to_object();
  var IndexedObject = require_indexed_object();
  var requireObjectCoercible = require_require_object_coercible();
  module.exports = IndexedObject === Object ? toObject : function(it) {
    return IndexedObject(requireObjectCoercible(it));
  };
}));
var require_get_built_in = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var globalThis2 = require_global_this();
  var isCallable = require_is_callable();
  var aFunction = function(argument) {
    return isCallable(argument) ? argument : void 0;
  };
  module.exports = function(namespace, method) {
    return arguments.length < 2 ? aFunction(globalThis2[namespace]) : globalThis2[namespace] && globalThis2[namespace][method];
  };
}));
var require_has_own_property = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var uncurryThis = require_function_uncurry_this();
  var requireObjectCoercible = require_require_object_coercible();
  var hasOwnProperty = uncurryThis({}.hasOwnProperty);
  module.exports = function hasOwn(it, key) {
    return hasOwnProperty(requireObjectCoercible(it), key);
  };
}));
var require_object_is_prototype_of = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  module.exports = require_function_uncurry_this()({}.isPrototypeOf);
}));
var require_is_pure = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  module.exports = false;
}));
var require_define_global_property = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var globalThis2 = require_global_this();
  var defineProperty = Object.defineProperty;
  module.exports = function(key, value) {
    try {
      defineProperty(globalThis2, key, {
        value,
        configurable: true,
        writable: true
      });
    } catch (error) {
      globalThis2[key] = value;
    }
    return value;
  };
}));
var require_shared_store = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var IS_PURE = require_is_pure();
  var globalThis2 = require_global_this();
  var defineGlobalProperty = require_define_global_property();
  var SHARED = "__core-js_shared__";
  var store = module.exports = globalThis2[SHARED] || defineGlobalProperty(SHARED, {});
  (store.versions || (store.versions = [])).push({
    version: "3.52.0",
    mode: IS_PURE ? "pure" : "global",
    copyright: "\xA9 2013\u20132025 Denis Pushkarev (zloirock.ru), 2025\u20132026 CoreJS Company (core-js.io). All rights reserved.",
    license: "https://github.com/zloirock/core-js/blob/v3.52.0/LICENSE",
    source: "https://github.com/zloirock/core-js"
  });
}));
var require_environment_user_agent = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var navigator = require_global_this().navigator;
  var userAgent = navigator && navigator.userAgent;
  module.exports = userAgent ? String(userAgent) : "";
}));
var require_environment = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var globalThis2 = require_global_this();
  var userAgent = require_environment_user_agent();
  var classof = require_classof_raw();
  var userAgentStartsWith = function(string) {
    return userAgent.slice(0, string.length) === string;
  };
  module.exports = (function() {
    if (userAgentStartsWith("Bun/")) return "BUN";
    if (userAgentStartsWith("Cloudflare-Workers")) return "CLOUDFLARE";
    if (userAgentStartsWith("Deno/")) return "DENO";
    if (userAgentStartsWith("Node.js/")) return "NODE";
    if (globalThis2.Bun && typeof Bun.version == "string") return "BUN";
    if (globalThis2.Deno && typeof Deno.version == "object") return "DENO";
    if (classof(globalThis2.process) === "process") return "NODE";
    if (globalThis2.window && globalThis2.document) return "BROWSER";
    if ("ScriptApp" in globalThis2 && "Utilities" in globalThis2) return "GAS";
    return "REST";
  })();
}));
var require_environment_v8_version = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var globalThis2 = require_global_this();
  var userAgent = require_environment_user_agent();
  var ENVIRONMENT = require_environment();
  var process = globalThis2.process;
  var Deno2 = globalThis2.Deno;
  var versions = process && process.versions || Deno2 && Deno2.version;
  var v8 = versions && ENVIRONMENT !== "BUN" && versions.v8;
  var match;
  var version;
  if (v8) {
    match = v8.split(".");
    version = match[0] > 0 && match[0] < 4 ? 1 : +(match[0] + match[1]);
  }
  if (!version && userAgent && !/Ladybird\//.test(userAgent)) {
    match = userAgent.match(/Edge\/(\d+)/);
    if (!match || match[1] >= 74) {
      match = userAgent.match(/Chrome\/(\d+)/);
      if (match) version = +match[1];
    }
  }
  module.exports = version;
}));
var require_symbol_constructor_detection = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var V8_VERSION = require_environment_v8_version();
  var fails = require_fails();
  var $String = require_global_this().String;
  module.exports = !!Object.getOwnPropertySymbols && !fails(function() {
    var symbol = /* @__PURE__ */ Symbol("symbol detection");
    return !$String(symbol) || !(Object(symbol) instanceof Symbol) || !Symbol.sham && V8_VERSION && V8_VERSION < 41;
  });
}));
var require_use_symbol_as_uid = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  function canUseSymbol() {
    "@babel/helpers - typeof";
    return !Symbol.sham && typeof Symbol.iterator == "symbol";
  }
  module.exports = require_symbol_constructor_detection() && canUseSymbol();
}));
var require_is_symbol = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var getBuiltIn = require_get_built_in();
  var hasOwn = require_has_own_property();
  var isObject = require_is_object();
  var isPrototypeOf = require_object_is_prototype_of();
  var shared = require_shared_store();
  var NATIVE_SYMBOL = require_symbol_constructor_detection();
  function isNativeSymbol(it) {
    "@babel/helpers - typeof";
    return typeof it == "symbol";
  }
  module.exports = require_use_symbol_as_uid() ? isNativeSymbol : function(it) {
    if (typeof it === "string") {
      var wks = shared.wks;
      for (var name in wks) if (hasOwn(wks, name) && wks[name] === it) return true;
      return false;
    }
    if (!isObject(it)) return false;
    if (shared.symbols) {
      var state = shared.state && shared.state.get(it);
      var key = shared.keys && shared.keys.state;
      if (!state && key && hasOwn(it, key)) state = it[key];
      return !!state && state.type === "Symbol" && state.facade === it;
    }
    var $Symbol = NATIVE_SYMBOL && getBuiltIn("Symbol");
    return !!$Symbol && isPrototypeOf($Symbol.prototype, it);
  };
}));
var require_try_to_string = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var $String = String;
  module.exports = function(argument) {
    try {
      return $String(argument);
    } catch (error) {
      return "Object";
    }
  };
}));
var require_a_callable = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var isCallable = require_is_callable();
  var tryToString = require_try_to_string();
  var $TypeError = TypeError;
  module.exports = function(argument) {
    if (isCallable(argument)) return argument;
    throw new $TypeError(tryToString(argument) + " is not a function");
  };
}));
var require_get_method = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var aCallable = require_a_callable();
  var isNullOrUndefined = require_is_null_or_undefined();
  module.exports = function(V, P) {
    var func = V[P];
    return isNullOrUndefined(func) ? void 0 : aCallable(func);
  };
}));
var require_ordinary_to_primitive = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var call = require_function_call();
  var isCallable = require_is_callable();
  var isObject = require_is_object();
  var $TypeError = TypeError;
  module.exports = function(input, pref) {
    var fn, val;
    if (pref === "string" && isCallable(fn = input.toString) && !isObject(val = call(fn, input))) return val;
    if (isCallable(fn = input.valueOf) && !isObject(val = call(fn, input))) return val;
    if (pref !== "string" && isCallable(fn = input.toString) && !isObject(val = call(fn, input))) return val;
    throw new $TypeError("Can't convert object to primitive value");
  };
}));
var require_shared = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var store = require_shared_store();
  var create = Object.create || Object;
  module.exports = function(key, value) {
    return store[key] || (store[key] = value || create(null));
  };
}));
var require_uid = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var uncurryThis = require_function_uncurry_this();
  var id = 0;
  var postfix = Math.random();
  var toString = uncurryThis(1.1.toString);
  module.exports = function(key) {
    return "Symbol(" + (key === void 0 ? "" : key) + ")_" + toString(++id + postfix, 36);
  };
}));
var require_well_known_symbol = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var globalThis2 = require_global_this();
  var shared = require_shared();
  var hasOwn = require_has_own_property();
  var uid = require_uid();
  var NATIVE_SYMBOL = require_symbol_constructor_detection();
  var USE_SYMBOL_AS_UID = require_use_symbol_as_uid();
  var Symbol2 = globalThis2.Symbol;
  var WellKnownSymbolsStore = shared("wks");
  var createWellKnownSymbol = USE_SYMBOL_AS_UID ? Symbol2["for"] || Symbol2 : Symbol2 && Symbol2.withoutSetter || uid;
  module.exports = function(name) {
    if (!hasOwn(WellKnownSymbolsStore, name)) WellKnownSymbolsStore[name] = NATIVE_SYMBOL && hasOwn(Symbol2, name) ? Symbol2[name] : createWellKnownSymbol("Symbol." + name);
    return WellKnownSymbolsStore[name];
  };
}));
var require_to_primitive = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var call = require_function_call();
  var isObject = require_is_object();
  var isSymbol = require_is_symbol();
  var getMethod = require_get_method();
  var ordinaryToPrimitive = require_ordinary_to_primitive();
  var wellKnownSymbol = require_well_known_symbol();
  var $TypeError = TypeError;
  var TO_PRIMITIVE = wellKnownSymbol("toPrimitive");
  module.exports = function(input, pref) {
    if (!isObject(input) || isSymbol(input)) return input;
    var exoticToPrim = getMethod(input, TO_PRIMITIVE);
    var result;
    if (exoticToPrim !== void 0) {
      if (pref === void 0) pref = "default";
      result = call(exoticToPrim, input, pref);
      if (!isObject(result) || isSymbol(result)) return result;
      throw new $TypeError("Can't convert object to primitive value");
    }
    if (pref === void 0) pref = "number";
    return ordinaryToPrimitive(input, pref);
  };
}));
var require_to_property_key = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var toPrimitive = require_to_primitive();
  var isSymbol = require_is_symbol();
  var $String = String;
  module.exports = function(argument) {
    var key = toPrimitive(argument, "string");
    return isSymbol(key) ? key : $String(key);
  };
}));
var require_document_create_element = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var globalThis2 = require_global_this();
  var isObject = require_is_object();
  var document2 = globalThis2.document;
  var EXISTS = isObject(document2) && isObject(document2.createElement);
  module.exports = function(it) {
    return EXISTS ? document2.createElement(it) : {};
  };
}));
var require_ie8_dom_define = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var DESCRIPTORS = require_descriptors();
  var fails = require_fails();
  var createElement = require_document_create_element();
  module.exports = !DESCRIPTORS && !fails(function() {
    return Object.defineProperty(createElement("div"), "a", { get: function() {
      return 7;
    } }).a !== 7;
  });
}));
var require_object_get_own_property_descriptor = /* @__PURE__ */ __commonJSMin(((exports) => {
  var DESCRIPTORS = require_descriptors();
  var call = require_function_call();
  var propertyIsEnumerableModule = require_object_property_is_enumerable();
  var createPropertyDescriptor = require_create_property_descriptor();
  var toIndexedObject = require_to_indexed_object();
  var toPropertyKey = require_to_property_key();
  var hasOwn = require_has_own_property();
  var IE8_DOM_DEFINE = require_ie8_dom_define();
  var $getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
  exports.f = DESCRIPTORS ? $getOwnPropertyDescriptor : function getOwnPropertyDescriptor(O, P) {
    O = toIndexedObject(O);
    P = toPropertyKey(P);
    if (IE8_DOM_DEFINE) try {
      return $getOwnPropertyDescriptor(O, P);
    } catch (error) {
    }
    if (hasOwn(O, P)) return createPropertyDescriptor(!call(propertyIsEnumerableModule.f, O, P), O[P]);
  };
}));
var require_v8_prototype_define_bug = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var DESCRIPTORS = require_descriptors();
  var fails = require_fails();
  module.exports = DESCRIPTORS && fails(function() {
    return Object.defineProperty(function() {
    }, "prototype", {
      value: 42,
      writable: false
    }).prototype !== 42;
  });
}));
var require_an_object = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var isObject = require_is_object();
  var $String = String;
  var $TypeError = TypeError;
  module.exports = function(argument) {
    if (isObject(argument)) return argument;
    throw new $TypeError($String(argument) + " is not an object");
  };
}));
var require_object_define_property = /* @__PURE__ */ __commonJSMin(((exports) => {
  var DESCRIPTORS = require_descriptors();
  var IE8_DOM_DEFINE = require_ie8_dom_define();
  var V8_PROTOTYPE_DEFINE_BUG = require_v8_prototype_define_bug();
  var anObject = require_an_object();
  var toPropertyKey = require_to_property_key();
  var $TypeError = TypeError;
  var $defineProperty = Object.defineProperty;
  var $getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
  var ENUMERABLE = "enumerable";
  var CONFIGURABLE = "configurable";
  var WRITABLE = "writable";
  exports.f = DESCRIPTORS ? V8_PROTOTYPE_DEFINE_BUG ? function defineProperty(O, P, Attributes) {
    anObject(O);
    P = toPropertyKey(P);
    anObject(Attributes);
    if (typeof O === "function" && P === "prototype" && "value" in Attributes && WRITABLE in Attributes && !Attributes[WRITABLE]) {
      var current = $getOwnPropertyDescriptor(O, P);
      if (current && current[WRITABLE]) {
        O[P] = Attributes.value;
        Attributes = {
          configurable: CONFIGURABLE in Attributes ? Attributes[CONFIGURABLE] : current[CONFIGURABLE],
          enumerable: ENUMERABLE in Attributes ? Attributes[ENUMERABLE] : current[ENUMERABLE],
          writable: false
        };
      }
    }
    return $defineProperty(O, P, Attributes);
  } : $defineProperty : function defineProperty(O, P, Attributes) {
    anObject(O);
    P = toPropertyKey(P);
    anObject(Attributes);
    if (IE8_DOM_DEFINE) try {
      return $defineProperty(O, P, Attributes);
    } catch (error) {
    }
    if ("get" in Attributes || "set" in Attributes) throw new $TypeError("Accessors not supported");
    if ("value" in Attributes) O[P] = Attributes.value;
    return O;
  };
}));
var require_create_non_enumerable_property = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var DESCRIPTORS = require_descriptors();
  var definePropertyModule = require_object_define_property();
  var createPropertyDescriptor = require_create_property_descriptor();
  module.exports = DESCRIPTORS ? function(object, key, value) {
    return definePropertyModule.f(object, key, createPropertyDescriptor(1, value));
  } : function(object, key, value) {
    object[key] = value;
    return object;
  };
}));
var require_function_name = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var DESCRIPTORS = require_descriptors();
  var hasOwn = require_has_own_property();
  var FunctionPrototype = Function.prototype;
  var getDescriptor = DESCRIPTORS && Object.getOwnPropertyDescriptor;
  var EXISTS = hasOwn(FunctionPrototype, "name");
  module.exports = {
    EXISTS,
    PROPER: EXISTS && function something() {
    }.name === "something",
    CONFIGURABLE: EXISTS && (!DESCRIPTORS || DESCRIPTORS && getDescriptor(FunctionPrototype, "name").configurable)
  };
}));
var require_inspect_source = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var uncurryThis = require_function_uncurry_this();
  var isCallable = require_is_callable();
  var store = require_shared_store();
  var functionToString = uncurryThis(Function.toString);
  if (!isCallable(store.inspectSource)) store.inspectSource = function(it) {
    return functionToString(it);
  };
  module.exports = store.inspectSource;
}));
var require_weak_map_basic_detection = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var globalThis2 = require_global_this();
  var isCallable = require_is_callable();
  var WeakMap = globalThis2.WeakMap;
  module.exports = isCallable(WeakMap) && /native code/.test(String(WeakMap));
}));
var require_shared_key = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var shared = require_shared();
  var uid = require_uid();
  var keys = shared("keys");
  module.exports = function(key) {
    return keys[key] || (keys[key] = uid(key));
  };
}));
var require_hidden_keys = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  module.exports = Object.create ? /* @__PURE__ */ Object.create(null) : {};
}));
var require_internal_state = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var NATIVE_WEAK_MAP = require_weak_map_basic_detection();
  var globalThis2 = require_global_this();
  var isObject = require_is_object();
  var createNonEnumerableProperty = require_create_non_enumerable_property();
  var hasOwn = require_has_own_property();
  var shared = require_shared_store();
  var sharedKey = require_shared_key();
  var hiddenKeys = require_hidden_keys();
  var OBJECT_ALREADY_INITIALIZED = "Object already initialized";
  var TypeError2 = globalThis2.TypeError;
  var WeakMap = globalThis2.WeakMap;
  var set;
  var get;
  var has;
  var enforce = function(it) {
    return has(it) ? get(it) : set(it, {});
  };
  var getterFor = function(TYPE) {
    return function(it) {
      var state;
      if (!isObject(it) || (state = get(it)).type !== TYPE) throw new TypeError2("Incompatible receiver, " + TYPE + " required");
      return state;
    };
  };
  if (NATIVE_WEAK_MAP || shared.state) {
    var store = shared.state || (shared.state = new WeakMap());
    store.get = store.get;
    store.has = store.has;
    store.set = store.set;
    set = function(it, metadata) {
      if (store.has(it)) throw new TypeError2(OBJECT_ALREADY_INITIALIZED);
      metadata.facade = it;
      store.set(it, metadata);
      return metadata;
    };
    get = function(it) {
      return store.get(it) || {};
    };
    has = function(it) {
      return store.has(it);
    };
  } else {
    var STATE = sharedKey("state");
    hiddenKeys[STATE] = true;
    set = function(it, metadata) {
      if (hasOwn(it, STATE)) throw new TypeError2(OBJECT_ALREADY_INITIALIZED);
      metadata.facade = it;
      createNonEnumerableProperty(it, STATE, metadata);
      return metadata;
    };
    get = function(it) {
      return hasOwn(it, STATE) ? it[STATE] : {};
    };
    has = function(it) {
      return hasOwn(it, STATE);
    };
  }
  module.exports = {
    set,
    get,
    has,
    enforce,
    getterFor
  };
}));
var require_make_built_in = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var uncurryThis = require_function_uncurry_this();
  var fails = require_fails();
  var isCallable = require_is_callable();
  var hasOwn = require_has_own_property();
  var DESCRIPTORS = require_descriptors();
  var CONFIGURABLE_FUNCTION_NAME = require_function_name().CONFIGURABLE;
  var inspectSource = require_inspect_source();
  var InternalStateModule = require_internal_state();
  var enforceInternalState = InternalStateModule.enforce;
  var getInternalState = InternalStateModule.get;
  var $String = String;
  var defineProperty = Object.defineProperty;
  var stringSlice = uncurryThis("".slice);
  var replace = uncurryThis("".replace);
  var join = uncurryThis([].join);
  var CONFIGURABLE_LENGTH = DESCRIPTORS && !fails(function() {
    return defineProperty(function() {
    }, "length", { value: 8 }).length !== 8;
  });
  var TEMPLATE = String(String).split("String");
  var makeBuiltIn = module.exports = function(value, name, options) {
    if (stringSlice($String(name), 0, 7) === "Symbol(") name = "[" + replace($String(name), /^Symbol\(([^)]*)\).*$/, "$1") + "]";
    if (options && options.getter) name = "get " + name;
    if (options && options.setter) name = "set " + name;
    if (!hasOwn(value, "name") || CONFIGURABLE_FUNCTION_NAME && value.name !== name) {
      if (DESCRIPTORS) defineProperty(value, "name", {
        value: name,
        configurable: true
      });
      else value.name = name;
    }
    if (CONFIGURABLE_LENGTH && options && hasOwn(options, "arity") && value.length !== options.arity) defineProperty(value, "length", { value: options.arity });
    try {
      if (options && hasOwn(options, "constructor") && options.constructor) {
        if (DESCRIPTORS) defineProperty(value, "prototype", { writable: false });
      } else if (value.prototype) value.prototype = void 0;
    } catch (error) {
    }
    var state = enforceInternalState(value);
    if (!hasOwn(state, "source")) state.source = join(TEMPLATE, typeof name == "string" ? name : "");
    return value;
  };
  Function.prototype.toString = makeBuiltIn(function toString() {
    return isCallable(this) && getInternalState(this).source || inspectSource(this);
  }, "toString");
}));
var require_define_built_in = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var isCallable = require_is_callable();
  var definePropertyModule = require_object_define_property();
  var makeBuiltIn = require_make_built_in();
  var defineGlobalProperty = require_define_global_property();
  module.exports = function(O, key, value, options) {
    if (!options) options = {};
    var simple = options.enumerable;
    var name = options.name !== void 0 ? options.name : key;
    if (isCallable(value)) makeBuiltIn(value, name, options);
    if (options.global) {
      if (simple) O[key] = value;
      else defineGlobalProperty(key, value);
    } else {
      try {
        if (options.unsafe) {
          if (O[key]) simple = true;
        } else if (simple) delete O[key];
      } catch (error) {
      }
      if (simple) O[key] = value;
      else definePropertyModule.f(O, key, {
        value,
        enumerable: false,
        configurable: !options.nonConfigurable,
        writable: !options.nonWritable
      });
    }
    return O;
  };
}));
var require_v8_names_order_bug = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var DESCRIPTORS = require_descriptors();
  var fails = require_fails();
  module.exports = DESCRIPTORS && fails(function() {
    var object = { _: 0 };
    var keys = "qwertyuiopasdfghjklz";
    var index = 0;
    while (index < keys.length) object[keys.charAt(index)] = index++;
    delete object._;
    return Object.getOwnPropertyNames(object).join("") !== keys;
  });
}));
var require_array_has_index = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var $String = String;
  var NEEDS_STRING = true;
  try {
    var array = [];
    var prototype = { 0: 1 };
    var setPrototypeOf = Object.setPrototypeOf;
    if (setPrototypeOf) setPrototypeOf(array, prototype);
    else array.__proto__ = prototype;
    NEEDS_STRING = "0" in array ? !(0 in array) : "0" in { __proto__: prototype };
  } catch (error) {
  }
  module.exports = function(object, index) {
    return (NEEDS_STRING ? $String(index) : index) in object;
  };
}));
var require_math_trunc = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var ceil = Math.ceil;
  var floor = Math.floor;
  module.exports = Math.trunc || function trunc(x) {
    var n = +x;
    return (n > 0 ? floor : ceil)(n);
  };
}));
var require_to_integer_or_infinity = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var trunc = require_math_trunc();
  module.exports = function(argument) {
    var number = +argument;
    return number !== number || number === 0 ? 0 : trunc(number);
  };
}));
var require_to_absolute_index = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var toIntegerOrInfinity = require_to_integer_or_infinity();
  var max = Math.max;
  var min = Math.min;
  module.exports = function(index, length) {
    var integer = toIntegerOrInfinity(index);
    return integer < 0 ? max(integer + length, 0) : min(integer, length);
  };
}));
var require_to_length = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var toIntegerOrInfinity = require_to_integer_or_infinity();
  var min = Math.min;
  module.exports = function(argument) {
    var len = toIntegerOrInfinity(argument);
    return len > 0 ? min(len, 9007199254740991) : 0;
  };
}));
var require_length_of_array_like = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var toLength = require_to_length();
  module.exports = function(obj) {
    return toLength(obj.length);
  };
}));
var require_array_includes = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var hasIndex = require_array_has_index();
  var toIndexedObject = require_to_indexed_object();
  var toAbsoluteIndex = require_to_absolute_index();
  var lengthOfArrayLike = require_length_of_array_like();
  var createMethod = function(IS_INCLUDES) {
    return function($this, el, fromIndex) {
      var O = toIndexedObject($this);
      var length = lengthOfArrayLike(O);
      if (length === 0) return !IS_INCLUDES && -1;
      var index = toAbsoluteIndex(fromIndex, length);
      var value;
      if (IS_INCLUDES && el !== el) while (length > index) {
        value = O[index++];
        if (value !== value) return true;
      }
      else for (; length > index; index++) if ((IS_INCLUDES || hasIndex(O, index)) && O[index] === el) return IS_INCLUDES || index || 0;
      return !IS_INCLUDES && -1;
    };
  };
  module.exports = {
    includes: createMethod(true),
    indexOf: createMethod(false)
  };
}));
var require_object_keys_internal = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var uncurryThis = require_function_uncurry_this();
  var hasOwn = require_has_own_property();
  var toIndexedObject = require_to_indexed_object();
  var indexOf = require_array_includes().indexOf;
  var hiddenKeys = require_hidden_keys();
  var push = uncurryThis([].push);
  module.exports = function(object, names) {
    var O = toIndexedObject(object);
    var i = 0;
    var result = [];
    var key;
    for (key in O) !hasOwn(hiddenKeys, key) && hasOwn(O, key) && push(result, key);
    while (names.length > i) if (hasOwn(O, key = names[i++])) ~indexOf(result, key) || push(result, key);
    return result;
  };
}));
var require_enum_bug_keys = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  module.exports = [
    "constructor",
    "hasOwnProperty",
    "isPrototypeOf",
    "propertyIsEnumerable",
    "toLocaleString",
    "toString",
    "valueOf"
  ];
}));
var require_object_get_own_property_names = /* @__PURE__ */ __commonJSMin(((exports) => {
  var fails = require_fails();
  var getBuiltIn = require_get_built_in();
  var toIndexedObject = require_to_indexed_object();
  var internalObjectKeys = require_object_keys_internal();
  var enumBugKeys = require_enum_bug_keys();
  var nativeGetOwnPropertyNames = Object.getOwnPropertyNames;
  var ownKeys = getBuiltIn("Reflect", "ownKeys");
  var Proxy = getBuiltIn("Proxy");
  var iterator = Proxy && getBuiltIn("Symbol", "iterator");
  var hiddenKeys = enumBugKeys.concat("length", "prototype");
  exports.f = ownKeys && typeof iterator == "symbol" && !fails(function() {
    var proxy = new Proxy({}, { ownKeys: function() {
      return [iterator];
    } });
    return !fails(function() {
      return nativeGetOwnPropertyNames(proxy).length;
    }) || ownKeys(proxy)[0] !== iterator;
  }) ? function getOwnPropertyNames(O) {
    var keys = ownKeys(toIndexedObject(O));
    var length = 0;
    for (var i = 0; i < keys.length; i++) if (typeof keys[i] == "string") keys[length++] = keys[i];
    keys.length = length;
    return keys;
  } : nativeGetOwnPropertyNames || function getOwnPropertyNames(O) {
    return internalObjectKeys(O, hiddenKeys);
  };
}));
var require_object_get_own_property_symbols = /* @__PURE__ */ __commonJSMin(((exports) => {
  exports.f = Object.getOwnPropertySymbols;
}));
var require_own_keys = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var globalThis2 = require_global_this();
  var uncurryThis = require_function_uncurry_this();
  var V8_NAMES_ORDER_BUG = require_v8_names_order_bug();
  var getOwnPropertyNamesModule = require_object_get_own_property_names();
  var getOwnPropertySymbolsModule = require_object_get_own_property_symbols();
  var anObject = require_an_object();
  var result = globalThis2.Reflect && globalThis2.Reflect.ownKeys;
  if (!result) {
    var $String = String;
    var concat = uncurryThis([].concat);
    var nativeObjectKeys = Object.keys;
    var nativeObjectCreate = Object.create;
    var hasOrderedNames = function(it, names) {
      var length = names.length;
      if (length < 2) return true;
      var key = names[length - 2];
      var number = key >>> 0;
      if ($String(number) === key && number !== 4294967295) return true;
      var keys = nativeObjectKeys(it);
      if (keys.length !== length) return false;
      for (var index = 0; index < length; index++) if (names[index] !== keys[index]) return false;
      return true;
    };
    result = function ownKeys(it) {
      anObject(it);
      var names = getOwnPropertyNamesModule.f(it);
      var getOwnPropertySymbols = getOwnPropertySymbolsModule.f;
      var symbols = getOwnPropertySymbols ? getOwnPropertySymbols(it) : null;
      if (V8_NAMES_ORDER_BUG && it !== globalThis2) {
        var namesOrdered = hasOrderedNames(it, names);
        var symbolsUnordered = symbols && symbols.length > 1;
        if (!namesOrdered || symbolsUnordered) {
          nativeObjectCreate(it);
          if (!namesOrdered) names = getOwnPropertyNamesModule.f(it);
          if (symbolsUnordered) symbols = getOwnPropertySymbols(it);
        }
      }
      return symbols && symbols.length ? concat(names, symbols) : names;
    };
  }
  module.exports = result;
}));
var require_copy_constructor_properties = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var hasOwn = require_has_own_property();
  var ownKeys = require_own_keys();
  var getOwnPropertyDescriptorModule = require_object_get_own_property_descriptor();
  var definePropertyModule = require_object_define_property();
  module.exports = function(target, source, exceptions) {
    var keys = ownKeys(source);
    var defineProperty = definePropertyModule.f;
    var getOwnPropertyDescriptor = getOwnPropertyDescriptorModule.f;
    for (var i = 0; i < keys.length; i++) {
      var key = keys[i];
      if (!hasOwn(target, key) && !(exceptions && hasOwn(exceptions, key))) defineProperty(target, key, getOwnPropertyDescriptor(source, key));
    }
  };
}));
var require_is_forced = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var fails = require_fails();
  var isCallable = require_is_callable();
  var replacement = /#|\.prototype\./;
  var isForced = function(feature, detection) {
    var value = data[normalize(feature)];
    return value === POLYFILL ? true : value === NATIVE ? false : isCallable(detection) ? fails(detection) : !!detection;
  };
  var normalize = isForced.normalize = function(string) {
    return String(string).replace(replacement, ".").toLowerCase();
  };
  var data = isForced.data = {};
  var NATIVE = isForced.NATIVE = "N";
  var POLYFILL = isForced.POLYFILL = "P";
  module.exports = isForced;
}));
var require_export = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var globalThis2 = require_global_this();
  var getOwnPropertyDescriptor = require_object_get_own_property_descriptor().f;
  var createNonEnumerableProperty = require_create_non_enumerable_property();
  var defineBuiltIn = require_define_built_in();
  var defineGlobalProperty = require_define_global_property();
  var copyConstructorProperties = require_copy_constructor_properties();
  var isForced = require_is_forced();
  var isObject = require_is_object();
  module.exports = function(options, source) {
    var TARGET = options.target;
    var GLOBAL = options.global;
    var STATIC = options.stat;
    var FORCED, target, key, targetProperty, sourceProperty, descriptor;
    if (GLOBAL) target = globalThis2;
    else if (STATIC) target = globalThis2[TARGET] || defineGlobalProperty(TARGET, {});
    else target = globalThis2[TARGET] && globalThis2[TARGET].prototype;
    if (target) for (key in source) {
      sourceProperty = source[key];
      if (options.dontCallGetSet) {
        descriptor = getOwnPropertyDescriptor(target, key);
        targetProperty = descriptor && descriptor.value;
      } else targetProperty = target[key];
      FORCED = isForced(GLOBAL ? key : TARGET + (STATIC ? "." : "#") + key, options.forced);
      if (!FORCED && targetProperty !== void 0) {
        if (typeof sourceProperty == typeof targetProperty) continue;
        if (isObject(sourceProperty) && isObject(targetProperty)) copyConstructorProperties(sourceProperty, targetProperty);
      }
      if (options.sham || targetProperty && targetProperty.sham) createNonEnumerableProperty(sourceProperty, "sham", true);
      defineBuiltIn(target, key, sourceProperty, options);
    }
  };
}));
var require_object_keys = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var DESCRIPTORS = require_descriptors();
  var internalObjectKeys = require_object_keys_internal();
  var enumBugKeys = require_enum_bug_keys();
  module.exports = DESCRIPTORS && Object.keys || function keys(O) {
    return internalObjectKeys(O, enumBugKeys);
  };
}));
var require_object_define_properties = /* @__PURE__ */ __commonJSMin(((exports) => {
  var DESCRIPTORS = require_descriptors();
  var V8_PROTOTYPE_DEFINE_BUG = require_v8_prototype_define_bug();
  var definePropertyModule = require_object_define_property();
  var anObject = require_an_object();
  var toIndexedObject = require_to_indexed_object();
  var objectKeys = require_object_keys();
  exports.f = DESCRIPTORS && !V8_PROTOTYPE_DEFINE_BUG ? Object.defineProperties : function defineProperties(O, Properties) {
    anObject(O);
    var props = toIndexedObject(Properties);
    var keys = objectKeys(Properties);
    var length = keys.length;
    var index = 0;
    var key;
    while (length > index) definePropertyModule.f(O, key = keys[index++], props[key]);
    return O;
  };
}));
var require_html = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  module.exports = require_get_built_in()("document", "documentElement");
}));
var require_object_create = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var anObject = require_an_object();
  var definePropertiesModule = require_object_define_properties();
  var enumBugKeys = require_enum_bug_keys();
  var hiddenKeys = require_hidden_keys();
  var html = require_html();
  var documentCreateElement = require_document_create_element();
  var sharedKey = require_shared_key();
  var GT = ">";
  var LT = "<";
  var PROTOTYPE = "prototype";
  var SCRIPT = "script";
  var IE_PROTO = sharedKey("IE_PROTO");
  var EmptyConstructor = function() {
  };
  var scriptTag = function(content) {
    return LT + SCRIPT + GT + content + LT + "/" + SCRIPT + GT;
  };
  var NullProtoObjectViaActiveX = function(activeXDocument2) {
    activeXDocument2.write(scriptTag(""));
    activeXDocument2.close();
    var temp = activeXDocument2.parentWindow.Object;
    activeXDocument2 = null;
    return temp;
  };
  var NullProtoObjectViaIFrame = function() {
    var iframe = documentCreateElement("iframe");
    var JS = "java" + SCRIPT + ":";
    var iframeDocument;
    iframe.style.display = "none";
    html.appendChild(iframe);
    iframe.src = String(JS);
    iframeDocument = iframe.contentWindow.document;
    iframeDocument.open();
    iframeDocument.write(scriptTag("document.F=Object"));
    iframeDocument.close();
    return iframeDocument.F;
  };
  var activeXDocument;
  var NullProtoObject = function() {
    try {
      activeXDocument = new ActiveXObject("htmlfile");
    } catch (error) {
    }
    NullProtoObject = typeof document == "undefined" || document.domain && activeXDocument ? NullProtoObjectViaActiveX(activeXDocument) : NullProtoObjectViaIFrame();
    var length = enumBugKeys.length;
    while (length--) delete NullProtoObject[PROTOTYPE][enumBugKeys[length]];
    return NullProtoObject();
  };
  hiddenKeys[IE_PROTO] = true;
  module.exports = Object.create || function create(O, Properties) {
    var result;
    if (O !== null) {
      EmptyConstructor[PROTOTYPE] = anObject(O);
      result = new EmptyConstructor();
      EmptyConstructor[PROTOTYPE] = null;
      result[IE_PROTO] = O;
    } else result = NullProtoObject();
    return Properties === void 0 ? result : definePropertiesModule.f(result, Properties);
  };
}));
var require_add_to_unscopables = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var wellKnownSymbol = require_well_known_symbol();
  var create = require_object_create();
  var defineProperty = require_object_define_property().f;
  var UNSCOPABLES = wellKnownSymbol("unscopables");
  var ArrayPrototype = Array.prototype;
  var UNSCOPABLE = {
    configurable: true,
    enumerable: true,
    writable: true,
    value: true
  };
  if (ArrayPrototype[UNSCOPABLES] === void 0) defineProperty(ArrayPrototype, UNSCOPABLES, {
    configurable: true,
    value: create(null)
  });
  module.exports = function(key) {
    defineProperty(ArrayPrototype[UNSCOPABLES], key, UNSCOPABLE);
  };
}));
var require_es_array_includes = /* @__PURE__ */ __commonJSMin((() => {
  var $ = require_export();
  var $includes = require_array_includes().includes;
  var fails = require_fails();
  var addToUnscopables = require_add_to_unscopables();
  $({
    target: "Array",
    proto: true,
    forced: fails(function() {
      return !Array.call(null, 1).includes() || [, 1].includes(void 0, 1) || [].includes(0, { valueOf: function() {
        throw 1;
      } }) !== false;
    })
  }, { includes: function includes(el) {
    return $includes(this, el, arguments.length > 1 ? arguments[1] : void 0);
  } });
  addToUnscopables("includes");
}));
var require_define_built_in_accessor = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var makeBuiltIn = require_make_built_in();
  var defineProperty = require_object_define_property();
  module.exports = function(target, name, descriptor) {
    if (descriptor.get) makeBuiltIn(descriptor.get, name, { getter: true });
    if (descriptor.set) makeBuiltIn(descriptor.set, name, { setter: true });
    return defineProperty.f(target, name, descriptor);
  };
}));
var require_function_uncurry_this_accessor = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var uncurryThis = require_function_uncurry_this();
  var aCallable = require_a_callable();
  module.exports = function(object, key, method) {
    try {
      return uncurryThis(aCallable(Object.getOwnPropertyDescriptor(object, key)[method]));
    } catch (error) {
    }
  };
}));
var require_correct_prototype_getter = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  module.exports = !require_fails()(function() {
    var F = function() {
    };
    F.prototype.constructor = null;
    return Object.getPrototypeOf(new F()) !== F.prototype;
  });
}));
var require_object_get_prototype_of = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var hasOwn = require_has_own_property();
  var isCallable = require_is_callable();
  var toObject = require_to_object();
  var sharedKey = require_shared_key();
  var CORRECT_PROTOTYPE_GETTER = require_correct_prototype_getter();
  var IE_PROTO = sharedKey("IE_PROTO");
  var $Object = Object;
  var ObjectPrototype = $Object.prototype;
  module.exports = CORRECT_PROTOTYPE_GETTER ? $Object.getPrototypeOf : function(O) {
    var object = toObject(O);
    if (hasOwn(object, IE_PROTO)) return object[IE_PROTO];
    var constructor = object.constructor;
    if (isCallable(constructor) && object instanceof constructor) return constructor.prototype;
    return object instanceof $Object ? ObjectPrototype : null;
  };
}));
var require_array_buffer_native_prototype = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var getPrototypeOf = require_object_get_prototype_of();
  var classof = require_classof_raw();
  module.exports = function(O, allowShared) {
    var result, type;
    while (O = getPrototypeOf(O)) {
      type = classof(O);
      if (type === "ArrayBuffer" || type === "ArrayBufferPrototype" || allowShared && type === "SharedArrayBuffer") result = O;
    }
    return result;
  };
}));
var require_array_buffer_byte_length = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var globalThis2 = require_global_this();
  var getNativePrototype = require_array_buffer_native_prototype();
  var getOwnPropertyDescriptor = require_object_get_own_property_descriptor().f;
  var uncurryThisAccessor = require_function_uncurry_this_accessor();
  var getInternalState = require_internal_state().get;
  var classof = require_classof_raw();
  var isPrototypeOf = require_object_is_prototype_of();
  var USE_SYMBOL_AS_UID = require_use_symbol_as_uid();
  var ArrayBuffer2 = globalThis2.ArrayBuffer;
  var DataView2 = globalThis2.DataView;
  var TypeError2 = globalThis2.TypeError;
  var POLYFILLED_ARRAY_BUFFER = !ArrayBuffer2 || getInternalState(new ArrayBuffer2(0)).type === "ArrayBuffer";
  var byteLength = !POLYFILLED_ARRAY_BUFFER && uncurryThisAccessor(ArrayBuffer2.prototype, "byteLength", "get");
  var CHECK_WITH_VIEW = !POLYFILLED_ARRAY_BUFFER && USE_SYMBOL_AS_UID && DataView2 && !("byteLength" in ArrayBuffer2.prototype);
  module.exports = function(O) {
    var state = getInternalState(O);
    if (state.type === "ArrayBuffer") return state.byteLength;
    if (byteLength) return byteLength(O);
    var prototype = POLYFILLED_ARRAY_BUFFER && getNativePrototype(O);
    var getByteLength = prototype && uncurryThisAccessor(prototype, "byteLength", "get");
    if (getByteLength) return getByteLength(O);
    if (!(CHECK_WITH_VIEW && isPrototypeOf(ArrayBuffer2.prototype, O)) && classof(O) !== "ArrayBuffer") throw new TypeError2("ArrayBuffer expected");
    if (CHECK_WITH_VIEW) return new DataView2(O).byteLength;
    var descriptor = getOwnPropertyDescriptor(O, "byteLength");
    if (POLYFILLED_ARRAY_BUFFER) {
      if (!descriptor || descriptor.configurable || !("value" in descriptor)) throw new TypeError2("ArrayBuffer expected");
      return descriptor.value;
    }
    if (DataView2 && descriptor && !("value" in descriptor)) return new DataView2(O).byteLength;
    return O.byteLength;
  };
}));
var require_environment_is_node = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  module.exports = require_environment() === "NODE";
}));
var require_get_built_in_node_module = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var globalThis2 = require_global_this();
  var call = require_function_call();
  var IS_NODE = require_environment_is_node();
  module.exports = function(name) {
    if (IS_NODE) {
      try {
        return globalThis2.process.getBuiltinModule(name);
      } catch (error) {
      }
      try {
        return globalThis2.process.mainModule.require(name);
      } catch (error) {
      }
      try {
        if (typeof __webpack_require__ != "function") return call(module.require, module, name);
      } catch (error) {
      }
      try {
        return Function('return require("' + name + '")')();
      } catch (error) {
      }
    }
  };
}));
var require_message_channel_post = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var globalThis2 = require_global_this();
  var getBuiltInNodeModule = require_get_built_in_node_module();
  var $MessageChannel = globalThis2.MessageChannel;
  var WorkerThreads;
  if (!$MessageChannel) {
    WorkerThreads = getBuiltInNodeModule("worker_threads");
    if (WorkerThreads) $MessageChannel = WorkerThreads.MessageChannel;
  }
  module.exports = $MessageChannel && function(message, transfer) {
    var channel = new $MessageChannel();
    try {
      if (transfer) channel.port1.postMessage(message, transfer);
      else channel.port1.postMessage(message);
    } finally {
      channel.port1.close();
      channel.port2.close();
    }
  };
}));
var require_structured_clone_proper_transfer = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var globalThis2 = require_global_this();
  var fails = require_fails();
  var V8 = require_environment_v8_version();
  var ENVIRONMENT = require_environment();
  var structuredClone = globalThis2.structuredClone;
  module.exports = !!structuredClone && !fails(function() {
    if (!V8 && ENVIRONMENT === "CLOUDFLARE") return false;
    if (ENVIRONMENT === "DENO" && V8 > 93 || ENVIRONMENT === "NODE" && V8 > 94 || V8 > 97) return false;
    var buffer = /* @__PURE__ */ new ArrayBuffer(8);
    var clone = structuredClone(buffer, { transfer: [buffer] });
    return buffer.byteLength !== 0 || clone.byteLength !== 8;
  });
}));
var require_array_buffer_is_detached = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var globalThis2 = require_global_this();
  var call = require_function_call();
  var arrayBufferByteLength = require_array_buffer_byte_length();
  var getNativePrototype = require_array_buffer_native_prototype();
  var getInternalState = require_internal_state().get;
  var isPrototypeOf = require_object_is_prototype_of();
  var classof = require_classof_raw();
  var fails = require_fails();
  var postMessage = require_message_channel_post();
  var PROPER_STRUCTURED_CLONE_TRANSFER = require_structured_clone_proper_transfer();
  var Uint8Array2 = globalThis2.Uint8Array;
  var ArrayBufferPrototype = globalThis2.ArrayBuffer && globalThis2.ArrayBuffer.prototype;
  var nativeSlice = ArrayBufferPrototype && ArrayBufferPrototype.slice;
  var NATIVE_UINT8_ARRAY = Uint8Array2 && !Uint8Array2.sham;
  var CHECK_BY_CLONING = PROPER_STRUCTURED_CLONE_TRANSFER ? false : void 0;
  var STOP = { valueOf: function() {
    throw STOP;
  } };
  var throwsOnDetached = function(O, slice) {
    try {
      if (NATIVE_UINT8_ARRAY) new Uint8Array2(O, 0, 0);
      if (slice && (!NATIVE_UINT8_ARRAY || !postMessage)) call(slice, O, STOP);
      return false;
    } catch (error) {
      return error !== STOP;
    }
  };
  module.exports = function(O) {
    var state = getInternalState(O);
    if (state.detached) return true;
    if (state.type === "ArrayBuffer") return false;
    if (NATIVE_UINT8_ARRAY && CHECK_BY_CLONING === false) return throwsOnDetached(O);
    var prototype = NATIVE_UINT8_ARRAY && ArrayBufferPrototype && isPrototypeOf(ArrayBufferPrototype, O) ? ArrayBufferPrototype : getNativePrototype(O, true);
    if (prototype && prototype !== ArrayBufferPrototype && classof(prototype) === "SharedArrayBuffer") return false;
    var slice = NATIVE_UINT8_ARRAY || prototype === ArrayBufferPrototype ? nativeSlice : prototype && prototype.slice;
    if (CHECK_BY_CLONING === void 0 && postMessage) CHECK_BY_CLONING = !fails(function() {
      var Constructor = prototype && prototype.constructor;
      var buffer = NATIVE_UINT8_ARRAY ? new Uint8Array2(1).buffer : new Constructor(1);
      postMessage(null, [buffer]);
      return arrayBufferByteLength(buffer) !== 0 || throwsOnDetached(buffer, slice);
    });
    return throwsOnDetached(O, slice) || !!CHECK_BY_CLONING && arrayBufferByteLength(O) === 0 && fails(function() {
      postMessage(O);
    });
  };
}));
var require_es_array_buffer_detached = /* @__PURE__ */ __commonJSMin((() => {
  var DESCRIPTORS = require_descriptors();
  var fails = require_fails();
  var defineBuiltInAccessor = require_define_built_in_accessor();
  var uncurryThisAccessor = require_function_uncurry_this_accessor();
  var arrayBufferByteLength = require_array_buffer_byte_length();
  var isDetached = require_array_buffer_is_detached();
  var ArrayBufferPrototype = ArrayBuffer.prototype;
  var nativeGetter = uncurryThisAccessor(ArrayBufferPrototype, "detached", "get");
  if (DESCRIPTORS && (!nativeGetter || !fails(function() {
    nativeGetter({});
  }))) defineBuiltInAccessor(ArrayBufferPrototype, "detached", {
    configurable: true,
    get: function detached() {
      return !arrayBufferByteLength(this) && isDetached(this);
    }
  });
}));
var require_to_index = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var toIntegerOrInfinity = require_to_integer_or_infinity();
  var toLength = require_to_length();
  var $RangeError = RangeError;
  module.exports = function(it) {
    if (it === void 0) return 0;
    var number = toIntegerOrInfinity(it);
    var length = toLength(number);
    if (number !== length) throw new $RangeError("Wrong length or index");
    return length;
  };
}));
var require_array_buffer_not_detached = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var isDetached = require_array_buffer_is_detached();
  var $TypeError = TypeError;
  module.exports = function(it) {
    if (isDetached(it)) throw new $TypeError("ArrayBuffer is detached");
    return it;
  };
}));
var require_array_buffer_copy_bytes = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var globalThis2 = require_global_this();
  var call = require_function_call();
  module.exports = function(source, target, length) {
    var Uint8Array2 = globalThis2.Uint8Array;
    var bytes = new Uint8Array2(source, 0, length);
    call(Uint8Array2.prototype.set, new Uint8Array2(target, 0, length), bytes);
  };
}));
var require_function_uncurry_this_clause = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var classofRaw = require_classof_raw();
  var uncurryThis = require_function_uncurry_this();
  module.exports = function(fn) {
    if (classofRaw(fn) === "Function") return uncurryThis(fn);
  };
}));
var require_detach_transferable = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var globalThis2 = require_global_this();
  var uncurryThis = require_function_uncurry_this_clause();
  var arrayBufferByteLength = require_array_buffer_byte_length();
  var isDetached = require_array_buffer_is_detached();
  var enforceInternalState = require_internal_state().enforce;
  var postMessage = require_message_channel_post();
  var PROPER_STRUCTURED_CLONE_TRANSFER = require_structured_clone_proper_transfer();
  var structuredClone = globalThis2.structuredClone;
  var TypeError2 = globalThis2.TypeError;
  var supported;
  var nativeTransfer;
  var markDetached;
  var isSupported = function() {
    if (supported !== void 0) return supported;
    var ArrayBuffer2 = globalThis2.ArrayBuffer;
    if (!ArrayBuffer2) return PROPER_STRUCTURED_CLONE_TRANSFER;
    supported = PROPER_STRUCTURED_CLONE_TRANSFER;
    try {
      if (supported) nativeTransfer = !postMessage && uncurryThis(ArrayBuffer2.prototype.transfer);
      else {
        var buffer = new ArrayBuffer2(2);
        if (buffer.byteLength !== 2) return false;
        postMessage(null, [buffer]);
        if (buffer.byteLength !== 0) return false;
        markDetached = !isDetached(buffer);
        supported = true;
      }
    } catch (error) {
    }
    return supported;
  };
  var detach = function(transferable) {
    if (!isSupported()) throw new TypeError2("ArrayBuffer is not detachable");
    if (PROPER_STRUCTURED_CLONE_TRANSFER) {
      structuredClone(transferable, { transfer: [transferable] });
      if (isDetached(transferable)) return;
    }
    if (postMessage) {
      postMessage(null, [transferable]);
      if (markDetached && arrayBufferByteLength(transferable) === 0) enforceInternalState(transferable).detached = true;
    } else if (nativeTransfer) try {
      nativeTransfer(transferable);
    } catch (error) {
    }
  };
  detach.isSupported = isSupported;
  module.exports = (PROPER_STRUCTURED_CLONE_TRANSFER || !!postMessage) && (!globalThis2.ArrayBuffer || isSupported()) && detach;
}));
var require_array_buffer_transfer = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var globalThis2 = require_global_this();
  var fails = require_fails();
  var uncurryThis = require_function_uncurry_this();
  var uncurryThisAccessor = require_function_uncurry_this_accessor();
  var toIndex = require_to_index();
  var notDetached = require_array_buffer_not_detached();
  var isDetached = require_array_buffer_is_detached();
  var arrayBufferByteLength = require_array_buffer_byte_length();
  var copyBytes = require_array_buffer_copy_bytes();
  var detachTransferable = require_detach_transferable();
  var PROPER_STRUCTURED_CLONE_TRANSFER = require_structured_clone_proper_transfer();
  var structuredClone = globalThis2.structuredClone;
  var ArrayBuffer2 = globalThis2.ArrayBuffer;
  var DataView2 = globalThis2.DataView;
  var TypeError2 = globalThis2.TypeError;
  var RangeError2 = globalThis2.RangeError;
  var min = Math.min;
  var ArrayBufferPrototype = ArrayBuffer2.prototype;
  var DataViewPrototype = DataView2.prototype;
  var isResizable = uncurryThisAccessor(ArrayBufferPrototype, "resizable", "get");
  var maxByteLength = uncurryThisAccessor(ArrayBufferPrototype, "maxByteLength", "get");
  var getInt8 = uncurryThis(DataViewPrototype.getInt8);
  var setInt8 = uncurryThis(DataViewPrototype.setInt8);
  var throwNotDetachable = function(error) {
    if (error.name === "DataCloneError") throw new TypeError2("ArrayBuffer is not detachable");
    throw error;
  };
  module.exports = detachTransferable && detachTransferable.isSupported() && function(arrayBuffer, newLength, preserveResizability) {
    var byteLength = arrayBufferByteLength(arrayBuffer);
    var newByteLength = newLength === void 0 ? byteLength : toIndex(newLength);
    var fixedLength = !isResizable || !isResizable(arrayBuffer);
    var newBuffer;
    notDetached(arrayBuffer);
    byteLength = arrayBufferByteLength(arrayBuffer);
    if (PROPER_STRUCTURED_CLONE_TRANSFER && byteLength === newByteLength && (preserveResizability || fixedLength)) {
      try {
        newBuffer = structuredClone(arrayBuffer, { transfer: [arrayBuffer] });
      } catch (error) {
        throwNotDetachable(error);
      }
      if (isDetached(arrayBuffer)) return newBuffer;
    }
    var options = preserveResizability && !fixedLength && maxByteLength ? { maxByteLength: maxByteLength(arrayBuffer) } : void 0;
    try {
      newBuffer = new ArrayBuffer2(newByteLength, options);
    } catch (error) {
      if (error instanceof TypeError2) throw new RangeError2("Wrong length");
      throw error;
    }
    var copyLength = min(newByteLength, byteLength);
    if (copyLength && fails(function() {
      copyBytes(arrayBuffer, newBuffer, copyLength);
    })) {
      var a = new DataView2(arrayBuffer);
      var b = new DataView2(newBuffer);
      for (var i = 0; i < copyLength; i++) setInt8(b, i, getInt8(a, i));
    }
    try {
      detachTransferable(arrayBuffer);
    } catch (error) {
      throwNotDetachable(error);
    }
    if (!isDetached(arrayBuffer)) throw new TypeError2("ArrayBuffer is not detachable");
    return newBuffer;
  };
}));
var require_array_buffer_transfer_forced = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var globalThis2 = require_global_this();
  var ENVIRONMENT = require_environment();
  var process = ENVIRONMENT === "NODE" && globalThis2.process;
  var Deno2 = ENVIRONMENT === "DENO" && globalThis2.Deno;
  var nodeVersions = process && process.versions;
  var denoVersion = Deno2 && Deno2.version;
  module.exports = !!nodeVersions && /^(?:21\.|22\.[0-3]\.)/.test(nodeVersions.node) || !!denoVersion && /^1\.(?:3[3-9]|4[0-3])\./.test(denoVersion.deno);
}));
var require_es_array_buffer_transfer = /* @__PURE__ */ __commonJSMin((() => {
  var $ = require_export();
  var $transfer = require_array_buffer_transfer();
  var FORCED = require_array_buffer_transfer_forced();
  if ($transfer) $({
    target: "ArrayBuffer",
    proto: true,
    forced: FORCED
  }, { transfer: function transfer() {
    return $transfer(this, arguments.length ? arguments[0] : void 0, true);
  } });
}));
var require_es_array_buffer_transfer_to_fixed_length = /* @__PURE__ */ __commonJSMin((() => {
  var $ = require_export();
  var $transfer = require_array_buffer_transfer();
  var FORCED = require_array_buffer_transfer_forced();
  if ($transfer) $({
    target: "ArrayBuffer",
    proto: true,
    forced: FORCED
  }, { transferToFixedLength: function transferToFixedLength() {
    return $transfer(this, arguments.length ? arguments[0] : void 0, false);
  } });
}));
var require_an_instance = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var isPrototypeOf = require_object_is_prototype_of();
  var $TypeError = TypeError;
  module.exports = function(it, Prototype) {
    if (isPrototypeOf(Prototype, it)) return it;
    throw new $TypeError("Incorrect invocation");
  };
}));
var require_create_property = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var DESCRIPTORS = require_descriptors();
  var definePropertyModule = require_object_define_property();
  var createPropertyDescriptor = require_create_property_descriptor();
  module.exports = function(object, key, value) {
    if (DESCRIPTORS) definePropertyModule.f(object, key, createPropertyDescriptor(0, value));
    else object[key] = value;
  };
}));
var require_iterators_core = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var fails = require_fails();
  var isCallable = require_is_callable();
  var isObject = require_is_object();
  var create = require_object_create();
  var getPrototypeOf = require_object_get_prototype_of();
  var defineBuiltIn = require_define_built_in();
  var wellKnownSymbol = require_well_known_symbol();
  var IS_PURE = require_is_pure();
  var ITERATOR = wellKnownSymbol("iterator");
  var BUGGY_SAFARI_ITERATORS = false;
  var IteratorPrototype;
  var PrototypeOfArrayIteratorPrototype;
  var arrayIterator;
  if ([].keys) {
    arrayIterator = [].keys();
    if (!("next" in arrayIterator)) BUGGY_SAFARI_ITERATORS = true;
    else {
      PrototypeOfArrayIteratorPrototype = getPrototypeOf(getPrototypeOf(arrayIterator));
      if (PrototypeOfArrayIteratorPrototype !== Object.prototype) IteratorPrototype = PrototypeOfArrayIteratorPrototype;
    }
  }
  if (!isObject(IteratorPrototype) || fails(function() {
    var test = {};
    return IteratorPrototype[ITERATOR].call(test) !== test;
  })) IteratorPrototype = {};
  else if (IS_PURE) IteratorPrototype = create(IteratorPrototype);
  if (!isCallable(IteratorPrototype[ITERATOR])) defineBuiltIn(IteratorPrototype, ITERATOR, function() {
    return this;
  });
  module.exports = {
    IteratorPrototype,
    BUGGY_SAFARI_ITERATORS
  };
}));
var require_es_iterator_constructor = /* @__PURE__ */ __commonJSMin((() => {
  var $ = require_export();
  var globalThis2 = require_global_this();
  var anInstance = require_an_instance();
  var anObject = require_an_object();
  var isCallable = require_is_callable();
  var getPrototypeOf = require_object_get_prototype_of();
  var defineBuiltInAccessor = require_define_built_in_accessor();
  var getOwnPropertyDescriptor = require_object_get_own_property_descriptor().f;
  var createProperty = require_create_property();
  var fails = require_fails();
  var hasOwn = require_has_own_property();
  var wellKnownSymbol = require_well_known_symbol();
  var IteratorPrototype = require_iterators_core().IteratorPrototype;
  var DESCRIPTORS = require_descriptors();
  var IS_PURE = require_is_pure();
  var CONSTRUCTOR = "constructor";
  var ITERATOR = "Iterator";
  var TO_STRING_TAG = wellKnownSymbol("toStringTag");
  var $TypeError = TypeError;
  var NativeIterator = globalThis2[ITERATOR];
  var FORCED = IS_PURE || !isCallable(NativeIterator) || NativeIterator.prototype !== IteratorPrototype || !fails(function() {
    NativeIterator({});
  });
  var IteratorConstructor = function Iterator2() {
    anInstance(this, IteratorPrototype);
    if (getPrototypeOf(this) === IteratorPrototype) throw new $TypeError("Abstract class Iterator not directly constructable");
  };
  var defineIteratorPrototypeAccessor = function(key, value) {
    if (DESCRIPTORS) defineBuiltInAccessor(IteratorPrototype, key, {
      configurable: true,
      get: function() {
        return value;
      },
      set: function(replacement) {
        anObject(this);
        if (this === IteratorPrototype) throw new $TypeError("You can't redefine this property");
        if (hasOwn(this, key)) this[key] = replacement;
        else createProperty(this, key, replacement);
      }
    });
    else IteratorPrototype[key] = value;
  };
  var HAS_ACCESSORS = (getOwnPropertyDescriptor(IteratorPrototype, TO_STRING_TAG) || {}).get;
  if (!HAS_ACCESSORS) defineIteratorPrototypeAccessor(TO_STRING_TAG, ITERATOR);
  if (FORCED || !HAS_ACCESSORS || !hasOwn(IteratorPrototype, CONSTRUCTOR) || IteratorPrototype[CONSTRUCTOR] === Object) defineIteratorPrototypeAccessor(CONSTRUCTOR, FORCED ? IteratorConstructor : NativeIterator);
  IteratorConstructor.prototype = IteratorPrototype;
  $({
    global: true,
    constructor: true,
    forced: FORCED
  }, { Iterator: IteratorConstructor });
}));
var require_function_bind_context = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var uncurryThis = require_function_uncurry_this_clause();
  var aCallable = require_a_callable();
  var NATIVE_BIND = require_function_bind_native();
  var bind = uncurryThis(uncurryThis.bind);
  module.exports = function(fn, that) {
    aCallable(fn);
    return that === void 0 ? fn : NATIVE_BIND ? bind(fn, that) : function() {
      return fn.apply(that, arguments);
    };
  };
}));
var require_iterators = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  module.exports = Object.create ? /* @__PURE__ */ Object.create(null) : {};
}));
var require_is_array_iterator_method = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var wellKnownSymbol = require_well_known_symbol();
  var Iterators = require_iterators();
  var ITERATOR = wellKnownSymbol("iterator");
  var ArrayPrototype = Array.prototype;
  module.exports = function(it) {
    return it !== void 0 && (Iterators.Array === it || ArrayPrototype[ITERATOR] === it);
  };
}));
var require_get_iterator_method_internal = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var classof = require_classof_raw();
  var isNullOrUndefined = require_is_null_or_undefined();
  var getMethod = require_get_method();
  var wellKnownSymbol = require_well_known_symbol();
  var USE_SYMBOL_AS_UID = require_use_symbol_as_uid();
  var ITERATOR = wellKnownSymbol("iterator");
  var ArrayPrototype = Array.prototype;
  module.exports = function(it) {
    if (!isNullOrUndefined(it)) {
      var method = getMethod(it, ITERATOR);
      if (method !== void 0) return method;
      if (!USE_SYMBOL_AS_UID) method = getMethod(it, "@@iterator");
      return method !== void 0 ? method : classof(it) === "Arguments" ? ArrayPrototype[ITERATOR] : void 0;
    }
  };
}));
var require_get_iterator_internal = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var call = require_function_call();
  var isCallable = require_is_callable();
  var anObject = require_an_object();
  var tryToString = require_try_to_string();
  var getIteratorMethod = require_get_iterator_method_internal();
  var $TypeError = TypeError;
  module.exports = function(argument, usingIterator) {
    var iteratorMethod = arguments.length < 2 ? getIteratorMethod(argument) : usingIterator;
    if (isCallable(iteratorMethod)) return anObject(call(iteratorMethod, argument));
    throw new $TypeError(tryToString(argument) + " is not iterable");
  };
}));
var require_iterator_close = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var call = require_function_call();
  var anObject = require_an_object();
  var getMethod = require_get_method();
  module.exports = function(iterator, kind, value) {
    var innerResult, innerError;
    anObject(iterator);
    try {
      innerResult = getMethod(iterator, "return");
      if (innerResult === void 0) {
        if (kind === "throw") throw value;
        return value;
      }
      innerResult = call(innerResult, iterator);
    } catch (error) {
      innerError = true;
      innerResult = error;
    }
    if (kind === "throw") throw value;
    if (innerError) throw innerResult;
    anObject(innerResult);
    return value;
  };
}));
var require_iterate = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var bind = require_function_bind_context();
  var call = require_function_call();
  var anObject = require_an_object();
  var tryToString = require_try_to_string();
  var isArrayIteratorMethod = require_is_array_iterator_method();
  var lengthOfArrayLike = require_length_of_array_like();
  var isPrototypeOf = require_object_is_prototype_of();
  var getIterator = require_get_iterator_internal();
  var getIteratorMethod = require_get_iterator_method_internal();
  var iteratorClose = require_iterator_close();
  var $TypeError = TypeError;
  var Result = function(stopped, result) {
    this.stopped = stopped;
    this.result = result;
  };
  var ResultPrototype = Result.prototype;
  module.exports = function(iterable, unboundFunction, options) {
    var that = options && options.that;
    var AS_ENTRIES = !!(options && options.AS_ENTRIES);
    var IS_RECORD = !!(options && options.IS_RECORD);
    var IS_ITERATOR = !!(options && options.IS_ITERATOR);
    var INTERRUPTED = !!(options && options.INTERRUPTED);
    var fn = bind(unboundFunction, that);
    var iterator, iterFn, index, result, next, step;
    var stop = function(condition) {
      var $iterator = iterator;
      iterator = void 0;
      if ($iterator) iteratorClose($iterator, "normal");
      return new Result(true, condition);
    };
    var callFn = function(value2) {
      if (AS_ENTRIES) {
        anObject(value2);
        return INTERRUPTED ? fn(value2[0], value2[1], stop) : fn(value2[0], value2[1]);
      }
      return INTERRUPTED ? fn(value2, stop) : fn(value2);
    };
    if (IS_RECORD) iterator = iterable.iterator;
    else if (IS_ITERATOR) iterator = iterable;
    else {
      iterFn = getIteratorMethod(iterable);
      if (iterFn === void 0) throw new $TypeError(tryToString(iterable) + " is not iterable");
      if (isArrayIteratorMethod(iterFn)) {
        for (index = 0; lengthOfArrayLike(iterable) > index; index++) {
          result = callFn(iterable[index]);
          if (result && isPrototypeOf(ResultPrototype, result)) return result;
        }
        return new Result(false);
      }
      iterator = getIterator(iterable, iterFn);
    }
    next = IS_RECORD ? iterable.next : iterator.next;
    while (!(step = anObject(call(next, iterator))).done) {
      var value = step.value;
      try {
        result = callFn(value);
      } catch (error) {
        if (iterator) iteratorClose(iterator, "throw", error);
        else throw error;
      }
      if (typeof result == "object" && result && isPrototypeOf(ResultPrototype, result)) return result;
    }
    return new Result(false);
  };
}));
var require_get_iterator_direct = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  module.exports = function(obj) {
    return {
      iterator: obj,
      next: obj.next,
      done: false
    };
  };
}));
var require_iterator_helper_without_closing_on_early_error = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var globalThis2 = require_global_this();
  module.exports = function(METHOD_NAME, ExpectedError) {
    var Iterator2 = globalThis2.Iterator;
    var IteratorPrototype = Iterator2 && Iterator2.prototype;
    var method = IteratorPrototype && IteratorPrototype[METHOD_NAME];
    var CLOSED = false;
    if (method) try {
      method.call({
        next: function() {
          return { done: true };
        },
        "return": function() {
          CLOSED = true;
        }
      }, -1);
    } catch (error) {
      if (!(error instanceof ExpectedError)) CLOSED = false;
    }
    if (!CLOSED) return method;
  };
}));
var require_es_iterator_for_each = /* @__PURE__ */ __commonJSMin((() => {
  var $ = require_export();
  var call = require_function_call();
  var iterate = require_iterate();
  var aCallable = require_a_callable();
  var anObject = require_an_object();
  var getIteratorDirect = require_get_iterator_direct();
  var iteratorClose = require_iterator_close();
  var forEachWithoutClosingOnEarlyError = require_iterator_helper_without_closing_on_early_error()("forEach", TypeError);
  $({
    target: "Iterator",
    proto: true,
    real: true,
    forced: forEachWithoutClosingOnEarlyError
  }, { forEach: function forEach(fn) {
    anObject(this);
    try {
      aCallable(fn);
    } catch (error) {
      iteratorClose(this, "throw", error);
    }
    if (forEachWithoutClosingOnEarlyError) return call(forEachWithoutClosingOnEarlyError, this, fn);
    var record = getIteratorDirect(this);
    var counter = 0;
    iterate(record, function(value) {
      fn(value, counter++);
    }, { IS_RECORD: true });
  } });
}));
var require_array_buffer_basic_detection = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  module.exports = typeof ArrayBuffer != "undefined" && typeof DataView != "undefined";
}));
var require_to_string_tag_support = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var TO_STRING_TAG = require_well_known_symbol()("toStringTag");
  var test = {};
  test[TO_STRING_TAG] = "z";
  module.exports = String(test) === "[object z]";
}));
var require_classof = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var TO_STRING_TAG_SUPPORT = require_to_string_tag_support();
  var isCallable = require_is_callable();
  var classofRaw = require_classof_raw();
  var TO_STRING_TAG = require_well_known_symbol()("toStringTag");
  var $Object = Object;
  var CORRECT_ARGUMENTS = classofRaw(/* @__PURE__ */ (function() {
    return arguments;
  })()) === "Arguments";
  var tryGet = function(it, key) {
    try {
      return it[key];
    } catch (error) {
    }
  };
  module.exports = TO_STRING_TAG_SUPPORT ? classofRaw : function(it) {
    var O, tag, result;
    return it === void 0 ? "Undefined" : it === null ? "Null" : typeof (tag = tryGet(O = $Object(it), TO_STRING_TAG)) == "string" ? tag : CORRECT_ARGUMENTS ? classofRaw(O) : (result = classofRaw(O)) === "Object" && isCallable(O.callee) ? "Arguments" : result;
  };
}));
var require_is_possible_prototype = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var isObject = require_is_object();
  module.exports = function(argument) {
    return isObject(argument) || argument === null;
  };
}));
var require_a_possible_prototype = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var isPossiblePrototype = require_is_possible_prototype();
  var $String = String;
  var $TypeError = TypeError;
  module.exports = function(argument) {
    if (isPossiblePrototype(argument)) return argument;
    throw new $TypeError("Can't set " + $String(argument) + " as a prototype");
  };
}));
var require_object_set_prototype_of = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var uncurryThisAccessor = require_function_uncurry_this_accessor();
  var isObject = require_is_object();
  var requireObjectCoercible = require_require_object_coercible();
  var aPossiblePrototype = require_a_possible_prototype();
  module.exports = Object.setPrototypeOf || ("__proto__" in {} ? (function() {
    var CORRECT_SETTER = false;
    var test = {};
    var setter;
    try {
      setter = uncurryThisAccessor(Object.prototype, "__proto__", "set");
      setter(test, []);
      CORRECT_SETTER = test instanceof Array;
    } catch (error) {
    }
    return function setPrototypeOf(O, proto) {
      requireObjectCoercible(O);
      aPossiblePrototype(proto);
      if (!isObject(O)) return O;
      if (CORRECT_SETTER) setter(O, proto);
      else O.__proto__ = proto;
      return O;
    };
  })() : void 0);
}));
var require_array_buffer_view_core = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var NATIVE_ARRAY_BUFFER = require_array_buffer_basic_detection();
  var DESCRIPTORS = require_descriptors();
  var globalThis2 = require_global_this();
  var isCallable = require_is_callable();
  var isObject = require_is_object();
  var hasOwn = require_has_own_property();
  var classof = require_classof();
  var tryToString = require_try_to_string();
  var createNonEnumerableProperty = require_create_non_enumerable_property();
  var defineBuiltIn = require_define_built_in();
  var defineBuiltInAccessor = require_define_built_in_accessor();
  var isPrototypeOf = require_object_is_prototype_of();
  var getPrototypeOf = require_object_get_prototype_of();
  var setPrototypeOf = require_object_set_prototype_of();
  var wellKnownSymbol = require_well_known_symbol();
  var uid = require_uid();
  var InternalStateModule = require_internal_state();
  var enforceInternalState = InternalStateModule.enforce;
  var getInternalState = InternalStateModule.get;
  var Int8Array2 = globalThis2.Int8Array;
  var Int8ArrayPrototype = Int8Array2 && Int8Array2.prototype;
  var Uint8ClampedArray = globalThis2.Uint8ClampedArray;
  var Uint8ClampedArrayPrototype = Uint8ClampedArray && Uint8ClampedArray.prototype;
  var TypedArray = Int8Array2 && getPrototypeOf(Int8Array2);
  var TypedArrayPrototype = Int8ArrayPrototype && getPrototypeOf(Int8ArrayPrototype);
  var ObjectPrototype = Object.prototype;
  var TypeError2 = globalThis2.TypeError;
  var TO_STRING_TAG = wellKnownSymbol("toStringTag");
  var TYPED_ARRAY_TAG = uid("TYPED_ARRAY_TAG");
  var TYPED_ARRAY_CONSTRUCTOR = "TypedArrayConstructor";
  var NATIVE_ARRAY_BUFFER_VIEWS = NATIVE_ARRAY_BUFFER && !!setPrototypeOf && classof(globalThis2.opera) !== "Opera";
  var TYPED_ARRAY_TAG_REQUIRED = false;
  var NAME;
  var Constructor;
  var Prototype;
  var TypedArrayConstructorsList = {
    Int8Array: 1,
    Uint8Array: 1,
    Uint8ClampedArray: 1,
    Int16Array: 2,
    Uint16Array: 2,
    Int32Array: 4,
    Uint32Array: 4,
    Float32Array: 4,
    Float64Array: 8
  };
  var OptionalTypedArrayConstructorsList = {
    Float16Array: 2,
    BigInt64Array: 8,
    BigUint64Array: 8
  };
  var isView = function isView2(it) {
    if (!isObject(it)) return false;
    var klass = classof(it);
    return klass === "DataView" || hasOwn(TypedArrayConstructorsList, klass) || hasOwn(OptionalTypedArrayConstructorsList, klass);
  };
  var getTypedArrayConstructor = function(it) {
    var proto = getPrototypeOf(it);
    if (!isObject(proto)) return;
    var state = getInternalState(proto);
    return state && hasOwn(state, TYPED_ARRAY_CONSTRUCTOR) ? state[TYPED_ARRAY_CONSTRUCTOR] : getTypedArrayConstructor(proto);
  };
  var isTypedArray = function(it) {
    if (!isObject(it)) return false;
    var klass = classof(it);
    return hasOwn(TypedArrayConstructorsList, klass) || hasOwn(OptionalTypedArrayConstructorsList, klass);
  };
  var aTypedArray = function(it) {
    if (isTypedArray(it)) return it;
    throw new TypeError2("Target is not a typed array");
  };
  var aTypedArrayConstructor = function(C) {
    if (isCallable(C) && (!setPrototypeOf || isPrototypeOf(TypedArray, C))) return C;
    throw new TypeError2(tryToString(C) + " is not a typed array constructor");
  };
  var exportTypedArrayMethod = function(KEY, property, forced, options) {
    if (!DESCRIPTORS) return;
    if (forced) for (var ARRAY in TypedArrayConstructorsList) {
      var TypedArrayConstructor = globalThis2[ARRAY];
      if (TypedArrayConstructor && hasOwn(TypedArrayConstructor.prototype, KEY)) try {
        delete TypedArrayConstructor.prototype[KEY];
      } catch (error) {
        try {
          TypedArrayConstructor.prototype[KEY] = property;
        } catch (error2) {
        }
      }
    }
    if (!TypedArrayPrototype[KEY] || forced) defineBuiltIn(TypedArrayPrototype, KEY, forced ? property : NATIVE_ARRAY_BUFFER_VIEWS && Int8ArrayPrototype[KEY] || property, options);
  };
  var exportTypedArrayStaticMethod = function(KEY, property, forced) {
    var ARRAY, TypedArrayConstructor;
    if (!DESCRIPTORS) return;
    if (setPrototypeOf) {
      if (forced) for (ARRAY in TypedArrayConstructorsList) {
        TypedArrayConstructor = globalThis2[ARRAY];
        if (TypedArrayConstructor && hasOwn(TypedArrayConstructor, KEY)) try {
          delete TypedArrayConstructor[KEY];
        } catch (error) {
        }
      }
      if (!TypedArray[KEY] || forced) try {
        return defineBuiltIn(TypedArray, KEY, forced ? property : NATIVE_ARRAY_BUFFER_VIEWS && TypedArray[KEY] || property);
      } catch (error) {
      }
      else return;
    }
    for (ARRAY in TypedArrayConstructorsList) {
      TypedArrayConstructor = globalThis2[ARRAY];
      if (TypedArrayConstructor && (!TypedArrayConstructor[KEY] || forced)) defineBuiltIn(TypedArrayConstructor, KEY, property);
    }
  };
  for (NAME in TypedArrayConstructorsList) {
    Constructor = globalThis2[NAME];
    Prototype = Constructor && Constructor.prototype;
    if (Prototype) enforceInternalState(Prototype)[TYPED_ARRAY_CONSTRUCTOR] = Constructor;
    else NATIVE_ARRAY_BUFFER_VIEWS = false;
  }
  for (NAME in OptionalTypedArrayConstructorsList) {
    Constructor = globalThis2[NAME];
    Prototype = Constructor && Constructor.prototype;
    if (Prototype) enforceInternalState(Prototype)[TYPED_ARRAY_CONSTRUCTOR] = Constructor;
  }
  if (!NATIVE_ARRAY_BUFFER_VIEWS || !isCallable(TypedArray) || TypedArray === Function.prototype) {
    TypedArray = function TypedArray2() {
      throw new TypeError2("Incorrect invocation");
    };
    if (NATIVE_ARRAY_BUFFER_VIEWS) {
      for (NAME in TypedArrayConstructorsList) if (globalThis2[NAME]) setPrototypeOf(globalThis2[NAME], TypedArray);
    }
  }
  if (!NATIVE_ARRAY_BUFFER_VIEWS || !TypedArrayPrototype || TypedArrayPrototype === ObjectPrototype) {
    TypedArrayPrototype = TypedArray.prototype;
    if (NATIVE_ARRAY_BUFFER_VIEWS) {
      for (NAME in TypedArrayConstructorsList) if (globalThis2[NAME]) setPrototypeOf(globalThis2[NAME].prototype, TypedArrayPrototype);
    }
  }
  if (NATIVE_ARRAY_BUFFER_VIEWS && getPrototypeOf(Uint8ClampedArrayPrototype) !== TypedArrayPrototype) setPrototypeOf(Uint8ClampedArrayPrototype, TypedArrayPrototype);
  if (DESCRIPTORS && !hasOwn(TypedArrayPrototype, TO_STRING_TAG)) {
    TYPED_ARRAY_TAG_REQUIRED = true;
    defineBuiltInAccessor(TypedArrayPrototype, TO_STRING_TAG, {
      configurable: true,
      get: function() {
        return isObject(this) ? this[TYPED_ARRAY_TAG] : void 0;
      }
    });
    for (NAME in TypedArrayConstructorsList) if (globalThis2[NAME]) createNonEnumerableProperty(globalThis2[NAME].prototype, TYPED_ARRAY_TAG, NAME);
  }
  module.exports = {
    NATIVE_ARRAY_BUFFER_VIEWS,
    TYPED_ARRAY_TAG: TYPED_ARRAY_TAG_REQUIRED && TYPED_ARRAY_TAG,
    aTypedArray,
    aTypedArrayConstructor,
    exportTypedArrayMethod,
    exportTypedArrayStaticMethod,
    getTypedArrayConstructor,
    isView,
    isTypedArray,
    TypedArray,
    TypedArrayPrototype
  };
}));
var require_es_typed_array_to_reversed = /* @__PURE__ */ __commonJSMin((() => {
  var lengthOfArrayLike = require_length_of_array_like();
  var ArrayBufferViewCore = require_array_buffer_view_core();
  var aTypedArray = ArrayBufferViewCore.aTypedArray;
  var exportTypedArrayMethod = ArrayBufferViewCore.exportTypedArrayMethod;
  var getTypedArrayConstructor = ArrayBufferViewCore.getTypedArrayConstructor;
  exportTypedArrayMethod("toReversed", function toReversed() {
    var O = aTypedArray(this);
    var len = lengthOfArrayLike(O);
    var A = new (getTypedArrayConstructor(O))(len);
    var k = 0;
    for (; k < len; k++) A[k] = O[len - k - 1];
    return A;
  });
}));
var require_array_from_constructor_and_list = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var lengthOfArrayLike = require_length_of_array_like();
  module.exports = function(Constructor, list, $length) {
    var index = 0;
    var length = arguments.length > 2 ? $length : lengthOfArrayLike(list);
    var result = new Constructor(length);
    while (length > index) result[index] = list[index++];
    return result;
  };
}));
var require_es_typed_array_to_sorted = /* @__PURE__ */ __commonJSMin((() => {
  var globalThis2 = require_global_this();
  var ArrayBufferViewCore = require_array_buffer_view_core();
  var uncurryThis = require_function_uncurry_this();
  var aCallable = require_a_callable();
  var arrayFromConstructorAndList = require_array_from_constructor_and_list();
  var fails = require_fails();
  var aTypedArray = ArrayBufferViewCore.aTypedArray;
  var getTypedArrayConstructor = ArrayBufferViewCore.getTypedArrayConstructor;
  var exportTypedArrayMethod = ArrayBufferViewCore.exportTypedArrayMethod;
  var sort = uncurryThis(ArrayBufferViewCore.TypedArrayPrototype.sort);
  var Float16Array = globalThis2.Float16Array;
  exportTypedArrayMethod("toSorted", function toSorted(compareFn) {
    if (compareFn !== void 0) aCallable(compareFn);
    var O = aTypedArray(this);
    return sort(arrayFromConstructorAndList(getTypedArrayConstructor(O), O), compareFn);
  }, !!Float16Array && fails(function() {
    return new Float16Array([1, -1]).toSorted()[0] !== -1;
  }));
}));
var require_is_big_int_array = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var classof = require_classof();
  module.exports = function(it) {
    var klass = classof(it);
    return klass === "BigInt64Array" || klass === "BigUint64Array";
  };
}));
var require_to_big_int = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var toPrimitive = require_to_primitive();
  var $TypeError = TypeError;
  module.exports = function(argument) {
    var prim = toPrimitive(argument, "number");
    if (typeof prim == "number") throw new $TypeError("Can't convert number to bigint");
    return BigInt(prim);
  };
}));
var require_es_typed_array_with = /* @__PURE__ */ __commonJSMin((() => {
  var globalThis2 = require_global_this();
  var ArrayBufferViewCore = require_array_buffer_view_core();
  var isBigIntArray = require_is_big_int_array();
  var lengthOfArrayLike = require_length_of_array_like();
  var toIntegerOrInfinity = require_to_integer_or_infinity();
  var toBigInt = require_to_big_int();
  var aTypedArray = ArrayBufferViewCore.aTypedArray;
  var getTypedArrayConstructor = ArrayBufferViewCore.getTypedArrayConstructor;
  var exportTypedArrayMethod = ArrayBufferViewCore.exportTypedArrayMethod;
  var $RangeError = RangeError;
  var BigInt64Array = globalThis2.BigInt64Array;
  var PROPER_ORDER = (function() {
    try {
      (/* @__PURE__ */ new Int8Array(1))["with"](2, { valueOf: function() {
        throw 8;
      } });
    } catch (error) {
      return error === 8;
    }
  })();
  var THROW_ON_VALID_ARGUMENTS = PROPER_ORDER && (function() {
    try {
      (/* @__PURE__ */ new Int8Array(1))["with"](-0.5, 1);
      if (BigInt64Array) new BigInt64Array(1)["with"](0, BigInt(1));
    } catch (error) {
      return true;
    }
  })();
  exportTypedArrayMethod("with", { "with": function(index, value) {
    var O = aTypedArray(this);
    var len = lengthOfArrayLike(O);
    var relativeIndex = toIntegerOrInfinity(index);
    var actualIndex = relativeIndex < 0 ? len + relativeIndex : relativeIndex;
    var numericValue = isBigIntArray(O) ? toBigInt(value) : +value;
    if (actualIndex >= len || actualIndex < 0) throw new $RangeError("Incorrect index");
    var A = new (getTypedArrayConstructor(O))(len);
    var k = 0;
    for (; k < len; k++) A[k] = k === actualIndex ? numericValue : O[k];
    return A;
  } }["with"], !PROPER_ORDER || THROW_ON_VALID_ARGUMENTS);
}));
var require_an_object_or_undefined = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var isObject = require_is_object();
  var $String = String;
  var $TypeError = TypeError;
  module.exports = function(argument) {
    if (argument === void 0 || isObject(argument)) return argument;
    throw new $TypeError($String(argument) + " is not an object or undefined");
  };
}));
var require_a_string = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var $TypeError = TypeError;
  module.exports = function(argument) {
    if (typeof argument == "string") return argument;
    throw new $TypeError("Argument is not a string");
  };
}));
var require_base64_map = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var commonAlphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  var base64Alphabet = commonAlphabet + "+/";
  var base64UrlAlphabet = commonAlphabet + "-_";
  var inverse = function(characters) {
    var result = {};
    var index = 0;
    for (; index < 64; index++) result[characters.charAt(index)] = index;
    return result;
  };
  module.exports = {
    i2c: base64Alphabet,
    c2i: inverse(base64Alphabet),
    i2cUrl: base64UrlAlphabet,
    c2iUrl: inverse(base64UrlAlphabet)
  };
}));
var require_get_alphabet_option = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var $TypeError = TypeError;
  module.exports = function(options) {
    var alphabet = options && options.alphabet;
    if (alphabet === void 0 || alphabet === "base64" || alphabet === "base64url") return alphabet || "base64";
    throw new $TypeError("Incorrect `alphabet` option");
  };
}));
var require_uint8_array_checked_length = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var globalThis2 = require_global_this();
  var getPrototypeOf = require_object_get_prototype_of();
  var uncurryThisAccessor = require_function_uncurry_this_accessor();
  var notDetached = require_array_buffer_not_detached();
  var Uint8Array2 = globalThis2.Uint8Array;
  var prototype = Uint8Array2 && Uint8Array2.prototype;
  var getLength = prototype && (uncurryThisAccessor(getPrototypeOf(prototype), "length", "get") || uncurryThisAccessor(prototype, "length", "get"));
  module.exports = function(view) {
    if (!getLength) {
      notDetached(view.buffer);
      return view.length;
    }
    var length = getLength(view);
    if (!length) notDetached(view.buffer);
    return length;
  };
}));
var require_uint8_from_base64 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var globalThis2 = require_global_this();
  var uncurryThis = require_function_uncurry_this();
  var anObjectOrUndefined = require_an_object_or_undefined();
  var aString = require_a_string();
  var hasOwn = require_has_own_property();
  var base64Map = require_base64_map();
  var getAlphabetOption = require_get_alphabet_option();
  var checkedLength = require_uint8_array_checked_length();
  var base64Alphabet = base64Map.c2i;
  var base64UrlAlphabet = base64Map.c2iUrl;
  var SyntaxError = globalThis2.SyntaxError;
  var TypeError2 = globalThis2.TypeError;
  var $Array = globalThis2.Array;
  var at = uncurryThis("".charAt);
  var floor = Math.floor;
  var skipAsciiWhitespace = function(string, index) {
    var length = string.length;
    for (; index < length; index++) {
      var chr = at(string, index);
      if (chr !== " " && chr !== "	" && chr !== "\n" && chr !== "\f" && chr !== "\r") break;
    }
    return index;
  };
  var decodeBase64Chunk = function(chunk, alphabet, throwOnExtraBits) {
    var chunkLength = chunk.length;
    if (chunkLength < 4) chunk += chunkLength === 2 ? "AA" : "A";
    var triplet = (alphabet[at(chunk, 0)] << 18) + (alphabet[at(chunk, 1)] << 12) + (alphabet[at(chunk, 2)] << 6) + alphabet[at(chunk, 3)];
    var chunkBytes = [
      triplet >> 16 & 255,
      triplet >> 8 & 255,
      triplet & 255
    ];
    if (chunkLength === 2) {
      if (throwOnExtraBits && chunkBytes[1] !== 0) throw new SyntaxError("Extra bits");
      return [chunkBytes[0]];
    }
    if (chunkLength === 3) {
      if (throwOnExtraBits && chunkBytes[2] !== 0) throw new SyntaxError("Extra bits");
      return [chunkBytes[0], chunkBytes[1]];
    }
    return chunkBytes;
  };
  var writeBytes = function(bytes, elements, written) {
    var elementsLength = elements.length;
    for (var index = 0; index < elementsLength; index++) bytes[written + index] = elements[index];
    return written + elementsLength;
  };
  module.exports = function(string, options, into) {
    aString(string);
    anObjectOrUndefined(options);
    var alphabet = getAlphabetOption(options) === "base64" ? base64Alphabet : base64UrlAlphabet;
    var lastChunkHandling = options ? options.lastChunkHandling : void 0;
    if (lastChunkHandling === void 0) lastChunkHandling = "loose";
    if (lastChunkHandling !== "loose" && lastChunkHandling !== "strict" && lastChunkHandling !== "stop-before-partial") throw new TypeError2("Incorrect `lastChunkHandling` option");
    var maxLength = into ? checkedLength(into) : 9007199254740991;
    var stringLength = string.length;
    var bytes = into || $Array(floor(stringLength * 3 / 4));
    var written = 0;
    var read = 0;
    var chunk = "";
    var index = 0;
    if (maxLength) while (true) {
      index = skipAsciiWhitespace(string, index);
      if (index === stringLength) {
        if (chunk.length > 0) {
          if (lastChunkHandling === "stop-before-partial") break;
          if (lastChunkHandling === "loose") {
            if (chunk.length === 1) throw new SyntaxError("Malformed padding: exactly one additional character");
            written = writeBytes(bytes, decodeBase64Chunk(chunk, alphabet, false), written);
          } else throw new SyntaxError("Missing padding");
        }
        read = stringLength;
        break;
      }
      var chr = at(string, index);
      ++index;
      if (chr === "=") {
        if (chunk.length < 2) throw new SyntaxError("Padding is too early");
        index = skipAsciiWhitespace(string, index);
        if (chunk.length === 2) {
          if (index === stringLength) {
            if (lastChunkHandling === "stop-before-partial") break;
            throw new SyntaxError("Malformed padding: only one =");
          }
          if (at(string, index) === "=") {
            ++index;
            index = skipAsciiWhitespace(string, index);
          }
        }
        if (index < stringLength) throw new SyntaxError("Unexpected character after padding");
        written = writeBytes(bytes, decodeBase64Chunk(chunk, alphabet, lastChunkHandling === "strict"), written);
        read = stringLength;
        break;
      }
      if (!hasOwn(alphabet, chr)) throw new SyntaxError("Unexpected character");
      var remainingBytes = maxLength - written;
      if (remainingBytes === 1 && chunk.length === 2 || remainingBytes === 2 && chunk.length === 3) break;
      chunk += chr;
      if (chunk.length === 4) {
        written = writeBytes(bytes, decodeBase64Chunk(chunk, alphabet, false), written);
        chunk = "";
        read = index;
        if (written === maxLength) break;
      }
    }
    if (!into) bytes.length = written;
    return {
      bytes,
      read,
      written
    };
  };
}));
var require_an_uint8_array = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var classof = require_classof();
  var $TypeError = TypeError;
  module.exports = function(argument) {
    if (classof(argument) === "Uint8Array") return argument;
    throw new $TypeError("Incompatible receiver, Uint8Array required");
  };
}));
var require_es_uint8_array_set_from_base64 = /* @__PURE__ */ __commonJSMin((() => {
  var $ = require_export();
  var globalThis2 = require_global_this();
  var $fromBase64 = require_uint8_from_base64();
  var anUint8Array = require_an_uint8_array();
  var Uint8Array2 = globalThis2.Uint8Array;
  var INCORRECT_BEHAVIOR_OR_DOESNT_EXISTS = !Uint8Array2 || !Uint8Array2.prototype.setFromBase64 || !(function() {
    try {
      var view = new Uint8Array2(new ArrayBuffer(4, { maxByteLength: 8 }));
      var result = view.setFromBase64("Zm9v\n");
      if (result.read !== 5 || result.written !== 3) return;
      var full = new Uint8Array2(3);
      if (full.setFromBase64("Zm9v\n").read !== 4 || full.setFromBase64("Zm9v#").read !== 4) return;
      if (view.setFromBase64("Zm9vAAA", { lastChunkHandling: "strict" }).read !== 4) return;
    } catch (error) {
      return;
    }
    var target = new Uint8Array2([
      255,
      255,
      255,
      255,
      255
    ]);
    try {
      target.setFromBase64("", null);
      return;
    } catch (error) {
    }
    try {
      target.setFromBase64("a");
      return;
    } catch (error) {
    }
    try {
      target.setFromBase64("MjYyZg===");
    } catch (error) {
      return target[0] === 50 && target[1] === 54 && target[2] === 50 && target[3] === 255 && target[4] === 255;
    }
  })();
  if (Uint8Array2) $({
    target: "Uint8Array",
    proto: true,
    forced: INCORRECT_BEHAVIOR_OR_DOESNT_EXISTS
  }, { setFromBase64: function setFromBase64(string) {
    anUint8Array(this);
    var result = $fromBase64(string, arguments.length > 1 ? arguments[1] : void 0, this);
    return {
      read: result.read,
      written: result.written
    };
  } });
}));
var require_hex_digit_to_int = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  module.exports = function(code) {
    if (code >= 48 && code <= 57) return code - 48;
    if (code >= 65 && code <= 70) return code - 65 + 10;
    if (code >= 97 && code <= 102) return code - 97 + 10;
    return -1;
  };
}));
var require_uint8_from_hex = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var globalThis2 = require_global_this();
  var uncurryThis = require_function_uncurry_this();
  var hexDigitToInt = require_hex_digit_to_int();
  var Uint8Array2 = globalThis2.Uint8Array;
  var SyntaxError = globalThis2.SyntaxError;
  var min = Math.min;
  var charCodeAt = uncurryThis("".charCodeAt);
  module.exports = function(string, into, length) {
    var stringLength = string.length;
    if (stringLength % 2 !== 0) throw new SyntaxError("String should be an even number of characters");
    var maxLength = into ? min(length, stringLength / 2) : stringLength / 2;
    var bytes = into || new Uint8Array2(maxLength);
    var read = 0;
    for (var written = 0; written < maxLength; written++) {
      var high = hexDigitToInt(charCodeAt(string, read++));
      var low = hexDigitToInt(charCodeAt(string, read++));
      if (high < 0 || low < 0) throw new SyntaxError("String should only contain hex characters");
      bytes[written] = high * 16 + low;
    }
    return {
      bytes,
      read
    };
  };
}));
var require_es_uint8_array_set_from_hex = /* @__PURE__ */ __commonJSMin((() => {
  var $ = require_export();
  var globalThis2 = require_global_this();
  var aString = require_a_string();
  var anUint8Array = require_an_uint8_array();
  var checkedLength = require_uint8_array_checked_length();
  var $fromHex = require_uint8_from_hex();
  var throwsOnLengthTrackingView = function() {
    try {
      var rab = new ArrayBuffer(16, { maxByteLength: 1024 });
      new Uint8Array(rab).setFromHex("cafed00d");
    } catch (error) {
      return true;
    }
  };
  if (globalThis2.Uint8Array) $({
    target: "Uint8Array",
    proto: true,
    forced: throwsOnLengthTrackingView()
  }, { setFromHex: function setFromHex(string) {
    anUint8Array(this);
    aString(string);
    var read = $fromHex(string, this, checkedLength(this)).read;
    return {
      read,
      written: read / 2
    };
  } });
}));
var require_es_uint8_array_to_base64 = /* @__PURE__ */ __commonJSMin((() => {
  var $ = require_export();
  var globalThis2 = require_global_this();
  var uncurryThis = require_function_uncurry_this();
  var anObjectOrUndefined = require_an_object_or_undefined();
  var anUint8Array = require_an_uint8_array();
  var checkedLength = require_uint8_array_checked_length();
  var base64Map = require_base64_map();
  var getAlphabetOption = require_get_alphabet_option();
  var base64Alphabet = base64Map.i2c;
  var base64UrlAlphabet = base64Map.i2cUrl;
  var $floor = Math.floor;
  var $ceil = Math.ceil;
  var charAt = uncurryThis("".charAt);
  var Uint8Array2 = globalThis2.Uint8Array;
  var $Array = globalThis2.Array;
  var join = uncurryThis([].join);
  var INCORRECT_BEHAVIOR_OR_DOESNT_EXISTS = !Uint8Array2 || !Uint8Array2.prototype.toBase64 || !(function() {
    try {
      if (new Uint8Array2(new ArrayBuffer(1, { maxByteLength: 2 })).toBase64() !== "AA==") return;
    } catch (error) {
      return;
    }
    try {
      new Uint8Array2().toBase64(null);
    } catch (error) {
      return true;
    }
  })();
  if (Uint8Array2) $({
    target: "Uint8Array",
    proto: true,
    forced: INCORRECT_BEHAVIOR_OR_DOESNT_EXISTS
  }, { toBase64: function toBase64() {
    var array = anUint8Array(this);
    var options = arguments.length ? anObjectOrUndefined(arguments[0]) : void 0;
    var alphabet = getAlphabetOption(options) === "base64" ? base64Alphabet : base64UrlAlphabet;
    var omitPadding = !!options && !!options.omitPadding;
    var length = checkedLength(array);
    var i = 0;
    var result = $Array(omitPadding ? $floor(length / 3) * 4 + (length % 3 ? length % 3 + 1 : 0) : $ceil(length / 3) * 4);
    var written = 0;
    var triplet;
    var at = function(shift) {
      return charAt(alphabet, triplet >> 6 * shift & 63);
    };
    for (; i + 2 < length; i += 3) {
      triplet = (array[i] << 16) + (array[i + 1] << 8) + array[i + 2];
      result[written++] = at(3);
      result[written++] = at(2);
      result[written++] = at(1);
      result[written++] = at(0);
    }
    if (i + 2 === length) {
      triplet = (array[i] << 16) + (array[i + 1] << 8);
      result[written++] = at(3);
      result[written++] = at(2);
      result[written++] = at(1);
      if (!omitPadding) result[written++] = "=";
    } else if (i + 1 === length) {
      triplet = array[i] << 16;
      result[written++] = at(3);
      result[written++] = at(2);
      if (!omitPadding) {
        result[written++] = "=";
        result[written++] = "=";
      }
    }
    return join(result, "");
  } });
}));
var require_es_uint8_array_to_hex = /* @__PURE__ */ __commonJSMin((() => {
  var $ = require_export();
  var globalThis2 = require_global_this();
  var uncurryThis = require_function_uncurry_this();
  var anUint8Array = require_an_uint8_array();
  var checkedLength = require_uint8_array_checked_length();
  var numberToString = uncurryThis(1.1.toString);
  var join = uncurryThis([].join);
  var $Array = Array;
  var Uint8Array2 = globalThis2.Uint8Array;
  var INCORRECT_BEHAVIOR_OR_DOESNT_EXISTS = !Uint8Array2 || !Uint8Array2.prototype.toHex || !(function() {
    try {
      var rab = new ArrayBuffer(1, { maxByteLength: 2 });
      return new Uint8Array2([
        255,
        255,
        255,
        255,
        255,
        255,
        255,
        255
      ]).toHex() === "ffffffffffffffff" && new Uint8Array2(rab).toHex() === "00";
    } catch (error) {
      return false;
    }
  })();
  if (Uint8Array2) $({
    target: "Uint8Array",
    proto: true,
    forced: INCORRECT_BEHAVIOR_OR_DOESNT_EXISTS
  }, { toHex: function toHex() {
    anUint8Array(this);
    var length = checkedLength(this);
    var result = $Array(length);
    for (var i = 0; i < length; i++) {
      var hex = numberToString(this[i], 16);
      result[i] = hex.length === 1 ? "0" + hex : hex;
    }
    return join(result, "");
  } });
}));
var require_inherit_if_required = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var isCallable = require_is_callable();
  var isObject = require_is_object();
  var setPrototypeOf = require_object_set_prototype_of();
  module.exports = function($this, dummy, Wrapper) {
    var NewTarget, NewTargetPrototype;
    if (setPrototypeOf && isCallable(NewTarget = dummy.constructor) && NewTarget !== Wrapper && isObject(NewTargetPrototype = NewTarget.prototype) && NewTargetPrototype !== Wrapper.prototype) setPrototypeOf($this, NewTargetPrototype);
    return $this;
  };
}));
var require_to_string = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var fails = require_fails();
  var isObject = require_is_object();
  var isSymbol = require_is_symbol();
  var toPrimitive = require_to_primitive();
  var USE_SYMBOL_AS_UID = require_use_symbol_as_uid();
  var $Object = Object;
  var $String = String;
  var $TypeError = TypeError;
  var BROKEN_BOXED_SYMBOL = USE_SYMBOL_AS_UID && !fails(function() {
    $String($Object(/* @__PURE__ */ Symbol("toString detection")));
  });
  module.exports = function(argument) {
    if (typeof argument == "string") return argument;
    if (BROKEN_BOXED_SYMBOL && isObject(argument)) argument = toPrimitive(argument, "string");
    if (isSymbol(argument)) throw new $TypeError("Cannot convert a Symbol value to a string");
    return $String(argument);
  };
}));
var require_normalize_string_argument = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var toString = require_to_string();
  module.exports = function(argument, $default) {
    return argument === void 0 ? arguments.length < 2 ? "" : $default : toString(argument);
  };
}));
var require_dom_exception_constants = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  module.exports = {
    IndexSizeError: {
      s: "INDEX_SIZE_ERR",
      c: 1,
      m: 1
    },
    DOMStringSizeError: {
      s: "DOMSTRING_SIZE_ERR",
      c: 2,
      m: 0
    },
    HierarchyRequestError: {
      s: "HIERARCHY_REQUEST_ERR",
      c: 3,
      m: 1
    },
    WrongDocumentError: {
      s: "WRONG_DOCUMENT_ERR",
      c: 4,
      m: 1
    },
    InvalidCharacterError: {
      s: "INVALID_CHARACTER_ERR",
      c: 5,
      m: 1
    },
    NoDataAllowedError: {
      s: "NO_DATA_ALLOWED_ERR",
      c: 6,
      m: 0
    },
    NoModificationAllowedError: {
      s: "NO_MODIFICATION_ALLOWED_ERR",
      c: 7,
      m: 1
    },
    NotFoundError: {
      s: "NOT_FOUND_ERR",
      c: 8,
      m: 1
    },
    NotSupportedError: {
      s: "NOT_SUPPORTED_ERR",
      c: 9,
      m: 1
    },
    InUseAttributeError: {
      s: "INUSE_ATTRIBUTE_ERR",
      c: 10,
      m: 1
    },
    InvalidStateError: {
      s: "INVALID_STATE_ERR",
      c: 11,
      m: 1
    },
    SyntaxError: {
      s: "SYNTAX_ERR",
      c: 12,
      m: 1
    },
    InvalidModificationError: {
      s: "INVALID_MODIFICATION_ERR",
      c: 13,
      m: 1
    },
    NamespaceError: {
      s: "NAMESPACE_ERR",
      c: 14,
      m: 1
    },
    InvalidAccessError: {
      s: "INVALID_ACCESS_ERR",
      c: 15,
      m: 1
    },
    ValidationError: {
      s: "VALIDATION_ERR",
      c: 16,
      m: 0
    },
    TypeMismatchError: {
      s: "TYPE_MISMATCH_ERR",
      c: 17,
      m: 1
    },
    SecurityError: {
      s: "SECURITY_ERR",
      c: 18,
      m: 1
    },
    NetworkError: {
      s: "NETWORK_ERR",
      c: 19,
      m: 1
    },
    AbortError: {
      s: "ABORT_ERR",
      c: 20,
      m: 1
    },
    URLMismatchError: {
      s: "URL_MISMATCH_ERR",
      c: 21,
      m: 1
    },
    QuotaExceededError: {
      s: "QUOTA_EXCEEDED_ERR",
      c: 22,
      m: 1
    },
    TimeoutError: {
      s: "TIMEOUT_ERR",
      c: 23,
      m: 1
    },
    InvalidNodeTypeError: {
      s: "INVALID_NODE_TYPE_ERR",
      c: 24,
      m: 1
    },
    DataCloneError: {
      s: "DATA_CLONE_ERR",
      c: 25,
      m: 1
    }
  };
}));
var require_error_stack_clear = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var uncurryThis = require_function_uncurry_this();
  var $Error = Error;
  var indexOf = uncurryThis("".indexOf);
  var replace = uncurryThis("".replace);
  var stringSlice = uncurryThis("".slice);
  var TEST = (function(arg) {
    return String(new $Error(arg).stack);
  })("zxcasd");
  var V8_OR_CHAKRA_STACK_ENTRY = /\n\s*at [^:]*:[^\n]*/;
  var IS_V8_OR_CHAKRA_STACK = V8_OR_CHAKRA_STACK_ENTRY.test(TEST);
  var HAS_STACK_HEADER = indexOf(TEST, "zxcasd") !== -1;
  module.exports = function(stack, dropEntries, header) {
    if (IS_V8_OR_CHAKRA_STACK && typeof stack == "string" && !$Error.prepareStackTrace) {
      var index = -1;
      var start = 0;
      if (header && HAS_STACK_HEADER) while ((index = indexOf(header, "\n", index + 1)) !== -1) {
        start = indexOf(stack, "\n", start) + 1;
        if (!start) return stack;
      }
      var frames = start ? stringSlice(stack, start) : stack;
      while (dropEntries--) frames = replace(frames, V8_OR_CHAKRA_STACK_ENTRY, "");
      return start ? stringSlice(stack, 0, start) + frames : frames;
    }
    return stack;
  };
  module.exports.UnwrappedError = $Error.captureStackTrace ? void 0 : $Error;
}));
var require_web_dom_exception_stack = /* @__PURE__ */ __commonJSMin((() => {
  var $ = require_export();
  var globalThis2 = require_global_this();
  var getBuiltIn = require_get_built_in();
  var createPropertyDescriptor = require_create_property_descriptor();
  var defineProperty = require_object_define_property().f;
  var hasOwn = require_has_own_property();
  var anInstance = require_an_instance();
  var inheritIfRequired = require_inherit_if_required();
  var normalizeStringArgument = require_normalize_string_argument();
  var DOMExceptionConstants = require_dom_exception_constants();
  var clearErrorStack = require_error_stack_clear();
  var DESCRIPTORS = require_descriptors();
  var IS_PURE = require_is_pure();
  var DOM_EXCEPTION = "DOMException";
  var Error2 = clearErrorStack.UnwrappedError || getBuiltIn("Error");
  var NativeDOMException = getBuiltIn(DOM_EXCEPTION);
  var $DOMException = function DOMException() {
    anInstance(this, DOMExceptionPrototype);
    var argumentsLength = arguments.length;
    var message = normalizeStringArgument(argumentsLength < 1 ? void 0 : arguments[0]);
    var name = normalizeStringArgument(argumentsLength < 2 ? void 0 : arguments[1], "Error");
    var that = new NativeDOMException(message, name);
    var error = new Error2(message);
    error.name = name;
    defineProperty(that, "stack", createPropertyDescriptor(1, clearErrorStack(error.stack, 1, name + message)));
    inheritIfRequired(that, this, $DOMException);
    return that;
  };
  var DOMExceptionPrototype = $DOMException.prototype = NativeDOMException.prototype;
  var ERROR_HAS_STACK = "stack" in new Error2(DOM_EXCEPTION);
  var DOM_EXCEPTION_HAS_STACK = "stack" in new NativeDOMException(1, 2);
  var descriptor = DESCRIPTORS && Object.getOwnPropertyDescriptor(globalThis2, DOM_EXCEPTION);
  var BUGGY_DESCRIPTOR = !!descriptor && !(descriptor.writable && descriptor.configurable);
  var FORCED_CONSTRUCTOR = ERROR_HAS_STACK && !BUGGY_DESCRIPTOR && !DOM_EXCEPTION_HAS_STACK;
  var PolyfilledDOMException = FORCED_CONSTRUCTOR ? $DOMException : NativeDOMException;
  $({
    global: true,
    constructor: true,
    forced: IS_PURE || FORCED_CONSTRUCTOR
  }, { DOMException: PolyfilledDOMException });
  var PolyfilledDOMExceptionPrototype = PolyfilledDOMException.prototype;
  if (PolyfilledDOMExceptionPrototype.constructor !== PolyfilledDOMException) {
    if (!IS_PURE) defineProperty(PolyfilledDOMExceptionPrototype, "constructor", createPropertyDescriptor(1, PolyfilledDOMException));
    for (var key in DOMExceptionConstants) if (hasOwn(DOMExceptionConstants, key)) {
      var constant = DOMExceptionConstants[key];
      var constantName = constant.s;
      if (!hasOwn(PolyfilledDOMException, constantName)) defineProperty(PolyfilledDOMException, constantName, createPropertyDescriptor(6, constant.c));
    }
  }
}));
require_es_array_includes();
require_es_array_buffer_detached();
require_es_array_buffer_transfer();
require_es_array_buffer_transfer_to_fixed_length();
require_es_iterator_constructor();
require_es_iterator_for_each();
require_es_typed_array_to_reversed();
require_es_typed_array_to_sorted();
require_es_typed_array_with();
require_es_uint8_array_set_from_base64();
require_es_uint8_array_set_from_hex();
require_es_uint8_array_to_base64();
require_es_uint8_array_to_hex();
require_web_dom_exception_stack();
var _hoisted_1$2 = {
  key: 0,
  class: "error-style"
};
var _hoisted_2 = { class: "error-icon" };
var _hoisted_3 = {
  key: 1,
  class: "x-file-dragdrop__selected-file"
};
var _hoisted_4 = {
  "aria-live": "off",
  class: "fill"
};
var _hoisted_5 = {
  id: "mylabel",
  class: "sr-only"
};
var _hoisted_6 = { class: "filstorlek" };
var STATUS_HAR_INTE_VALT_FIL = 0;
var STATUS_HAR_VALT_FIL = 1;
var STATUS_MISSLYCKATS = 2;
var XFileDragdrop_default = /* @__PURE__ */ defineComponent({
  __name: "XFileDragdrop",
  setup(__props) {
    const valdFil = ref(File);
    const currentStatus = ref(STATUS_HAR_INTE_VALT_FIL);
    const uppladdatDokument = ref({ dokument: {
      filnamn: "",
      mime: "",
      data: "",
      fel: ""
    } });
    const fileName = ref("");
    const mimeType = ref("");
    const fileSize = ref(0);
    const filValidering = ref("");
    const maxFileSize = ref(1e7);
    const allowedFileTypes = ref("application/pdf");
    const dragEnterTarget = ref(null);
    const visadrag = ref(false);
    const harValtFil = computed(() => {
      return currentStatus.value === STATUS_HAR_VALT_FIL;
    });
    const harMisslyckats = computed(() => {
      return currentStatus.value === STATUS_MISSLYCKATS;
    });
    const filstorlek = computed(() => {
      return Math.round(fileSize.value / 1024 * 100) / 100;
    });
    const srtextFilvaljare = computed(() => {
      if (!harValtFil.value) return "V\xE4lj en PDF";
      return "Byt PDF";
    });
    function tillSkarmlasare() {
      if (filValidering.value) alertScreenReader(filValidering.value);
    }
    function dragover(e) {
      e.preventDefault();
      if (dragEnterTarget.value) return;
      visadrag.value = true;
      dragEnterTarget.value = e.currentTarget;
    }
    function dragleave(e) {
      e.preventDefault();
      if (dragEnterTarget.value !== e.target) return;
      visadrag.value = false;
      dragEnterTarget.value = null;
    }
    function drop(e) {
      e.preventDefault();
      visadrag.value = false;
      dragEnterTarget.value = null;
      if (e.dataTransfer) hanteraFil(e.dataTransfer.files);
    }
    function hanteraFil(filer) {
      filValidering.value = "";
      if (filer.length > 1) filValidering.value = "Du kan bara ladda upp ett dokument per tillf\xE4lle";
      else if (filer[0].type === "" || filer[0].type !== "" && !allowedFileTypes.value.includes(filer[0].type)) filValidering.value = "Dokumentet har fel format, konvertera dokumentet till en pdf";
      else if (filer[0].size > maxFileSize.value) filValidering.value = "Dokumentet \xE4r f\xF6r stort (\xF6ver 10 MB)";
      else if (filer[0].size === 0) filValidering.value = "Dokumentet har inget inneh\xE5ll, v\xE4lj ett annat dokument";
      else {
        currentStatus.value = STATUS_HAR_INTE_VALT_FIL;
        Object.values(filer !== null && filer !== void 0 ? filer : valdFil.value).forEach(async (value) => {
          try {
            const buffer = await value.arrayBuffer();
            const reduced = new Uint8Array(buffer).reduce((data, byte) => data + String.fromCodePoint(byte), "");
            uppladdatDokument.value = { dokument: {
              filnamn: value.name,
              mime: value.type,
              data: btoa(reduced),
              fel: ""
            } };
            fileName.value = value.name;
            mimeType.value = value.type;
            fileSize.value = value.size;
            currentStatus.value = STATUS_HAR_VALT_FIL;
          } catch (error) {
            filValidering.value = `Fel vid inl\xE4sning av fil, f\xF6rs\xF6k igen ${String(error)}`;
            currentStatus.value = STATUS_HAR_INTE_VALT_FIL;
            rensaFil();
            return;
          }
          if (!harValtFil.value) return;
          filValidering.value = "";
          EventBus.$emit("UPPLADDAT_DOKUMENT", uppladdatDokument.value);
          alertScreenReader("Fil \xE4r tillagd i ladda upp-dialog");
          fokusElement("laggTillKnapp");
        });
      }
      if (filValidering.value) skickaFel(filer);
    }
    function fokusElement(id) {
      setTimeout(() => {
        const element = document.querySelector(`#${id}`);
        if (element instanceof HTMLElement) element.focus();
      }, 100);
    }
    function resetElement(id) {
      const element = document.querySelector(`#${id}`);
      if (element instanceof HTMLInputElement) element.value = "";
    }
    function taBortFil() {
      alertScreenReader(`${fileName.value} borttaget`);
      rensaFil();
      fokusElement("valjFil");
    }
    function skickaFel(filer) {
      uppladdatDokument.value = { dokument: {
        filnamn: filer[0].name,
        mime: filer[0].type,
        data: "",
        fel: filValidering.value
      } };
      fileName.value = filer[0].name;
      mimeType.value = filer[0].type;
      fileSize.value = filer[0].size;
      currentStatus.value = STATUS_MISSLYCKATS;
      EventBus.$emit("UPPLADDAT_DOKUMENT", uppladdatDokument.value);
    }
    function rensaFil() {
      uppladdatDokument.value = { dokument: {
        filnamn: "",
        mime: "",
        data: "",
        fel: ""
      } };
      valdFil.value = File;
      filValidering.value = "";
      fileName.value = "";
      mimeType.value = "";
      fileSize.value = 0;
      resetElement("valjFil");
      currentStatus.value = STATUS_HAR_INTE_VALT_FIL;
      EventBus.$emit("UPPLADDAT_DOKUMENT", uppladdatDokument.value);
    }
    EventBus.$on("SATT_VALIDERING", (text) => {
      filValidering.value = text;
    });
    EventBus.$on("RENSA_FIL_VALJARE", () => {
      rensaFil();
    });
    return (_ctx, _cache) => {
      const _directive_test = resolveDirective("test");
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["col col--sm-12 col--md-12 ram", {
          "container-fluid": true,
          "drag-ram": visadrag.value
        }]),
        "aria-live": "polite",
        onDragover: dragover,
        onDragleave: dragleave,
        onDrop: drop
      }, [
        renderSlot(_ctx.$slots, "image"),
        _cache[6] || (_cache[6] = createTextVNode(" ", -1)),
        _cache[7] || (_cache[7] = createElementVNode("h3", null, "Ladda upp ett dokument", -1)),
        _cache[8] || (_cache[8] = createTextVNode("\n        dra och sl\xE4pp eller\n        ", -1)),
        filValidering.value !== "" ? (openBlock(), createElementBlock("div", _hoisted_1$2, [createElementVNode("span", _hoisted_2, [createVNode(unref(FIcon), { name: "error" })]), createTextVNode(" " + toDisplayString(filValidering.value), 1)])) : createCommentVNode("v-if", true),
        _cache[9] || (_cache[9] = createTextVNode(" ", -1)),
        createElementVNode("div", null, [withDirectives((openBlock(), createBlock(unref(FFileSelector), {
          id: "valjFil",
          modelValue: valdFil.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => valdFil.value = $event),
          accept: allowedFileTypes.value,
          "aria-label": srtextFilvaljare.value,
          "aria-live": "off",
          onChange: hanteraFil,
          onFocus: tillSkarmlasare
        }, {
          default: withCtx(() => [createTextVNode(toDisplayString(srtextFilvaljare.value), 1)]),
          _: 1
        }, 8, [
          "modelValue",
          "accept",
          "aria-label"
        ])), [[_directive_test, "valdFil"]])]),
        _cache[10] || (_cache[10] = createTextVNode(" ", -1)),
        harValtFil.value || harMisslyckats.value ? (openBlock(), createElementBlock("div", _hoisted_3, [
          _cache[4] || (_cache[4] = createElementVNode("hr", { class: "file-item__separator" }, null, -1)),
          _cache[5] || (_cache[5] = createTextVNode(" ", -1)),
          withDirectives((openBlock(), createBlock(unref(FFileItem), {
            id: "fillista",
            "file-name": fileName.value,
            "mime-type": mimeType.value,
            "file-size": fileSize.value,
            "aria-labelledby": "mylabel",
            "aria-live": "off"
          }, {
            row: withCtx(() => [createElementVNode("span", _hoisted_4, [
              createElementVNode("span", _hoisted_5, toDisplayString(fileName.value) + " " + toDisplayString(filstorlek.value) + " kb ", 1),
              _cache[2] || (_cache[2] = createTextVNode(" ", -1)),
              createElementVNode("span", _hoisted_6, toDisplayString(filstorlek.value) + " KB", 1),
              _cache[3] || (_cache[3] = createTextVNode(" ", -1)),
              createVNode(unref(FButton), {
                "data-test": "file-item__file-remove",
                "icon-left": "trashcan",
                size: "medium",
                variant: "tertiary",
                "aria-label": `Ta bort ${fileName.value}`,
                onClick: taBortFil
              }, {
                default: withCtx(() => [..._cache[1] || (_cache[1] = [createTextVNode("\n                            Ta bort\n                        ", -1)])]),
                _: 1
              }, 8, ["aria-label"])
            ])]),
            _: 1
          }, 8, [
            "file-name",
            "mime-type",
            "file-size"
          ])), [[_directive_test, "filnamn"]])
        ])) : createCommentVNode("v-if", true)
      ], 34);
    };
  }
});
function timeAgo(timestamp, reference, $t) {
  const seconds = Math.floor((reference - timestamp) / 1e3);
  if (seconds < 60) return $t("fkui.time-ago.seconds", "{{ count }}s ago", { count: seconds });
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return $t("fkui.time-ago.minutes", "{{ count }}m ago", { count: minutes });
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return $t("fkui.time-ago.hours", "{{ count }}h ago", { count: hours });
  const days = Math.floor(hours / 24);
  if (days < 30) return $t("fkui.time-ago.days", "{{ count }}d ago", { count: days });
  const months = Math.floor(days / 30);
  if (months < 12) return $t("fkui.time-ago.months", "{{ count }}mo ago", { count: months });
  return $t("fkui.time-ago.years", "{{ count }}y ago", { count: Math.floor(months / 12) });
}
var _hoisted_1$1 = ["datetime", "title"];
var XRelativeTime_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "XRelativeTime",
  props: {
    timestamp: {},
    reference: { default: () => Date.now() }
  },
  setup(__props) {
    const $t = useTranslate();
    const ago = computed(() => timeAgo(__props.timestamp, __props.reference, $t));
    const datetime = computed(() => new Date(__props.timestamp).toISOString());
    const title = computed(() => new Date(__props.timestamp).toLocaleString());
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("time", {
        datetime: datetime.value,
        title: title.value
      }, toDisplayString(ago.value), 9, _hoisted_1$1);
    };
  }
});
var _plugin_vue_export_helper_default = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) target[key] = val;
  return target;
};
var XRelativeTime_default = /* @__PURE__ */ _plugin_vue_export_helper_default(XRelativeTime_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-03b0dfe5"]]);
function matchPropertyValue(property) {
  return (item, value) => {
    return value === null || item[property] === value;
  };
}
var require_define_built_ins = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var defineBuiltIn = require_define_built_in();
  module.exports = function(target, src, options) {
    for (var key in src) defineBuiltIn(target, key, src[key], options);
    return target;
  };
}));
var require_set_to_string_tag = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var defineProperty = require_object_define_property().f;
  var hasOwn = require_has_own_property();
  var TO_STRING_TAG = require_well_known_symbol()("toStringTag");
  module.exports = function(target, TAG, STATIC) {
    if (target && !STATIC) target = target.prototype;
    if (target && !hasOwn(target, TO_STRING_TAG)) defineProperty(target, TO_STRING_TAG, {
      configurable: true,
      value: TAG
    });
  };
}));
var require_create_iter_result_object = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  module.exports = function(value, done) {
    return {
      value,
      done
    };
  };
}));
var require_iterator_close_all = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var iteratorClose = require_iterator_close();
  module.exports = function(iters, kind, value) {
    for (var i = iters.length - 1; i >= 0; i--) {
      if (iters[i] === void 0) continue;
      try {
        value = iteratorClose(iters[i].iterator, kind, value);
      } catch (error) {
        kind = "throw";
        value = error;
      }
    }
    if (kind === "throw") throw value;
    return value;
  };
}));
var require_iterator_cleanup_state = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  module.exports = function(state) {
    state.iterator = state.next = state.nextHandler = state.mapper = state.predicate = state.inner = state.iterables = state.iters = state.openIters = state.padding = state.finishResults = state.buffer = null;
  };
}));
var require_iterator_create_proxy = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var call = require_function_call();
  var create = require_object_create();
  var defineBuiltIns = require_define_built_ins();
  var setToStringTag = require_set_to_string_tag();
  var InternalStateModule = require_internal_state();
  var getMethod = require_get_method();
  var IteratorPrototype = require_iterators_core().IteratorPrototype;
  var createIterResultObject = require_create_iter_result_object();
  var iteratorClose = require_iterator_close();
  var iteratorCloseAll = require_iterator_close_all();
  var cleanupState = require_iterator_cleanup_state();
  var $TypeError = TypeError;
  var ITERATOR_HELPER = "IteratorHelper";
  var WRAP_FOR_VALID_ITERATOR = "WrapForValidIterator";
  var NORMAL = "normal";
  var THROW = "throw";
  var GENERATOR_IS_RUNNING = "Generator is already running";
  var setInternalState = InternalStateModule.set;
  var createIteratorProxyPrototype = function(IS_ITERATOR) {
    var getInternalState = InternalStateModule.getterFor(IS_ITERATOR ? WRAP_FOR_VALID_ITERATOR : ITERATOR_HELPER);
    return defineBuiltIns(create(IteratorPrototype), {
      next: function next() {
        var state = getInternalState(this);
        if (IS_ITERATOR) return state.nextHandler();
        if (state.running) throw new $TypeError(GENERATOR_IS_RUNNING);
        if (state.done) return createIterResultObject(void 0, true);
        state.running = state.started = true;
        try {
          var result = state.nextHandler();
          if (state.done) cleanupState(state);
          return state.returnHandlerResult ? result : createIterResultObject(result, state.done);
        } catch (error) {
          state.done = true;
          cleanupState(state);
          throw error;
        } finally {
          state.running = false;
        }
      },
      "return": function() {
        var state = getInternalState(this);
        if (!IS_ITERATOR && state.running) throw new $TypeError(GENERATOR_IS_RUNNING);
        var iterator = state.iterator;
        var inner = state.inner;
        var openIters = state.openIters;
        var done = state.done;
        state.done = true;
        if (IS_ITERATOR) {
          var returnMethod = getMethod(iterator, "return");
          return returnMethod !== void 0 ? call(returnMethod, iterator) : createIterResultObject(void 0, true);
        }
        cleanupState(state);
        if (done) return createIterResultObject(void 0, true);
        state.running = !!state.started;
        try {
          if (inner) try {
            iteratorClose(inner.iterator, NORMAL);
          } catch (error) {
            return iteratorClose(iterator, THROW, error);
          }
          if (openIters) try {
            iteratorCloseAll(openIters, NORMAL);
          } catch (error) {
            if (iterator) return iteratorClose(iterator, THROW, error);
            throw error;
          }
          if (iterator) iteratorClose(iterator, NORMAL);
        } finally {
          state.running = false;
        }
        return createIterResultObject(void 0, true);
      }
    });
  };
  var WrapForValidIteratorPrototype = createIteratorProxyPrototype(true);
  var IteratorHelperPrototype = createIteratorProxyPrototype(false);
  setToStringTag(IteratorHelperPrototype, "Iterator Helper", true);
  module.exports = function(nextHandler, IS_ITERATOR, RETURN_HANDLER_RESULT) {
    var IteratorProxy = function Iterator2(record, state) {
      if (state) {
        state.iterator = record.iterator;
        state.next = record.next;
      } else state = record;
      state.type = IS_ITERATOR ? WRAP_FOR_VALID_ITERATOR : ITERATOR_HELPER;
      state.returnHandlerResult = !!RETURN_HANDLER_RESULT;
      state.nextHandler = nextHandler;
      state.counter = 0;
      state.done = false;
      setInternalState(this, state);
    };
    IteratorProxy.prototype = IS_ITERATOR ? WrapForValidIteratorPrototype : IteratorHelperPrototype;
    return IteratorProxy;
  };
}));
var require_call_with_safe_iteration_closing = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var anObject = require_an_object();
  var iteratorClose = require_iterator_close();
  module.exports = function(iterator, fn, value, ENTRIES) {
    try {
      return ENTRIES ? fn(anObject(value)[0], value[1]) : fn(value);
    } catch (error) {
      iteratorClose(iterator, "throw", error);
    }
  };
}));
var require_iterator_helper_throws_on_invalid_iterator = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  module.exports = function(methodName, argument) {
    var method = typeof Iterator == "function" && Iterator.prototype[methodName];
    if (method) try {
      method.call({ next: null }, argument).next();
    } catch (error) {
      return true;
    }
  };
}));
var require_es_iterator_map = /* @__PURE__ */ __commonJSMin((() => {
  var $ = require_export();
  var call = require_function_call();
  var aCallable = require_a_callable();
  var anObject = require_an_object();
  var getIteratorDirect = require_get_iterator_direct();
  var createIteratorProxy = require_iterator_create_proxy();
  var callWithSafeIterationClosing = require_call_with_safe_iteration_closing();
  var iteratorClose = require_iterator_close();
  var iteratorHelperThrowsOnInvalidIterator = require_iterator_helper_throws_on_invalid_iterator();
  var iteratorHelperWithoutClosingOnEarlyError = require_iterator_helper_without_closing_on_early_error();
  var IS_PURE = require_is_pure();
  var MAP_WITHOUT_THROWING_ON_INVALID_ITERATOR = !IS_PURE && !iteratorHelperThrowsOnInvalidIterator("map", function() {
  });
  var mapWithoutClosingOnEarlyError = !IS_PURE && !MAP_WITHOUT_THROWING_ON_INVALID_ITERATOR && iteratorHelperWithoutClosingOnEarlyError("map", TypeError);
  var FORCED = IS_PURE || MAP_WITHOUT_THROWING_ON_INVALID_ITERATOR || mapWithoutClosingOnEarlyError;
  var IteratorProxy = createIteratorProxy(function() {
    var iterator = this.iterator;
    var result = anObject(call(this.next, iterator));
    if (!(this.done = !!result.done)) return callWithSafeIterationClosing(iterator, this.mapper, [result.value, this.counter++], true);
  });
  $({
    target: "Iterator",
    proto: true,
    real: true,
    forced: FORCED
  }, { map: function map(mapper) {
    anObject(this);
    try {
      aCallable(mapper);
    } catch (error) {
      iteratorClose(this, "throw", error);
    }
    if (mapWithoutClosingOnEarlyError) return call(mapWithoutClosingOnEarlyError, this, mapper);
    return new IteratorProxy(getIteratorDirect(this), { mapper });
  } });
}));
var require_set_helpers = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var uncurryThis = require_function_uncurry_this();
  var SetPrototype = Set.prototype;
  module.exports = {
    Set,
    add: uncurryThis(SetPrototype.add),
    has: uncurryThis(SetPrototype.has),
    remove: uncurryThis(SetPrototype["delete"]),
    proto: SetPrototype
  };
}));
var require_a_set = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var has = require_set_helpers().has;
  module.exports = function(it) {
    has(it);
    return it;
  };
}));
var require_iterate_simple = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var call = require_function_call();
  var anObject = require_an_object();
  module.exports = function(record, fn, ITERATOR_INSTEAD_OF_RECORD) {
    var iterator = ITERATOR_INSTEAD_OF_RECORD ? record : record.iterator;
    var next = record.next;
    var step, result;
    while (!(step = anObject(call(next, iterator))).done) {
      result = fn(step.value);
      if (result !== void 0) return result;
    }
  };
}));
var require_set_iterate = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var uncurryThis = require_function_uncurry_this();
  var iterateSimple = require_iterate_simple();
  var SetHelpers = require_set_helpers();
  var Set2 = SetHelpers.Set;
  var SetPrototype = SetHelpers.proto;
  var forEach = uncurryThis(SetPrototype.forEach);
  var keys = uncurryThis(SetPrototype.keys);
  var next = keys(new Set2()).next;
  module.exports = function(set, fn, interruptible) {
    return interruptible ? iterateSimple({
      iterator: keys(set),
      next
    }, fn) : forEach(set, fn);
  };
}));
var require_set_clone = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var SetHelpers = require_set_helpers();
  var iterate = require_set_iterate();
  var Set2 = SetHelpers.Set;
  var add = SetHelpers.add;
  module.exports = function(set) {
    var result = new Set2();
    iterate(set, function(it) {
      add(result, it);
    });
    return result;
  };
}));
var require_set_size = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  module.exports = require_function_uncurry_this_accessor()(require_set_helpers().proto, "size", "get") || function(set) {
    return set.size;
  };
}));
var require_get_set_record = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var aCallable = require_a_callable();
  var anObject = require_an_object();
  var call = require_function_call();
  var toIntegerOrInfinity = require_to_integer_or_infinity();
  var getIteratorDirect = require_get_iterator_direct();
  var INVALID_SIZE = "Invalid size";
  var $RangeError = RangeError;
  var $TypeError = TypeError;
  var SetRecord = function(set, intSize) {
    this.set = set;
    this.size = intSize;
    this.has = aCallable(set.has);
    this.keys = aCallable(set.keys);
  };
  SetRecord.prototype = {
    getIterator: function() {
      return getIteratorDirect(anObject(call(this.keys, this.set)));
    },
    includes: function(it) {
      return call(this.has, this.set, it);
    }
  };
  module.exports = function(obj) {
    anObject(obj);
    var numSize = +obj.size;
    if (numSize !== numSize) throw new $TypeError(INVALID_SIZE);
    var intSize = toIntegerOrInfinity(numSize);
    if (intSize < 0) throw new $RangeError(INVALID_SIZE);
    return new SetRecord(obj, intSize);
  };
}));
var require_set_difference = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var aSet = require_a_set();
  var SetHelpers = require_set_helpers();
  var clone = require_set_clone();
  var size = require_set_size();
  var getSetRecord = require_get_set_record();
  var iterateSet = require_set_iterate();
  var iterateSimple = require_iterate_simple();
  var has = SetHelpers.has;
  var remove = SetHelpers.remove;
  module.exports = function difference(other) {
    var O = aSet(this);
    var otherRec = getSetRecord(other);
    var result = clone(O);
    if (size(result) <= otherRec.size) iterateSet(result, function(e) {
      if (otherRec.includes(e)) remove(result, e);
    });
    else iterateSimple(otherRec.getIterator(), function(e) {
      if (has(result, e)) remove(result, e);
    });
    return result;
  };
}));
var require_set_method_accept_set_like = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var getBuiltIn = require_get_built_in();
  var createSetLike = function(size) {
    return {
      size,
      has: function() {
        return false;
      },
      keys: function() {
        return { next: function() {
          return { done: true };
        } };
      }
    };
  };
  var keysProtocolIsCorrect = function(Set2, name) {
    var keysArguments = -1;
    var nextCalls = 0;
    try {
      new Set2([1])[name]({
        size: 0,
        has: function() {
          return false;
        },
        keys: function() {
          keysArguments = arguments.length;
          return { next: function() {
            return nextCalls++ ? { done: true } : 1;
          } };
        }
      });
    } catch (error) {
      return !keysArguments && nextCalls === 1;
    }
    return false;
  };
  module.exports = function(name, callback) {
    var Set2 = getBuiltIn("Set");
    try {
      new Set2()[name](createSetLike(0));
      try {
        new Set2()[name](createSetLike(-1));
        return false;
      } catch (error2) {
        if (name !== "isSubsetOf" && !keysProtocolIsCorrect(Set2, name)) return false;
        if (!callback) return true;
        return callback(new Set2([1, 2])[name]({
          size: 4294967296,
          has: function() {
            return true;
          },
          keys: function() {
            throw new Error("e");
          }
        }));
      }
    } catch (error) {
      return false;
    }
  };
}));
var require_es_set_difference_v2 = /* @__PURE__ */ __commonJSMin((() => {
  var $ = require_export();
  var difference = require_set_difference();
  var fails = require_fails();
  $({
    target: "Set",
    proto: true,
    real: true,
    forced: !require_set_method_accept_set_like()("difference", function(result) {
      return result.size === 0;
    }) || fails(function() {
      var setLike = {
        size: 1,
        has: function() {
          return true;
        },
        keys: function() {
          var index = 0;
          return { next: function() {
            var done = index++ > 1;
            if (baseSet.has(1)) baseSet.clear();
            return {
              done,
              value: 2
            };
          } };
        }
      };
      var baseSet = /* @__PURE__ */ new Set([
        1,
        2,
        3,
        4
      ]);
      return baseSet.difference(setLike).size !== 3;
    }) || fails(function() {
      var baseSet = /* @__PURE__ */ new Set([
        1,
        2,
        3
      ]);
      var calls = 0;
      return baseSet.difference({
        size: 10,
        has: function() {
          calls++;
          baseSet.clear();
          return false;
        },
        keys: function() {
        }
      }).size !== 3 || calls !== 3;
    })
  }, { difference });
}));
var require_set_intersection = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var aSet = require_a_set();
  var SetHelpers = require_set_helpers();
  var size = require_set_size();
  var getSetRecord = require_get_set_record();
  var iterateSet = require_set_iterate();
  var iterateSimple = require_iterate_simple();
  var Set2 = SetHelpers.Set;
  var add = SetHelpers.add;
  var has = SetHelpers.has;
  module.exports = function intersection(other) {
    var O = aSet(this);
    var otherRec = getSetRecord(other);
    var result = new Set2();
    if (size(O) > otherRec.size) iterateSimple(otherRec.getIterator(), function(e) {
      if (has(O, e)) add(result, e);
    });
    else iterateSet(O, function(e) {
      if (otherRec.includes(e)) add(result, e);
    });
    return result;
  };
}));
var require_es_set_intersection_v2 = /* @__PURE__ */ __commonJSMin((() => {
  var $ = require_export();
  var fails = require_fails();
  var intersection = require_set_intersection();
  $({
    target: "Set",
    proto: true,
    real: true,
    forced: !require_set_method_accept_set_like()("intersection", function(result) {
      return result.size === 2 && result.has(1) && result.has(2);
    }) || fails(function() {
      return String(Array.from((/* @__PURE__ */ new Set([
        1,
        2,
        3
      ])).intersection(/* @__PURE__ */ new Set([3, 2])))) !== "3,2";
    })
  }, { intersection });
}));
var require_set_is_disjoint_from = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var aSet = require_a_set();
  var has = require_set_helpers().has;
  var size = require_set_size();
  var getSetRecord = require_get_set_record();
  var iterateSet = require_set_iterate();
  var iterateSimple = require_iterate_simple();
  var iteratorClose = require_iterator_close();
  module.exports = function isDisjointFrom(other) {
    var O = aSet(this);
    var otherRec = getSetRecord(other);
    if (size(O) <= otherRec.size) return iterateSet(O, function(e) {
      if (otherRec.includes(e)) return false;
    }, true) !== false;
    var iterator = otherRec.getIterator();
    return iterateSimple(iterator, function(e) {
      if (has(O, e)) return iteratorClose(iterator.iterator, "normal", false);
    }) !== false;
  };
}));
var require_es_set_is_disjoint_from_v2 = /* @__PURE__ */ __commonJSMin((() => {
  var $ = require_export();
  var isDisjointFrom = require_set_is_disjoint_from();
  $({
    target: "Set",
    proto: true,
    real: true,
    forced: !require_set_method_accept_set_like()("isDisjointFrom", function(result) {
      return !result;
    })
  }, { isDisjointFrom });
}));
var require_set_is_subset_of = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var aSet = require_a_set();
  var size = require_set_size();
  var iterate = require_set_iterate();
  var getSetRecord = require_get_set_record();
  module.exports = function isSubsetOf(other) {
    var O = aSet(this);
    var otherRec = getSetRecord(other);
    if (size(O) > otherRec.size) return false;
    return iterate(O, function(e) {
      if (!otherRec.includes(e)) return false;
    }, true) !== false;
  };
}));
var require_es_set_is_subset_of_v2 = /* @__PURE__ */ __commonJSMin((() => {
  var $ = require_export();
  var isSubsetOf = require_set_is_subset_of();
  $({
    target: "Set",
    proto: true,
    real: true,
    forced: !require_set_method_accept_set_like()("isSubsetOf", function(result) {
      return result;
    })
  }, { isSubsetOf });
}));
var require_set_is_superset_of = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var aSet = require_a_set();
  var has = require_set_helpers().has;
  var size = require_set_size();
  var getSetRecord = require_get_set_record();
  var iterateSimple = require_iterate_simple();
  var iteratorClose = require_iterator_close();
  module.exports = function isSupersetOf(other) {
    var O = aSet(this);
    var otherRec = getSetRecord(other);
    if (size(O) < otherRec.size) return false;
    var iterator = otherRec.getIterator();
    return iterateSimple(iterator, function(e) {
      if (!has(O, e)) return iteratorClose(iterator.iterator, "normal", false);
    }) !== false;
  };
}));
var require_es_set_is_superset_of_v2 = /* @__PURE__ */ __commonJSMin((() => {
  var $ = require_export();
  var isSupersetOf = require_set_is_superset_of();
  $({
    target: "Set",
    proto: true,
    real: true,
    forced: !require_set_method_accept_set_like()("isSupersetOf", function(result) {
      return !result;
    })
  }, { isSupersetOf });
}));
var require_set_symmetric_difference = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var aSet = require_a_set();
  var SetHelpers = require_set_helpers();
  var clone = require_set_clone();
  var getSetRecord = require_get_set_record();
  var iterateSimple = require_iterate_simple();
  var add = SetHelpers.add;
  var has = SetHelpers.has;
  var remove = SetHelpers.remove;
  module.exports = function symmetricDifference(other) {
    var O = aSet(this);
    var keysIter = getSetRecord(other).getIterator();
    var result = clone(O);
    iterateSimple(keysIter, function(e) {
      if (has(O, e)) remove(result, e);
      else add(result, e);
    });
    return result;
  };
}));
var require_set_method_get_keys_before_cloning_detection = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  module.exports = function(METHOD_NAME) {
    try {
      var baseSet = /* @__PURE__ */ new Set();
      var result = baseSet[METHOD_NAME]({
        size: 0,
        has: function() {
          return true;
        },
        keys: function() {
          return Object.defineProperty({}, "next", { get: function() {
            baseSet.clear();
            baseSet.add(4);
            return function() {
              return { done: true };
            };
          } });
        }
      });
      return result.size === 1 && result.values().next().value === 4;
    } catch (error) {
      return false;
    }
  };
}));
var require_es_set_symmetric_difference_v2 = /* @__PURE__ */ __commonJSMin((() => {
  var $ = require_export();
  var symmetricDifference = require_set_symmetric_difference();
  var setMethodGetKeysBeforeCloning = require_set_method_get_keys_before_cloning_detection();
  $({
    target: "Set",
    proto: true,
    real: true,
    forced: !require_set_method_accept_set_like()("symmetricDifference") || !setMethodGetKeysBeforeCloning("symmetricDifference")
  }, { symmetricDifference });
}));
var require_set_union = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var aSet = require_a_set();
  var add = require_set_helpers().add;
  var clone = require_set_clone();
  var getSetRecord = require_get_set_record();
  var iterateSimple = require_iterate_simple();
  module.exports = function union(other) {
    var O = aSet(this);
    var keysIter = getSetRecord(other).getIterator();
    var result = clone(O);
    iterateSimple(keysIter, function(it) {
      add(result, it);
    });
    return result;
  };
}));
var require_es_set_union_v2 = /* @__PURE__ */ __commonJSMin((() => {
  var $ = require_export();
  var union = require_set_union();
  var setMethodGetKeysBeforeCloning = require_set_method_get_keys_before_cloning_detection();
  $({
    target: "Set",
    proto: true,
    real: true,
    forced: !require_set_method_accept_set_like()("union") || !setMethodGetKeysBeforeCloning("union")
  }, { union });
}));
require_es_iterator_map();
require_es_set_difference_v2();
require_es_set_intersection_v2();
require_es_set_is_disjoint_from_v2();
require_es_set_is_subset_of_v2();
require_es_set_is_superset_of_v2();
require_es_set_symmetric_difference_v2();
require_es_set_union_v2();
function uniqueValues(items, property) {
  const values = items.map((it) => it[property]);
  const unique = Array.from(new Set(values));
  unique.sort();
  return unique;
}
(/* @__PURE__ */ __commonJSMin((() => {
  var $ = require_export();
  var call = require_function_call();
  var aCallable = require_a_callable();
  var anObject = require_an_object();
  var getIteratorDirect = require_get_iterator_direct();
  var createIteratorProxy = require_iterator_create_proxy();
  var callWithSafeIterationClosing = require_call_with_safe_iteration_closing();
  var IS_PURE = require_is_pure();
  var iteratorClose = require_iterator_close();
  var iteratorHelperThrowsOnInvalidIterator = require_iterator_helper_throws_on_invalid_iterator();
  var iteratorHelperWithoutClosingOnEarlyError = require_iterator_helper_without_closing_on_early_error();
  var FILTER_WITHOUT_THROWING_ON_INVALID_ITERATOR = !IS_PURE && !iteratorHelperThrowsOnInvalidIterator("filter", function() {
  });
  var filterWithoutClosingOnEarlyError = !IS_PURE && !FILTER_WITHOUT_THROWING_ON_INVALID_ITERATOR && iteratorHelperWithoutClosingOnEarlyError("filter", TypeError);
  var FORCED = IS_PURE || FILTER_WITHOUT_THROWING_ON_INVALID_ITERATOR || filterWithoutClosingOnEarlyError;
  var IteratorProxy = createIteratorProxy(function() {
    var iterator = this.iterator;
    var predicate = this.predicate;
    var next = this.next;
    var result, done, value;
    while (true) {
      result = anObject(call(next, iterator));
      done = this.done = !!result.done;
      if (done) return;
      value = result.value;
      if (callWithSafeIterationClosing(iterator, predicate, [value, this.counter++], true)) return value;
    }
  });
  $({
    target: "Iterator",
    proto: true,
    real: true,
    forced: FORCED
  }, { filter: function filter(predicate) {
    anObject(this);
    try {
      aCallable(predicate);
    } catch (error) {
      iteratorClose(this, "throw", error);
    }
    if (filterWithoutClosingOnEarlyError) return call(filterWithoutClosingOnEarlyError, this, predicate);
    return new IteratorProxy(getIteratorDirect(this), { predicate });
  } });
})))();
var _hoisted_1 = { class: "sort-filter-dataset-ng" };
var XSortFilterDatasetNg_default = /* @__PURE__ */ defineComponent({
  __name: "XSortFilterDatasetNg",
  props: {
    data: {},
    sort: {
      type: Function,
      default: (data) => {
        return data;
      }
    },
    filter: {
      type: Function,
      default: (data) => {
        return data;
      }
    }
  },
  setup(__props) {
    const props = __props;
    const filtered = ref(props.filter(props.data));
    const result = ref(props.data);
    const abortController = new AbortController();
    const debouncedUpdate = debounce(update, 250, { signal: abortController.signal });
    onUnmounted(() => {
      abortController.abort();
    });
    function update() {
      filtered.value = props.filter(props.data);
      result.value = props.sort(filtered.value);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        renderSlot(_ctx.$slots, "filter", normalizeProps(guardReactiveProps({ update: unref(debouncedUpdate) }))),
        _cache[0] || (_cache[0] = createTextVNode(" ", -1)),
        renderSlot(_ctx.$slots, "default", normalizeProps(guardReactiveProps({ result: result.value })))
      ]);
    };
  }
});
var HOURS_MINUTES_REGEXP = /^(?<hours>\d+)?(:(?<minutes>[0-5]\d))?$/;
var HOURS_MINUTES_WITHOUT_COLON_REGEXP = /^(?<hours>\d{2})(?<minutes>[0-5]\d)$/;
var require_function_apply = /* @__PURE__ */ __commonJSMin(((exports, module) => {
  var NATIVE_BIND = require_function_bind_native();
  var FunctionPrototype = Function.prototype;
  var apply = FunctionPrototype.apply;
  var call = FunctionPrototype.call;
  module.exports = typeof Reflect == "object" && Reflect.apply || (NATIVE_BIND ? call.bind(apply) : function() {
    return call.apply(apply, arguments);
  });
}));
(/* @__PURE__ */ __commonJSMin((() => {
  var $ = require_export();
  var iterate = require_iterate();
  var aCallable = require_a_callable();
  var anObject = require_an_object();
  var getIteratorDirect = require_get_iterator_direct();
  var iteratorClose = require_iterator_close();
  var iteratorHelperWithoutClosingOnEarlyError = require_iterator_helper_without_closing_on_early_error();
  var apply = require_function_apply();
  var fails = require_fails();
  var $TypeError = TypeError;
  var FAILS_ON_INITIAL_UNDEFINED = fails(function() {
    [].keys().reduce(function() {
    }, void 0);
  });
  var reduceWithoutClosingOnEarlyError = !FAILS_ON_INITIAL_UNDEFINED && iteratorHelperWithoutClosingOnEarlyError("reduce", $TypeError);
  $({
    target: "Iterator",
    proto: true,
    real: true,
    forced: FAILS_ON_INITIAL_UNDEFINED || reduceWithoutClosingOnEarlyError
  }, { reduce: function reduce(reducer) {
    anObject(this);
    try {
      aCallable(reducer);
    } catch (error) {
      iteratorClose(this, "throw", error);
    }
    var noInitial = arguments.length < 2;
    var accumulator = noInitial ? void 0 : arguments[1];
    if (reduceWithoutClosingOnEarlyError) return apply(reduceWithoutClosingOnEarlyError, this, noInitial ? [reducer] : [reducer, accumulator]);
    var record = getIteratorDirect(this);
    var counter = 0;
    iterate(record, function(value) {
      if (noInitial) {
        noInitial = false;
        accumulator = value;
      } else accumulator = reducer(accumulator, value, counter);
      counter++;
    }, { IS_RECORD: true });
    if (noInitial) throw new $TypeError("Reduce of empty iterator with no initial value");
    return accumulator;
  } });
})))();
function findMatch(regexps, value) {
  for (const regexp of regexps) {
    const match = value.match(regexp);
    if (match) return match;
  }
  return null;
}
function padInitialZeros(value = "") {
  return value.padStart(2, "0");
}
function hoursMinutesStringToMinutes(valueString, extraForgiving = false) {
  if (isEmpty(valueString.trim())) return;
  const [hours, minutes] = splitHoursMinutes(valueString, extraForgiving).map((value) => Number.parseInt(value, 10));
  const totalMinutes = hours * 60 + minutes;
  return !Number.isNaN(totalMinutes) ? totalMinutes : void 0;
}
function minutesToHoursMinutesString(value = NaN) {
  let valueString = "";
  const safeValue = value;
  if (!Number.isNaN(safeValue)) {
    const { hours, minutes } = minutesToObject(safeValue);
    valueString = [hours, minutes].map((value2) => String(value2).padStart(2, "0")).join(":");
  }
  return stripWhitespace(valueString);
}
function splitHoursMinutes(valueString, extraForgiving = false) {
  const match = findMatch(extraForgiving ? [HOURS_MINUTES_WITHOUT_COLON_REGEXP, HOURS_MINUTES_REGEXP] : [HOURS_MINUTES_REGEXP], stripWhitespace(valueString));
  if (!match) return ["", ""];
  return [padInitialZeros(match?.groups?.hours), padInitialZeros(match?.groups?.minutes)];
}
function minutesToUserFriendlyString(value) {
  const [hours, minutes] = splitHoursMinutes(minutesToHoursMinutesString(value)).map(Number);
  return TranslationService.provider.translate("ARBE.RW.generell.etikett.timmarochminuter", "{{hours}} timmar och {{minutes}} minuter", {
    hours,
    minutes
  });
}
function minutesToHoursFloat(...values) {
  return values.filter((value) => isSet(value) && !Number.isNaN(value)).reduce((sum, value) => sum + value, 0) / 60;
}
function minutesToObject(...values) {
  const minutes = values.filter((value) => isSet(value) && !Number.isNaN(value)).reduce((sum, value) => sum + value, 0);
  return {
    hours: Math.floor(minutes / 60),
    minutes: minutes % 60
  };
}
function formatNumberToTime(value) {
  if (typeof value !== "number" || Number.isNaN(value)) return;
  return minutesToHoursMinutesString(value);
}
function parseTimeToNumberUsingConfig(value, extraForgiving) {
  var _hoursMinutesStringTo;
  if (typeof value !== "string") return;
  const parsedValue = (_hoursMinutesStringTo = hoursMinutesStringToMinutes(value, extraForgiving)) !== null && _hoursMinutesStringTo !== void 0 ? _hoursMinutesStringTo : NaN;
  return !Number.isNaN(parsedValue) ? parsedValue : void 0;
}
function parseTimeToNumber(value) {
  return parseTimeToNumberUsingConfig(value, false);
}
function forgivingParseTimeToNumber(value) {
  return parseTimeToNumberUsingConfig(value, true);
}
var HoursMinutesValidatorUtils = class {
  static validate(value, config, name, compare) {
    if (value === "") return true;
    const limit = config[name];
    if (!isSet(limit)) return false;
    const parseFunction = this.getParserFromConfig(config);
    const limitAsNumber = parseFunction(String(config[name]));
    if (!isSet(limitAsNumber)) throw new Error(`config.${name} must be a number`);
    const valueAsNumber = parseFunction(value);
    if (!isSet(valueAsNumber)) return false;
    return compare(valueAsNumber, limitAsNumber);
  }
  static getParserFromConfig(config) {
    if (!isSet(config) || !Array.isArray(config.parser) || !isSet(config.parser?.[0]) || typeof config.parser[0] !== "function") return parseTimeToNumber;
    return config.parser[0];
  }
};
var validators = [
  {
    name: "hoursMinutes",
    validation(value, _element, config) {
      return isEmpty(value) || isSet(HoursMinutesValidatorUtils.getParserFromConfig(config)(value));
    }
  },
  {
    name: "greaterThanTime",
    validation(value, _element, config) {
      return HoursMinutesValidatorUtils.validate(value, config, "limit", (value2, limit) => {
        return value2 > limit;
      });
    }
  },
  {
    name: "lessThanTime",
    validation(value, _element, config) {
      return HoursMinutesValidatorUtils.validate(value, config, "limit", (value2, limit) => {
        return value2 < limit;
      });
    }
  },
  {
    name: "maxTime",
    validation(value, _element, config) {
      return HoursMinutesValidatorUtils.validate(value, config, this.name, (value2, limit) => {
        return value2 <= limit;
      });
    }
  },
  {
    name: "minTime",
    validation(value, _element, config) {
      return HoursMinutesValidatorUtils.validate(value, config, this.name, (value2, limit) => {
        return value2 >= limit;
      });
    }
  }
];
for (const validator of validators) ValidationService.registerValidator(validator);
var XTimeTextField_default = /* @__PURE__ */ defineComponent({
  name: "XTimeTextField",
  extends: FTextField,
  mixins: [TranslationMixin],
  props: {
    formatter: {
      type: Function,
      required: false,
      default: formatNumberToTime
    },
    parser: {
      type: Function,
      required: false,
      default: parseTimeToNumber
    }
  },
  setup(props) {
    return useTextFieldSetup(props);
  },
  mounted() {
    const inputElement = this.$el.querySelector("input");
    if (!isSet(inputElement)) throw new Error(`Could not find input element in XTimeTextField with id ${String(this.$el.id)}`);
    ValidationService.addValidatorsToElement(inputElement, {
      maxLength: { length: 10 },
      hoursMinutes: {}
    }, true);
    inputElement.setAttribute("inputmode", "numeric");
    ValidationService.validateElement(inputElement);
  }
});
export {
  HOURS_MINUTES_REGEXP,
  HOURS_MINUTES_WITHOUT_COLON_REGEXP,
  HoursMinutesValidatorUtils,
  XFileDragdrop_default as XFileDragdrop,
  XRelativeTime_default as XRelativeTime,
  XSortFilterDatasetNg_default as XSortFilterDatasetNg,
  XTimeTextField_default as XTimeTextField,
  forgivingParseTimeToNumber,
  formatNumberToTime,
  hoursMinutesStringToMinutes,
  matchPropertyValue,
  minutesToHoursFloat,
  minutesToHoursMinutesString,
  minutesToObject,
  minutesToUserFriendlyString,
  parseTimeToNumber,
  splitHoursMinutes,
  uniqueValues
};
