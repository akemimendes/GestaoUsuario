import { createElement } from "react";
const React = { createElement };

import { ActionProperty } from "mendix/ActionProperty";
import { AssociationProperty } from "mendix/AssociationProperty";
import { DatabaseObjectListProperty } from "mendix/DatabaseObjectListProperty";
import { DerivedUniqueIdProperty } from "mendix/DerivedUniqueIdProperty";
import { ExpressionProperty } from "mendix/ExpressionProperty";
import { ListAttributeProperty } from "mendix/ListAttributeProperty";
import { MicroflowObjectProperty } from "mendix/MicroflowObjectProperty";
import { PlaceholderProperty } from "mendix/PlaceholderProperty";
import { TextProperty } from "mendix/TextProperty";
import { ValidationProperty } from "mendix/ValidationProperty";
import { WebIconProperty } from "mendix/WebIconProperty";
import { WebStaticImageProperty } from "mendix/WebStaticImageProperty";

import * as ComboboxWidgetModule from "C:/Users/viver colégio e curs/Mendix/CadastroUsuario_2/deployment/web/widgets/com/mendix/widget/web/combobox/Combobox.mjs";
const Combobox = Object.getOwnPropertyDescriptor(ComboboxWidgetModule, "Combobox")?.value || Object.getOwnPropertyDescriptor(ComboboxWidgetModule, "default")?.value;   
import "C:/Users/viver colégio e curs/Mendix/CadastroUsuario_2/deployment/web/widgets/com/mendix/widget/web/combobox/Combobox.css";
import { Container } from "mendix/widgets/web/Container";
import { DataView } from "mendix/widgets/web/DataView";
import { FormGroup } from "mendix/widgets/web/FormGroup";
import { Fragment } from "mendix/widgets/web/Fragment";
import * as ImageWidgetModule from "C:/Users/viver colégio e curs/Mendix/CadastroUsuario_2/deployment/web/widgets/com/mendix/widget/web/image/Image.mjs";
const Image = Object.getOwnPropertyDescriptor(ImageWidgetModule, "Image")?.value || Object.getOwnPropertyDescriptor(ImageWidgetModule, "default")?.value;   
import "C:/Users/viver colégio e curs/Mendix/CadastroUsuario_2/deployment/web/widgets/com/mendix/widget/web/image/Image.css";
import { NavigationTree } from "mendix/widgets/web/NavigationTree";
import { Placeholder } from "mendix/widgets/web/Placeholder";
import { ScrollContainer } from "mendix/widgets/web/ScrollContainer";
import { SidebarToggle } from "mendix/widgets/web/SidebarToggle";
import * as SprintrFeedbackWidgetModule from "C:/Users/viver colégio e curs/Mendix/CadastroUsuario_2/deployment/web/widgets/SprintrFeedbackWidget/SprintrFeedback.mjs";
const SprintrFeedback = Object.getOwnPropertyDescriptor(SprintrFeedbackWidgetModule, "SprintrFeedback")?.value || Object.getOwnPropertyDescriptor(SprintrFeedbackWidgetModule, "default")?.value;   
import { addEnumerations, asPluginWidgets, t } from "mendix";

import { ACT_Open_Feedback_Modal } from "../nanoflows/FeedbackModule.ACT_Open_Feedback_Modal.js";
import { OCH_UpdateUserLanguage } from "../nanoflows/Atlas_Core.OCH_UpdateUserLanguage.js";

const { $ScrollContainer, $Fragment, $SprintrFeedback, $Container, $SidebarToggle, $Placeholder, $DataView, $FormGroup, $Combobox, $Image, $NavigationTree } = asPluginWidgets({ ScrollContainer, Fragment, SprintrFeedback, Container, SidebarToggle, Placeholder, DataView, FormGroup, Combobox, Image, NavigationTree });

