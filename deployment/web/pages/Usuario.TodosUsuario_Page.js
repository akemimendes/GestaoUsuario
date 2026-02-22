import { createElement } from "react";
const React = { createElement };

import { PageFragment } from "mendix/PageFragment";
import { ActionProperty } from "mendix/ActionProperty";
import { DatabaseObjectListProperty } from "mendix/DatabaseObjectListProperty";
import { ExpressionProperty } from "mendix/ExpressionProperty";
import { ListAttributeProperty } from "mendix/ListAttributeProperty";
import { TemplatedWidgetProperty } from "mendix/TemplatedWidgetProperty";
import { TextProperty } from "mendix/TextProperty";
import { WebIconProperty } from "mendix/WebIconProperty";

import { ActionButton } from "mendix/widgets/web/ActionButton";
import { ConditionalVisibilityWrapper } from "mendix/widgets/web/ConditionalVisibilityWrapper";
import { Container } from "mendix/widgets/web/Container";
import * as DatagridWidgetModule from "C:/Users/viver colégio e curs/Mendix/CadastroUsuario_2/deployment/web/widgets/com/mendix/widget/web/datagrid/Datagrid.mjs";
const Datagrid = Object.getOwnPropertyDescriptor(DatagridWidgetModule, "Datagrid")?.value || Object.getOwnPropertyDescriptor(DatagridWidgetModule, "default")?.value;   
import * as DatagridTextFilterWidgetModule from "C:/Users/viver colégio e curs/Mendix/CadastroUsuario_2/deployment/web/widgets/com/mendix/widget/web/datagridtextfilter/DatagridTextFilter.mjs";
const DatagridTextFilter = Object.getOwnPropertyDescriptor(DatagridTextFilterWidgetModule, "DatagridTextFilter")?.value || Object.getOwnPropertyDescriptor(DatagridTextFilterWidgetModule, "default")?.value;   
import { Div } from "mendix/widgets/web/Div";
import { Text } from "mendix/widgets/web/Text";
import { addEnumerations, asPluginWidgets, t } from "mendix";

import { content as parentContent } from "../layouts/Atlas_Core.Atlas_Default.js";

const { $Div, $Container, $Text, $Datagrid, $DatagridTextFilter, $ConditionalVisibilityWrapper, $ActionButton } = asPluginWidgets({ Div, Container, Text, Datagrid, DatagridTextFilter, ConditionalVisibilityWrapper, ActionButton });

