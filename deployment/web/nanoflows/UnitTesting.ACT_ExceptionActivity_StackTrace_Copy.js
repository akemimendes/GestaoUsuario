import { addEnumerations, t } from "mendix";

export const ACT_ExceptionActivity_StackTrace_Copy = {
  "name": "UnitTesting.ACT_ExceptionActivity_StackTrace_Copy",
  "instructions": [
    {
      "type": "javaScriptActionCall",
      "label": "64c4d971-ddca-49f4-bc8b-e127677c119b",
      "action": () => require("C:/Users/viver colégio e curs/Mendix/CadastroUsuario_2/javascriptsource/unittesting/actions/JS_CopyToClipboard").JS_CopyToClipboard,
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