const region$Main = [
    <$ScrollContainer key="l.Atlas_Core.Atlas_SideBar.layoutContainer"
        $widgetId="l.Atlas_Core.Atlas_SideBar.layoutContainer"
        class={"mx-name-layoutContainer"}
        scrollPerRegion={true}
        layoutMode={"sidebar"}
        top={{
            "enabled": true,
            "content": [
                <$Fragment key="l.Atlas_Core.Atlas_SideBar.snippetCall1"
                    $widgetId="l.Atlas_Core.Atlas_SideBar.snippetCall1"
                    content={[
                        <$SprintrFeedback key="l.Atlas_Core.FeedbackWidget.feedback1"
                            $widgetId="l.Atlas_Core.FeedbackWidget.feedback1"
                            sprintrapp={"1"}
                            foreignObjectRendering={false}
                            scrollableAreaSelector={".mx-scrollcontainer-fixed > .mx-scrollcontainer-middle > .mx-scrollcontainer-wrapper"}
                            feedbackButtonAction={ActionProperty({
                                "action": { "type": "callNanoflow", "argMap": {}, "config": { "nanoflow": () => ACT_Open_Feedback_Modal, "allowedRoles": [ "User" ] }, "disabledDuringExecution": false },
                                "argumentTypes": { }
                            })}
                            showAdvancedSettings={false}
                            title_label={ExpressionProperty({
                                "expression": { "expr": { "type": "literal", "value": "Feedback" }, "args": {} }
                            })}
                            take_screenshot_label={ExpressionProperty({
                                "expression": { "expr": { "type": "literal", "value": "Take screenshot" }, "args": {} }
                            })}
                            annotate_label={ExpressionProperty({
                                "expression": { "expr": { "type": "literal", "value": "Annotate" }, "args": {} }
                            })}
                            done_label={ExpressionProperty({
                                "expression": { "expr": { "type": "literal", "value": "Done" }, "args": {} }
                            })}
                            cancel_label={ExpressionProperty({
                                "expression": { "expr": { "type": "literal", "value": "Cancel" }, "args": {} }
                            })}
                            clear_label={ExpressionProperty({
                                "expression": { "expr": { "type": "literal", "value": "Clear" }, "args": {} }
                            })}
                            userDefinedButtonStyle={"side"}
                            showInDesignMode={true}
                            class={"mx-name-feedback1"} />
                    ]} />,
                <$Container key="l.Atlas_Core.Atlas_SideBar.container4"
                    $widgetId="l.Atlas_Core.Atlas_SideBar.container4"
                    class={"mx-name-container4 flex-row align-y-center flex-nowrap"}
                    renderMode={"div"}
                    content={[
                        <$Container key="l.Atlas_Core.Atlas_SideBar.container6"
                            $widgetId="l.Atlas_Core.Atlas_SideBar.container6"
                            class={"mx-name-container6 spacing-inner-right-medium spacing-inner-left-medium flex-row align-y-center flex-nowrap"}
                            style={{
                                "flex": "var(--flex-grow)"
                            }}
                            renderMode={"div"}
                            content={[
                                <$SidebarToggle key="l.Atlas_Core.Atlas_SideBar.sidebarToggle6"
                                    $widgetId="l.Atlas_Core.Atlas_SideBar.sidebarToggle6"
                                    buttonId={"l.Atlas_Core.Atlas_SideBar.sidebarToggle6"}
                                    renderType={"button"}
                                    buttonClass={"btn-primary"}
                                    caption={ExpressionProperty({
                                        "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                    })}
                                    tooltip={TextProperty({
                                        "value": "Toggle Menu"
                                    })}
                                    icon={WebIconProperty({
                                        "icon": { "type": "icon", "iconClass": "mx-icon-filled mx-icon-navigation-menu" }
                                    })}
                                    class={"mx-name-sidebarToggle6 toggle-btn-sidebar-mobile spacing-inner-top spacing-inner-right spacing-inner-bottom spacing-inner-left hide-desktop hide-tablet btn-lg"} />,
                                <$Placeholder key="l.Atlas_Core.Atlas_SideBar.Topbar"
                                    $widgetId="l.Atlas_Core.Atlas_SideBar.Topbar"
                                    content={PlaceholderProperty({
                                        "id": "Atlas_Core.Atlas_SideBar.Topbar"
                                    })} />
                            ]}
                            ariaHidden={false} />,
                        <$Fragment key="l.Atlas_Core.Atlas_SideBar.snippetCall3"
                            $widgetId="l.Atlas_Core.Atlas_SideBar.snippetCall3"
                            content={[
                                <$DataView key="l.Atlas_Core.LanguageSelectorWidget_Dark.dataView1"
                                    $widgetId="l.Atlas_Core.LanguageSelectorWidget_Dark.dataView1"
                                    class={"mx-name-dataView1 form-horizontal"}
                                    object={MicroflowObjectProperty({
                                        "dataSourceId": "l.21",
                                        "editable": true,
                                        "operationId": "gE34Ff6C616XLI8jmTr4bQ",
                                        "argMap": {}
                                    })}
                                    emptyMessage={TextProperty({
                                        "value": ""
                                    })}
                                    body={[
                                        <$FormGroup key="l.Atlas_Core.LanguageSelectorWidget_Dark.comboBox1$formGroup"
                                            $widgetId="l.Atlas_Core.LanguageSelectorWidget_Dark.comboBox1$formGroup"
                                            class={"mx-name-comboBox1 language-selector hide-bg spacing-outer-bottom-none"}
                                            control={[
                                                <$Combobox key="l.Atlas_Core.LanguageSelectorWidget_Dark.comboBox1"
                                                    $widgetId="l.Atlas_Core.LanguageSelectorWidget_Dark.comboBox1"
                                                    source={"context"}
                                                    optionsSourceType={"association"}
                                                    optionsSourceAssociationCaptionType={"attribute"}
                                                    optionsSourceDatabaseCaptionType={"attribute"}
                                                    optionsSourceAssociationCaptionAttribute={ListAttributeProperty({
                                                        "path": "",
                                                        "entity": "System.Language",
                                                        "attribute": "Description",
                                                        "attributeType": "String",
                                                        "sortable": true,
                                                        "filterable": true,
                                                        "dataSourceId": "l.2",
                                                        "isList": false
                                                    })}
                                                    attributeAssociation={AssociationProperty({
                                                        "type": "Reference",
                                                        "entity": "System.User",
                                                        "path": "",
                                                        "attribute": "System.User_Language",
                                                        "endpointEntity": "System.Language",
                                                        "selectableObjectsId": "l.2",
                                                        "scope": "l.Atlas_Core.LanguageSelectorWidget_Dark.dataView1",
                                                        "onChange": { "type": "doNothing", "argMap": {}, "config": {}, "disabledDuringExecution": false }
                                                    })}
                                                    optionsSourceAssociationDataSource={DatabaseObjectListProperty({
                                                        "dataSourceId": "l.2",
                                                        "entity": "System.Language",
                                                        "scope": "l.Atlas_Core.LanguageSelectorWidget_Dark.dataView1",
                                                        "operationId": "xWwIP7aDw1+Pqd9WFOCDeQ",
                                                        "sort": []
                                                    })}
                                                    optionsSourceStaticDataSource={[]}
                                                    emptyOptionText={ExpressionProperty({
                                                        "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                    })}
                                                    noOptionsText={ExpressionProperty({
                                                        "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                    })}
                                                    clearable={false}
                                                    optionsSourceAssociationCustomContentType={"no"}
                                                    optionsSourceDatabaseCustomContentType={"no"}
                                                    staticDataSourceCustomContentType={"no"}
                                                    showFooter={false}
                                                    selectionMethod={"checkbox"}
                                                    selectedItemsStyle={"text"}
                                                    selectAllButton={false}
                                                    selectAllButtonCaption={ExpressionProperty({
                                                        "expression": { "expr": { "type": "literal", "value": "Select all" }, "args": {} }
                                                    })}
                                                    customEditability={"default"}
                                                    customEditabilityExpression={ExpressionProperty({
                                                        "expression": { "expr": { "type": "literal", "value": false }, "args": {} }
                                                    })}
                                                    readOnlyStyle={"text"}
                                                    onChangeEvent={ActionProperty({
                                                        "action": { "type": "callNanoflow", "argMap": { "User": { "widget": "l.Atlas_Core.LanguageSelectorWidget_Dark.dataView1", "source": "object" } }, "config": { "nanoflow": () => OCH_UpdateUserLanguage, "allowedRoles": [ "Administrator", "User" ] }, "disabledDuringExecution": false },
                                                        "argumentTypes": { }
                                                    })}
                                                    filterInputDebounceInterval={200}
                                                    ariaRequired={ExpressionProperty({
                                                        "expression": { "expr": { "type": "literal", "value": false }, "args": {} }
                                                    })}
                                                    ariaLabel={ExpressionProperty({
                                                        "expression": { "expr": { "type": "literal", "value": "Combo box" }, "args": {} }
                                                    })}
                                                    clearButtonAriaLabel={ExpressionProperty({
                                                        "expression": { "expr": { "type": "literal", "value": "Clear selection" }, "args": {} }
                                                    })}
                                                    removeValueAriaLabel={ExpressionProperty({
                                                        "expression": { "expr": { "type": "literal", "value": "Remove value" }, "args": {} }
                                                    })}
                                                    a11ySelectedValue={ExpressionProperty({
                                                        "expression": { "expr": { "type": "literal", "value": "Selected value:" }, "args": {} }
                                                    })}
                                                    a11yOptionsAvailable={ExpressionProperty({
                                                        "expression": { "expr": { "type": "literal", "value": "Number of options available:" }, "args": {} }
                                                    })}
                                                    a11yInstructions={ExpressionProperty({
                                                        "expression": { "expr": { "type": "literal", "value": "Use up and down arrow keys to navigate. Press Enter or Space Bar keys to select." }, "args": {} }
                                                    })}
                                                    lazyLoading={true}
                                                    loadingType={"spinner"}
                                                    selectedItemsSorting={"none"}
                                                    filterType={"none"}
                                                    id={DerivedUniqueIdProperty({
                                                        "widgetId": "l.Atlas_Core.LanguageSelectorWidget_Dark.comboBox1"
                                                    })} />
                                            ]}
                                            labelFor={DerivedUniqueIdProperty({
                                                "widgetId": "l.Atlas_Core.LanguageSelectorWidget_Dark.comboBox1"
                                            })}
                                            width={3}
                                            orientation={"vertical"}
                                            hasError={ValidationProperty({
                                                "inputWidgetId": "l.Atlas_Core.LanguageSelectorWidget_Dark.comboBox1"
                                            })} />
                                    ]}
                                    hideFooter={false} />
                            ]} />
                    ]}
                    ariaHidden={false} />
            ],
            "sizeMode": "auto",
            "class": "border-bottom region-topbar topbar-secondary"
        }}
        bottom={{
            "enabled": false
        }}
        left={{
            "enabled": true,
            "content": [
                <$Container key="l.Atlas_Core.Atlas_SideBar.container1"
                    $widgetId="l.Atlas_Core.Atlas_SideBar.container1"
                    class={"mx-name-container1 sidebar-wrapper"}
                    renderMode={"div"}
                    content={[
                        <$Image key="l.Atlas_Core.Atlas_SideBar.staticImage1"
                            $widgetId="l.Atlas_Core.Atlas_SideBar.staticImage1"
                            datasource={"image"}
                            imageObject={WebStaticImageProperty({
                                "image": { "uri": "img/Atlas_Core$Layout$logo.svg" }
                            })}
                            imageUrl={ExpressionProperty({
                                "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                            })}
                            isBackgroundImage={false}
                            onClickType={"action"}
                            alternativeText={ExpressionProperty({
                                "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                            })}
                            widthUnit={"pixels"}
                            width={36}
                            heightUnit={"auto"}
                            height={100}
                            iconSize={14}
                            displayAs={"fullImage"}
                            responsive={false}
                            minHeightUnit={"none"}
                            minHeight={0}
                            maxHeightUnit={"none"}
                            maxHeight={0}
                            class={"mx-name-staticImage1 sidebar-brand-logo"} />,
                        <$SidebarToggle key="l.Atlas_Core.Atlas_SideBar.sidebarToggle4"
                            $widgetId="l.Atlas_Core.Atlas_SideBar.sidebarToggle4"
                            buttonId={"l.Atlas_Core.Atlas_SideBar.sidebarToggle4"}
                            renderType={"button"}
                            buttonClass={"btn-default"}
                            caption={ExpressionProperty({
                                "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                            })}
                            tooltip={TextProperty({
                                "value": "Toggle Menu"
                            })}
                            icon={WebIconProperty({
                                "icon": { "type": "icon", "iconClass": "mx-icon-filled mx-icon-chevron-right" }
                            })}
                            class={"mx-name-sidebarToggle4 toggle-btn-sidebar hide-phone"} />,
                        <$NavigationTree key="l.Atlas_Core.Atlas_SideBar.navigationTree3"
                            $widgetId="l.Atlas_Core.Atlas_SideBar.navigationTree3"
                            class={"mx-name-navigationTree3 spacing-outer-top-large"}
                            menu={[
                                {
                                    "caption": TextProperty({
                                        "value": "Home"
                                    }),
                                    "icon": WebIconProperty({
                                        "icon": { "type": "glyph", "iconClass": "glyphicon-home" }
                                    }),
                                    "action": ActionProperty({
                                        "action": { "type": "openPage", "argMap": {}, "config": { "name": "Usuario/Home.page.xml", "location": "content", "allowedRoles": [ "Administrator" ] }, "disabledDuringExecution": false },
                                        "skipClientValidation": true
                                    })
                                },
                                {
                                    "caption": TextProperty({
                                        "value": ""
                                    }),
                                    "icon": WebIconProperty({
                                        "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-add-circle" }
                                    }),
                                    "action": ActionProperty({
                                        "action": { "type": "callMicroflow", "argMap": {}, "config": { "operationId": "xk+Eb1fz3VyHlp5b5bPe/w", "validate": "view", "allowedRoles": [ "Administrator" ] }, "disabledDuringExecution": true },
                                        "skipClientValidation": true
                                    })
                                },
                                {
                                    "caption": TextProperty({
                                        "value": ""
                                    }),
                                    "icon": WebIconProperty({
                                        "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-layout-list" }
                                    }),
                                    "action": ActionProperty({
                                        "action": { "type": "openPage", "argMap": {}, "config": { "name": "Usuario/TodosUsuario_Page.page.xml", "location": "content", "allowedRoles": [ "Administrator" ] }, "disabledDuringExecution": false },
                                        "skipClientValidation": true
                                    })
                                },
                                {
                                    "caption": TextProperty({
                                        "value": ""
                                    }),
                                    "icon": WebIconProperty({
                                        "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-notes-checklist" }
                                    }),
                                    "action": ActionProperty({
                                        "action": { "type": "callMicroflow", "argMap": {}, "config": { "operationId": "bbI2wZ64KFqKvHDSkERo4Q", "validate": "view", "allowedRoles": [ "Administrator", "User" ] }, "disabledDuringExecution": true },
                                        "skipClientValidation": true
                                    })
                                }
                            ]} />
                    ]}
                    ariaHidden={false} />
            ],
            "sizeMode": "pixels",
            "sizeValue": 232,
            "class": "region-sidebar",
            "toggleMode": "shrink",
            "initiallyOpen": true
        }}
        right={{
            "enabled": false
        }}
        center={{
            "content": [
                <$Placeholder key="l.Atlas_Core.Atlas_SideBar.Main"
                    $widgetId="l.Atlas_Core.Atlas_SideBar.Main"
                    content={PlaceholderProperty({
                        "id": "Atlas_Core.Atlas_SideBar.Main"
                    })} />
            ],
            "class": "region-content"
        }} />
];

export const content = {
    "Main": region$Main,
};
