import { addEnumerations, t } from "mendix";

export const OCH_UpdateUserLanguage = {
  "name": "Atlas_Core.OCH_UpdateUserLanguage",
  "instructions": [
    {
      "type": "commitObjects",
      "label": "958ed5c0-33c3-4bd6-98de-01a2d24cb0e9",
      "operationId": "3OgPN9VE0VG86rBXAe6TYQ",
      "inputVar": "User"
    },
    {
      "type": "javaScriptActionCall",
      "label": "b2039b30-19f1-407c-9f04-91760637284c",
      "action": () => require("C:/Users/viver colégio e curs/Mendix/CadastroUsuario_2/javascriptsource/atlas_core/actions/ReloadWithState").ReloadWithState,
      "parameters": []
    },
    {
      "type": "return",
      "label": "004d3b5f-04d7-4613-a36e-78778f74d0a0",
      "result": {
        "type": "literal",
        "value": null
      },
      "resultKind": "primitive"
    }
  ]
};
