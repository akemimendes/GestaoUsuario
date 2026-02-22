import { reactExports, asPluginWidgets, addEnumerations, selectTranslation } from '../index-BEauhA40.js';
import { Div, PageFragment, ExpressionProperty } from '../ScrollContainer-Wzoo8G5k.js';
import { ListAttributeProperty, DatabaseObjectListProperty } from '../Combobox-Cd-w7eZw.js';
import { ListExpressionProperty } from '../ListExpressionProperty-DG3hYAvR.js';
import { TemplatedWidgetProperty } from '../TemplatedWidgetProperty-QlYUs5Qu.js';
import { ConditionalVisibilityWrapper } from '../ConditionalVisibilityWrapper-1hnegqBR.js';
import { Container } from '../Container-CG_dklxy.js';
import { DatagridWidgetModule } from '../Datagrid-BnCIU-nr.js';
import { DatagridDateFilterWidgetModule } from '../DatagridDateFilter-Ddx9FMyy.js';
import { DatagridDropdownFilterWidgetModule } from '../DatagridDropdownFilter-CE-fcC1P.js';
import { DatagridTextFilterWidgetModule } from '../DatagridTextFilter-CcZXdbyv.js';
import { Text } from '../Text-iVcrOtdY.js';
import { content as content$1 } from '../Atlas_Core.Atlas_Default-BpC4U6RD.js';
import '../FormGroup-CaxmqHRa.js';
import '../DataView-CAeQHL3s.js';
import '../Image-CizMeHt3.js';
import '../InlineText-BBCWwzKl.js';
import '../D6vofhTh-cuv4xNts.js';
import '../index-Dx93Mk6V.js';
import '../WebStaticImageProperty-BIe_HX1j.js';

