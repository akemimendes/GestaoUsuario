import { createElement } from "react";
const React = { createElement };

import { PageFragment } from "mendix/PageFragment";
import { ActionProperty } from "mendix/ActionProperty";
import { ExpressionProperty } from "mendix/ExpressionProperty";
import { TextProperty } from "mendix/TextProperty";
import { WebIconProperty } from "mendix/WebIconProperty";

import { ActionButton } from "mendix/widgets/web/ActionButton";
import { ConditionalVisibilityWrapper } from "mendix/widgets/web/ConditionalVisibilityWrapper";
import { Container } from "mendix/widgets/web/Container";
import { Div } from "mendix/widgets/web/Div";
import { Title } from "mendix/widgets/web/Title";
import { addEnumerations, asPluginWidgets, t } from "mendix";

import { content as parentContent } from "../layouts/Atlas_Core.Atlas_Default.js";

const { $Div, $Container, $Title, $ConditionalVisibilityWrapper, $ActionButton } = asPluginWidgets({ Div, Container, Title, ConditionalVisibilityWrapper, ActionButton });

const region$Main = (historyId) => (<PageFragment renderKey={historyId}>{[
    <$Div key="p.Usuario.Home.layoutGrid1"
        $widgetId="p.Usuario.Home.layoutGrid1"
        class={"mx-name-layoutGrid1 mx-layoutgrid mx-layoutgrid-fluid container-fluid"}
        content={[
            <$Div key="p.Usuario.Home.layoutGrid1$row0"
                $widgetId="p.Usuario.Home.layoutGrid1$row0"
                class={"row"}
                content={[
                    <$Div key="p.Usuario.Home.layoutGrid1$row0$column0"
                        $widgetId="p.Usuario.Home.layoutGrid1$row0$column0"
                        class={"col-lg-12 col-md-12 col-12"}
                        content={[
                            <$Container key="p.Usuario.Home.container1"
                                $widgetId="p.Usuario.Home.container1"
                                class={"mx-name-container1"}
                                renderMode={"div"}
                                content={[
                                    <$Title key="p.Usuario.Home.pageTitle1"
                                        $widgetId="p.Usuario.Home.pageTitle1"
                                        class={"mx-name-pageTitle1"}
                                        caption={ExpressionProperty({
                                            "expression": { "expr": { "type": "variable", "variable": "pageTitle" }, "args": {} }
                                        })} />,
                                    <$ConditionalVisibilityWrapper key="p.Usuario.Home.actionButton2$visibility"
                                        $widgetId="p.Usuario.Home.actionButton2$visibility"
                                        visible={ExpressionProperty({
                                            "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [ { "type": "literal", "value": "Administrator" } ] }, "args": {} }
                                        })}
                                        contents={[
                                            <$ActionButton key="p.Usuario.Home.actionButton2"
                                                $widgetId="p.Usuario.Home.actionButton2"
                                                buttonId={"p.Usuario.Home.actionButton2"}
                                                class={"mx-name-actionButton2"}
                                                renderType={"button"}
                                                buttonClass={"btn-default"}
                                                caption={ExpressionProperty({
                                                    "expression": { "expr": { "type": "literal", "value": "Lista de Usuário" }, "args": {} }
                                                })}
                                                tooltip={TextProperty({
                                                    "value": ""
                                                })}
                                                icon={WebIconProperty({
                                                    "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-list-bullets" }
                                                })}
                                                action={ActionProperty({
                                                    "action": { "type": "openPage", "argMap": {}, "config": { "name": "Usuario/TodosUsuario_Page.page.xml", "location": "content", "allowedRoles": [ "Administrator" ] }, "disabledDuringExecution": true },
                                                    "abortOnServerValidation": true
                                                })} />
                                        ]} />,
                                    <$ConditionalVisibilityWrapper key="p.Usuario.Home.actionButton1$visibility"
                                        $widgetId="p.Usuario.Home.actionButton1$visibility"
                                        visible={ExpressionProperty({
                                            "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [ { "type": "literal", "value": "Administrator" } ] }, "args": {} }
                                        })}
                                        contents={[
                                            <$ActionButton key="p.Usuario.Home.actionButton1"
                                                $widgetId="p.Usuario.Home.actionButton1"
                                                buttonId={"p.Usuario.Home.actionButton1"}
                                                class={"mx-name-actionButton1"}
                                                renderType={"button"}
                                                buttonClass={"btn-default"}
                                                caption={ExpressionProperty({
                                                    "expression": { "expr": { "type": "literal", "value": "Cadastro de Usuário" }, "args": {} }
                                                })}
                                                tooltip={TextProperty({
                                                    "value": ""
                                                })}
                                                icon={WebIconProperty({
                                                    "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-add-circle" }
                                                })}
                                                action={ActionProperty({
                                                    "action": { "type": "callMicroflow", "argMap": {}, "config": { "operationId": "xk+Eb1fz3VyHlp5b5bPe/w", "validate": "view", "allowedRoles": [ "Administrator" ] }, "disabledDuringExecution": true },
                                                    "abortOnServerValidation": true
                                                })} />
                                        ]} />
                                ]}
                                ariaHidden={false} />
                        ]} />
                ]} />
        ]} />
]}</PageFragment>);

export const title = t([
    "Seja Bem vindo!"
]);

export const classes = "layout-atlas layout-atlas-responsive-default";

export const autofocus = "off";
export const style = {};
export const parameters = {};
export const content = { ...parentContent,
    "Atlas_Core.Atlas_Default.Main": region$Main,
};
