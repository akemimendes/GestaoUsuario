import { reactExports, asPluginWidgets, selectTranslation } from '../index-BEauhA40.js';
import { Div, PageFragment, ExpressionProperty } from '../ScrollContainer-Wzoo8G5k.js';
import { ActionButton, DataView, ActionProperty, TextProperty } from '../DataView-CAeQHL3s.js';
import { AssociationObjectProperty } from '../AssociationObjectProperty-CGurxuqM.js';
import '../CEeN1Zlr-DTUbUnuZ.js';
import { FormGroup, ValidationProperty, DerivedUniqueIdProperty, AttributeProperty } from '../FormGroup-CaxmqHRa.js';
import { ConditionalVisibilityWrapper } from '../ConditionalVisibilityWrapper-1hnegqBR.js';
import { Container } from '../Container-CG_dklxy.js';
import { TextBox } from '../TextBox-AGyfrF_a.js';
import { Title } from '../Title-1ehEy9Dq.js';
import { content as content$1 } from '../Atlas_Core.Atlas_Default-BpC4U6RD.js';
import '../InlineText-BBCWwzKl.js';
import '../Combobox-Cd-w7eZw.js';
import '../D6vofhTh-cuv4xNts.js';
import '../index-Dx93Mk6V.js';
import '../WebStaticImageProperty-BIe_HX1j.js';
import '../Image-CizMeHt3.js';

