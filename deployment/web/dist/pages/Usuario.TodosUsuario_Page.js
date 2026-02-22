import { reactExports, asPluginWidgets, selectTranslation } from '../index-BEauhA40.js';
import { Div, PageFragment, ExpressionProperty } from '../ScrollContainer-Wzoo8G5k.js';
import { ActionButton, ActionProperty, TextProperty } from '../DataView-CAeQHL3s.js';
import { ListAttributeProperty, DatabaseObjectListProperty } from '../Combobox-Cd-w7eZw.js';
import { TemplatedWidgetProperty } from '../TemplatedWidgetProperty-QlYUs5Qu.js';
import { WebIconProperty } from '../index-Dx93Mk6V.js';
import { ConditionalVisibilityWrapper } from '../ConditionalVisibilityWrapper-1hnegqBR.js';
import { Container } from '../Container-CG_dklxy.js';
import { DatagridWidgetModule } from '../Datagrid-BnCIU-nr.js';
import { DatagridTextFilterWidgetModule } from '../DatagridTextFilter-CcZXdbyv.js';
import { Text } from '../Text-iVcrOtdY.js';
import { content as content$1 } from '../Atlas_Core.Atlas_Default-BpC4U6RD.js';
import '../FormGroup-CaxmqHRa.js';
import '../Image-CizMeHt3.js';
import '../InlineText-BBCWwzKl.js';
import '../D6vofhTh-cuv4xNts.js';
import '../WebStaticImageProperty-BIe_HX1j.js';

