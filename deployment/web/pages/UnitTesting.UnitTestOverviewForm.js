import { createElement } from "react";
const React = { createElement };

import { PageFragment } from "mendix/PageFragment";
import { ActionProperty } from "mendix/ActionProperty";
import { AssociationObjectProperty } from "mendix/AssociationObjectProperty";
import { AttributeProperty } from "mendix/AttributeProperty";
import { DatabaseObjectListProperty } from "mendix/DatabaseObjectListProperty";
import { DerivedUniqueIdProperty } from "mendix/DerivedUniqueIdProperty";
import { DynamicClassProperty } from "mendix/DynamicClassProperty";
import { ExpressionProperty } from "mendix/ExpressionProperty";
import { ListActionProperty } from "mendix/ListActionProperty";
import { MicroflowObjectProperty } from "mendix/MicroflowObjectProperty";
import { TemplatedWidgetProperty } from "mendix/TemplatedWidgetProperty";
import { TextProperty } from "mendix/TextProperty";
import { ValidationProperty } from "mendix/ValidationProperty";
import { WebIconProperty } from "mendix/WebIconProperty";
import { WebStaticImageProperty } from "mendix/WebStaticImageProperty";

import * as AccordionWidgetModule from "C:/Users/viver colégio e curs/Mendix/CadastroUsuario_2/deployment/web/widgets/com/mendix/widget/web/accordion/Accordion.mjs";
const Accordion = Object.getOwnPropertyDescriptor(AccordionWidgetModule, "Accordion")?.value || Object.getOwnPropertyDescriptor(AccordionWidgetModule, "default")?.value;   
import "C:/Users/viver colégio e curs/Mendix/CadastroUsuario_2/deployment/web/widgets/com/mendix/widget/web/accordion/Accordion.css";
import { ActionButton } from "mendix/widgets/web/ActionButton";
import { CheckBox } from "mendix/widgets/web/CheckBox";
import { ConditionalVisibilityWrapper } from "mendix/widgets/web/ConditionalVisibilityWrapper";
import { Container } from "mendix/widgets/web/Container";
import { DataView } from "mendix/widgets/web/DataView";
import { Div } from "mendix/widgets/web/Div";
import { FormGroup } from "mendix/widgets/web/FormGroup";
import { Fragment } from "mendix/widgets/web/Fragment";
import * as ImageWidgetModule from "C:/Users/viver colégio e curs/Mendix/CadastroUsuario_2/deployment/web/widgets/com/mendix/widget/web/image/Image.mjs";
const Image = Object.getOwnPropertyDescriptor(ImageWidgetModule, "Image")?.value || Object.getOwnPropertyDescriptor(ImageWidgetModule, "default")?.value;   
import "C:/Users/viver colégio e curs/Mendix/CadastroUsuario_2/deployment/web/widgets/com/mendix/widget/web/image/Image.css";
import { ListView } from "mendix/widgets/web/ListView";
import { Text } from "mendix/widgets/web/Text";
import * as TreeNodeWidgetModule from "C:/Users/viver colégio e curs/Mendix/CadastroUsuario_2/deployment/web/widgets/com/mendix/widget/web/treenode/TreeNode.mjs";
const TreeNode = Object.getOwnPropertyDescriptor(TreeNodeWidgetModule, "TreeNode")?.value || Object.getOwnPropertyDescriptor(TreeNodeWidgetModule, "default")?.value;   
import { addEnumerations, asPluginWidgets, t } from "mendix";

import { content as parentContent } from "../layouts/Atlas_Core.Atlas_Default.js";
import { ACT_ExceptionActivity_StackTrace_Copy } from "../nanoflows/UnitTesting.ACT_ExceptionActivity_StackTrace_Copy.js";

const { $Fragment, $Div, $DataView, $ConditionalVisibilityWrapper, $Container, $Text, $ActionButton, $Image, $TreeNode, $ListView, $FormGroup, $CheckBox, $Accordion } = asPluginWidgets({ Fragment, Div, DataView, ConditionalVisibilityWrapper, Container, Text, ActionButton, Image, TreeNode, ListView, FormGroup, CheckBox, Accordion });

addEnumerations({
    "UnitTesting.ENUM_UnitTestResult": [
        [
            "_1_Running",
            t([
                "Running"
            ])
        ],
        [
            "_2_Failed",
            t([
                "Failed"
            ])
        ],
        [
            "_3_Success",
            t([
                "Success"
            ])
        ]
    ]
});

