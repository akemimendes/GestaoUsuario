import { getAugmentedNamespace } from './index-BEauhA40.js';
import './index-Dx93Mk6V.js';

// BEGIN EXTRA CODE
// END EXTRA CODE

/**
 * @param {string} text
 * @returns {Promise.<void>}
 */
async function JS_CopyToClipboard(text) {
  // BEGIN USER CODE
  navigator.clipboard.writeText(text);
  // END USER CODE
}

var JS_CopyToClipboard$1 = /*#__PURE__*/Object.freeze({
	__proto__: null,
	JS_CopyToClipboard: JS_CopyToClipboard
});

var require$$0 = /*@__PURE__*/getAugmentedNamespace(JS_CopyToClipboard$1);

const ACT_ExceptionActivity_StackTrace_Copy = {
  "name": "UnitTesting.ACT_ExceptionActivity_StackTrace_Copy",
  "instructions": [
    {
      "type": "javaScriptActionCall",
      "label": "64c4d971-ddca-49f4-bc8b-e127677c119b",
      "action": () => require$$0.JS_CopyToClipboard,
      "parameters": [
        {
          "kind": "primitive",
          "value": {
            "type": "variable",
            "variable": "ExceptionActivity",
            "path": "StackTrace"
          }
        }
      ]
    },
    {
      "type": "return",
      "label": "d4fd6373-c3f4-483d-b19a-3959f716ad10",
      "result": {
        "type": "literal",
        "value": null
      },
      "resultKind": "primitive"
    }
  ]
};

export { ACT_ExceptionActivity_StackTrace_Copy };
