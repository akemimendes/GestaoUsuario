import { reactExports, getDefaultExportFromCjs, n } from './index-BEauhA40.js';

var reactDom$1 = {exports: {}};

var reactDom_development = {};

var version;
var useFormStatus;
var useFormState;
var unstable_batchedUpdates;
var requestFormReset;
var preloadModule;
var preload;
var preinitModule;
var preinit;
var prefetchDNS;
var preconnect;
var flushSync;
var createPortal;
var __DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
"use strict";
/**
 * @license React
 * react-dom.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function() {
  function noop() {
  }
  function testStringCoercion(value) {
    return "" + value;
  }
  function createPortal$1(children, containerInfo, implementation) {
    var key = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
    try {
      testStringCoercion(key);
      var JSCompiler_inline_result = false;
    } catch (e) {
      JSCompiler_inline_result = true;
    }
    JSCompiler_inline_result && (console.error(
      "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
      "function" === typeof Symbol && Symbol.toStringTag && key[Symbol.toStringTag] || key.constructor.name || "Object"
    ), testStringCoercion(key));
    return {
      $$typeof: REACT_PORTAL_TYPE,
      key: null == key ? null : "" + key,
      children,
      containerInfo,
      implementation
    };
  }
  function getCrossOriginStringAs(as, input) {
    if ("font" === as) return "";
    if ("string" === typeof input)
      return "use-credentials" === input ? input : "";
  }
  function getValueDescriptorExpectingObjectForWarning(thing) {
    return null === thing ? "`null`" : void 0 === thing ? "`undefined`" : "" === thing ? "an empty string" : 'something with type "' + typeof thing + '"';
  }
  function getValueDescriptorExpectingEnumForWarning(thing) {
    return null === thing ? "`null`" : void 0 === thing ? "`undefined`" : "" === thing ? "an empty string" : "string" === typeof thing ? JSON.stringify(thing) : "number" === typeof thing ? "`" + thing + "`" : 'something with type "' + typeof thing + '"';
  }
  function resolveDispatcher() {
    var dispatcher = ReactSharedInternals.H;
    null === dispatcher && console.error(
      "Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem."
    );
    return dispatcher;
  }
  "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
  var React = reactExports, Internals = {
    d: {
      f: noop,
      r: function() {
        throw Error(
          "Invalid form element. requestFormReset must be passed a form that was rendered by React."
        );
      },
      D: noop,
      C: noop,
      L: noop,
      m: noop,
      X: noop,
      S: noop,
      M: noop
    },
    p: 0,
    findDOMNode: null
  }, REACT_PORTAL_TYPE = Symbol.for("react.portal"), ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  "function" === typeof Map && null != Map.prototype && "function" === typeof Map.prototype.forEach && "function" === typeof Set && null != Set.prototype && "function" === typeof Set.prototype.clear && "function" === typeof Set.prototype.forEach || console.error(
    "React depends on Map and Set built-in types. Make sure that you load a polyfill in older browsers. https://reactjs.org/link/react-polyfills"
  );
  __DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = reactDom_development.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Internals;
  createPortal = reactDom_development.createPortal = function(children, container) {
    var key = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
    if (!container || 1 !== container.nodeType && 9 !== container.nodeType && 11 !== container.nodeType)
      throw Error("Target container is not a DOM element.");
    return createPortal$1(children, container, null, key);
  };
  flushSync = reactDom_development.flushSync = function(fn) {
    var previousTransition = ReactSharedInternals.T, previousUpdatePriority = Internals.p;
    try {
      if (ReactSharedInternals.T = null, Internals.p = 2, fn)
        return fn();
    } finally {
      ReactSharedInternals.T = previousTransition, Internals.p = previousUpdatePriority, Internals.d.f() && console.error(
        "flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task."
      );
    }
  };
  preconnect = reactDom_development.preconnect = function(href, options) {
    "string" === typeof href && href ? null != options && "object" !== typeof options ? console.error(
      "ReactDOM.preconnect(): Expected the `options` argument (second) to be an object but encountered %s instead. The only supported option at this time is `crossOrigin` which accepts a string.",
      getValueDescriptorExpectingEnumForWarning(options)
    ) : null != options && "string" !== typeof options.crossOrigin && console.error(
      "ReactDOM.preconnect(): Expected the `crossOrigin` option (second argument) to be a string but encountered %s instead. Try removing this option or passing a string value instead.",
      getValueDescriptorExpectingObjectForWarning(options.crossOrigin)
    ) : console.error(
      "ReactDOM.preconnect(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.",
      getValueDescriptorExpectingObjectForWarning(href)
    );
    "string" === typeof href && (options ? (options = options.crossOrigin, options = "string" === typeof options ? "use-credentials" === options ? options : "" : void 0) : options = null, Internals.d.C(href, options));
  };
  prefetchDNS = reactDom_development.prefetchDNS = function(href) {
    if ("string" !== typeof href || !href)
      console.error(
        "ReactDOM.prefetchDNS(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.",
        getValueDescriptorExpectingObjectForWarning(href)
      );
    else if (1 < arguments.length) {
      var options = arguments[1];
      "object" === typeof options && options.hasOwnProperty("crossOrigin") ? console.error(
        "ReactDOM.prefetchDNS(): Expected only one argument, `href`, but encountered %s as a second argument instead. This argument is reserved for future options and is currently disallowed. It looks like the you are attempting to set a crossOrigin property for this DNS lookup hint. Browsers do not perform DNS queries using CORS and setting this attribute on the resource hint has no effect. Try calling ReactDOM.prefetchDNS() with just a single string argument, `href`.",
        getValueDescriptorExpectingEnumForWarning(options)
      ) : console.error(
        "ReactDOM.prefetchDNS(): Expected only one argument, `href`, but encountered %s as a second argument instead. This argument is reserved for future options and is currently disallowed. Try calling ReactDOM.prefetchDNS() with just a single string argument, `href`.",
        getValueDescriptorExpectingEnumForWarning(options)
      );
    }
    "string" === typeof href && Internals.d.D(href);
  };
  preinit = reactDom_development.preinit = function(href, options) {
    "string" === typeof href && href ? null == options || "object" !== typeof options ? console.error(
      "ReactDOM.preinit(): Expected the `options` argument (second) to be an object with an `as` property describing the type of resource to be preinitialized but encountered %s instead.",
      getValueDescriptorExpectingEnumForWarning(options)
    ) : "style" !== options.as && "script" !== options.as && console.error(
      'ReactDOM.preinit(): Expected the `as` property in the `options` argument (second) to contain a valid value describing the type of resource to be preinitialized but encountered %s instead. Valid values for `as` are "style" and "script".',
      getValueDescriptorExpectingEnumForWarning(options.as)
    ) : console.error(
      "ReactDOM.preinit(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.",
      getValueDescriptorExpectingObjectForWarning(href)
    );
    if ("string" === typeof href && options && "string" === typeof options.as) {
      var as = options.as, crossOrigin = getCrossOriginStringAs(as, options.crossOrigin), integrity = "string" === typeof options.integrity ? options.integrity : void 0, fetchPriority = "string" === typeof options.fetchPriority ? options.fetchPriority : void 0;
      "style" === as ? Internals.d.S(
        href,
        "string" === typeof options.precedence ? options.precedence : void 0,
        {
          crossOrigin,
          integrity,
          fetchPriority
        }
      ) : "script" === as && Internals.d.X(href, {
        crossOrigin,
        integrity,
        fetchPriority,
        nonce: "string" === typeof options.nonce ? options.nonce : void 0
      });
    }
  };
  preinitModule = reactDom_development.preinitModule = function(href, options) {
    var encountered = "";
    "string" === typeof href && href || (encountered += " The `href` argument encountered was " + getValueDescriptorExpectingObjectForWarning(href) + ".");
    void 0 !== options && "object" !== typeof options ? encountered += " The `options` argument encountered was " + getValueDescriptorExpectingObjectForWarning(options) + "." : options && "as" in options && "script" !== options.as && (encountered += " The `as` option encountered was " + getValueDescriptorExpectingEnumForWarning(options.as) + ".");
    if (encountered)
      console.error(
        "ReactDOM.preinitModule(): Expected up to two arguments, a non-empty `href` string and, optionally, an `options` object with a valid `as` property.%s",
        encountered
      );
    else
      switch (encountered = options && "string" === typeof options.as ? options.as : "script", encountered) {
        case "script":
          break;
        default:
          encountered = getValueDescriptorExpectingEnumForWarning(encountered), console.error(
            'ReactDOM.preinitModule(): Currently the only supported "as" type for this function is "script" but received "%s" instead. This warning was generated for `href` "%s". In the future other module types will be supported, aligning with the import-attributes proposal. Learn more here: (https://github.com/tc39/proposal-import-attributes)',
            encountered,
            href
          );
      }
    if ("string" === typeof href)
      if ("object" === typeof options && null !== options) {
        if (null == options.as || "script" === options.as)
          encountered = getCrossOriginStringAs(
            options.as,
            options.crossOrigin
          ), Internals.d.M(href, {
            crossOrigin: encountered,
            integrity: "string" === typeof options.integrity ? options.integrity : void 0,
            nonce: "string" === typeof options.nonce ? options.nonce : void 0
          });
      } else null == options && Internals.d.M(href);
  };
  preload = reactDom_development.preload = function(href, options) {
    var encountered = "";
    "string" === typeof href && href || (encountered += " The `href` argument encountered was " + getValueDescriptorExpectingObjectForWarning(href) + ".");
    null == options || "object" !== typeof options ? encountered += " The `options` argument encountered was " + getValueDescriptorExpectingObjectForWarning(options) + "." : "string" === typeof options.as && options.as || (encountered += " The `as` option encountered was " + getValueDescriptorExpectingObjectForWarning(options.as) + ".");
    encountered && console.error(
      'ReactDOM.preload(): Expected two arguments, a non-empty `href` string and an `options` object with an `as` property valid for a `<link rel="preload" as="..." />` tag.%s',
      encountered
    );
    if ("string" === typeof href && "object" === typeof options && null !== options && "string" === typeof options.as) {
      encountered = options.as;
      var crossOrigin = getCrossOriginStringAs(
        encountered,
        options.crossOrigin
      );
      Internals.d.L(href, encountered, {
        crossOrigin,
        integrity: "string" === typeof options.integrity ? options.integrity : void 0,
        nonce: "string" === typeof options.nonce ? options.nonce : void 0,
        type: "string" === typeof options.type ? options.type : void 0,
        fetchPriority: "string" === typeof options.fetchPriority ? options.fetchPriority : void 0,
        referrerPolicy: "string" === typeof options.referrerPolicy ? options.referrerPolicy : void 0,
        imageSrcSet: "string" === typeof options.imageSrcSet ? options.imageSrcSet : void 0,
        imageSizes: "string" === typeof options.imageSizes ? options.imageSizes : void 0,
        media: "string" === typeof options.media ? options.media : void 0
      });
    }
  };
  preloadModule = reactDom_development.preloadModule = function(href, options) {
    var encountered = "";
    "string" === typeof href && href || (encountered += " The `href` argument encountered was " + getValueDescriptorExpectingObjectForWarning(href) + ".");
    void 0 !== options && "object" !== typeof options ? encountered += " The `options` argument encountered was " + getValueDescriptorExpectingObjectForWarning(options) + "." : options && "as" in options && "string" !== typeof options.as && (encountered += " The `as` option encountered was " + getValueDescriptorExpectingObjectForWarning(options.as) + ".");
    encountered && console.error(
      'ReactDOM.preloadModule(): Expected two arguments, a non-empty `href` string and, optionally, an `options` object with an `as` property valid for a `<link rel="modulepreload" as="..." />` tag.%s',
      encountered
    );
    "string" === typeof href && (options ? (encountered = getCrossOriginStringAs(
      options.as,
      options.crossOrigin
    ), Internals.d.m(href, {
      as: "string" === typeof options.as && "script" !== options.as ? options.as : void 0,
      crossOrigin: encountered,
      integrity: "string" === typeof options.integrity ? options.integrity : void 0
    })) : Internals.d.m(href));
  };
  requestFormReset = reactDom_development.requestFormReset = function(form) {
    Internals.d.r(form);
  };
  unstable_batchedUpdates = reactDom_development.unstable_batchedUpdates = function(fn, a) {
    return fn(a);
  };
  useFormState = reactDom_development.useFormState = function(action, initialState, permalink) {
    return resolveDispatcher().useFormState(action, initialState, permalink);
  };
  useFormStatus = reactDom_development.useFormStatus = function() {
    return resolveDispatcher().useHostTransitionStatus();
  };
  version = reactDom_development.version = "19.0.0";
  "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
})();

var reactDom = reactDom$1.exports;

"use strict";
function checkDCE() {
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
    return;
  }
  if (true) {
    throw new Error("^_^");
  }
  try {
    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
  } catch (err) {
    console.error(err);
  }
}
if (false) {
  checkDCE();
  module.exports = require("./cjs/react-dom.production.js");
} else {
  reactDom$1.exports = reactDom_development;
}

var reactDomExports = reactDom$1.exports;
var y$1 = /*@__PURE__*/getDefaultExportFromCjs(reactDomExports);

