import { reactExports, asPluginWidgets, selectTranslation } from '../index-BEauhA40.js';
import { Div, PageFragment, ExpressionProperty } from '../ScrollContainer-Wzoo8G5k.js';
import { ActionButton, DataView, ActionProperty, TextProperty } from '../DataView-CAeQHL3s.js';
import { AssociationObjectProperty } from '../AssociationObjectProperty-CGurxuqM.js';
import { ComboboxWidgetModule, ListAttributeProperty, DatabaseObjectListProperty, AssociationProperty } from '../Combobox-Cd-w7eZw.js';
import '../CEeN1Zlr-DTUbUnuZ.js';
import { FormGroup, ValidationProperty, DerivedUniqueIdProperty, AttributeProperty } from '../FormGroup-CaxmqHRa.js';
import { ConditionalVisibilityWrapper } from '../ConditionalVisibilityWrapper-1hnegqBR.js';
import { TextBox } from '../TextBox-AGyfrF_a.js';
import { content as content$1 } from '../Atlas_Core.PopupLayout-COWG3h_0.js';

const React = { createElement: reactExports.createElement };
const Combobox = Object.getOwnPropertyDescriptor(ComboboxWidgetModule, "Combobox")?.value || Object.getOwnPropertyDescriptor(ComboboxWidgetModule, "default")?.value;
const { $Div, $DataView, $FormGroup, $TextBox, $Combobox, $ConditionalVisibilityWrapper, $ActionButton } = asPluginWidgets({ Div, DataView, FormGroup, TextBox, Combobox, ConditionalVisibilityWrapper, ActionButton });
const region$Main = (historyId) => /* @__PURE__ */ React.createElement(PageFragment, { renderKey: historyId }, [
  /* @__PURE__ */ React.createElement(
    $Div,
    {
      key: "p.Administration.MyAccount.layoutGrid1",
      $widgetId: "p.Administration.MyAccount.layoutGrid1",
      class: "mx-name-layoutGrid1 mx-layoutgrid mx-layoutgrid-fluid container-fluid",
      content: [
        /* @__PURE__ */ React.createElement(
          $Div,
          {
            key: "p.Administration.MyAccount.layoutGrid1$row0",
            $widgetId: "p.Administration.MyAccount.layoutGrid1$row0",
            class: "row",
            content: [
              /* @__PURE__ */ React.createElement(
                $Div,
                {
                  key: "p.Administration.MyAccount.layoutGrid1$row0$column0",
                  $widgetId: "p.Administration.MyAccount.layoutGrid1$row0$column0",
                  class: "col-lg col-md col",
                  content: [
                    /* @__PURE__ */ React.createElement(
                      $DataView,
                      {
                        key: "p.Administration.MyAccount.dataView1",
                        $widgetId: "p.Administration.MyAccount.dataView1",
                        class: "mx-name-dataView1 form-horizontal",
                        object: AssociationObjectProperty({
                          "dataSourceId": "p.15",
                          "scope": "$Account",
                          "editable": true
                        }),
                        emptyMessage: TextProperty({
                          "value": ""
                        }),
                        body: [
                          /* @__PURE__ */ React.createElement(
                            $FormGroup,
                            {
                              key: "p.Administration.MyAccount.textBox2$formGroup",
                              $widgetId: "p.Administration.MyAccount.textBox2$formGroup",
                              class: "mx-name-textBox2 mx-textbox",
                              control: [
                                /* @__PURE__ */ React.createElement(
                                  $TextBox,
                                  {
                                    key: "p.Administration.MyAccount.textBox2",
                                    $widgetId: "p.Administration.MyAccount.textBox2",
                                    inputValue: AttributeProperty({
                                      "scope": "p.Administration.MyAccount.dataView1",
                                      "path": "",
                                      "entity": "Administration.Account",
                                      "attribute": "FullName",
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
                                    readOnlyStyle: "text",
                                    maxLength: 200,
                                    autocomplete: "on",
                                    submitWhileEditing: false,
                                    submitDelay: 300,
                                    id: DerivedUniqueIdProperty({
                                      "widgetId": "p.Administration.MyAccount.textBox2"
                                    })
                                  }
                                )
                              ],
                              caption: ExpressionProperty({
                                "expression": { "expr": { "type": "literal", "value": "Full name" }, "args": {} }
                              }),
                              labelFor: DerivedUniqueIdProperty({
                                "widgetId": "p.Administration.MyAccount.textBox2"
                              }),
                              width: 3,
                              orientation: "horizontal",
                              hasError: ValidationProperty({
                                "inputWidgetId": "p.Administration.MyAccount.textBox2"
                              })
                            }
                          ),
                          /* @__PURE__ */ React.createElement(
                            $FormGroup,
                            {
                              key: "p.Administration.MyAccount.textBox5$formGroup",
                              $widgetId: "p.Administration.MyAccount.textBox5$formGroup",
                              class: "mx-name-textBox5 mx-textbox",
                              control: [
                                /* @__PURE__ */ React.createElement(
                                  $TextBox,
                                  {
                                    key: "p.Administration.MyAccount.textBox5",
                                    $widgetId: "p.Administration.MyAccount.textBox5",
                                    inputValue: AttributeProperty({
                                      "scope": "p.Administration.MyAccount.dataView1",
                                      "path": "",
                                      "entity": "Administration.Account",
                                      "attribute": "Name",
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
                                    readOnlyStyle: "text",
                                    maxLength: 100,
                                    autocomplete: "on",
                                    submitWhileEditing: false,
                                    submitDelay: 300,
                                    id: DerivedUniqueIdProperty({
                                      "widgetId": "p.Administration.MyAccount.textBox5"
                                    })
                                  }
                                )
                              ],
                              caption: ExpressionProperty({
                                "expression": { "expr": { "type": "literal", "value": "User name" }, "args": {} }
                              }),
                              labelFor: DerivedUniqueIdProperty({
                                "widgetId": "p.Administration.MyAccount.textBox5"
                              }),
                              width: 3,
                              orientation: "horizontal",
                              hasError: ValidationProperty({
                                "inputWidgetId": "p.Administration.MyAccount.textBox5"
                              })
                            }
                          ),
                          /* @__PURE__ */ React.createElement(
                            $FormGroup,
                            {
                              key: "p.Administration.MyAccount.comboBox3$formGroup",
                              $widgetId: "p.Administration.MyAccount.comboBox3$formGroup",
                              class: "mx-name-comboBox3",
                              control: [
                                /* @__PURE__ */ React.createElement(
                                  $Combobox,
                                  {
                                    key: "p.Administration.MyAccount.comboBox3",
                                    $widgetId: "p.Administration.MyAccount.comboBox3",
                                    optionsSourceType: "association",
                                    attributeAssociation: AssociationProperty({
                                      "type": "Reference",
                                      "entity": "Administration.Account",
                                      "path": "",
                                      "attribute": "System.User_Language",
                                      "endpointEntity": "System.Language",
                                      "selectableObjectsId": "p.0",
                                      "scope": "p.Administration.MyAccount.dataView1",
                                      "onChange": { "type": "doNothing", "argMap": {}, "config": {}, "disabledDuringExecution": false }
                                    }),
                                    optionsSourceAssociationDataSource: DatabaseObjectListProperty({
                                      "dataSourceId": "p.0",
                                      "entity": "System.Language",
                                      "scope": "p.Administration.MyAccount.dataView1",
                                      "operationId": "/XPy/FXWs16rBdM3CVyuvw",
                                      "sort": []
                                    }),
                                    optionsSourceAssociationCaptionType: "attribute",
                                    optionsSourceAssociationCaptionAttribute: ListAttributeProperty({
                                      "path": "",
                                      "entity": "System.Language",
                                      "attribute": "Description",
                                      "attributeType": "String",
                                      "sortable": true,
                                      "filterable": true,
                                      "dataSourceId": "p.0",
                                      "isList": false
                                    }),
                                    emptyOptionText: ExpressionProperty({
                                      "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                    }),
                                    filterType: "contains",
                                    noOptionsText: ExpressionProperty({
                                      "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                    }),
                                    clearable: true,
                                    optionsSourceAssociationCustomContentType: "no",
                                    showFooter: false,
                                    selectionMethod: "checkbox",
                                    selectedItemsStyle: "text",
                                    selectAllButton: false,
                                    selectAllButtonCaption: ExpressionProperty({
                                      "expression": { "expr": { "type": "literal", "value": "Select all" }, "args": {} }
                                    }),
                                    ariaRequired: ExpressionProperty({
                                      "expression": { "expr": { "type": "literal", "value": false }, "args": {} }
                                    }),
                                    clearButtonAriaLabel: ExpressionProperty({
                                      "expression": { "expr": { "type": "literal", "value": "Clear selection" }, "args": {} }
                                    }),
                                    removeValueAriaLabel: ExpressionProperty({
                                      "expression": { "expr": { "type": "literal", "value": "Remove value" }, "args": {} }
                                    }),
                                    a11ySelectedValue: ExpressionProperty({
                                      "expression": { "expr": { "type": "literal", "value": "Selected value:" }, "args": {} }
                                    }),
                                    a11yOptionsAvailable: ExpressionProperty({
                                      "expression": { "expr": { "type": "literal", "value": "Number of options available:" }, "args": {} }
                                    }),
                                    a11yInstructions: ExpressionProperty({
                                      "expression": { "expr": { "type": "literal", "value": "Use up and down arrow keys to navigate. Press Enter or Space Bar keys to select." }, "args": {} }
                                    }),
                                    source: "context",
                                    optionsSourceDatabaseCaptionType: "attribute",
                                    optionsSourceStaticDataSource: [],
                                    optionsSourceDatabaseCustomContentType: "no",
                                    staticDataSourceCustomContentType: "no",
                                    readOnlyStyle: "text",
                                    lazyLoading: true,
                                    loadingType: "spinner",
                                    selectedItemsSorting: "none",
                                    customEditability: "default",
                                    customEditabilityExpression: ExpressionProperty({
                                      "expression": { "expr": { "type": "literal", "value": false }, "args": {} }
                                    }),
                                    filterInputDebounceInterval: 200,
                                    ariaLabel: ExpressionProperty({
                                      "expression": { "expr": { "type": "literal", "value": "Combo box" }, "args": {} }
                                    }),
                                    id: DerivedUniqueIdProperty({
                                      "widgetId": "p.Administration.MyAccount.comboBox3"
                                    })
                                  }
                                )
                              ],
                              caption: ExpressionProperty({
                                "expression": { "expr": { "type": "literal", "value": "Language" }, "args": {} }
                              }),
                              labelFor: DerivedUniqueIdProperty({
                                "widgetId": "p.Administration.MyAccount.comboBox3"
                              }),
                              width: 3,
                              orientation: "horizontal",
                              hasError: ValidationProperty({
                                "inputWidgetId": "p.Administration.MyAccount.comboBox3"
                              })
                            }
                          ),
                          /* @__PURE__ */ React.createElement(
                            $ConditionalVisibilityWrapper,
                            {
                              key: "p.Administration.MyAccount.microflowTrigger1$visibility",
                              $widgetId: "p.Administration.MyAccount.microflowTrigger1$visibility",
                              visible: ExpressionProperty({
                                "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [{ "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" }] }, "args": {} }
                              }),
                              contents: [
                                /* @__PURE__ */ React.createElement(
                                  $ActionButton,
                                  {
                                    key: "p.Administration.MyAccount.microflowTrigger1",
                                    $widgetId: "p.Administration.MyAccount.microflowTrigger1",
                                    buttonId: "p.Administration.MyAccount.microflowTrigger1",
                                    class: "mx-name-microflowTrigger1 spacing-outer-bottom-medium",
                                    renderType: "button",
                                    buttonClass: "btn-default",
                                    caption: ExpressionProperty({
                                      "expression": { "expr": { "type": "literal", "value": "Change password" }, "args": {} }
                                    }),
                                    tooltip: TextProperty({
                                      "value": ""
                                    }),
                                    action: ActionProperty({
                                      "action": { "type": "callMicroflow", "argMap": { "Account": { "widget": "$Account", "source": "object" } }, "config": { "operationId": "4Km6mHjG3VaroZUeJ3FgMA", "allowedRoles": ["Administrator", "User"] }, "disabledDuringExecution": false },
                                      "abortOnServerValidation": true
                                    })
                                  }
                                )
                              ]
                            }
                          )
                        ],
                        hideFooter: false,
                        footer: [
                          /* @__PURE__ */ React.createElement(
                            $ActionButton,
                            {
                              key: "p.Administration.MyAccount.saveButton1",
                              $widgetId: "p.Administration.MyAccount.saveButton1",
                              buttonId: "p.Administration.MyAccount.saveButton1",
                              class: "mx-name-saveButton1",
                              renderType: "button",
                              buttonClass: "btn-success",
                              caption: ExpressionProperty({
                                "expression": { "expr": { "type": "literal", "value": "Save" }, "args": {} }
                              }),
                              tooltip: TextProperty({
                                "value": ""
                              }),
                              action: ActionProperty({
                                "action": { "type": "saveChanges", "argMap": { "$object": { "widget": "p.Administration.MyAccount.dataView1", "source": "object" } }, "config": { "operationId": "HH95liDvQlWjYBJRJlwXSA", "closePage": true }, "disabledDuringExecution": true },
                                "abortOnServerValidation": true
                              })
                            }
                          ),
                          /* @__PURE__ */ React.createElement(
                            $ActionButton,
                            {
                              key: "p.Administration.MyAccount.cancelButton1",
                              $widgetId: "p.Administration.MyAccount.cancelButton1",
                              buttonId: "p.Administration.MyAccount.cancelButton1",
                              class: "mx-name-cancelButton1",
                              renderType: "button",
                              buttonClass: "btn-default",
                              caption: ExpressionProperty({
                                "expression": { "expr": { "type": "literal", "value": "Cancel" }, "args": {} }
                              }),
                              tooltip: TextProperty({
                                "value": ""
                              }),
                              action: ActionProperty({
                                "action": { "type": "cancelChanges", "argMap": {}, "config": { "operationId": "YCMUA4yfwlamxdRLippxSQ", "closePage": true }, "disabledDuringExecution": true },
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
]);
const title = selectTranslation([
  "My Account"
]);
const classes = "";
const autofocus = "desktopOnly";
const cancelChangesOperationId = "kCHY3XhMz1WUQicFRRN79A";
const closeButton = "p.Administration.MyAccount.cancelButton1";
const style = {};
const parameters = {
  "$Account": {
    "kind": "object"
  }
};
const content = {
  ...content$1,
  "Atlas_Core.PopupLayout.Main": region$Main
};

export { autofocus, cancelChangesOperationId, classes, closeButton, content, parameters, style, title };
