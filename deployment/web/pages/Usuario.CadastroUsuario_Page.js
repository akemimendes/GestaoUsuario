import { createElement } from "react";
const React = { createElement };

import { PageFragment } from "mendix/PageFragment";
import { ActionProperty } from "mendix/ActionProperty";
import { AssociationObjectProperty } from "mendix/AssociationObjectProperty";
import { AttributeProperty } from "mendix/AttributeProperty";
import { DerivedUniqueIdProperty } from "mendix/DerivedUniqueIdProperty";
import { ExpressionProperty } from "mendix/ExpressionProperty";
import { TextProperty } from "mendix/TextProperty";
import { ValidationProperty } from "mendix/ValidationProperty";

import { ActionButton } from "mendix/widgets/web/ActionButton";
import { ConditionalVisibilityWrapper } from "mendix/widgets/web/ConditionalVisibilityWrapper";
import { Container } from "mendix/widgets/web/Container";
import { DataView } from "mendix/widgets/web/DataView";
import { Div } from "mendix/widgets/web/Div";
import { FormGroup } from "mendix/widgets/web/FormGroup";
import { TextBox } from "mendix/widgets/web/TextBox";
import { Title } from "mendix/widgets/web/Title";
import { addEnumerations, asPluginWidgets, t } from "mendix";

import { content as parentContent } from "../layouts/Atlas_Core.Atlas_Default.js";

const { $Container, $Title, $Div, $DataView, $FormGroup, $TextBox, $ConditionalVisibilityWrapper, $ActionButton } = asPluginWidgets({ Container, Title, Div, DataView, FormGroup, TextBox, ConditionalVisibilityWrapper, ActionButton });