const React = { createElement: reactExports.createElement };
const Datagrid = Object.getOwnPropertyDescriptor(DatagridWidgetModule, "Datagrid")?.value || Object.getOwnPropertyDescriptor(DatagridWidgetModule, "default")?.value;
const DatagridTextFilter = Object.getOwnPropertyDescriptor(DatagridTextFilterWidgetModule, "DatagridTextFilter")?.value || Object.getOwnPropertyDescriptor(DatagridTextFilterWidgetModule, "default")?.value;
const { $Div, $Container, $Text, $Datagrid, $DatagridTextFilter, $ConditionalVisibilityWrapper, $ActionButton } = asPluginWidgets({ Div, Container, Text, Datagrid, DatagridTextFilter, ConditionalVisibilityWrapper, ActionButton });
const region$Main = (historyId) => /* @__PURE__ */ React.createElement(PageFragment, { renderKey: historyId }, [
  /* @__PURE__ */ React.createElement(
    $Div,
    {
      key: "p.Usuario.TodosUsuario_Page.layoutGrid2",
      $widgetId: "p.Usuario.TodosUsuario_Page.layoutGrid2",
      class: "mx-name-layoutGrid2 mx-layoutgrid mx-layoutgrid-fixed container",
      content: [
        /* @__PURE__ */ React.createElement(
          $Div,
          {
            key: "p.Usuario.TodosUsuario_Page.layoutGrid2$row0",
            $widgetId: "p.Usuario.TodosUsuario_Page.layoutGrid2$row0",
            class: "row",
            content: [
              /* @__PURE__ */ React.createElement(
                $Div,
                {
                  key: "p.Usuario.TodosUsuario_Page.layoutGrid2$row0$column0",
                  $widgetId: "p.Usuario.TodosUsuario_Page.layoutGrid2$row0$column0",
                  class: "col-lg col-md col",
                  content: [
                    /* @__PURE__ */ React.createElement(
                      $Container,
                      {
                        key: "p.Usuario.TodosUsuario_Page.container1",
                        $widgetId: "p.Usuario.TodosUsuario_Page.container1",
                        class: "mx-name-container1 spacing-outer-bottom-large flex-row align-y-center align-x-between",
                        renderMode: "div",
                        content: [
                          /* @__PURE__ */ React.createElement(
                            $Container,
                            {
                              key: "p.Usuario.TodosUsuario_Page.container3",
                              $widgetId: "p.Usuario.TodosUsuario_Page.container3",
                              class: "mx-name-container3",
                              renderMode: "div",
                              content: [
                                /* @__PURE__ */ React.createElement(
                                  $Text,
                                  {
                                    key: "p.Usuario.TodosUsuario_Page.text40",
                                    $widgetId: "p.Usuario.TodosUsuario_Page.text40",
                                    class: "mx-name-text40 spacing-outer-bottom",
                                    caption: ExpressionProperty({
                                      "expression": { "expr": { "type": "literal", "value": "Lista de Usu\xE1rio" }, "args": {} }
                                    }),
                                    renderMode: "h1"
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
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ React.createElement(
          $Div,
          {
            key: "p.Usuario.TodosUsuario_Page.layoutGrid2$row1",
            $widgetId: "p.Usuario.TodosUsuario_Page.layoutGrid2$row1",
            class: "row",
            content: [
              /* @__PURE__ */ React.createElement(
                $Div,
                {
                  key: "p.Usuario.TodosUsuario_Page.layoutGrid2$row1$column0",
                  $widgetId: "p.Usuario.TodosUsuario_Page.layoutGrid2$row1$column0",
                  class: "col-lg col-md col",
                  content: [
                    /* @__PURE__ */ React.createElement(
                      $Datagrid,
                      {
                        key: "p.Usuario.TodosUsuario_Page.dataGrid2_1",
                        $widgetId: "p.Usuario.TodosUsuario_Page.dataGrid2_1",
                        advanced: false,
                        datasource: DatabaseObjectListProperty({
                          "dataSourceId": "p.0",
                          "entity": "Usuario.Usuario",
                          "scope": "$Usuario",
                          "operationId": "l3CEULubz1ecgeZs2l+8zQ",
                          "sort": []
                        }),
                        refreshInterval: 0,
                        itemSelectionMethod: "checkbox",
                        itemSelectionMode: "clear",
                        showSelectAllToggle: true,
                        keepSelection: false,
                        loadingType: "spinner",
                        refreshIndicator: false,
                        columns: [
                          {
                            "showContentAs": "attribute",
                            "attribute": ListAttributeProperty({
                              "path": "",
                              "entity": "Usuario.Usuario",
                              "attribute": "email",
                              "attributeType": "String",
                              "sortable": true,
                              "filterable": true,
                              "dataSourceId": "p.0",
                              "isList": false
                            }),
                            "dynamicText": void 0,
                            "exportValue": void 0,
                            "header": ExpressionProperty({
                              "expression": { "expr": { "type": "literal", "value": "email" }, "args": {} }
                            }),
                            "tooltip": void 0,
                            "filter": [
                              /* @__PURE__ */ React.createElement(
                                $DatagridTextFilter,
                                {
                                  key: "p.Usuario.TodosUsuario_Page.textFilter1",
                                  $widgetId: "p.Usuario.TodosUsuario_Page.textFilter1",
                                  attrChoice: "auto",
                                  attributes: [],
                                  defaultFilter: "contains",
                                  placeholder: ExpressionProperty({
                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                  }),
                                  adjustable: true,
                                  delay: 500,
                                  screenReaderButtonCaption: ExpressionProperty({
                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                  }),
                                  screenReaderInputCaption: ExpressionProperty({
                                    "expression": { "expr": { "type": "literal", "value": "Search" }, "args": {} }
                                  }),
                                  class: "mx-name-textFilter1"
                                }
                              )
                            ],
                            "visible": ExpressionProperty({
                              "expression": { "expr": { "type": "literal", "value": true }, "args": {} }
                            }),
                            "sortable": true,
                            "resizable": true,
                            "draggable": true,
                            "hidable": "yes",
                            "allowEventPropagation": true,
                            "width": "autoFill",
                            "minWidth": "auto",
                            "minWidthLimit": 100,
                            "size": 1,
                            "alignment": "left",
                            "wrapText": false
                          },
                          {
                            "showContentAs": "attribute",
                            "attribute": ListAttributeProperty({
                              "path": "",
                              "entity": "Usuario.Usuario",
                              "attribute": "senha",
                              "attributeType": "String",
                              "sortable": true,
                              "filterable": true,
                              "dataSourceId": "p.0",
                              "isList": false
                            }),
                            "dynamicText": void 0,
                            "exportValue": void 0,
                            "header": ExpressionProperty({
                              "expression": { "expr": { "type": "literal", "value": "senha" }, "args": {} }
                            }),
                            "tooltip": void 0,
                            "filter": [
                              /* @__PURE__ */ React.createElement(
                                $DatagridTextFilter,
                                {
                                  key: "p.Usuario.TodosUsuario_Page.textFilter2",
                                  $widgetId: "p.Usuario.TodosUsuario_Page.textFilter2",
                                  attrChoice: "auto",
                                  attributes: [],
                                  defaultFilter: "contains",
                                  placeholder: ExpressionProperty({
                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                  }),
                                  adjustable: true,
                                  delay: 500,
                                  screenReaderButtonCaption: ExpressionProperty({
                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                  }),
                                  screenReaderInputCaption: ExpressionProperty({
                                    "expression": { "expr": { "type": "literal", "value": "Search" }, "args": {} }
                                  }),
                                  class: "mx-name-textFilter2"
                                }
                              )
                            ],
                            "visible": ExpressionProperty({
                              "expression": { "expr": { "type": "literal", "value": true }, "args": {} }
                            }),
                            "sortable": true,
                            "resizable": true,
                            "draggable": true,
                            "hidable": "yes",
                            "allowEventPropagation": true,
                            "width": "autoFill",
                            "minWidth": "auto",
                            "minWidthLimit": 100,
                            "size": 1,
                            "alignment": "left",
                            "wrapText": false
                          },
                          {
                            "showContentAs": "customContent",
                            "attribute": ListAttributeProperty({
                              "path": "",
                              "entity": "Usuario.Usuario",
                              "attribute": "email",
                              "attributeType": "String",
                              "sortable": true,
                              "filterable": true,
                              "dataSourceId": "p.0",
                              "isList": false
                            }),
                            "content": TemplatedWidgetProperty({
                              "dataSourceId": "p.0",
                              "editable": false,
                              "children": () => [
                                /* @__PURE__ */ React.createElement(
                                  $ConditionalVisibilityWrapper,
                                  {
                                    key: "p.Usuario.TodosUsuario_Page.actionButton1$visibility",
                                    $widgetId: "p.Usuario.TodosUsuario_Page.actionButton1$visibility",
                                    visible: ExpressionProperty({
                                      "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [{ "type": "literal", "value": "Administrator" }] }, "args": {} }
                                    }),
                                    contents: [
                                      /* @__PURE__ */ React.createElement(
                                        $ActionButton,
                                        {
                                          key: "p.Usuario.TodosUsuario_Page.actionButton1",
                                          $widgetId: "p.Usuario.TodosUsuario_Page.actionButton1",
                                          buttonId: "p.Usuario.TodosUsuario_Page.actionButton1",
                                          class: "mx-name-actionButton1 btn-lg",
                                          renderType: "link",
                                          role: "button",
                                          buttonClass: "btn-primary",
                                          caption: ExpressionProperty({
                                            "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                          }),
                                          tooltip: TextProperty({
                                            "value": ""
                                          }),
                                          icon: WebIconProperty({
                                            "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-pencil" }
                                          }),
                                          action: ActionProperty({
                                            "action": { "type": "openPage", "argMap": { "param$Usuario": { "widget": "p.Usuario.TodosUsuario_Page.dataGrid2_1", "source": "object" } }, "config": { "name": "Usuario/CadastroUsuario_Page.page.xml", "location": "content", "allowedRoles": ["Administrator"] }, "disabledDuringExecution": true },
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
                                    key: "p.Usuario.TodosUsuario_Page.actionButton2$visibility",
                                    $widgetId: "p.Usuario.TodosUsuario_Page.actionButton2$visibility",
                                    visible: ExpressionProperty({
                                      "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [{ "type": "literal", "value": "Administrator" }] }, "args": {} }
                                    }),
                                    contents: [
                                      /* @__PURE__ */ React.createElement(
                                        $ActionButton,
                                        {
                                          key: "p.Usuario.TodosUsuario_Page.actionButton2",
                                          $widgetId: "p.Usuario.TodosUsuario_Page.actionButton2",
                                          buttonId: "p.Usuario.TodosUsuario_Page.actionButton2",
                                          class: "mx-name-actionButton2 btn-lg",
                                          renderType: "link",
                                          role: "button",
                                          buttonClass: "btn-primary",
                                          caption: ExpressionProperty({
                                            "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                          }),
                                          tooltip: TextProperty({
                                            "value": ""
                                          }),
                                          icon: WebIconProperty({
                                            "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-trash-can" }
                                          }),
                                          action: ActionProperty({
                                            "action": { "type": "deleteObject", "argMap": { "$object": { "widget": "p.Usuario.TodosUsuario_Page.dataGrid2_1", "source": "object" } }, "config": { "closePage": false, "operationId": "OysfbAjJw1GEM1DZnlkxxg" }, "disabledDuringExecution": true },
                                            "abortOnServerValidation": true
                                          })
                                        }
                                      )
                                    ]
                                  }
                                )
                              ]
                            }),
                            "dynamicText": void 0,
                            "exportValue": void 0,
                            "header": ExpressionProperty({
                              "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                            }),
                            "tooltip": void 0,
                            "visible": ExpressionProperty({
                              "expression": { "expr": { "type": "literal", "value": true }, "args": {} }
                            }),
                            "sortable": false,
                            "resizable": true,
                            "draggable": true,
                            "hidable": "no",
                            "allowEventPropagation": true,
                            "width": "autoFit",
                            "minWidth": "auto",
                            "minWidthLimit": 100,
                            "size": 1,
                            "alignment": "left",
                            "wrapText": false
                          }
                        ],
                        columnsFilterable: true,
                        pageSize: 20,
                        pagination: "buttons",
                        showPagingButtons: "always",
                        showNumberOfRows: false,
                        pagingPosition: "bottom",
                        loadMoreButtonCaption: ExpressionProperty({
                          "expression": { "expr": { "type": "literal", "value": "Load More" }, "args": {} }
                        }),
                        showEmptyPlaceholder: "none",
                        onClickTrigger: "single",
                        filtersPlaceholder: [
                          /* @__PURE__ */ React.createElement(
                            $ConditionalVisibilityWrapper,
                            {
                              key: "p.Usuario.TodosUsuario_Page.actionButton3$visibility",
                              $widgetId: "p.Usuario.TodosUsuario_Page.actionButton3$visibility",
                              visible: ExpressionProperty({
                                "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [{ "type": "literal", "value": "Administrator" }] }, "args": {} }
                              }),
                              contents: [
                                /* @__PURE__ */ React.createElement(
                                  $ActionButton,
                                  {
                                    key: "p.Usuario.TodosUsuario_Page.actionButton3",
                                    $widgetId: "p.Usuario.TodosUsuario_Page.actionButton3",
                                    buttonId: "p.Usuario.TodosUsuario_Page.actionButton3",
                                    class: "mx-name-actionButton3",
                                    renderType: "button",
                                    buttonClass: "btn-primary",
                                    caption: ExpressionProperty({
                                      "expression": { "expr": { "type": "literal", "value": "Novo Usuario" }, "args": {} }
                                    }),
                                    tooltip: TextProperty({
                                      "value": ""
                                    }),
                                    icon: WebIconProperty({
                                      "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-add" }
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
                        columnsSortable: true,
                        columnsResizable: true,
                        columnsDraggable: true,
                        columnsHidable: true,
                        configurationStorageType: "attribute",
                        storeFiltersInPersonalization: true,
                        filterSectionTitle: ExpressionProperty({
                          "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                        }),
                        exportDialogLabel: ExpressionProperty({
                          "expression": { "expr": { "type": "literal", "value": "Export progress" }, "args": {} }
                        }),
                        cancelExportLabel: ExpressionProperty({
                          "expression": { "expr": { "type": "literal", "value": "Cancel data export" }, "args": {} }
                        }),
                        selectRowLabel: ExpressionProperty({
                          "expression": { "expr": { "type": "literal", "value": "Select row" }, "args": {} }
                        }),
                        selectAllRowsLabel: ExpressionProperty({
                          "expression": { "expr": { "type": "literal", "value": "Select all rows" }, "args": {} }
                        }),
                        selectedCountTemplateSingular: ExpressionProperty({
                          "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                        }),
                        selectedCountTemplatePlural: ExpressionProperty({
                          "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                        }),
                        class: "mx-name-dataGrid2_1"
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
  "Page"
]);
const classes = "layout-atlas layout-atlas-responsive-default";
const autofocus = "off";
const style = {};
const parameters = {
  "$Usuario": {
    "kind": "object",
    "defaultValue": {}
  }
};
const content = {
  ...content$1,
  "Atlas_Core.Atlas_Default.Main": region$Main
};

export { autofocus, classes, content, parameters, style, title };