const region$Main = (historyId) => (<PageFragment renderKey={historyId}>{[
    <$Fragment key="p.UnitTesting.UnitTestOverviewForm.snippetCallWidget1"
        $widgetId="p.UnitTesting.UnitTestOverviewForm.snippetCallWidget1"
        content={[
            <$Div key="p.UnitTesting.UnitTestOverview.layoutGrid2"
                $widgetId="p.UnitTesting.UnitTestOverview.layoutGrid2"
                class={"mx-name-layoutGrid2 mx-layoutgrid mx-layoutgrid-fluid container-fluid mx-unit-test-grid-full-height"}
                content={[
                    <$Div key="p.UnitTesting.UnitTestOverviewForm.layoutGrid2$row0"
                        $widgetId="p.UnitTesting.UnitTestOverviewForm.layoutGrid2$row0"
                        class={"row"}
                        content={[
                            <$Div key="p.UnitTesting.UnitTestOverviewForm.layoutGrid2$row0$column0"
                                $widgetId="p.UnitTesting.UnitTestOverviewForm.layoutGrid2$row0$column0"
                                class={"col-lg col-md col"}
                                content={[
                                    <$DataView key="p.UnitTesting.UnitTestOverview.unitTestView"
                                        $widgetId="p.UnitTesting.UnitTestOverview.unitTestView"
                                        class={"mx-name-unitTestView form-vertical"}
                                        object={MicroflowObjectProperty({
                                            "dataSourceId": "p.58",
                                            "editable": true,
                                            "operationId": "wINZxNU6M1ilwkBn6Y+f1Q",
                                            "argMap": {}
                                        })}
                                        emptyMessage={TextProperty({
                                            "value": ""
                                        })}
                                        body={[
                                            <$ConditionalVisibilityWrapper key="p.UnitTesting.UnitTestOverview.container20$visibility"
                                                $widgetId="p.UnitTesting.UnitTestOverview.container20$visibility"
                                                visible={ExpressionProperty({
                                                    "expression": { "expr": { "type": "function", "name": "not", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "IsEnabled" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                })}
                                                contents={[
                                                    <$Container key="p.UnitTesting.UnitTestOverview.container20"
                                                        $widgetId="p.UnitTesting.UnitTestOverview.container20"
                                                        class={"mx-name-container20 alert alert-default spacing-inner-top-medium spacing-outer-bottom-medium spacing-inner-left-medium spacing-inner-right-medium"}
                                                        renderMode={"div"}
                                                        content={[
                                                            <$Div key="p.UnitTesting.UnitTestOverview.layoutGrid3"
                                                                $widgetId="p.UnitTesting.UnitTestOverview.layoutGrid3"
                                                                class={"mx-name-layoutGrid3 mx-layoutgrid mx-layoutgrid-fluid"}
                                                                content={[
                                                                    <$Div key="p.UnitTesting.UnitTestOverviewForm.layoutGrid3$row0"
                                                                        $widgetId="p.UnitTesting.UnitTestOverviewForm.layoutGrid3$row0"
                                                                        class={"row"}
                                                                        content={[
                                                                            <$Div key="p.UnitTesting.UnitTestOverviewForm.layoutGrid3$row0$column0"
                                                                                $widgetId="p.UnitTesting.UnitTestOverviewForm.layoutGrid3$row0$column0"
                                                                                class={"col-lg col-md col align-self-center"}
                                                                                content={[
                                                                                    <$Text key="p.UnitTesting.UnitTestOverview.text27"
                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.text27"
                                                                                        class={"mx-name-text27 alert-title text-bold spacing-outer-bottom-none"}
                                                                                        caption={ExpressionProperty({
                                                                                            "expression": { "expr": { "type": "literal", "value": "Unit Testing module disabled" }, "args": {} }
                                                                                        })}
                                                                                        renderMode={"h5"} />,
                                                                                    <$Container key="p.UnitTesting.UnitTestOverview.container6"
                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.container6"
                                                                                        class={"mx-name-container6"}
                                                                                        renderMode={"div"}
                                                                                        content={[
                                                                                            <$Text key="p.UnitTesting.UnitTestOverview.text30"
                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.text30"
                                                                                                class={"mx-name-text30 alert-description d-inline spacing-outer-bottom-none"}
                                                                                                caption={ExpressionProperty({
                                                                                                    "expression": { "expr": { "type": "literal", "value": "The Unit Testing module is (by default) disabled on this environment. For more information about how to enable it, see the " }, "args": {} }
                                                                                                })}
                                                                                                renderMode={"p"} />,
                                                                                            <$ActionButton key="p.UnitTesting.UnitTestOverview.actionButton12"
                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.actionButton12"
                                                                                                buttonId={"p.UnitTesting.UnitTestOverview.actionButton12"}
                                                                                                class={"mx-name-actionButton12 d-inline"}
                                                                                                renderType={"link"}
                                                                                                role={"button"}
                                                                                                buttonClass={"btn-default"}
                                                                                                caption={ExpressionProperty({
                                                                                                    "expression": { "expr": { "type": "literal", "value": "documentation" }, "args": {} }
                                                                                                })}
                                                                                                tooltip={TextProperty({
                                                                                                    "value": ""
                                                                                                })}
                                                                                                action={ActionProperty({
                                                                                                    "action": { "type": "openLink", "argMap": {}, "config": { "schema": "web", "address": "https://docs.mendix.com/appstore/modules/unit-testing/#configuration" }, "disabledDuringExecution": true },
                                                                                                    "abortOnServerValidation": true
                                                                                                })} />
                                                                                        ]}
                                                                                        ariaHidden={false} />
                                                                                ]} />
                                                                        ]} />
                                                                ]} />
                                                        ]}
                                                        ariaHidden={false} />
                                                ]} />,
                                            <$ConditionalVisibilityWrapper key="p.UnitTesting.UnitTestOverview.container22$visibility"
                                                $widgetId="p.UnitTesting.UnitTestOverview.container22$visibility"
                                                visible={ExpressionProperty({
                                                    "expression": { "expr": { "type": "conditional", "condition": { "type": "variable", "variable": "currentObject", "path": "IsEnabled" }, "then": { "type": "function", "name": "not", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "IsInitialized" } ] }, "else": { "type": "literal", "value": false } }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                })}
                                                contents={[
                                                    <$Container key="p.UnitTesting.UnitTestOverview.container22"
                                                        $widgetId="p.UnitTesting.UnitTestOverview.container22"
                                                        class={"mx-name-container22 alert alert-warning spacing-inner-top-medium spacing-outer-bottom-medium spacing-inner-left-medium spacing-inner-right-medium"}
                                                        renderMode={"div"}
                                                        content={[
                                                            <$Div key="p.UnitTesting.UnitTestOverview.layoutGrid4"
                                                                $widgetId="p.UnitTesting.UnitTestOverview.layoutGrid4"
                                                                class={"mx-name-layoutGrid4 mx-layoutgrid mx-layoutgrid-fluid"}
                                                                content={[
                                                                    <$Div key="p.UnitTesting.UnitTestOverviewForm.layoutGrid4$row0"
                                                                        $widgetId="p.UnitTesting.UnitTestOverviewForm.layoutGrid4$row0"
                                                                        class={"row"}
                                                                        content={[
                                                                            <$Div key="p.UnitTesting.UnitTestOverviewForm.layoutGrid4$row0$column0"
                                                                                $widgetId="p.UnitTesting.UnitTestOverviewForm.layoutGrid4$row0$column0"
                                                                                class={"col-lg col-md col align-self-center"}
                                                                                content={[
                                                                                    <$Text key="p.UnitTesting.UnitTestOverview.text28"
                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.text28"
                                                                                        class={"mx-name-text28 alert-title text-bold spacing-outer-bottom-none"}
                                                                                        caption={ExpressionProperty({
                                                                                            "expression": { "expr": { "type": "literal", "value": "After start-up microflow not configured" }, "args": {} }
                                                                                        })}
                                                                                        renderMode={"h5"} />,
                                                                                    <$Container key="p.UnitTesting.UnitTestOverview.container19"
                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.container19"
                                                                                        class={"mx-name-container19"}
                                                                                        renderMode={"div"}
                                                                                        content={[
                                                                                            <$Text key="p.UnitTesting.UnitTestOverview.text31"
                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.text31"
                                                                                                class={"mx-name-text31 alert-description d-inline spacing-outer-bottom-none"}
                                                                                                caption={ExpressionProperty({
                                                                                                    "expression": { "expr": { "type": "literal", "value": "The after start-up microflow of the Unit Testing module is required to discover unit tests. For more information about how to enable it, see the " }, "args": {} }
                                                                                                })}
                                                                                                renderMode={"p"} />,
                                                                                            <$ActionButton key="p.UnitTesting.UnitTestOverview.actionButton17"
                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.actionButton17"
                                                                                                buttonId={"p.UnitTesting.UnitTestOverview.actionButton17"}
                                                                                                class={"mx-name-actionButton17 d-inline"}
                                                                                                renderType={"link"}
                                                                                                role={"button"}
                                                                                                buttonClass={"btn-default"}
                                                                                                caption={ExpressionProperty({
                                                                                                    "expression": { "expr": { "type": "literal", "value": "documentation" }, "args": {} }
                                                                                                })}
                                                                                                tooltip={TextProperty({
                                                                                                    "value": ""
                                                                                                })}
                                                                                                action={ActionProperty({
                                                                                                    "action": { "type": "openLink", "argMap": {}, "config": { "schema": "web", "address": "https://docs.mendix.com/appstore/modules/unit-testing/#configuration" }, "disabledDuringExecution": true },
                                                                                                    "abortOnServerValidation": true
                                                                                                })} />
                                                                                        ]}
                                                                                        ariaHidden={false} />
                                                                                ]} />
                                                                        ]} />
                                                                ]} />
                                                        ]}
                                                        ariaHidden={false} />
                                                ]} />,
                                            <$ConditionalVisibilityWrapper key="p.UnitTesting.UnitTestOverview.layoutGrid1$visibility"
                                                $widgetId="p.UnitTesting.UnitTestOverview.layoutGrid1$visibility"
                                                visible={ExpressionProperty({
                                                    "expression": { "expr": { "type": "conditional", "condition": { "type": "variable", "variable": "currentObject", "path": "IsEnabled" }, "then": { "type": "variable", "variable": "currentObject", "path": "IsInitialized" }, "else": { "type": "literal", "value": false } }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                })}
                                                contents={[
                                                    <$Div key="p.UnitTesting.UnitTestOverview.layoutGrid1"
                                                        $widgetId="p.UnitTesting.UnitTestOverview.layoutGrid1"
                                                        class={"mx-name-layoutGrid1 mx-layoutgrid mx-layoutgrid-fluid mx-unit-test-master-detail mx-unit-test-grid-full-height"}
                                                        content={[
                                                            <$Div key="p.UnitTesting.UnitTestOverviewForm.layoutGrid1$row0"
                                                                $widgetId="p.UnitTesting.UnitTestOverviewForm.layoutGrid1$row0"
                                                                class={"row"}
                                                                content={[
                                                                    <$Div key="p.UnitTesting.UnitTestOverviewForm.layoutGrid1$row0$column0"
                                                                        $widgetId="p.UnitTesting.UnitTestOverviewForm.layoutGrid1$row0$column0"
                                                                        class={"col-lg-4 col-md-5 col-12"}
                                                                        content={[
                                                                            <$Container key="p.UnitTesting.UnitTestOverview.container13"
                                                                                $widgetId="p.UnitTesting.UnitTestOverview.container13"
                                                                                class={"mx-name-container13 mx-unit-test-sticky-header"}
                                                                                renderMode={"div"}
                                                                                content={[
                                                                                    <$Container key="p.UnitTesting.UnitTestOverview.container2"
                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.container2"
                                                                                        class={"mx-name-container2 border-bottom spacing-outer-bottom-medium"}
                                                                                        renderMode={"div"}
                                                                                        content={[
                                                                                            <$Container key="p.UnitTesting.UnitTestOverview.container8"
                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.container8"
                                                                                                class={"mx-name-container8 mx-unit-test-button-container-gap spacing-outer-bottom row-left"}
                                                                                                renderMode={"div"}
                                                                                                content={[
                                                                                                    <$ConditionalVisibilityWrapper key="p.UnitTesting.UnitTestOverview.microflowButton3$visibility"
                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.microflowButton3$visibility"
                                                                                                        visible={ExpressionProperty({
                                                                                                            "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [ { "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" } ] }, "args": {} }
                                                                                                        })}
                                                                                                        contents={[
                                                                                                            <$ActionButton key="p.UnitTesting.UnitTestOverview.microflowButton3"
                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.microflowButton3"
                                                                                                                buttonId={"p.UnitTesting.UnitTestOverview.microflowButton3"}
                                                                                                                class={DynamicClassProperty({
                                                                                                                    "staticClasses": "mx-name-microflowButton3 spacing-outer-bottom",
                                                                                                                    "dynamicClasses": { "expr": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "IsEnabled" }, { "type": "literal", "value": false } ] }, "then": { "type": "literal", "value": "disabled" }, "else": { "type": "literal", "value": "" } }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                                                })}
                                                                                                                renderType={"button"}
                                                                                                                buttonClass={"btn-primary"}
                                                                                                                caption={ExpressionProperty({
                                                                                                                    "expression": { "expr": { "type": "literal", "value": "Run all tests" }, "args": {} }
                                                                                                                })}
                                                                                                                tooltip={TextProperty({
                                                                                                                    "value": ""
                                                                                                                })}
                                                                                                                icon={WebIconProperty({
                                                                                                                    "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-arrows-retweet" }
                                                                                                                })}
                                                                                                                action={ActionProperty({
                                                                                                                    "action": { "type": "callMicroflow", "argMap": { "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "yZ6VQNsELFyHib+YsjSwVA", "progress": { "message": t([ "Executing all tests..." ]), "modal": true }, "validate": "view", "allowedRoles": [ "Administrator", "User" ] }, "disabledDuringExecution": true },
                                                                                                                    "abortOnServerValidation": true
                                                                                                                })} />
                                                                                                        ]} />,
                                                                                                    <$ConditionalVisibilityWrapper key="p.UnitTesting.UnitTestOverview.actionButton5$visibility"
                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.actionButton5$visibility"
                                                                                                        visible={ExpressionProperty({
                                                                                                            "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [ { "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" } ] }, "args": {} }
                                                                                                        })}
                                                                                                        contents={[
                                                                                                            <$ActionButton key="p.UnitTesting.UnitTestOverview.actionButton5"
                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.actionButton5"
                                                                                                                buttonId={"p.UnitTesting.UnitTestOverview.actionButton5"}
                                                                                                                class={"mx-name-actionButton5 btn-bordered btn-primary spacing-outer-bottom"}
                                                                                                                renderType={"button"}
                                                                                                                buttonClass={"btn-default"}
                                                                                                                caption={ExpressionProperty({
                                                                                                                    "expression": { "expr": { "type": "literal", "value": "Reset all tests" }, "args": {} }
                                                                                                                })}
                                                                                                                tooltip={TextProperty({
                                                                                                                    "value": ""
                                                                                                                })}
                                                                                                                icon={WebIconProperty({
                                                                                                                    "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-repeat" }
                                                                                                                })}
                                                                                                                action={ActionProperty({
                                                                                                                    "action": { "type": "callMicroflow", "argMap": { "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "pPyEL8Gn71a0V4jOHG0QYw", "validate": "view", "allowedRoles": [ "Administrator", "User" ] }, "disabledDuringExecution": false },
                                                                                                                    "abortOnServerValidation": true
                                                                                                                })} />
                                                                                                        ]} />
                                                                                                ]}
                                                                                                ariaHidden={false} />
                                                                                        ]}
                                                                                        ariaHidden={false} />,
                                                                                    <$Container key="p.UnitTesting.UnitTestOverview.container9"
                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.container9"
                                                                                        class={"mx-name-container9 mx-unit-test-default-container-gap row-left"}
                                                                                        renderMode={"div"}
                                                                                        content={[
                                                                                            <$Image key="p.UnitTesting.UnitTestOverview.image1"
                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.image1"
                                                                                                datasource={"image"}
                                                                                                imageObject={WebStaticImageProperty({
                                                                                                    "image": { "uri": "img/UnitTesting$Images$Filter.png" }
                                                                                                })}
                                                                                                imageUrl={ExpressionProperty({
                                                                                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                })}
                                                                                                isBackgroundImage={false}
                                                                                                onClickType={"action"}
                                                                                                alternativeText={ExpressionProperty({
                                                                                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                })}
                                                                                                widthUnit={"auto"}
                                                                                                width={100}
                                                                                                heightUnit={"auto"}
                                                                                                height={100}
                                                                                                iconSize={14}
                                                                                                displayAs={"fullImage"}
                                                                                                responsive={true}
                                                                                                minHeightUnit={"none"}
                                                                                                minHeight={0}
                                                                                                maxHeightUnit={"none"}
                                                                                                maxHeight={0}
                                                                                                class={"mx-name-image1 mx-unit-test-icon"} />,
                                                                                            <$Text key="p.UnitTesting.UnitTestOverview.text18"
                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.text18"
                                                                                                class={"mx-name-text18 mx-unit-test-filter-text"}
                                                                                                caption={ExpressionProperty({
                                                                                                    "expression": { "expr": { "type": "function", "name": "+", "parameters": [ { "type": "function", "name": "_format", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "TestCount" }, { "type": "literal", "value": "{}" } ] }, { "type": "literal", "value": " tests: " } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                                })}
                                                                                                renderMode={"span"} />,
                                                                                            <$Container key="p.UnitTesting.UnitTestOverview.container12"
                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.container12"
                                                                                                class={"mx-name-container12 mx-unit-test-filter-container mx-unit-test-filter-container-full"}
                                                                                                renderMode={"div"}
                                                                                                content={[
                                                                                                    <$Container key="p.UnitTesting.UnitTestOverview.container29"
                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.container29"
                                                                                                        class={"mx-name-container29 mx-unit-test-button-container-gap spacing-outer-left row-left"}
                                                                                                        renderMode={"div"}
                                                                                                        content={[
                                                                                                            <$ConditionalVisibilityWrapper key="p.UnitTesting.UnitTestOverview.actionButton2$visibility"
                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.actionButton2$visibility"
                                                                                                                visible={ExpressionProperty({
                                                                                                                    "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [ { "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" } ] }, "args": {} }
                                                                                                                })}
                                                                                                                contents={[
                                                                                                                    <$ActionButton key="p.UnitTesting.UnitTestOverview.actionButton2"
                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.actionButton2"
                                                                                                                        buttonId={"p.UnitTesting.UnitTestOverview.actionButton2"}
                                                                                                                        class={DynamicClassProperty({
                                                                                                                            "staticClasses": "mx-name-actionButton2 mx-unit-test-filter-button btn-sm",
                                                                                                                            "dynamicClasses": { "expr": { "type": "conditional", "condition": { "type": "variable", "variable": "currentObject", "path": "ShowPassed" }, "then": { "type": "literal", "value": "mx-unit-test-filter-button-active" }, "else": { "type": "literal", "value": "mx-unit-test-filter-button-default" } }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                                                        })}
                                                                                                                        renderType={"button"}
                                                                                                                        buttonClass={"btn-success"}
                                                                                                                        caption={ExpressionProperty({
                                                                                                                            "expression": { "expr": { "type": "function", "name": "+", "parameters": [ { "type": "function", "name": "_format", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "TestPassedCount" }, { "type": "literal", "value": "{}" } ] }, { "type": "literal", "value": " passed" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                                                        })}
                                                                                                                        tooltip={TextProperty({
                                                                                                                            "value": ""
                                                                                                                        })}
                                                                                                                        icon={WebIconProperty({
                                                                                                                            "icon": { "type": "image", "iconUrl": "img/UnitTesting$Images$Success.png" }
                                                                                                                        })}
                                                                                                                        action={ActionProperty({
                                                                                                                            "action": { "type": "callMicroflow", "argMap": { "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "0Nnmx2uDMVOzWe7qev9ZQA", "validate": "view", "allowedRoles": [ "Administrator", "User" ] }, "disabledDuringExecution": true },
                                                                                                                            "abortOnServerValidation": true
                                                                                                                        })} />
                                                                                                                ]} />,
                                                                                                            <$ConditionalVisibilityWrapper key="p.UnitTesting.UnitTestOverview.actionButton9$visibility"
                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.actionButton9$visibility"
                                                                                                                visible={ExpressionProperty({
                                                                                                                    "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [ { "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" } ] }, "args": {} }
                                                                                                                })}
                                                                                                                contents={[
                                                                                                                    <$ActionButton key="p.UnitTesting.UnitTestOverview.actionButton9"
                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.actionButton9"
                                                                                                                        buttonId={"p.UnitTesting.UnitTestOverview.actionButton9"}
                                                                                                                        class={DynamicClassProperty({
                                                                                                                            "staticClasses": "mx-name-actionButton9 mx-unit-test-filter-button btn-sm",
                                                                                                                            "dynamicClasses": { "expr": { "type": "conditional", "condition": { "type": "variable", "variable": "currentObject", "path": "ShowFailed" }, "then": { "type": "literal", "value": "mx-unit-test-filter-button-active" }, "else": { "type": "literal", "value": "mx-unit-test-filter-button-default" } }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                                                        })}
                                                                                                                        renderType={"button"}
                                                                                                                        buttonClass={"btn-danger"}
                                                                                                                        caption={ExpressionProperty({
                                                                                                                            "expression": { "expr": { "type": "function", "name": "+", "parameters": [ { "type": "function", "name": "_format", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "TestFailedCount" }, { "type": "literal", "value": "{}" } ] }, { "type": "literal", "value": " failed" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                                                        })}
                                                                                                                        tooltip={TextProperty({
                                                                                                                            "value": ""
                                                                                                                        })}
                                                                                                                        icon={WebIconProperty({
                                                                                                                            "icon": { "type": "image", "iconUrl": "img/UnitTesting$Images$Failed.png" }
                                                                                                                        })}
                                                                                                                        action={ActionProperty({
                                                                                                                            "action": { "type": "callMicroflow", "argMap": { "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "n58TSM0pCFqkC4dfP2G8bQ", "validate": "view", "allowedRoles": [ "Administrator", "User" ] }, "disabledDuringExecution": true },
                                                                                                                            "abortOnServerValidation": true
                                                                                                                        })} />
                                                                                                                ]} />,
                                                                                                            <$ConditionalVisibilityWrapper key="p.UnitTesting.UnitTestOverview.actionButton11$visibility"
                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.actionButton11$visibility"
                                                                                                                visible={ExpressionProperty({
                                                                                                                    "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [ { "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" } ] }, "args": {} }
                                                                                                                })}
                                                                                                                contents={[
                                                                                                                    <$ActionButton key="p.UnitTesting.UnitTestOverview.actionButton11"
                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.actionButton11"
                                                                                                                        buttonId={"p.UnitTesting.UnitTestOverview.actionButton11"}
                                                                                                                        class={DynamicClassProperty({
                                                                                                                            "staticClasses": "mx-name-actionButton11 mx-unit-test-filter-button btn-sm",
                                                                                                                            "dynamicClasses": { "expr": { "type": "conditional", "condition": { "type": "variable", "variable": "currentObject", "path": "ShowNotRun" }, "then": { "type": "literal", "value": "mx-unit-test-filter-button-active" }, "else": { "type": "literal", "value": "mx-unit-test-filter-button-default" } }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                                                        })}
                                                                                                                        renderType={"button"}
                                                                                                                        buttonClass={"btn-default"}
                                                                                                                        caption={ExpressionProperty({
                                                                                                                            "expression": { "expr": { "type": "function", "name": "+", "parameters": [ { "type": "function", "name": "toString", "parameters": [ { "type": "function", "name": "-", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "TestCount" }, { "type": "function", "name": "+", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "TestFailedCount" }, { "type": "variable", "variable": "currentObject", "path": "TestPassedCount" } ] } ] } ] }, { "type": "literal", "value": " did not run " } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                                                        })}
                                                                                                                        tooltip={TextProperty({
                                                                                                                            "value": ""
                                                                                                                        })}
                                                                                                                        icon={WebIconProperty({
                                                                                                                            "icon": { "type": "image", "iconUrl": "img/UnitTesting$Images$Empty.png" }
                                                                                                                        })}
                                                                                                                        action={ActionProperty({
                                                                                                                            "action": { "type": "callMicroflow", "argMap": { "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "nKvjSbRANViXl29kz4iLAw", "validate": "view", "allowedRoles": [ "Administrator", "User" ] }, "disabledDuringExecution": true },
                                                                                                                            "abortOnServerValidation": true
                                                                                                                        })} />
                                                                                                                ]} />
                                                                                                        ]}
                                                                                                        ariaHidden={false} />
                                                                                                ]}
                                                                                                ariaHidden={false} />,
                                                                                            <$Container key="p.UnitTesting.UnitTestOverview.container28"
                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.container28"
                                                                                                class={"mx-name-container28 mx-unit-test-filter-container mx-unit-test-filter-container-minimal"}
                                                                                                renderMode={"div"}
                                                                                                content={[
                                                                                                    <$Container key="p.UnitTesting.UnitTestOverview.container25"
                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.container25"
                                                                                                        class={"mx-name-container25 mx-unit-test-button-container-gap spacing-outer-left row-left"}
                                                                                                        renderMode={"div"}
                                                                                                        content={[
                                                                                                            <$ConditionalVisibilityWrapper key="p.UnitTesting.UnitTestOverview.actionButton13$visibility"
                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.actionButton13$visibility"
                                                                                                                visible={ExpressionProperty({
                                                                                                                    "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [ { "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" } ] }, "args": {} }
                                                                                                                })}
                                                                                                                contents={[
                                                                                                                    <$ActionButton key="p.UnitTesting.UnitTestOverview.actionButton13"
                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.actionButton13"
                                                                                                                        buttonId={"p.UnitTesting.UnitTestOverview.actionButton13"}
                                                                                                                        class={DynamicClassProperty({
                                                                                                                            "staticClasses": "mx-name-actionButton13 mx-unit-test-filter-button btn-sm",
                                                                                                                            "dynamicClasses": { "expr": { "type": "conditional", "condition": { "type": "variable", "variable": "currentObject", "path": "ShowPassed" }, "then": { "type": "literal", "value": "mx-unit-test-filter-button-active" }, "else": { "type": "literal", "value": "mx-unit-test-filter-button-default" } }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                                                        })}
                                                                                                                        renderType={"button"}
                                                                                                                        buttonClass={"btn-success"}
                                                                                                                        caption={ExpressionProperty({
                                                                                                                            "expression": { "expr": { "type": "function", "name": "_format", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "TestPassedCount" }, { "type": "literal", "value": "{}" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                                                        })}
                                                                                                                        tooltip={TextProperty({
                                                                                                                            "value": ""
                                                                                                                        })}
                                                                                                                        icon={WebIconProperty({
                                                                                                                            "icon": { "type": "image", "iconUrl": "img/UnitTesting$Images$Success.png" }
                                                                                                                        })}
                                                                                                                        action={ActionProperty({
                                                                                                                            "action": { "type": "callMicroflow", "argMap": { "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "0Nnmx2uDMVOzWe7qev9ZQA", "validate": "view", "allowedRoles": [ "Administrator", "User" ] }, "disabledDuringExecution": true },
                                                                                                                            "abortOnServerValidation": true
                                                                                                                        })} />
                                                                                                                ]} />,
                                                                                                            <$ConditionalVisibilityWrapper key="p.UnitTesting.UnitTestOverview.actionButton15$visibility"
                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.actionButton15$visibility"
                                                                                                                visible={ExpressionProperty({
                                                                                                                    "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [ { "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" } ] }, "args": {} }
                                                                                                                })}
                                                                                                                contents={[
                                                                                                                    <$ActionButton key="p.UnitTesting.UnitTestOverview.actionButton15"
                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.actionButton15"
                                                                                                                        buttonId={"p.UnitTesting.UnitTestOverview.actionButton15"}
                                                                                                                        class={DynamicClassProperty({
                                                                                                                            "staticClasses": "mx-name-actionButton15 mx-unit-test-filter-button btn-sm",
                                                                                                                            "dynamicClasses": { "expr": { "type": "conditional", "condition": { "type": "variable", "variable": "currentObject", "path": "ShowFailed" }, "then": { "type": "literal", "value": "mx-unit-test-filter-button-active" }, "else": { "type": "literal", "value": "mx-unit-test-filter-button-default" } }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                                                        })}
                                                                                                                        renderType={"button"}
                                                                                                                        buttonClass={"btn-danger"}
                                                                                                                        caption={ExpressionProperty({
                                                                                                                            "expression": { "expr": { "type": "function", "name": "_format", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "TestFailedCount" }, { "type": "literal", "value": "{}" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                                                        })}
                                                                                                                        tooltip={TextProperty({
                                                                                                                            "value": ""
                                                                                                                        })}
                                                                                                                        icon={WebIconProperty({
                                                                                                                            "icon": { "type": "image", "iconUrl": "img/UnitTesting$Images$Failed.png" }
                                                                                                                        })}
                                                                                                                        action={ActionProperty({
                                                                                                                            "action": { "type": "callMicroflow", "argMap": { "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "n58TSM0pCFqkC4dfP2G8bQ", "validate": "view", "allowedRoles": [ "Administrator", "User" ] }, "disabledDuringExecution": true },
                                                                                                                            "abortOnServerValidation": true
                                                                                                                        })} />
                                                                                                                ]} />,
                                                                                                            <$ConditionalVisibilityWrapper key="p.UnitTesting.UnitTestOverview.actionButton16$visibility"
                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.actionButton16$visibility"
                                                                                                                visible={ExpressionProperty({
                                                                                                                    "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [ { "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" } ] }, "args": {} }
                                                                                                                })}
                                                                                                                contents={[
                                                                                                                    <$ActionButton key="p.UnitTesting.UnitTestOverview.actionButton16"
                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.actionButton16"
                                                                                                                        buttonId={"p.UnitTesting.UnitTestOverview.actionButton16"}
                                                                                                                        class={DynamicClassProperty({
                                                                                                                            "staticClasses": "mx-name-actionButton16 mx-unit-test-filter-button btn-sm",
                                                                                                                            "dynamicClasses": { "expr": { "type": "conditional", "condition": { "type": "variable", "variable": "currentObject", "path": "ShowNotRun" }, "then": { "type": "literal", "value": "mx-unit-test-filter-button-active" }, "else": { "type": "literal", "value": "mx-unit-test-filter-button-default" } }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                                                        })}
                                                                                                                        renderType={"button"}
                                                                                                                        buttonClass={"btn-default"}
                                                                                                                        caption={ExpressionProperty({
                                                                                                                            "expression": { "expr": { "type": "function", "name": "toString", "parameters": [ { "type": "function", "name": "-", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "TestCount" }, { "type": "function", "name": "+", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "TestFailedCount" }, { "type": "variable", "variable": "currentObject", "path": "TestPassedCount" } ] } ] } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                                                        })}
                                                                                                                        tooltip={TextProperty({
                                                                                                                            "value": ""
                                                                                                                        })}
                                                                                                                        icon={WebIconProperty({
                                                                                                                            "icon": { "type": "image", "iconUrl": "img/UnitTesting$Images$Empty.png" }
                                                                                                                        })}
                                                                                                                        action={ActionProperty({
                                                                                                                            "action": { "type": "callMicroflow", "argMap": { "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "nKvjSbRANViXl29kz4iLAw", "validate": "view", "allowedRoles": [ "Administrator", "User" ] }, "disabledDuringExecution": true },
                                                                                                                            "abortOnServerValidation": true
                                                                                                                        })} />
                                                                                                                ]} />
                                                                                                        ]}
                                                                                                        ariaHidden={false} />
                                                                                                ]}
                                                                                                ariaHidden={false} />
                                                                                        ]}
                                                                                        ariaHidden={false} />
                                                                                ]}
                                                                                ariaHidden={false} />,
                                                                            <$TreeNode key="p.UnitTesting.UnitTestOverview.treeNode1"
                                                                                $widgetId="p.UnitTesting.UnitTestOverview.treeNode1"
                                                                                advancedMode={false}
                                                                                datasource={DatabaseObjectListProperty({
                                                                                    "dataSourceId": "p.20",
                                                                                    "entity": "UnitTesting.TestSuite",
                                                                                    "scope": "p.UnitTesting.UnitTestOverview.unitTestView",
                                                                                    "operationId": "7vVfoRvPKVij5xwmFwwaXg",
                                                                                    "sort": [
                                                                                        [
                                                                                            "Module",
                                                                                            "asc"
                                                                                        ]
                                                                                    ],
                                                                                    "arguments": {
                                                                                        "currentObject$ShowFailed": [
                                                                                            "p.UnitTesting.UnitTestOverview.unitTestView",
                                                                                            "ShowFailed"
                                                                                        ],
                                                                                        "currentObject$ShowPassed": [
                                                                                            "p.UnitTesting.UnitTestOverview.unitTestView",
                                                                                            "ShowPassed"
                                                                                        ],
                                                                                        "currentObject$ShowNotRun": [
                                                                                            "p.UnitTesting.UnitTestOverview.unitTestView",
                                                                                            "ShowNotRun"
                                                                                        ]
                                                                                    },
                                                                                    "constraints": { "type": "relatedEntity", "left": { "type": "attribute", "attribute": "id", "context": "UnitTesting.TestSuite", "attributeType": "ObjectReference" }, "rightEntity": "UnitTesting.UnitTest", "rightEntityAlias": "UnitTesting.UnitTest", "right": { "type": "attribute", "attribute": "UnitTesting.UnitTest_TestSuite", "context": "UnitTesting.UnitTest", "attributeType": "ObjectReference" }, "next": { "type": "function", "name": "or", "parameters": [ { "type": "function", "name": "or", "parameters": [ { "type": "function", "name": "and", "parameters": [ { "type": "variable", "name": "currentObject", "attribute": "ShowFailed" }, { "type": "function", "name": "=", "parameters": [ { "type": "attribute", "attribute": "Result", "context": "UnitTesting.UnitTest", "attributeType": "#UnitTesting.ENUM_UnitTestResult" }, { "type": "literal", "value": "_2_Failed" } ] } ] }, { "type": "function", "name": "and", "parameters": [ { "type": "variable", "name": "currentObject", "attribute": "ShowPassed" }, { "type": "function", "name": "=", "parameters": [ { "type": "attribute", "attribute": "Result", "context": "UnitTesting.UnitTest", "attributeType": "#UnitTesting.ENUM_UnitTestResult" }, { "type": "literal", "value": "_3_Success" } ] } ] } ] }, { "type": "function", "name": "and", "parameters": [ { "type": "variable", "name": "currentObject", "attribute": "ShowNotRun" }, { "type": "function", "name": "=", "parameters": [ { "type": "attribute", "attribute": "Result", "context": "UnitTesting.UnitTest", "attributeType": "#UnitTesting.ENUM_UnitTestResult" }, { "type": "literal", "value": null } ] } ] } ] } }
                                                                                })}
                                                                                headerType={"custom"}
                                                                                openNodeOn={"iconClick"}
                                                                                headerContent={TemplatedWidgetProperty({
                                                                                    "dataSourceId": "p.20",
                                                                                    "editable": false,
                                                                                    "children": () => [
                                                                                        <$Container key="p.UnitTesting.UnitTestOverview.container32"
                                                                                            $widgetId="p.UnitTesting.UnitTestOverview.container32"
                                                                                            class={DynamicClassProperty({
                                                                                                "staticClasses": "mx-name-container32 mx-unit-test-tree-node-item mx-unit-test-tree-node-item-module mx-unit-test-default-container-gap row-left",
                                                                                                "dynamicClasses": { "expr": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "unitTestView", "path": "UnitTesting.UnitTestView_TestSuite" }, { "type": "variable", "variable": "currentObject" } ] }, "then": { "type": "literal", "value": "mx-unit-test-tree-node-item-selected" }, "else": { "type": "literal", "value": "mx-unit-test-tree-node-item-default" } }, "args": { "unitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" }, "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.treeNode1", "source": "object" } } }
                                                                                            })}
                                                                                            renderMode={"div"}
                                                                                            onClick={ActionProperty({
                                                                                                "action": { "type": "callMicroflow", "argMap": { "TestSuite": { "widget": "p.UnitTesting.UnitTestOverview.treeNode1", "source": "object" }, "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "qQ06pUxyv1q5nYU8/SEehw", "validate": "view", "allowedRoles": [ "Administrator", "User" ] }, "disabledDuringExecution": true }
                                                                                            })}
                                                                                            content={[
                                                                                                <$Fragment key="p.UnitTesting.UnitTestOverview.snippetCall3"
                                                                                                    $widgetId="p.UnitTesting.UnitTestOverview.snippetCall3"
                                                                                                    content={[
                                                                                                        <$Fragment key="p.UnitTesting.SNIP_TestSuite_Title.snippetCall1"
                                                                                                            $widgetId="p.UnitTesting.SNIP_TestSuite_Title.snippetCall1"
                                                                                                            content={[
                                                                                                                <$Container key="p.UnitTesting.SNIP_TestSuite_Status.container33"
                                                                                                                    $widgetId="p.UnitTesting.SNIP_TestSuite_Status.container33"
                                                                                                                    class={"mx-name-container33"}
                                                                                                                    renderMode={"div"}
                                                                                                                    content={[
                                                                                                                        <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_TestSuite_Status.image1$visibility"
                                                                                                                            $widgetId="p.UnitTesting.SNIP_TestSuite_Status.image1$visibility"
                                                                                                                            visible={ExpressionProperty({
                                                                                                                                "expression": { "expr": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "TestSuite", "path": "Result" }, { "type": "literal", "value": "_1_Running" } ] }, "then": { "type": "literal", "value": true }, "else": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "TestSuite", "path": "Result" }, { "type": "literal", "value": null } ] } }, "args": { "TestSuite": { "widget": "p.UnitTesting.UnitTestOverview.treeNode1", "source": "object" } } }
                                                                                                                            })}
                                                                                                                            contents={[
                                                                                                                                <$Image key="p.UnitTesting.SNIP_TestSuite_Status.image1"
                                                                                                                                    $widgetId="p.UnitTesting.SNIP_TestSuite_Status.image1"
                                                                                                                                    datasource={"image"}
                                                                                                                                    imageObject={WebStaticImageProperty({
                                                                                                                                        "image": { "uri": "img/UnitTesting$Images$Empty.png" }
                                                                                                                                    })}
                                                                                                                                    imageUrl={ExpressionProperty({
                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                    })}
                                                                                                                                    isBackgroundImage={false}
                                                                                                                                    onClickType={"action"}
                                                                                                                                    alternativeText={ExpressionProperty({
                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                    })}
                                                                                                                                    widthUnit={"auto"}
                                                                                                                                    width={100}
                                                                                                                                    heightUnit={"auto"}
                                                                                                                                    height={100}
                                                                                                                                    iconSize={14}
                                                                                                                                    displayAs={"fullImage"}
                                                                                                                                    responsive={true}
                                                                                                                                    minHeightUnit={"none"}
                                                                                                                                    minHeight={0}
                                                                                                                                    maxHeightUnit={"none"}
                                                                                                                                    maxHeight={0}
                                                                                                                                    class={"mx-name-image1 mx-unit-test-icon"} />
                                                                                                                            ]} />,
                                                                                                                        <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_TestSuite_Status.image3$visibility"
                                                                                                                            $widgetId="p.UnitTesting.SNIP_TestSuite_Status.image3$visibility"
                                                                                                                            visible={ExpressionProperty({
                                                                                                                                "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "TestSuite", "path": "Result" }, { "type": "literal", "value": "_2_Failed" } ] }, "args": { "TestSuite": { "widget": "p.UnitTesting.UnitTestOverview.treeNode1", "source": "object" } } }
                                                                                                                            })}
                                                                                                                            contents={[
                                                                                                                                <$Image key="p.UnitTesting.SNIP_TestSuite_Status.image3"
                                                                                                                                    $widgetId="p.UnitTesting.SNIP_TestSuite_Status.image3"
                                                                                                                                    datasource={"image"}
                                                                                                                                    imageObject={WebStaticImageProperty({
                                                                                                                                        "image": { "uri": "img/UnitTesting$Images$Failed.png" }
                                                                                                                                    })}
                                                                                                                                    imageUrl={ExpressionProperty({
                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                    })}
                                                                                                                                    isBackgroundImage={false}
                                                                                                                                    onClickType={"action"}
                                                                                                                                    alternativeText={ExpressionProperty({
                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                    })}
                                                                                                                                    widthUnit={"auto"}
                                                                                                                                    width={100}
                                                                                                                                    heightUnit={"auto"}
                                                                                                                                    height={100}
                                                                                                                                    iconSize={14}
                                                                                                                                    displayAs={"fullImage"}
                                                                                                                                    responsive={true}
                                                                                                                                    minHeightUnit={"none"}
                                                                                                                                    minHeight={0}
                                                                                                                                    maxHeightUnit={"none"}
                                                                                                                                    maxHeight={0}
                                                                                                                                    class={"mx-name-image3 mx-unit-test-icon"} />
                                                                                                                            ]} />,
                                                                                                                        <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_TestSuite_Status.image2$visibility"
                                                                                                                            $widgetId="p.UnitTesting.SNIP_TestSuite_Status.image2$visibility"
                                                                                                                            visible={ExpressionProperty({
                                                                                                                                "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "TestSuite", "path": "Result" }, { "type": "literal", "value": "_3_Success" } ] }, "args": { "TestSuite": { "widget": "p.UnitTesting.UnitTestOverview.treeNode1", "source": "object" } } }
                                                                                                                            })}
                                                                                                                            contents={[
                                                                                                                                <$Image key="p.UnitTesting.SNIP_TestSuite_Status.image2"
                                                                                                                                    $widgetId="p.UnitTesting.SNIP_TestSuite_Status.image2"
                                                                                                                                    datasource={"image"}
                                                                                                                                    imageObject={WebStaticImageProperty({
                                                                                                                                        "image": { "uri": "img/UnitTesting$Images$Success.png" }
                                                                                                                                    })}
                                                                                                                                    imageUrl={ExpressionProperty({
                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                    })}
                                                                                                                                    isBackgroundImage={false}
                                                                                                                                    onClickType={"action"}
                                                                                                                                    alternativeText={ExpressionProperty({
                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                    })}
                                                                                                                                    widthUnit={"auto"}
                                                                                                                                    width={100}
                                                                                                                                    heightUnit={"auto"}
                                                                                                                                    height={100}
                                                                                                                                    iconSize={14}
                                                                                                                                    displayAs={"fullImage"}
                                                                                                                                    responsive={true}
                                                                                                                                    minHeightUnit={"none"}
                                                                                                                                    minHeight={0}
                                                                                                                                    maxHeightUnit={"none"}
                                                                                                                                    maxHeight={0}
                                                                                                                                    class={"mx-name-image2 mx-unit-test-icon"} />
                                                                                                                            ]} />
                                                                                                                    ]}
                                                                                                                    ariaHidden={false} />
                                                                                                            ]} />,
                                                                                                        <$Container key="p.UnitTesting.SNIP_TestSuite_Title.container15"
                                                                                                            $widgetId="p.UnitTesting.SNIP_TestSuite_Title.container15"
                                                                                                            class={"mx-name-container15"}
                                                                                                            renderMode={"div"}
                                                                                                            content={[
                                                                                                                <$Image key="p.UnitTesting.SNIP_TestSuite_Title.image1"
                                                                                                                    $widgetId="p.UnitTesting.SNIP_TestSuite_Title.image1"
                                                                                                                    datasource={"image"}
                                                                                                                    imageObject={WebStaticImageProperty({
                                                                                                                        "image": { "uri": "img/UnitTesting$Images$Module.png" }
                                                                                                                    })}
                                                                                                                    imageUrl={ExpressionProperty({
                                                                                                                        "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                    })}
                                                                                                                    isBackgroundImage={false}
                                                                                                                    onClickType={"action"}
                                                                                                                    alternativeText={ExpressionProperty({
                                                                                                                        "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                    })}
                                                                                                                    widthUnit={"auto"}
                                                                                                                    width={100}
                                                                                                                    heightUnit={"auto"}
                                                                                                                    height={100}
                                                                                                                    iconSize={14}
                                                                                                                    displayAs={"fullImage"}
                                                                                                                    responsive={true}
                                                                                                                    minHeightUnit={"none"}
                                                                                                                    minHeight={0}
                                                                                                                    maxHeightUnit={"none"}
                                                                                                                    maxHeight={0}
                                                                                                                    class={"mx-name-image1 mx-unit-test-icon"} />
                                                                                                            ]}
                                                                                                            ariaHidden={false} />,
                                                                                                        <$Container key="p.UnitTesting.SNIP_TestSuite_Title.container34"
                                                                                                            $widgetId="p.UnitTesting.SNIP_TestSuite_Title.container34"
                                                                                                            class={"mx-name-container34"}
                                                                                                            renderMode={"div"}
                                                                                                            content={[
                                                                                                                <$Text key="p.UnitTesting.SNIP_TestSuite_Title.text16"
                                                                                                                    $widgetId="p.UnitTesting.SNIP_TestSuite_Title.text16"
                                                                                                                    class={"mx-name-text16"}
                                                                                                                    caption={ExpressionProperty({
                                                                                                                        "expression": { "expr": { "type": "variable", "variable": "TestSuite", "path": "Module" }, "args": { "TestSuite": { "widget": "p.UnitTesting.UnitTestOverview.treeNode1", "source": "object" } } }
                                                                                                                    })}
                                                                                                                    renderMode={"span"} />
                                                                                                            ]}
                                                                                                            ariaHidden={false} />
                                                                                                    ]} />
                                                                                            ]}
                                                                                            ariaHidden={false} />
                                                                                    ]
                                                                                })}
                                                                                headerCaption={undefined}
                                                                                hasChildren={true}
                                                                                startExpanded={false}
                                                                                children={TemplatedWidgetProperty({
                                                                                    "dataSourceId": "p.20",
                                                                                    "editable": false,
                                                                                    "children": () => [
                                                                                        <$ListView key="p.UnitTesting.UnitTestOverview.listView1"
                                                                                            $widgetId="p.UnitTesting.UnitTestOverview.listView1"
                                                                                            class={"mx-name-listView1 mx-unit-test-tree-node-listview listview-stylingless"}
                                                                                            listValue={DatabaseObjectListProperty({
                                                                                                "dataSourceId": "p.21",
                                                                                                "entity": "UnitTesting.UnitTest",
                                                                                                "scope": "p.UnitTesting.UnitTestOverview.treeNode1",
                                                                                                "operationId": "jT7cQEiVXlGu1Fan5Urd+w",
                                                                                                "sort": [
                                                                                                    [
                                                                                                        "Name",
                                                                                                        "asc"
                                                                                                    ]
                                                                                                ],
                                                                                                "arguments": {
                                                                                                    "unitTestView$ShowFailed": [
                                                                                                        "p.UnitTesting.UnitTestOverview.unitTestView",
                                                                                                        "ShowFailed"
                                                                                                    ],
                                                                                                    "unitTestView$ShowPassed": [
                                                                                                        "p.UnitTesting.UnitTestOverview.unitTestView",
                                                                                                        "ShowPassed"
                                                                                                    ],
                                                                                                    "unitTestView$ShowNotRun": [
                                                                                                        "p.UnitTesting.UnitTestOverview.unitTestView",
                                                                                                        "ShowNotRun"
                                                                                                    ],
                                                                                                    "currentObject": [
                                                                                                        "p.UnitTesting.UnitTestOverview.treeNode1"
                                                                                                    ],
                                                                                                    "CurrentObject": [
                                                                                                        "p.UnitTesting.UnitTestOverview.treeNode1"
                                                                                                    ]
                                                                                                },
                                                                                                "constraints": { "type": "function", "name": "and", "parameters": [ { "type": "function", "name": "or", "parameters": [ { "type": "function", "name": "or", "parameters": [ { "type": "function", "name": "and", "parameters": [ { "type": "variable", "name": "unitTestView", "attribute": "ShowFailed" }, { "type": "function", "name": "=", "parameters": [ { "type": "attribute", "attribute": "Result", "context": "UnitTesting.UnitTest", "attributeType": "#UnitTesting.ENUM_UnitTestResult" }, { "type": "literal", "value": "_2_Failed" } ] } ] }, { "type": "function", "name": "and", "parameters": [ { "type": "variable", "name": "unitTestView", "attribute": "ShowPassed" }, { "type": "function", "name": "=", "parameters": [ { "type": "attribute", "attribute": "Result", "context": "UnitTesting.UnitTest", "attributeType": "#UnitTesting.ENUM_UnitTestResult" }, { "type": "literal", "value": "_3_Success" } ] } ] } ] }, { "type": "function", "name": "and", "parameters": [ { "type": "variable", "name": "unitTestView", "attribute": "ShowNotRun" }, { "type": "function", "name": "=", "parameters": [ { "type": "attribute", "attribute": "Result", "context": "UnitTesting.UnitTest", "attributeType": "#UnitTesting.ENUM_UnitTestResult" }, { "type": "literal", "value": null } ] } ] } ] }, { "type": "function", "name": "=", "parameters": [ { "type": "attribute", "attribute": "UnitTesting.UnitTest_TestSuite", "context": "UnitTesting.UnitTest", "attributeType": "ObjectReference" }, { "type": "variable", "name": "currentObject" } ] } ] }
                                                                                            })}
                                                                                            itemTemplate={TemplatedWidgetProperty({
                                                                                                "dataSourceId": "p.21",
                                                                                                "editable": false,
                                                                                                "children": () => [
                                                                                                    <$Container key="p.UnitTesting.UnitTestOverview.container7"
                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.container7"
                                                                                                        class={DynamicClassProperty({
                                                                                                            "staticClasses": "mx-name-container7 mx-unit-test-tree-node-item mx-unit-test-tree-node-item-test mx-unit-test-default-container-gap row-left",
                                                                                                            "dynamicClasses": { "expr": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "unitTestView", "path": "UnitTesting.UnitTestView_UnitTest" }, { "type": "variable", "variable": "currentObject" } ] }, "then": { "type": "literal", "value": "mx-unit-test-tree-node-item-selected" }, "else": { "type": "literal", "value": "mx-unit-test-tree-node-item-default" } }, "args": { "unitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" }, "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.listView1", "source": "object" } } }
                                                                                                        })}
                                                                                                        renderMode={"div"}
                                                                                                        content={[
                                                                                                            <$Container key="p.UnitTesting.UnitTestOverview.container15"
                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.container15"
                                                                                                                class={"mx-name-container15 mx-unit-test-tree-node-spacer"}
                                                                                                                renderMode={"div"}
                                                                                                                ariaHidden={false} />,
                                                                                                            <$Fragment key="p.UnitTesting.UnitTestOverview.snippetCall2"
                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.snippetCall2"
                                                                                                                content={[
                                                                                                                    <$Container key="p.UnitTesting.SNIP_UnitTest_Title.container35"
                                                                                                                        $widgetId="p.UnitTesting.SNIP_UnitTest_Title.container35"
                                                                                                                        class={"mx-name-container35 mx-unit-test-default-container-gap row-left"}
                                                                                                                        renderMode={"div"}
                                                                                                                        content={[
                                                                                                                            <$Fragment key="p.UnitTesting.SNIP_UnitTest_Title.snippetCall1"
                                                                                                                                $widgetId="p.UnitTesting.SNIP_UnitTest_Title.snippetCall1"
                                                                                                                                content={[
                                                                                                                                    <$Container key="p.UnitTesting.SNIP_UnitTest_Status.container33"
                                                                                                                                        $widgetId="p.UnitTesting.SNIP_UnitTest_Status.container33"
                                                                                                                                        class={"mx-name-container33"}
                                                                                                                                        renderMode={"div"}
                                                                                                                                        content={[
                                                                                                                                            <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_Status.image1$visibility"
                                                                                                                                                $widgetId="p.UnitTesting.SNIP_UnitTest_Status.image1$visibility"
                                                                                                                                                visible={ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "UnitTest", "path": "Result" }, { "type": "literal", "value": "_1_Running" } ] }, "then": { "type": "literal", "value": true }, "else": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "UnitTest", "path": "Result" }, { "type": "literal", "value": null } ] } }, "args": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView1", "source": "object" } } }
                                                                                                                                                })}
                                                                                                                                                contents={[
                                                                                                                                                    <$Image key="p.UnitTesting.SNIP_UnitTest_Status.image1"
                                                                                                                                                        $widgetId="p.UnitTesting.SNIP_UnitTest_Status.image1"
                                                                                                                                                        datasource={"image"}
                                                                                                                                                        imageObject={WebStaticImageProperty({
                                                                                                                                                            "image": { "uri": "img/UnitTesting$Images$Empty.png" }
                                                                                                                                                        })}
                                                                                                                                                        imageUrl={ExpressionProperty({
                                                                                                                                                            "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                        })}
                                                                                                                                                        isBackgroundImage={false}
                                                                                                                                                        onClickType={"action"}
                                                                                                                                                        alternativeText={ExpressionProperty({
                                                                                                                                                            "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                        })}
                                                                                                                                                        widthUnit={"auto"}
                                                                                                                                                        width={100}
                                                                                                                                                        heightUnit={"auto"}
                                                                                                                                                        height={100}
                                                                                                                                                        iconSize={14}
                                                                                                                                                        displayAs={"fullImage"}
                                                                                                                                                        responsive={true}
                                                                                                                                                        minHeightUnit={"none"}
                                                                                                                                                        minHeight={0}
                                                                                                                                                        maxHeightUnit={"none"}
                                                                                                                                                        maxHeight={0}
                                                                                                                                                        class={"mx-name-image1 mx-unit-test-icon"} />
                                                                                                                                                ]} />,
                                                                                                                                            <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_Status.image3$visibility"
                                                                                                                                                $widgetId="p.UnitTesting.SNIP_UnitTest_Status.image3$visibility"
                                                                                                                                                visible={ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "UnitTest", "path": "Result" }, { "type": "literal", "value": "_2_Failed" } ] }, "args": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView1", "source": "object" } } }
                                                                                                                                                })}
                                                                                                                                                contents={[
                                                                                                                                                    <$Image key="p.UnitTesting.SNIP_UnitTest_Status.image3"
                                                                                                                                                        $widgetId="p.UnitTesting.SNIP_UnitTest_Status.image3"
                                                                                                                                                        datasource={"image"}
                                                                                                                                                        imageObject={WebStaticImageProperty({
                                                                                                                                                            "image": { "uri": "img/UnitTesting$Images$Failed.png" }
                                                                                                                                                        })}
                                                                                                                                                        imageUrl={ExpressionProperty({
                                                                                                                                                            "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                        })}
                                                                                                                                                        isBackgroundImage={false}
                                                                                                                                                        onClickType={"action"}
                                                                                                                                                        alternativeText={ExpressionProperty({
                                                                                                                                                            "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                        })}
                                                                                                                                                        widthUnit={"auto"}
                                                                                                                                                        width={100}
                                                                                                                                                        heightUnit={"auto"}
                                                                                                                                                        height={100}
                                                                                                                                                        iconSize={14}
                                                                                                                                                        displayAs={"fullImage"}
                                                                                                                                                        responsive={true}
                                                                                                                                                        minHeightUnit={"none"}
                                                                                                                                                        minHeight={0}
                                                                                                                                                        maxHeightUnit={"none"}
                                                                                                                                                        maxHeight={0}
                                                                                                                                                        class={"mx-name-image3 mx-unit-test-icon"} />
                                                                                                                                                ]} />,
                                                                                                                                            <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_Status.image2$visibility"
                                                                                                                                                $widgetId="p.UnitTesting.SNIP_UnitTest_Status.image2$visibility"
                                                                                                                                                visible={ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "UnitTest", "path": "Result" }, { "type": "literal", "value": "_3_Success" } ] }, "args": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView1", "source": "object" } } }
                                                                                                                                                })}
                                                                                                                                                contents={[
                                                                                                                                                    <$Image key="p.UnitTesting.SNIP_UnitTest_Status.image2"
                                                                                                                                                        $widgetId="p.UnitTesting.SNIP_UnitTest_Status.image2"
                                                                                                                                                        datasource={"image"}
                                                                                                                                                        imageObject={WebStaticImageProperty({
                                                                                                                                                            "image": { "uri": "img/UnitTesting$Images$Success.png" }
                                                                                                                                                        })}
                                                                                                                                                        imageUrl={ExpressionProperty({
                                                                                                                                                            "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                        })}
                                                                                                                                                        isBackgroundImage={false}
                                                                                                                                                        onClickType={"action"}
                                                                                                                                                        alternativeText={ExpressionProperty({
                                                                                                                                                            "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                        })}
                                                                                                                                                        widthUnit={"auto"}
                                                                                                                                                        width={100}
                                                                                                                                                        heightUnit={"auto"}
                                                                                                                                                        height={100}
                                                                                                                                                        iconSize={14}
                                                                                                                                                        displayAs={"fullImage"}
                                                                                                                                                        responsive={true}
                                                                                                                                                        minHeightUnit={"none"}
                                                                                                                                                        minHeight={0}
                                                                                                                                                        maxHeightUnit={"none"}
                                                                                                                                                        maxHeight={0}
                                                                                                                                                        class={"mx-name-image2 mx-unit-test-icon"} />
                                                                                                                                                ]} />
                                                                                                                                        ]}
                                                                                                                                        ariaHidden={false} />
                                                                                                                                ]} />,
                                                                                                                            <$Fragment key="p.UnitTesting.SNIP_UnitTest_Title.snippetCall2"
                                                                                                                                $widgetId="p.UnitTesting.SNIP_UnitTest_Title.snippetCall2"
                                                                                                                                content={[
                                                                                                                                    <$Container key="p.UnitTesting.SNIP_UnitTest_Type.container1"
                                                                                                                                        $widgetId="p.UnitTesting.SNIP_UnitTest_Type.container1"
                                                                                                                                        class={"mx-name-container1"}
                                                                                                                                        renderMode={"div"}
                                                                                                                                        content={[
                                                                                                                                            <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_Type.image1$visibility"
                                                                                                                                                $widgetId="p.UnitTesting.SNIP_UnitTest_Type.image1$visibility"
                                                                                                                                                visible={ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "variable", "variable": "UnitTest", "path": "IsMf" }, "args": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView1", "source": "object" } } }
                                                                                                                                                })}
                                                                                                                                                contents={[
                                                                                                                                                    <$Image key="p.UnitTesting.SNIP_UnitTest_Type.image1"
                                                                                                                                                        $widgetId="p.UnitTesting.SNIP_UnitTest_Type.image1"
                                                                                                                                                        datasource={"image"}
                                                                                                                                                        imageObject={WebStaticImageProperty({
                                                                                                                                                            "image": { "uri": "img/UnitTesting$Images$Microflow.png" }
                                                                                                                                                        })}
                                                                                                                                                        imageUrl={ExpressionProperty({
                                                                                                                                                            "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                        })}
                                                                                                                                                        isBackgroundImage={false}
                                                                                                                                                        onClickType={"action"}
                                                                                                                                                        alternativeText={ExpressionProperty({
                                                                                                                                                            "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                        })}
                                                                                                                                                        widthUnit={"auto"}
                                                                                                                                                        width={100}
                                                                                                                                                        heightUnit={"auto"}
                                                                                                                                                        height={100}
                                                                                                                                                        iconSize={14}
                                                                                                                                                        displayAs={"fullImage"}
                                                                                                                                                        responsive={true}
                                                                                                                                                        minHeightUnit={"none"}
                                                                                                                                                        minHeight={0}
                                                                                                                                                        maxHeightUnit={"none"}
                                                                                                                                                        maxHeight={0}
                                                                                                                                                        class={"mx-name-image1 mx-unit-test-icon"} />
                                                                                                                                                ]} />,
                                                                                                                                            <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_Type.image3$visibility"
                                                                                                                                                $widgetId="p.UnitTesting.SNIP_UnitTest_Type.image3$visibility"
                                                                                                                                                visible={ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "function", "name": "not", "parameters": [ { "type": "variable", "variable": "UnitTest", "path": "IsMf" } ] }, "args": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView1", "source": "object" } } }
                                                                                                                                                })}
                                                                                                                                                contents={[
                                                                                                                                                    <$Image key="p.UnitTesting.SNIP_UnitTest_Type.image3"
                                                                                                                                                        $widgetId="p.UnitTesting.SNIP_UnitTest_Type.image3"
                                                                                                                                                        datasource={"image"}
                                                                                                                                                        imageObject={WebStaticImageProperty({
                                                                                                                                                            "image": { "uri": "img/UnitTesting$Images$Java.png" }
                                                                                                                                                        })}
                                                                                                                                                        imageUrl={ExpressionProperty({
                                                                                                                                                            "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                        })}
                                                                                                                                                        isBackgroundImage={false}
                                                                                                                                                        onClickType={"action"}
                                                                                                                                                        alternativeText={ExpressionProperty({
                                                                                                                                                            "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                        })}
                                                                                                                                                        widthUnit={"auto"}
                                                                                                                                                        width={100}
                                                                                                                                                        heightUnit={"auto"}
                                                                                                                                                        height={100}
                                                                                                                                                        iconSize={14}
                                                                                                                                                        displayAs={"fullImage"}
                                                                                                                                                        responsive={true}
                                                                                                                                                        minHeightUnit={"none"}
                                                                                                                                                        minHeight={0}
                                                                                                                                                        maxHeightUnit={"none"}
                                                                                                                                                        maxHeight={0}
                                                                                                                                                        class={"mx-name-image3 mx-unit-test-icon"} />
                                                                                                                                                ]} />
                                                                                                                                        ]}
                                                                                                                                        ariaHidden={false} />
                                                                                                                                ]} />,
                                                                                                                            <$Container key="p.UnitTesting.SNIP_UnitTest_Title.container31"
                                                                                                                                $widgetId="p.UnitTesting.SNIP_UnitTest_Title.container31"
                                                                                                                                class={"mx-name-container31"}
                                                                                                                                renderMode={"div"}
                                                                                                                                content={[
                                                                                                                                    <$Text key="p.UnitTesting.SNIP_UnitTest_Title.text12"
                                                                                                                                        $widgetId="p.UnitTesting.SNIP_UnitTest_Title.text12"
                                                                                                                                        class={"mx-name-text12"}
                                                                                                                                        caption={ExpressionProperty({
                                                                                                                                            "expression": { "expr": { "type": "variable", "variable": "UnitTest", "path": "DisplayName" }, "args": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView1", "source": "object" } } }
                                                                                                                                        })}
                                                                                                                                        renderMode={"span"} />
                                                                                                                                ]}
                                                                                                                                ariaHidden={false} />
                                                                                                                        ]}
                                                                                                                        ariaHidden={false} />
                                                                                                                ]} />
                                                                                                        ]}
                                                                                                        ariaHidden={false} />
                                                                                                ]
                                                                                            })}
                                                                                            onClick={ListActionProperty({
                                                                                                "action": { "type": "callMicroflow", "argMap": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView1", "source": "object" }, "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "zvpgCUCRI1KCrnW6n6TEaQ", "validate": "view", "allowedRoles": [ "Administrator", "User" ] }, "disabledDuringExecution": true },
                                                                                                "abortOnServerValidation": false,
                                                                                                "dataSourceId": "p.21"
                                                                                            })}
                                                                                            pageSize={1000} />
                                                                                    ]
                                                                                })}
                                                                                animate={false}
                                                                                showIcon={"left"}
                                                                                animateIcon={true}
                                                                                class={"mx-name-treeNode1 mx-unit-test-tree-node"} />
                                                                        ]} />,
                                                                    <$Div key="p.UnitTesting.UnitTestOverviewForm.layoutGrid1$row0$column1"
                                                                        $widgetId="p.UnitTesting.UnitTestOverviewForm.layoutGrid1$row0$column1"
                                                                        class={"col-lg-8 col-md-7 col-12"}
                                                                        content={[
                                                                            <$ConditionalVisibilityWrapper key="p.UnitTesting.UnitTestOverview.text1$visibility"
                                                                                $widgetId="p.UnitTesting.UnitTestOverview.text1$visibility"
                                                                                visible={ExpressionProperty({
                                                                                    "expression": { "expr": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "UnitTesting.UnitTestView_TestSuite" }, { "type": "literal", "value": null } ] }, "then": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "UnitTesting.UnitTestView_UnitTest" }, { "type": "literal", "value": null } ] }, "else": { "type": "literal", "value": false } }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                })}
                                                                                contents={[
                                                                                    <$Text key="p.UnitTesting.UnitTestOverview.text1"
                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.text1"
                                                                                        class={"mx-name-text1 mx-unit-test-detail-placeholder"}
                                                                                        caption={ExpressionProperty({
                                                                                            "expression": { "expr": { "type": "literal", "value": "Select a module or unit test to continue" }, "args": {} }
                                                                                        })}
                                                                                        renderMode={"span"} />
                                                                                ]} />,
                                                                            <$ConditionalVisibilityWrapper key="p.UnitTesting.UnitTestOverview.dataView2$visibility"
                                                                                $widgetId="p.UnitTesting.UnitTestOverview.dataView2$visibility"
                                                                                visible={ExpressionProperty({
                                                                                    "expression": { "expr": { "type": "function", "name": "!=", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "UnitTesting.UnitTestView_TestSuite" }, { "type": "literal", "value": null } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                })}
                                                                                contents={[
                                                                                    <$DataView key="p.UnitTesting.UnitTestOverview.dataView2"
                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.dataView2"
                                                                                        class={"mx-name-dataView2 form-horizontal"}
                                                                                        object={AssociationObjectProperty({
                                                                                            "dataSourceId": "p.196",
                                                                                            "scope": "p.UnitTesting.UnitTestOverview.unitTestView",
                                                                                            "editable": true,
                                                                                            "path": "UnitTesting.UnitTestView_TestSuite/UnitTesting.TestSuite",
                                                                                            "operationId": "CeneQib0gF+lrRJ5rkjF4A"
                                                                                        })}
                                                                                        emptyMessage={TextProperty({
                                                                                            "value": ""
                                                                                        })}
                                                                                        body={[
                                                                                            <$Container key="p.UnitTesting.UnitTestOverview.container3"
                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.container3"
                                                                                                class={"mx-name-container3 mx-unit-test-sticky-header"}
                                                                                                renderMode={"div"}
                                                                                                content={[
                                                                                                    <$Div key="p.UnitTesting.UnitTestOverview.layoutGrid5"
                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.layoutGrid5"
                                                                                                        class={"mx-name-layoutGrid5 mx-layoutgrid mx-layoutgrid-fluid"}
                                                                                                        content={[
                                                                                                            <$Div key="p.UnitTesting.UnitTestOverviewForm.layoutGrid5$row0"
                                                                                                                $widgetId="p.UnitTesting.UnitTestOverviewForm.layoutGrid5$row0"
                                                                                                                class={"row align-children-center"}
                                                                                                                content={[
                                                                                                                    <$Div key="p.UnitTesting.UnitTestOverviewForm.layoutGrid5$row0$column0"
                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverviewForm.layoutGrid5$row0$column0"
                                                                                                                        class={"col-lg col-md col"}
                                                                                                                        content={[
                                                                                                                            <$ConditionalVisibilityWrapper key="p.UnitTesting.UnitTestOverview.actionButton7$visibility"
                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.actionButton7$visibility"
                                                                                                                                visible={ExpressionProperty({
                                                                                                                                    "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [ { "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" } ] }, "args": {} }
                                                                                                                                })}
                                                                                                                                contents={[
                                                                                                                                    <$ActionButton key="p.UnitTesting.UnitTestOverview.actionButton7"
                                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.actionButton7"
                                                                                                                                        buttonId={"p.UnitTesting.UnitTestOverview.actionButton7"}
                                                                                                                                        class={"mx-name-actionButton7"}
                                                                                                                                        renderType={"link"}
                                                                                                                                        role={"button"}
                                                                                                                                        buttonClass={"btn-default"}
                                                                                                                                        caption={ExpressionProperty({
                                                                                                                                            "expression": { "expr": { "type": "literal", "value": "Close" }, "args": {} }
                                                                                                                                        })}
                                                                                                                                        tooltip={TextProperty({
                                                                                                                                            "value": ""
                                                                                                                                        })}
                                                                                                                                        icon={WebIconProperty({
                                                                                                                                            "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-remove" }
                                                                                                                                        })}
                                                                                                                                        action={ActionProperty({
                                                                                                                                            "action": { "type": "callMicroflow", "argMap": { "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "8378uvtsx1K0LgxCaGC6XA", "validate": "view", "allowedRoles": [ "Administrator", "User" ] }, "disabledDuringExecution": true },
                                                                                                                                            "abortOnServerValidation": true
                                                                                                                                        })} />
                                                                                                                                ]} />
                                                                                                                        ]} />,
                                                                                                                    <$Div key="p.UnitTesting.UnitTestOverviewForm.layoutGrid5$row0$column1"
                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverviewForm.layoutGrid5$row0$column1"
                                                                                                                        class={"col-lg-auto col-md col"}
                                                                                                                        content={[
                                                                                                                            <$Container key="p.UnitTesting.UnitTestOverview.container17"
                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.container17"
                                                                                                                                class={"mx-name-container17 mx-unit-test-button-container-gap row-right"}
                                                                                                                                renderMode={"div"}
                                                                                                                                content={[
                                                                                                                                    <$ConditionalVisibilityWrapper key="p.UnitTesting.UnitTestOverview.actionButton1$visibility"
                                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.actionButton1$visibility"
                                                                                                                                        visible={ExpressionProperty({
                                                                                                                                            "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [ { "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" } ] }, "args": {} }
                                                                                                                                        })}
                                                                                                                                        contents={[
                                                                                                                                            <$ActionButton key="p.UnitTesting.UnitTestOverview.actionButton1"
                                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.actionButton1"
                                                                                                                                                buttonId={"p.UnitTesting.UnitTestOverview.actionButton1"}
                                                                                                                                                class={DynamicClassProperty({
                                                                                                                                                    "staticClasses": "mx-name-actionButton1 spacing-outer-left",
                                                                                                                                                    "dynamicClasses": { "expr": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "unitTestView", "path": "IsEnabled" }, { "type": "literal", "value": false } ] }, "then": { "type": "literal", "value": "disabled" }, "else": { "type": "literal", "value": "" } }, "args": { "unitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                                                                                })}
                                                                                                                                                renderType={"button"}
                                                                                                                                                buttonClass={"btn-primary"}
                                                                                                                                                caption={ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "literal", "value": "Run tests" }, "args": {} }
                                                                                                                                                })}
                                                                                                                                                tooltip={TextProperty({
                                                                                                                                                    "value": ""
                                                                                                                                                })}
                                                                                                                                                icon={WebIconProperty({
                                                                                                                                                    "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-controls-play" }
                                                                                                                                                })}
                                                                                                                                                action={ActionProperty({
                                                                                                                                                    "action": { "type": "callMicroflow", "argMap": { "TestSuite": { "widget": "p.UnitTesting.UnitTestOverview.dataView2", "source": "object" }, "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "Nn7AOvbWF1irXl3d/2iIQQ", "progress": { "message": t([ "Executing module tests..." ]), "modal": true }, "validate": "view", "allowedRoles": [ "Administrator", "User" ] }, "disabledDuringExecution": true },
                                                                                                                                                    "abortOnServerValidation": true
                                                                                                                                                })} />
                                                                                                                                        ]} />,
                                                                                                                                    <$ConditionalVisibilityWrapper key="p.UnitTesting.UnitTestOverview.actionButton8$visibility"
                                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.actionButton8$visibility"
                                                                                                                                        visible={ExpressionProperty({
                                                                                                                                            "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [ { "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" } ] }, "args": {} }
                                                                                                                                        })}
                                                                                                                                        contents={[
                                                                                                                                            <$ActionButton key="p.UnitTesting.UnitTestOverview.actionButton8"
                                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.actionButton8"
                                                                                                                                                buttonId={"p.UnitTesting.UnitTestOverview.actionButton8"}
                                                                                                                                                class={DynamicClassProperty({
                                                                                                                                                    "staticClasses": "mx-name-actionButton8 btn-bordered btn-primary",
                                                                                                                                                    "dynamicClasses": { "expr": { "type": "conditional", "condition": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "TestFailedCount" }, { "type": "literalNumeric", "value": "0" } ] }, "then": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "TestPassedCount" }, { "type": "literalNumeric", "value": "0" } ] }, "else": { "type": "literal", "value": false } }, "then": { "type": "literal", "value": "disabled" }, "else": { "type": "literal", "value": "" } }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView2", "source": "object" } } }
                                                                                                                                                })}
                                                                                                                                                renderType={"button"}
                                                                                                                                                buttonClass={"btn-default"}
                                                                                                                                                caption={ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "literal", "value": "Reset tests" }, "args": {} }
                                                                                                                                                })}
                                                                                                                                                tooltip={TextProperty({
                                                                                                                                                    "value": ""
                                                                                                                                                })}
                                                                                                                                                icon={WebIconProperty({
                                                                                                                                                    "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-repeat" }
                                                                                                                                                })}
                                                                                                                                                action={ActionProperty({
                                                                                                                                                    "action": { "type": "callMicroflow", "argMap": { "TestSuite": { "widget": "p.UnitTesting.UnitTestOverview.dataView2", "source": "object" }, "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "HhN0oflWfV2tupAfq964FQ", "progress": { "message": t([ "" ]), "modal": false }, "validate": "view", "allowedRoles": [ "Administrator", "User" ] }, "disabledDuringExecution": true },
                                                                                                                                                    "abortOnServerValidation": true
                                                                                                                                                })} />
                                                                                                                                        ]} />
                                                                                                                                ]}
                                                                                                                                ariaHidden={false} />
                                                                                                                        ]} />
                                                                                                                ]} />,
                                                                                                            <$Div key="p.UnitTesting.UnitTestOverviewForm.layoutGrid5$row1"
                                                                                                                $widgetId="p.UnitTesting.UnitTestOverviewForm.layoutGrid5$row1"
                                                                                                                class={"row"}
                                                                                                                content={[
                                                                                                                    <$Div key="p.UnitTesting.UnitTestOverviewForm.layoutGrid5$row1$column0"
                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverviewForm.layoutGrid5$row1$column0"
                                                                                                                        class={"col-lg col-md col"}
                                                                                                                        content={[
                                                                                                                            <$Text key="p.UnitTesting.UnitTestOverview.text4"
                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.text4"
                                                                                                                                class={"mx-name-text4"}
                                                                                                                                caption={ExpressionProperty({
                                                                                                                                    "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "Module" }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView2", "source": "object" } } }
                                                                                                                                })}
                                                                                                                                renderMode={"h2"} />,
                                                                                                                            <$Container key="p.UnitTesting.UnitTestOverview.container10"
                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.container10"
                                                                                                                                class={"mx-name-container10 spacing-outer-bottom row-left"}
                                                                                                                                renderMode={"div"}
                                                                                                                                content={[
                                                                                                                                    <$Container key="p.UnitTesting.UnitTestOverview.container11"
                                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.container11"
                                                                                                                                        class={"mx-name-container11 mx-unit-test-suite-result-text mx-unit-test-default-container-gap row-left"}
                                                                                                                                        renderMode={"div"}
                                                                                                                                        content={[
                                                                                                                                            <$Text key="p.UnitTesting.UnitTestOverview.text2"
                                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.text2"
                                                                                                                                                class={"mx-name-text2"}
                                                                                                                                                caption={ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "function", "name": "+", "parameters": [ { "type": "function", "name": "+", "parameters": [ { "type": "literal", "value": "Out of " }, { "type": "function", "name": "_format", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "TestCount" }, { "type": "literal", "value": "{}" } ] } ] }, { "type": "literal", "value": " tests:" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView2", "source": "object" } } }
                                                                                                                                                })}
                                                                                                                                                renderMode={"span"} />,
                                                                                                                                            <$Image key="p.UnitTesting.UnitTestOverview.image7"
                                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.image7"
                                                                                                                                                datasource={"image"}
                                                                                                                                                imageObject={WebStaticImageProperty({
                                                                                                                                                    "image": { "uri": "img/UnitTesting$Images$Success.png" }
                                                                                                                                                })}
                                                                                                                                                imageUrl={ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                })}
                                                                                                                                                isBackgroundImage={false}
                                                                                                                                                onClickType={"action"}
                                                                                                                                                alternativeText={ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                })}
                                                                                                                                                widthUnit={"auto"}
                                                                                                                                                width={100}
                                                                                                                                                heightUnit={"auto"}
                                                                                                                                                height={100}
                                                                                                                                                iconSize={14}
                                                                                                                                                displayAs={"fullImage"}
                                                                                                                                                responsive={true}
                                                                                                                                                minHeightUnit={"none"}
                                                                                                                                                minHeight={0}
                                                                                                                                                maxHeightUnit={"none"}
                                                                                                                                                maxHeight={0}
                                                                                                                                                class={"mx-name-image7 mx-unit-test-icon"} />,
                                                                                                                                            <$Text key="p.UnitTesting.UnitTestOverview.text15"
                                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.text15"
                                                                                                                                                class={"mx-name-text15"}
                                                                                                                                                caption={ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "function", "name": "+", "parameters": [ { "type": "function", "name": "_format", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "TestPassedCount" }, { "type": "literal", "value": "{}" } ] }, { "type": "literal", "value": " passed," } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView2", "source": "object" } } }
                                                                                                                                                })}
                                                                                                                                                renderMode={"span"} />,
                                                                                                                                            <$Image key="p.UnitTesting.UnitTestOverview.image6"
                                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.image6"
                                                                                                                                                datasource={"image"}
                                                                                                                                                imageObject={WebStaticImageProperty({
                                                                                                                                                    "image": { "uri": "img/UnitTesting$Images$Failed.png" }
                                                                                                                                                })}
                                                                                                                                                imageUrl={ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                })}
                                                                                                                                                isBackgroundImage={false}
                                                                                                                                                onClickType={"action"}
                                                                                                                                                alternativeText={ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                })}
                                                                                                                                                widthUnit={"auto"}
                                                                                                                                                width={100}
                                                                                                                                                heightUnit={"auto"}
                                                                                                                                                height={100}
                                                                                                                                                iconSize={14}
                                                                                                                                                displayAs={"fullImage"}
                                                                                                                                                responsive={true}
                                                                                                                                                minHeightUnit={"none"}
                                                                                                                                                minHeight={0}
                                                                                                                                                maxHeightUnit={"none"}
                                                                                                                                                maxHeight={0}
                                                                                                                                                class={"mx-name-image6 mx-unit-test-icon"} />,
                                                                                                                                            <$Text key="p.UnitTesting.UnitTestOverview.text16"
                                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.text16"
                                                                                                                                                class={"mx-name-text16"}
                                                                                                                                                caption={ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "function", "name": "+", "parameters": [ { "type": "function", "name": "_format", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "TestFailedCount" }, { "type": "literal", "value": "{}" } ] }, { "type": "literal", "value": " failed and" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView2", "source": "object" } } }
                                                                                                                                                })}
                                                                                                                                                renderMode={"span"} />,
                                                                                                                                            <$Image key="p.UnitTesting.UnitTestOverview.image5"
                                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.image5"
                                                                                                                                                datasource={"image"}
                                                                                                                                                imageObject={WebStaticImageProperty({
                                                                                                                                                    "image": { "uri": "img/UnitTesting$Images$Empty.png" }
                                                                                                                                                })}
                                                                                                                                                imageUrl={ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                })}
                                                                                                                                                isBackgroundImage={false}
                                                                                                                                                onClickType={"action"}
                                                                                                                                                alternativeText={ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                })}
                                                                                                                                                widthUnit={"auto"}
                                                                                                                                                width={100}
                                                                                                                                                heightUnit={"auto"}
                                                                                                                                                height={100}
                                                                                                                                                iconSize={14}
                                                                                                                                                displayAs={"fullImage"}
                                                                                                                                                responsive={true}
                                                                                                                                                minHeightUnit={"none"}
                                                                                                                                                minHeight={0}
                                                                                                                                                maxHeightUnit={"none"}
                                                                                                                                                maxHeight={0}
                                                                                                                                                class={"mx-name-image5 mx-unit-test-icon"} />,
                                                                                                                                            <$Text key="p.UnitTesting.UnitTestOverview.text17"
                                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.text17"
                                                                                                                                                class={"mx-name-text17"}
                                                                                                                                                caption={ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "function", "name": "+", "parameters": [ { "type": "function", "name": "toString", "parameters": [ { "type": "function", "name": "-", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "TestCount" }, { "type": "function", "name": "+", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "TestPassedCount" }, { "type": "variable", "variable": "currentObject", "path": "TestFailedCount" } ] } ] } ] }, { "type": "literal", "value": " did not run" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView2", "source": "object" } } }
                                                                                                                                                })}
                                                                                                                                                renderMode={"span"} />
                                                                                                                                        ]}
                                                                                                                                        ariaHidden={false} />
                                                                                                                                ]}
                                                                                                                                ariaHidden={false} />,
                                                                                                                            <$ConditionalVisibilityWrapper key="p.UnitTesting.UnitTestOverview.text6$visibility"
                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.text6$visibility"
                                                                                                                                visible={ExpressionProperty({
                                                                                                                                    "expression": { "expr": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": "_2_Failed" } ] }, "then": { "type": "literal", "value": true }, "else": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": "_3_Success" } ] } }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView2", "source": "object" } } }
                                                                                                                                })}
                                                                                                                                contents={[
                                                                                                                                    <$Text key="p.UnitTesting.UnitTestOverview.text6"
                                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.text6"
                                                                                                                                        class={"mx-name-text6 text-detail"}
                                                                                                                                        caption={ExpressionProperty({
                                                                                                                                            "expression": { "expr": { "type": "function", "name": "+", "parameters": [ { "type": "literal", "value": "Last run was at " }, { "type": "function", "name": "_format", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "LastRun" }, { "type": "literal", "value": "{\"type\":\"custom\",\"pattern\":\"hh:mm aa, dd MMMM YYYY\"}" } ] } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView2", "source": "object" } } }
                                                                                                                                        })}
                                                                                                                                        renderMode={"span"} />
                                                                                                                                ]} />
                                                                                                                        ]} />,
                                                                                                                    <$Div key="p.UnitTesting.UnitTestOverviewForm.layoutGrid5$row1$column1"
                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverviewForm.layoutGrid5$row1$column1"
                                                                                                                        class={"col-lg-auto col-md col"}
                                                                                                                        content={[
                                                                                                                            <$Container key="p.UnitTesting.UnitTestOverview.container16"
                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.container16"
                                                                                                                                class={"mx-name-container16 mx-unit-test-rollback-container mx-unit-test-default-container-gap spacing-outer-top"}
                                                                                                                                renderMode={"div"}
                                                                                                                                content={[
                                                                                                                                    <$FormGroup key="p.UnitTesting.UnitTestOverview.checkBox1$formGroup"
                                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.checkBox1$formGroup"
                                                                                                                                        class={"mx-name-checkBox1 remove-margin spacing-outer-bottom-none mx-checkbox label-after"}
                                                                                                                                        control={[
                                                                                                                                            <$CheckBox key="p.UnitTesting.UnitTestOverview.checkBox1"
                                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.checkBox1"
                                                                                                                                                value={AttributeProperty({
                                                                                                                                                    "scope": "p.UnitTesting.UnitTestOverview.dataView2",
                                                                                                                                                    "path": "",
                                                                                                                                                    "entity": "UnitTesting.TestSuite",
                                                                                                                                                    "attribute": "AutoRollbackMFs",
                                                                                                                                                    "onChange": { "type": "callMicroflow", "argMap": { "TestSuite": { "widget": "p.UnitTesting.UnitTestOverview.dataView2", "source": "object" } }, "config": { "operationId": "QlZG5rzTK1u4g/3QlM/82w", "validate": "view", "allowedRoles": [ "Administrator", "User" ] }, "disabledDuringExecution": false },
                                                                                                                                                    "isList": false,
                                                                                                                                                    "isEditable": { "expr": { "type": "variable", "variable": "unitTestView", "path": "IsEnabled" }, "args": { "unitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } },
                                                                                                                                                    "validation": null
                                                                                                                                                })}
                                                                                                                                                readOnlyStyle={"control"}
                                                                                                                                                id={DerivedUniqueIdProperty({
                                                                                                                                                    "widgetId": "p.UnitTesting.UnitTestOverview.checkBox1"
                                                                                                                                                })} />
                                                                                                                                        ]}
                                                                                                                                        labelFor={DerivedUniqueIdProperty({
                                                                                                                                            "widgetId": "p.UnitTesting.UnitTestOverview.checkBox1"
                                                                                                                                        })}
                                                                                                                                        width={3}
                                                                                                                                        orientation={"vertical"}
                                                                                                                                        hasError={ValidationProperty({
                                                                                                                                            "inputWidgetId": "p.UnitTesting.UnitTestOverview.checkBox1"
                                                                                                                                        })} />,
                                                                                                                                    <$Text key="p.UnitTesting.UnitTestOverview.text5"
                                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.text5"
                                                                                                                                        class={"mx-name-text5 spacing-outer-left"}
                                                                                                                                        caption={ExpressionProperty({
                                                                                                                                            "expression": { "expr": { "type": "literal", "value": "Rollback microflow tests after execution" }, "args": {} }
                                                                                                                                        })}
                                                                                                                                        renderMode={"span"} />
                                                                                                                                ]}
                                                                                                                                ariaHidden={false} />
                                                                                                                        ]} />
                                                                                                                ]} />
                                                                                                        ]} />
                                                                                                ]}
                                                                                                ariaHidden={false} />,
                                                                                            <$ConditionalVisibilityWrapper key="p.UnitTesting.UnitTestOverview.container5$visibility"
                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.container5$visibility"
                                                                                                visible={ExpressionProperty({
                                                                                                    "expression": { "expr": { "type": "conditional", "condition": { "type": "variable", "variable": "currentObject", "path": "HasSetup" }, "then": { "type": "literal", "value": true }, "else": { "type": "variable", "variable": "currentObject", "path": "HasTearDown" } }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView2", "source": "object" } } }
                                                                                                })}
                                                                                                contents={[
                                                                                                    <$Container key="p.UnitTesting.UnitTestOverview.container5"
                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.container5"
                                                                                                        class={"mx-name-container5 spacing-outer-bottom-medium"}
                                                                                                        renderMode={"div"}
                                                                                                        content={[
                                                                                                            <$Container key="p.UnitTesting.UnitTestOverview.container18"
                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.container18"
                                                                                                                class={"mx-name-container18 alert alert-primary spacing-inner-top-medium spacing-inner-bottom-medium spacing-inner-left-medium spacing-inner-right-medium"}
                                                                                                                renderMode={"div"}
                                                                                                                content={[
                                                                                                                    <$Div key="p.UnitTesting.UnitTestOverview.layoutGrid7"
                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.layoutGrid7"
                                                                                                                        class={"mx-name-layoutGrid7 mx-layoutgrid mx-layoutgrid-fluid"}
                                                                                                                        content={[
                                                                                                                            <$Div key="p.UnitTesting.UnitTestOverviewForm.layoutGrid7$row0"
                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverviewForm.layoutGrid7$row0"
                                                                                                                                class={"row"}
                                                                                                                                content={[
                                                                                                                                    <$Div key="p.UnitTesting.UnitTestOverviewForm.layoutGrid7$row0$column0"
                                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverviewForm.layoutGrid7$row0$column0"
                                                                                                                                        class={"col-lg col-md col align-self-center"}
                                                                                                                                        content={[
                                                                                                                                            <$Text key="p.UnitTesting.UnitTestOverview.text29"
                                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.text29"
                                                                                                                                                class={"mx-name-text29 alert-title text-bold spacing-outer-bottom-none"}
                                                                                                                                                caption={ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "function", "name": "+", "parameters": [ { "type": "conditional", "condition": { "type": "conditional", "condition": { "type": "variable", "variable": "currentObject", "path": "HasSetup" }, "then": { "type": "variable", "variable": "currentObject", "path": "HasTearDown" }, "else": { "type": "literal", "value": false } }, "then": { "type": "literal", "value": "Setup and TearDown" }, "else": { "type": "conditional", "condition": { "type": "variable", "variable": "currentObject", "path": "HasSetup" }, "then": { "type": "literal", "value": "Setup" }, "else": { "type": "literal", "value": "Teardown" } } }, { "type": "literal", "value": " configured" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView2", "source": "object" } } }
                                                                                                                                                })}
                                                                                                                                                renderMode={"h5"} />,
                                                                                                                                            <$Text key="p.UnitTesting.UnitTestOverview.text32"
                                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.text32"
                                                                                                                                                class={"mx-name-text32 alert-description spacing-outer-bottom-none"}
                                                                                                                                                caption={ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "function", "name": "+", "parameters": [ { "type": "function", "name": "+", "parameters": [ { "type": "literal", "value": "You have configured a " }, { "type": "conditional", "condition": { "type": "conditional", "condition": { "type": "variable", "variable": "currentObject", "path": "HasSetup" }, "then": { "type": "variable", "variable": "currentObject", "path": "HasTearDown" }, "else": { "type": "literal", "value": false } }, "then": { "type": "literal", "value": "Setup and TearDown" }, "else": { "type": "conditional", "condition": { "type": "variable", "variable": "currentObject", "path": "HasSetup" }, "then": { "type": "literal", "value": "Setup" }, "else": { "type": "literal", "value": "Teardown" } } } ] }, { "type": "literal", "value": " microflow. These will be run when running a (group of) microflow based tests in this module." } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView2", "source": "object" } } }
                                                                                                                                                })}
                                                                                                                                                renderMode={"p"} />
                                                                                                                                        ]} />,
                                                                                                                                    <$Div key="p.UnitTesting.UnitTestOverviewForm.layoutGrid7$row0$column1"
                                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverviewForm.layoutGrid7$row0$column1"
                                                                                                                                        class={"col-lg-auto col-md-auto col-auto align-self-start"}
                                                                                                                                        content={[
                                                                                                                                            <$ActionButton key="p.UnitTesting.UnitTestOverview.actionButton14"
                                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.actionButton14"
                                                                                                                                                buttonId={"p.UnitTesting.UnitTestOverview.actionButton14"}
                                                                                                                                                class={"mx-name-actionButton14"}
                                                                                                                                                renderType={"button"}
                                                                                                                                                buttonClass={"btn-primary"}
                                                                                                                                                caption={ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "literal", "value": "Read more" }, "args": {} }
                                                                                                                                                })}
                                                                                                                                                tooltip={TextProperty({
                                                                                                                                                    "value": ""
                                                                                                                                                })}
                                                                                                                                                action={ActionProperty({
                                                                                                                                                    "action": { "type": "openLink", "argMap": {}, "config": { "schema": "web", "address": "https://docs.mendix.com/appstore/modules/unit-testing/#creating-microflow-unit-tests" }, "disabledDuringExecution": true },
                                                                                                                                                    "abortOnServerValidation": true
                                                                                                                                                })} />
                                                                                                                                        ]} />
                                                                                                                                ]} />
                                                                                                                        ]} />
                                                                                                                ]}
                                                                                                                ariaHidden={false} />
                                                                                                        ]}
                                                                                                        ariaHidden={false} />
                                                                                                ]} />,
                                                                                            <$ListView key="p.UnitTesting.UnitTestOverview.listView5"
                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.listView5"
                                                                                                class={"mx-name-listView5 mx-unit-test-listview listview-bordered"}
                                                                                                listValue={DatabaseObjectListProperty({
                                                                                                    "dataSourceId": "p.30",
                                                                                                    "entity": "UnitTesting.UnitTest",
                                                                                                    "scope": "p.UnitTesting.UnitTestOverview.dataView2",
                                                                                                    "operationId": "dzIOQUVoilyw9fv+BQ7Nnw",
                                                                                                    "sort": [
                                                                                                        [
                                                                                                            "Name",
                                                                                                            "asc"
                                                                                                        ]
                                                                                                    ],
                                                                                                    "arguments": {
                                                                                                        "currentObject": [
                                                                                                            "p.UnitTesting.UnitTestOverview.dataView2"
                                                                                                        ],
                                                                                                        "CurrentObject": [
                                                                                                            "p.UnitTesting.UnitTestOverview.dataView2"
                                                                                                        ]
                                                                                                    },
                                                                                                    "constraints": { "type": "function", "name": "=", "parameters": [ { "type": "attribute", "attribute": "UnitTesting.UnitTest_TestSuite", "context": "UnitTesting.UnitTest", "attributeType": "ObjectReference" }, { "type": "variable", "name": "currentObject" } ] }
                                                                                                })}
                                                                                                itemTemplate={TemplatedWidgetProperty({
                                                                                                    "dataSourceId": "p.30",
                                                                                                    "editable": false,
                                                                                                    "children": () => [
                                                                                                        <$Fragment key="p.UnitTesting.UnitTestOverview.snippetCall4"
                                                                                                            $widgetId="p.UnitTesting.UnitTestOverview.snippetCall4"
                                                                                                            content={[
                                                                                                                <$Div key="p.UnitTesting.SNIP_UnitTest_Result.layoutGrid1"
                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_Result.layoutGrid1"
                                                                                                                    class={"mx-name-layoutGrid1 mx-layoutgrid mx-layoutgrid-fluid mx-test-details-layout-grid"}
                                                                                                                    content={[
                                                                                                                        <$Div key="p.UnitTesting.UnitTestOverviewForm.layoutGrid1$row0.271"
                                                                                                                            $widgetId="p.UnitTesting.UnitTestOverviewForm.layoutGrid1$row0.271"
                                                                                                                            class={"row align-children-center"}
                                                                                                                            content={[
                                                                                                                                <$Div key="p.UnitTesting.UnitTestOverviewForm.layoutGrid1$row0$column0.272"
                                                                                                                                    $widgetId="p.UnitTesting.UnitTestOverviewForm.layoutGrid1$row0$column0.272"
                                                                                                                                    class={"col-lg col-md col"}
                                                                                                                                    content={[
                                                                                                                                        <$Container key="p.UnitTesting.SNIP_UnitTest_Result.container35"
                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_Result.container35"
                                                                                                                                            class={"mx-name-container35 mx-unit-test-default-container-gap row-left"}
                                                                                                                                            renderMode={"div"}
                                                                                                                                            content={[
                                                                                                                                                <$Fragment key="p.UnitTesting.SNIP_UnitTest_Result.snippetCall1"
                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_Result.snippetCall1"
                                                                                                                                                    content={[
                                                                                                                                                        <$Container key="p.UnitTesting.SNIP_UnitTest_Status.container33.277"
                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_Status.container33.277"
                                                                                                                                                            class={"mx-name-container33"}
                                                                                                                                                            renderMode={"div"}
                                                                                                                                                            content={[
                                                                                                                                                                <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_Status.image1$visibility.278"
                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_Status.image1$visibility.278"
                                                                                                                                                                    visible={ExpressionProperty({
                                                                                                                                                                        "expression": { "expr": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "UnitTest", "path": "Result" }, { "type": "literal", "value": "_1_Running" } ] }, "then": { "type": "literal", "value": true }, "else": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "UnitTest", "path": "Result" }, { "type": "literal", "value": null } ] } }, "args": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView5", "source": "object" } } }
                                                                                                                                                                    })}
                                                                                                                                                                    contents={[
                                                                                                                                                                        <$Image key="p.UnitTesting.SNIP_UnitTest_Status.image1.278"
                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_Status.image1.278"
                                                                                                                                                                            datasource={"image"}
                                                                                                                                                                            imageObject={WebStaticImageProperty({
                                                                                                                                                                                "image": { "uri": "img/UnitTesting$Images$Empty.png" }
                                                                                                                                                                            })}
                                                                                                                                                                            imageUrl={ExpressionProperty({
                                                                                                                                                                                "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                            })}
                                                                                                                                                                            isBackgroundImage={false}
                                                                                                                                                                            onClickType={"action"}
                                                                                                                                                                            alternativeText={ExpressionProperty({
                                                                                                                                                                                "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                            })}
                                                                                                                                                                            widthUnit={"auto"}
                                                                                                                                                                            width={100}
                                                                                                                                                                            heightUnit={"auto"}
                                                                                                                                                                            height={100}
                                                                                                                                                                            iconSize={14}
                                                                                                                                                                            displayAs={"fullImage"}
                                                                                                                                                                            responsive={true}
                                                                                                                                                                            minHeightUnit={"none"}
                                                                                                                                                                            minHeight={0}
                                                                                                                                                                            maxHeightUnit={"none"}
                                                                                                                                                                            maxHeight={0}
                                                                                                                                                                            class={"mx-name-image1 mx-unit-test-icon"} />
                                                                                                                                                                    ]} />,
                                                                                                                                                                <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_Status.image3$visibility.279"
                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_Status.image3$visibility.279"
                                                                                                                                                                    visible={ExpressionProperty({
                                                                                                                                                                        "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "UnitTest", "path": "Result" }, { "type": "literal", "value": "_2_Failed" } ] }, "args": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView5", "source": "object" } } }
                                                                                                                                                                    })}
                                                                                                                                                                    contents={[
                                                                                                                                                                        <$Image key="p.UnitTesting.SNIP_UnitTest_Status.image3.279"
                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_Status.image3.279"
                                                                                                                                                                            datasource={"image"}
                                                                                                                                                                            imageObject={WebStaticImageProperty({
                                                                                                                                                                                "image": { "uri": "img/UnitTesting$Images$Failed.png" }
                                                                                                                                                                            })}
                                                                                                                                                                            imageUrl={ExpressionProperty({
                                                                                                                                                                                "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                            })}
                                                                                                                                                                            isBackgroundImage={false}
                                                                                                                                                                            onClickType={"action"}
                                                                                                                                                                            alternativeText={ExpressionProperty({
                                                                                                                                                                                "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                            })}
                                                                                                                                                                            widthUnit={"auto"}
                                                                                                                                                                            width={100}
                                                                                                                                                                            heightUnit={"auto"}
                                                                                                                                                                            height={100}
                                                                                                                                                                            iconSize={14}
                                                                                                                                                                            displayAs={"fullImage"}
                                                                                                                                                                            responsive={true}
                                                                                                                                                                            minHeightUnit={"none"}
                                                                                                                                                                            minHeight={0}
                                                                                                                                                                            maxHeightUnit={"none"}
                                                                                                                                                                            maxHeight={0}
                                                                                                                                                                            class={"mx-name-image3 mx-unit-test-icon"} />
                                                                                                                                                                    ]} />,
                                                                                                                                                                <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_Status.image2$visibility.280"
                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_Status.image2$visibility.280"
                                                                                                                                                                    visible={ExpressionProperty({
                                                                                                                                                                        "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "UnitTest", "path": "Result" }, { "type": "literal", "value": "_3_Success" } ] }, "args": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView5", "source": "object" } } }
                                                                                                                                                                    })}
                                                                                                                                                                    contents={[
                                                                                                                                                                        <$Image key="p.UnitTesting.SNIP_UnitTest_Status.image2.280"
                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_Status.image2.280"
                                                                                                                                                                            datasource={"image"}
                                                                                                                                                                            imageObject={WebStaticImageProperty({
                                                                                                                                                                                "image": { "uri": "img/UnitTesting$Images$Success.png" }
                                                                                                                                                                            })}
                                                                                                                                                                            imageUrl={ExpressionProperty({
                                                                                                                                                                                "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                            })}
                                                                                                                                                                            isBackgroundImage={false}
                                                                                                                                                                            onClickType={"action"}
                                                                                                                                                                            alternativeText={ExpressionProperty({
                                                                                                                                                                                "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                            })}
                                                                                                                                                                            widthUnit={"auto"}
                                                                                                                                                                            width={100}
                                                                                                                                                                            heightUnit={"auto"}
                                                                                                                                                                            height={100}
                                                                                                                                                                            iconSize={14}
                                                                                                                                                                            displayAs={"fullImage"}
                                                                                                                                                                            responsive={true}
                                                                                                                                                                            minHeightUnit={"none"}
                                                                                                                                                                            minHeight={0}
                                                                                                                                                                            maxHeightUnit={"none"}
                                                                                                                                                                            maxHeight={0}
                                                                                                                                                                            class={"mx-name-image2 mx-unit-test-icon"} />
                                                                                                                                                                    ]} />
                                                                                                                                                            ]}
                                                                                                                                                            ariaHidden={false} />
                                                                                                                                                    ]} />,
                                                                                                                                                <$Fragment key="p.UnitTesting.SNIP_UnitTest_Result.snippetCall2"
                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_Result.snippetCall2"
                                                                                                                                                    content={[
                                                                                                                                                        <$Container key="p.UnitTesting.SNIP_UnitTest_Type.container1.283"
                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_Type.container1.283"
                                                                                                                                                            class={"mx-name-container1"}
                                                                                                                                                            renderMode={"div"}
                                                                                                                                                            content={[
                                                                                                                                                                <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_Type.image1$visibility.284"
                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_Type.image1$visibility.284"
                                                                                                                                                                    visible={ExpressionProperty({
                                                                                                                                                                        "expression": { "expr": { "type": "variable", "variable": "UnitTest", "path": "IsMf" }, "args": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView5", "source": "object" } } }
                                                                                                                                                                    })}
                                                                                                                                                                    contents={[
                                                                                                                                                                        <$Image key="p.UnitTesting.SNIP_UnitTest_Type.image1.284"
                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_Type.image1.284"
                                                                                                                                                                            datasource={"image"}
                                                                                                                                                                            imageObject={WebStaticImageProperty({
                                                                                                                                                                                "image": { "uri": "img/UnitTesting$Images$Microflow.png" }
                                                                                                                                                                            })}
                                                                                                                                                                            imageUrl={ExpressionProperty({
                                                                                                                                                                                "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                            })}
                                                                                                                                                                            isBackgroundImage={false}
                                                                                                                                                                            onClickType={"action"}
                                                                                                                                                                            alternativeText={ExpressionProperty({
                                                                                                                                                                                "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                            })}
                                                                                                                                                                            widthUnit={"auto"}
                                                                                                                                                                            width={100}
                                                                                                                                                                            heightUnit={"auto"}
                                                                                                                                                                            height={100}
                                                                                                                                                                            iconSize={14}
                                                                                                                                                                            displayAs={"fullImage"}
                                                                                                                                                                            responsive={true}
                                                                                                                                                                            minHeightUnit={"none"}
                                                                                                                                                                            minHeight={0}
                                                                                                                                                                            maxHeightUnit={"none"}
                                                                                                                                                                            maxHeight={0}
                                                                                                                                                                            class={"mx-name-image1 mx-unit-test-icon"} />
                                                                                                                                                                    ]} />,
                                                                                                                                                                <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_Type.image3$visibility.285"
                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_Type.image3$visibility.285"
                                                                                                                                                                    visible={ExpressionProperty({
                                                                                                                                                                        "expression": { "expr": { "type": "function", "name": "not", "parameters": [ { "type": "variable", "variable": "UnitTest", "path": "IsMf" } ] }, "args": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView5", "source": "object" } } }
                                                                                                                                                                    })}
                                                                                                                                                                    contents={[
                                                                                                                                                                        <$Image key="p.UnitTesting.SNIP_UnitTest_Type.image3.285"
                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_Type.image3.285"
                                                                                                                                                                            datasource={"image"}
                                                                                                                                                                            imageObject={WebStaticImageProperty({
                                                                                                                                                                                "image": { "uri": "img/UnitTesting$Images$Java.png" }
                                                                                                                                                                            })}
                                                                                                                                                                            imageUrl={ExpressionProperty({
                                                                                                                                                                                "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                            })}
                                                                                                                                                                            isBackgroundImage={false}
                                                                                                                                                                            onClickType={"action"}
                                                                                                                                                                            alternativeText={ExpressionProperty({
                                                                                                                                                                                "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                            })}
                                                                                                                                                                            widthUnit={"auto"}
                                                                                                                                                                            width={100}
                                                                                                                                                                            heightUnit={"auto"}
                                                                                                                                                                            height={100}
                                                                                                                                                                            iconSize={14}
                                                                                                                                                                            displayAs={"fullImage"}
                                                                                                                                                                            responsive={true}
                                                                                                                                                                            minHeightUnit={"none"}
                                                                                                                                                                            minHeight={0}
                                                                                                                                                                            maxHeightUnit={"none"}
                                                                                                                                                                            maxHeight={0}
                                                                                                                                                                            class={"mx-name-image3 mx-unit-test-icon"} />
                                                                                                                                                                    ]} />
                                                                                                                                                            ]}
                                                                                                                                                            ariaHidden={false} />
                                                                                                                                                    ]} />,
                                                                                                                                                <$Container key="p.UnitTesting.SNIP_UnitTest_Result.container31"
                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_Result.container31"
                                                                                                                                                    class={"mx-name-container31 spacing-outer-left"}
                                                                                                                                                    renderMode={"div"}
                                                                                                                                                    content={[
                                                                                                                                                        <$Text key="p.UnitTesting.SNIP_UnitTest_Result.text12"
                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_Result.text12"
                                                                                                                                                            class={"mx-name-text12 text-semibold spacing-outer-bottom-none"}
                                                                                                                                                            caption={ExpressionProperty({
                                                                                                                                                                "expression": { "expr": { "type": "variable", "variable": "UnitTest", "path": "DisplayName" }, "args": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView5", "source": "object" } } }
                                                                                                                                                            })}
                                                                                                                                                            renderMode={"p"} />,
                                                                                                                                                        <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_Result.text42$visibility"
                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_Result.text42$visibility"
                                                                                                                                                            visible={ExpressionProperty({
                                                                                                                                                                "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "UnitTest", "path": "Result" }, { "type": "literal", "value": null } ] }, "args": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView5", "source": "object" } } }
                                                                                                                                                            })}
                                                                                                                                                            contents={[
                                                                                                                                                                <$Text key="p.UnitTesting.SNIP_UnitTest_Result.text42"
                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_Result.text42"
                                                                                                                                                                    class={"mx-name-text42 text-detail"}
                                                                                                                                                                    caption={ExpressionProperty({
                                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "Didn't run yet" }, "args": {} }
                                                                                                                                                                    })}
                                                                                                                                                                    renderMode={"span"} />
                                                                                                                                                            ]} />,
                                                                                                                                                        <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_Result.text41$visibility"
                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_Result.text41$visibility"
                                                                                                                                                            visible={ExpressionProperty({
                                                                                                                                                                "expression": { "expr": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "UnitTest", "path": "Result" }, { "type": "literal", "value": "_2_Failed" } ] }, "then": { "type": "literal", "value": true }, "else": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "UnitTest", "path": "Result" }, { "type": "literal", "value": "_3_Success" } ] } }, "args": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView5", "source": "object" } } }
                                                                                                                                                            })}
                                                                                                                                                            contents={[
                                                                                                                                                                <$Text key="p.UnitTesting.SNIP_UnitTest_Result.text41"
                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_Result.text41"
                                                                                                                                                                    class={"mx-name-text41 text-detail"}
                                                                                                                                                                    caption={ExpressionProperty({
                                                                                                                                                                        "expression": { "expr": { "type": "function", "name": "+", "parameters": [ { "type": "literal", "value": "Completed test in " }, { "type": "variable", "variable": "UnitTest", "path": "ReadableTime" } ] }, "args": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView5", "source": "object" } } }
                                                                                                                                                                    })}
                                                                                                                                                                    renderMode={"span"} />
                                                                                                                                                            ]} />
                                                                                                                                                    ]}
                                                                                                                                                    ariaHidden={false} />
                                                                                                                                            ]}
                                                                                                                                            ariaHidden={false} />
                                                                                                                                    ]} />,
                                                                                                                                <$Div key="p.UnitTesting.UnitTestOverviewForm.layoutGrid1$row0$column1.296"
                                                                                                                                    $widgetId="p.UnitTesting.UnitTestOverviewForm.layoutGrid1$row0$column1.296"
                                                                                                                                    class={"col-lg-auto col-md-auto col-auto"}
                                                                                                                                    content={[
                                                                                                                                        <$Container key="p.UnitTesting.SNIP_UnitTest_Result.container1"
                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_Result.container1"
                                                                                                                                            class={"mx-name-container1 mx-unit-test-details-button-container mx-unit-test-button-container-gap"}
                                                                                                                                            renderMode={"div"}
                                                                                                                                            content={[
                                                                                                                                                <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_Result.actionButton3$visibility"
                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_Result.actionButton3$visibility"
                                                                                                                                                    visible={ExpressionProperty({
                                                                                                                                                        "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [ { "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" } ] }, "args": {} }
                                                                                                                                                    })}
                                                                                                                                                    contents={[
                                                                                                                                                        <$ActionButton key="p.UnitTesting.SNIP_UnitTest_Result.actionButton3"
                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_Result.actionButton3"
                                                                                                                                                            buttonId={"p.UnitTesting.SNIP_UnitTest_Result.actionButton3"}
                                                                                                                                                            class={DynamicClassProperty({
                                                                                                                                                                "staticClasses": "mx-name-actionButton3",
                                                                                                                                                                "dynamicClasses": { "expr": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "UnitTestView", "path": "IsEnabled" }, { "type": "literal", "value": false } ] }, "then": { "type": "literal", "value": "disabled" }, "else": { "type": "literal", "value": "" } }, "args": { "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                                                                                            })}
                                                                                                                                                            renderType={"button"}
                                                                                                                                                            buttonClass={"btn-primary"}
                                                                                                                                                            caption={ExpressionProperty({
                                                                                                                                                                "expression": { "expr": { "type": "literal", "value": "Run" }, "args": {} }
                                                                                                                                                            })}
                                                                                                                                                            tooltip={TextProperty({
                                                                                                                                                                "value": ""
                                                                                                                                                            })}
                                                                                                                                                            icon={WebIconProperty({
                                                                                                                                                                "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-controls-play" }
                                                                                                                                                            })}
                                                                                                                                                            action={ActionProperty({
                                                                                                                                                                "action": { "type": "callMicroflow", "argMap": { "UnitTestRun": { "widget": "p.UnitTesting.UnitTestOverview.listView5", "source": "object" }, "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "0Vf7rsr/T1Kg/D022Wj+xA", "validate": "view", "allowedRoles": [ "Administrator", "User" ] }, "disabledDuringExecution": true },
                                                                                                                                                                "abortOnServerValidation": true
                                                                                                                                                            })} />
                                                                                                                                                    ]} />,
                                                                                                                                                <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_Result.actionButton1$visibility"
                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_Result.actionButton1$visibility"
                                                                                                                                                    visible={ExpressionProperty({
                                                                                                                                                        "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [ { "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" } ] }, "args": {} }
                                                                                                                                                    })}
                                                                                                                                                    contents={[
                                                                                                                                                        <$ActionButton key="p.UnitTesting.SNIP_UnitTest_Result.actionButton1"
                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_Result.actionButton1"
                                                                                                                                                            buttonId={"p.UnitTesting.SNIP_UnitTest_Result.actionButton1"}
                                                                                                                                                            class={DynamicClassProperty({
                                                                                                                                                                "staticClasses": "mx-name-actionButton1 btn-bordered btn-primary",
                                                                                                                                                                "dynamicClasses": { "expr": { "type": "conditional", "condition": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "UnitTest", "path": "Result" }, { "type": "literal", "value": null } ] }, "then": { "type": "literal", "value": true }, "else": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "UnitTest", "path": "Result" }, { "type": "literal", "value": "_1_Running" } ] } }, "then": { "type": "literal", "value": "disabled" }, "else": { "type": "literal", "value": "" } }, "args": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView5", "source": "object" } } }
                                                                                                                                                            })}
                                                                                                                                                            renderType={"button"}
                                                                                                                                                            buttonClass={"btn-default"}
                                                                                                                                                            caption={ExpressionProperty({
                                                                                                                                                                "expression": { "expr": { "type": "literal", "value": "Reset" }, "args": {} }
                                                                                                                                                            })}
                                                                                                                                                            tooltip={TextProperty({
                                                                                                                                                                "value": ""
                                                                                                                                                            })}
                                                                                                                                                            icon={WebIconProperty({
                                                                                                                                                                "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-repeat" }
                                                                                                                                                            })}
                                                                                                                                                            action={ActionProperty({
                                                                                                                                                                "action": { "type": "callMicroflow", "argMap": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView5", "source": "object" }, "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "1oFPzkYhWVyF/2OucT6emw", "validate": "view", "allowedRoles": [ "Administrator", "User" ] }, "disabledDuringExecution": true },
                                                                                                                                                                "abortOnServerValidation": true
                                                                                                                                                            })} />
                                                                                                                                                    ]} />,
                                                                                                                                                <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_Result.actionButton4$visibility"
                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_Result.actionButton4$visibility"
                                                                                                                                                    visible={ExpressionProperty({
                                                                                                                                                        "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [ { "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" } ] }, "args": {} }
                                                                                                                                                    })}
                                                                                                                                                    contents={[
                                                                                                                                                        <$ActionButton key="p.UnitTesting.SNIP_UnitTest_Result.actionButton4"
                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_Result.actionButton4"
                                                                                                                                                            buttonId={"p.UnitTesting.SNIP_UnitTest_Result.actionButton4"}
                                                                                                                                                            class={"mx-name-actionButton4 btn-bordered btn-primary"}
                                                                                                                                                            renderType={"button"}
                                                                                                                                                            buttonClass={"btn-default"}
                                                                                                                                                            caption={ExpressionProperty({
                                                                                                                                                                "expression": { "expr": { "type": "literal", "value": "Details" }, "args": {} }
                                                                                                                                                            })}
                                                                                                                                                            tooltip={TextProperty({
                                                                                                                                                                "value": ""
                                                                                                                                                            })}
                                                                                                                                                            action={ActionProperty({
                                                                                                                                                                "action": { "type": "callMicroflow", "argMap": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView5", "source": "object" }, "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "zvpgCUCRI1KCrnW6n6TEaQ", "validate": "view", "allowedRoles": [ "Administrator", "User" ] }, "disabledDuringExecution": true },
                                                                                                                                                                "abortOnServerValidation": true
                                                                                                                                                            })} />
                                                                                                                                                    ]} />
                                                                                                                                            ]}
                                                                                                                                            ariaHidden={false} />
                                                                                                                                    ]} />
                                                                                                                            ]} />
                                                                                                                    ]} />
                                                                                                            ]} />
                                                                                                    ]
                                                                                                })}
                                                                                                pageSize={1000} />
                                                                                        ]}
                                                                                        hideFooter={false} />
                                                                                ]} />,
                                                                            <$ConditionalVisibilityWrapper key="p.UnitTesting.UnitTestOverview.dataView1$visibility"
                                                                                $widgetId="p.UnitTesting.UnitTestOverview.dataView1$visibility"
                                                                                visible={ExpressionProperty({
                                                                                    "expression": { "expr": { "type": "function", "name": "!=", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "UnitTesting.UnitTestView_UnitTest" }, { "type": "literal", "value": null } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                })}
                                                                                contents={[
                                                                                    <$DataView key="p.UnitTesting.UnitTestOverview.dataView1"
                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.dataView1"
                                                                                        class={"mx-name-dataView1 form-vertical"}
                                                                                        object={AssociationObjectProperty({
                                                                                            "dataSourceId": "p.305",
                                                                                            "scope": "p.UnitTesting.UnitTestOverview.unitTestView",
                                                                                            "editable": true,
                                                                                            "path": "UnitTesting.UnitTestView_UnitTest/UnitTesting.UnitTest",
                                                                                            "operationId": "itBh2OQ5qVOOVyXpAARATA"
                                                                                        })}
                                                                                        emptyMessage={TextProperty({
                                                                                            "value": ""
                                                                                        })}
                                                                                        body={[
                                                                                            <$Div key="p.UnitTesting.UnitTestOverview.layoutGrid6"
                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.layoutGrid6"
                                                                                                class={"mx-name-layoutGrid6 mx-layoutgrid mx-layoutgrid-fluid"}
                                                                                                content={[
                                                                                                    <$Div key="p.UnitTesting.UnitTestOverviewForm.layoutGrid6$row0"
                                                                                                        $widgetId="p.UnitTesting.UnitTestOverviewForm.layoutGrid6$row0"
                                                                                                        class={"row"}
                                                                                                        content={[
                                                                                                            <$Div key="p.UnitTesting.UnitTestOverviewForm.layoutGrid6$row0$column0"
                                                                                                                $widgetId="p.UnitTesting.UnitTestOverviewForm.layoutGrid6$row0$column0"
                                                                                                                class={"col-lg col-md col"}
                                                                                                                content={[
                                                                                                                    <$Container key="p.UnitTesting.UnitTestOverview.container4"
                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.container4"
                                                                                                                        class={"mx-name-container4"}
                                                                                                                        renderMode={"div"}
                                                                                                                        content={[
                                                                                                                            <$ConditionalVisibilityWrapper key="p.UnitTesting.UnitTestOverview.actionButton4$visibility"
                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.actionButton4$visibility"
                                                                                                                                visible={ExpressionProperty({
                                                                                                                                    "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [ { "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" } ] }, "args": {} }
                                                                                                                                })}
                                                                                                                                contents={[
                                                                                                                                    <$ActionButton key="p.UnitTesting.UnitTestOverview.actionButton4"
                                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.actionButton4"
                                                                                                                                        buttonId={"p.UnitTesting.UnitTestOverview.actionButton4"}
                                                                                                                                        class={"mx-name-actionButton4"}
                                                                                                                                        renderType={"link"}
                                                                                                                                        role={"button"}
                                                                                                                                        buttonClass={"btn-default"}
                                                                                                                                        caption={ExpressionProperty({
                                                                                                                                            "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "UnitTesting.UnitTest_TestSuite/UnitTesting.TestSuite/Module" }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                                                        })}
                                                                                                                                        tooltip={TextProperty({
                                                                                                                                            "value": ""
                                                                                                                                        })}
                                                                                                                                        icon={WebIconProperty({
                                                                                                                                            "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-chevron-left" }
                                                                                                                                        })}
                                                                                                                                        action={ActionProperty({
                                                                                                                                            "action": { "type": "callMicroflow", "argMap": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" }, "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "WHJuMiCVW1qi7LnAPc3nAQ", "validate": "view", "allowedRoles": [ "Administrator", "User" ] }, "disabledDuringExecution": true },
                                                                                                                                            "abortOnServerValidation": true
                                                                                                                                        })} />
                                                                                                                                ]} />,
                                                                                                                            <$Text key="p.UnitTesting.UnitTestOverview.text10"
                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.text10"
                                                                                                                                class={"mx-name-text10 mx-unit-test-header spacing-outer-top"}
                                                                                                                                caption={ExpressionProperty({
                                                                                                                                    "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "DisplayName" }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                                                })}
                                                                                                                                renderMode={"h2"} />,
                                                                                                                            <$ConditionalVisibilityWrapper key="p.UnitTesting.UnitTestOverview.text42$visibility"
                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.text42$visibility"
                                                                                                                                visible={ExpressionProperty({
                                                                                                                                    "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": null } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                                                })}
                                                                                                                                contents={[
                                                                                                                                    <$Text key="p.UnitTesting.UnitTestOverview.text42"
                                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.text42"
                                                                                                                                        class={"mx-name-text42 text-detail"}
                                                                                                                                        caption={ExpressionProperty({
                                                                                                                                            "expression": { "expr": { "type": "literal", "value": "Didn't run yet" }, "args": {} }
                                                                                                                                        })}
                                                                                                                                        renderMode={"p"} />
                                                                                                                                ]} />,
                                                                                                                            <$ConditionalVisibilityWrapper key="p.UnitTesting.UnitTestOverview.text41$visibility"
                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.text41$visibility"
                                                                                                                                visible={ExpressionProperty({
                                                                                                                                    "expression": { "expr": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": "_2_Failed" } ] }, "then": { "type": "literal", "value": true }, "else": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": "_3_Success" } ] } }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                                                })}
                                                                                                                                contents={[
                                                                                                                                    <$Text key="p.UnitTesting.UnitTestOverview.text41"
                                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.text41"
                                                                                                                                        class={"mx-name-text41 text-detail"}
                                                                                                                                        caption={ExpressionProperty({
                                                                                                                                            "expression": { "expr": { "type": "function", "name": "+", "parameters": [ { "type": "literal", "value": "Completed test in " }, { "type": "variable", "variable": "currentObject", "path": "ReadableTime" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                                                        })}
                                                                                                                                        renderMode={"p"} />
                                                                                                                                ]} />,
                                                                                                                            <$ConditionalVisibilityWrapper key="p.UnitTesting.UnitTestOverview.text9$visibility"
                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.text9$visibility"
                                                                                                                                visible={ExpressionProperty({
                                                                                                                                    "expression": { "expr": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": "_2_Failed" } ] }, "then": { "type": "literal", "value": true }, "else": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": "_3_Success" } ] } }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                                                })}
                                                                                                                                contents={[
                                                                                                                                    <$Text key="p.UnitTesting.UnitTestOverview.text9"
                                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.text9"
                                                                                                                                        class={"mx-name-text9 text-detail"}
                                                                                                                                        caption={ExpressionProperty({
                                                                                                                                            "expression": { "expr": { "type": "function", "name": "+", "parameters": [ { "type": "literal", "value": "Last run was at " }, { "type": "function", "name": "_format", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "LastRun" }, { "type": "literal", "value": "{\"type\":\"custom\",\"pattern\":\"hh:mm aa, dd MMMM YYYY\"}" } ] } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                                                        })}
                                                                                                                                        renderMode={"span"} />
                                                                                                                                ]} />
                                                                                                                        ]}
                                                                                                                        ariaHidden={false} />
                                                                                                                ]} />,
                                                                                                            <$Div key="p.UnitTesting.UnitTestOverviewForm.layoutGrid6$row0$column1"
                                                                                                                $widgetId="p.UnitTesting.UnitTestOverviewForm.layoutGrid6$row0$column1"
                                                                                                                class={"col-lg-auto col-md-auto col-auto"}
                                                                                                                content={[
                                                                                                                    <$Container key="p.UnitTesting.UnitTestOverview.container14"
                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.container14"
                                                                                                                        class={"mx-name-container14 mx-unit-test-button-container-gap spacing-outer-top-medium row-right"}
                                                                                                                        renderMode={"div"}
                                                                                                                        content={[
                                                                                                                            <$ConditionalVisibilityWrapper key="p.UnitTesting.UnitTestOverview.actionButton3$visibility"
                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.actionButton3$visibility"
                                                                                                                                visible={ExpressionProperty({
                                                                                                                                    "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [ { "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" } ] }, "args": {} }
                                                                                                                                })}
                                                                                                                                contents={[
                                                                                                                                    <$ActionButton key="p.UnitTesting.UnitTestOverview.actionButton3"
                                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.actionButton3"
                                                                                                                                        buttonId={"p.UnitTesting.UnitTestOverview.actionButton3"}
                                                                                                                                        class={DynamicClassProperty({
                                                                                                                                            "staticClasses": "mx-name-actionButton3",
                                                                                                                                            "dynamicClasses": { "expr": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "unitTestView", "path": "IsEnabled" }, { "type": "literal", "value": false } ] }, "then": { "type": "literal", "value": "disabled" }, "else": { "type": "literal", "value": "" } }, "args": { "unitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                                                                        })}
                                                                                                                                        renderType={"button"}
                                                                                                                                        buttonClass={"btn-primary"}
                                                                                                                                        caption={ExpressionProperty({
                                                                                                                                            "expression": { "expr": { "type": "literal", "value": "Run test" }, "args": {} }
                                                                                                                                        })}
                                                                                                                                        tooltip={TextProperty({
                                                                                                                                            "value": ""
                                                                                                                                        })}
                                                                                                                                        icon={WebIconProperty({
                                                                                                                                            "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-controls-play" }
                                                                                                                                        })}
                                                                                                                                        action={ActionProperty({
                                                                                                                                            "action": { "type": "callMicroflow", "argMap": { "UnitTestRun": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" }, "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "0Vf7rsr/T1Kg/D022Wj+xA", "validate": "view", "allowedRoles": [ "Administrator", "User" ] }, "disabledDuringExecution": true },
                                                                                                                                            "abortOnServerValidation": true
                                                                                                                                        })} />
                                                                                                                                ]} />,
                                                                                                                            <$ConditionalVisibilityWrapper key="p.UnitTesting.UnitTestOverview.actionButton10$visibility"
                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.actionButton10$visibility"
                                                                                                                                visible={ExpressionProperty({
                                                                                                                                    "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [ { "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" } ] }, "args": {} }
                                                                                                                                })}
                                                                                                                                contents={[
                                                                                                                                    <$ActionButton key="p.UnitTesting.UnitTestOverview.actionButton10"
                                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.actionButton10"
                                                                                                                                        buttonId={"p.UnitTesting.UnitTestOverview.actionButton10"}
                                                                                                                                        class={DynamicClassProperty({
                                                                                                                                            "staticClasses": "mx-name-actionButton10 btn-bordered btn-primary",
                                                                                                                                            "dynamicClasses": { "expr": { "type": "conditional", "condition": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": null } ] }, "then": { "type": "literal", "value": true }, "else": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": "_1_Running" } ] } }, "then": { "type": "literal", "value": "disabled" }, "else": { "type": "literal", "value": "" } }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                                                        })}
                                                                                                                                        renderType={"button"}
                                                                                                                                        buttonClass={"btn-default"}
                                                                                                                                        caption={ExpressionProperty({
                                                                                                                                            "expression": { "expr": { "type": "literal", "value": "Reset test" }, "args": {} }
                                                                                                                                        })}
                                                                                                                                        tooltip={TextProperty({
                                                                                                                                            "value": ""
                                                                                                                                        })}
                                                                                                                                        icon={WebIconProperty({
                                                                                                                                            "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-repeat" }
                                                                                                                                        })}
                                                                                                                                        action={ActionProperty({
                                                                                                                                            "action": { "type": "callMicroflow", "argMap": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" }, "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "1oFPzkYhWVyF/2OucT6emw", "validate": "view", "allowedRoles": [ "Administrator", "User" ] }, "disabledDuringExecution": true },
                                                                                                                                            "abortOnServerValidation": true
                                                                                                                                        })} />
                                                                                                                                ]} />
                                                                                                                        ]}
                                                                                                                        ariaHidden={false} />
                                                                                                                ]} />
                                                                                                        ]} />
                                                                                                ]} />,
                                                                                            <$ConditionalVisibilityWrapper key="p.UnitTesting.UnitTestOverview.container30$visibility"
                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.container30$visibility"
                                                                                                visible={ExpressionProperty({
                                                                                                    "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": "_3_Success" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                })}
                                                                                                contents={[
                                                                                                    <$Container key="p.UnitTesting.UnitTestOverview.container30"
                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.container30"
                                                                                                        class={"mx-name-container30 spacing-outer-top-large"}
                                                                                                        renderMode={"div"}
                                                                                                        content={[
                                                                                                            <$Container key="p.UnitTesting.UnitTestOverview.container31"
                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.container31"
                                                                                                                class={"mx-name-container31 alert alert-success spacing-inner-top-medium spacing-inner-bottom-medium spacing-inner-left-medium spacing-inner-right-medium"}
                                                                                                                renderMode={"div"}
                                                                                                                content={[
                                                                                                                    <$Div key="p.UnitTesting.UnitTestOverview.layoutGrid8"
                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.layoutGrid8"
                                                                                                                        class={"mx-name-layoutGrid8 mx-layoutgrid mx-layoutgrid-fluid"}
                                                                                                                        content={[
                                                                                                                            <$Div key="p.UnitTesting.UnitTestOverviewForm.layoutGrid8$row0"
                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverviewForm.layoutGrid8$row0"
                                                                                                                                class={"row"}
                                                                                                                                content={[
                                                                                                                                    <$Div key="p.UnitTesting.UnitTestOverviewForm.layoutGrid8$row0$column0"
                                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverviewForm.layoutGrid8$row0$column0"
                                                                                                                                        class={"col-lg col-md col align-self-center"}
                                                                                                                                        content={[
                                                                                                                                            <$Container key="p.UnitTesting.UnitTestOverview.container42"
                                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.container42"
                                                                                                                                                class={"mx-name-container42 row-left"}
                                                                                                                                                renderMode={"div"}
                                                                                                                                                content={[
                                                                                                                                                    <$Image key="p.UnitTesting.UnitTestOverview.image8"
                                                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.image8"
                                                                                                                                                        datasource={"image"}
                                                                                                                                                        imageObject={WebStaticImageProperty({
                                                                                                                                                            "image": { "uri": "img/UnitTesting$Images$Success.png" }
                                                                                                                                                        })}
                                                                                                                                                        imageUrl={ExpressionProperty({
                                                                                                                                                            "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                        })}
                                                                                                                                                        isBackgroundImage={false}
                                                                                                                                                        onClickType={"action"}
                                                                                                                                                        alternativeText={ExpressionProperty({
                                                                                                                                                            "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                        })}
                                                                                                                                                        widthUnit={"auto"}
                                                                                                                                                        width={100}
                                                                                                                                                        heightUnit={"auto"}
                                                                                                                                                        height={100}
                                                                                                                                                        iconSize={14}
                                                                                                                                                        displayAs={"fullImage"}
                                                                                                                                                        responsive={true}
                                                                                                                                                        minHeightUnit={"none"}
                                                                                                                                                        minHeight={0}
                                                                                                                                                        maxHeightUnit={"none"}
                                                                                                                                                        maxHeight={0}
                                                                                                                                                        class={"mx-name-image8 mx-unit-test-icon-large"} />,
                                                                                                                                                    <$Container key="p.UnitTesting.UnitTestOverview.container53"
                                                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.container53"
                                                                                                                                                        class={"mx-name-container53 spacing-outer-left col-left"}
                                                                                                                                                        renderMode={"div"}
                                                                                                                                                        content={[
                                                                                                                                                            <$Text key="p.UnitTesting.UnitTestOverview.text57"
                                                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.text57"
                                                                                                                                                                class={"mx-name-text57 alert-title text-bold spacing-outer-bottom-none"}
                                                                                                                                                                caption={ExpressionProperty({
                                                                                                                                                                    "expression": { "expr": { "type": "literal", "value": "Test passed" }, "args": {} }
                                                                                                                                                                })}
                                                                                                                                                                renderMode={"h5"} />,
                                                                                                                                                            <$Text key="p.UnitTesting.UnitTestOverview.text62"
                                                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.text62"
                                                                                                                                                                class={"mx-name-text62 alert-description spacing-outer-bottom-none"}
                                                                                                                                                                caption={ExpressionProperty({
                                                                                                                                                                    "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "ResultMessage" }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                                                                                })}
                                                                                                                                                                renderMode={"p"} />
                                                                                                                                                        ]}
                                                                                                                                                        ariaHidden={false} />
                                                                                                                                                ]}
                                                                                                                                                ariaHidden={false} />
                                                                                                                                        ]} />
                                                                                                                                ]} />
                                                                                                                        ]} />
                                                                                                                ]}
                                                                                                                ariaHidden={false} />
                                                                                                        ]}
                                                                                                        ariaHidden={false} />
                                                                                                ]} />,
                                                                                            <$ConditionalVisibilityWrapper key="p.UnitTesting.UnitTestOverview.container33$visibility"
                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.container33$visibility"
                                                                                                visible={ExpressionProperty({
                                                                                                    "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": "_2_Failed" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                })}
                                                                                                contents={[
                                                                                                    <$Container key="p.UnitTesting.UnitTestOverview.container33"
                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.container33"
                                                                                                        class={"mx-name-container33 spacing-outer-top-large"}
                                                                                                        renderMode={"div"}
                                                                                                        content={[
                                                                                                            <$ConditionalVisibilityWrapper key="p.UnitTesting.UnitTestOverview.container45$visibility"
                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.container45$visibility"
                                                                                                                visible={ExpressionProperty({
                                                                                                                    "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "IsMf" }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                                })}
                                                                                                                contents={[
                                                                                                                    <$Container key="p.UnitTesting.UnitTestOverview.container45"
                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.container45"
                                                                                                                        class={"mx-name-container45"}
                                                                                                                        renderMode={"div"}
                                                                                                                        content={[
                                                                                                                            <$Container key="p.UnitTesting.UnitTestOverview.container46"
                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.container46"
                                                                                                                                class={"mx-name-container46 alert alert-danger spacing-inner-top-medium spacing-inner-bottom-medium spacing-inner-left-medium spacing-inner-right-medium"}
                                                                                                                                renderMode={"div"}
                                                                                                                                content={[
                                                                                                                                    <$Div key="p.UnitTesting.UnitTestOverview.layoutGrid11"
                                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.layoutGrid11"
                                                                                                                                        class={"mx-name-layoutGrid11 mx-layoutgrid mx-layoutgrid-fluid"}
                                                                                                                                        content={[
                                                                                                                                            <$Div key="p.UnitTesting.UnitTestOverviewForm.layoutGrid11$row0"
                                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverviewForm.layoutGrid11$row0"
                                                                                                                                                class={"row"}
                                                                                                                                                content={[
                                                                                                                                                    <$Div key="p.UnitTesting.UnitTestOverviewForm.layoutGrid11$row0$column0"
                                                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverviewForm.layoutGrid11$row0$column0"
                                                                                                                                                        class={"col-lg col-md col align-self-center"}
                                                                                                                                                        content={[
                                                                                                                                                            <$Container key="p.UnitTesting.UnitTestOverview.container48"
                                                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.container48"
                                                                                                                                                                class={"mx-name-container48 row-left"}
                                                                                                                                                                renderMode={"div"}
                                                                                                                                                                content={[
                                                                                                                                                                    <$Image key="p.UnitTesting.UnitTestOverview.image9"
                                                                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.image9"
                                                                                                                                                                        datasource={"image"}
                                                                                                                                                                        imageObject={WebStaticImageProperty({
                                                                                                                                                                            "image": { "uri": "img/UnitTesting$Images$Failed.png" }
                                                                                                                                                                        })}
                                                                                                                                                                        imageUrl={ExpressionProperty({
                                                                                                                                                                            "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                        })}
                                                                                                                                                                        isBackgroundImage={false}
                                                                                                                                                                        onClickType={"action"}
                                                                                                                                                                        alternativeText={ExpressionProperty({
                                                                                                                                                                            "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                        })}
                                                                                                                                                                        widthUnit={"auto"}
                                                                                                                                                                        width={100}
                                                                                                                                                                        heightUnit={"auto"}
                                                                                                                                                                        height={100}
                                                                                                                                                                        iconSize={14}
                                                                                                                                                                        displayAs={"fullImage"}
                                                                                                                                                                        responsive={true}
                                                                                                                                                                        minHeightUnit={"none"}
                                                                                                                                                                        minHeight={0}
                                                                                                                                                                        maxHeightUnit={"none"}
                                                                                                                                                                        maxHeight={0}
                                                                                                                                                                        class={"mx-name-image9 mx-unit-test-icon-large"} />,
                                                                                                                                                                    <$Container key="p.UnitTesting.UnitTestOverview.container50"
                                                                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.container50"
                                                                                                                                                                        class={"mx-name-container50 spacing-outer-left col-left"}
                                                                                                                                                                        renderMode={"div"}
                                                                                                                                                                        content={[
                                                                                                                                                                            <$Text key="p.UnitTesting.UnitTestOverview.text69"
                                                                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.text69"
                                                                                                                                                                                class={"mx-name-text69 alert-title text-bold spacing-outer-bottom-none"}
                                                                                                                                                                                caption={ExpressionProperty({
                                                                                                                                                                                    "expression": { "expr": { "type": "literal", "value": "Test failed" }, "args": {} }
                                                                                                                                                                                })}
                                                                                                                                                                                renderMode={"h5"} />,
                                                                                                                                                                            <$Text key="p.UnitTesting.UnitTestOverview.text68"
                                                                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.text68"
                                                                                                                                                                                class={"mx-name-text68 alert-description spacing-outer-bottom-none"}
                                                                                                                                                                                caption={ExpressionProperty({
                                                                                                                                                                                    "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "ResultMessage" }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                                                                                                })}
                                                                                                                                                                                renderMode={"p"} />
                                                                                                                                                                        ]}
                                                                                                                                                                        ariaHidden={false} />
                                                                                                                                                                ]}
                                                                                                                                                                ariaHidden={false} />
                                                                                                                                                        ]} />
                                                                                                                                                ]} />
                                                                                                                                        ]} />
                                                                                                                                ]}
                                                                                                                                ariaHidden={false} />
                                                                                                                        ]}
                                                                                                                        ariaHidden={false} />
                                                                                                                ]} />,
                                                                                                            <$ConditionalVisibilityWrapper key="p.UnitTesting.UnitTestOverview.container34$visibility"
                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.container34$visibility"
                                                                                                                visible={ExpressionProperty({
                                                                                                                    "expression": { "expr": { "type": "function", "name": "not", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "IsMf" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                                })}
                                                                                                                contents={[
                                                                                                                    <$Container key="p.UnitTesting.UnitTestOverview.container34"
                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.container34"
                                                                                                                        class={"mx-name-container34 alert alert-danger spacing-inner-top-none spacing-inner-bottom-none spacing-inner-left-none spacing-inner-right-none"}
                                                                                                                        renderMode={"div"}
                                                                                                                        content={[
                                                                                                                            <$Accordion key="p.UnitTesting.UnitTestOverview.accordion4"
                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.accordion4"
                                                                                                                                advancedMode={false}
                                                                                                                                groups={[
                                                                                                                                    {
                                                                                                                                        "headerRenderMode": "custom",
                                                                                                                                        "headerText": ExpressionProperty({
                                                                                                                                            "expression": { "expr": { "type": "literal", "value": "Header" }, "args": {} }
                                                                                                                                        }),
                                                                                                                                        "headerHeading": "headingThree",
                                                                                                                                        "headerContent": [
                                                                                                                                            <$Div key="p.UnitTesting.UnitTestOverview.layoutGrid9"
                                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.layoutGrid9"
                                                                                                                                                class={"mx-name-layoutGrid9 mx-layoutgrid mx-layoutgrid-fluid"}
                                                                                                                                                content={[
                                                                                                                                                    <$Div key="p.UnitTesting.UnitTestOverviewForm.layoutGrid9$row0"
                                                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverviewForm.layoutGrid9$row0"
                                                                                                                                                        class={"row"}
                                                                                                                                                        content={[
                                                                                                                                                            <$Div key="p.UnitTesting.UnitTestOverviewForm.layoutGrid9$row0$column0"
                                                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverviewForm.layoutGrid9$row0$column0"
                                                                                                                                                                class={"col-lg col-md col align-self-center"}
                                                                                                                                                                content={[
                                                                                                                                                                    <$Container key="p.UnitTesting.UnitTestOverview.container49"
                                                                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.container49"
                                                                                                                                                                        class={"mx-name-container49 row-left"}
                                                                                                                                                                        renderMode={"div"}
                                                                                                                                                                        content={[
                                                                                                                                                                            <$Image key="p.UnitTesting.UnitTestOverview.image11"
                                                                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.image11"
                                                                                                                                                                                datasource={"image"}
                                                                                                                                                                                imageObject={WebStaticImageProperty({
                                                                                                                                                                                    "image": { "uri": "img/UnitTesting$Images$Failed.png" }
                                                                                                                                                                                })}
                                                                                                                                                                                imageUrl={ExpressionProperty({
                                                                                                                                                                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                                })}
                                                                                                                                                                                isBackgroundImage={false}
                                                                                                                                                                                onClickType={"action"}
                                                                                                                                                                                alternativeText={ExpressionProperty({
                                                                                                                                                                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                                })}
                                                                                                                                                                                widthUnit={"auto"}
                                                                                                                                                                                width={100}
                                                                                                                                                                                heightUnit={"auto"}
                                                                                                                                                                                height={100}
                                                                                                                                                                                iconSize={14}
                                                                                                                                                                                displayAs={"fullImage"}
                                                                                                                                                                                responsive={true}
                                                                                                                                                                                minHeightUnit={"none"}
                                                                                                                                                                                minHeight={0}
                                                                                                                                                                                maxHeightUnit={"none"}
                                                                                                                                                                                maxHeight={0}
                                                                                                                                                                                class={"mx-name-image11 mx-unit-test-icon-large"} />,
                                                                                                                                                                            <$Container key="p.UnitTesting.UnitTestOverview.container51"
                                                                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.container51"
                                                                                                                                                                                class={"mx-name-container51 spacing-outer-left col-left"}
                                                                                                                                                                                renderMode={"div"}
                                                                                                                                                                                content={[
                                                                                                                                                                                    <$Text key="p.UnitTesting.UnitTestOverview.text70"
                                                                                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.text70"
                                                                                                                                                                                        class={"mx-name-text70 alert-title text-bold spacing-outer-bottom-none"}
                                                                                                                                                                                        caption={ExpressionProperty({
                                                                                                                                                                                            "expression": { "expr": { "type": "literal", "value": "Test failed" }, "args": {} }
                                                                                                                                                                                        })}
                                                                                                                                                                                        renderMode={"h5"} />,
                                                                                                                                                                                    <$Text key="p.UnitTesting.UnitTestOverview.text71"
                                                                                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.text71"
                                                                                                                                                                                        class={"mx-name-text71 alert-description spacing-outer-bottom-none"}
                                                                                                                                                                                        caption={ExpressionProperty({
                                                                                                                                                                                            "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "ResultMessage" }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                                                                                                        })}
                                                                                                                                                                                        renderMode={"p"} />
                                                                                                                                                                                ]}
                                                                                                                                                                                ariaHidden={false} />
                                                                                                                                                                        ]}
                                                                                                                                                                        ariaHidden={false} />
                                                                                                                                                                ]} />
                                                                                                                                                        ]} />
                                                                                                                                                ]} />
                                                                                                                                        ],
                                                                                                                                        "content": [
                                                                                                                                            <$Container key="p.UnitTesting.UnitTestOverview.container27"
                                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.container27"
                                                                                                                                                class={"mx-name-container27 spacing-outer-bottom-medium"}
                                                                                                                                                renderMode={"div"}
                                                                                                                                                content={[
                                                                                                                                                    <$Text key="p.UnitTesting.UnitTestOverview.text33"
                                                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.text33"
                                                                                                                                                        class={"mx-name-text33 text-semibold"}
                                                                                                                                                        caption={ExpressionProperty({
                                                                                                                                                            "expression": { "expr": { "type": "literal", "value": "Last step" }, "args": {} }
                                                                                                                                                        })}
                                                                                                                                                        renderMode={"p"} />,
                                                                                                                                                    <$ConditionalVisibilityWrapper key="p.UnitTesting.UnitTestOverview.text34$visibility"
                                                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.text34$visibility"
                                                                                                                                                        visible={ExpressionProperty({
                                                                                                                                                            "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "function", "name": "trim", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "LastStep" } ] }, { "type": "literal", "value": "" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                                                                        })}
                                                                                                                                                        contents={[
                                                                                                                                                            <$Text key="p.UnitTesting.UnitTestOverview.text34"
                                                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.text34"
                                                                                                                                                                class={"mx-name-text34"}
                                                                                                                                                                caption={ExpressionProperty({
                                                                                                                                                                    "expression": { "expr": { "type": "literal", "value": "No last step available" }, "args": {} }
                                                                                                                                                                })}
                                                                                                                                                                renderMode={"span"} />
                                                                                                                                                        ]} />,
                                                                                                                                                    <$ConditionalVisibilityWrapper key="p.UnitTesting.UnitTestOverview.text35$visibility"
                                                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.text35$visibility"
                                                                                                                                                        visible={ExpressionProperty({
                                                                                                                                                            "expression": { "expr": { "type": "function", "name": "!=", "parameters": [ { "type": "function", "name": "trim", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "LastStep" } ] }, { "type": "literal", "value": "" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                                                                        })}
                                                                                                                                                        contents={[
                                                                                                                                                            <$Text key="p.UnitTesting.UnitTestOverview.text35"
                                                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.text35"
                                                                                                                                                                class={"mx-name-text35"}
                                                                                                                                                                caption={ExpressionProperty({
                                                                                                                                                                    "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "LastStep" }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                                                                                })}
                                                                                                                                                                renderMode={"p"} />
                                                                                                                                                        ]} />
                                                                                                                                                ]}
                                                                                                                                                ariaHidden={false} />,
                                                                                                                                            <$Container key="p.UnitTesting.UnitTestOverview.container35"
                                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.container35"
                                                                                                                                                class={"mx-name-container35"}
                                                                                                                                                renderMode={"div"}
                                                                                                                                                content={[
                                                                                                                                                    <$Text key="p.UnitTesting.UnitTestOverview.text36"
                                                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.text36"
                                                                                                                                                        class={"mx-name-text36 text-semibold"}
                                                                                                                                                        caption={ExpressionProperty({
                                                                                                                                                            "expression": { "expr": { "type": "literal", "value": "Stack trace" }, "args": {} }
                                                                                                                                                        })}
                                                                                                                                                        renderMode={"p"} />,
                                                                                                                                                    <$ConditionalVisibilityWrapper key="p.UnitTesting.UnitTestOverview.text49$visibility"
                                                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.text49$visibility"
                                                                                                                                                        visible={ExpressionProperty({
                                                                                                                                                            "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "function", "name": "trim", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "StackTrace" } ] }, { "type": "literal", "value": "" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                                                                        })}
                                                                                                                                                        contents={[
                                                                                                                                                            <$Text key="p.UnitTesting.UnitTestOverview.text49"
                                                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.text49"
                                                                                                                                                                class={"mx-name-text49"}
                                                                                                                                                                caption={ExpressionProperty({
                                                                                                                                                                    "expression": { "expr": { "type": "literal", "value": "No stack trace available" }, "args": {} }
                                                                                                                                                                })}
                                                                                                                                                                renderMode={"span"} />
                                                                                                                                                        ]} />,
                                                                                                                                                    <$ConditionalVisibilityWrapper key="p.UnitTesting.UnitTestOverview.text56$visibility"
                                                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.text56$visibility"
                                                                                                                                                        visible={ExpressionProperty({
                                                                                                                                                            "expression": { "expr": { "type": "function", "name": "!=", "parameters": [ { "type": "function", "name": "trim", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "StackTrace" } ] }, { "type": "literal", "value": "" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                                                                        })}
                                                                                                                                                        contents={[
                                                                                                                                                            <$Text key="p.UnitTesting.UnitTestOverview.text56"
                                                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.text56"
                                                                                                                                                                class={"mx-name-text56"}
                                                                                                                                                                caption={ExpressionProperty({
                                                                                                                                                                    "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "StackTrace" }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                                                                                })}
                                                                                                                                                                renderMode={"p"} />
                                                                                                                                                        ]} />
                                                                                                                                                ]}
                                                                                                                                                ariaHidden={false} />
                                                                                                                                        ],
                                                                                                                                        "visible": ExpressionProperty({
                                                                                                                                            "expression": { "expr": { "type": "literal", "value": true }, "args": {} }
                                                                                                                                        }),
                                                                                                                                        "loadContent": "always",
                                                                                                                                        "initialCollapsedState": "collapsed",
                                                                                                                                        "initiallyCollapsed": ExpressionProperty({
                                                                                                                                            "expression": { "expr": { "type": "literal", "value": true }, "args": {} }
                                                                                                                                        })
                                                                                                                                    }
                                                                                                                                ]}
                                                                                                                                collapsible={true}
                                                                                                                                expandBehavior={"singleExpanded"}
                                                                                                                                animate={false}
                                                                                                                                showIcon={"right"}
                                                                                                                                animateIcon={true}
                                                                                                                                class={"mx-name-accordion4 mx-unit-test-result-failed widget-accordion-bordered-all"} />
                                                                                                                        ]}
                                                                                                                        ariaHidden={false} />
                                                                                                                ]} />
                                                                                                        ]}
                                                                                                        ariaHidden={false} />
                                                                                                ]} />,
                                                                                            <$ConditionalVisibilityWrapper key="p.UnitTesting.UnitTestOverview.container1$visibility"
                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.container1$visibility"
                                                                                                visible={ExpressionProperty({
                                                                                                    "expression": { "expr": { "type": "conditional", "condition": { "type": "variable", "variable": "currentObject", "path": "IsMf" }, "then": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": "_2_Failed" } ] }, "then": { "type": "literal", "value": true }, "else": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": "_3_Success" } ] } }, "else": { "type": "literal", "value": false } }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                })}
                                                                                                contents={[
                                                                                                    <$Container key="p.UnitTesting.UnitTestOverview.container1"
                                                                                                        $widgetId="p.UnitTesting.UnitTestOverview.container1"
                                                                                                        class={"mx-name-container1 spacing-outer-top-large"}
                                                                                                        renderMode={"div"}
                                                                                                        content={[
                                                                                                            <$Fragment key="p.UnitTesting.UnitTestOverview.snippetCall1"
                                                                                                                $widgetId="p.UnitTesting.UnitTestOverview.snippetCall1"
                                                                                                                content={[
                                                                                                                    <$Div key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.layoutGrid1"
                                                                                                                        $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.layoutGrid1"
                                                                                                                        class={"mx-name-layoutGrid1 mx-layoutgrid mx-layoutgrid-fluid"}
                                                                                                                        content={[
                                                                                                                            <$Div key="p.UnitTesting.UnitTestOverviewForm.layoutGrid1$row0.425"
                                                                                                                                $widgetId="p.UnitTesting.UnitTestOverviewForm.layoutGrid1$row0.425"
                                                                                                                                class={"row"}
                                                                                                                                content={[
                                                                                                                                    <$Div key="p.UnitTesting.UnitTestOverviewForm.layoutGrid1$row0$column0.426"
                                                                                                                                        $widgetId="p.UnitTesting.UnitTestOverviewForm.layoutGrid1$row0$column0.426"
                                                                                                                                        class={"col-lg col-md col"}
                                                                                                                                        content={[
                                                                                                                                            <$ListView key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1"
                                                                                                                                                $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1"
                                                                                                                                                class={"mx-name-listView1 mx-unit-test-timeline-listview listview-stylingless"}
                                                                                                                                                listValue={DatabaseObjectListProperty({
                                                                                                                                                    "dataSourceId": "p.43",
                                                                                                                                                    "entity": "UnitTesting.TestActivity",
                                                                                                                                                    "scope": "p.UnitTesting.UnitTestOverview.dataView1",
                                                                                                                                                    "operationId": "ivbmHNMYJ1WZVJUhLEUdRg",
                                                                                                                                                    "sort": [
                                                                                                                                                        [
                                                                                                                                                            "Sequence",
                                                                                                                                                            "asc"
                                                                                                                                                        ]
                                                                                                                                                    ],
                                                                                                                                                    "arguments": {
                                                                                                                                                        "UnitTest": [
                                                                                                                                                            "p.UnitTesting.UnitTestOverview.dataView1"
                                                                                                                                                        ],
                                                                                                                                                        "CurrentObject": [
                                                                                                                                                            "p.UnitTesting.UnitTestOverview.dataView1"
                                                                                                                                                        ]
                                                                                                                                                    },
                                                                                                                                                    "constraints": { "type": "function", "name": "=", "parameters": [ { "type": "attribute", "attribute": "UnitTesting.TestActivity_UnitTest", "context": "UnitTesting.TestActivity", "attributeType": "ObjectReference" }, { "type": "variable", "name": "UnitTest" } ] }
                                                                                                                                                })}
                                                                                                                                                itemTemplate={TemplatedWidgetProperty({
                                                                                                                                                    "dataSourceId": "p.43",
                                                                                                                                                    "editable": false,
                                                                                                                                                    "children": () => [
                                                                                                                                                        <$ConditionalVisibilityWrapper key="p.429"
                                                                                                                                                            $widgetId="p.429"
                                                                                                                                                            visible={ExpressionProperty({
                                                                                                                                                                "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "type" }, { "type": "literal", "value": "UnitTesting.AssertionActivity" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                            })}
                                                                                                                                                            contents={[
                                                                                                                                                                <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container12$visibility"
                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container12$visibility"
                                                                                                                                                                    visible={ExpressionProperty({
                                                                                                                                                                        "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": "_3_Success" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                    })}
                                                                                                                                                                    contents={[
                                                                                                                                                                        <$Container key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container12"
                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container12"
                                                                                                                                                                            class={"mx-name-container12 mx-unit-test-timeline-item mx-unit-test-timeline-item-static"}
                                                                                                                                                                            renderMode={"div"}
                                                                                                                                                                            content={[
                                                                                                                                                                                <$Container key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container15"
                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container15"
                                                                                                                                                                                    class={"mx-name-container15 mx-unit-test-timeline-circle"}
                                                                                                                                                                                    renderMode={"div"}
                                                                                                                                                                                    ariaHidden={false} />,
                                                                                                                                                                                <$Container key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container1"
                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container1"
                                                                                                                                                                                    class={"mx-name-container1 mx-unit-test-timeline-static-content mx-unit-test-default-container-gap row-left"}
                                                                                                                                                                                    renderMode={"div"}
                                                                                                                                                                                    content={[
                                                                                                                                                                                        <$Fragment key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.snippetCall2"
                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.snippetCall2"
                                                                                                                                                                                            content={[
                                                                                                                                                                                                <$Container key="p.UnitTesting.SNIP_AssertionActivity_Status.container33"
                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_AssertionActivity_Status.container33"
                                                                                                                                                                                                    class={"mx-name-container33"}
                                                                                                                                                                                                    renderMode={"div"}
                                                                                                                                                                                                    content={[
                                                                                                                                                                                                        <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_AssertionActivity_Status.image3$visibility"
                                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_AssertionActivity_Status.image3$visibility"
                                                                                                                                                                                                            visible={ExpressionProperty({
                                                                                                                                                                                                                "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "AssertionActivity", "path": "Result" }, { "type": "literal", "value": "_2_Failed" } ] }, "args": { "AssertionActivity": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                                            })}
                                                                                                                                                                                                            contents={[
                                                                                                                                                                                                                <$Image key="p.UnitTesting.SNIP_AssertionActivity_Status.image3"
                                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_AssertionActivity_Status.image3"
                                                                                                                                                                                                                    datasource={"image"}
                                                                                                                                                                                                                    imageObject={WebStaticImageProperty({
                                                                                                                                                                                                                        "image": { "uri": "img/UnitTesting$Images$Failed.png" }
                                                                                                                                                                                                                    })}
                                                                                                                                                                                                                    imageUrl={ExpressionProperty({
                                                                                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                                                                    })}
                                                                                                                                                                                                                    isBackgroundImage={false}
                                                                                                                                                                                                                    onClickType={"action"}
                                                                                                                                                                                                                    alternativeText={ExpressionProperty({
                                                                                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                                                                    })}
                                                                                                                                                                                                                    widthUnit={"auto"}
                                                                                                                                                                                                                    width={100}
                                                                                                                                                                                                                    heightUnit={"auto"}
                                                                                                                                                                                                                    height={100}
                                                                                                                                                                                                                    iconSize={14}
                                                                                                                                                                                                                    displayAs={"fullImage"}
                                                                                                                                                                                                                    responsive={true}
                                                                                                                                                                                                                    minHeightUnit={"none"}
                                                                                                                                                                                                                    minHeight={0}
                                                                                                                                                                                                                    maxHeightUnit={"none"}
                                                                                                                                                                                                                    maxHeight={0}
                                                                                                                                                                                                                    class={"mx-name-image3 mx-unit-test-icon-large"} />
                                                                                                                                                                                                            ]} />,
                                                                                                                                                                                                        <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_AssertionActivity_Status.image2$visibility"
                                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_AssertionActivity_Status.image2$visibility"
                                                                                                                                                                                                            visible={ExpressionProperty({
                                                                                                                                                                                                                "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "AssertionActivity", "path": "Result" }, { "type": "literal", "value": "_3_Success" } ] }, "args": { "AssertionActivity": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                                            })}
                                                                                                                                                                                                            contents={[
                                                                                                                                                                                                                <$Image key="p.UnitTesting.SNIP_AssertionActivity_Status.image2"
                                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_AssertionActivity_Status.image2"
                                                                                                                                                                                                                    datasource={"image"}
                                                                                                                                                                                                                    imageObject={WebStaticImageProperty({
                                                                                                                                                                                                                        "image": { "uri": "img/UnitTesting$Images$Success.png" }
                                                                                                                                                                                                                    })}
                                                                                                                                                                                                                    imageUrl={ExpressionProperty({
                                                                                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                                                                    })}
                                                                                                                                                                                                                    isBackgroundImage={false}
                                                                                                                                                                                                                    onClickType={"action"}
                                                                                                                                                                                                                    alternativeText={ExpressionProperty({
                                                                                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                                                                    })}
                                                                                                                                                                                                                    widthUnit={"auto"}
                                                                                                                                                                                                                    width={100}
                                                                                                                                                                                                                    heightUnit={"auto"}
                                                                                                                                                                                                                    height={100}
                                                                                                                                                                                                                    iconSize={14}
                                                                                                                                                                                                                    displayAs={"fullImage"}
                                                                                                                                                                                                                    responsive={true}
                                                                                                                                                                                                                    minHeightUnit={"none"}
                                                                                                                                                                                                                    minHeight={0}
                                                                                                                                                                                                                    maxHeightUnit={"none"}
                                                                                                                                                                                                                    maxHeight={0}
                                                                                                                                                                                                                    class={"mx-name-image2 mx-unit-test-icon-large"} />
                                                                                                                                                                                                            ]} />
                                                                                                                                                                                                    ]}
                                                                                                                                                                                                    ariaHidden={false} />
                                                                                                                                                                                            ]} />,
                                                                                                                                                                                        <$Container key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container8"
                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container8"
                                                                                                                                                                                            class={"mx-name-container8 spacing-outer-left col-left"}
                                                                                                                                                                                            renderMode={"div"}
                                                                                                                                                                                            content={[
                                                                                                                                                                                                <$Text key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text8"
                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text8"
                                                                                                                                                                                                    class={"mx-name-text8 text-semibold spacing-outer-bottom-none"}
                                                                                                                                                                                                    caption={ExpressionProperty({
                                                                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "Assertion" }, "args": {} }
                                                                                                                                                                                                    })}
                                                                                                                                                                                                    renderMode={"p"} />,
                                                                                                                                                                                                <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text3$visibility"
                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text3$visibility"
                                                                                                                                                                                                    visible={ExpressionProperty({
                                                                                                                                                                                                        "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "function", "name": "trim", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Name" } ] }, { "type": "literal", "value": "" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                                    })}
                                                                                                                                                                                                    contents={[
                                                                                                                                                                                                        <$Text key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text3"
                                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text3"
                                                                                                                                                                                                            class={"mx-name-text3 text-detail"}
                                                                                                                                                                                                            caption={ExpressionProperty({
                                                                                                                                                                                                                "expression": { "expr": { "type": "literal", "value": "Unnamed assertion" }, "args": {} }
                                                                                                                                                                                                            })}
                                                                                                                                                                                                            renderMode={"span"} />
                                                                                                                                                                                                    ]} />,
                                                                                                                                                                                                <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text13$visibility"
                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text13$visibility"
                                                                                                                                                                                                    visible={ExpressionProperty({
                                                                                                                                                                                                        "expression": { "expr": { "type": "function", "name": "!=", "parameters": [ { "type": "function", "name": "trim", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Name" } ] }, { "type": "literal", "value": "" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                                    })}
                                                                                                                                                                                                    contents={[
                                                                                                                                                                                                        <$Text key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text13"
                                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text13"
                                                                                                                                                                                                            class={"mx-name-text13 text-detail"}
                                                                                                                                                                                                            caption={ExpressionProperty({
                                                                                                                                                                                                                "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "Name" }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                                            })}
                                                                                                                                                                                                            renderMode={"span"} />
                                                                                                                                                                                                    ]} />
                                                                                                                                                                                            ]}
                                                                                                                                                                                            ariaHidden={false} />
                                                                                                                                                                                    ]}
                                                                                                                                                                                    ariaHidden={false} />
                                                                                                                                                                            ]}
                                                                                                                                                                            ariaHidden={false} />
                                                                                                                                                                    ]} />,
                                                                                                                                                                <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container28$visibility"
                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container28$visibility"
                                                                                                                                                                    visible={ExpressionProperty({
                                                                                                                                                                        "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": "_2_Failed" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                    })}
                                                                                                                                                                    contents={[
                                                                                                                                                                        <$Container key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container28"
                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container28"
                                                                                                                                                                            class={"mx-name-container28 mx-unit-test-timeline-item mx-unit-test-timeline-item-expandable"}
                                                                                                                                                                            renderMode={"div"}
                                                                                                                                                                            content={[
                                                                                                                                                                                <$Container key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container29"
                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container29"
                                                                                                                                                                                    class={"mx-name-container29 mx-unit-test-timeline-circle"}
                                                                                                                                                                                    renderMode={"div"}
                                                                                                                                                                                    ariaHidden={false} />,
                                                                                                                                                                                <$Accordion key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.accordion3"
                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.accordion3"
                                                                                                                                                                                    advancedMode={false}
                                                                                                                                                                                    groups={[
                                                                                                                                                                                        {
                                                                                                                                                                                            "headerRenderMode": "custom",
                                                                                                                                                                                            "headerText": ExpressionProperty({
                                                                                                                                                                                                "expression": { "expr": { "type": "literal", "value": "Header" }, "args": {} }
                                                                                                                                                                                            }),
                                                                                                                                                                                            "headerHeading": "headingThree",
                                                                                                                                                                                            "headerContent": [
                                                                                                                                                                                                <$Container key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container32"
                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container32"
                                                                                                                                                                                                    class={"mx-name-container32 mx-unit-test-default-container-gap row-left"}
                                                                                                                                                                                                    renderMode={"div"}
                                                                                                                                                                                                    content={[
                                                                                                                                                                                                        <$Fragment key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.snippetCall4"
                                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.snippetCall4"
                                                                                                                                                                                                            content={[
                                                                                                                                                                                                                <$Container key="p.UnitTesting.SNIP_AssertionActivity_Status.container33.468"
                                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_AssertionActivity_Status.container33.468"
                                                                                                                                                                                                                    class={"mx-name-container33"}
                                                                                                                                                                                                                    renderMode={"div"}
                                                                                                                                                                                                                    content={[
                                                                                                                                                                                                                        <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_AssertionActivity_Status.image3$visibility.469"
                                                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_AssertionActivity_Status.image3$visibility.469"
                                                                                                                                                                                                                            visible={ExpressionProperty({
                                                                                                                                                                                                                                "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "AssertionActivity", "path": "Result" }, { "type": "literal", "value": "_2_Failed" } ] }, "args": { "AssertionActivity": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                                                            })}
                                                                                                                                                                                                                            contents={[
                                                                                                                                                                                                                                <$Image key="p.UnitTesting.SNIP_AssertionActivity_Status.image3.469"
                                                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_AssertionActivity_Status.image3.469"
                                                                                                                                                                                                                                    datasource={"image"}
                                                                                                                                                                                                                                    imageObject={WebStaticImageProperty({
                                                                                                                                                                                                                                        "image": { "uri": "img/UnitTesting$Images$Failed.png" }
                                                                                                                                                                                                                                    })}
                                                                                                                                                                                                                                    imageUrl={ExpressionProperty({
                                                                                                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                                                                                    })}
                                                                                                                                                                                                                                    isBackgroundImage={false}
                                                                                                                                                                                                                                    onClickType={"action"}
                                                                                                                                                                                                                                    alternativeText={ExpressionProperty({
                                                                                                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                                                                                    })}
                                                                                                                                                                                                                                    widthUnit={"auto"}
                                                                                                                                                                                                                                    width={100}
                                                                                                                                                                                                                                    heightUnit={"auto"}
                                                                                                                                                                                                                                    height={100}
                                                                                                                                                                                                                                    iconSize={14}
                                                                                                                                                                                                                                    displayAs={"fullImage"}
                                                                                                                                                                                                                                    responsive={true}
                                                                                                                                                                                                                                    minHeightUnit={"none"}
                                                                                                                                                                                                                                    minHeight={0}
                                                                                                                                                                                                                                    maxHeightUnit={"none"}
                                                                                                                                                                                                                                    maxHeight={0}
                                                                                                                                                                                                                                    class={"mx-name-image3 mx-unit-test-icon-large"} />
                                                                                                                                                                                                                            ]} />,
                                                                                                                                                                                                                        <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_AssertionActivity_Status.image2$visibility.470"
                                                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_AssertionActivity_Status.image2$visibility.470"
                                                                                                                                                                                                                            visible={ExpressionProperty({
                                                                                                                                                                                                                                "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "AssertionActivity", "path": "Result" }, { "type": "literal", "value": "_3_Success" } ] }, "args": { "AssertionActivity": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                                                            })}
                                                                                                                                                                                                                            contents={[
                                                                                                                                                                                                                                <$Image key="p.UnitTesting.SNIP_AssertionActivity_Status.image2.470"
                                                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_AssertionActivity_Status.image2.470"
                                                                                                                                                                                                                                    datasource={"image"}
                                                                                                                                                                                                                                    imageObject={WebStaticImageProperty({
                                                                                                                                                                                                                                        "image": { "uri": "img/UnitTesting$Images$Success.png" }
                                                                                                                                                                                                                                    })}
                                                                                                                                                                                                                                    imageUrl={ExpressionProperty({
                                                                                                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                                                                                    })}
                                                                                                                                                                                                                                    isBackgroundImage={false}
                                                                                                                                                                                                                                    onClickType={"action"}
                                                                                                                                                                                                                                    alternativeText={ExpressionProperty({
                                                                                                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                                                                                    })}
                                                                                                                                                                                                                                    widthUnit={"auto"}
                                                                                                                                                                                                                                    width={100}
                                                                                                                                                                                                                                    heightUnit={"auto"}
                                                                                                                                                                                                                                    height={100}
                                                                                                                                                                                                                                    iconSize={14}
                                                                                                                                                                                                                                    displayAs={"fullImage"}
                                                                                                                                                                                                                                    responsive={true}
                                                                                                                                                                                                                                    minHeightUnit={"none"}
                                                                                                                                                                                                                                    minHeight={0}
                                                                                                                                                                                                                                    maxHeightUnit={"none"}
                                                                                                                                                                                                                                    maxHeight={0}
                                                                                                                                                                                                                                    class={"mx-name-image2 mx-unit-test-icon-large"} />
                                                                                                                                                                                                                            ]} />
                                                                                                                                                                                                                    ]}
                                                                                                                                                                                                                    ariaHidden={false} />
                                                                                                                                                                                                            ]} />,
                                                                                                                                                                                                        <$Container key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container34"
                                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container34"
                                                                                                                                                                                                            class={"mx-name-container34 spacing-outer-left col-left"}
                                                                                                                                                                                                            renderMode={"div"}
                                                                                                                                                                                                            content={[
                                                                                                                                                                                                                <$Text key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text29"
                                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text29"
                                                                                                                                                                                                                    class={"mx-name-text29 text-semibold spacing-outer-bottom-none"}
                                                                                                                                                                                                                    caption={ExpressionProperty({
                                                                                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "Assertion" }, "args": {} }
                                                                                                                                                                                                                    })}
                                                                                                                                                                                                                    renderMode={"p"} />,
                                                                                                                                                                                                                <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text30$visibility"
                                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text30$visibility"
                                                                                                                                                                                                                    visible={ExpressionProperty({
                                                                                                                                                                                                                        "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "function", "name": "trim", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Name" } ] }, { "type": "literal", "value": "" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                                                    })}
                                                                                                                                                                                                                    contents={[
                                                                                                                                                                                                                        <$Text key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text30"
                                                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text30"
                                                                                                                                                                                                                            class={"mx-name-text30 text-detail"}
                                                                                                                                                                                                                            caption={ExpressionProperty({
                                                                                                                                                                                                                                "expression": { "expr": { "type": "literal", "value": "Unnamed assertion" }, "args": {} }
                                                                                                                                                                                                                            })}
                                                                                                                                                                                                                            renderMode={"span"} />
                                                                                                                                                                                                                    ]} />,
                                                                                                                                                                                                                <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text32$visibility"
                                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text32$visibility"
                                                                                                                                                                                                                    visible={ExpressionProperty({
                                                                                                                                                                                                                        "expression": { "expr": { "type": "function", "name": "!=", "parameters": [ { "type": "function", "name": "trim", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Name" } ] }, { "type": "literal", "value": "" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                                                    })}
                                                                                                                                                                                                                    contents={[
                                                                                                                                                                                                                        <$Text key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text32"
                                                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text32"
                                                                                                                                                                                                                            class={"mx-name-text32 mx-unit-test-single-line text-detail"}
                                                                                                                                                                                                                            caption={ExpressionProperty({
                                                                                                                                                                                                                                "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "Name" }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                                                            })}
                                                                                                                                                                                                                            renderMode={"span"} />
                                                                                                                                                                                                                    ]} />
                                                                                                                                                                                                            ]}
                                                                                                                                                                                                            ariaHidden={false} />
                                                                                                                                                                                                    ]}
                                                                                                                                                                                                    ariaHidden={false} />
                                                                                                                                                                                            ],
                                                                                                                                                                                            "content": [
                                                                                                                                                                                                <$Container key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container37"
                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container37"
                                                                                                                                                                                                    class={"mx-name-container37"}
                                                                                                                                                                                                    renderMode={"div"}
                                                                                                                                                                                                    content={[
                                                                                                                                                                                                        <$Text key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text38"
                                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text38"
                                                                                                                                                                                                            class={"mx-name-text38 text-semibold"}
                                                                                                                                                                                                            caption={ExpressionProperty({
                                                                                                                                                                                                                "expression": { "expr": { "type": "literal", "value": "Name" }, "args": {} }
                                                                                                                                                                                                            })}
                                                                                                                                                                                                            renderMode={"p"} />,
                                                                                                                                                                                                        <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text33$visibility"
                                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text33$visibility"
                                                                                                                                                                                                            visible={ExpressionProperty({
                                                                                                                                                                                                                "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "function", "name": "trim", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Name" } ] }, { "type": "literal", "value": "" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                                            })}
                                                                                                                                                                                                            contents={[
                                                                                                                                                                                                                <$Text key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text33"
                                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text33"
                                                                                                                                                                                                                    class={"mx-name-text33 text-detail"}
                                                                                                                                                                                                                    caption={ExpressionProperty({
                                                                                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "Unnamed assertion" }, "args": {} }
                                                                                                                                                                                                                    })}
                                                                                                                                                                                                                    renderMode={"span"} />
                                                                                                                                                                                                            ]} />,
                                                                                                                                                                                                        <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text34$visibility"
                                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text34$visibility"
                                                                                                                                                                                                            visible={ExpressionProperty({
                                                                                                                                                                                                                "expression": { "expr": { "type": "function", "name": "!=", "parameters": [ { "type": "function", "name": "trim", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Name" } ] }, { "type": "literal", "value": "" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                                            })}
                                                                                                                                                                                                            contents={[
                                                                                                                                                                                                                <$Text key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text34"
                                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text34"
                                                                                                                                                                                                                    class={"mx-name-text34 text-detail"}
                                                                                                                                                                                                                    caption={ExpressionProperty({
                                                                                                                                                                                                                        "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "Name" }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                                                    })}
                                                                                                                                                                                                                    renderMode={"span"} />
                                                                                                                                                                                                            ]} />
                                                                                                                                                                                                    ]}
                                                                                                                                                                                                    ariaHidden={false} />,
                                                                                                                                                                                                <$Container key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container38"
                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container38"
                                                                                                                                                                                                    class={"mx-name-container38 spacing-outer-top-medium"}
                                                                                                                                                                                                    renderMode={"div"}
                                                                                                                                                                                                    content={[
                                                                                                                                                                                                        <$Text key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text39"
                                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text39"
                                                                                                                                                                                                            class={"mx-name-text39 text-semibold"}
                                                                                                                                                                                                            caption={ExpressionProperty({
                                                                                                                                                                                                                "expression": { "expr": { "type": "literal", "value": "Message" }, "args": {} }
                                                                                                                                                                                                            })}
                                                                                                                                                                                                            renderMode={"p"} />,
                                                                                                                                                                                                        <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text35$visibility"
                                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text35$visibility"
                                                                                                                                                                                                            visible={ExpressionProperty({
                                                                                                                                                                                                                "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "function", "name": "trim", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Message" } ] }, { "type": "literal", "value": "" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                                            })}
                                                                                                                                                                                                            contents={[
                                                                                                                                                                                                                <$Text key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text35"
                                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text35"
                                                                                                                                                                                                                    class={"mx-name-text35 text-detail"}
                                                                                                                                                                                                                    caption={ExpressionProperty({
                                                                                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "No message available" }, "args": {} }
                                                                                                                                                                                                                    })}
                                                                                                                                                                                                                    renderMode={"span"} />
                                                                                                                                                                                                            ]} />,
                                                                                                                                                                                                        <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text40$visibility"
                                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text40$visibility"
                                                                                                                                                                                                            visible={ExpressionProperty({
                                                                                                                                                                                                                "expression": { "expr": { "type": "function", "name": "!=", "parameters": [ { "type": "function", "name": "trim", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Message" } ] }, { "type": "literal", "value": "" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                                            })}
                                                                                                                                                                                                            contents={[
                                                                                                                                                                                                                <$Text key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text40"
                                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text40"
                                                                                                                                                                                                                    class={"mx-name-text40 text-detail"}
                                                                                                                                                                                                                    caption={ExpressionProperty({
                                                                                                                                                                                                                        "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "Message" }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                                                    })}
                                                                                                                                                                                                                    renderMode={"span"} />
                                                                                                                                                                                                            ]} />
                                                                                                                                                                                                    ]}
                                                                                                                                                                                                    ariaHidden={false} />
                                                                                                                                                                                            ],
                                                                                                                                                                                            "visible": ExpressionProperty({
                                                                                                                                                                                                "expression": { "expr": { "type": "literal", "value": true }, "args": {} }
                                                                                                                                                                                            }),
                                                                                                                                                                                            "loadContent": "always",
                                                                                                                                                                                            "initialCollapsedState": "collapsed",
                                                                                                                                                                                            "initiallyCollapsed": ExpressionProperty({
                                                                                                                                                                                                "expression": { "expr": { "type": "literal", "value": true }, "args": {} }
                                                                                                                                                                                            })
                                                                                                                                                                                        }
                                                                                                                                                                                    ]}
                                                                                                                                                                                    collapsible={true}
                                                                                                                                                                                    expandBehavior={"singleExpanded"}
                                                                                                                                                                                    animate={false}
                                                                                                                                                                                    showIcon={"right"}
                                                                                                                                                                                    animateIcon={true}
                                                                                                                                                                                    class={"mx-name-accordion3 mx-unit-test-timeline-accordion widget-accordion-bordered-all"} />
                                                                                                                                                                            ]}
                                                                                                                                                                            ariaHidden={false} />
                                                                                                                                                                    ]} />
                                                                                                                                                            ]} />,
                                                                                                                                                        <$ConditionalVisibilityWrapper key="p.501"
                                                                                                                                                            $widgetId="p.501"
                                                                                                                                                            visible={ExpressionProperty({
                                                                                                                                                                "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "type" }, { "type": "literal", "value": "UnitTesting.StepActivity" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                            })}
                                                                                                                                                            contents={[
                                                                                                                                                                <$Container key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container16"
                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container16"
                                                                                                                                                                    class={"mx-name-container16 mx-unit-test-timeline-item mx-unit-test-timeline-item-static"}
                                                                                                                                                                    renderMode={"div"}
                                                                                                                                                                    content={[
                                                                                                                                                                        <$Container key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container18"
                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container18"
                                                                                                                                                                            class={"mx-name-container18 mx-unit-test-timeline-circle"}
                                                                                                                                                                            renderMode={"div"}
                                                                                                                                                                            ariaHidden={false} />,
                                                                                                                                                                        <$Container key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container4"
                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container4"
                                                                                                                                                                            class={"mx-name-container4 mx-unit-test-timeline-static-content mx-unit-test-default-container-gap row-left"}
                                                                                                                                                                            renderMode={"div"}
                                                                                                                                                                            content={[
                                                                                                                                                                                <$Container key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container5"
                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container5"
                                                                                                                                                                                    class={"mx-name-container5"}
                                                                                                                                                                                    renderMode={"div"}
                                                                                                                                                                                    content={[
                                                                                                                                                                                        <$Image key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image1"
                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image1"
                                                                                                                                                                                            datasource={"image"}
                                                                                                                                                                                            imageObject={WebStaticImageProperty({
                                                                                                                                                                                                "image": { "uri": "img/UnitTesting$Images$Step.png" }
                                                                                                                                                                                            })}
                                                                                                                                                                                            imageUrl={ExpressionProperty({
                                                                                                                                                                                                "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                                            })}
                                                                                                                                                                                            isBackgroundImage={false}
                                                                                                                                                                                            onClickType={"action"}
                                                                                                                                                                                            alternativeText={ExpressionProperty({
                                                                                                                                                                                                "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                                            })}
                                                                                                                                                                                            widthUnit={"auto"}
                                                                                                                                                                                            width={100}
                                                                                                                                                                                            heightUnit={"auto"}
                                                                                                                                                                                            height={100}
                                                                                                                                                                                            iconSize={14}
                                                                                                                                                                                            displayAs={"fullImage"}
                                                                                                                                                                                            responsive={true}
                                                                                                                                                                                            minHeightUnit={"none"}
                                                                                                                                                                                            minHeight={0}
                                                                                                                                                                                            maxHeightUnit={"none"}
                                                                                                                                                                                            maxHeight={0}
                                                                                                                                                                                            class={"mx-name-image1 mx-unit-test-icon-large"} />
                                                                                                                                                                                    ]}
                                                                                                                                                                                    ariaHidden={false} />,
                                                                                                                                                                                <$Container key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container7"
                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container7"
                                                                                                                                                                                    class={"mx-name-container7 spacing-outer-left col-left"}
                                                                                                                                                                                    renderMode={"div"}
                                                                                                                                                                                    content={[
                                                                                                                                                                                        <$Text key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text7"
                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text7"
                                                                                                                                                                                            class={"mx-name-text7 text-semibold spacing-outer-bottom-none"}
                                                                                                                                                                                            caption={ExpressionProperty({
                                                                                                                                                                                                "expression": { "expr": { "type": "literal", "value": "Report step" }, "args": {} }
                                                                                                                                                                                            })}
                                                                                                                                                                                            renderMode={"p"} />,
                                                                                                                                                                                        <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text6$visibility"
                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text6$visibility"
                                                                                                                                                                                            visible={ExpressionProperty({
                                                                                                                                                                                                "expression": { "expr": { "type": "function", "name": "!=", "parameters": [ { "type": "function", "name": "trim", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Message" } ] }, { "type": "literal", "value": "" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                            })}
                                                                                                                                                                                            contents={[
                                                                                                                                                                                                <$Text key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text6"
                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text6"
                                                                                                                                                                                                    class={"mx-name-text6 text-detail"}
                                                                                                                                                                                                    caption={ExpressionProperty({
                                                                                                                                                                                                        "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "Message" }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                                    })}
                                                                                                                                                                                                    renderMode={"span"} />
                                                                                                                                                                                            ]} />,
                                                                                                                                                                                        <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text15$visibility"
                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text15$visibility"
                                                                                                                                                                                            visible={ExpressionProperty({
                                                                                                                                                                                                "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "function", "name": "trim", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Message" } ] }, { "type": "literal", "value": "" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                            })}
                                                                                                                                                                                            contents={[
                                                                                                                                                                                                <$Text key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text15"
                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text15"
                                                                                                                                                                                                    class={"mx-name-text15 text-detail"}
                                                                                                                                                                                                    caption={ExpressionProperty({
                                                                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "No message available" }, "args": {} }
                                                                                                                                                                                                    })}
                                                                                                                                                                                                    renderMode={"span"} />
                                                                                                                                                                                            ]} />
                                                                                                                                                                                    ]}
                                                                                                                                                                                    ariaHidden={false} />
                                                                                                                                                                            ]}
                                                                                                                                                                            ariaHidden={false} />
                                                                                                                                                                    ]}
                                                                                                                                                                    ariaHidden={false} />
                                                                                                                                                            ]} />,
                                                                                                                                                        <$ConditionalVisibilityWrapper key="p.522"
                                                                                                                                                            $widgetId="p.522"
                                                                                                                                                            visible={ExpressionProperty({
                                                                                                                                                                "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "type" }, { "type": "literal", "value": "UnitTesting.StartActivity" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                            })}
                                                                                                                                                            contents={[
                                                                                                                                                                <$Container key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container19"
                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container19"
                                                                                                                                                                    class={"mx-name-container19 mx-unit-test-timeline-item mx-unit-test-timeline-item-static"}
                                                                                                                                                                    renderMode={"div"}
                                                                                                                                                                    content={[
                                                                                                                                                                        <$Container key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container20"
                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container20"
                                                                                                                                                                            class={"mx-name-container20 mx-unit-test-timeline-circle"}
                                                                                                                                                                            renderMode={"div"}
                                                                                                                                                                            ariaHidden={false} />,
                                                                                                                                                                        <$Container key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container3"
                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container3"
                                                                                                                                                                            class={"mx-name-container3 mx-unit-test-timeline-static-content mx-unit-test-default-container-gap row-left"}
                                                                                                                                                                            renderMode={"div"}
                                                                                                                                                                            content={[
                                                                                                                                                                                <$Container key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container6"
                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container6"
                                                                                                                                                                                    class={"mx-name-container6"}
                                                                                                                                                                                    renderMode={"div"}
                                                                                                                                                                                    content={[
                                                                                                                                                                                        <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image2$visibility"
                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image2$visibility"
                                                                                                                                                                                            visible={ExpressionProperty({
                                                                                                                                                                                                "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": "_3_Success" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                            })}
                                                                                                                                                                                            contents={[
                                                                                                                                                                                                <$Image key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image2"
                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image2"
                                                                                                                                                                                                    datasource={"image"}
                                                                                                                                                                                                    imageObject={WebStaticImageProperty({
                                                                                                                                                                                                        "image": { "uri": "img/System$WorkflowImages$WorkflowEventStart.svg" }
                                                                                                                                                                                                    })}
                                                                                                                                                                                                    imageUrl={ExpressionProperty({
                                                                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                                                    })}
                                                                                                                                                                                                    isBackgroundImage={false}
                                                                                                                                                                                                    onClickType={"action"}
                                                                                                                                                                                                    alternativeText={ExpressionProperty({
                                                                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                                                    })}
                                                                                                                                                                                                    widthUnit={"auto"}
                                                                                                                                                                                                    width={100}
                                                                                                                                                                                                    heightUnit={"auto"}
                                                                                                                                                                                                    height={100}
                                                                                                                                                                                                    iconSize={14}
                                                                                                                                                                                                    displayAs={"fullImage"}
                                                                                                                                                                                                    responsive={true}
                                                                                                                                                                                                    minHeightUnit={"none"}
                                                                                                                                                                                                    minHeight={0}
                                                                                                                                                                                                    maxHeightUnit={"none"}
                                                                                                                                                                                                    maxHeight={0}
                                                                                                                                                                                                    class={"mx-name-image2 mx-unit-test-icon-large"} />
                                                                                                                                                                                            ]} />,
                                                                                                                                                                                        <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image7$visibility"
                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image7$visibility"
                                                                                                                                                                                            visible={ExpressionProperty({
                                                                                                                                                                                                "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": "_2_Failed" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                            })}
                                                                                                                                                                                            contents={[
                                                                                                                                                                                                <$Image key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image7"
                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image7"
                                                                                                                                                                                                    datasource={"image"}
                                                                                                                                                                                                    imageObject={WebStaticImageProperty({
                                                                                                                                                                                                        "image": { "uri": "img/UnitTesting$Images$Failed.png" }
                                                                                                                                                                                                    })}
                                                                                                                                                                                                    imageUrl={ExpressionProperty({
                                                                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                                                    })}
                                                                                                                                                                                                    isBackgroundImage={false}
                                                                                                                                                                                                    onClickType={"action"}
                                                                                                                                                                                                    alternativeText={ExpressionProperty({
                                                                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                                                    })}
                                                                                                                                                                                                    widthUnit={"auto"}
                                                                                                                                                                                                    width={100}
                                                                                                                                                                                                    heightUnit={"auto"}
                                                                                                                                                                                                    height={100}
                                                                                                                                                                                                    iconSize={14}
                                                                                                                                                                                                    displayAs={"fullImage"}
                                                                                                                                                                                                    responsive={true}
                                                                                                                                                                                                    minHeightUnit={"none"}
                                                                                                                                                                                                    minHeight={0}
                                                                                                                                                                                                    maxHeightUnit={"none"}
                                                                                                                                                                                                    maxHeight={0}
                                                                                                                                                                                                    class={"mx-name-image7 mx-unit-test-icon-large"} />
                                                                                                                                                                                            ]} />
                                                                                                                                                                                    ]}
                                                                                                                                                                                    ariaHidden={false} />,
                                                                                                                                                                                <$Container key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container9"
                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container9"
                                                                                                                                                                                    class={"mx-name-container9 spacing-outer-left col-left"}
                                                                                                                                                                                    renderMode={"div"}
                                                                                                                                                                                    content={[
                                                                                                                                                                                        <$Text key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text5"
                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text5"
                                                                                                                                                                                            class={"mx-name-text5 text-semibold spacing-outer-bottom-none"}
                                                                                                                                                                                            caption={ExpressionProperty({
                                                                                                                                                                                                "expression": { "expr": { "type": "literal", "value": "Start" }, "args": {} }
                                                                                                                                                                                            })}
                                                                                                                                                                                            renderMode={"p"} />,
                                                                                                                                                                                        <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text14$visibility"
                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text14$visibility"
                                                                                                                                                                                            visible={ExpressionProperty({
                                                                                                                                                                                                "expression": { "expr": { "type": "function", "name": "!=", "parameters": [ { "type": "function", "name": "trim", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Message" } ] }, { "type": "literal", "value": "" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                            })}
                                                                                                                                                                                            contents={[
                                                                                                                                                                                                <$Text key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text14"
                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text14"
                                                                                                                                                                                                    class={"mx-name-text14 text-detail"}
                                                                                                                                                                                                    caption={ExpressionProperty({
                                                                                                                                                                                                        "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "Message" }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                                    })}
                                                                                                                                                                                                    renderMode={"span"} />
                                                                                                                                                                                            ]} />
                                                                                                                                                                                    ]}
                                                                                                                                                                                    ariaHidden={false} />
                                                                                                                                                                            ]}
                                                                                                                                                                            ariaHidden={false} />
                                                                                                                                                                    ]}
                                                                                                                                                                    ariaHidden={false} />
                                                                                                                                                            ]} />,
                                                                                                                                                        <$ConditionalVisibilityWrapper key="p.544"
                                                                                                                                                            $widgetId="p.544"
                                                                                                                                                            visible={ExpressionProperty({
                                                                                                                                                                "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "type" }, { "type": "literal", "value": "UnitTesting.EndActivity" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                            })}
                                                                                                                                                            contents={[
                                                                                                                                                                <$Container key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container21"
                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container21"
                                                                                                                                                                    class={"mx-name-container21 mx-unit-test-timeline-item mx-unit-test-timeline-item-static"}
                                                                                                                                                                    renderMode={"div"}
                                                                                                                                                                    content={[
                                                                                                                                                                        <$Container key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container22"
                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container22"
                                                                                                                                                                            class={"mx-name-container22 mx-unit-test-timeline-circle"}
                                                                                                                                                                            renderMode={"div"}
                                                                                                                                                                            ariaHidden={false} />,
                                                                                                                                                                        <$Container key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container11"
                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container11"
                                                                                                                                                                            class={"mx-name-container11 mx-unit-test-timeline-static-content mx-unit-test-default-container-gap row-left"}
                                                                                                                                                                            renderMode={"div"}
                                                                                                                                                                            content={[
                                                                                                                                                                                <$Container key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container33"
                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container33"
                                                                                                                                                                                    class={"mx-name-container33"}
                                                                                                                                                                                    renderMode={"div"}
                                                                                                                                                                                    content={[
                                                                                                                                                                                        <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image5$visibility"
                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image5$visibility"
                                                                                                                                                                                            visible={ExpressionProperty({
                                                                                                                                                                                                "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": "_3_Success" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                            })}
                                                                                                                                                                                            contents={[
                                                                                                                                                                                                <$Image key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image5"
                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image5"
                                                                                                                                                                                                    datasource={"image"}
                                                                                                                                                                                                    imageObject={WebStaticImageProperty({
                                                                                                                                                                                                        "image": { "uri": "img/System$WorkflowImages$WorkflowEventEnd.svg" }
                                                                                                                                                                                                    })}
                                                                                                                                                                                                    imageUrl={ExpressionProperty({
                                                                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                                                    })}
                                                                                                                                                                                                    isBackgroundImage={false}
                                                                                                                                                                                                    onClickType={"action"}
                                                                                                                                                                                                    alternativeText={ExpressionProperty({
                                                                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                                                    })}
                                                                                                                                                                                                    widthUnit={"auto"}
                                                                                                                                                                                                    width={100}
                                                                                                                                                                                                    heightUnit={"auto"}
                                                                                                                                                                                                    height={100}
                                                                                                                                                                                                    iconSize={14}
                                                                                                                                                                                                    displayAs={"fullImage"}
                                                                                                                                                                                                    responsive={true}
                                                                                                                                                                                                    minHeightUnit={"none"}
                                                                                                                                                                                                    minHeight={0}
                                                                                                                                                                                                    maxHeightUnit={"none"}
                                                                                                                                                                                                    maxHeight={0}
                                                                                                                                                                                                    class={"mx-name-image5 mx-unit-test-icon-large"} />
                                                                                                                                                                                            ]} />,
                                                                                                                                                                                        <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image4$visibility"
                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image4$visibility"
                                                                                                                                                                                            visible={ExpressionProperty({
                                                                                                                                                                                                "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": "_2_Failed" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                            })}
                                                                                                                                                                                            contents={[
                                                                                                                                                                                                <$Image key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image4"
                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image4"
                                                                                                                                                                                                    datasource={"image"}
                                                                                                                                                                                                    imageObject={WebStaticImageProperty({
                                                                                                                                                                                                        "image": { "uri": "img/UnitTesting$Images$Failed.png" }
                                                                                                                                                                                                    })}
                                                                                                                                                                                                    imageUrl={ExpressionProperty({
                                                                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                                                    })}
                                                                                                                                                                                                    isBackgroundImage={false}
                                                                                                                                                                                                    onClickType={"action"}
                                                                                                                                                                                                    alternativeText={ExpressionProperty({
                                                                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                                                    })}
                                                                                                                                                                                                    widthUnit={"auto"}
                                                                                                                                                                                                    width={100}
                                                                                                                                                                                                    heightUnit={"auto"}
                                                                                                                                                                                                    height={100}
                                                                                                                                                                                                    iconSize={14}
                                                                                                                                                                                                    displayAs={"fullImage"}
                                                                                                                                                                                                    responsive={true}
                                                                                                                                                                                                    minHeightUnit={"none"}
                                                                                                                                                                                                    minHeight={0}
                                                                                                                                                                                                    maxHeightUnit={"none"}
                                                                                                                                                                                                    maxHeight={0}
                                                                                                                                                                                                    class={"mx-name-image4 mx-unit-test-icon-large"} />
                                                                                                                                                                                            ]} />
                                                                                                                                                                                    ]}
                                                                                                                                                                                    ariaHidden={false} />,
                                                                                                                                                                                <$Container key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container13"
                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container13"
                                                                                                                                                                                    class={"mx-name-container13 spacing-outer-left col-left"}
                                                                                                                                                                                    renderMode={"div"}
                                                                                                                                                                                    content={[
                                                                                                                                                                                        <$Text key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text11"
                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text11"
                                                                                                                                                                                            class={"mx-name-text11 text-semibold spacing-outer-bottom-none"}
                                                                                                                                                                                            caption={ExpressionProperty({
                                                                                                                                                                                                "expression": { "expr": { "type": "literal", "value": "End" }, "args": {} }
                                                                                                                                                                                            })}
                                                                                                                                                                                            renderMode={"p"} />,
                                                                                                                                                                                        <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text10$visibility"
                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text10$visibility"
                                                                                                                                                                                            visible={ExpressionProperty({
                                                                                                                                                                                                "expression": { "expr": { "type": "function", "name": "!=", "parameters": [ { "type": "function", "name": "trim", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Message" } ] }, { "type": "literal", "value": "" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                            })}
                                                                                                                                                                                            contents={[
                                                                                                                                                                                                <$Text key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text10"
                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text10"
                                                                                                                                                                                                    class={"mx-name-text10 text-detail"}
                                                                                                                                                                                                    caption={ExpressionProperty({
                                                                                                                                                                                                        "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "Message" }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                                    })}
                                                                                                                                                                                                    renderMode={"span"} />
                                                                                                                                                                                            ]} />
                                                                                                                                                                                    ]}
                                                                                                                                                                                    ariaHidden={false} />
                                                                                                                                                                            ]}
                                                                                                                                                                            ariaHidden={false} />
                                                                                                                                                                    ]}
                                                                                                                                                                    ariaHidden={false} />
                                                                                                                                                            ]} />,
                                                                                                                                                        <$ConditionalVisibilityWrapper key="p.566"
                                                                                                                                                            $widgetId="p.566"
                                                                                                                                                            visible={ExpressionProperty({
                                                                                                                                                                "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "type" }, { "type": "literal", "value": "UnitTesting.ExceptionActivity" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                            })}
                                                                                                                                                            contents={[
                                                                                                                                                                <$Container key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container23"
                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container23"
                                                                                                                                                                    class={"mx-name-container23 mx-unit-test-timeline-item mx-unit-test-timeline-item-expandable"}
                                                                                                                                                                    renderMode={"div"}
                                                                                                                                                                    content={[
                                                                                                                                                                        <$Container key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container24"
                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container24"
                                                                                                                                                                            class={"mx-name-container24 mx-unit-test-timeline-circle"}
                                                                                                                                                                            renderMode={"div"}
                                                                                                                                                                            ariaHidden={false} />,
                                                                                                                                                                        <$Accordion key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.accordion2"
                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.accordion2"
                                                                                                                                                                            advancedMode={false}
                                                                                                                                                                            groups={[
                                                                                                                                                                                {
                                                                                                                                                                                    "headerRenderMode": "custom",
                                                                                                                                                                                    "headerText": ExpressionProperty({
                                                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "Header" }, "args": {} }
                                                                                                                                                                                    }),
                                                                                                                                                                                    "headerHeading": "headingThree",
                                                                                                                                                                                    "headerContent": [
                                                                                                                                                                                        <$Container key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container17"
                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container17"
                                                                                                                                                                                            class={"mx-name-container17 mx-unit-test-default-container-gap row-left"}
                                                                                                                                                                                            renderMode={"div"}
                                                                                                                                                                                            content={[
                                                                                                                                                                                                <$Image key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image6"
                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image6"
                                                                                                                                                                                                    datasource={"image"}
                                                                                                                                                                                                    imageObject={WebStaticImageProperty({
                                                                                                                                                                                                        "image": { "uri": "img/UnitTesting$Images$Failed.png" }
                                                                                                                                                                                                    })}
                                                                                                                                                                                                    imageUrl={ExpressionProperty({
                                                                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                                                    })}
                                                                                                                                                                                                    isBackgroundImage={false}
                                                                                                                                                                                                    onClickType={"action"}
                                                                                                                                                                                                    alternativeText={ExpressionProperty({
                                                                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                                                    })}
                                                                                                                                                                                                    widthUnit={"auto"}
                                                                                                                                                                                                    width={100}
                                                                                                                                                                                                    heightUnit={"auto"}
                                                                                                                                                                                                    height={100}
                                                                                                                                                                                                    iconSize={14}
                                                                                                                                                                                                    displayAs={"fullImage"}
                                                                                                                                                                                                    responsive={true}
                                                                                                                                                                                                    minHeightUnit={"none"}
                                                                                                                                                                                                    minHeight={0}
                                                                                                                                                                                                    maxHeightUnit={"none"}
                                                                                                                                                                                                    maxHeight={0}
                                                                                                                                                                                                    class={"mx-name-image6 mx-unit-test-icon-large"} />,
                                                                                                                                                                                                <$Container key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container14"
                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container14"
                                                                                                                                                                                                    class={"mx-name-container14 spacing-outer-left col-left"}
                                                                                                                                                                                                    renderMode={"div"}
                                                                                                                                                                                                    content={[
                                                                                                                                                                                                        <$Text key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text18"
                                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text18"
                                                                                                                                                                                                            class={"mx-name-text18 text-semibold spacing-outer-bottom-none"}
                                                                                                                                                                                                            caption={ExpressionProperty({
                                                                                                                                                                                                                "expression": { "expr": { "type": "literal", "value": "Exception" }, "args": {} }
                                                                                                                                                                                                            })}
                                                                                                                                                                                                            renderMode={"p"} />,
                                                                                                                                                                                                        <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text20$visibility"
                                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text20$visibility"
                                                                                                                                                                                                            visible={ExpressionProperty({
                                                                                                                                                                                                                "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "function", "name": "trim", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Message" } ] }, { "type": "literal", "value": "" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                                            })}
                                                                                                                                                                                                            contents={[
                                                                                                                                                                                                                <$Text key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text20"
                                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text20"
                                                                                                                                                                                                                    class={"mx-name-text20 text-detail"}
                                                                                                                                                                                                                    caption={ExpressionProperty({
                                                                                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "No message available" }, "args": {} }
                                                                                                                                                                                                                    })}
                                                                                                                                                                                                                    renderMode={"span"} />
                                                                                                                                                                                                            ]} />,
                                                                                                                                                                                                        <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text19$visibility"
                                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text19$visibility"
                                                                                                                                                                                                            visible={ExpressionProperty({
                                                                                                                                                                                                                "expression": { "expr": { "type": "function", "name": "!=", "parameters": [ { "type": "function", "name": "trim", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Message" } ] }, { "type": "literal", "value": "" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                                            })}
                                                                                                                                                                                                            contents={[
                                                                                                                                                                                                                <$Text key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text19"
                                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text19"
                                                                                                                                                                                                                    class={"mx-name-text19 text-detail"}
                                                                                                                                                                                                                    caption={ExpressionProperty({
                                                                                                                                                                                                                        "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "Message" }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                                                    })}
                                                                                                                                                                                                                    renderMode={"span"} />
                                                                                                                                                                                                            ]} />
                                                                                                                                                                                                    ]}
                                                                                                                                                                                                    ariaHidden={false} />
                                                                                                                                                                                            ]}
                                                                                                                                                                                            ariaHidden={false} />
                                                                                                                                                                                    ],
                                                                                                                                                                                    "content": [
                                                                                                                                                                                        <$Container key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container25"
                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container25"
                                                                                                                                                                                            class={"mx-name-container25"}
                                                                                                                                                                                            renderMode={"div"}
                                                                                                                                                                                            content={[
                                                                                                                                                                                                <$Text key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text24"
                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text24"
                                                                                                                                                                                                    class={"mx-name-text24 text-semibold"}
                                                                                                                                                                                                    caption={ExpressionProperty({
                                                                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "Message" }, "args": {} }
                                                                                                                                                                                                    })}
                                                                                                                                                                                                    renderMode={"p"} />,
                                                                                                                                                                                                <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text16$visibility"
                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text16$visibility"
                                                                                                                                                                                                    visible={ExpressionProperty({
                                                                                                                                                                                                        "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "function", "name": "trim", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Message" } ] }, { "type": "literal", "value": "" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                                    })}
                                                                                                                                                                                                    contents={[
                                                                                                                                                                                                        <$Text key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text16"
                                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text16"
                                                                                                                                                                                                            class={"mx-name-text16 text-detail"}
                                                                                                                                                                                                            caption={ExpressionProperty({
                                                                                                                                                                                                                "expression": { "expr": { "type": "literal", "value": "No message available" }, "args": {} }
                                                                                                                                                                                                            })}
                                                                                                                                                                                                            renderMode={"p"} />
                                                                                                                                                                                                    ]} />,
                                                                                                                                                                                                <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text17$visibility"
                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text17$visibility"
                                                                                                                                                                                                    visible={ExpressionProperty({
                                                                                                                                                                                                        "expression": { "expr": { "type": "function", "name": "!=", "parameters": [ { "type": "function", "name": "trim", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "Message" } ] }, { "type": "literal", "value": "" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                                    })}
                                                                                                                                                                                                    contents={[
                                                                                                                                                                                                        <$Text key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text17"
                                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text17"
                                                                                                                                                                                                            class={"mx-name-text17 text-detail"}
                                                                                                                                                                                                            caption={ExpressionProperty({
                                                                                                                                                                                                                "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "Message" }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                                            })}
                                                                                                                                                                                                            renderMode={"p"} />
                                                                                                                                                                                                    ]} />
                                                                                                                                                                                            ]}
                                                                                                                                                                                            ariaHidden={false} />,
                                                                                                                                                                                        <$Container key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container26"
                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container26"
                                                                                                                                                                                            class={"mx-name-container26 spacing-outer-top-medium"}
                                                                                                                                                                                            renderMode={"div"}
                                                                                                                                                                                            content={[
                                                                                                                                                                                                <$Text key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text22"
                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text22"
                                                                                                                                                                                                    class={"mx-name-text22 text-semibold"}
                                                                                                                                                                                                    caption={ExpressionProperty({
                                                                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "Stack trace" }, "args": {} }
                                                                                                                                                                                                    })}
                                                                                                                                                                                                    renderMode={"p"} />,
                                                                                                                                                                                                <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text31$visibility"
                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text31$visibility"
                                                                                                                                                                                                    visible={ExpressionProperty({
                                                                                                                                                                                                        "expression": { "expr": { "type": "function", "name": "=", "parameters": [ { "type": "function", "name": "trim", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "StackTrace" } ] }, { "type": "literal", "value": "" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                                    })}
                                                                                                                                                                                                    contents={[
                                                                                                                                                                                                        <$Text key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text31"
                                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text31"
                                                                                                                                                                                                            class={"mx-name-text31 text-detail"}
                                                                                                                                                                                                            caption={ExpressionProperty({
                                                                                                                                                                                                                "expression": { "expr": { "type": "literal", "value": "No stack trace available" }, "args": {} }
                                                                                                                                                                                                            })}
                                                                                                                                                                                                            renderMode={"span"} />
                                                                                                                                                                                                    ]} />,
                                                                                                                                                                                                <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container27$visibility"
                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container27$visibility"
                                                                                                                                                                                                    visible={ExpressionProperty({
                                                                                                                                                                                                        "expression": { "expr": { "type": "function", "name": "!=", "parameters": [ { "type": "function", "name": "trim", "parameters": [ { "type": "variable", "variable": "currentObject", "path": "StackTrace" } ] }, { "type": "literal", "value": "" } ] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                                                    })}
                                                                                                                                                                                                    contents={[
                                                                                                                                                                                                        <$Container key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container27"
                                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container27"
                                                                                                                                                                                                            class={"mx-name-container27 mx-unit-test-stacktrace"}
                                                                                                                                                                                                            renderMode={"div"}
                                                                                                                                                                                                            content={[
                                                                                                                                                                                                                <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.actionButton2$visibility"
                                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.actionButton2$visibility"
                                                                                                                                                                                                                    visible={ExpressionProperty({
                                                                                                                                                                                                                        "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [ { "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" } ] }, "args": {} }
                                                                                                                                                                                                                    })}
                                                                                                                                                                                                                    contents={[
                                                                                                                                                                                                                        <$ActionButton key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.actionButton2"
                                                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.actionButton2"
                                                                                                                                                                                                                            buttonId={"p.UnitTesting.SNIP_UnitTest_ActivityTimeline.actionButton2"}
                                                                                                                                                                                                                            class={"mx-name-actionButton2 mx-unit-test-stacktrace-copy-btn btn-lg"}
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
                                                                                                                                                                                                                                "action": { "type": "callNanoflow", "argMap": { "ExceptionActivity": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } }, "config": { "nanoflow": () => ACT_ExceptionActivity_StackTrace_Copy, "allowedRoles": [ "Administrator", "User" ] }, "disabledDuringExecution": true },
                                                                                                                                                                                                                                "abortOnServerValidation": true
                                                                                                                                                                                                                            })} />
                                                                                                                                                                                                                    ]} />,
                                                                                                                                                                                                                <$Text key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text21"
                                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text21"
                                                                                                                                                                                                                    class={"mx-name-text21 mx-unit-test-stacktrace-preview text-detail"}
                                                                                                                                                                                                                    caption={ExpressionProperty({
                                                                                                                                                                                                                        "expression": { "expr": { "type": "variable", "variable": "UnitTest", "path": "StackTrace" }, "args": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                                                                                                                                    })}
                                                                                                                                                                                                                    renderMode={"span"} />,
                                                                                                                                                                                                                <$ConditionalVisibilityWrapper key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.actionButton1$visibility"
                                                                                                                                                                                                                    $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.actionButton1$visibility"
                                                                                                                                                                                                                    visible={ExpressionProperty({
                                                                                                                                                                                                                        "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [ { "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" } ] }, "args": {} }
                                                                                                                                                                                                                    })}
                                                                                                                                                                                                                    contents={[
                                                                                                                                                                                                                        <$ActionButton key="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.actionButton1"
                                                                                                                                                                                                                            $widgetId="p.UnitTesting.SNIP_UnitTest_ActivityTimeline.actionButton1"
                                                                                                                                                                                                                            buttonId={"p.UnitTesting.SNIP_UnitTest_ActivityTimeline.actionButton1"}
                                                                                                                                                                                                                            class={"mx-name-actionButton1 spacing-outer-top"}
                                                                                                                                                                                                                            renderType={"link"}
                                                                                                                                                                                                                            role={"button"}
                                                                                                                                                                                                                            buttonClass={"btn-default"}
                                                                                                                                                                                                                            caption={ExpressionProperty({
                                                                                                                                                                                                                                "expression": { "expr": { "type": "literal", "value": "Read more..." }, "args": {} }
                                                                                                                                                                                                                            })}
                                                                                                                                                                                                                            tooltip={TextProperty({
                                                                                                                                                                                                                                "value": ""
                                                                                                                                                                                                                            })}
                                                                                                                                                                                                                            action={ActionProperty({
                                                                                                                                                                                                                                "action": { "type": "openPage", "argMap": { "param$ExceptionActivity": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } }, "config": { "name": "UnitTesting/ExceptionActivity_StackTrace_View.page.xml", "location": "modal", "resizable": true, "allowedRoles": [ "Administrator", "User" ] }, "disabledDuringExecution": true },
                                                                                                                                                                                                                                "abortOnServerValidation": true
                                                                                                                                                                                                                            })} />
                                                                                                                                                                                                                    ]} />
                                                                                                                                                                                                            ]}
                                                                                                                                                                                                            ariaHidden={false} />
                                                                                                                                                                                                    ]} />
                                                                                                                                                                                            ]}
                                                                                                                                                                                            ariaHidden={false} />
                                                                                                                                                                                    ],
                                                                                                                                                                                    "visible": ExpressionProperty({
                                                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": true }, "args": {} }
                                                                                                                                                                                    }),
                                                                                                                                                                                    "loadContent": "always",
                                                                                                                                                                                    "initialCollapsedState": "collapsed",
                                                                                                                                                                                    "initiallyCollapsed": ExpressionProperty({
                                                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": true }, "args": {} }
                                                                                                                                                                                    })
                                                                                                                                                                                }
                                                                                                                                                                            ]}
                                                                                                                                                                            collapsible={true}
                                                                                                                                                                            expandBehavior={"singleExpanded"}
                                                                                                                                                                            animate={false}
                                                                                                                                                                            showIcon={"right"}
                                                                                                                                                                            animateIcon={true}
                                                                                                                                                                            class={"mx-name-accordion2 mx-unit-test-timeline-accordion widget-accordion-bordered-all"} />
                                                                                                                                                                    ]}
                                                                                                                                                                    ariaHidden={false} />
                                                                                                                                                            ]} />
                                                                                                                                                    ]
                                                                                                                                                })}
                                                                                                                                                pageSize={1000} />
                                                                                                                                        ]} />
                                                                                                                                ]} />
                                                                                                                        ]} />
                                                                                                                ]} />
                                                                                                        ]}
                                                                                                        ariaHidden={false} />
                                                                                                ]} />
                                                                                        ]}
                                                                                        hideFooter={false} />
                                                                                ]} />
                                                                        ]} />
                                                                ]} />
                                                        ]} />
                                                ]} />
                                        ]}
                                        hideFooter={false} />
                                ]} />
                        ]} />
                ]} />
        ]} />
]}</PageFragment>);

export const title = t([
    "Test Suite Overview"
]);

export const classes = "layout-atlas layout-atlas-responsive-default";

export const autofocus = "desktopOnly";
export const style = {};
export const parameters = {};
export const content = { ...parentContent,
    "Atlas_Core.Atlas_Default.Main": region$Main,
};