const React = { createElement: reactExports.createElement };
const { $Container, $Title, $Div, $DataView, $FormGroup, $TextBox, $ConditionalVisibilityWrapper, $ActionButton } = asPluginWidgets({ Container, Title, Div, DataView, FormGroup, TextBox, ConditionalVisibilityWrapper, ActionButton });
const region$Main = (historyId) => /* @__PURE__ */ React.createElement(PageFragment, { renderKey: historyId }, [
  /* @__PURE__ */ React.createElement(
    $Container,
    {
      key: "p.Usuario.CadastroUsuario_Page.container1",
      $widgetId: "p.Usuario.CadastroUsuario_Page.container1",
      class: "mx-name-container1 h-100 flex-row flex-items-auto",
      style: {
        "--flex-gap": "var(--none)"
      },
      renderMode: "div",
      content: [
        /* @__PURE__ */ React.createElement(
          $Container,
          {
            key: "p.Usuario.CadastroUsuario_Page.container2",
            $widgetId: "p.Usuario.CadastroUsuario_Page.container2",
            class: "mx-name-container2 spacing-inner-top-large spacing-inner-right-large spacing-inner-bottom-large spacing-inner-left-large flex-column align-y-center",
            renderMode: "main",
            content: [
              /* @__PURE__ */ React.createElement(
                $Title,
                {
                  key: "p.Usuario.CadastroUsuario_Page.pageTitle1",
                  $widgetId: "p.Usuario.CadastroUsuario_Page.pageTitle1",
                  class: "mx-name-pageTitle1",
                  caption: ExpressionProperty({
                    "expression": { "expr": { "type": "variable", "variable": "pageTitle" }, "args": {} }
                  })
                }
              ),
              /* @__PURE__ */ React.createElement(
                $Div,
                {
                  key: "p.Usuario.CadastroUsuario_Page.layoutGrid1",
                  $widgetId: "p.Usuario.CadastroUsuario_Page.layoutGrid1",
                  class: "mx-name-layoutGrid1 mx-layoutgrid mx-layoutgrid-fluid container-fluid",
                  content: [
                    /* @__PURE__ */ React.createElement(
                      $Div,
                      {
                        key: "p.Usuario.CadastroUsuario_Page.layoutGrid1$row0",
                        $widgetId: "p.Usuario.CadastroUsuario_Page.layoutGrid1$row0",
                        class: "row",
                        content: [
                          /* @__PURE__ */ React.createElement(
                            $Div,
                            {
                              key: "p.Usuario.CadastroUsuario_Page.layoutGrid1$row0$column0",
                              $widgetId: "p.Usuario.CadastroUsuario_Page.layoutGrid1$row0$column0",
                              class: "col-lg col-md col",
                              content: [
                                /* @__PURE__ */ React.createElement(
                                  $DataView,
                                  {
                                    key: "p.Usuario.CadastroUsuario_Page.dataView1",
                                    $widgetId: "p.Usuario.CadastroUsuario_Page.dataView1",
                                    class: "mx-name-dataView1 form-horizontal",
                                    object: AssociationObjectProperty({
                                      "dataSourceId": "p.18",
                                      "scope": "$Usuario",
                                      "editable": true
                                    }),
                                    emptyMessage: TextProperty({
                                      "value": ""
                                    }),
                                    body: [
                                      /* @__PURE__ */ React.createElement(
                                        $FormGroup,
                                        {
                                          key: "p.Usuario.CadastroUsuario_Page.txtEmail$formGroup",
                                          $widgetId: "p.Usuario.CadastroUsuario_Page.txtEmail$formGroup",
                                          class: "mx-name-txtEmail mx-textbox",
                                          control: [
                                            /* @__PURE__ */ React.createElement(
                                              $TextBox,
                                              {
                                                key: "p.Usuario.CadastroUsuario_Page.txtEmail",
                                                $widgetId: "p.Usuario.CadastroUsuario_Page.txtEmail",
                                                inputValue: AttributeProperty({
                                                  "scope": "$Usuario",
                                                  "path": "",
                                                  "entity": "Usuario.Usuario",
                                                  "attribute": "email",
                                                  "onChange": { "type": "doNothing", "argMap": {}, "config": {}, "disabledDuringExecution": false },
                                                  "isList": false,
                                                  "validation": null,
                                                  "formatting": {}
                                                }),
                                                isPassword: false,
                                                placeholder: ExpressionProperty({
                                                  "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                }),
                                                mask: "",
                                                readOnlyStyle: "control",
                                                maxLength: 110,
                                                autocomplete: "on",
                                                submitWhileEditing: false,
                                                submitDelay: 300,
                                                id: DerivedUniqueIdProperty({
                                                  "widgetId": "p.Usuario.CadastroUsuario_Page.txtEmail"
                                                })
                                              }
                                            )
                                          ],
                                          caption: ExpressionProperty({
                                            "expression": { "expr": { "type": "literal", "value": "Email: " }, "args": {} }
                                          }),
                                          labelFor: DerivedUniqueIdProperty({
                                            "widgetId": "p.Usuario.CadastroUsuario_Page.txtEmail"
                                          }),
                                          width: 3,
                                          orientation: "horizontal",
                                          hasError: ValidationProperty({
                                            "inputWidgetId": "p.Usuario.CadastroUsuario_Page.txtEmail"
                                          })
                                        }
                                      ),
                                      /* @__PURE__ */ React.createElement(
                                        $FormGroup,
                                        {
                                          key: "p.Usuario.CadastroUsuario_Page.txtSenha$formGroup",
                                          $widgetId: "p.Usuario.CadastroUsuario_Page.txtSenha$formGroup",
                                          class: "mx-name-txtSenha mx-textbox",
                                          control: [
                                            /* @__PURE__ */ React.createElement(
                                              $TextBox,
                                              {
                                                key: "p.Usuario.CadastroUsuario_Page.txtSenha",
                                                $widgetId: "p.Usuario.CadastroUsuario_Page.txtSenha",
                                                inputValue: AttributeProperty({
                                                  "scope": "$Usuario",
                                                  "path": "",
                                                  "entity": "Usuario.Usuario",
                                                  "attribute": "senha",
                                                  "onChange": { "type": "doNothing", "argMap": {}, "config": {}, "disabledDuringExecution": false },
                                                  "isList": false,
                                                  "validation": null,
                                                  "formatting": {}
                                                }),
                                                isPassword: true,
                                                placeholder: ExpressionProperty({
                                                  "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                }),
                                                mask: "",
                                                readOnlyStyle: "control",
                                                autocomplete: "on",
                                                submitWhileEditing: false,
                                                submitDelay: 300,
                                                id: DerivedUniqueIdProperty({
                                                  "widgetId": "p.Usuario.CadastroUsuario_Page.txtSenha"
                                                })
                                              }
                                            )
                                          ],
                                          caption: ExpressionProperty({
                                            "expression": { "expr": { "type": "literal", "value": "Senha: " }, "args": {} }
                                          }),
                                          labelFor: DerivedUniqueIdProperty({
                                            "widgetId": "p.Usuario.CadastroUsuario_Page.txtSenha"
                                          }),
                                          width: 3,
                                          orientation: "horizontal",
                                          hasError: ValidationProperty({
                                            "inputWidgetId": "p.Usuario.CadastroUsuario_Page.txtSenha"
                                          })
                                        }
                                      )
                                    ],
                                    hideFooter: false,
                                    footer: [
                                      /* @__PURE__ */ React.createElement(
                                        $ConditionalVisibilityWrapper,
                                        {
                                          key: "p.Usuario.CadastroUsuario_Page.btnSalvar$visibility",
                                          $widgetId: "p.Usuario.CadastroUsuario_Page.btnSalvar$visibility",
                                          visible: ExpressionProperty({
                                            "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [{ "type": "literal", "value": "Administrator" }] }, "args": {} }
                                          }),
                                          contents: [
                                            /* @__PURE__ */ React.createElement(
                                              $ActionButton,
                                              {
                                                key: "p.Usuario.CadastroUsuario_Page.btnSalvar",
                                                $widgetId: "p.Usuario.CadastroUsuario_Page.btnSalvar",
                                                buttonId: "p.Usuario.CadastroUsuario_Page.btnSalvar",
                                                class: "mx-name-btnSalvar btn-block",
                                                renderType: "button",
                                                buttonClass: "btn-success",
                                                caption: ExpressionProperty({
                                                  "expression": { "expr": { "type": "literal", "value": "Salvar" }, "args": {} }
                                                }),
                                                tooltip: TextProperty({
                                                  "value": ""
                                                }),
                                                action: ActionProperty({
                                                  "action": { "type": "callMicroflow", "argMap": { "usuario": { "widget": "$Usuario", "source": "object" } }, "config": { "operationId": "J+uBFmrvJl6X970mfOmUSA", "validate": "view", "allowedRoles": ["Administrator"] }, "disabledDuringExecution": true },
                                                  "abortOnServerValidation": true
                                                })
                                              }
                                            )
                                          ]
                                        }
                                      )
                                    ]
                                  }
                                ),
                                /* @__PURE__ */ React.createElement(
                                  $ConditionalVisibilityWrapper,
                                  {
                                    key: "p.Usuario.CadastroUsuario_Page.btnCancelar$visibility",
                                    $widgetId: "p.Usuario.CadastroUsuario_Page.btnCancelar$visibility",
                                    visible: ExpressionProperty({
                                      "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [{ "type": "literal", "value": "Administrator" }] }, "args": {} }
                                    }),
                                    contents: [
                                      /* @__PURE__ */ React.createElement(
                                        $ActionButton,
                                        {
                                          key: "p.Usuario.CadastroUsuario_Page.btnCancelar",
                                          $widgetId: "p.Usuario.CadastroUsuario_Page.btnCancelar",
                                          buttonId: "p.Usuario.CadastroUsuario_Page.btnCancelar",
                                          class: "mx-name-btnCancelar btn-block",
                                          renderType: "button",
                                          buttonClass: "btn-danger",
                                          caption: ExpressionProperty({
                                            "expression": { "expr": { "type": "literal", "value": "Cancelar" }, "args": {} }
                                          }),
                                          tooltip: TextProperty({
                                            "value": ""
                                          }),
                                          action: ActionProperty({
                                            "action": { "type": "openPage", "argMap": {}, "config": { "name": "Usuario/Home.page.xml", "location": "content", "allowedRoles": ["Administrator"] }, "disabledDuringExecution": true },
                                            "abortOnServerValidation": true
                                          })
                                        }
                                      )
                                    ]
                                  }
                                )
                              ]
                            }
                          )
                        ]
                      }
                    )
                  ]
                }
              )
            ],
            ariaHidden: false
          }
        )
      ],
      ariaHidden: false
    }
  )
]);
const title = selectTranslation([
  "Cadastro de Usu\xE1rio"
]);
const classes = "layout-atlas layout-atlas-responsive-default";
const autofocus = "off";
const style = {};
const parameters = {
  "$Usuario": {
    "kind": "object"
  }
};
const content = {
  ...content$1,
  "Atlas_Core.Atlas_Default.Main": region$Main
};

export { autofocus, classes, content, parameters, style, title };
