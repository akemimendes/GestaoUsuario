import { reactExports, asPluginWidgets, selectTranslation } from '../index-BEauhA40.js';
import { Div, PageFragment, ExpressionProperty } from '../ScrollContainer-Wzoo8G5k.js';
import { ActionButton, ActionProperty, TextProperty } from '../DataView-CAeQHL3s.js';
import { WebIconProperty } from '../index-Dx93Mk6V.js';
import { ConditionalVisibilityWrapper } from '../ConditionalVisibilityWrapper-1hnegqBR.js';
import { Container } from '../Container-CG_dklxy.js';
import { Title } from '../Title-1ehEy9Dq.js';
import { content as content$1 } from '../Atlas_Core.Atlas_Default-BpC4U6RD.js';
import '../InlineText-BBCWwzKl.js';
import '../Combobox-Cd-w7eZw.js';
import '../FormGroup-CaxmqHRa.js';
import '../D6vofhTh-cuv4xNts.js';
import '../WebStaticImageProperty-BIe_HX1j.js';
import '../Image-CizMeHt3.js';

const React = { createElement: reactExports.createElement };
const { $Div, $Container, $Title, $ConditionalVisibilityWrapper, $ActionButton } = asPluginWidgets({ Div, Container, Title, ConditionalVisibilityWrapper, ActionButton });
const region$Main = (historyId) => /* @__PURE__ */ React.createElement(PageFragment, { renderKey: historyId }, [
  /* @__PURE__ */ React.createElement(
    $Div,
    {
      key: "p.Usuario.Home.layoutGrid1",
      $widgetId: "p.Usuario.Home.layoutGrid1",
      class: "mx-name-layoutGrid1 mx-layoutgrid mx-layoutgrid-fluid container-fluid",
      content: [
        /* @__PURE__ */ React.createElement(
          $Div,
          {
            key: "p.Usuario.Home.layoutGrid1$row0",
            $widgetId: "p.Usuario.Home.layoutGrid1$row0",
            class: "row",
            content: [
              /* @__PURE__ */ React.createElement(
                $Div,
                {
                  key: "p.Usuario.Home.layoutGrid1$row0$column0",
                  $widgetId: "p.Usuario.Home.layoutGrid1$row0$column0",
                  class: "col-lg-12 col-md-12 col-12",
                  content: [
                    /* @__PURE__ */ React.createElement(
                      $Container,
                      {
                        key: "p.Usuario.Home.container1",
                        $widgetId: "p.Usuario.Home.container1",
                        class: "mx-name-container1",
                        renderMode: "div",
                        content: [
                          /* @__PURE__ */ React.createElement(
                            $Title,
                            {
                              key: "p.Usuario.Home.pageTitle1",
                              $widgetId: "p.Usuario.Home.pageTitle1",
                              class: "mx-name-pageTitle1",
                              caption: ExpressionProperty({
                                "expression": { "expr": { "type": "variable", "variable": "pageTitle" }, "args": {} }
                              })
                            }
                          ),
                          /* @__PURE__ */ React.createElement(
                            $ConditionalVisibilityWrapper,
                            {
                              key: "p.Usuario.Home.actionButton2$visibility",
                              $widgetId: "p.Usuario.Home.actionButton2$visibility",
                              visible: ExpressionProperty({
                                "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [{ "type": "literal", "value": "Administrator" }] }, "args": {} }
                              }),
                              contents: [
                                /* @__PURE__ */ React.createElement(
                                  $ActionButton,
                                  {
                                    key: "p.Usuario.Home.actionButton2",
                                    $widgetId: "p.Usuario.Home.actionButton2",
                                    buttonId: "p.Usuario.Home.actionButton2",
                                    class: "mx-name-actionButton2",
                                    renderType: "button",
                                    buttonClass: "btn-default",
                                    caption: ExpressionProperty({
                                      "expression": { "expr": { "type": "literal", "value": "Lista de Usu\xE1rio" }, "args": {} }
                                    }),
                                    tooltip: TextProperty({
                                      "value": ""
                                    }),
                                    icon: WebIconProperty({
                                      "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-list-bullets" }
                                    }),
                                    action: ActionProperty({
                                      "action": { "type": "openPage", "argMap": {}, "config": { "name": "Usuario/TodosUsuario_Page.page.xml", "location": "content", "allowedRoles": ["Administrator"] }, "disabledDuringExecution": true },
                                      "abortOnServerValidation": true
                                    })
                                  }
                                )
                              ]
                            }
                          ),
                          /* @__PURE__ */ React.createElement(
                            $ConditionalVisibilityWrapper,
                            {
                              key: "p.Usuario.Home.actionButton1$visibility",
                              $widgetId: "p.Usuario.Home.actionButton1$visibility",
                              visible: ExpressionProperty({
                                "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [{ "type": "literal", "value": "Administrator" }] }, "args": {} }
                              }),
                              contents: [
                                /* @__PURE__ */ React.createElement(
                                  $ActionButton,
                                  {
                                    key: "p.Usuario.Home.actionButton1",
                                    $widgetId: "p.Usuario.Home.actionButton1",
                                    buttonId: "p.Usuario.Home.actionButton1",
                                    class: "mx-name-actionButton1",
                                    renderType: "button",
                                    buttonClass: "btn-default",
                                    caption: ExpressionProperty({
                                      "expression": { "expr": { "type": "literal", "value": "Cadastro de Usu\xE1rio" }, "args": {} }
                                    }),
                                    tooltip: TextProperty({
                                      "value": ""
                                    }),
                                    icon: WebIconProperty({
                                      "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-add-circle" }
                                    }),
                                    action: ActionProperty({
                                      "action": { "type": "callMicroflow", "argMap": {}, "config": { "operationId": "xk+Eb1fz3VyHlp5b5bPe/w", "validate": "view", "allowedRoles": ["Administrator"] }, "disabledDuringExecution": true },
                                      "abortOnServerValidation": true
                                    })
                                  }
                                )
                              ]
                            }
                          )
                        ],
                        ariaHidden: false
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
]);
const title = selectTranslation([
  "Seja Bem vindo!"
]);
const classes = "layout-atlas layout-atlas-responsive-default";
const autofocus = "off";
const style = {};
const parameters = {};
const content = {
  ...content$1,
  "Atlas_Core.Atlas_Default.Main": region$Main
};

export { autofocus, classes, content, parameters, style, title };