const React = { createElement: reactExports.createElement };
const Datagrid = Object.getOwnPropertyDescriptor(DatagridWidgetModule, "Datagrid")?.value || Object.getOwnPropertyDescriptor(DatagridWidgetModule, "default")?.value;
const DatagridDateFilter = Object.getOwnPropertyDescriptor(DatagridDateFilterWidgetModule, "DatagridDateFilter")?.value || Object.getOwnPropertyDescriptor(DatagridDateFilterWidgetModule, "default")?.value;
const DatagridDropdownFilter = Object.getOwnPropertyDescriptor(DatagridDropdownFilterWidgetModule, "DatagridDropdownFilter")?.value || Object.getOwnPropertyDescriptor(DatagridDropdownFilterWidgetModule, "default")?.value;
const DatagridTextFilter = Object.getOwnPropertyDescriptor(DatagridTextFilterWidgetModule, "DatagridTextFilter")?.value || Object.getOwnPropertyDescriptor(DatagridTextFilterWidgetModule, "default")?.value;
const { $Container, $Div, $Text, $Datagrid, $DatagridTextFilter, $DatagridDateFilter, $ConditionalVisibilityWrapper, $DatagridDropdownFilter } = asPluginWidgets({ Container, Div, Text, Datagrid, DatagridTextFilter, DatagridDateFilter, ConditionalVisibilityWrapper, DatagridDropdownFilter });
addEnumerations({
  "System.EventStatus": [
    [
      "Running",
      selectTranslation([
        "Running"
      ])
    ],
    [
      "Completed",
      selectTranslation([
        "Completed"
      ])
    ],
    [
      "Error",
      selectTranslation([
        "Error"
      ])
    ],
    [
      "Stopped",
      selectTranslation([
        "Stopped"
      ])
    ]
  ]
});
const region$Main = (historyId) => /* @__PURE__ */ React.createElement(PageFragment, { renderKey: historyId }, [
  /* @__PURE__ */ React.createElement(
    $Container,
    {
      key: "p.Administration.ScheduledEvents.container1",
      $widgetId: "p.Administration.ScheduledEvents.container1",
      class: "mx-name-container1 pageheader pageheader-fullwidth",
      renderMode: "div",
      content: [
        /* @__PURE__ */ React.createElement(
          $Div,
          {
            key: "p.Administration.ScheduledEvents.layoutGrid1",
            $widgetId: "p.Administration.ScheduledEvents.layoutGrid1",
            class: "mx-name-layoutGrid1 mx-layoutgrid mx-layoutgrid-fluid container-fluid",
            content: [
              /* @__PURE__ */ React.createElement(
                $Div,
                {
                  key: "p.Administration.ScheduledEvents.layoutGrid1$row0",
                  $widgetId: "p.Administration.ScheduledEvents.layoutGrid1$row0",
                  class: "row",
                  content: [
                    /* @__PURE__ */ React.createElement(
                      $Div,
                      {
                        key: "p.Administration.ScheduledEvents.layoutGrid1$row0$column0",
                        $widgetId: "p.Administration.ScheduledEvents.layoutGrid1$row0$column0",
                        class: "col-lg-12 col-md-12 col-12",
                        content: [
                          /* @__PURE__ */ React.createElement(
                            $Text,
                            {
                              key: "p.Administration.ScheduledEvents.label1",
                              $widgetId: "p.Administration.ScheduledEvents.label1",
                              class: "mx-name-label1 pageheader-title",
                              caption: ExpressionProperty({
                                "expression": { "expr": { "type": "literal", "value": "Scheduled Events" }, "args": {} }
                              }),
                              renderMode: "h2"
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
  ),
  /* @__PURE__ */ React.createElement(
    $Div,
    {
      key: "p.Administration.ScheduledEvents.layoutGrid2",
      $widgetId: "p.Administration.ScheduledEvents.layoutGrid2",
      class: "mx-name-layoutGrid2 mx-layoutgrid mx-layoutgrid-fluid container-fluid",
      content: [
        /* @__PURE__ */ React.createElement(
          $Div,
          {
            key: "p.Administration.ScheduledEvents.layoutGrid2$row0",
            $widgetId: "p.Administration.ScheduledEvents.layoutGrid2$row0",
            class: "row",
            content: [
              /* @__PURE__ */ React.createElement(
                $Div,
                {
                  key: "p.Administration.ScheduledEvents.layoutGrid2$row0$column0",
                  $widgetId: "p.Administration.ScheduledEvents.layoutGrid2$row0$column0",
                  class: "col-lg-12 col-md-12 col-12",
                  content: [
                    /* @__PURE__ */ React.createElement(
                      $Datagrid,
                      {
                        key: "p.Administration.ScheduledEvents.dataGrid21",
                        $widgetId: "p.Administration.ScheduledEvents.dataGrid21",
                        advanced: false,
                        datasource: DatabaseObjectListProperty({
                          "dataSourceId": "p.10",
                          "entity": "System.ScheduledEventInformation",
                          "operationId": "6fMJezA7f12lEp+L38A7oA",
                          "sort": [
                            [
                              "StartTime",
                              "desc"
                            ]
                          ]
                        }),
                        refreshInterval: 0,
                        itemSelectionMethod: "checkbox",
                        showSelectAllToggle: true,
                        columns: [
                          {
                            "showContentAs": "attribute",
                            "attribute": ListAttributeProperty({
                              "path": "",
                              "entity": "System.ScheduledEventInformation",
                              "attribute": "Name",
                              "attributeType": "String",
                              "sortable": true,
                              "filterable": true,
                              "dataSourceId": "p.10",
                              "isList": false
                            }),
                            "dynamicText": void 0,
                            "header": ExpressionProperty({
                              "expression": { "expr": { "type": "literal", "value": "Name" }, "args": {} }
                            }),
                            "tooltip": void 0,
                            "filter": [
                              /* @__PURE__ */ React.createElement(
                                $DatagridTextFilter,
                                {
                                  key: "p.Administration.ScheduledEvents.textFilter1",
                                  $widgetId: "p.Administration.ScheduledEvents.textFilter1",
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
                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                  }),
                                  attrChoice: "auto",
                                  attributes: [],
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
                            "width": "autoFill",
                            "size": 1,
                            "alignment": "left",
                            "wrapText": false,
                            "minWidth": "auto",
                            "minWidthLimit": 100,
                            "exportValue": void 0,
                            "allowEventPropagation": true
                          },
                          {
                            "showContentAs": "attribute",
                            "attribute": ListAttributeProperty({
                              "path": "",
                              "entity": "System.ScheduledEventInformation",
                              "attribute": "Description",
                              "attributeType": "String",
                              "sortable": true,
                              "filterable": true,
                              "dataSourceId": "p.10",
                              "isList": false
                            }),
                            "dynamicText": void 0,
                            "header": ExpressionProperty({
                              "expression": { "expr": { "type": "literal", "value": "Description" }, "args": {} }
                            }),
                            "tooltip": void 0,
                            "filter": [
                              /* @__PURE__ */ React.createElement(
                                $DatagridTextFilter,
                                {
                                  key: "p.Administration.ScheduledEvents.textFilter2",
                                  $widgetId: "p.Administration.ScheduledEvents.textFilter2",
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
                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                  }),
                                  attrChoice: "auto",
                                  attributes: [],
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
                            "width": "autoFill",
                            "size": 1,
                            "alignment": "left",
                            "wrapText": false,
                            "minWidth": "auto",
                            "minWidthLimit": 100,
                            "exportValue": void 0,
                            "allowEventPropagation": true
                          },
                          {
                            "showContentAs": "dynamicText",
                            "attribute": ListAttributeProperty({
                              "path": "",
                              "entity": "System.ScheduledEventInformation",
                              "attribute": "StartTime",
                              "attributeType": "DateTime",
                              "sortable": true,
                              "filterable": true,
                              "dataSourceId": "p.10",
                              "isList": false
                            }),
                            "dynamicText": ListExpressionProperty({
                              "expression": { "expr": { "type": "function", "name": "_format", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "StartTime" }, { "type": "literal", "value": '{"type":"datetime"}' }] }, "args": { "currentObject": { "widget": "p.Administration.ScheduledEvents.dataGrid21", "source": "object" } } },
                              "dataSourceId": "p.10"
                            }),
                            "header": ExpressionProperty({
                              "expression": { "expr": { "type": "literal", "value": "Start time" }, "args": {} }
                            }),
                            "tooltip": void 0,
                            "filter": [
                              /* @__PURE__ */ React.createElement(
                                $DatagridDateFilter,
                                {
                                  key: "p.Administration.ScheduledEvents.dateFilter1",
                                  $widgetId: "p.Administration.ScheduledEvents.dateFilter1",
                                  defaultFilter: "equal",
                                  placeholder: ExpressionProperty({
                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                  }),
                                  adjustable: true,
                                  screenReaderButtonCaption: ExpressionProperty({
                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                  }),
                                  screenReaderCalendarCaption: ExpressionProperty({
                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                  }),
                                  screenReaderInputCaption: ExpressionProperty({
                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                  }),
                                  attrChoice: "auto",
                                  attributes: [],
                                  class: "mx-name-dateFilter1"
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
                            "width": "autoFill",
                            "size": 1,
                            "alignment": "left",
                            "wrapText": false,
                            "minWidth": "auto",
                            "minWidthLimit": 100,
                            "exportValue": void 0,
                            "allowEventPropagation": true
                          },
                          {
                            "showContentAs": "customContent",
                            "attribute": ListAttributeProperty({
                              "path": "",
                              "entity": "System.ScheduledEventInformation",
                              "attribute": "Status",
                              "attributeType": "Enum",
                              "sortable": true,
                              "filterable": true,
                              "dataSourceId": "p.10",
                              "isList": false
                            }),
                            "content": TemplatedWidgetProperty({
                              "dataSourceId": "p.10",
                              "editable": false,
                              "children": () => [
                                /* @__PURE__ */ React.createElement(
                                  $ConditionalVisibilityWrapper,
                                  {
                                    key: "p.Administration.ScheduledEvents.text2$visibility",
                                    $widgetId: "p.Administration.ScheduledEvents.text2$visibility",
                                    visible: ExpressionProperty({
                                      "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Status" }, { "type": "literal", "value": "Running" }] }, "args": { "currentObject": { "widget": "p.Administration.ScheduledEvents.dataGrid21", "source": "object" } } }
                                    }),
                                    contents: [
                                      /* @__PURE__ */ React.createElement(
                                        $Text,
                                        {
                                          key: "p.Administration.ScheduledEvents.text2",
                                          $widgetId: "p.Administration.ScheduledEvents.text2",
                                          class: "mx-name-text2 badge label-primary",
                                          caption: ExpressionProperty({
                                            "expression": { "expr": { "type": "literal", "value": "Running" }, "args": {} }
                                          }),
                                          renderMode: "span"
                                        }
                                      )
                                    ]
                                  }
                                ),
                                /* @__PURE__ */ React.createElement(
                                  $ConditionalVisibilityWrapper,
                                  {
                                    key: "p.Administration.ScheduledEvents.text1$visibility",
                                    $widgetId: "p.Administration.ScheduledEvents.text1$visibility",
                                    visible: ExpressionProperty({
                                      "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Status" }, { "type": "literal", "value": "Completed" }] }, "args": { "currentObject": { "widget": "p.Administration.ScheduledEvents.dataGrid21", "source": "object" } } }
                                    }),
                                    contents: [
                                      /* @__PURE__ */ React.createElement(
                                        $Text,
                                        {
                                          key: "p.Administration.ScheduledEvents.text1",
                                          $widgetId: "p.Administration.ScheduledEvents.text1",
                                          class: "mx-name-text1 badge label-success",
                                          caption: ExpressionProperty({
                                            "expression": { "expr": { "type": "literal", "value": "Completed" }, "args": {} }
                                          }),
                                          renderMode: "span"
                                        }
                                      )
                                    ]
                                  }
                                ),
                                /* @__PURE__ */ React.createElement(
                                  $ConditionalVisibilityWrapper,
                                  {
                                    key: "p.Administration.ScheduledEvents.text3$visibility",
                                    $widgetId: "p.Administration.ScheduledEvents.text3$visibility",
                                    visible: ExpressionProperty({
                                      "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Status" }, { "type": "literal", "value": "Error" }] }, "args": { "currentObject": { "widget": "p.Administration.ScheduledEvents.dataGrid21", "source": "object" } } }
                                    }),
                                    contents: [
                                      /* @__PURE__ */ React.createElement(
                                        $Text,
                                        {
                                          key: "p.Administration.ScheduledEvents.text3",
                                          $widgetId: "p.Administration.ScheduledEvents.text3",
                                          class: "mx-name-text3 badge label-danger",
                                          caption: ExpressionProperty({
                                            "expression": { "expr": { "type": "literal", "value": "Error" }, "args": {} }
                                          }),
                                          renderMode: "span"
                                        }
                                      )
                                    ]
                                  }
                                ),
                                /* @__PURE__ */ React.createElement(
                                  $ConditionalVisibilityWrapper,
                                  {
                                    key: "p.Administration.ScheduledEvents.text4$visibility",
                                    $widgetId: "p.Administration.ScheduledEvents.text4$visibility",
                                    visible: ExpressionProperty({
                                      "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Status" }, { "type": "literal", "value": "Stopped" }] }, "args": { "currentObject": { "widget": "p.Administration.ScheduledEvents.dataGrid21", "source": "object" } } }
                                    }),
                                    contents: [
                                      /* @__PURE__ */ React.createElement(
                                        $Text,
                                        {
                                          key: "p.Administration.ScheduledEvents.text4",
                                          $widgetId: "p.Administration.ScheduledEvents.text4",
                                          class: "mx-name-text4 badge label-secondary",
                                          caption: ExpressionProperty({
                                            "expression": { "expr": { "type": "literal", "value": "Stopped" }, "args": {} }
                                          }),
                                          renderMode: "span"
                                        }
                                      )
                                    ]
                                  }
                                )
                              ]
                            }),
                            "dynamicText": void 0,
                            "header": ExpressionProperty({
                              "expression": { "expr": { "type": "literal", "value": "Status" }, "args": {} }
                            }),
                            "tooltip": void 0,
                            "filter": [
                              /* @__PURE__ */ React.createElement(
                                $DatagridDropdownFilter,
                                {
                                  key: "p.Administration.ScheduledEvents.drop_downFilter1",
                                  $widgetId: "p.Administration.ScheduledEvents.drop_downFilter1",
                                  auto: true,
                                  filterOptions: [],
                                  emptyOptionCaption: ExpressionProperty({
                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                  }),
                                  multiSelect: false,
                                  ariaLabel: ExpressionProperty({
                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                  }),
                                  filterable: false,
                                  clearable: true,
                                  selectedItemsStyle: "text",
                                  selectionMethod: "checkbox",
                                  baseType: "attr",
                                  attrChoice: "auto",
                                  refCaptionSource: "attr",
                                  fetchOptionsLazy: false,
                                  emptySelectionCaption: ExpressionProperty({
                                    "expression": { "expr": { "type": "literal", "value": "Select" }, "args": {} }
                                  }),
                                  filterInputPlaceholderCaption: ExpressionProperty({
                                    "expression": { "expr": { "type": "literal", "value": "Search" }, "args": {} }
                                  }),
                                  class: "mx-name-drop_downFilter1"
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
                            "width": "autoFill",
                            "size": 1,
                            "alignment": "left",
                            "wrapText": false,
                            "minWidth": "auto",
                            "minWidthLimit": 100,
                            "exportValue": void 0,
                            "allowEventPropagation": true
                          },
                          {
                            "showContentAs": "dynamicText",
                            "attribute": ListAttributeProperty({
                              "path": "",
                              "entity": "System.ScheduledEventInformation",
                              "attribute": "EndTime",
                              "attributeType": "DateTime",
                              "sortable": true,
                              "filterable": true,
                              "dataSourceId": "p.10",
                              "isList": false
                            }),
                            "dynamicText": ListExpressionProperty({
                              "expression": { "expr": { "type": "function", "name": "_format", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "EndTime" }, { "type": "literal", "value": '{"type":"datetime"}' }] }, "args": { "currentObject": { "widget": "p.Administration.ScheduledEvents.dataGrid21", "source": "object" } } },
                              "dataSourceId": "p.10"
                            }),
                            "header": ExpressionProperty({
                              "expression": { "expr": { "type": "literal", "value": "End time" }, "args": {} }
                            }),
                            "tooltip": void 0,
                            "filter": [
                              /* @__PURE__ */ React.createElement(
                                $DatagridDateFilter,
                                {
                                  key: "p.Administration.ScheduledEvents.dateFilter2",
                                  $widgetId: "p.Administration.ScheduledEvents.dateFilter2",
                                  defaultFilter: "equal",
                                  placeholder: ExpressionProperty({
                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                  }),
                                  adjustable: true,
                                  screenReaderButtonCaption: ExpressionProperty({
                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                  }),
                                  screenReaderCalendarCaption: ExpressionProperty({
                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                  }),
                                  screenReaderInputCaption: ExpressionProperty({
                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                  }),
                                  attrChoice: "auto",
                                  attributes: [],
                                  class: "mx-name-dateFilter2"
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
                            "width": "autoFill",
                            "size": 1,
                            "alignment": "left",
                            "wrapText": false,
                            "minWidth": "auto",
                            "minWidthLimit": 100,
                            "exportValue": void 0,
                            "allowEventPropagation": true
                          }
                        ],
                        columnsFilterable: true,
                        pageSize: 20,
                        pagination: "buttons",
                        pagingPosition: "bottom",
                        showPagingButtons: "always",
                        showEmptyPlaceholder: "none",
                        columnsSortable: true,
                        columnsResizable: true,
                        columnsDraggable: true,
                        columnsHidable: true,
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
                        onClickTrigger: "single",
                        itemSelectionMode: "clear",
                        loadingType: "spinner",
                        showNumberOfRows: false,
                        loadMoreButtonCaption: ExpressionProperty({
                          "expression": { "expr": { "type": "literal", "value": "Load More" }, "args": {} }
                        }),
                        configurationStorageType: "attribute",
                        storeFiltersInPersonalization: true,
                        keepSelection: false,
                        refreshIndicator: false,
                        selectAllRowsLabel: ExpressionProperty({
                          "expression": { "expr": { "type": "literal", "value": "Select all rows" }, "args": {} }
                        }),
                        selectedCountTemplateSingular: ExpressionProperty({
                          "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                        }),
                        selectedCountTemplatePlural: ExpressionProperty({
                          "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                        }),
                        class: "mx-name-dataGrid21"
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
  "Scheduled Events"
]);
const classes = "layout-atlas layout-atlas-responsive-default";
const autofocus = "desktopOnly";
const style = {};
const parameters = {};
const content = {
  ...content$1,
  "Atlas_Core.Atlas_Default.Main": region$Main
};

export { autofocus, classes, content, parameters, style, title };