const region$Main = (historyId) => (<PageFragment renderKey={historyId}>{[
    <$Container key="p.Usuario.CadastroUsuario_Page.container1"
        $widgetId="p.Usuario.CadastroUsuario_Page.container1"
        class={"mx-name-container1 h-100 flex-row flex-items-auto"}
        style={{
            "--flex-gap": "var(--none)"
        }}
        renderMode={"div"}
        content={[
            <$Container key="p.Usuario.CadastroUsuario_Page.container2"
                $widgetId="p.Usuario.CadastroUsuario_Page.container2"
                class={"mx-name-container2 spacing-inner-top-large spacing-inner-right-large spacing-inner-bottom-large spacing-inner-left-large flex-column align-y-center"}
                renderMode={"main"}
                content={[
                    <$Title key="p.Usuario.CadastroUsuario_Page.pageTitle1"
                        $widgetId="p.Usuario.CadastroUsuario_Page.pageTitle1"
                        class={"mx-name-pageTitle1"}
                        caption={ExpressionProperty({
                            "expression": { "expr": { "type": "variable", "variable": "pageTitle" }, "args": {} }
                        })} />,
                    <$Div key="p.Usuario.CadastroUsuario_Page.layoutGrid1"
                        $widgetId="p.Usuario.CadastroUsuario_Page.layoutGrid1"
                        class={"mx-name-layoutGrid1 mx-layoutgrid mx-layoutgrid-fluid container-fluid"}
                        content={[
                            <$Div key="p.Usuario.CadastroUsuario_Page.layoutGrid1$row0"
                                $widgetId="p.Usuario.CadastroUsuario_Page.layoutGrid1$row0"
                                class={"row"}
                                content={[
                                    <$Div key="p.Usuario.CadastroUsuario_Page.layoutGrid1$row0$column0"
                                        $widgetId="p.Usuario.CadastroUsuario_Page.layoutGrid1$row0$column0"
                                        class={"col-lg col-md col"}
                                        content={[
                                            <$DataView key="p.Usuario.CadastroUsuario_Page.dataView1"
                                                $widgetId="p.Usuario.CadastroUsuario_Page.dataView1"
                                                class={"mx-name-dataView1 form-horizontal"}
                                                object={AssociationObjectProperty({
                                                    "dataSourceId": "p.18",
                                                    "scope": "$Usuario",
                                                    "editable": true
                                                })}
                                                emptyMessage={TextProperty({
                                                    "value": ""
                                                })}
                                                body={[
                                                    <$FormGroup key="p.Usuario.CadastroUsuario_Page.txtEmail$formGroup"
                                                        $widgetId="p.Usuario.CadastroUsuario_Page.txtEmail$formGroup"
                                                        class={"mx-name-txtEmail mx-textbox"}
                                                        control={[
                                                            <$TextBox key="p.Usuario.CadastroUsuario_Page.txtEmail"
                                                                $widgetId="p.Usuario.CadastroUsuario_Page.txtEmail"
                                                                inputValue={AttributeProperty({
                                                                    "scope": "$Usuario",
                                                                    "path": "",
                                                                    "entity": "Usuario.Usuario",
                                                                    "attribute": "email",
                                                                    "onChange": { "type": "doNothing", "argMap": {}, "config": {}, "disabledDuringExecution": false },
                                                                    "isList": false,
                                                                    "validation": null,
                                                                    "formatting": { }
                                                                })}
                                                                isPassword={false}
                                                                placeholder={ExpressionProperty({
                                                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                })}
                                                                mask={""}
                                                                readOnlyStyle={"control"}
                                                                maxLength={110}
                                                                autocomplete={"on"}
                                                                submitWhileEditing={false}
                                                                submitDelay={300}
                                                                id={DerivedUniqueIdProperty({
                                                                    "widgetId": "p.Usuario.CadastroUsuario_Page.txtEmail"
                                                                })} />
                                                        ]}
                                                        caption={ExpressionProperty({
                                                            "expression": { "expr": { "type": "literal", "value": "Email: " }, "args": {} }
                                                        })}
                                                        labelFor={DerivedUniqueIdProperty({
                                                            "widgetId": "p.Usuario.CadastroUsuario_Page.txtEmail"
                                                        })}
                                                        width={3}
                                                        orientation={"horizontal"}
                                                        hasError={ValidationProperty({
                                                            "inputWidgetId": "p.Usuario.CadastroUsuario_Page.txtEmail"
                                                        })} />,
                                                    <$FormGroup key="p.Usuario.CadastroUsuario_Page.txtSenha$formGroup"
                                                        $widgetId="p.Usuario.CadastroUsuario_Page.txtSenha$formGroup"
                                                        class={"mx-name-txtSenha mx-textbox"}
                                                        control={[
                                                            <$TextBox key="p.Usuario.CadastroUsuario_Page.txtSenha"
                                                                $widgetId="p.Usuario.CadastroUsuario_Page.txtSenha"
                                                                inputValue={AttributeProperty({
                                                                    "scope": "$Usuario",
                                                                    "path": "",
                                                                    "entity": "Usuario.Usuario",
                                                                    "attribute": "senha",
                                                                    "onChange": { "type": "doNothing", "argMap": {}, "config": {}, "disabledDuringExecution": false },
                                                                    "isList": false,
                                                                    "validation": null,
                                                                    "formatting": { }
                                                                })}
                                                                isPassword={true}
                                                                placeholder={ExpressionProperty({
                                                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                })}
                                                                mask={""}
                                                                readOnlyStyle={"control"}
                                                                autocomplete={"on"}
                                                                submitWhileEditing={false}
                                                                submitDelay={300}
                                                                id={DerivedUniqueIdProperty({
                                                                    "widgetId": "p.Usuario.CadastroUsuario_Page.txtSenha"
                                                                })} />
                                                        ]}
                                                        caption={ExpressionProperty({
                                                            "expression": { "expr": { "type": "literal", "value": "Senha: " }, "args": {} }
                                                        })}
                                                        labelFor={DerivedUniqueIdProperty({
                                                            "widgetId": "p.Usuario.CadastroUsuario_Page.txtSenha"
                                                        })}
                                                        width={3}
                                                        orientation={"horizontal"}
                                                        hasError={ValidationProperty({
                                                            "inputWidgetId": "p.Usuario.CadastroUsuario_Page.txtSenha"
                                                        })} />
                                                ]}
                                                hideFooter={false}
                                                footer={[
                                                    <$ConditionalVisibilityWrapper key="p.Usuario.CadastroUsuario_Page.btnSalvar$visibility"
                                                        $widgetId="p.Usuario.CadastroUsuario_Page.btnSalvar$visibility"
                                                        visible={ExpressionProperty({
                                                            "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [ { "type": "literal", "value": "Administrator" } ] }, "args": {} }
                                                        })}
                                                        contents={[
                                                            <$ActionButton key="p.Usuario.CadastroUsuario_Page.btnSalvar"
                                                                $widgetId="p.Usuario.CadastroUsuario_Page.btnSalvar"
                                                                buttonId={"p.Usuario.CadastroUsuario_Page.btnSalvar"}
                                                                class={"mx-name-btnSalvar btn-block"}
                                                                renderType={"button"}
                                                                buttonClass={"btn-success"}
                                                                caption={ExpressionProperty({
                                                                    "expression": { "expr": { "type": "literal", "value": "Salvar" }, "args": {} }
                                                                })}
                                                                tooltip={TextProperty({
                                                                    "value": ""
                                                                })}
                                                                action={ActionProperty({
                                                                    "action": { "type": "callMicroflow", "argMap": { "usuario": { "widget": "$Usuario", "source": "object" } }, "config": { "operationId": "J+uBFmrvJl6X970mfOmUSA", "validate": "view", "allowedRoles": [ "Administrator" ] }, "disabledDuringExecution": true },
                                                                    "abortOnServerValidation": true
                                                                })} />
                                                        ]} />
                                                ]} />,
                                            <$ConditionalVisibilityWrapper key="p.Usuario.CadastroUsuario_Page.btnCancelar$visibility"
                                                $widgetId="p.Usuario.CadastroUsuario_Page.btnCancelar$visibility"
                                                visible={ExpressionProperty({
                                                    "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [ { "type": "literal", "value": "Administrator" } ] }, "args": {} }
                                                })}
                                                contents={[
                                                    <$ActionButton key="p.Usuario.CadastroUsuario_Page.btnCancelar"
                                                        $widgetId="p.Usuario.CadastroUsuario_Page.btnCancelar"
                                                        buttonId={"p.Usuario.CadastroUsuario_Page.btnCancelar"}
                                                        class={"mx-name-btnCancelar btn-block"}
                                                        renderType={"button"}
                                                        buttonClass={"btn-danger"}
                                                        caption={ExpressionProperty({
                                                            "expression": { "expr": { "type": "literal", "value": "Cancelar" }, "args": {} }
                                                        })}
                                                        tooltip={TextProperty({
                                                            "value": ""
                                                        })}
                                                        action={ActionProperty({
                                                            "action": { "type": "openPage", "argMap": {}, "config": { "name": "Usuario/Home.page.xml", "location": "content", "allowedRoles": [ "Administrator" ] }, "disabledDuringExecution": true },
                                                            "abortOnServerValidation": true
                                                        })} />
                                                ]} />
                                        ]} />
                                ]} />
                        ]} />
                ]}
                ariaHidden={false} />
        ]}
        ariaHidden={false} />
]}</PageFragment>);

export const title = t([
    "Cadastro de Usuário"
]);

export const classes = "layout-atlas layout-atlas-responsive-default";

export const autofocus = "off";
export const style = {};
export const parameters = {
  "$Usuario": {
    "kind": "object"
  }
};
export const content = { ...parentContent,
    "Atlas_Core.Atlas_Default.Main": region$Main,
};
