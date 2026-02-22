import { reactExports, asPluginWidgets, selectTranslation } from '../index-BEauhA40.js';
import { Div, PageFragment, ExpressionProperty } from '../ScrollContainer-Wzoo8G5k.js';
import { ActionButton, DataView, ActionProperty, TextProperty } from '../DataView-CAeQHL3s.js';
import { AssociationObjectProperty } from '../AssociationObjectProperty-CGurxuqM.js';
import { WebIconProperty } from '../index-Dx93Mk6V.js';
import { ConditionalVisibilityWrapper } from '../ConditionalVisibilityWrapper-1hnegqBR.js';
import { Container } from '../Container-CG_dklxy.js';
import { Text } from '../Text-iVcrOtdY.js';
import { content as content$1 } from '../Atlas_Core.PopupLayout-COWG3h_0.js';
import { ACT_ExceptionActivity_StackTrace_Copy } from '../UnitTesting.ACT_ExceptionActivity_StackTrace_Copy-CslEexfL.js';
import '../InlineText-BBCWwzKl.js';

const React = { createElement: reactExports.createElement };
const { $Div, $DataView, $Container, $Text, $ConditionalVisibilityWrapper, $ActionButton } = asPluginWidgets({ Div, DataView, Container, Text, ConditionalVisibilityWrapper, ActionButton });
const region$Main = (historyId) => /* @__PURE__ */ React.createElement(PageFragment, { renderKey: historyId }, [
  /* @__PURE__ */ React.createElement(
    $Div,
    {
      key: "p.UnitTesting.ExceptionActivity_StackTrace_View.layoutGrid1",
      $widgetId: "p.UnitTesting.ExceptionActivity_StackTrace_View.layoutGrid1",
      class: "mx-name-layoutGrid1 mx-layoutgrid mx-layoutgrid-fluid container-fluid mx-unit-test-stacktrace-layoutgrid",
      content: [
        /* @__PURE__ */ React.createElement(
          $Div,
          {
            key: "p.UnitTesting.ExceptionActivity_StackTrace_View.layoutGrid1$row0",
            $widgetId: "p.UnitTesting.ExceptionActivity_StackTrace_View.layoutGrid1$row0",
            class: "row",
            content: [
              /* @__PURE__ */ React.createElement(
                $Div,
                {
                  key: "p.UnitTesting.ExceptionActivity_StackTrace_View.layoutGrid1$row0$column0",
                  $widgetId: "p.UnitTesting.ExceptionActivity_StackTrace_View.layoutGrid1$row0$column0",
                  class: "col-lg-12 col-md-12 col-12",
                  content: [
                    /* @__PURE__ */ React.createElement(
                      $DataView,
                      {
                        key: "p.UnitTesting.ExceptionActivity_StackTrace_View.dataView1",
                        $widgetId: "p.UnitTesting.ExceptionActivity_StackTrace_View.dataView1",
                        class: "mx-name-dataView1 form-vertical",
                        object: AssociationObjectProperty({
                          "dataSourceId": "p.10",
                          "scope": "$ExceptionActivity",
                          "editable": true
                        }),
                        emptyMessage: TextProperty({
                          "value": ""
                        }),
                        body: [
                          /* @__PURE__ */ React.createElement(
                            $Container,
                            {
                              key: "p.UnitTesting.ExceptionActivity_StackTrace_View.container1",
                              $widgetId: "p.UnitTesting.ExceptionActivity_StackTrace_View.container1",
                              class: "mx-name-container1",
                              renderMode: "div",
                              content: [
                                /* @__PURE__ */ React.createElement(
                                  $Container,
                                  {
                                    key: "p.UnitTesting.ExceptionActivity_StackTrace_View.container2",
                                    $widgetId: "p.UnitTesting.ExceptionActivity_StackTrace_View.container2",
                                    class: "mx-name-container2 mx-unit-test-stacktrace mx-unit-test-stacktrace-full",
                                    renderMode: "div",
                                    content: [
                                      /* @__PURE__ */ React.createElement(
                                        $Text,
                                        {
                                          key: "p.UnitTesting.ExceptionActivity_StackTrace_View.text1",
                                          $widgetId: "p.UnitTesting.ExceptionActivity_StackTrace_View.text1",
                                          class: "mx-name-text1",
                                          caption: ExpressionProperty({
                                            "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "StackTrace" }, "args": { "currentObject": { "widget": "p.UnitTesting.ExceptionActivity_StackTrace_View.dataView1", "source": "object" } } }
                                          }),
                                          renderMode: "span"
                                        }
                                      )
                                    ],
                                    ariaHidden: false
                                  }
                                ),
                                /* @__PURE__ */ React.createElement(
                                  $ConditionalVisibilityWrapper,
                                  {
                                    key: "p.UnitTesting.ExceptionActivity_StackTrace_View.actionButton2$visibility",
                                    $widgetId: "p.UnitTesting.ExceptionActivity_StackTrace_View.actionButton2$visibility",
                                    visible: ExpressionProperty({
                                      "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [{ "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" }] }, "args": {} }
                                    }),
                                    contents: [
                                      /* @__PURE__ */ React.createElement(
                                        $ActionButton,
                                        {
                                          key: "p.UnitTesting.ExceptionActivity_StackTrace_View.actionButton2",
                                          $widgetId: "p.UnitTesting.ExceptionActivity_StackTrace_View.actionButton2",
                                          buttonId: "p.UnitTesting.ExceptionActivity_StackTrace_View.actionButton2",
                                          class: "mx-name-actionButton2 mx-unit-test-stacktrace-copy-btn-popup btn-lg",
                                          renderType: "link",
                                          role: "button",
                                          buttonClass: "btn-default",
                                          caption: ExpressionProperty({
                                            "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                          }),
                                          tooltip: TextProperty({
                                            "value": ""
                                          }),
                                          icon: WebIconProperty({
                                            "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-copy" }
                                          }),
                                          action: ActionProperty({
                                            "action": { "type": "callNanoflow", "argMap": { "ExceptionActivity": { "widget": "$ExceptionActivity", "source": "object" } }, "config": { "nanoflow": () => ACT_ExceptionActivity_StackTrace_Copy, "allowedRoles": ["Administrator", "User"] }, "disabledDuringExecution": true },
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
                        ],
                        hideFooter: true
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
  "Stack Trace"
]);
const classes = "";
const autofocus = "desktopOnly";
const cancelChangesOperationId = "ve8bykQcQ1y1UMY2jIsWKg";
const style = {};
const parameters = {
  "$ExceptionActivity": {
    "kind": "object"
  }
};
const content = {
  ...content$1,
  "Atlas_Core.PopupLayout.Main": region$Main
};

export { autofocus, cancelChangesOperationId, classes, content, parameters, style, title };