const region$Main = (historyId) => (<PageFragment renderKey={historyId}>{[
    <$Div key="p.Usuario.TodosUsuario_Page.layoutGrid2"
        $widgetId="p.Usuario.TodosUsuario_Page.layoutGrid2"
        class={"mx-name-layoutGrid2 mx-layoutgrid mx-layoutgrid-fixed container"}
        content={[
            <$Div key="p.Usuario.TodosUsuario_Page.layoutGrid2$row0"
                $widgetId="p.Usuario.TodosUsuario_Page.layoutGrid2$row0"
                class={"row"}
                content={[
                    <$Div key="p.Usuario.TodosUsuario_Page.layoutGrid2$row0$column0"
                        $widgetId="p.Usuario.TodosUsuario_Page.layoutGrid2$row0$column0"
                        class={"col-lg col-md col"}
                        content={[
                            <$Container key="p.Usuario.TodosUsuario_Page.container1"
                                $widgetId="p.Usuario.TodosUsuario_Page.container1"
                                class={"mx-name-container1 spacing-outer-bottom-large flex-row align-y-center align-x-between"}
                                renderMode={"div"}
                                content={[
                                    <$Container key="p.Usuario.TodosUsuario_Page.container3"
                                        $widgetId="p.Usuario.TodosUsuario_Page.container3"
                                        class={"mx-name-container3"}
                                        renderMode={"div"}
                                        content={[
                                            <$Text key="p.Usuario.TodosUsuario_Page.text40"
                                                $widgetId="p.Usuario.TodosUsuario_Page.text40"
                                                class={"mx-name-text40 spacing-outer-bottom"}
                                                caption={ExpressionProperty({
                                                    "expression": { "expr": { "type": "literal", "value": "Lista de Usuário" }, "args": {} }
                                                })}
                                                renderMode={"h1"} />
                                        ]}
                                        ariaHidden={false} />
                                ]}
                                ariaHidden={false} />
                        ]} />
                ]} />,
            <$Div key="p.Usuario.TodosUsuario_Page.layoutGrid2$row1"
                $widgetId="p.Usuario.TodosUsuario_Page.layoutGrid2$row1"
                class={"row"}
                content={[
                    <$Div key="p.Usuario.TodosUsuario_Page.layoutGrid2$row1$column0"
                        $widgetId="p.Usuario.TodosUsuario_Page.layoutGrid2$row1$column0"
                        class={"col-lg col-md col"}
                        content={[
                            <$Datagrid key="p.Usuario.TodosUsuario_Page.dataGrid2_1"
                                $widgetId="p.Usuario.TodosUsuario_Page.dataGrid2_1"
                                advanced={false}
                                datasource={DatabaseObjectListProperty({
                                    "dataSourceId": "p.0",
                                    "entity": "Usuario.Usuario",
                                    "scope": "$Usuario",
                                    "operationId": "l3CEULubz1ecgeZs2l+8zQ",
                                    "sort": []
                                })}
                                refreshInterval={0}
                                itemSelectionMethod={"checkbox"}
                                itemSelectionMode={"clear"}
                                showSelectAllToggle={true}
                                keepSelection={false}
                                loadingType={"spinner"}
                                refreshIndicator={false}
                                columns={[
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
                                        "dynamicText": undefined,
                                        "exportValue": undefined,
                                        "header": ExpressionProperty({
                                            "expression": { "expr": { "type": "literal", "value": "email" }, "args": {} }
                                        }),
                                        "tooltip": undefined,
                                        "filter": [
                                            <$DatagridTextFilter key="p.Usuario.TodosUsuario_Page.textFilter1"
                                                $widgetId="p.Usuario.TodosUsuario_Page.textFilter1"
                                                attrChoice={"auto"}
                                                attributes={[]}
                                                defaultFilter={"contains"}
                                                placeholder={ExpressionProperty({
                                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                })}
                                                adjustable={true}
                                                delay={500}
                                                screenReaderButtonCaption={ExpressionProperty({
                                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                })}
                                                screenReaderInputCaption={ExpressionProperty({
                                                    "expression": { "expr": { "type": "literal", "value": "Search" }, "args": {} }
                                                })}
                                                class={"mx-name-textFilter1"} />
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
                                        "dynamicText": undefined,
                                        "exportValue": undefined,
                                        "header": ExpressionProperty({
                                            "expression": { "expr": { "type": "literal", "value": "senha" }, "args": {} }
                                        }),
                                        "tooltip": undefined,
                                        "filter": [
                                            <$DatagridTextFilter key="p.Usuario.TodosUsuario_Page.textFilter2"
                                                $widgetId="p.Usuario.TodosUsuario_Page.textFilter2"
                                                attrChoice={"auto"}
                                                attributes={[]}
                                                defaultFilter={"contains"}
                                                placeholder={ExpressionProperty({
                                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                })}
                                                adjustable={true}
                                                delay={500}
                                                screenReaderButtonCaption={ExpressionProperty({
                                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                })}
                                                screenReaderInputCaption={ExpressionProperty({
                                                    "expression": { "expr": { "type": "literal", "value": "Search" }, "args": {} }
                                                })}
                                                class={"mx-name-textFilter2"} />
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
                                                <$ConditionalVisibilityWrapper key="p.Usuario.TodosUsuario_Page.actionButton1$visibility"
                                                    $widgetId="p.Usuario.TodosUsuario_Page.actionButton1$visibility"
                                                    visible={ExpressionProperty({
                                                        "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [ { "type": "literal", "value": "Administrator" } ] }, "args": {} }
                                                    })}
                                                    contents={[
                                                        <$ActionButton key="p.Usuario.TodosUsuario_Page.actionButton1"
                                                            $widgetId="p.Usuario.TodosUsuario_Page.actionButton1"
                                                            buttonId={"p.Usuario.TodosUsuario_Page.actionButton1"}
                                                            class={"mx-name-actionButton1 btn-lg"}
                                                            renderType={"link"}
                                                            role={"button"}
                                                            buttonClass={"btn-primary"}
                                                            caption={ExpressionProperty({
                                                                "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                            })}
                                                            tooltip={TextProperty({
                                                                "value": ""
                                                            })}
                                                            icon={WebIconProperty({
                                                                "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-pencil" }
                                                            })}
                                                            action={ActionProperty({
                                                                "action": { "type": "openPage", "argMap": { "param$Usuario": { "widget": "p.Usuario.TodosUsuario_Page.dataGrid2_1", "source": "object" } }, "config": { "name": "Usuario/CadastroUsuario_Page.page.xml", "location": "content", "allowedRoles": [ "Administrator" ] }, "disabledDuringExecution": true },
                                                                "abortOnServerValidation": true
                                                            })} />
                                                    ]} />,
                                                <$ConditionalVisibilityWrapper key="p.Usuario.TodosUsuario_Page.actionButton2$visibility"
                                                    $widgetId="p.Usuario.TodosUsuario_Page.actionButton2$visibility"
                                                    visible={ExpressionProperty({
                                                        "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [ { "type": "literal", "value": "Administrator" } ] }, "args": {} }
                                                    })}
                                                    contents={[
                                                        <$ActionButton key="p.Usuario.TodosUsuario_Page.actionButton2"
                                                            $widgetId="p.Usuario.TodosUsuario_Page.actionButton2"
                                                            buttonId={"p.Usuario.TodosUsuario_Page.actionButton2"}
                                                            class={"mx-name-actionButton2 btn-lg"}
                                                            renderType={"link"}
                                                            role={"button"}
                                                            buttonClass={"btn-primary"}
                                                            caption={ExpressionProperty({
                                                                "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                            })}
                                                            tooltip={TextProperty({
                                                                "value": ""
                                                            })}
                                                            icon={WebIconProperty({
                                                                "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-trash-can" }
                                                            })}
                                                            action={ActionProperty({
                                                                "action": { "type": "deleteObject", "argMap": { "$object": { "widget": "p.Usuario.TodosUsuario_Page.dataGrid2_1", "source": "object" } }, "config": { "closePage": false, "operationId": "OysfbAjJw1GEM1DZnlkxxg" }, "disabledDuringExecution": true },
                                                                "abortOnServerValidation": true
                                                            })} />
                                                    ]} />
                                            ]
                                        }),
                                        "dynamicText": undefined,
                                        "exportValue": undefined,
                                        "header": ExpressionProperty({
                                            "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                        }),
                                        "tooltip": undefined,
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
                                ]}
                                columnsFilterable={true}
                                pageSize={20}
                                pagination={"buttons"}
                                showPagingButtons={"always"}
                                showNumberOfRows={false}
                                pagingPosition={"bottom"}
                                loadMoreButtonCaption={ExpressionProperty({
                                    "expression": { "expr": { "type": "literal", "value": "Load More" }, "args": {} }
                                })}
                                showEmptyPlaceholder={"none"}
                                onClickTrigger={"single"}
                                filtersPlaceholder={[
                                    <$ConditionalVisibilityWrapper key="p.Usuario.TodosUsuario_Page.actionButton3$visibility"
                                        $widgetId="p.Usuario.TodosUsuario_Page.actionButton3$visibility"
                                        visible={ExpressionProperty({
                                            "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [ { "type": "literal", "value": "Administrator" } ] }, "args": {} }
                                        })}
                                        contents={[
                                            <$ActionButton key="p.Usuario.TodosUsuario_Page.actionButton3"
                                                $widgetId="p.Usuario.TodosUsuario_Page.actionButton3"
                                                buttonId={"p.Usuario.TodosUsuario_Page.actionButton3"}
                                                class={"mx-name-actionButton3"}
                                                renderType={"button"}
                                                buttonClass={"btn-primary"}
                                                caption={ExpressionProperty({
                                                    "expression": { "expr": { "type": "literal", "value": "Novo Usuario" }, "args": {} }
                                                })}
                                                tooltip={TextProperty({
                                                    "value": ""
                                                })}
                                                icon={WebIconProperty({
                                                    "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-add" }
                                                })}
                                                action={ActionProperty({
                                                    "action": { "type": "callMicroflow", "argMap": {}, "config": { "operationId": "xk+Eb1fz3VyHlp5b5bPe/w", "validate": "view", "allowedRoles": [ "Administrator" ] }, "disabledDuringExecution": true },
                                                    "abortOnServerValidation": true
                                                })} />
                                        ]} />
                                ]}
                                columnsSortable={true}
                                columnsResizable={true}
                                columnsDraggable={true}
                                columnsHidable={true}
                                configurationStorageType={"attribute"}
                                storeFiltersInPersonalization={true}
                                filterSectionTitle={ExpressionProperty({
                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                })}
                                exportDialogLabel={ExpressionProperty({
                                    "expression": { "expr": { "type": "literal", "value": "Export progress" }, "args": {} }
                                })}
                                cancelExportLabel={ExpressionProperty({
                                    "expression": { "expr": { "type": "literal", "value": "Cancel data export" }, "args": {} }
                                })}
                                selectRowLabel={ExpressionProperty({
                                    "expression": { "expr": { "type": "literal", "value": "Select row" }, "args": {} }
                                })}
                                selectAllRowsLabel={ExpressionProperty({
                                    "expression": { "expr": { "type": "literal", "value": "Select all rows" }, "args": {} }
                                })}
                                selectedCountTemplateSingular={ExpressionProperty({
                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                })}
                                selectedCountTemplatePlural={ExpressionProperty({
                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                })}
                                class={"mx-name-dataGrid2_1"} />
                        ]} />
                ]} />
        ]} />
]}</PageFragment>);

export const title = t([
    "Page"
]);

export const classes = "layout-atlas layout-atlas-responsive-default";

export const autofocus = "off";
export const style = {};
export const parameters = {
  "$Usuario": {
    "kind": "object",
    "defaultValue": {}
  }
};
export const content = { ...parentContent,
    "Atlas_Core.Atlas_Default.Main": region$Main,
};
