import { createElement } from "react";
const React = { createElement };

import { PageFragment } from "mendix/PageFragment";
import { ActionProperty } from "mendix/ActionProperty";
import { AssociationObjectProperty } from "mendix/AssociationObjectProperty";
import { ExpressionProperty } from "mendix/ExpressionProperty";
import { TextProperty } from "mendix/TextProperty";
import { WebIconProperty } from "mendix/WebIconProperty";

import { ActionButton } from "mendix/widgets/web/ActionButton";
import { ConditionalVisibilityWrapper } from "mendix/widgets/web/ConditionalVisibilityWrapper";
import { Container } from "mendix/widgets/web/Container";
import { DataView } from "mendix/widgets/web/DataView";
import { Div } from "mendix/widgets/web/Div";
import { Text } from "mendix/widgets/web/Text";
import { addEnumerations, asPluginWidgets, t } from "mendix";

import { content as parentContent } from "../layouts/Atlas_Core.PopupLayout.js";
import { ACT_ExceptionActivity_StackTrace_Copy } from "../nanoflows/UnitTesting.ACT_ExceptionActivity_StackTrace_Copy.js";

const { $Div, $DataView, $Container, $Text, $ConditionalVisibilityWrapper, $ActionButton } = asPluginWidgets({ Div, DataView, Container, Text, ConditionalVisibilityWrapper, ActionButton });

const region$Main = (historyId) => (<PageFragment renderKey={historyId}>{[
    <$Div key="p.UnitTesting.ExceptionActivity_StackTrace_View.layoutGrid1"
        $widgetId="p.UnitTesting.ExceptionActivity_StackTrace_View.layoutGrid1"
        class={"mx-name-layoutGrid1 mx-layoutgrid mx-layoutgrid-fluid container-fluid mx-unit-test-stacktrace-layoutgrid"}
        content={[
            <$Div key="p.UnitTesting.ExceptionActivity_StackTrace_View.layoutGrid1$row0"
                $widgetId="p.UnitTesting.ExceptionActivity_StackTrace_View.layoutGrid1$row0"
                class={"row"}
                content={[
                    <$Div key="p.UnitTesting.ExceptionActivity_StackTrace_View.layoutGrid1$row0$column0"
                        $widgetId="p.UnitTesting.ExceptionActivity_StackTrace_View.layoutGrid1$row0$column0"
                        class={"col-lg-12 col-md-12 col-12"}
                        content={[
                            <$DataView key="p.UnitTesting.ExceptionActivity_StackTrace_View.dataView1"
                                $widgetId="p.UnitTesting.ExceptionActivity_StackTrace_View.dataView1"
                                class={"mx-name-dataView1 form-vertical"}
                                object={AssociationObjectProperty({
                                    "dataSourceId": "p.10",
                                    "scope": "$ExceptionActivity",
                                    "editable": true
                                })}
                                emptyMessage={TextProperty({
                                    "value": ""
                                })}
                                body={[
                                    <$Container key="p.UnitTesting.ExceptionActivity_StackTrace_View.container1"
                                        $widgetId="p.UnitTesting.ExceptionActivity_StackTrace_View.container1"
                                        class={"mx-name-container1"}
                                        renderMode={"div"}
                                        content={[
                                            <$Container key="p.UnitTesting.ExceptionActivity_StackTrace_View.container2"
                                                $widgetId="p.UnitTesting.ExceptionActivity_StackTrace_View.container2"
                                                class={"mx-name-container2 mx-unit-test-stacktrace mx-unit-test-stacktrace-full"}
                                                renderMode={"div"}
                                                content={[
                                                    <$Text key="p.UnitTesting.ExceptionActivity_StackTrace_View.text1"
                                                        $widgetId="p.UnitTesting.ExceptionActivity_StackTrace_View.text1"
                                                        class={"mx-name-text1"}
                                                        caption={ExpressionProperty({
                                                            "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "StackTrace" }, "args": { "currentObject": { "widget": "p.UnitTesting.ExceptionActivity_StackTrace_View.dataView1", "source": "object" } } }
                                                        })}
                                                        renderMode={"span"} />
                                                ]}
                                                ariaHidden={false} />,
                                            <$ConditionalVisibilityWrapper key="p.UnitTesting.ExceptionActivity_StackTrace_View.actionButton2$visibility"
                                                $widgetId="p.UnitTesting.ExceptionActivity_StackTrace_View.actionButton2$visibility"
                                                visible={ExpressionProperty({
                                                    "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [ { "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" } ] }, "args": {} }
                                                })}
                                                contents={[
                                                    <$ActionButton key="p.UnitTesting.ExceptionActivity_StackTrace_View.actionButton2"
                                                        $widgetId="p.UnitTesting.ExceptionActivity_StackTrace_View.actionButton2"
                                                        buttonId={"p.UnitTesting.ExceptionActivity_StackTrace_View.actionButton2"}
                                                        class={"mx-name-actionButton2 mx-unit-test-stacktrace-copy-btn-popup btn-lg"}
                                                        renderType={"link"}
                                                        role={"button"}
                                                        buttonClass={"btn-default"}
                                                        caption={ExpressionProperty({
                                                            "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                        })}
                                                        tooltip={TextProperty({
                                                            "value": ""
                                                        })}
                                                        icon={WebIconProperty({
                                                            "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-copy" }
                                                        })}
                                                        action={ActionProperty({
                                                            "action": { "type": "callNanoflow", "argMap": { "ExceptionActivity": { "widget": "$ExceptionActivity", "source": "object" } }, "config": { "nanoflow": () => ACT_ExceptionActivity_StackTrace_Copy, "allowedRoles": [ "Administrator", "User" ] }, "disabledDuringExecution": true },
                                                            "abortOnServerValidation": true
                                                        })} />
                                                ]} />
                                        ]}
                                        ariaHidden={false} />
                                ]}
                                hideFooter={true} />
                        ]} />
                ]} />
        ]} />
]}</PageFragment>);

export const title = t([
    "Stack Trace"
]);

export const classes = "";

export const autofocus = "desktopOnly";
export const cancelChangesOperationId = "ve8bykQcQ1y1UMY2jIsWKg";
export const style = {};
export const parameters = {
  "$ExceptionActivity": {
    "kind": "object"
  }
};
export const content = { ...parentContent,
    "Atlas_Core.PopupLayout.Main": region$Main,
};