function u(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var d,f={exports:{}};
/*!
	Copyright (c) 2018 Jed Watson.
	Licensed under the MIT License (MIT), see
	http://jedwatson.github.io/classnames
*/var h,p=(d||(d=1,h=f,function(){var e={}.hasOwnProperty;function n(){for(var e="",n=0;n<arguments.length;n++){var o=arguments[n];o&&(e=i(e,t(o)));}return e}function t(t){if("string"==typeof t||"number"==typeof t)return t;if("object"!=typeof t)return "";if(Array.isArray(t))return n.apply(null,t);if(t.toString!==Object.prototype.toString&&!t.toString.toString().includes("[native code]"))return t.toString();var o="";for(var r in t)e.call(t,r)&&t[r]&&(o=i(o,r));return o}function i(e,n){return n?e?e+" "+n:e+n:e}h.exports?(n.default=n,h.exports=n):window.classNames=n;}()),f.exports),g=u(p);function m(e,n){return "pixels"===n?e:"percentage"===n?e+"%":""}function v(e,n){return e?{onClick:e,role:"button",tabIndex:null!=n?n:0,onKeyDown:n=>{"Enter"!==n.key&&" "!==n.key||e(n);}}:{role:"img"}}const y=function(e){return reactExports.createElement("div",{className:g("mx-image-viewer",{"mx-image-viewer-responsive":e.responsive},e.className,{hidden:!e.hasImage})},e.children)},b=function(e){return reactExports.createElement("div",{className:g("mx-image-viewer","mx-image-background",e.className),onClick:e.onClick,style:{...e.style,height:m(e.height,e.heightUnit),width:m(e.width,e.widthUnit),backgroundImage:"url('".concat(e.image,"')")}},e.children)},w=function(e){const n=e.altText?{"aria-label":e.altText,role:"img"}:{role:"img"},t=v(e.onClick,e.tabIndex);return reactExports.createElement("span",{className:g(e.icon,{glyphicon:e.isGlyph}),style:{...e.style,fontSize:"".concat(e.size,"px")},...n,...t})},x=function(e){const n=v(e.onClick,e.tabIndex);return reactExports.createElement("img",{className:e.className,src:e.image,style:{...e.style,height:m(e.height,e.heightUnit),width:m(e.width,e.widthUnit)},alt:e.altText,...n})};function k(){return k=Object.assign?Object.assign.bind():function(e){for(var n=1;n<arguments.length;n++){var t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i]);}return e},k.apply(this,arguments)}function E(e){return e&&e.ownerDocument||document}function C(e){void 0===e&&(e=E());try{var n=e.activeElement;return n&&n.nodeName?n:null}catch(n){return e.body}}function O(e,n){return e.contains?e.contains(n):e.compareDocumentPosition?e===n||!!(16&e.compareDocumentPosition(n)):void 0}var N=!("undefined"==typeof window||!window.document||!window.document.createElement),T=!1,S=!1;try{var I={get passive(){return T=!0},get once(){return S=T=!0}};N&&(window.addEventListener("test",I,I),window.removeEventListener("test",I,!0));}catch(e){}function U(e,n,t,i){return function(e,n,t,i){if(i&&"boolean"!=typeof i&&!S){var o=i.once,r=i.capture,a=t;!S&&o&&(a=t.__once||function e(i){this.removeEventListener(n,e,r),t.call(this,i);},t.__once=a),e.addEventListener(n,a,T?i:r);}e.addEventListener(n,t,i);}(e,n,t,i),function(){!function(e,n,t,i){var o=i&&"boolean"!=typeof i?i.capture:i;e.removeEventListener(n,t,o),t.__once&&e.removeEventListener(n,t.__once,o);}(e,n,t,i);}}var L,P,_,F,D,R={exports:{}};function j(){if(P)return L;P=1;return L="SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"}function A(){if(F)return _;F=1;var e=j();function n(){}function t(){}return t.resetWarningCache=n,_=function(){function i(n,t,i,o,r,a){if(a!==e){var s=new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw s.name="Invariant Violation",s}}function o(){return i}i.isRequired=i;var r={array:i,bigint:i,bool:i,func:i,number:i,object:i,string:i,symbol:i,any:i,arrayOf:o,element:i,elementType:i,instanceOf:o,node:i,objectOf:o,oneOf:o,oneOfType:o,shape:o,exact:o,checkPropTypes:t,resetWarningCache:n};return r.PropTypes=r,r}}function B(){return D||(D=1,R.exports=A()()),R.exports}var H=u(B());function M(e){var n,t,i=((t=reactExports.useRef(n=e)).current=n,t);reactExports.useEffect((function(){return function(){return i.current()}}),[]);}function z(e){var n=function(e){var n=reactExports.useRef(e);return reactExports.useEffect((function(){n.current=e;}),[e]),n}(e);return reactExports.useCallback((function(){return n.current&&n.current.apply(n,arguments)}),[n])}function V(e,n){e.classList?e.classList.add(n):function(e,n){return e.classList?!!n&&e.classList.contains(n):-1!==(" "+(e.className.baseVal||e.className)+" ").indexOf(" "+n+" ")}(e,n)||("string"==typeof e.className?e.className=e.className+" "+n:e.setAttribute("class",(e.className&&e.className.baseVal||"")+" "+n));}function W(e,n){return e.replace(new RegExp("(^|\\s)"+n+"(?:\\s|$)","g"),"$1").replace(/\s+/g," ").replace(/^\s*|\s*$/g,"")}function $(e,n){e.classList?e.classList.remove(n):"string"==typeof e.className?e.className=W(e.className,n):e.setAttribute("class",W(e.className&&e.className.baseVal||"",n));}function K(e,n){return function(e){var n=E(e);return n&&n.defaultView||window}(e).getComputedStyle(e,n)}var Y=/([A-Z])/g;var G=/^ms-/;function X(e){return function(e){return e.replace(Y,"-$1").toLowerCase()}(e).replace(G,"-ms-")}var Z,q=/^((translate|rotate|scale)(X|Y|Z|3d)?|matrix(3d)?|perspective|skew(X|Y)?)$/i;function J(e,n){var t="",i="";if("string"==typeof n)return e.style.getPropertyValue(X(n))||K(e).getPropertyValue(X(n));Object.keys(n).forEach((function(o){var r=n[o];r||0===r?!function(e){return !(!e||!q.test(e))}(o)?t+=X(o)+": "+r+";":i+=o+"("+r+") ":e.style.removeProperty(X(o));})),i&&(t+="transform: "+i+";"),e.style.cssText+=";"+t;}function Q(e){return "window"in e&&e.window===e?e:"nodeType"in(n=e)&&n.nodeType===document.DOCUMENT_NODE&&e.defaultView||!1;var n;}function ee(e){var n;return Q(e)||(n=e)&&"body"===n.tagName.toLowerCase()?function(e){var n=Q(e)?E():E(e),t=Q(e)||n.defaultView;return n.body.clientWidth<t.innerWidth}(e):e.scrollHeight>e.clientHeight}var ne=["template","script","style"],te=function(e,n,t){[].forEach.call(e.children,(function(e){var i,o,r;-1===n.indexOf(e)&&(o=(i=e).nodeType,r=i.tagName,1===o&&-1===ne.indexOf(r.toLowerCase()))&&t(e);}));};function ie(e,n){n&&(e?n.setAttribute("aria-hidden","true"):n.removeAttribute("aria-hidden"));}var oe,re=function(){function e(e){var n=void 0===e?{}:e,t=n.hideSiblingNodes,i=void 0===t||t,o=n.handleContainerOverflow,r=void 0===o||o;this.hideSiblingNodes=void 0,this.handleContainerOverflow=void 0,this.modals=void 0,this.containers=void 0,this.data=void 0,this.scrollbarSize=void 0,this.hideSiblingNodes=i,this.handleContainerOverflow=r,this.modals=[],this.containers=[],this.data=[],this.scrollbarSize=function(e){if((!Z&&0!==Z||e)&&N){var n=document.createElement("div");n.style.position="absolute",n.style.top="-9999px",n.style.width="50px",n.style.height="50px",n.style.overflow="scroll",document.body.appendChild(n),Z=n.offsetWidth-n.clientWidth,document.body.removeChild(n);}return Z}();}var n=e.prototype;return n.isContainerOverflowing=function(e){var n=this.data[this.containerIndexFromModal(e)];return n&&n.overflowing},n.containerIndexFromModal=function(e){return n=this.data,t=function(n){return -1!==n.modals.indexOf(e)},i=-1,n.some((function(e,n){return !!t(e,n)&&(i=n,!0)})),i;var n,t,i;},n.setContainerStyle=function(e,n){var t={overflow:"hidden"};e.style={overflow:n.style.overflow,paddingRight:n.style.paddingRight},e.overflowing&&(t.paddingRight=parseInt(J(n,"paddingRight")||"0",10)+this.scrollbarSize+"px"),J(n,t);},n.removeContainerStyle=function(e,n){Object.assign(n.style,e.style);},n.add=function(e,n,t){var i=this.modals.indexOf(e),o=this.containers.indexOf(n);if(-1!==i)return i;if(i=this.modals.length,this.modals.push(e),this.hideSiblingNodes&&function(e,n){var t=n.dialog,i=n.backdrop;te(e,[t,i],(function(e){return ie(!0,e)}));}(n,e),-1!==o)return this.data[o].modals.push(e),i;var r={modals:[e],classes:t?t.split(/\s+/):[],overflowing:ee(n)};return this.handleContainerOverflow&&this.setContainerStyle(r,n),r.classes.forEach(V.bind(null,n)),this.containers.push(n),this.data.push(r),i},n.remove=function(e){var n=this.modals.indexOf(e);if(-1!==n){var t=this.containerIndexFromModal(e),i=this.data[t],o=this.containers[t];if(i.modals.splice(i.modals.indexOf(e),1),this.modals.splice(n,1),0===i.modals.length)i.classes.forEach($.bind(null,o)),this.handleContainerOverflow&&this.removeContainerStyle(i,o),this.hideSiblingNodes&&function(e,n){var t=n.dialog,i=n.backdrop;te(e,[t,i],(function(e){return ie(!1,e)}));}(o,e),this.containers.splice(t,1),this.data.splice(t,1);else if(this.hideSiblingNodes){var r=i.modals[i.modals.length-1],a=r.backdrop;ie(!1,r.dialog),ie(!1,a);}}},n.isTopModal=function(e){return !!this.modals.length&&this.modals[this.modals.length-1]===e},e}(),ae=function(e){var n;return "undefined"==typeof document?null:null==e?E().body:("function"==typeof e&&(e=e()),e&&"current"in e&&(e=e.current),null!=(n=e)&&n.nodeType&&e||null)};function se(e){var n=e||(oe||(oe=new re),oe),i=reactExports.useRef({dialog:null,backdrop:null});return Object.assign(i.current,{add:function(e,t){return n.add(i.current,e,t)},remove:function(){return n.remove(i.current)},isTopModal:function(){return n.isTopModal(i.current)},setDialogRef:reactExports.useCallback((function(e){i.current.dialog=e;}),[]),setBackdropRef:reactExports.useCallback((function(e){i.current.backdrop=e;}),[])})}var ce=reactExports.forwardRef((function(t,i){var a=t.show,c=void 0!==a&&a,u=t.role,d=void 0===u?"dialog":u,f=t.className,h=t.style,p=t.children,g=t.backdrop,m=void 0===g||g,v=t.keyboard,y=void 0===v||v,b=t.onBackdropClick,w=t.onEscapeKeyDown,x=t.transition,E=t.backdropTransition,T=t.autoFocus,S=void 0===T||T,I=t.enforceFocus,L=void 0===I||I,P=t.restoreFocus,_=void 0===P||P,F=t.restoreFocusOptions,D=t.renderDialog,R=t.renderBackdrop,j=void 0===R?function(n$1){return n.createElement("div",n$1)}:R,A=t.manager,B=t.container,H=t.containerClassName,V=t.onShow,W=t.onHide,$=void 0===W?function(){}:W,K=t.onExit,Y=t.onExited,G=t.onExiting,X=t.onEnter,Z=t.onEntering,q=t.onEntered,J=function(e,n){if(null==e)return {};var t,i,o={},r=Object.keys(e);for(i=0;i<r.length;i++)t=r[i],n.indexOf(t)>=0||(o[t]=e[t]);return o}(t,["show","role","className","style","children","backdrop","keyboard","onBackdropClick","onEscapeKeyDown","transition","backdropTransition","autoFocus","enforceFocus","restoreFocus","restoreFocusOptions","renderDialog","renderBackdrop","manager","container","containerClassName","onShow","onHide","onExit","onExited","onExiting","onEnter","onEntering","onEntered"]),Q=function(e,t){var i=reactExports.useState((function(){return ae(e)})),o=i[0],a=i[1];if(!o){var s=ae(e);s&&a(s);}return reactExports.useEffect((function(){t&&o&&t(o);}),[t,o]),reactExports.useEffect((function(){var n=ae(e);n!==o&&a(n);}),[e,o]),o}(B),ee=se(A),ne=function(){var e=reactExports.useRef(!0),n=reactExports.useRef((function(){return e.current}));return reactExports.useEffect((function(){return e.current=!0,function(){e.current=!1;}}),[]),n.current}(),te=function(e){var n=reactExports.useRef(null);return reactExports.useEffect((function(){n.current=e;})),n.current}(c),ie=reactExports.useState(!c),oe=ie[0],re=ie[1],ce=reactExports.useRef(null);reactExports.useImperativeHandle(i,(function(){return ee}),[ee]),N&&!te&&c&&(ce.current=C()),x||c||oe?c&&oe&&re(!1):re(!0);var le=z((function(){if(ee.add(Q,H),ge.current=U(document,"keydown",he),pe.current=U(document,"focus",(function(){return setTimeout(de)}),!0),V&&V(),S){var e=C(document);ee.dialog&&e&&!O(ee.dialog,e)&&(ce.current=e,ee.dialog.focus());}})),ue=z((function(){var e;(ee.remove(),null==ge.current||ge.current(),null==pe.current||pe.current(),_)&&(null==(e=ce.current)||null==e.focus||e.focus(F),ce.current=null);}));reactExports.useEffect((function(){c&&Q&&le();}),[c,Q,le]),reactExports.useEffect((function(){oe&&ue();}),[oe,ue]),M((function(){ue();}));var de=z((function(){if(L&&ne()&&ee.isTopModal()){var e=C();ee.dialog&&e&&!O(ee.dialog,e)&&ee.dialog.focus();}})),fe=z((function(e){e.target===e.currentTarget&&(null==b||b(e),!0===m&&$());})),he=z((function(e){y&&27===e.keyCode&&ee.isTopModal()&&(null==w||w(e),e.defaultPrevented||$());})),pe=reactExports.useRef(),ge=reactExports.useRef(),me=x;if(!Q||!(c||me&&!oe))return null;var ve=k({role:d,ref:ee.setDialogRef,"aria-modal":"dialog"===d||void 0},J,{style:h,className:f,tabIndex:-1}),ye=D?D(ve):n.createElement("div",ve,n.cloneElement(p,{role:"document"}));me&&(ye=n.createElement(me,{appear:!0,unmountOnExit:!0,in:!!c,onExit:K,onExiting:G,onExited:function(){re(!0);for(var e=arguments.length,n=new Array(e),t=0;t<e;t++)n[t]=arguments[t];null==Y||Y.apply(void 0,n);},onEnter:X,onEntering:Z,onEntered:q},ye));var be=null;if(m){var we=E;be=j({ref:ee.setBackdropRef,onClick:fe}),we&&(be=n.createElement(we,{appear:!0,in:!!c},be));}return n.createElement(n.Fragment,null,y$1.createPortal(n.createElement(n.Fragment,null,be,ye),Q))})),le={show:H.bool,container:H.any,onShow:H.func,onHide:H.func,backdrop:H.oneOfType([H.bool,H.oneOf(["static"])]),renderDialog:H.func,renderBackdrop:H.func,onEscapeKeyDown:H.func,onBackdropClick:H.func,containerClassName:H.string,keyboard:H.bool,transition:H.elementType,backdropTransition:H.elementType,autoFocus:H.bool,enforceFocus:H.bool,restoreFocus:H.bool,restoreFocusOptions:H.shape({preventScroll:H.bool}),onEnter:H.func,onEntering:H.func,onEntered:H.func,onExit:H.func,onExiting:H.func,onExited:H.func,manager:H.instanceOf(re)};ce.displayName="Modal",ce.propTypes=le;var ue=Object.assign(ce,{Manager:re}),de="widgets/com/mendix/widget/web/image/assets/c021d926c33ac67c.svg";function fe(e){let{onClose:n,...t}=e;return reactExports.createElement("div",{className:"mx-image-viewer-lightbox-backdrop",...t},reactExports.createElement("button",{className:g("btn btn-image btn-icon close-button"),onClick:n},reactExports.createElement("img",{src:de,className:"removeIcon",alt:"Close icon for the full screen image lightbox"})))}function he(e){let{isOpen:n,onClose:o,children:r}=e;const a=reactExports.useCallback((e=>reactExports.createElement(fe,{onClose:o,...e})),[o]),s=reactExports.useCallback((e=>{e.stopPropagation();}),[]);return reactExports.createElement(ue,{show:n,onHide:o,renderBackdrop:a,onBackdropClick:s,className:"mx-image-viewer-lightbox"},reactExports.createElement("div",null,r))}function pe(e,n){if(!e||"fullImage"===n)return e;const t=new URL(e);return t.searchParams.append("thumb","true"),t.href}const ge=e=>{let{class:o,style:r,widthUnit:a,width:s,heightUnit:l,height:u,tabIndex:d,iconSize:f,responsive:h,onClickType:p,onClick:m,type:v,image:k,altText:E,displayAs:C,previewMode:O,renderAsBackground:N,backgroundImageContent:T}=e;const{lightboxIsOpen:S,openLightbox:I,closeLightbox:U}=(()=>{const[e,i]=reactExports.useState(!1);return {lightboxIsOpen:e,openLightbox:reactExports.useCallback((()=>{i(!0);}),[]),closeLightbox:reactExports.useCallback((()=>{i(!1);}),[])}})(),L=reactExports.useCallback((e=>{null==e||e.stopPropagation(),U();}),[U]),P=reactExports.useCallback((e=>{e.stopPropagation(),"action"===p?null==m||m():"enlarge"===p&&I();}),[m,p,I]),_={style:r,tabIndex:null!=d?d:0,onClick:"action"===p&&m||"enlarge"===p?P:void 0,altText:E},F="image"===v?reactExports.createElement(x,{className:g({"img-thumbnail":"thumbnail"===C}),image:O?k:pe(k,C),height:u,heightUnit:l,width:s,widthUnit:a,..._}):reactExports.createElement(w,{icon:k,isGlyph:"glyph"===v,size:f,..._});return N?reactExports.createElement(b,{className:o,style:r,image:k,height:u,heightUnit:l,width:s,widthUnit:a,onClick:e=>{e.stopPropagation(),null==m||m();}},T):reactExports.createElement(y,{className:o,responsive:h,hasImage:void 0!==k&&k.length>0},F,!O&&S&&reactExports.createElement(he,{isOpen:S,onClose:L},"image"===v?reactExports.cloneElement(F,{image:k,onClick:void 0}):F))};function me(e,n){return "".concat(e).concat("pixels"===n?"px":"viewport"===n?"vh":"%")}const ve=e=>{var n;const o=reactExports.useCallback((()=>{var n;return null===(n=e.onClick)||void 0===n?void 0:n.execute()}),[e.onClick]),{type:r,image:a}=function(e){let{datasource:n,imageIcon:t,imageObject:i,imageUrl:o,defaultImageDynamic:r}=e;const a={type:"image",image:void 0};switch(n){case "image":return "available"===(null==i?void 0:i.status)?{type:"image",image:i.value.uri}:"unavailable"===(null==i?void 0:i.status)&&"available"===(null==r?void 0:r.status)?{type:"image",image:r.value.uri}:{type:"image",image:void 0};case "imageUrl":return {type:"image",image:"available"===(null==o?void 0:o.status)?o.value:void 0};case "icon":if("available"===(null==t?void 0:t.status)&&t.value){const e=t.value;return {type:e.type,image:"image"===e.type?e.iconUrl:e.iconClass}}return a;default:return a}}(e),s="available"===(null===(n=e.alternativeText)||void 0===n?void 0:n.status)?e.alternativeText.value:void 0,c=function(e){const{widthUnit:n,heightUnit:t,minHeightUnit:i,maxHeightUnit:o,width:r,height:a,minHeight:s,maxHeight:c}=e,l={};return l.width="".concat(r).concat("pixels"===n?"px":"%"),"auto"===t?(l.height="auto","none"!==i&&s>0&&(l.minHeight=me(s,i)),"none"!==o&&c>0&&(l.maxHeight=me(c,o))):l.height=me(a,t),l}(e),l={...e.style,...c};return reactExports.createElement(ge,{class:e.class,style:l,widthUnit:e.widthUnit,width:e.width,heightUnit:e.heightUnit,height:e.height,tabIndex:e.tabIndex,iconSize:e.iconSize,responsive:e.responsive,onClickType:e.onClickType,onClick:e.onClick?o:void 0,type:r,image:a,altText:s,displayAs:e.displayAs,renderAsBackground:"icon"!==e.datasource&&e.isBackgroundImage,backgroundImageContent:e.children})};

var ImageWidgetModule = /*#__PURE__*/Object.freeze({
  __proto__: null,
  Image: ve
});

var undefined$1 = undefined;

export { ImageWidgetModule, reactDomExports, y$1 as y };
