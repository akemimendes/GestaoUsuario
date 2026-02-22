import { asProperty, asDynamicValue$, getFormExpressionResultFromStore$, toFriendlyId, fromComputation$, reactExports, useIsFirstRender, contains, attribute, literal, or, jsxRuntimeExports, translate, classNames, getStaticResourceUrl, asPluginWidgets, Fragment, addEnumerations, selectTranslation } from '../index-BEauhA40.js';
import { Div, PageFragment, ExpressionProperty } from '../ScrollContainer-Wzoo8G5k.js';
import { Icon, ActionButton, DataView, ActionProperty, TextProperty } from '../DataView-CAeQHL3s.js';
import { AssociationObjectProperty } from '../AssociationObjectProperty-CGurxuqM.js';
import '../CEeN1Zlr-DTUbUnuZ.js';
import { DatabaseObjectListProperty } from '../Combobox-Cd-w7eZw.js';
import { FormGroup, ValidationProperty, DerivedUniqueIdProperty, AttributeProperty } from '../FormGroup-CaxmqHRa.js';
import { ListActionProperty } from '../ListActionProperty-CZXcomAN.js';
import { MicroflowObjectProperty, content as content$1 } from '../Atlas_Core.Atlas_Default-BpC4U6RD.js';
import { TemplatedWidgetProperty } from '../TemplatedWidgetProperty-QlYUs5Qu.js';
import { WebIconProperty } from '../index-Dx93Mk6V.js';
import { WebStaticImageProperty } from '../WebStaticImageProperty-BIe_HX1j.js';
import { CheckBox } from '../CheckBox-CEwye8BL.js';
import { ConditionalVisibilityWrapper } from '../ConditionalVisibilityWrapper-1hnegqBR.js';
import { Container } from '../Container-CG_dklxy.js';
import { ImageWidgetModule } from '../Image-CizMeHt3.js';
import { Text } from '../Text-iVcrOtdY.js';
import { ACT_ExceptionActivity_StackTrace_Copy } from '../UnitTesting.ACT_ExceptionActivity_StackTrace_Copy-CslEexfL.js';
import '../D6vofhTh-cuv4xNts.js';
import '../InlineText-BBCWwzKl.js';

const DynamicClassProperty = asProperty((config, store, widgetId) => {
  const dynamicClasses$ = asDynamicValue$(getFormExpressionResultFromStore$(`Dynamic classes of ${toFriendlyId(widgetId)}`, config.dynamicClasses, store));
  return fromComputation$(`Dynamic class property of ${widgetId}`, () => {
    const dynamicClasses = dynamicClasses$.dependOn().value;
    return `${config.staticClasses} ${dynamicClasses ?? ""}`.trim();
  });
});

var r,c={exports:{}};
/*!
	Copyright (c) 2018 Jed Watson.
	Licensed under the MIT License (MIT), see
	http://jedwatson.github.io/classnames
*/r=c,function(){var e={}.hasOwnProperty;function n(){for(var o=[],a=0;a<arguments.length;a++){var t=arguments[a];if(t){var l=typeof t;if("string"===l||"number"===l)o.push(t);else if(Array.isArray(t)){if(t.length){var i=n.apply(null,t);i&&o.push(i);}}else if("object"===l){if(t.toString!==Object.prototype.toString&&!t.toString.toString().includes("[native code]")){o.push(t.toString());continue}for(var r in t)e.call(t,r)&&t[r]&&o.push(r);}}}return o.join(" ")}r.exports?(n.default=n,r.exports=n):window.classNames=n;}();var d=c.exports;function s$1(e,n){const{renderCollapsed:o,contentWrapperRef:a,contentRef:t}=n;for(const n of e)n.contentBoxSize&&!o&&a.current&&t.current&&(a.current.style.height="".concat(t.current.getBoundingClientRect().height,"px"));}function u$1(o,a){const{contentRef:t}=a,[l]=reactExports.useMemo((()=>((e,n)=>{let o=null;const a=()=>{null!==o&&(clearTimeout(o),o=null);};return [function(){for(var t=arguments.length,l=new Array(t),i=0;i<t;i++)l[i]=arguments[i];a(),o=setTimeout((()=>e(...l)),n);},a]})((e=>o(e,a)),32)),[o,a]);reactExports.useEffect((()=>{const e=new ResizeObserver(l);return t.current&&e.observe(t.current),()=>{e.disconnect();}}),[l,a,t]);}function p$1(e){var i;const{animateContent:r,changeFocus:c,showHeaderIcon:p,toggleCollapsed:g,onToggleCompletion:v,loadContent:h}=e,[f,m]=reactExports.useState(e.collapsed),w=reactExports.useRef(f),C=reactExports.useRef(!1),b=reactExports.useRef(null),x=reactExports.useRef(null),y=reactExports.useRef(null),I=reactExports.useRef("always"===h);I.current||(I.current=!f),u$1(s$1,{renderCollapsed:f,contentWrapperRef:x,contentRef:y});const N=reactExports.useCallback((()=>{x.current&&b.current&&C.current&&(f?(b.current.classList.remove("widget-accordion-group-expanding"),x.current.style.height="",m(!1)):(b.current.classList.add("widget-accordion-group-collapsed"),b.current.classList.remove("widget-accordion-group-collapsing"),m(!0)),C.current=!1);}),[f]);reactExports.useEffect((()=>{var n,o;e.collapsed!==f&&b.current&&x.current&&y.current&&r?(C.current=!0,e.collapsed?(x.current.style.height="".concat(y.current.getBoundingClientRect().height,"px"),b.current.classList.add("widget-accordion-group-collapsing"),setTimeout((()=>{x.current&&(x.current.style.height="");}),50)):(b.current.classList.add("widget-accordion-group-expanding"),b.current.classList.remove("widget-accordion-group-collapsed"),setTimeout((()=>{x.current&&y.current&&(x.current.style.height="".concat(y.current.getBoundingClientRect().height,"px"));}),50))):e.collapsed===f||r&&e.visible?e.collapsed===f&&(f&&(null===(n=b.current)||void 0===n?void 0:n.classList.contains("widget-accordion-group-expanding"))||!f&&(null===(o=b.current)||void 0===o?void 0:o.classList.contains("widget-accordion-group-collapsing")))&&N():m(e.collapsed);}),[e.collapsed,e.visible,f,r,N]),reactExports.useEffect((()=>{f!==w.current&&(w.current=f,null==v||v(e.collapsed));}),[e.collapsed,v,f]);const T=reactExports.useCallback((e=>{switch(e.key){case "Enter":case " ":e.preventDefault(),null==g||g();break;case "Home":e.preventDefault(),null==c||c(e.currentTarget,"first");break;case "End":e.preventDefault(),null==c||c(e.currentTarget,"last");break;case "Up":case "ArrowUp":e.preventDefault(),null==c||c(e.currentTarget,"previous");break;case "Down":case "ArrowDown":e.preventDefault(),null==c||c(e.currentTarget,"next");}}),[g,c]);return e.visible?reactExports.createElement("section",{ref:b,className:d("widget-accordion-group",{"widget-accordion-group-collapsed":f},e.dynamicClassName)},reactExports.createElement("header",{className:"widget-accordion-group-header"},reactExports.createElement("div",{id:"".concat(e.id,"HeaderButton"),className:d("widget-accordion-group-header-button",{"widget-accordion-group-header-button-clickable":e.collapsible,"widget-accordion-group-header-button-icon-left":e.collapsible&&"left"===p,"widget-accordion-group-header-button-icon-right":e.collapsible&&"right"===p}),tabIndex:e.collapsible?0:void 0,"data-focusindex":0,role:"button",onClick:e.collapsible?g:void 0,onKeyDown:e.collapsible?T:void 0,"aria-expanded":!f,"aria-disabled":!e.collapsible,"aria-controls":"".concat(e.id,"ContentWrapper")},e.header,!e.collapsible||"left"!==p&&"right"!==p?null:null===(i=e.generateHeaderIcon)||void 0===i?void 0:i.call(e,null!=f&&f))),reactExports.createElement("div",{ref:x,id:"".concat(e.id,"ContentWrapper"),className:"widget-accordion-group-content-wrapper","data-focusindex":0,onTransitionEnd:N,role:"region","aria-labelledby":"".concat(e.id,"HeaderButton")},reactExports.createElement("div",{ref:y,className:"widget-accordion-group-content"},I.current&&e.content))):null}function g$1(e){const n=e.groups.map((n=>!e.previewMode&&e.collapsible&&!!n.initiallyCollapsed));if(!e.previewMode&&e.singleExpandedGroup){const e=n.lastIndexOf(!1);if(e>-1)for(let o=0;o<e;o++)n[o]=!0;}return n}function v$1(n){const o=reactExports.useRef((t=n.singleExpandedGroup?"single":"multiple",(e,n)=>{if("reset"===n.type)return n.values||e;if("expand"===n.type&&"single"===t)return e.map(((e,o)=>o!==n.index));const o=[...e];return o[n.index]="collapse"===n.type,o}));var t;const[r,c]=reactExports.useReducer(o.current,void 0,(()=>g$1(n))),s=reactExports.useRef(n.groups.map((e=>e.initiallyCollapsed))),u=reactExports.useRef(!0);reactExports.useMemo((()=>{if(u.current)return void(u.current=!1);let e=!1;n.groups.forEach(((o,a)=>{if(s.current[a]!==o.initiallyCollapsed)return s.current=n.groups.map((e=>e.initiallyCollapsed)),void(e=!0);void 0!==o.collapsed&&o.collapsed!==r[a]&&(r[a]=o.collapsed,c({type:o.collapsed?"collapse":"expand",index:a}));})),e&&(u.current=!0,c({type:"reset",values:g$1(n),index:0}));}),[n.groups]);const p=reactExports.useRef(null),v=n.groups.map(((e,o)=>reactExports.createElement(h$1,{key:"".concat(e.initiallyCollapsed,"_").concat(o),index:o,parent:p,id:"".concat(n.id,"AccordionGroup").concat(o),collapsible:n.collapsible,accordionGroupCollapsedStateDispatch:c,...e,collapsed:r[o],animateContent:n.animateContent,generateHeaderIcon:n.generateHeaderIcon,showHeaderIcon:n.showGroupHeaderIcon})));return reactExports.createElement("div",{ref:p,id:n.id,className:d("widget-accordion",{"widget-accordion-preview":n.previewMode},n.class),style:n.style,"data-focusindex":n.tabIndex||0},v)}function h$1(e){const{accordionGroupCollapsedStateDispatch:n}=e,o=reactExports.useCallback((()=>{e.collapsed?n({type:"expand",index:e.index}):n({type:"collapse",index:e.index});}),[e.collapsed,n,e.index]),a=reactExports.useCallback(((n,o)=>{var a;if(e.parent.current&&n&&n instanceof Node){const t=Array.from(e.parent.current.querySelectorAll(":scope > .widget-accordion-group > .widget-accordion-group-header > .widget-accordion-group-header-button"));if(0===t.length)return;switch(o){case "first":t[0].focus();break;case "last":t[t.length-1].focus();break;case "previous":case "next":const e=t.findIndex((e=>e.isSameNode(n)));null===(a=t[e+("next"===o?1:-1)])||void 0===a||a.focus();}}}),[e.parent]);return reactExports.createElement(p$1,{key:e.index,id:e.id,header:e.header,content:e.content,collapsed:e.collapsed,visible:e.visible,dynamicClassName:e.dynamicClassName,collapsible:e.collapsible,toggleCollapsed:o,onToggleCompletion:e.onToggleCompletion,changeFocus:a,animateContent:e.animateContent,generateHeaderIcon:e.generateHeaderIcon,showHeaderIcon:e.showHeaderIcon,loadContent:e.loadContent})}function f$1(e){let n="h1";switch(e.heading){case "headingTwo":n="h2";break;case "headingThree":n="h3";break;case "headingFour":n="h4";break;case "headingFive":n="h5";break;case "headingSix":n="h6";}return reactExports.createElement(n,null,e.children)}const m$1=e=>{let{icon:n,className:o="",fallback:a}=e;return "glyph"===(null==n?void 0:n.type)?reactExports.createElement("span",{className:d("glyphicon",o,n.iconClass),"aria-hidden":!0}):"image"===(null==n?void 0:n.type)?reactExports.createElement("img",{className:o,src:n.iconUrl,"aria-hidden":!0,alt:""}):"icon"===(null==n?void 0:n.type)?reactExports.createElement("span",{className:d(o,n.iconClass),"aria-hidden":!0}):a||null};function w$1(e){let{data:n,loading:o,animate:a}=e;return n?reactExports.createElement(m$1,{icon:n,className:d("widget-accordion-group-header-button-icon",{"widget-accordion-group-header-button-icon-animate":a})}):o?null:reactExports.createElement("svg",{className:d("widget-accordion-group-header-button-icon",{"widget-accordion-group-header-button-icon-animate":a}),"aria-hidden":!0,width:"16",height:"16",viewBox:"0 0 16 16",xmlns:"http://www.w3.org/2000/svg"},reactExports.createElement("path",{d:"M1.64598 4.64601C1.69242 4.59945 1.7476 4.5625 1.80834 4.5373C1.86909 4.51209 1.93421 4.49911 1.99998 4.49911C2.06575 4.49911 2.13087 4.51209 2.19161 4.5373C2.25236 4.5625 2.30753 4.59945 2.35398 4.64601L7.99998 10.293L13.646 4.64601C13.6925 4.59952 13.7477 4.56264 13.8084 4.53749C13.8691 4.51233 13.9342 4.49938 14 4.49938C14.0657 4.49938 14.1308 4.51233 14.1916 4.53749C14.2523 4.56264 14.3075 4.59952 14.354 4.64601C14.4005 4.6925 14.4373 4.74769 14.4625 4.80842C14.4877 4.86916 14.5006 4.93426 14.5006 5.00001C14.5006 5.06575 14.4877 5.13085 14.4625 5.19159C14.4373 5.25233 14.4005 5.30752 14.354 5.35401L8.35398 11.354C8.30753 11.4006 8.25236 11.4375 8.19161 11.4627C8.13087 11.4879 8.06575 11.5009 7.99998 11.5009C7.93421 11.5009 7.86909 11.4879 7.80834 11.4627C7.7476 11.4375 7.69242 11.4006 7.64598 11.354L1.64598 5.35401C1.59942 5.30756 1.56247 5.25239 1.53727 5.19164C1.51206 5.1309 1.49908 5.06578 1.49908 5.00001C1.49908 4.93424 1.51206 4.86912 1.53727 4.80837C1.56247 4.74763 1.59942 4.69245 1.64598 4.64601V4.64601Z"}))}function C$1(n){var o,i,r,c,d,s;const u=reactExports.useRef(function(){const e="com.mendix.widgets.web.UUID";return window[e]||(window[e]=1),window[e]++}()),p=n.groups.find((e=>"dynamic"===e.initialCollapsedState&&"loading"===e.initiallyCollapsed.status||e.collapsed&&"loading"===e.collapsed.status)),g=reactExports.useMemo((()=>function(e){if(function(e){return e.some((e=>void 0===e.visible.value||void 0===e.headerText.value||void 0===e.initiallyCollapsed.value||e.collapsed&&void 0===e.collapsed.value))}(e))return;return e.map((e=>{var n,o,a;let t=e.headerContent;return "text"===e.headerRenderMode&&(t=reactExports.createElement(f$1,{heading:e.headerHeading},e.headerText.value)),{header:t,content:e.content,collapsed:null===(n=e.collapsed)||void 0===n?void 0:n.value,initiallyCollapsed:"dynamic"===e.initialCollapsedState?e.initiallyCollapsed.value:"collapsed"===e.initialCollapsedState,visible:e.visible.value,dynamicClassName:null===(o=e.dynamicClass)||void 0===o?void 0:o.value,onToggleCompletion:null===(a=e.collapsed)||void 0===a?void 0:a.setValue,loadContent:e.loadContent}}))}(n.groups)),[n.groups]),h=(m=n.animateIcon,C={data:null===(o=n.icon)||void 0===o?void 0:o.value,loading:"loading"===(null===(i=n.icon)||void 0===i?void 0:i.status)},b={data:null===(r=n.expandIcon)||void 0===r?void 0:r.value,loading:"loading"===(null===(c=n.expandIcon)||void 0===c?void 0:c.status)},x={data:null===(d=n.collapseIcon)||void 0===d?void 0:d.value,loading:"loading"===(null===(s=n.collapseIcon)||void 0===s?void 0:s.status)},reactExports.useCallback((e=>reactExports.createElement(w$1,m?{...C,animate:m}:e?{...b,animate:m}:{...x,animate:m})),[m,C,b,x]));var m,C,b,x;return !g||p?null:reactExports.createElement(v$1,{id:"Accordion".concat(u.current),class:n.class,style:n.style,tabIndex:n.tabIndex,groups:g,collapsible:n.collapsible,animateContent:n.animate,singleExpandedGroup:n.collapsible?"singleExpanded"===n.expandBehavior:void 0,generateHeaderIcon:h,showGroupHeaderIcon:n.showIcon})}m$1.displayName="IconInternal";

var AccordionWidgetModule = /*#__PURE__*/Object.freeze({
	__proto__: null,
	Accordion: C$1
});

var undefined$1 = undefined;

function ListView(props) {
  useIsFirstRender() && props.listValue.limit === Number.POSITIVE_INFINITY && 0 !== props.pageSize && props.listValue.setLimit(props.pageSize);
  const [isLoadingMore, setIsLoadingMore] = reactExports.useState(false), dataAtLastLoadMore = reactExports.useRef(null);
  if (!isLoadingMore || "available" === props.listValue.status && props.listValue.items === dataAtLastLoadMore.current || setIsLoadingMore(false), "available" === props.listValue.status && props.listValue.items && props.selection) {
    const currentSelection = props.selection.value?.[0], fixedSelection = props.listValue.items[0]?.id;
    currentSelection !== fixedSelection && props.listValue.items.every((i) => i.id !== currentSelection) && props.selection.setValue(fixedSelection ? [fixedSelection] : void 0);
  }
  const [searchValue, setSearchValue] = reactExports.useState(getSearchValueFromFilter);
  reactExports.useEffect(() => setSearchValue(getSearchValueFromFilter()), [props.listValue.filter]), reactExports.useEffect(function() {
    const trimmedSearchValue = searchValue.trim();
    if (trimmedSearchValue === getSearchValueFromFilter()) return;
    clearTimeout(searchTimeout.current), searchTimeout.current = window.setTimeout(() => {
      const searchExpressions = "" !== trimmedSearchValue ? props.searchAttributes.map((s) => contains(attribute(s.id), literal(trimmedSearchValue))) : [], filter = 0 === searchExpressions.length ? void 0 : 1 === searchExpressions.length ? searchExpressions[0] : or(...searchExpressions);
      props.listValue.setFilter(filter);
    }, 500);
  }, [searchValue]);
  const searchTimeout = reactExports.useRef(null), contentProps = { listValue: props.listValue, itemTemplate: props.itemTemplate, selection: props.selection, onClick: props.onClick, isLoadingMore };
  return jsxRuntimeExports.jsxs("div", { className: classNames("mx-listview", props.class, { "mx-listview-clickable": null != props.onClick }), style: props.style, children: [props.searchAttributes && jsxRuntimeExports.jsxs("div", { className: "mx-listview-searchbar", children: [jsxRuntimeExports.jsx("input", { type: "text", placeholder: translate("mxui.widget.ListView", "search"), className: "form-control", value: searchValue, onChange: (e) => setSearchValue(e.target.value), "aria-label": translate("mxui.widget.ListView", "search") }), jsxRuntimeExports.jsx("button", { className: "btn mx-button", onClick: () => {
    "" !== searchValue ? setSearchValue("") : (props.listValue.reload(), 0 !== props.pageSize && props.listValue.setLimit(props.pageSize));
  }, "aria-label": translate("mxui.widget.ListView", "refresh"), title: translate("mxui.widget.ListView", "refresh"), children: jsxRuntimeExports.jsx("span", { className: classNames("mx-icon-filled", searchValue ? "mx-icon-remove" : "mx-icon-refresh") }) })] }), reactExports.useMemo(() => jsxRuntimeExports.jsx(ListViewContent, { ...contentProps }), Object.values(contentProps)), props.listValue.hasMoreItems && !isLoadingMore && jsxRuntimeExports.jsxs("button", { type: "button", className: "btn mx-button mx-listview-loadMore", onClick: function(e) {
    e.stopPropagation(), props.listValue.setLimit(props.listValue.limit + props.pageSize), setIsLoadingMore(true), dataAtLastLoadMore.current = props.listValue.items;
  }, children: [jsxRuntimeExports.jsx("span", { className: "mx-icon-filled mx-icon-repeat" }), " ", translate("mxui.widget.ListView", "load_more")] })] });
  function getSearchValueFromFilter() {
    const filter = props.listValue.filter;
    if (void 0 !== filter) {
      const condition = "or" === filter.name ? filter.args[0] : filter;
      if ("contains" === condition.name && "string" === condition.arg2.valueType) return condition.arg2.value;
    }
    return "";
  }
}
function ListViewContent(props) {
  return jsxRuntimeExports.jsxs("ul", { children: [0 === props.listValue.items?.length && jsxRuntimeExports.jsx("li", { className: "mx-listview-empty", children: jsxRuntimeExports.jsx("label", { children: translate("mxui.widget.ListView", "no_items") }) }), (props.listValue.items ?? []).map((item, index) => {
    const selection = props.selection, onClick = props.onClick?.get(item), clickEventHandler = onClick ? (e) => (function(e2, action) {
      e2.stopPropagation(), !action.canExecute || action.disabledDuringExecution && action.isExecuting || action.execute();
    })(e, onClick) : selection ? () => (function(item2, selection2) {
      selection2.value?.includes(item2.id) || selection2.setValue([item2.id]);
    })(item, selection) : void 0;
    return jsxRuntimeExports.jsx("li", { className: classNames(`mx-name-index-${index}`, { selected: selection?.value?.includes(item.id) }), tabIndex: clickEventHandler ? 0 : -1, role: clickEventHandler ? "button" : void 0, onClick: clickEventHandler, onKeyDown: clickEventHandler ? (e) => (function(e2, clickEventHandler2) {
      "Enter" !== e2.key && " " !== e2.key || (e2.preventDefault(), clickEventHandler2(e2));
    })(e, clickEventHandler) : void 0, children: jsxRuntimeExports.jsx("div", { className: "mx-dataview", "data-focusindex": "0", children: jsxRuntimeExports.jsx("div", { className: "mx-dataview-content", children: props.itemTemplate?.get(item) }) }) }, item.id);
  }), props.isLoadingMore && jsxRuntimeExports.jsx("li", { className: "mx-listview-loading", children: jsxRuntimeExports.jsx("img", { src: getStaticResourceUrl("mxclientsystem/images/loading.gif") }) })] });
}

function s(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var u,h={exports:{}};
/*!
	Copyright (c) 2018 Jed Watson.
	Licensed under the MIT License (MIT), see
	http://jedwatson.github.io/classnames
*/var m,g=(u||(u=1,m=h,function(){var e={}.hasOwnProperty;function n(){for(var e="",n=0;n<arguments.length;n++){var o=arguments[n];o&&(e=r(e,t(o)));}return e}function t(t){if("string"==typeof t||"number"==typeof t)return t;if("object"!=typeof t)return "";if(Array.isArray(t))return n.apply(null,t);if(t.toString!==Object.prototype.toString&&!t.toString.toString().includes("[native code]"))return t.toString();var o="";for(var a in t)e.call(t,a)&&t[a]&&(o=r(o,a));return o}function r(e,n){return n?e?e+" "+n:e+n:e}m.exports?(n.default=n,m.exports=n):window.classNames=n;}()),h.exports),f=s(g);const v={Enter:"Enter"," ":"Space",Home:"Home",End:"End",ArrowUp:"ArrowUp",ArrowDown:"ArrowDown",ArrowLeft:"ArrowLeft",ArrowRight:"ArrowRight"};const C=n=>reactExports.useCallback((e=>{var t;if(function(e){return e.currentTarget===e.target}(e)&&(t=e.key,Object.hasOwn(v,t))){const t=n[v[e.key]];if(!t)return;e.stopPropagation(),e.preventDefault(),t(e);}}),[n]),p=()=>reactExports.useCallback(((e,n,t)=>{if(e&&e instanceof Element){const r=e=>{if(e){const n=Array.from(e.querySelectorAll("li.widget-tree-node-branch")),t=Array.from(e.querySelectorAll(".widget-tree-node-body[aria-hidden=true]"));return n.filter((e=>!t.some((n=>n.contains(e)))))}return []},o=Array.from(document.body.querySelectorAll(".widget-tree-node[role=tree]")).find((n=>n.contains(e)));if(!o)return;const a=r(o),d=a.length;if(0===d)return;const i=a.findIndex((n=>n.isSameNode(e)));switch(n){case "FIRST":a[0].focus();break;case "LAST":a[d-1].focus();break;case "PREVIOUS":{if("VERTICAL"===t){const n=r(document).filter((n=>{var t;return null===(t=n.lastElementChild)||void 0===t?void 0:t.contains(e)}));return void(n.length>0&&n[n.length-1].focus())}const n=i-1,o=Math.max(n,0);o!==i&&a[o].focus();break}case "NEXT":{if("VERTICAL"===t){const n=r(e.lastElementChild);return void(n.length>0&&n[0].focus())}const n=i+1,o=Math.min(n,d-1);o!==i&&a[o].focus();break}}}}),[]),N=(t,r,o,a,d)=>{const i=reactExports.useMemo((()=>({Enter:t,Space:t,Home:e=>r(e.currentTarget,"FIRST"),End:e=>r(e.currentTarget,"LAST"),ArrowUp:e=>r(e.currentTarget,"PREVIOUS","HORIZONTAL"),ArrowDown:e=>r(e.currentTarget,"NEXT","HORIZONTAL"),ArrowRight:e=>{"COLLAPSED_WITH_CSS"===o||"COLLAPSED_WITH_JS"===o?t(e):("EXPANDED"===o||a)&&r(e.currentTarget,"NEXT","VERTICAL");},ArrowLeft:e=>{"COLLAPSED_WITH_CSS"===o||"COLLAPSED_WITH_JS"===o||a?r(e.currentTarget,"PREVIOUS","VERTICAL"):"EXPANDED"===o&&t(e);}})),[t,r,o,a]),c=C(i);return reactExports.useCallback((e=>{if(!d(e))return c(e)}),[d,c])};var I="widgets/com/mendix/widget/web/treenode/assets/72df3b1b0b37a958.svg";const E=e=>{let{className:n}=e;return reactExports.createElement("svg",{className:n,"aria-hidden":!0,width:"16",height:"16",viewBox:"0 0 16 16",xmlns:"http://www.w3.org/2000/svg"},reactExports.createElement("path",{d:"M1.64598 4.64601C1.69242 4.59945 1.7476 4.5625 1.80834 4.5373C1.86909 4.51209 1.93421 4.49911 1.99998 4.49911C2.06575 4.49911 2.13087 4.51209 2.19161 4.5373C2.25236 4.5625 2.30753 4.59945 2.35398 4.64601L7.99998 10.293L13.646 4.64601C13.6925 4.59952 13.7477 4.56264 13.8084 4.53749C13.8691 4.51233 13.9342 4.49938 14 4.49938C14.0657 4.49938 14.1308 4.51233 14.1916 4.53749C14.2523 4.56264 14.3075 4.59952 14.354 4.64601C14.4005 4.6925 14.4373 4.74769 14.4625 4.80842C14.4877 4.86916 14.5006 4.93426 14.5006 5.00001C14.5006 5.06575 14.4877 5.13085 14.4625 5.19159C14.4373 5.25233 14.4005 5.30752 14.354 5.35401L8.35398 11.354C8.30753 11.4006 8.25236 11.4375 8.19161 11.4627C8.13087 11.4879 8.06575 11.5009 7.99998 11.5009C7.93421 11.5009 7.86909 11.4879 7.80834 11.4627C7.7476 11.4375 7.69242 11.4006 7.64598 11.354L1.64598 5.35401C1.59942 5.30756 1.56247 5.25239 1.53727 5.19164C1.51206 5.1309 1.49908 5.06578 1.49908 5.00001C1.49908 4.93424 1.51206 4.86912 1.53727 4.80837C1.56247 4.74763 1.59942 4.69245 1.64598 4.64601V4.64601Z"}))},w=e=>{let{icon:n}=e,t=n;return n&&"image"!==n.type&&(t={...n,iconClass:f(n.iconClass,"widget-tree-node-branch-header-icon")}),reactExports.createElement(Icon,{icon:t})};const A=n=>({hasNestedTreeNode:reactExports.useCallback((()=>{var e,t;return null===(e=null===(t=n.current)||void 0===t||null===(t=t.lastElementChild)||void 0===t?void 0:t.className.includes("widget-tree-node"))||void 0===e||e}),[])}),b=n=>{const r=reactExports.useRef(),[a,d]=reactExports.useState(!1);return {isAnimating:a,captureElementHeight:reactExports.useCallback((()=>{var e,t;r.current=null!==(e=null===(t=n.current)||void 0===t?void 0:t.getBoundingClientRect().height)&&void 0!==e?e:0;}),[]),animateTreeNodeContent:reactExports.useCallback((()=>{if(n.current&&void 0!==r.current&&!Number.isNaN(r.current)){const e=n.current.getBoundingClientRect().height;if(e-r.current!=0){d(!0),n.current.style.height="".concat(r.current,"px");const t=setTimeout((()=>{n.current.style.height="".concat(e,"px"),r.current=e;}),1);return ()=>clearTimeout(t)}}}),[]),cleanupAnimation:reactExports.useCallback((()=>{var e;d(!1),null===(e=n.current)||void 0===e||e.style.removeProperty("height");}),[])}},L=reactExports.createContext({level:0,informParentOfChildNodes:()=>null}),S=(e,n)=>{const{level:t,informParentOfChildNodes:r}=reactExports.useContext(L);reactExports.useEffect((()=>{t>0&&n()&&r(e);}),[n,r,t,e]);},D={bodyClassName:"widget-tree-node-body",getHeaderId:e=>"".concat(e,"TreeNodeBranchHeader"),getBodyId:e=>"".concat(e,"TreeNodeBranchBody")};function T(n){let{animateTreeNodeContent:a,changeFocus:l,children:s,headerContent:u,iconPlacement:h,id:m,isUserDefinedLeafNode:g,openNodeOn:v,renderHeaderIcon:C,startExpanded:p}=n;const{level:I}=reactExports.useContext(L),E=reactExports.useRef(null),w=reactExports.useRef(null),[S,T]=reactExports.useState(g||!s),[y,O]=reactExports.useState(p?"EXPANDED":"COLLAPSED_WITH_JS"),{isAnimating:P,captureElementHeight:x,animateTreeNodeContent:H,cleanupAnimation:_}=b(w),R=reactExports.useCallback((e=>{var n,t,r;const o=e.target;return !(null!==(n=E.current)&&void 0!==n&&n.isSameNode(o)||null!==(t=E.current)&&void 0!==t&&null!==(t=t.firstElementChild)&&void 0!==t&&t.contains(o)||null!==(r=E.current)&&void 0!==r&&null!==(r=r.lastElementChild)&&void 0!==r&&r.isSameNode(o))}),[]),k=reactExports.useCallback((e=>{R(e)||S||(x(),O((e=>"LOADING"===e?e:"COLLAPSED_WITH_JS"===e?"LOADING":"COLLAPSED_WITH_CSS"===e?"EXPANDED":"COLLAPSED_WITH_CSS")));}),[x,R,S]),X=N(k,l,y,S,R),B={"aria-expanded":"EXPANDED"===y,role:"treeitem",tabIndex:0};const U="iconClick"===v,W="headerClick"===v,V=U?k:void 0,G=W?k:void 0,{hasNestedTreeNode:J}=A(w);return reactExports.useLayoutEffect((()=>{if(a&&"LOADING"!==y){const e=H();if(e)return e}}),[H,a,y]),reactExports.useEffect((()=>{T(g||!s);}),[s,g]),reactExports.useEffect((()=>{"LOADING"===y&&(J()||O("EXPANDED"));}),[J,y]),reactExports.createElement("li",{className:"widget-tree-node-branch",onKeyDown:X,ref:E,...B},reactExports.createElement("span",{className:f("widget-tree-node-branch-header",{"widget-tree-node-branch-header-clickable":!S&&W,"widget-tree-node-branch-header-reversed":"left"===h}),id:D.getHeaderId(m),onClick:G},reactExports.createElement("span",{className:"widget-tree-node-branch-header-value"},u),!S&&"no"!==h&&reactExports.createElement("span",{className:f("widget-tree-node-branch-header-icon-container",{"widget-tree-node-branch-header-clickable":!S&&U}),onClick:V},C(y,h))),(!S&&"COLLAPSED_WITH_JS"!==y||P)&&reactExports.createElement(L.Provider,{value:{level:I+1,informParentOfChildNodes:e=>{void 0!==e&&(O((e=>"LOADING"===e?"EXPANDED":e)),T((n=>0===e&&!n||!(e>0&&n)&&n)));}}},reactExports.createElement("div",{className:f(D.bodyClassName,{"widget-tree-node-branch-hidden":"COLLAPSED_WITH_CSS"===y&&!P,"widget-tree-node-branch-loading":"LOADING"===y}),id:D.getBodyId(m),"aria-hidden":"EXPANDED"!==y,ref:w,onTransitionEnd:_},s)))}function y(n){var o;let{class:a,items:i,style:c,isUserDefinedLeafNode:l,showCustomIcon:s,startExpanded:u,iconPlacement:h,expandedIcon:m,collapsedIcon:g,tabIndex:v,animateIcon:C,animateTreeNodeContent:N,openNodeOn:A}=n;const{level:b}=reactExports.useContext(L),[y,O]=function(){const[n,r]=reactExports.useState(null);return [n,reactExports.useCallback((e=>{e&&r(e);}),[])]}(),P=reactExports.useCallback(((e,n)=>function(e,n,t){if("LOADING"===e)return reactExports.createElement("img",{src:I,className:"widget-tree-node-loading-spinner",alt:"","aria-hidden":!0});const{animateIcon:o,collapsedIcon:a,expandedIcon:d,showCustomIcon:i}=t,c="EXPANDED"===e;return i?reactExports.createElement(w,{icon:c?d:a}):reactExports.createElement(E,{className:f("widget-tree-node-branch-header-icon",{"widget-tree-node-branch-header-icon-animated":o,"widget-tree-node-branch-header-icon-collapsed-left":!c&&"left"===n,"widget-tree-node-branch-header-icon-collapsed-right":!c&&"right"===n})})}(e,n,{animateIcon:C,collapsedIcon:g,expandedIcon:m,showCustomIcon:s})),[g,m,s,C]),x=reactExports.useCallback((()=>{var e,n;return null!==(e=null==y||null===(n=y.parentElement)||void 0===n?void 0:n.className.includes(D.bodyClassName))&&void 0!==e&&e}),[y]);S(null!==(o=null==i?void 0:i.length)&&void 0!==o?o:0,x);const H=p();return null===i||0===i.length?null:reactExports.createElement("ul",{className:f("widget-tree-node",a),style:c,ref:O,"data-focusindex":v||0,role:0===b?"tree":"group"},i.map((e=>{let{id:n,headerContent:t,bodyContent:o}=e;return reactExports.createElement(T,{key:n,id:n,headerContent:t,isUserDefinedLeafNode:l,startExpanded:u,iconPlacement:h,renderHeaderIcon:P,changeFocus:H,animateTreeNodeContent:N,openNodeOn:A},o)})))}function O(e){var n,o;const{datasource:a}=e,[d,c]=reactExports.useState([]);reactExports.useEffect((()=>{"available"===a.status&&(a.items&&a.items.length?c(a.items.map((n=>function(e,n){var t,r,o;return {id:e.id,headerContent:"text"===n.headerType?null===(t=n.headerCaption)||void 0===t?void 0:t.get(e).value:null===(r=n.headerContent)||void 0===r?void 0:r.get(e),bodyContent:null===(o=n.children)||void 0===o?void 0:o.get(e)}}(n,e)))):c([]));}),[a.status,a.items]);const l="available"===(null===(n=e.expandedIcon)||void 0===n?void 0:n.status)?e.expandedIcon.value:void 0,s="available"===(null===(o=e.collapsedIcon)||void 0===o?void 0:o.status)?e.collapsedIcon.value:void 0;return reactExports.createElement(y,{class:e.class,style:e.style,items:d,isUserDefinedLeafNode:!e.hasChildren,startExpanded:e.startExpanded,showCustomIcon:Boolean(e.expandedIcon)||Boolean(e.collapsedIcon),iconPlacement:e.showIcon,expandedIcon:l,collapsedIcon:s,tabIndex:e.tabIndex,animateIcon:e.animate&&e.animateIcon,animateTreeNodeContent:e.animate,openNodeOn:e.openNodeOn})}

var TreeNodeWidgetModule = /*#__PURE__*/Object.freeze({
	__proto__: null,
	TreeNode: O
});

const React = { createElement: reactExports.createElement };
const Accordion = Object.getOwnPropertyDescriptor(AccordionWidgetModule, "Accordion")?.value || Object.getOwnPropertyDescriptor(AccordionWidgetModule, "default")?.value;
const Image = Object.getOwnPropertyDescriptor(ImageWidgetModule, "Image")?.value || Object.getOwnPropertyDescriptor(ImageWidgetModule, "default")?.value;
const TreeNode = Object.getOwnPropertyDescriptor(TreeNodeWidgetModule, "TreeNode")?.value || Object.getOwnPropertyDescriptor(TreeNodeWidgetModule, "default")?.value;
const { $Fragment, $Div, $DataView, $ConditionalVisibilityWrapper, $Container, $Text, $ActionButton, $Image, $TreeNode, $ListView, $FormGroup, $CheckBox, $Accordion } = asPluginWidgets({ Fragment, Div, DataView, ConditionalVisibilityWrapper, Container, Text, ActionButton, Image, TreeNode, ListView, FormGroup, CheckBox, Accordion });
addEnumerations({
  "UnitTesting.ENUM_UnitTestResult": [
    [
      "_1_Running",
      selectTranslation([
        "Running"
      ])
    ],
    [
      "_2_Failed",
      selectTranslation([
        "Failed"
      ])
    ],
    [
      "_3_Success",
      selectTranslation([
        "Success"
      ])
    ]
  ]
});
const region$Main = (historyId) => /* @__PURE__ */ React.createElement(PageFragment, { renderKey: historyId }, [
  /* @__PURE__ */ React.createElement(
    $Fragment,
    {
      key: "p.UnitTesting.UnitTestOverviewForm.snippetCallWidget1",
      $widgetId: "p.UnitTesting.UnitTestOverviewForm.snippetCallWidget1",
      content: [
        /* @__PURE__ */ React.createElement(
          $Div,
          {
            key: "p.UnitTesting.UnitTestOverview.layoutGrid2",
            $widgetId: "p.UnitTesting.UnitTestOverview.layoutGrid2",
            class: "mx-name-layoutGrid2 mx-layoutgrid mx-layoutgrid-fluid container-fluid mx-unit-test-grid-full-height",
            content: [
              /* @__PURE__ */ React.createElement(
                $Div,
                {
                  key: "p.UnitTesting.UnitTestOverviewForm.layoutGrid2$row0",
                  $widgetId: "p.UnitTesting.UnitTestOverviewForm.layoutGrid2$row0",
                  class: "row",
                  content: [
                    /* @__PURE__ */ React.createElement(
                      $Div,
                      {
                        key: "p.UnitTesting.UnitTestOverviewForm.layoutGrid2$row0$column0",
                        $widgetId: "p.UnitTesting.UnitTestOverviewForm.layoutGrid2$row0$column0",
                        class: "col-lg col-md col",
                        content: [
                          /* @__PURE__ */ React.createElement(
                            $DataView,
                            {
                              key: "p.UnitTesting.UnitTestOverview.unitTestView",
                              $widgetId: "p.UnitTesting.UnitTestOverview.unitTestView",
                              class: "mx-name-unitTestView form-vertical",
                              object: MicroflowObjectProperty({
                                "dataSourceId": "p.58",
                                "editable": true,
                                "operationId": "wINZxNU6M1ilwkBn6Y+f1Q",
                                "argMap": {}
                              }),
                              emptyMessage: TextProperty({
                                "value": ""
                              }),
                              body: [
                                /* @__PURE__ */ React.createElement(
                                  $ConditionalVisibilityWrapper,
                                  {
                                    key: "p.UnitTesting.UnitTestOverview.container20$visibility",
                                    $widgetId: "p.UnitTesting.UnitTestOverview.container20$visibility",
                                    visible: ExpressionProperty({
                                      "expression": { "expr": { "type": "function", "name": "not", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "IsEnabled" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                    }),
                                    contents: [
                                      /* @__PURE__ */ React.createElement(
                                        $Container,
                                        {
                                          key: "p.UnitTesting.UnitTestOverview.container20",
                                          $widgetId: "p.UnitTesting.UnitTestOverview.container20",
                                          class: "mx-name-container20 alert alert-default spacing-inner-top-medium spacing-outer-bottom-medium spacing-inner-left-medium spacing-inner-right-medium",
                                          renderMode: "div",
                                          content: [
                                            /* @__PURE__ */ React.createElement(
                                              $Div,
                                              {
                                                key: "p.UnitTesting.UnitTestOverview.layoutGrid3",
                                                $widgetId: "p.UnitTesting.UnitTestOverview.layoutGrid3",
                                                class: "mx-name-layoutGrid3 mx-layoutgrid mx-layoutgrid-fluid",
                                                content: [
                                                  /* @__PURE__ */ React.createElement(
                                                    $Div,
                                                    {
                                                      key: "p.UnitTesting.UnitTestOverviewForm.layoutGrid3$row0",
                                                      $widgetId: "p.UnitTesting.UnitTestOverviewForm.layoutGrid3$row0",
                                                      class: "row",
                                                      content: [
                                                        /* @__PURE__ */ React.createElement(
                                                          $Div,
                                                          {
                                                            key: "p.UnitTesting.UnitTestOverviewForm.layoutGrid3$row0$column0",
                                                            $widgetId: "p.UnitTesting.UnitTestOverviewForm.layoutGrid3$row0$column0",
                                                            class: "col-lg col-md col align-self-center",
                                                            content: [
                                                              /* @__PURE__ */ React.createElement(
                                                                $Text,
                                                                {
                                                                  key: "p.UnitTesting.UnitTestOverview.text27",
                                                                  $widgetId: "p.UnitTesting.UnitTestOverview.text27",
                                                                  class: "mx-name-text27 alert-title text-bold spacing-outer-bottom-none",
                                                                  caption: ExpressionProperty({
                                                                    "expression": { "expr": { "type": "literal", "value": "Unit Testing module disabled" }, "args": {} }
                                                                  }),
                                                                  renderMode: "h5"
                                                                }
                                                              ),
                                                              /* @__PURE__ */ React.createElement(
                                                                $Container,
                                                                {
                                                                  key: "p.UnitTesting.UnitTestOverview.container6",
                                                                  $widgetId: "p.UnitTesting.UnitTestOverview.container6",
                                                                  class: "mx-name-container6",
                                                                  renderMode: "div",
                                                                  content: [
                                                                    /* @__PURE__ */ React.createElement(
                                                                      $Text,
                                                                      {
                                                                        key: "p.UnitTesting.UnitTestOverview.text30",
                                                                        $widgetId: "p.UnitTesting.UnitTestOverview.text30",
                                                                        class: "mx-name-text30 alert-description d-inline spacing-outer-bottom-none",
                                                                        caption: ExpressionProperty({
                                                                          "expression": { "expr": { "type": "literal", "value": "The Unit Testing module is (by default) disabled on this environment. For more information about how to enable it, see the " }, "args": {} }
                                                                        }),
                                                                        renderMode: "p"
                                                                      }
                                                                    ),
                                                                    /* @__PURE__ */ React.createElement(
                                                                      $ActionButton,
                                                                      {
                                                                        key: "p.UnitTesting.UnitTestOverview.actionButton12",
                                                                        $widgetId: "p.UnitTesting.UnitTestOverview.actionButton12",
                                                                        buttonId: "p.UnitTesting.UnitTestOverview.actionButton12",
                                                                        class: "mx-name-actionButton12 d-inline",
                                                                        renderType: "link",
                                                                        role: "button",
                                                                        buttonClass: "btn-default",
                                                                        caption: ExpressionProperty({
                                                                          "expression": { "expr": { "type": "literal", "value": "documentation" }, "args": {} }
                                                                        }),
                                                                        tooltip: TextProperty({
                                                                          "value": ""
                                                                        }),
                                                                        action: ActionProperty({
                                                                          "action": { "type": "openLink", "argMap": {}, "config": { "schema": "web", "address": "https://docs.mendix.com/appstore/modules/unit-testing/#configuration" }, "disabledDuringExecution": true },
                                                                          "abortOnServerValidation": true
                                                                        })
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
                                                  )
                                                ]
                                              }
                                            )
                                          ],
                                          ariaHidden: false
                                        }
                                      )
                                    ]
                                  }
                                ),
                                /* @__PURE__ */ React.createElement(
                                  $ConditionalVisibilityWrapper,
                                  {
                                    key: "p.UnitTesting.UnitTestOverview.container22$visibility",
                                    $widgetId: "p.UnitTesting.UnitTestOverview.container22$visibility",
                                    visible: ExpressionProperty({
                                      "expression": { "expr": { "type": "conditional", "condition": { "type": "variable", "variable": "currentObject", "path": "IsEnabled" }, "then": { "type": "function", "name": "not", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "IsInitialized" }] }, "else": { "type": "literal", "value": false } }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                    }),
                                    contents: [
                                      /* @__PURE__ */ React.createElement(
                                        $Container,
                                        {
                                          key: "p.UnitTesting.UnitTestOverview.container22",
                                          $widgetId: "p.UnitTesting.UnitTestOverview.container22",
                                          class: "mx-name-container22 alert alert-warning spacing-inner-top-medium spacing-outer-bottom-medium spacing-inner-left-medium spacing-inner-right-medium",
                                          renderMode: "div",
                                          content: [
                                            /* @__PURE__ */ React.createElement(
                                              $Div,
                                              {
                                                key: "p.UnitTesting.UnitTestOverview.layoutGrid4",
                                                $widgetId: "p.UnitTesting.UnitTestOverview.layoutGrid4",
                                                class: "mx-name-layoutGrid4 mx-layoutgrid mx-layoutgrid-fluid",
                                                content: [
                                                  /* @__PURE__ */ React.createElement(
                                                    $Div,
                                                    {
                                                      key: "p.UnitTesting.UnitTestOverviewForm.layoutGrid4$row0",
                                                      $widgetId: "p.UnitTesting.UnitTestOverviewForm.layoutGrid4$row0",
                                                      class: "row",
                                                      content: [
                                                        /* @__PURE__ */ React.createElement(
                                                          $Div,
                                                          {
                                                            key: "p.UnitTesting.UnitTestOverviewForm.layoutGrid4$row0$column0",
                                                            $widgetId: "p.UnitTesting.UnitTestOverviewForm.layoutGrid4$row0$column0",
                                                            class: "col-lg col-md col align-self-center",
                                                            content: [
                                                              /* @__PURE__ */ React.createElement(
                                                                $Text,
                                                                {
                                                                  key: "p.UnitTesting.UnitTestOverview.text28",
                                                                  $widgetId: "p.UnitTesting.UnitTestOverview.text28",
                                                                  class: "mx-name-text28 alert-title text-bold spacing-outer-bottom-none",
                                                                  caption: ExpressionProperty({
                                                                    "expression": { "expr": { "type": "literal", "value": "After start-up microflow not configured" }, "args": {} }
                                                                  }),
                                                                  renderMode: "h5"
                                                                }
                                                              ),
                                                              /* @__PURE__ */ React.createElement(
                                                                $Container,
                                                                {
                                                                  key: "p.UnitTesting.UnitTestOverview.container19",
                                                                  $widgetId: "p.UnitTesting.UnitTestOverview.container19",
                                                                  class: "mx-name-container19",
                                                                  renderMode: "div",
                                                                  content: [
                                                                    /* @__PURE__ */ React.createElement(
                                                                      $Text,
                                                                      {
                                                                        key: "p.UnitTesting.UnitTestOverview.text31",
                                                                        $widgetId: "p.UnitTesting.UnitTestOverview.text31",
                                                                        class: "mx-name-text31 alert-description d-inline spacing-outer-bottom-none",
                                                                        caption: ExpressionProperty({
                                                                          "expression": { "expr": { "type": "literal", "value": "The after start-up microflow of the Unit Testing module is required to discover unit tests. For more information about how to enable it, see the " }, "args": {} }
                                                                        }),
                                                                        renderMode: "p"
                                                                      }
                                                                    ),
                                                                    /* @__PURE__ */ React.createElement(
                                                                      $ActionButton,
                                                                      {
                                                                        key: "p.UnitTesting.UnitTestOverview.actionButton17",
                                                                        $widgetId: "p.UnitTesting.UnitTestOverview.actionButton17",
                                                                        buttonId: "p.UnitTesting.UnitTestOverview.actionButton17",
                                                                        class: "mx-name-actionButton17 d-inline",
                                                                        renderType: "link",
                                                                        role: "button",
                                                                        buttonClass: "btn-default",
                                                                        caption: ExpressionProperty({
                                                                          "expression": { "expr": { "type": "literal", "value": "documentation" }, "args": {} }
                                                                        }),
                                                                        tooltip: TextProperty({
                                                                          "value": ""
                                                                        }),
                                                                        action: ActionProperty({
                                                                          "action": { "type": "openLink", "argMap": {}, "config": { "schema": "web", "address": "https://docs.mendix.com/appstore/modules/unit-testing/#configuration" }, "disabledDuringExecution": true },
                                                                          "abortOnServerValidation": true
                                                                        })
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
                                                  )
                                                ]
                                              }
                                            )
                                          ],
                                          ariaHidden: false
                                        }
                                      )
                                    ]
                                  }
                                ),
                                /* @__PURE__ */ React.createElement(
                                  $ConditionalVisibilityWrapper,
                                  {
                                    key: "p.UnitTesting.UnitTestOverview.layoutGrid1$visibility",
                                    $widgetId: "p.UnitTesting.UnitTestOverview.layoutGrid1$visibility",
                                    visible: ExpressionProperty({
                                      "expression": { "expr": { "type": "conditional", "condition": { "type": "variable", "variable": "currentObject", "path": "IsEnabled" }, "then": { "type": "variable", "variable": "currentObject", "path": "IsInitialized" }, "else": { "type": "literal", "value": false } }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                    }),
                                    contents: [
                                      /* @__PURE__ */ React.createElement(
                                        $Div,
                                        {
                                          key: "p.UnitTesting.UnitTestOverview.layoutGrid1",
                                          $widgetId: "p.UnitTesting.UnitTestOverview.layoutGrid1",
                                          class: "mx-name-layoutGrid1 mx-layoutgrid mx-layoutgrid-fluid mx-unit-test-master-detail mx-unit-test-grid-full-height",
                                          content: [
                                            /* @__PURE__ */ React.createElement(
                                              $Div,
                                              {
                                                key: "p.UnitTesting.UnitTestOverviewForm.layoutGrid1$row0",
                                                $widgetId: "p.UnitTesting.UnitTestOverviewForm.layoutGrid1$row0",
                                                class: "row",
                                                content: [
                                                  /* @__PURE__ */ React.createElement(
                                                    $Div,
                                                    {
                                                      key: "p.UnitTesting.UnitTestOverviewForm.layoutGrid1$row0$column0",
                                                      $widgetId: "p.UnitTesting.UnitTestOverviewForm.layoutGrid1$row0$column0",
                                                      class: "col-lg-4 col-md-5 col-12",
                                                      content: [
                                                        /* @__PURE__ */ React.createElement(
                                                          $Container,
                                                          {
                                                            key: "p.UnitTesting.UnitTestOverview.container13",
                                                            $widgetId: "p.UnitTesting.UnitTestOverview.container13",
                                                            class: "mx-name-container13 mx-unit-test-sticky-header",
                                                            renderMode: "div",
                                                            content: [
                                                              /* @__PURE__ */ React.createElement(
                                                                $Container,
                                                                {
                                                                  key: "p.UnitTesting.UnitTestOverview.container2",
                                                                  $widgetId: "p.UnitTesting.UnitTestOverview.container2",
                                                                  class: "mx-name-container2 border-bottom spacing-outer-bottom-medium",
                                                                  renderMode: "div",
                                                                  content: [
                                                                    /* @__PURE__ */ React.createElement(
                                                                      $Container,
                                                                      {
                                                                        key: "p.UnitTesting.UnitTestOverview.container8",
                                                                        $widgetId: "p.UnitTesting.UnitTestOverview.container8",
                                                                        class: "mx-name-container8 mx-unit-test-button-container-gap spacing-outer-bottom row-left",
                                                                        renderMode: "div",
                                                                        content: [
                                                                          /* @__PURE__ */ React.createElement(
                                                                            $ConditionalVisibilityWrapper,
                                                                            {
                                                                              key: "p.UnitTesting.UnitTestOverview.microflowButton3$visibility",
                                                                              $widgetId: "p.UnitTesting.UnitTestOverview.microflowButton3$visibility",
                                                                              visible: ExpressionProperty({
                                                                                "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [{ "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" }] }, "args": {} }
                                                                              }),
                                                                              contents: [
                                                                                /* @__PURE__ */ React.createElement(
                                                                                  $ActionButton,
                                                                                  {
                                                                                    key: "p.UnitTesting.UnitTestOverview.microflowButton3",
                                                                                    $widgetId: "p.UnitTesting.UnitTestOverview.microflowButton3",
                                                                                    buttonId: "p.UnitTesting.UnitTestOverview.microflowButton3",
                                                                                    class: DynamicClassProperty({
                                                                                      "staticClasses": "mx-name-microflowButton3 spacing-outer-bottom",
                                                                                      "dynamicClasses": { "expr": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "IsEnabled" }, { "type": "literal", "value": false }] }, "then": { "type": "literal", "value": "disabled" }, "else": { "type": "literal", "value": "" } }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                    }),
                                                                                    renderType: "button",
                                                                                    buttonClass: "btn-primary",
                                                                                    caption: ExpressionProperty({
                                                                                      "expression": { "expr": { "type": "literal", "value": "Run all tests" }, "args": {} }
                                                                                    }),
                                                                                    tooltip: TextProperty({
                                                                                      "value": ""
                                                                                    }),
                                                                                    icon: WebIconProperty({
                                                                                      "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-arrows-retweet" }
                                                                                    }),
                                                                                    action: ActionProperty({
                                                                                      "action": { "type": "callMicroflow", "argMap": { "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "yZ6VQNsELFyHib+YsjSwVA", "progress": { "message": selectTranslation(["Executing all tests..."]), "modal": true }, "validate": "view", "allowedRoles": ["Administrator", "User"] }, "disabledDuringExecution": true },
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
                                                                              key: "p.UnitTesting.UnitTestOverview.actionButton5$visibility",
                                                                              $widgetId: "p.UnitTesting.UnitTestOverview.actionButton5$visibility",
                                                                              visible: ExpressionProperty({
                                                                                "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [{ "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" }] }, "args": {} }
                                                                              }),
                                                                              contents: [
                                                                                /* @__PURE__ */ React.createElement(
                                                                                  $ActionButton,
                                                                                  {
                                                                                    key: "p.UnitTesting.UnitTestOverview.actionButton5",
                                                                                    $widgetId: "p.UnitTesting.UnitTestOverview.actionButton5",
                                                                                    buttonId: "p.UnitTesting.UnitTestOverview.actionButton5",
                                                                                    class: "mx-name-actionButton5 btn-bordered btn-primary spacing-outer-bottom",
                                                                                    renderType: "button",
                                                                                    buttonClass: "btn-default",
                                                                                    caption: ExpressionProperty({
                                                                                      "expression": { "expr": { "type": "literal", "value": "Reset all tests" }, "args": {} }
                                                                                    }),
                                                                                    tooltip: TextProperty({
                                                                                      "value": ""
                                                                                    }),
                                                                                    icon: WebIconProperty({
                                                                                      "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-repeat" }
                                                                                    }),
                                                                                    action: ActionProperty({
                                                                                      "action": { "type": "callMicroflow", "argMap": { "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "pPyEL8Gn71a0V4jOHG0QYw", "validate": "view", "allowedRoles": ["Administrator", "User"] }, "disabledDuringExecution": false },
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
                                                                  ariaHidden: false
                                                                }
                                                              ),
                                                              /* @__PURE__ */ React.createElement(
                                                                $Container,
                                                                {
                                                                  key: "p.UnitTesting.UnitTestOverview.container9",
                                                                  $widgetId: "p.UnitTesting.UnitTestOverview.container9",
                                                                  class: "mx-name-container9 mx-unit-test-default-container-gap row-left",
                                                                  renderMode: "div",
                                                                  content: [
                                                                    /* @__PURE__ */ React.createElement(
                                                                      $Image,
                                                                      {
                                                                        key: "p.UnitTesting.UnitTestOverview.image1",
                                                                        $widgetId: "p.UnitTesting.UnitTestOverview.image1",
                                                                        datasource: "image",
                                                                        imageObject: WebStaticImageProperty({
                                                                          "image": { "uri": "img/UnitTesting$Images$Filter.png" }
                                                                        }),
                                                                        imageUrl: ExpressionProperty({
                                                                          "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                        }),
                                                                        isBackgroundImage: false,
                                                                        onClickType: "action",
                                                                        alternativeText: ExpressionProperty({
                                                                          "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                        }),
                                                                        widthUnit: "auto",
                                                                        width: 100,
                                                                        heightUnit: "auto",
                                                                        height: 100,
                                                                        iconSize: 14,
                                                                        displayAs: "fullImage",
                                                                        responsive: true,
                                                                        minHeightUnit: "none",
                                                                        minHeight: 0,
                                                                        maxHeightUnit: "none",
                                                                        maxHeight: 0,
                                                                        class: "mx-name-image1 mx-unit-test-icon"
                                                                      }
                                                                    ),
                                                                    /* @__PURE__ */ React.createElement(
                                                                      $Text,
                                                                      {
                                                                        key: "p.UnitTesting.UnitTestOverview.text18",
                                                                        $widgetId: "p.UnitTesting.UnitTestOverview.text18",
                                                                        class: "mx-name-text18 mx-unit-test-filter-text",
                                                                        caption: ExpressionProperty({
                                                                          "expression": { "expr": { "type": "function", "name": "+", "parameters": [{ "type": "function", "name": "_format", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "TestCount" }, { "type": "literal", "value": "{}" }] }, { "type": "literal", "value": " tests: " }] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                        }),
                                                                        renderMode: "span"
                                                                      }
                                                                    ),
                                                                    /* @__PURE__ */ React.createElement(
                                                                      $Container,
                                                                      {
                                                                        key: "p.UnitTesting.UnitTestOverview.container12",
                                                                        $widgetId: "p.UnitTesting.UnitTestOverview.container12",
                                                                        class: "mx-name-container12 mx-unit-test-filter-container mx-unit-test-filter-container-full",
                                                                        renderMode: "div",
                                                                        content: [
                                                                          /* @__PURE__ */ React.createElement(
                                                                            $Container,
                                                                            {
                                                                              key: "p.UnitTesting.UnitTestOverview.container29",
                                                                              $widgetId: "p.UnitTesting.UnitTestOverview.container29",
                                                                              class: "mx-name-container29 mx-unit-test-button-container-gap spacing-outer-left row-left",
                                                                              renderMode: "div",
                                                                              content: [
                                                                                /* @__PURE__ */ React.createElement(
                                                                                  $ConditionalVisibilityWrapper,
                                                                                  {
                                                                                    key: "p.UnitTesting.UnitTestOverview.actionButton2$visibility",
                                                                                    $widgetId: "p.UnitTesting.UnitTestOverview.actionButton2$visibility",
                                                                                    visible: ExpressionProperty({
                                                                                      "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [{ "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" }] }, "args": {} }
                                                                                    }),
                                                                                    contents: [
                                                                                      /* @__PURE__ */ React.createElement(
                                                                                        $ActionButton,
                                                                                        {
                                                                                          key: "p.UnitTesting.UnitTestOverview.actionButton2",
                                                                                          $widgetId: "p.UnitTesting.UnitTestOverview.actionButton2",
                                                                                          buttonId: "p.UnitTesting.UnitTestOverview.actionButton2",
                                                                                          class: DynamicClassProperty({
                                                                                            "staticClasses": "mx-name-actionButton2 mx-unit-test-filter-button btn-sm",
                                                                                            "dynamicClasses": { "expr": { "type": "conditional", "condition": { "type": "variable", "variable": "currentObject", "path": "ShowPassed" }, "then": { "type": "literal", "value": "mx-unit-test-filter-button-active" }, "else": { "type": "literal", "value": "mx-unit-test-filter-button-default" } }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                          }),
                                                                                          renderType: "button",
                                                                                          buttonClass: "btn-success",
                                                                                          caption: ExpressionProperty({
                                                                                            "expression": { "expr": { "type": "function", "name": "+", "parameters": [{ "type": "function", "name": "_format", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "TestPassedCount" }, { "type": "literal", "value": "{}" }] }, { "type": "literal", "value": " passed" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                          }),
                                                                                          tooltip: TextProperty({
                                                                                            "value": ""
                                                                                          }),
                                                                                          icon: WebIconProperty({
                                                                                            "icon": { "type": "image", "iconUrl": "img/UnitTesting$Images$Success.png" }
                                                                                          }),
                                                                                          action: ActionProperty({
                                                                                            "action": { "type": "callMicroflow", "argMap": { "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "0Nnmx2uDMVOzWe7qev9ZQA", "validate": "view", "allowedRoles": ["Administrator", "User"] }, "disabledDuringExecution": true },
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
                                                                                    key: "p.UnitTesting.UnitTestOverview.actionButton9$visibility",
                                                                                    $widgetId: "p.UnitTesting.UnitTestOverview.actionButton9$visibility",
                                                                                    visible: ExpressionProperty({
                                                                                      "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [{ "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" }] }, "args": {} }
                                                                                    }),
                                                                                    contents: [
                                                                                      /* @__PURE__ */ React.createElement(
                                                                                        $ActionButton,
                                                                                        {
                                                                                          key: "p.UnitTesting.UnitTestOverview.actionButton9",
                                                                                          $widgetId: "p.UnitTesting.UnitTestOverview.actionButton9",
                                                                                          buttonId: "p.UnitTesting.UnitTestOverview.actionButton9",
                                                                                          class: DynamicClassProperty({
                                                                                            "staticClasses": "mx-name-actionButton9 mx-unit-test-filter-button btn-sm",
                                                                                            "dynamicClasses": { "expr": { "type": "conditional", "condition": { "type": "variable", "variable": "currentObject", "path": "ShowFailed" }, "then": { "type": "literal", "value": "mx-unit-test-filter-button-active" }, "else": { "type": "literal", "value": "mx-unit-test-filter-button-default" } }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                          }),
                                                                                          renderType: "button",
                                                                                          buttonClass: "btn-danger",
                                                                                          caption: ExpressionProperty({
                                                                                            "expression": { "expr": { "type": "function", "name": "+", "parameters": [{ "type": "function", "name": "_format", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "TestFailedCount" }, { "type": "literal", "value": "{}" }] }, { "type": "literal", "value": " failed" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                          }),
                                                                                          tooltip: TextProperty({
                                                                                            "value": ""
                                                                                          }),
                                                                                          icon: WebIconProperty({
                                                                                            "icon": { "type": "image", "iconUrl": "img/UnitTesting$Images$Failed.png" }
                                                                                          }),
                                                                                          action: ActionProperty({
                                                                                            "action": { "type": "callMicroflow", "argMap": { "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "n58TSM0pCFqkC4dfP2G8bQ", "validate": "view", "allowedRoles": ["Administrator", "User"] }, "disabledDuringExecution": true },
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
                                                                                    key: "p.UnitTesting.UnitTestOverview.actionButton11$visibility",
                                                                                    $widgetId: "p.UnitTesting.UnitTestOverview.actionButton11$visibility",
                                                                                    visible: ExpressionProperty({
                                                                                      "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [{ "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" }] }, "args": {} }
                                                                                    }),
                                                                                    contents: [
                                                                                      /* @__PURE__ */ React.createElement(
                                                                                        $ActionButton,
                                                                                        {
                                                                                          key: "p.UnitTesting.UnitTestOverview.actionButton11",
                                                                                          $widgetId: "p.UnitTesting.UnitTestOverview.actionButton11",
                                                                                          buttonId: "p.UnitTesting.UnitTestOverview.actionButton11",
                                                                                          class: DynamicClassProperty({
                                                                                            "staticClasses": "mx-name-actionButton11 mx-unit-test-filter-button btn-sm",
                                                                                            "dynamicClasses": { "expr": { "type": "conditional", "condition": { "type": "variable", "variable": "currentObject", "path": "ShowNotRun" }, "then": { "type": "literal", "value": "mx-unit-test-filter-button-active" }, "else": { "type": "literal", "value": "mx-unit-test-filter-button-default" } }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                          }),
                                                                                          renderType: "button",
                                                                                          buttonClass: "btn-default",
                                                                                          caption: ExpressionProperty({
                                                                                            "expression": { "expr": { "type": "function", "name": "+", "parameters": [{ "type": "function", "name": "toString", "parameters": [{ "type": "function", "name": "-", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "TestCount" }, { "type": "function", "name": "+", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "TestFailedCount" }, { "type": "variable", "variable": "currentObject", "path": "TestPassedCount" }] }] }] }, { "type": "literal", "value": " did not run " }] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                          }),
                                                                                          tooltip: TextProperty({
                                                                                            "value": ""
                                                                                          }),
                                                                                          icon: WebIconProperty({
                                                                                            "icon": { "type": "image", "iconUrl": "img/UnitTesting$Images$Empty.png" }
                                                                                          }),
                                                                                          action: ActionProperty({
                                                                                            "action": { "type": "callMicroflow", "argMap": { "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "nKvjSbRANViXl29kz4iLAw", "validate": "view", "allowedRoles": ["Administrator", "User"] }, "disabledDuringExecution": true },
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
                                                                        ariaHidden: false
                                                                      }
                                                                    ),
                                                                    /* @__PURE__ */ React.createElement(
                                                                      $Container,
                                                                      {
                                                                        key: "p.UnitTesting.UnitTestOverview.container28",
                                                                        $widgetId: "p.UnitTesting.UnitTestOverview.container28",
                                                                        class: "mx-name-container28 mx-unit-test-filter-container mx-unit-test-filter-container-minimal",
                                                                        renderMode: "div",
                                                                        content: [
                                                                          /* @__PURE__ */ React.createElement(
                                                                            $Container,
                                                                            {
                                                                              key: "p.UnitTesting.UnitTestOverview.container25",
                                                                              $widgetId: "p.UnitTesting.UnitTestOverview.container25",
                                                                              class: "mx-name-container25 mx-unit-test-button-container-gap spacing-outer-left row-left",
                                                                              renderMode: "div",
                                                                              content: [
                                                                                /* @__PURE__ */ React.createElement(
                                                                                  $ConditionalVisibilityWrapper,
                                                                                  {
                                                                                    key: "p.UnitTesting.UnitTestOverview.actionButton13$visibility",
                                                                                    $widgetId: "p.UnitTesting.UnitTestOverview.actionButton13$visibility",
                                                                                    visible: ExpressionProperty({
                                                                                      "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [{ "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" }] }, "args": {} }
                                                                                    }),
                                                                                    contents: [
                                                                                      /* @__PURE__ */ React.createElement(
                                                                                        $ActionButton,
                                                                                        {
                                                                                          key: "p.UnitTesting.UnitTestOverview.actionButton13",
                                                                                          $widgetId: "p.UnitTesting.UnitTestOverview.actionButton13",
                                                                                          buttonId: "p.UnitTesting.UnitTestOverview.actionButton13",
                                                                                          class: DynamicClassProperty({
                                                                                            "staticClasses": "mx-name-actionButton13 mx-unit-test-filter-button btn-sm",
                                                                                            "dynamicClasses": { "expr": { "type": "conditional", "condition": { "type": "variable", "variable": "currentObject", "path": "ShowPassed" }, "then": { "type": "literal", "value": "mx-unit-test-filter-button-active" }, "else": { "type": "literal", "value": "mx-unit-test-filter-button-default" } }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                          }),
                                                                                          renderType: "button",
                                                                                          buttonClass: "btn-success",
                                                                                          caption: ExpressionProperty({
                                                                                            "expression": { "expr": { "type": "function", "name": "_format", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "TestPassedCount" }, { "type": "literal", "value": "{}" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                          }),
                                                                                          tooltip: TextProperty({
                                                                                            "value": ""
                                                                                          }),
                                                                                          icon: WebIconProperty({
                                                                                            "icon": { "type": "image", "iconUrl": "img/UnitTesting$Images$Success.png" }
                                                                                          }),
                                                                                          action: ActionProperty({
                                                                                            "action": { "type": "callMicroflow", "argMap": { "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "0Nnmx2uDMVOzWe7qev9ZQA", "validate": "view", "allowedRoles": ["Administrator", "User"] }, "disabledDuringExecution": true },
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
                                                                                    key: "p.UnitTesting.UnitTestOverview.actionButton15$visibility",
                                                                                    $widgetId: "p.UnitTesting.UnitTestOverview.actionButton15$visibility",
                                                                                    visible: ExpressionProperty({
                                                                                      "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [{ "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" }] }, "args": {} }
                                                                                    }),
                                                                                    contents: [
                                                                                      /* @__PURE__ */ React.createElement(
                                                                                        $ActionButton,
                                                                                        {
                                                                                          key: "p.UnitTesting.UnitTestOverview.actionButton15",
                                                                                          $widgetId: "p.UnitTesting.UnitTestOverview.actionButton15",
                                                                                          buttonId: "p.UnitTesting.UnitTestOverview.actionButton15",
                                                                                          class: DynamicClassProperty({
                                                                                            "staticClasses": "mx-name-actionButton15 mx-unit-test-filter-button btn-sm",
                                                                                            "dynamicClasses": { "expr": { "type": "conditional", "condition": { "type": "variable", "variable": "currentObject", "path": "ShowFailed" }, "then": { "type": "literal", "value": "mx-unit-test-filter-button-active" }, "else": { "type": "literal", "value": "mx-unit-test-filter-button-default" } }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                          }),
                                                                                          renderType: "button",
                                                                                          buttonClass: "btn-danger",
                                                                                          caption: ExpressionProperty({
                                                                                            "expression": { "expr": { "type": "function", "name": "_format", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "TestFailedCount" }, { "type": "literal", "value": "{}" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                          }),
                                                                                          tooltip: TextProperty({
                                                                                            "value": ""
                                                                                          }),
                                                                                          icon: WebIconProperty({
                                                                                            "icon": { "type": "image", "iconUrl": "img/UnitTesting$Images$Failed.png" }
                                                                                          }),
                                                                                          action: ActionProperty({
                                                                                            "action": { "type": "callMicroflow", "argMap": { "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "n58TSM0pCFqkC4dfP2G8bQ", "validate": "view", "allowedRoles": ["Administrator", "User"] }, "disabledDuringExecution": true },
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
                                                                                    key: "p.UnitTesting.UnitTestOverview.actionButton16$visibility",
                                                                                    $widgetId: "p.UnitTesting.UnitTestOverview.actionButton16$visibility",
                                                                                    visible: ExpressionProperty({
                                                                                      "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [{ "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" }] }, "args": {} }
                                                                                    }),
                                                                                    contents: [
                                                                                      /* @__PURE__ */ React.createElement(
                                                                                        $ActionButton,
                                                                                        {
                                                                                          key: "p.UnitTesting.UnitTestOverview.actionButton16",
                                                                                          $widgetId: "p.UnitTesting.UnitTestOverview.actionButton16",
                                                                                          buttonId: "p.UnitTesting.UnitTestOverview.actionButton16",
                                                                                          class: DynamicClassProperty({
                                                                                            "staticClasses": "mx-name-actionButton16 mx-unit-test-filter-button btn-sm",
                                                                                            "dynamicClasses": { "expr": { "type": "conditional", "condition": { "type": "variable", "variable": "currentObject", "path": "ShowNotRun" }, "then": { "type": "literal", "value": "mx-unit-test-filter-button-active" }, "else": { "type": "literal", "value": "mx-unit-test-filter-button-default" } }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                          }),
                                                                                          renderType: "button",
                                                                                          buttonClass: "btn-default",
                                                                                          caption: ExpressionProperty({
                                                                                            "expression": { "expr": { "type": "function", "name": "toString", "parameters": [{ "type": "function", "name": "-", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "TestCount" }, { "type": "function", "name": "+", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "TestFailedCount" }, { "type": "variable", "variable": "currentObject", "path": "TestPassedCount" }] }] }] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                          }),
                                                                                          tooltip: TextProperty({
                                                                                            "value": ""
                                                                                          }),
                                                                                          icon: WebIconProperty({
                                                                                            "icon": { "type": "image", "iconUrl": "img/UnitTesting$Images$Empty.png" }
                                                                                          }),
                                                                                          action: ActionProperty({
                                                                                            "action": { "type": "callMicroflow", "argMap": { "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "nKvjSbRANViXl29kz4iLAw", "validate": "view", "allowedRoles": ["Administrator", "User"] }, "disabledDuringExecution": true },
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
                                                                        ariaHidden: false
                                                                      }
                                                                    )
                                                                  ],
                                                                  ariaHidden: false
                                                                }
                                                              )
                                                            ],
                                                            ariaHidden: false
                                                          }
                                                        ),
                                                        /* @__PURE__ */ React.createElement(
                                                          $TreeNode,
                                                          {
                                                            key: "p.UnitTesting.UnitTestOverview.treeNode1",
                                                            $widgetId: "p.UnitTesting.UnitTestOverview.treeNode1",
                                                            advancedMode: false,
                                                            datasource: DatabaseObjectListProperty({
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
                                                              "constraints": { "type": "relatedEntity", "left": { "type": "attribute", "attribute": "id", "context": "UnitTesting.TestSuite", "attributeType": "ObjectReference" }, "rightEntity": "UnitTesting.UnitTest", "rightEntityAlias": "UnitTesting.UnitTest", "right": { "type": "attribute", "attribute": "UnitTesting.UnitTest_TestSuite", "context": "UnitTesting.UnitTest", "attributeType": "ObjectReference" }, "next": { "type": "function", "name": "or", "parameters": [{ "type": "function", "name": "or", "parameters": [{ "type": "function", "name": "and", "parameters": [{ "type": "variable", "name": "currentObject", "attribute": "ShowFailed" }, { "type": "function", "name": "=", "parameters": [{ "type": "attribute", "attribute": "Result", "context": "UnitTesting.UnitTest", "attributeType": "#UnitTesting.ENUM_UnitTestResult" }, { "type": "literal", "value": "_2_Failed" }] }] }, { "type": "function", "name": "and", "parameters": [{ "type": "variable", "name": "currentObject", "attribute": "ShowPassed" }, { "type": "function", "name": "=", "parameters": [{ "type": "attribute", "attribute": "Result", "context": "UnitTesting.UnitTest", "attributeType": "#UnitTesting.ENUM_UnitTestResult" }, { "type": "literal", "value": "_3_Success" }] }] }] }, { "type": "function", "name": "and", "parameters": [{ "type": "variable", "name": "currentObject", "attribute": "ShowNotRun" }, { "type": "function", "name": "=", "parameters": [{ "type": "attribute", "attribute": "Result", "context": "UnitTesting.UnitTest", "attributeType": "#UnitTesting.ENUM_UnitTestResult" }, { "type": "literal", "value": null }] }] }] } }
                                                            }),
                                                            headerType: "custom",
                                                            openNodeOn: "iconClick",
                                                            headerContent: TemplatedWidgetProperty({
                                                              "dataSourceId": "p.20",
                                                              "editable": false,
                                                              "children": () => [
                                                                /* @__PURE__ */ React.createElement(
                                                                  $Container,
                                                                  {
                                                                    key: "p.UnitTesting.UnitTestOverview.container32",
                                                                    $widgetId: "p.UnitTesting.UnitTestOverview.container32",
                                                                    class: DynamicClassProperty({
                                                                      "staticClasses": "mx-name-container32 mx-unit-test-tree-node-item mx-unit-test-tree-node-item-module mx-unit-test-default-container-gap row-left",
                                                                      "dynamicClasses": { "expr": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "unitTestView", "path": "UnitTesting.UnitTestView_TestSuite" }, { "type": "variable", "variable": "currentObject" }] }, "then": { "type": "literal", "value": "mx-unit-test-tree-node-item-selected" }, "else": { "type": "literal", "value": "mx-unit-test-tree-node-item-default" } }, "args": { "unitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" }, "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.treeNode1", "source": "object" } } }
                                                                    }),
                                                                    renderMode: "div",
                                                                    onClick: ActionProperty({
                                                                      "action": { "type": "callMicroflow", "argMap": { "TestSuite": { "widget": "p.UnitTesting.UnitTestOverview.treeNode1", "source": "object" }, "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "qQ06pUxyv1q5nYU8/SEehw", "validate": "view", "allowedRoles": ["Administrator", "User"] }, "disabledDuringExecution": true }
                                                                    }),
                                                                    content: [
                                                                      /* @__PURE__ */ React.createElement(
                                                                        $Fragment,
                                                                        {
                                                                          key: "p.UnitTesting.UnitTestOverview.snippetCall3",
                                                                          $widgetId: "p.UnitTesting.UnitTestOverview.snippetCall3",
                                                                          content: [
                                                                            /* @__PURE__ */ React.createElement(
                                                                              $Fragment,
                                                                              {
                                                                                key: "p.UnitTesting.SNIP_TestSuite_Title.snippetCall1",
                                                                                $widgetId: "p.UnitTesting.SNIP_TestSuite_Title.snippetCall1",
                                                                                content: [
                                                                                  /* @__PURE__ */ React.createElement(
                                                                                    $Container,
                                                                                    {
                                                                                      key: "p.UnitTesting.SNIP_TestSuite_Status.container33",
                                                                                      $widgetId: "p.UnitTesting.SNIP_TestSuite_Status.container33",
                                                                                      class: "mx-name-container33",
                                                                                      renderMode: "div",
                                                                                      content: [
                                                                                        /* @__PURE__ */ React.createElement(
                                                                                          $ConditionalVisibilityWrapper,
                                                                                          {
                                                                                            key: "p.UnitTesting.SNIP_TestSuite_Status.image1$visibility",
                                                                                            $widgetId: "p.UnitTesting.SNIP_TestSuite_Status.image1$visibility",
                                                                                            visible: ExpressionProperty({
                                                                                              "expression": { "expr": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "TestSuite", "path": "Result" }, { "type": "literal", "value": "_1_Running" }] }, "then": { "type": "literal", "value": true }, "else": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "TestSuite", "path": "Result" }, { "type": "literal", "value": null }] } }, "args": { "TestSuite": { "widget": "p.UnitTesting.UnitTestOverview.treeNode1", "source": "object" } } }
                                                                                            }),
                                                                                            contents: [
                                                                                              /* @__PURE__ */ React.createElement(
                                                                                                $Image,
                                                                                                {
                                                                                                  key: "p.UnitTesting.SNIP_TestSuite_Status.image1",
                                                                                                  $widgetId: "p.UnitTesting.SNIP_TestSuite_Status.image1",
                                                                                                  datasource: "image",
                                                                                                  imageObject: WebStaticImageProperty({
                                                                                                    "image": { "uri": "img/UnitTesting$Images$Empty.png" }
                                                                                                  }),
                                                                                                  imageUrl: ExpressionProperty({
                                                                                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                  }),
                                                                                                  isBackgroundImage: false,
                                                                                                  onClickType: "action",
                                                                                                  alternativeText: ExpressionProperty({
                                                                                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                  }),
                                                                                                  widthUnit: "auto",
                                                                                                  width: 100,
                                                                                                  heightUnit: "auto",
                                                                                                  height: 100,
                                                                                                  iconSize: 14,
                                                                                                  displayAs: "fullImage",
                                                                                                  responsive: true,
                                                                                                  minHeightUnit: "none",
                                                                                                  minHeight: 0,
                                                                                                  maxHeightUnit: "none",
                                                                                                  maxHeight: 0,
                                                                                                  class: "mx-name-image1 mx-unit-test-icon"
                                                                                                }
                                                                                              )
                                                                                            ]
                                                                                          }
                                                                                        ),
                                                                                        /* @__PURE__ */ React.createElement(
                                                                                          $ConditionalVisibilityWrapper,
                                                                                          {
                                                                                            key: "p.UnitTesting.SNIP_TestSuite_Status.image3$visibility",
                                                                                            $widgetId: "p.UnitTesting.SNIP_TestSuite_Status.image3$visibility",
                                                                                            visible: ExpressionProperty({
                                                                                              "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "TestSuite", "path": "Result" }, { "type": "literal", "value": "_2_Failed" }] }, "args": { "TestSuite": { "widget": "p.UnitTesting.UnitTestOverview.treeNode1", "source": "object" } } }
                                                                                            }),
                                                                                            contents: [
                                                                                              /* @__PURE__ */ React.createElement(
                                                                                                $Image,
                                                                                                {
                                                                                                  key: "p.UnitTesting.SNIP_TestSuite_Status.image3",
                                                                                                  $widgetId: "p.UnitTesting.SNIP_TestSuite_Status.image3",
                                                                                                  datasource: "image",
                                                                                                  imageObject: WebStaticImageProperty({
                                                                                                    "image": { "uri": "img/UnitTesting$Images$Failed.png" }
                                                                                                  }),
                                                                                                  imageUrl: ExpressionProperty({
                                                                                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                  }),
                                                                                                  isBackgroundImage: false,
                                                                                                  onClickType: "action",
                                                                                                  alternativeText: ExpressionProperty({
                                                                                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                  }),
                                                                                                  widthUnit: "auto",
                                                                                                  width: 100,
                                                                                                  heightUnit: "auto",
                                                                                                  height: 100,
                                                                                                  iconSize: 14,
                                                                                                  displayAs: "fullImage",
                                                                                                  responsive: true,
                                                                                                  minHeightUnit: "none",
                                                                                                  minHeight: 0,
                                                                                                  maxHeightUnit: "none",
                                                                                                  maxHeight: 0,
                                                                                                  class: "mx-name-image3 mx-unit-test-icon"
                                                                                                }
                                                                                              )
                                                                                            ]
                                                                                          }
                                                                                        ),
                                                                                        /* @__PURE__ */ React.createElement(
                                                                                          $ConditionalVisibilityWrapper,
                                                                                          {
                                                                                            key: "p.UnitTesting.SNIP_TestSuite_Status.image2$visibility",
                                                                                            $widgetId: "p.UnitTesting.SNIP_TestSuite_Status.image2$visibility",
                                                                                            visible: ExpressionProperty({
                                                                                              "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "TestSuite", "path": "Result" }, { "type": "literal", "value": "_3_Success" }] }, "args": { "TestSuite": { "widget": "p.UnitTesting.UnitTestOverview.treeNode1", "source": "object" } } }
                                                                                            }),
                                                                                            contents: [
                                                                                              /* @__PURE__ */ React.createElement(
                                                                                                $Image,
                                                                                                {
                                                                                                  key: "p.UnitTesting.SNIP_TestSuite_Status.image2",
                                                                                                  $widgetId: "p.UnitTesting.SNIP_TestSuite_Status.image2",
                                                                                                  datasource: "image",
                                                                                                  imageObject: WebStaticImageProperty({
                                                                                                    "image": { "uri": "img/UnitTesting$Images$Success.png" }
                                                                                                  }),
                                                                                                  imageUrl: ExpressionProperty({
                                                                                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                  }),
                                                                                                  isBackgroundImage: false,
                                                                                                  onClickType: "action",
                                                                                                  alternativeText: ExpressionProperty({
                                                                                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                  }),
                                                                                                  widthUnit: "auto",
                                                                                                  width: 100,
                                                                                                  heightUnit: "auto",
                                                                                                  height: 100,
                                                                                                  iconSize: 14,
                                                                                                  displayAs: "fullImage",
                                                                                                  responsive: true,
                                                                                                  minHeightUnit: "none",
                                                                                                  minHeight: 0,
                                                                                                  maxHeightUnit: "none",
                                                                                                  maxHeight: 0,
                                                                                                  class: "mx-name-image2 mx-unit-test-icon"
                                                                                                }
                                                                                              )
                                                                                            ]
                                                                                          }
                                                                                        )
                                                                                      ],
                                                                                      ariaHidden: false
                                                                                    }
                                                                                  )
                                                                                ]
                                                                              }
                                                                            ),
                                                                            /* @__PURE__ */ React.createElement(
                                                                              $Container,
                                                                              {
                                                                                key: "p.UnitTesting.SNIP_TestSuite_Title.container15",
                                                                                $widgetId: "p.UnitTesting.SNIP_TestSuite_Title.container15",
                                                                                class: "mx-name-container15",
                                                                                renderMode: "div",
                                                                                content: [
                                                                                  /* @__PURE__ */ React.createElement(
                                                                                    $Image,
                                                                                    {
                                                                                      key: "p.UnitTesting.SNIP_TestSuite_Title.image1",
                                                                                      $widgetId: "p.UnitTesting.SNIP_TestSuite_Title.image1",
                                                                                      datasource: "image",
                                                                                      imageObject: WebStaticImageProperty({
                                                                                        "image": { "uri": "img/UnitTesting$Images$Module.png" }
                                                                                      }),
                                                                                      imageUrl: ExpressionProperty({
                                                                                        "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                      }),
                                                                                      isBackgroundImage: false,
                                                                                      onClickType: "action",
                                                                                      alternativeText: ExpressionProperty({
                                                                                        "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                      }),
                                                                                      widthUnit: "auto",
                                                                                      width: 100,
                                                                                      heightUnit: "auto",
                                                                                      height: 100,
                                                                                      iconSize: 14,
                                                                                      displayAs: "fullImage",
                                                                                      responsive: true,
                                                                                      minHeightUnit: "none",
                                                                                      minHeight: 0,
                                                                                      maxHeightUnit: "none",
                                                                                      maxHeight: 0,
                                                                                      class: "mx-name-image1 mx-unit-test-icon"
                                                                                    }
                                                                                  )
                                                                                ],
                                                                                ariaHidden: false
                                                                              }
                                                                            ),
                                                                            /* @__PURE__ */ React.createElement(
                                                                              $Container,
                                                                              {
                                                                                key: "p.UnitTesting.SNIP_TestSuite_Title.container34",
                                                                                $widgetId: "p.UnitTesting.SNIP_TestSuite_Title.container34",
                                                                                class: "mx-name-container34",
                                                                                renderMode: "div",
                                                                                content: [
                                                                                  /* @__PURE__ */ React.createElement(
                                                                                    $Text,
                                                                                    {
                                                                                      key: "p.UnitTesting.SNIP_TestSuite_Title.text16",
                                                                                      $widgetId: "p.UnitTesting.SNIP_TestSuite_Title.text16",
                                                                                      class: "mx-name-text16",
                                                                                      caption: ExpressionProperty({
                                                                                        "expression": { "expr": { "type": "variable", "variable": "TestSuite", "path": "Module" }, "args": { "TestSuite": { "widget": "p.UnitTesting.UnitTestOverview.treeNode1", "source": "object" } } }
                                                                                      }),
                                                                                      renderMode: "span"
                                                                                    }
                                                                                  )
                                                                                ],
                                                                                ariaHidden: false
                                                                              }
                                                                            )
                                                                          ]
                                                                        }
                                                                      )
                                                                    ],
                                                                    ariaHidden: false
                                                                  }
                                                                )
                                                              ]
                                                            }),
                                                            headerCaption: void 0,
                                                            hasChildren: true,
                                                            startExpanded: false,
                                                            children: TemplatedWidgetProperty({
                                                              "dataSourceId": "p.20",
                                                              "editable": false,
                                                              "children": () => [
                                                                /* @__PURE__ */ React.createElement(
                                                                  $ListView,
                                                                  {
                                                                    key: "p.UnitTesting.UnitTestOverview.listView1",
                                                                    $widgetId: "p.UnitTesting.UnitTestOverview.listView1",
                                                                    class: "mx-name-listView1 mx-unit-test-tree-node-listview listview-stylingless",
                                                                    listValue: DatabaseObjectListProperty({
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
                                                                      "constraints": { "type": "function", "name": "and", "parameters": [{ "type": "function", "name": "or", "parameters": [{ "type": "function", "name": "or", "parameters": [{ "type": "function", "name": "and", "parameters": [{ "type": "variable", "name": "unitTestView", "attribute": "ShowFailed" }, { "type": "function", "name": "=", "parameters": [{ "type": "attribute", "attribute": "Result", "context": "UnitTesting.UnitTest", "attributeType": "#UnitTesting.ENUM_UnitTestResult" }, { "type": "literal", "value": "_2_Failed" }] }] }, { "type": "function", "name": "and", "parameters": [{ "type": "variable", "name": "unitTestView", "attribute": "ShowPassed" }, { "type": "function", "name": "=", "parameters": [{ "type": "attribute", "attribute": "Result", "context": "UnitTesting.UnitTest", "attributeType": "#UnitTesting.ENUM_UnitTestResult" }, { "type": "literal", "value": "_3_Success" }] }] }] }, { "type": "function", "name": "and", "parameters": [{ "type": "variable", "name": "unitTestView", "attribute": "ShowNotRun" }, { "type": "function", "name": "=", "parameters": [{ "type": "attribute", "attribute": "Result", "context": "UnitTesting.UnitTest", "attributeType": "#UnitTesting.ENUM_UnitTestResult" }, { "type": "literal", "value": null }] }] }] }, { "type": "function", "name": "=", "parameters": [{ "type": "attribute", "attribute": "UnitTesting.UnitTest_TestSuite", "context": "UnitTesting.UnitTest", "attributeType": "ObjectReference" }, { "type": "variable", "name": "currentObject" }] }] }
                                                                    }),
                                                                    itemTemplate: TemplatedWidgetProperty({
                                                                      "dataSourceId": "p.21",
                                                                      "editable": false,
                                                                      "children": () => [
                                                                        /* @__PURE__ */ React.createElement(
                                                                          $Container,
                                                                          {
                                                                            key: "p.UnitTesting.UnitTestOverview.container7",
                                                                            $widgetId: "p.UnitTesting.UnitTestOverview.container7",
                                                                            class: DynamicClassProperty({
                                                                              "staticClasses": "mx-name-container7 mx-unit-test-tree-node-item mx-unit-test-tree-node-item-test mx-unit-test-default-container-gap row-left",
                                                                              "dynamicClasses": { "expr": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "unitTestView", "path": "UnitTesting.UnitTestView_UnitTest" }, { "type": "variable", "variable": "currentObject" }] }, "then": { "type": "literal", "value": "mx-unit-test-tree-node-item-selected" }, "else": { "type": "literal", "value": "mx-unit-test-tree-node-item-default" } }, "args": { "unitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" }, "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.listView1", "source": "object" } } }
                                                                            }),
                                                                            renderMode: "div",
                                                                            content: [
                                                                              /* @__PURE__ */ React.createElement(
                                                                                $Container,
                                                                                {
                                                                                  key: "p.UnitTesting.UnitTestOverview.container15",
                                                                                  $widgetId: "p.UnitTesting.UnitTestOverview.container15",
                                                                                  class: "mx-name-container15 mx-unit-test-tree-node-spacer",
                                                                                  renderMode: "div",
                                                                                  ariaHidden: false
                                                                                }
                                                                              ),
                                                                              /* @__PURE__ */ React.createElement(
                                                                                $Fragment,
                                                                                {
                                                                                  key: "p.UnitTesting.UnitTestOverview.snippetCall2",
                                                                                  $widgetId: "p.UnitTesting.UnitTestOverview.snippetCall2",
                                                                                  content: [
                                                                                    /* @__PURE__ */ React.createElement(
                                                                                      $Container,
                                                                                      {
                                                                                        key: "p.UnitTesting.SNIP_UnitTest_Title.container35",
                                                                                        $widgetId: "p.UnitTesting.SNIP_UnitTest_Title.container35",
                                                                                        class: "mx-name-container35 mx-unit-test-default-container-gap row-left",
                                                                                        renderMode: "div",
                                                                                        content: [
                                                                                          /* @__PURE__ */ React.createElement(
                                                                                            $Fragment,
                                                                                            {
                                                                                              key: "p.UnitTesting.SNIP_UnitTest_Title.snippetCall1",
                                                                                              $widgetId: "p.UnitTesting.SNIP_UnitTest_Title.snippetCall1",
                                                                                              content: [
                                                                                                /* @__PURE__ */ React.createElement(
                                                                                                  $Container,
                                                                                                  {
                                                                                                    key: "p.UnitTesting.SNIP_UnitTest_Status.container33",
                                                                                                    $widgetId: "p.UnitTesting.SNIP_UnitTest_Status.container33",
                                                                                                    class: "mx-name-container33",
                                                                                                    renderMode: "div",
                                                                                                    content: [
                                                                                                      /* @__PURE__ */ React.createElement(
                                                                                                        $ConditionalVisibilityWrapper,
                                                                                                        {
                                                                                                          key: "p.UnitTesting.SNIP_UnitTest_Status.image1$visibility",
                                                                                                          $widgetId: "p.UnitTesting.SNIP_UnitTest_Status.image1$visibility",
                                                                                                          visible: ExpressionProperty({
                                                                                                            "expression": { "expr": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "UnitTest", "path": "Result" }, { "type": "literal", "value": "_1_Running" }] }, "then": { "type": "literal", "value": true }, "else": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "UnitTest", "path": "Result" }, { "type": "literal", "value": null }] } }, "args": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView1", "source": "object" } } }
                                                                                                          }),
                                                                                                          contents: [
                                                                                                            /* @__PURE__ */ React.createElement(
                                                                                                              $Image,
                                                                                                              {
                                                                                                                key: "p.UnitTesting.SNIP_UnitTest_Status.image1",
                                                                                                                $widgetId: "p.UnitTesting.SNIP_UnitTest_Status.image1",
                                                                                                                datasource: "image",
                                                                                                                imageObject: WebStaticImageProperty({
                                                                                                                  "image": { "uri": "img/UnitTesting$Images$Empty.png" }
                                                                                                                }),
                                                                                                                imageUrl: ExpressionProperty({
                                                                                                                  "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                }),
                                                                                                                isBackgroundImage: false,
                                                                                                                onClickType: "action",
                                                                                                                alternativeText: ExpressionProperty({
                                                                                                                  "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                }),
                                                                                                                widthUnit: "auto",
                                                                                                                width: 100,
                                                                                                                heightUnit: "auto",
                                                                                                                height: 100,
                                                                                                                iconSize: 14,
                                                                                                                displayAs: "fullImage",
                                                                                                                responsive: true,
                                                                                                                minHeightUnit: "none",
                                                                                                                minHeight: 0,
                                                                                                                maxHeightUnit: "none",
                                                                                                                maxHeight: 0,
                                                                                                                class: "mx-name-image1 mx-unit-test-icon"
                                                                                                              }
                                                                                                            )
                                                                                                          ]
                                                                                                        }
                                                                                                      ),
                                                                                                      /* @__PURE__ */ React.createElement(
                                                                                                        $ConditionalVisibilityWrapper,
                                                                                                        {
                                                                                                          key: "p.UnitTesting.SNIP_UnitTest_Status.image3$visibility",
                                                                                                          $widgetId: "p.UnitTesting.SNIP_UnitTest_Status.image3$visibility",
                                                                                                          visible: ExpressionProperty({
                                                                                                            "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "UnitTest", "path": "Result" }, { "type": "literal", "value": "_2_Failed" }] }, "args": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView1", "source": "object" } } }
                                                                                                          }),
                                                                                                          contents: [
                                                                                                            /* @__PURE__ */ React.createElement(
                                                                                                              $Image,
                                                                                                              {
                                                                                                                key: "p.UnitTesting.SNIP_UnitTest_Status.image3",
                                                                                                                $widgetId: "p.UnitTesting.SNIP_UnitTest_Status.image3",
                                                                                                                datasource: "image",
                                                                                                                imageObject: WebStaticImageProperty({
                                                                                                                  "image": { "uri": "img/UnitTesting$Images$Failed.png" }
                                                                                                                }),
                                                                                                                imageUrl: ExpressionProperty({
                                                                                                                  "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                }),
                                                                                                                isBackgroundImage: false,
                                                                                                                onClickType: "action",
                                                                                                                alternativeText: ExpressionProperty({
                                                                                                                  "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                }),
                                                                                                                widthUnit: "auto",
                                                                                                                width: 100,
                                                                                                                heightUnit: "auto",
                                                                                                                height: 100,
                                                                                                                iconSize: 14,
                                                                                                                displayAs: "fullImage",
                                                                                                                responsive: true,
                                                                                                                minHeightUnit: "none",
                                                                                                                minHeight: 0,
                                                                                                                maxHeightUnit: "none",
                                                                                                                maxHeight: 0,
                                                                                                                class: "mx-name-image3 mx-unit-test-icon"
                                                                                                              }
                                                                                                            )
                                                                                                          ]
                                                                                                        }
                                                                                                      ),
                                                                                                      /* @__PURE__ */ React.createElement(
                                                                                                        $ConditionalVisibilityWrapper,
                                                                                                        {
                                                                                                          key: "p.UnitTesting.SNIP_UnitTest_Status.image2$visibility",
                                                                                                          $widgetId: "p.UnitTesting.SNIP_UnitTest_Status.image2$visibility",
                                                                                                          visible: ExpressionProperty({
                                                                                                            "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "UnitTest", "path": "Result" }, { "type": "literal", "value": "_3_Success" }] }, "args": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView1", "source": "object" } } }
                                                                                                          }),
                                                                                                          contents: [
                                                                                                            /* @__PURE__ */ React.createElement(
                                                                                                              $Image,
                                                                                                              {
                                                                                                                key: "p.UnitTesting.SNIP_UnitTest_Status.image2",
                                                                                                                $widgetId: "p.UnitTesting.SNIP_UnitTest_Status.image2",
                                                                                                                datasource: "image",
                                                                                                                imageObject: WebStaticImageProperty({
                                                                                                                  "image": { "uri": "img/UnitTesting$Images$Success.png" }
                                                                                                                }),
                                                                                                                imageUrl: ExpressionProperty({
                                                                                                                  "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                }),
                                                                                                                isBackgroundImage: false,
                                                                                                                onClickType: "action",
                                                                                                                alternativeText: ExpressionProperty({
                                                                                                                  "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                }),
                                                                                                                widthUnit: "auto",
                                                                                                                width: 100,
                                                                                                                heightUnit: "auto",
                                                                                                                height: 100,
                                                                                                                iconSize: 14,
                                                                                                                displayAs: "fullImage",
                                                                                                                responsive: true,
                                                                                                                minHeightUnit: "none",
                                                                                                                minHeight: 0,
                                                                                                                maxHeightUnit: "none",
                                                                                                                maxHeight: 0,
                                                                                                                class: "mx-name-image2 mx-unit-test-icon"
                                                                                                              }
                                                                                                            )
                                                                                                          ]
                                                                                                        }
                                                                                                      )
                                                                                                    ],
                                                                                                    ariaHidden: false
                                                                                                  }
                                                                                                )
                                                                                              ]
                                                                                            }
                                                                                          ),
                                                                                          /* @__PURE__ */ React.createElement(
                                                                                            $Fragment,
                                                                                            {
                                                                                              key: "p.UnitTesting.SNIP_UnitTest_Title.snippetCall2",
                                                                                              $widgetId: "p.UnitTesting.SNIP_UnitTest_Title.snippetCall2",
                                                                                              content: [
                                                                                                /* @__PURE__ */ React.createElement(
                                                                                                  $Container,
                                                                                                  {
                                                                                                    key: "p.UnitTesting.SNIP_UnitTest_Type.container1",
                                                                                                    $widgetId: "p.UnitTesting.SNIP_UnitTest_Type.container1",
                                                                                                    class: "mx-name-container1",
                                                                                                    renderMode: "div",
                                                                                                    content: [
                                                                                                      /* @__PURE__ */ React.createElement(
                                                                                                        $ConditionalVisibilityWrapper,
                                                                                                        {
                                                                                                          key: "p.UnitTesting.SNIP_UnitTest_Type.image1$visibility",
                                                                                                          $widgetId: "p.UnitTesting.SNIP_UnitTest_Type.image1$visibility",
                                                                                                          visible: ExpressionProperty({
                                                                                                            "expression": { "expr": { "type": "variable", "variable": "UnitTest", "path": "IsMf" }, "args": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView1", "source": "object" } } }
                                                                                                          }),
                                                                                                          contents: [
                                                                                                            /* @__PURE__ */ React.createElement(
                                                                                                              $Image,
                                                                                                              {
                                                                                                                key: "p.UnitTesting.SNIP_UnitTest_Type.image1",
                                                                                                                $widgetId: "p.UnitTesting.SNIP_UnitTest_Type.image1",
                                                                                                                datasource: "image",
                                                                                                                imageObject: WebStaticImageProperty({
                                                                                                                  "image": { "uri": "img/UnitTesting$Images$Microflow.png" }
                                                                                                                }),
                                                                                                                imageUrl: ExpressionProperty({
                                                                                                                  "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                }),
                                                                                                                isBackgroundImage: false,
                                                                                                                onClickType: "action",
                                                                                                                alternativeText: ExpressionProperty({
                                                                                                                  "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                }),
                                                                                                                widthUnit: "auto",
                                                                                                                width: 100,
                                                                                                                heightUnit: "auto",
                                                                                                                height: 100,
                                                                                                                iconSize: 14,
                                                                                                                displayAs: "fullImage",
                                                                                                                responsive: true,
                                                                                                                minHeightUnit: "none",
                                                                                                                minHeight: 0,
                                                                                                                maxHeightUnit: "none",
                                                                                                                maxHeight: 0,
                                                                                                                class: "mx-name-image1 mx-unit-test-icon"
                                                                                                              }
                                                                                                            )
                                                                                                          ]
                                                                                                        }
                                                                                                      ),
                                                                                                      /* @__PURE__ */ React.createElement(
                                                                                                        $ConditionalVisibilityWrapper,
                                                                                                        {
                                                                                                          key: "p.UnitTesting.SNIP_UnitTest_Type.image3$visibility",
                                                                                                          $widgetId: "p.UnitTesting.SNIP_UnitTest_Type.image3$visibility",
                                                                                                          visible: ExpressionProperty({
                                                                                                            "expression": { "expr": { "type": "function", "name": "not", "parameters": [{ "type": "variable", "variable": "UnitTest", "path": "IsMf" }] }, "args": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView1", "source": "object" } } }
                                                                                                          }),
                                                                                                          contents: [
                                                                                                            /* @__PURE__ */ React.createElement(
                                                                                                              $Image,
                                                                                                              {
                                                                                                                key: "p.UnitTesting.SNIP_UnitTest_Type.image3",
                                                                                                                $widgetId: "p.UnitTesting.SNIP_UnitTest_Type.image3",
                                                                                                                datasource: "image",
                                                                                                                imageObject: WebStaticImageProperty({
                                                                                                                  "image": { "uri": "img/UnitTesting$Images$Java.png" }
                                                                                                                }),
                                                                                                                imageUrl: ExpressionProperty({
                                                                                                                  "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                }),
                                                                                                                isBackgroundImage: false,
                                                                                                                onClickType: "action",
                                                                                                                alternativeText: ExpressionProperty({
                                                                                                                  "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                }),
                                                                                                                widthUnit: "auto",
                                                                                                                width: 100,
                                                                                                                heightUnit: "auto",
                                                                                                                height: 100,
                                                                                                                iconSize: 14,
                                                                                                                displayAs: "fullImage",
                                                                                                                responsive: true,
                                                                                                                minHeightUnit: "none",
                                                                                                                minHeight: 0,
                                                                                                                maxHeightUnit: "none",
                                                                                                                maxHeight: 0,
                                                                                                                class: "mx-name-image3 mx-unit-test-icon"
                                                                                                              }
                                                                                                            )
                                                                                                          ]
                                                                                                        }
                                                                                                      )
                                                                                                    ],
                                                                                                    ariaHidden: false
                                                                                                  }
                                                                                                )
                                                                                              ]
                                                                                            }
                                                                                          ),
                                                                                          /* @__PURE__ */ React.createElement(
                                                                                            $Container,
                                                                                            {
                                                                                              key: "p.UnitTesting.SNIP_UnitTest_Title.container31",
                                                                                              $widgetId: "p.UnitTesting.SNIP_UnitTest_Title.container31",
                                                                                              class: "mx-name-container31",
                                                                                              renderMode: "div",
                                                                                              content: [
                                                                                                /* @__PURE__ */ React.createElement(
                                                                                                  $Text,
                                                                                                  {
                                                                                                    key: "p.UnitTesting.SNIP_UnitTest_Title.text12",
                                                                                                    $widgetId: "p.UnitTesting.SNIP_UnitTest_Title.text12",
                                                                                                    class: "mx-name-text12",
                                                                                                    caption: ExpressionProperty({
                                                                                                      "expression": { "expr": { "type": "variable", "variable": "UnitTest", "path": "DisplayName" }, "args": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView1", "source": "object" } } }
                                                                                                    }),
                                                                                                    renderMode: "span"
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
                                                                            ],
                                                                            ariaHidden: false
                                                                          }
                                                                        )
                                                                      ]
                                                                    }),
                                                                    onClick: ListActionProperty({
                                                                      "action": { "type": "callMicroflow", "argMap": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView1", "source": "object" }, "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "zvpgCUCRI1KCrnW6n6TEaQ", "validate": "view", "allowedRoles": ["Administrator", "User"] }, "disabledDuringExecution": true },
                                                                      "abortOnServerValidation": false,
                                                                      "dataSourceId": "p.21"
                                                                    }),
                                                                    pageSize: 1e3
                                                                  }
                                                                )
                                                              ]
                                                            }),
                                                            animate: false,
                                                            showIcon: "left",
                                                            animateIcon: true,
                                                            class: "mx-name-treeNode1 mx-unit-test-tree-node"
                                                          }
                                                        )
                                                      ]
                                                    }
                                                  ),
                                                  /* @__PURE__ */ React.createElement(
                                                    $Div,
                                                    {
                                                      key: "p.UnitTesting.UnitTestOverviewForm.layoutGrid1$row0$column1",
                                                      $widgetId: "p.UnitTesting.UnitTestOverviewForm.layoutGrid1$row0$column1",
                                                      class: "col-lg-8 col-md-7 col-12",
                                                      content: [
                                                        /* @__PURE__ */ React.createElement(
                                                          $ConditionalVisibilityWrapper,
                                                          {
                                                            key: "p.UnitTesting.UnitTestOverview.text1$visibility",
                                                            $widgetId: "p.UnitTesting.UnitTestOverview.text1$visibility",
                                                            visible: ExpressionProperty({
                                                              "expression": { "expr": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "UnitTesting.UnitTestView_TestSuite" }, { "type": "literal", "value": null }] }, "then": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "UnitTesting.UnitTestView_UnitTest" }, { "type": "literal", "value": null }] }, "else": { "type": "literal", "value": false } }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                            }),
                                                            contents: [
                                                              /* @__PURE__ */ React.createElement(
                                                                $Text,
                                                                {
                                                                  key: "p.UnitTesting.UnitTestOverview.text1",
                                                                  $widgetId: "p.UnitTesting.UnitTestOverview.text1",
                                                                  class: "mx-name-text1 mx-unit-test-detail-placeholder",
                                                                  caption: ExpressionProperty({
                                                                    "expression": { "expr": { "type": "literal", "value": "Select a module or unit test to continue" }, "args": {} }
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
                                                            key: "p.UnitTesting.UnitTestOverview.dataView2$visibility",
                                                            $widgetId: "p.UnitTesting.UnitTestOverview.dataView2$visibility",
                                                            visible: ExpressionProperty({
                                                              "expression": { "expr": { "type": "function", "name": "!=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "UnitTesting.UnitTestView_TestSuite" }, { "type": "literal", "value": null }] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                            }),
                                                            contents: [
                                                              /* @__PURE__ */ React.createElement(
                                                                $DataView,
                                                                {
                                                                  key: "p.UnitTesting.UnitTestOverview.dataView2",
                                                                  $widgetId: "p.UnitTesting.UnitTestOverview.dataView2",
                                                                  class: "mx-name-dataView2 form-horizontal",
                                                                  object: AssociationObjectProperty({
                                                                    "dataSourceId": "p.196",
                                                                    "scope": "p.UnitTesting.UnitTestOverview.unitTestView",
                                                                    "editable": true,
                                                                    "path": "UnitTesting.UnitTestView_TestSuite/UnitTesting.TestSuite",
                                                                    "operationId": "CeneQib0gF+lrRJ5rkjF4A"
                                                                  }),
                                                                  emptyMessage: TextProperty({
                                                                    "value": ""
                                                                  }),
                                                                  body: [
                                                                    /* @__PURE__ */ React.createElement(
                                                                      $Container,
                                                                      {
                                                                        key: "p.UnitTesting.UnitTestOverview.container3",
                                                                        $widgetId: "p.UnitTesting.UnitTestOverview.container3",
                                                                        class: "mx-name-container3 mx-unit-test-sticky-header",
                                                                        renderMode: "div",
                                                                        content: [
                                                                          /* @__PURE__ */ React.createElement(
                                                                            $Div,
                                                                            {
                                                                              key: "p.UnitTesting.UnitTestOverview.layoutGrid5",
                                                                              $widgetId: "p.UnitTesting.UnitTestOverview.layoutGrid5",
                                                                              class: "mx-name-layoutGrid5 mx-layoutgrid mx-layoutgrid-fluid",
                                                                              content: [
                                                                                /* @__PURE__ */ React.createElement(
                                                                                  $Div,
                                                                                  {
                                                                                    key: "p.UnitTesting.UnitTestOverviewForm.layoutGrid5$row0",
                                                                                    $widgetId: "p.UnitTesting.UnitTestOverviewForm.layoutGrid5$row0",
                                                                                    class: "row align-children-center",
                                                                                    content: [
                                                                                      /* @__PURE__ */ React.createElement(
                                                                                        $Div,
                                                                                        {
                                                                                          key: "p.UnitTesting.UnitTestOverviewForm.layoutGrid5$row0$column0",
                                                                                          $widgetId: "p.UnitTesting.UnitTestOverviewForm.layoutGrid5$row0$column0",
                                                                                          class: "col-lg col-md col",
                                                                                          content: [
                                                                                            /* @__PURE__ */ React.createElement(
                                                                                              $ConditionalVisibilityWrapper,
                                                                                              {
                                                                                                key: "p.UnitTesting.UnitTestOverview.actionButton7$visibility",
                                                                                                $widgetId: "p.UnitTesting.UnitTestOverview.actionButton7$visibility",
                                                                                                visible: ExpressionProperty({
                                                                                                  "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [{ "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" }] }, "args": {} }
                                                                                                }),
                                                                                                contents: [
                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                    $ActionButton,
                                                                                                    {
                                                                                                      key: "p.UnitTesting.UnitTestOverview.actionButton7",
                                                                                                      $widgetId: "p.UnitTesting.UnitTestOverview.actionButton7",
                                                                                                      buttonId: "p.UnitTesting.UnitTestOverview.actionButton7",
                                                                                                      class: "mx-name-actionButton7",
                                                                                                      renderType: "link",
                                                                                                      role: "button",
                                                                                                      buttonClass: "btn-default",
                                                                                                      caption: ExpressionProperty({
                                                                                                        "expression": { "expr": { "type": "literal", "value": "Close" }, "args": {} }
                                                                                                      }),
                                                                                                      tooltip: TextProperty({
                                                                                                        "value": ""
                                                                                                      }),
                                                                                                      icon: WebIconProperty({
                                                                                                        "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-remove" }
                                                                                                      }),
                                                                                                      action: ActionProperty({
                                                                                                        "action": { "type": "callMicroflow", "argMap": { "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "8378uvtsx1K0LgxCaGC6XA", "validate": "view", "allowedRoles": ["Administrator", "User"] }, "disabledDuringExecution": true },
                                                                                                        "abortOnServerValidation": true
                                                                                                      })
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
                                                                                          key: "p.UnitTesting.UnitTestOverviewForm.layoutGrid5$row0$column1",
                                                                                          $widgetId: "p.UnitTesting.UnitTestOverviewForm.layoutGrid5$row0$column1",
                                                                                          class: "col-lg-auto col-md col",
                                                                                          content: [
                                                                                            /* @__PURE__ */ React.createElement(
                                                                                              $Container,
                                                                                              {
                                                                                                key: "p.UnitTesting.UnitTestOverview.container17",
                                                                                                $widgetId: "p.UnitTesting.UnitTestOverview.container17",
                                                                                                class: "mx-name-container17 mx-unit-test-button-container-gap row-right",
                                                                                                renderMode: "div",
                                                                                                content: [
                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                    $ConditionalVisibilityWrapper,
                                                                                                    {
                                                                                                      key: "p.UnitTesting.UnitTestOverview.actionButton1$visibility",
                                                                                                      $widgetId: "p.UnitTesting.UnitTestOverview.actionButton1$visibility",
                                                                                                      visible: ExpressionProperty({
                                                                                                        "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [{ "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" }] }, "args": {} }
                                                                                                      }),
                                                                                                      contents: [
                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                          $ActionButton,
                                                                                                          {
                                                                                                            key: "p.UnitTesting.UnitTestOverview.actionButton1",
                                                                                                            $widgetId: "p.UnitTesting.UnitTestOverview.actionButton1",
                                                                                                            buttonId: "p.UnitTesting.UnitTestOverview.actionButton1",
                                                                                                            class: DynamicClassProperty({
                                                                                                              "staticClasses": "mx-name-actionButton1 spacing-outer-left",
                                                                                                              "dynamicClasses": { "expr": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "unitTestView", "path": "IsEnabled" }, { "type": "literal", "value": false }] }, "then": { "type": "literal", "value": "disabled" }, "else": { "type": "literal", "value": "" } }, "args": { "unitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                                            }),
                                                                                                            renderType: "button",
                                                                                                            buttonClass: "btn-primary",
                                                                                                            caption: ExpressionProperty({
                                                                                                              "expression": { "expr": { "type": "literal", "value": "Run tests" }, "args": {} }
                                                                                                            }),
                                                                                                            tooltip: TextProperty({
                                                                                                              "value": ""
                                                                                                            }),
                                                                                                            icon: WebIconProperty({
                                                                                                              "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-controls-play" }
                                                                                                            }),
                                                                                                            action: ActionProperty({
                                                                                                              "action": { "type": "callMicroflow", "argMap": { "TestSuite": { "widget": "p.UnitTesting.UnitTestOverview.dataView2", "source": "object" }, "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "Nn7AOvbWF1irXl3d/2iIQQ", "progress": { "message": selectTranslation(["Executing module tests..."]), "modal": true }, "validate": "view", "allowedRoles": ["Administrator", "User"] }, "disabledDuringExecution": true },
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
                                                                                                      key: "p.UnitTesting.UnitTestOverview.actionButton8$visibility",
                                                                                                      $widgetId: "p.UnitTesting.UnitTestOverview.actionButton8$visibility",
                                                                                                      visible: ExpressionProperty({
                                                                                                        "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [{ "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" }] }, "args": {} }
                                                                                                      }),
                                                                                                      contents: [
                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                          $ActionButton,
                                                                                                          {
                                                                                                            key: "p.UnitTesting.UnitTestOverview.actionButton8",
                                                                                                            $widgetId: "p.UnitTesting.UnitTestOverview.actionButton8",
                                                                                                            buttonId: "p.UnitTesting.UnitTestOverview.actionButton8",
                                                                                                            class: DynamicClassProperty({
                                                                                                              "staticClasses": "mx-name-actionButton8 btn-bordered btn-primary",
                                                                                                              "dynamicClasses": { "expr": { "type": "conditional", "condition": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "TestFailedCount" }, { "type": "literalNumeric", "value": "0" }] }, "then": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "TestPassedCount" }, { "type": "literalNumeric", "value": "0" }] }, "else": { "type": "literal", "value": false } }, "then": { "type": "literal", "value": "disabled" }, "else": { "type": "literal", "value": "" } }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView2", "source": "object" } } }
                                                                                                            }),
                                                                                                            renderType: "button",
                                                                                                            buttonClass: "btn-default",
                                                                                                            caption: ExpressionProperty({
                                                                                                              "expression": { "expr": { "type": "literal", "value": "Reset tests" }, "args": {} }
                                                                                                            }),
                                                                                                            tooltip: TextProperty({
                                                                                                              "value": ""
                                                                                                            }),
                                                                                                            icon: WebIconProperty({
                                                                                                              "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-repeat" }
                                                                                                            }),
                                                                                                            action: ActionProperty({
                                                                                                              "action": { "type": "callMicroflow", "argMap": { "TestSuite": { "widget": "p.UnitTesting.UnitTestOverview.dataView2", "source": "object" }, "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "HhN0oflWfV2tupAfq964FQ", "progress": { "message": selectTranslation([""]), "modal": false }, "validate": "view", "allowedRoles": ["Administrator", "User"] }, "disabledDuringExecution": true },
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
                                                                                          ]
                                                                                        }
                                                                                      )
                                                                                    ]
                                                                                  }
                                                                                ),
                                                                                /* @__PURE__ */ React.createElement(
                                                                                  $Div,
                                                                                  {
                                                                                    key: "p.UnitTesting.UnitTestOverviewForm.layoutGrid5$row1",
                                                                                    $widgetId: "p.UnitTesting.UnitTestOverviewForm.layoutGrid5$row1",
                                                                                    class: "row",
                                                                                    content: [
                                                                                      /* @__PURE__ */ React.createElement(
                                                                                        $Div,
                                                                                        {
                                                                                          key: "p.UnitTesting.UnitTestOverviewForm.layoutGrid5$row1$column0",
                                                                                          $widgetId: "p.UnitTesting.UnitTestOverviewForm.layoutGrid5$row1$column0",
                                                                                          class: "col-lg col-md col",
                                                                                          content: [
                                                                                            /* @__PURE__ */ React.createElement(
                                                                                              $Text,
                                                                                              {
                                                                                                key: "p.UnitTesting.UnitTestOverview.text4",
                                                                                                $widgetId: "p.UnitTesting.UnitTestOverview.text4",
                                                                                                class: "mx-name-text4",
                                                                                                caption: ExpressionProperty({
                                                                                                  "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "Module" }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView2", "source": "object" } } }
                                                                                                }),
                                                                                                renderMode: "h2"
                                                                                              }
                                                                                            ),
                                                                                            /* @__PURE__ */ React.createElement(
                                                                                              $Container,
                                                                                              {
                                                                                                key: "p.UnitTesting.UnitTestOverview.container10",
                                                                                                $widgetId: "p.UnitTesting.UnitTestOverview.container10",
                                                                                                class: "mx-name-container10 spacing-outer-bottom row-left",
                                                                                                renderMode: "div",
                                                                                                content: [
                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                    $Container,
                                                                                                    {
                                                                                                      key: "p.UnitTesting.UnitTestOverview.container11",
                                                                                                      $widgetId: "p.UnitTesting.UnitTestOverview.container11",
                                                                                                      class: "mx-name-container11 mx-unit-test-suite-result-text mx-unit-test-default-container-gap row-left",
                                                                                                      renderMode: "div",
                                                                                                      content: [
                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                          $Text,
                                                                                                          {
                                                                                                            key: "p.UnitTesting.UnitTestOverview.text2",
                                                                                                            $widgetId: "p.UnitTesting.UnitTestOverview.text2",
                                                                                                            class: "mx-name-text2",
                                                                                                            caption: ExpressionProperty({
                                                                                                              "expression": { "expr": { "type": "function", "name": "+", "parameters": [{ "type": "function", "name": "+", "parameters": [{ "type": "literal", "value": "Out of " }, { "type": "function", "name": "_format", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "TestCount" }, { "type": "literal", "value": "{}" }] }] }, { "type": "literal", "value": " tests:" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView2", "source": "object" } } }
                                                                                                            }),
                                                                                                            renderMode: "span"
                                                                                                          }
                                                                                                        ),
                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                          $Image,
                                                                                                          {
                                                                                                            key: "p.UnitTesting.UnitTestOverview.image7",
                                                                                                            $widgetId: "p.UnitTesting.UnitTestOverview.image7",
                                                                                                            datasource: "image",
                                                                                                            imageObject: WebStaticImageProperty({
                                                                                                              "image": { "uri": "img/UnitTesting$Images$Success.png" }
                                                                                                            }),
                                                                                                            imageUrl: ExpressionProperty({
                                                                                                              "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                            }),
                                                                                                            isBackgroundImage: false,
                                                                                                            onClickType: "action",
                                                                                                            alternativeText: ExpressionProperty({
                                                                                                              "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                            }),
                                                                                                            widthUnit: "auto",
                                                                                                            width: 100,
                                                                                                            heightUnit: "auto",
                                                                                                            height: 100,
                                                                                                            iconSize: 14,
                                                                                                            displayAs: "fullImage",
                                                                                                            responsive: true,
                                                                                                            minHeightUnit: "none",
                                                                                                            minHeight: 0,
                                                                                                            maxHeightUnit: "none",
                                                                                                            maxHeight: 0,
                                                                                                            class: "mx-name-image7 mx-unit-test-icon"
                                                                                                          }
                                                                                                        ),
                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                          $Text,
                                                                                                          {
                                                                                                            key: "p.UnitTesting.UnitTestOverview.text15",
                                                                                                            $widgetId: "p.UnitTesting.UnitTestOverview.text15",
                                                                                                            class: "mx-name-text15",
                                                                                                            caption: ExpressionProperty({
                                                                                                              "expression": { "expr": { "type": "function", "name": "+", "parameters": [{ "type": "function", "name": "_format", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "TestPassedCount" }, { "type": "literal", "value": "{}" }] }, { "type": "literal", "value": " passed," }] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView2", "source": "object" } } }
                                                                                                            }),
                                                                                                            renderMode: "span"
                                                                                                          }
                                                                                                        ),
                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                          $Image,
                                                                                                          {
                                                                                                            key: "p.UnitTesting.UnitTestOverview.image6",
                                                                                                            $widgetId: "p.UnitTesting.UnitTestOverview.image6",
                                                                                                            datasource: "image",
                                                                                                            imageObject: WebStaticImageProperty({
                                                                                                              "image": { "uri": "img/UnitTesting$Images$Failed.png" }
                                                                                                            }),
                                                                                                            imageUrl: ExpressionProperty({
                                                                                                              "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                            }),
                                                                                                            isBackgroundImage: false,
                                                                                                            onClickType: "action",
                                                                                                            alternativeText: ExpressionProperty({
                                                                                                              "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                            }),
                                                                                                            widthUnit: "auto",
                                                                                                            width: 100,
                                                                                                            heightUnit: "auto",
                                                                                                            height: 100,
                                                                                                            iconSize: 14,
                                                                                                            displayAs: "fullImage",
                                                                                                            responsive: true,
                                                                                                            minHeightUnit: "none",
                                                                                                            minHeight: 0,
                                                                                                            maxHeightUnit: "none",
                                                                                                            maxHeight: 0,
                                                                                                            class: "mx-name-image6 mx-unit-test-icon"
                                                                                                          }
                                                                                                        ),
                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                          $Text,
                                                                                                          {
                                                                                                            key: "p.UnitTesting.UnitTestOverview.text16",
                                                                                                            $widgetId: "p.UnitTesting.UnitTestOverview.text16",
                                                                                                            class: "mx-name-text16",
                                                                                                            caption: ExpressionProperty({
                                                                                                              "expression": { "expr": { "type": "function", "name": "+", "parameters": [{ "type": "function", "name": "_format", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "TestFailedCount" }, { "type": "literal", "value": "{}" }] }, { "type": "literal", "value": " failed and" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView2", "source": "object" } } }
                                                                                                            }),
                                                                                                            renderMode: "span"
                                                                                                          }
                                                                                                        ),
                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                          $Image,
                                                                                                          {
                                                                                                            key: "p.UnitTesting.UnitTestOverview.image5",
                                                                                                            $widgetId: "p.UnitTesting.UnitTestOverview.image5",
                                                                                                            datasource: "image",
                                                                                                            imageObject: WebStaticImageProperty({
                                                                                                              "image": { "uri": "img/UnitTesting$Images$Empty.png" }
                                                                                                            }),
                                                                                                            imageUrl: ExpressionProperty({
                                                                                                              "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                            }),
                                                                                                            isBackgroundImage: false,
                                                                                                            onClickType: "action",
                                                                                                            alternativeText: ExpressionProperty({
                                                                                                              "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                            }),
                                                                                                            widthUnit: "auto",
                                                                                                            width: 100,
                                                                                                            heightUnit: "auto",
                                                                                                            height: 100,
                                                                                                            iconSize: 14,
                                                                                                            displayAs: "fullImage",
                                                                                                            responsive: true,
                                                                                                            minHeightUnit: "none",
                                                                                                            minHeight: 0,
                                                                                                            maxHeightUnit: "none",
                                                                                                            maxHeight: 0,
                                                                                                            class: "mx-name-image5 mx-unit-test-icon"
                                                                                                          }
                                                                                                        ),
                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                          $Text,
                                                                                                          {
                                                                                                            key: "p.UnitTesting.UnitTestOverview.text17",
                                                                                                            $widgetId: "p.UnitTesting.UnitTestOverview.text17",
                                                                                                            class: "mx-name-text17",
                                                                                                            caption: ExpressionProperty({
                                                                                                              "expression": { "expr": { "type": "function", "name": "+", "parameters": [{ "type": "function", "name": "toString", "parameters": [{ "type": "function", "name": "-", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "TestCount" }, { "type": "function", "name": "+", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "TestPassedCount" }, { "type": "variable", "variable": "currentObject", "path": "TestFailedCount" }] }] }] }, { "type": "literal", "value": " did not run" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView2", "source": "object" } } }
                                                                                                            }),
                                                                                                            renderMode: "span"
                                                                                                          }
                                                                                                        )
                                                                                                      ],
                                                                                                      ariaHidden: false
                                                                                                    }
                                                                                                  )
                                                                                                ],
                                                                                                ariaHidden: false
                                                                                              }
                                                                                            ),
                                                                                            /* @__PURE__ */ React.createElement(
                                                                                              $ConditionalVisibilityWrapper,
                                                                                              {
                                                                                                key: "p.UnitTesting.UnitTestOverview.text6$visibility",
                                                                                                $widgetId: "p.UnitTesting.UnitTestOverview.text6$visibility",
                                                                                                visible: ExpressionProperty({
                                                                                                  "expression": { "expr": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": "_2_Failed" }] }, "then": { "type": "literal", "value": true }, "else": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": "_3_Success" }] } }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView2", "source": "object" } } }
                                                                                                }),
                                                                                                contents: [
                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                    $Text,
                                                                                                    {
                                                                                                      key: "p.UnitTesting.UnitTestOverview.text6",
                                                                                                      $widgetId: "p.UnitTesting.UnitTestOverview.text6",
                                                                                                      class: "mx-name-text6 text-detail",
                                                                                                      caption: ExpressionProperty({
                                                                                                        "expression": { "expr": { "type": "function", "name": "+", "parameters": [{ "type": "literal", "value": "Last run was at " }, { "type": "function", "name": "_format", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "LastRun" }, { "type": "literal", "value": '{"type":"custom","pattern":"hh:mm aa, dd MMMM YYYY"}' }] }] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView2", "source": "object" } } }
                                                                                                      }),
                                                                                                      renderMode: "span"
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
                                                                                          key: "p.UnitTesting.UnitTestOverviewForm.layoutGrid5$row1$column1",
                                                                                          $widgetId: "p.UnitTesting.UnitTestOverviewForm.layoutGrid5$row1$column1",
                                                                                          class: "col-lg-auto col-md col",
                                                                                          content: [
                                                                                            /* @__PURE__ */ React.createElement(
                                                                                              $Container,
                                                                                              {
                                                                                                key: "p.UnitTesting.UnitTestOverview.container16",
                                                                                                $widgetId: "p.UnitTesting.UnitTestOverview.container16",
                                                                                                class: "mx-name-container16 mx-unit-test-rollback-container mx-unit-test-default-container-gap spacing-outer-top",
                                                                                                renderMode: "div",
                                                                                                content: [
                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                    $FormGroup,
                                                                                                    {
                                                                                                      key: "p.UnitTesting.UnitTestOverview.checkBox1$formGroup",
                                                                                                      $widgetId: "p.UnitTesting.UnitTestOverview.checkBox1$formGroup",
                                                                                                      class: "mx-name-checkBox1 remove-margin spacing-outer-bottom-none mx-checkbox label-after",
                                                                                                      control: [
                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                          $CheckBox,
                                                                                                          {
                                                                                                            key: "p.UnitTesting.UnitTestOverview.checkBox1",
                                                                                                            $widgetId: "p.UnitTesting.UnitTestOverview.checkBox1",
                                                                                                            value: AttributeProperty({
                                                                                                              "scope": "p.UnitTesting.UnitTestOverview.dataView2",
                                                                                                              "path": "",
                                                                                                              "entity": "UnitTesting.TestSuite",
                                                                                                              "attribute": "AutoRollbackMFs",
                                                                                                              "onChange": { "type": "callMicroflow", "argMap": { "TestSuite": { "widget": "p.UnitTesting.UnitTestOverview.dataView2", "source": "object" } }, "config": { "operationId": "QlZG5rzTK1u4g/3QlM/82w", "validate": "view", "allowedRoles": ["Administrator", "User"] }, "disabledDuringExecution": false },
                                                                                                              "isList": false,
                                                                                                              "isEditable": { "expr": { "type": "variable", "variable": "unitTestView", "path": "IsEnabled" }, "args": { "unitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } },
                                                                                                              "validation": null
                                                                                                            }),
                                                                                                            readOnlyStyle: "control",
                                                                                                            id: DerivedUniqueIdProperty({
                                                                                                              "widgetId": "p.UnitTesting.UnitTestOverview.checkBox1"
                                                                                                            })
                                                                                                          }
                                                                                                        )
                                                                                                      ],
                                                                                                      labelFor: DerivedUniqueIdProperty({
                                                                                                        "widgetId": "p.UnitTesting.UnitTestOverview.checkBox1"
                                                                                                      }),
                                                                                                      width: 3,
                                                                                                      orientation: "vertical",
                                                                                                      hasError: ValidationProperty({
                                                                                                        "inputWidgetId": "p.UnitTesting.UnitTestOverview.checkBox1"
                                                                                                      })
                                                                                                    }
                                                                                                  ),
                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                    $Text,
                                                                                                    {
                                                                                                      key: "p.UnitTesting.UnitTestOverview.text5",
                                                                                                      $widgetId: "p.UnitTesting.UnitTestOverview.text5",
                                                                                                      class: "mx-name-text5 spacing-outer-left",
                                                                                                      caption: ExpressionProperty({
                                                                                                        "expression": { "expr": { "type": "literal", "value": "Rollback microflow tests after execution" }, "args": {} }
                                                                                                      }),
                                                                                                      renderMode: "span"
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
                                                                                )
                                                                              ]
                                                                            }
                                                                          )
                                                                        ],
                                                                        ariaHidden: false
                                                                      }
                                                                    ),
                                                                    /* @__PURE__ */ React.createElement(
                                                                      $ConditionalVisibilityWrapper,
                                                                      {
                                                                        key: "p.UnitTesting.UnitTestOverview.container5$visibility",
                                                                        $widgetId: "p.UnitTesting.UnitTestOverview.container5$visibility",
                                                                        visible: ExpressionProperty({
                                                                          "expression": { "expr": { "type": "conditional", "condition": { "type": "variable", "variable": "currentObject", "path": "HasSetup" }, "then": { "type": "literal", "value": true }, "else": { "type": "variable", "variable": "currentObject", "path": "HasTearDown" } }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView2", "source": "object" } } }
                                                                        }),
                                                                        contents: [
                                                                          /* @__PURE__ */ React.createElement(
                                                                            $Container,
                                                                            {
                                                                              key: "p.UnitTesting.UnitTestOverview.container5",
                                                                              $widgetId: "p.UnitTesting.UnitTestOverview.container5",
                                                                              class: "mx-name-container5 spacing-outer-bottom-medium",
                                                                              renderMode: "div",
                                                                              content: [
                                                                                /* @__PURE__ */ React.createElement(
                                                                                  $Container,
                                                                                  {
                                                                                    key: "p.UnitTesting.UnitTestOverview.container18",
                                                                                    $widgetId: "p.UnitTesting.UnitTestOverview.container18",
                                                                                    class: "mx-name-container18 alert alert-primary spacing-inner-top-medium spacing-inner-bottom-medium spacing-inner-left-medium spacing-inner-right-medium",
                                                                                    renderMode: "div",
                                                                                    content: [
                                                                                      /* @__PURE__ */ React.createElement(
                                                                                        $Div,
                                                                                        {
                                                                                          key: "p.UnitTesting.UnitTestOverview.layoutGrid7",
                                                                                          $widgetId: "p.UnitTesting.UnitTestOverview.layoutGrid7",
                                                                                          class: "mx-name-layoutGrid7 mx-layoutgrid mx-layoutgrid-fluid",
                                                                                          content: [
                                                                                            /* @__PURE__ */ React.createElement(
                                                                                              $Div,
                                                                                              {
                                                                                                key: "p.UnitTesting.UnitTestOverviewForm.layoutGrid7$row0",
                                                                                                $widgetId: "p.UnitTesting.UnitTestOverviewForm.layoutGrid7$row0",
                                                                                                class: "row",
                                                                                                content: [
                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                    $Div,
                                                                                                    {
                                                                                                      key: "p.UnitTesting.UnitTestOverviewForm.layoutGrid7$row0$column0",
                                                                                                      $widgetId: "p.UnitTesting.UnitTestOverviewForm.layoutGrid7$row0$column0",
                                                                                                      class: "col-lg col-md col align-self-center",
                                                                                                      content: [
                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                          $Text,
                                                                                                          {
                                                                                                            key: "p.UnitTesting.UnitTestOverview.text29",
                                                                                                            $widgetId: "p.UnitTesting.UnitTestOverview.text29",
                                                                                                            class: "mx-name-text29 alert-title text-bold spacing-outer-bottom-none",
                                                                                                            caption: ExpressionProperty({
                                                                                                              "expression": { "expr": { "type": "function", "name": "+", "parameters": [{ "type": "conditional", "condition": { "type": "conditional", "condition": { "type": "variable", "variable": "currentObject", "path": "HasSetup" }, "then": { "type": "variable", "variable": "currentObject", "path": "HasTearDown" }, "else": { "type": "literal", "value": false } }, "then": { "type": "literal", "value": "Setup and TearDown" }, "else": { "type": "conditional", "condition": { "type": "variable", "variable": "currentObject", "path": "HasSetup" }, "then": { "type": "literal", "value": "Setup" }, "else": { "type": "literal", "value": "Teardown" } } }, { "type": "literal", "value": " configured" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView2", "source": "object" } } }
                                                                                                            }),
                                                                                                            renderMode: "h5"
                                                                                                          }
                                                                                                        ),
                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                          $Text,
                                                                                                          {
                                                                                                            key: "p.UnitTesting.UnitTestOverview.text32",
                                                                                                            $widgetId: "p.UnitTesting.UnitTestOverview.text32",
                                                                                                            class: "mx-name-text32 alert-description spacing-outer-bottom-none",
                                                                                                            caption: ExpressionProperty({
                                                                                                              "expression": { "expr": { "type": "function", "name": "+", "parameters": [{ "type": "function", "name": "+", "parameters": [{ "type": "literal", "value": "You have configured a " }, { "type": "conditional", "condition": { "type": "conditional", "condition": { "type": "variable", "variable": "currentObject", "path": "HasSetup" }, "then": { "type": "variable", "variable": "currentObject", "path": "HasTearDown" }, "else": { "type": "literal", "value": false } }, "then": { "type": "literal", "value": "Setup and TearDown" }, "else": { "type": "conditional", "condition": { "type": "variable", "variable": "currentObject", "path": "HasSetup" }, "then": { "type": "literal", "value": "Setup" }, "else": { "type": "literal", "value": "Teardown" } } }] }, { "type": "literal", "value": " microflow. These will be run when running a (group of) microflow based tests in this module." }] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView2", "source": "object" } } }
                                                                                                            }),
                                                                                                            renderMode: "p"
                                                                                                          }
                                                                                                        )
                                                                                                      ]
                                                                                                    }
                                                                                                  ),
                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                    $Div,
                                                                                                    {
                                                                                                      key: "p.UnitTesting.UnitTestOverviewForm.layoutGrid7$row0$column1",
                                                                                                      $widgetId: "p.UnitTesting.UnitTestOverviewForm.layoutGrid7$row0$column1",
                                                                                                      class: "col-lg-auto col-md-auto col-auto align-self-start",
                                                                                                      content: [
                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                          $ActionButton,
                                                                                                          {
                                                                                                            key: "p.UnitTesting.UnitTestOverview.actionButton14",
                                                                                                            $widgetId: "p.UnitTesting.UnitTestOverview.actionButton14",
                                                                                                            buttonId: "p.UnitTesting.UnitTestOverview.actionButton14",
                                                                                                            class: "mx-name-actionButton14",
                                                                                                            renderType: "button",
                                                                                                            buttonClass: "btn-primary",
                                                                                                            caption: ExpressionProperty({
                                                                                                              "expression": { "expr": { "type": "literal", "value": "Read more" }, "args": {} }
                                                                                                            }),
                                                                                                            tooltip: TextProperty({
                                                                                                              "value": ""
                                                                                                            }),
                                                                                                            action: ActionProperty({
                                                                                                              "action": { "type": "openLink", "argMap": {}, "config": { "schema": "web", "address": "https://docs.mendix.com/appstore/modules/unit-testing/#creating-microflow-unit-tests" }, "disabledDuringExecution": true },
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
                                                                    ),
                                                                    /* @__PURE__ */ React.createElement(
                                                                      $ListView,
                                                                      {
                                                                        key: "p.UnitTesting.UnitTestOverview.listView5",
                                                                        $widgetId: "p.UnitTesting.UnitTestOverview.listView5",
                                                                        class: "mx-name-listView5 mx-unit-test-listview listview-bordered",
                                                                        listValue: DatabaseObjectListProperty({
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
                                                                          "constraints": { "type": "function", "name": "=", "parameters": [{ "type": "attribute", "attribute": "UnitTesting.UnitTest_TestSuite", "context": "UnitTesting.UnitTest", "attributeType": "ObjectReference" }, { "type": "variable", "name": "currentObject" }] }
                                                                        }),
                                                                        itemTemplate: TemplatedWidgetProperty({
                                                                          "dataSourceId": "p.30",
                                                                          "editable": false,
                                                                          "children": () => [
                                                                            /* @__PURE__ */ React.createElement(
                                                                              $Fragment,
                                                                              {
                                                                                key: "p.UnitTesting.UnitTestOverview.snippetCall4",
                                                                                $widgetId: "p.UnitTesting.UnitTestOverview.snippetCall4",
                                                                                content: [
                                                                                  /* @__PURE__ */ React.createElement(
                                                                                    $Div,
                                                                                    {
                                                                                      key: "p.UnitTesting.SNIP_UnitTest_Result.layoutGrid1",
                                                                                      $widgetId: "p.UnitTesting.SNIP_UnitTest_Result.layoutGrid1",
                                                                                      class: "mx-name-layoutGrid1 mx-layoutgrid mx-layoutgrid-fluid mx-test-details-layout-grid",
                                                                                      content: [
                                                                                        /* @__PURE__ */ React.createElement(
                                                                                          $Div,
                                                                                          {
                                                                                            key: "p.UnitTesting.UnitTestOverviewForm.layoutGrid1$row0.271",
                                                                                            $widgetId: "p.UnitTesting.UnitTestOverviewForm.layoutGrid1$row0.271",
                                                                                            class: "row align-children-center",
                                                                                            content: [
                                                                                              /* @__PURE__ */ React.createElement(
                                                                                                $Div,
                                                                                                {
                                                                                                  key: "p.UnitTesting.UnitTestOverviewForm.layoutGrid1$row0$column0.272",
                                                                                                  $widgetId: "p.UnitTesting.UnitTestOverviewForm.layoutGrid1$row0$column0.272",
                                                                                                  class: "col-lg col-md col",
                                                                                                  content: [
                                                                                                    /* @__PURE__ */ React.createElement(
                                                                                                      $Container,
                                                                                                      {
                                                                                                        key: "p.UnitTesting.SNIP_UnitTest_Result.container35",
                                                                                                        $widgetId: "p.UnitTesting.SNIP_UnitTest_Result.container35",
                                                                                                        class: "mx-name-container35 mx-unit-test-default-container-gap row-left",
                                                                                                        renderMode: "div",
                                                                                                        content: [
                                                                                                          /* @__PURE__ */ React.createElement(
                                                                                                            $Fragment,
                                                                                                            {
                                                                                                              key: "p.UnitTesting.SNIP_UnitTest_Result.snippetCall1",
                                                                                                              $widgetId: "p.UnitTesting.SNIP_UnitTest_Result.snippetCall1",
                                                                                                              content: [
                                                                                                                /* @__PURE__ */ React.createElement(
                                                                                                                  $Container,
                                                                                                                  {
                                                                                                                    key: "p.UnitTesting.SNIP_UnitTest_Status.container33.277",
                                                                                                                    $widgetId: "p.UnitTesting.SNIP_UnitTest_Status.container33.277",
                                                                                                                    class: "mx-name-container33",
                                                                                                                    renderMode: "div",
                                                                                                                    content: [
                                                                                                                      /* @__PURE__ */ React.createElement(
                                                                                                                        $ConditionalVisibilityWrapper,
                                                                                                                        {
                                                                                                                          key: "p.UnitTesting.SNIP_UnitTest_Status.image1$visibility.278",
                                                                                                                          $widgetId: "p.UnitTesting.SNIP_UnitTest_Status.image1$visibility.278",
                                                                                                                          visible: ExpressionProperty({
                                                                                                                            "expression": { "expr": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "UnitTest", "path": "Result" }, { "type": "literal", "value": "_1_Running" }] }, "then": { "type": "literal", "value": true }, "else": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "UnitTest", "path": "Result" }, { "type": "literal", "value": null }] } }, "args": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView5", "source": "object" } } }
                                                                                                                          }),
                                                                                                                          contents: [
                                                                                                                            /* @__PURE__ */ React.createElement(
                                                                                                                              $Image,
                                                                                                                              {
                                                                                                                                key: "p.UnitTesting.SNIP_UnitTest_Status.image1.278",
                                                                                                                                $widgetId: "p.UnitTesting.SNIP_UnitTest_Status.image1.278",
                                                                                                                                datasource: "image",
                                                                                                                                imageObject: WebStaticImageProperty({
                                                                                                                                  "image": { "uri": "img/UnitTesting$Images$Empty.png" }
                                                                                                                                }),
                                                                                                                                imageUrl: ExpressionProperty({
                                                                                                                                  "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                }),
                                                                                                                                isBackgroundImage: false,
                                                                                                                                onClickType: "action",
                                                                                                                                alternativeText: ExpressionProperty({
                                                                                                                                  "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                }),
                                                                                                                                widthUnit: "auto",
                                                                                                                                width: 100,
                                                                                                                                heightUnit: "auto",
                                                                                                                                height: 100,
                                                                                                                                iconSize: 14,
                                                                                                                                displayAs: "fullImage",
                                                                                                                                responsive: true,
                                                                                                                                minHeightUnit: "none",
                                                                                                                                minHeight: 0,
                                                                                                                                maxHeightUnit: "none",
                                                                                                                                maxHeight: 0,
                                                                                                                                class: "mx-name-image1 mx-unit-test-icon"
                                                                                                                              }
                                                                                                                            )
                                                                                                                          ]
                                                                                                                        }
                                                                                                                      ),
                                                                                                                      /* @__PURE__ */ React.createElement(
                                                                                                                        $ConditionalVisibilityWrapper,
                                                                                                                        {
                                                                                                                          key: "p.UnitTesting.SNIP_UnitTest_Status.image3$visibility.279",
                                                                                                                          $widgetId: "p.UnitTesting.SNIP_UnitTest_Status.image3$visibility.279",
                                                                                                                          visible: ExpressionProperty({
                                                                                                                            "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "UnitTest", "path": "Result" }, { "type": "literal", "value": "_2_Failed" }] }, "args": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView5", "source": "object" } } }
                                                                                                                          }),
                                                                                                                          contents: [
                                                                                                                            /* @__PURE__ */ React.createElement(
                                                                                                                              $Image,
                                                                                                                              {
                                                                                                                                key: "p.UnitTesting.SNIP_UnitTest_Status.image3.279",
                                                                                                                                $widgetId: "p.UnitTesting.SNIP_UnitTest_Status.image3.279",
                                                                                                                                datasource: "image",
                                                                                                                                imageObject: WebStaticImageProperty({
                                                                                                                                  "image": { "uri": "img/UnitTesting$Images$Failed.png" }
                                                                                                                                }),
                                                                                                                                imageUrl: ExpressionProperty({
                                                                                                                                  "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                }),
                                                                                                                                isBackgroundImage: false,
                                                                                                                                onClickType: "action",
                                                                                                                                alternativeText: ExpressionProperty({
                                                                                                                                  "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                }),
                                                                                                                                widthUnit: "auto",
                                                                                                                                width: 100,
                                                                                                                                heightUnit: "auto",
                                                                                                                                height: 100,
                                                                                                                                iconSize: 14,
                                                                                                                                displayAs: "fullImage",
                                                                                                                                responsive: true,
                                                                                                                                minHeightUnit: "none",
                                                                                                                                minHeight: 0,
                                                                                                                                maxHeightUnit: "none",
                                                                                                                                maxHeight: 0,
                                                                                                                                class: "mx-name-image3 mx-unit-test-icon"
                                                                                                                              }
                                                                                                                            )
                                                                                                                          ]
                                                                                                                        }
                                                                                                                      ),
                                                                                                                      /* @__PURE__ */ React.createElement(
                                                                                                                        $ConditionalVisibilityWrapper,
                                                                                                                        {
                                                                                                                          key: "p.UnitTesting.SNIP_UnitTest_Status.image2$visibility.280",
                                                                                                                          $widgetId: "p.UnitTesting.SNIP_UnitTest_Status.image2$visibility.280",
                                                                                                                          visible: ExpressionProperty({
                                                                                                                            "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "UnitTest", "path": "Result" }, { "type": "literal", "value": "_3_Success" }] }, "args": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView5", "source": "object" } } }
                                                                                                                          }),
                                                                                                                          contents: [
                                                                                                                            /* @__PURE__ */ React.createElement(
                                                                                                                              $Image,
                                                                                                                              {
                                                                                                                                key: "p.UnitTesting.SNIP_UnitTest_Status.image2.280",
                                                                                                                                $widgetId: "p.UnitTesting.SNIP_UnitTest_Status.image2.280",
                                                                                                                                datasource: "image",
                                                                                                                                imageObject: WebStaticImageProperty({
                                                                                                                                  "image": { "uri": "img/UnitTesting$Images$Success.png" }
                                                                                                                                }),
                                                                                                                                imageUrl: ExpressionProperty({
                                                                                                                                  "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                }),
                                                                                                                                isBackgroundImage: false,
                                                                                                                                onClickType: "action",
                                                                                                                                alternativeText: ExpressionProperty({
                                                                                                                                  "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                }),
                                                                                                                                widthUnit: "auto",
                                                                                                                                width: 100,
                                                                                                                                heightUnit: "auto",
                                                                                                                                height: 100,
                                                                                                                                iconSize: 14,
                                                                                                                                displayAs: "fullImage",
                                                                                                                                responsive: true,
                                                                                                                                minHeightUnit: "none",
                                                                                                                                minHeight: 0,
                                                                                                                                maxHeightUnit: "none",
                                                                                                                                maxHeight: 0,
                                                                                                                                class: "mx-name-image2 mx-unit-test-icon"
                                                                                                                              }
                                                                                                                            )
                                                                                                                          ]
                                                                                                                        }
                                                                                                                      )
                                                                                                                    ],
                                                                                                                    ariaHidden: false
                                                                                                                  }
                                                                                                                )
                                                                                                              ]
                                                                                                            }
                                                                                                          ),
                                                                                                          /* @__PURE__ */ React.createElement(
                                                                                                            $Fragment,
                                                                                                            {
                                                                                                              key: "p.UnitTesting.SNIP_UnitTest_Result.snippetCall2",
                                                                                                              $widgetId: "p.UnitTesting.SNIP_UnitTest_Result.snippetCall2",
                                                                                                              content: [
                                                                                                                /* @__PURE__ */ React.createElement(
                                                                                                                  $Container,
                                                                                                                  {
                                                                                                                    key: "p.UnitTesting.SNIP_UnitTest_Type.container1.283",
                                                                                                                    $widgetId: "p.UnitTesting.SNIP_UnitTest_Type.container1.283",
                                                                                                                    class: "mx-name-container1",
                                                                                                                    renderMode: "div",
                                                                                                                    content: [
                                                                                                                      /* @__PURE__ */ React.createElement(
                                                                                                                        $ConditionalVisibilityWrapper,
                                                                                                                        {
                                                                                                                          key: "p.UnitTesting.SNIP_UnitTest_Type.image1$visibility.284",
                                                                                                                          $widgetId: "p.UnitTesting.SNIP_UnitTest_Type.image1$visibility.284",
                                                                                                                          visible: ExpressionProperty({
                                                                                                                            "expression": { "expr": { "type": "variable", "variable": "UnitTest", "path": "IsMf" }, "args": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView5", "source": "object" } } }
                                                                                                                          }),
                                                                                                                          contents: [
                                                                                                                            /* @__PURE__ */ React.createElement(
                                                                                                                              $Image,
                                                                                                                              {
                                                                                                                                key: "p.UnitTesting.SNIP_UnitTest_Type.image1.284",
                                                                                                                                $widgetId: "p.UnitTesting.SNIP_UnitTest_Type.image1.284",
                                                                                                                                datasource: "image",
                                                                                                                                imageObject: WebStaticImageProperty({
                                                                                                                                  "image": { "uri": "img/UnitTesting$Images$Microflow.png" }
                                                                                                                                }),
                                                                                                                                imageUrl: ExpressionProperty({
                                                                                                                                  "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                }),
                                                                                                                                isBackgroundImage: false,
                                                                                                                                onClickType: "action",
                                                                                                                                alternativeText: ExpressionProperty({
                                                                                                                                  "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                }),
                                                                                                                                widthUnit: "auto",
                                                                                                                                width: 100,
                                                                                                                                heightUnit: "auto",
                                                                                                                                height: 100,
                                                                                                                                iconSize: 14,
                                                                                                                                displayAs: "fullImage",
                                                                                                                                responsive: true,
                                                                                                                                minHeightUnit: "none",
                                                                                                                                minHeight: 0,
                                                                                                                                maxHeightUnit: "none",
                                                                                                                                maxHeight: 0,
                                                                                                                                class: "mx-name-image1 mx-unit-test-icon"
                                                                                                                              }
                                                                                                                            )
                                                                                                                          ]
                                                                                                                        }
                                                                                                                      ),
                                                                                                                      /* @__PURE__ */ React.createElement(
                                                                                                                        $ConditionalVisibilityWrapper,
                                                                                                                        {
                                                                                                                          key: "p.UnitTesting.SNIP_UnitTest_Type.image3$visibility.285",
                                                                                                                          $widgetId: "p.UnitTesting.SNIP_UnitTest_Type.image3$visibility.285",
                                                                                                                          visible: ExpressionProperty({
                                                                                                                            "expression": { "expr": { "type": "function", "name": "not", "parameters": [{ "type": "variable", "variable": "UnitTest", "path": "IsMf" }] }, "args": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView5", "source": "object" } } }
                                                                                                                          }),
                                                                                                                          contents: [
                                                                                                                            /* @__PURE__ */ React.createElement(
                                                                                                                              $Image,
                                                                                                                              {
                                                                                                                                key: "p.UnitTesting.SNIP_UnitTest_Type.image3.285",
                                                                                                                                $widgetId: "p.UnitTesting.SNIP_UnitTest_Type.image3.285",
                                                                                                                                datasource: "image",
                                                                                                                                imageObject: WebStaticImageProperty({
                                                                                                                                  "image": { "uri": "img/UnitTesting$Images$Java.png" }
                                                                                                                                }),
                                                                                                                                imageUrl: ExpressionProperty({
                                                                                                                                  "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                }),
                                                                                                                                isBackgroundImage: false,
                                                                                                                                onClickType: "action",
                                                                                                                                alternativeText: ExpressionProperty({
                                                                                                                                  "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                }),
                                                                                                                                widthUnit: "auto",
                                                                                                                                width: 100,
                                                                                                                                heightUnit: "auto",
                                                                                                                                height: 100,
                                                                                                                                iconSize: 14,
                                                                                                                                displayAs: "fullImage",
                                                                                                                                responsive: true,
                                                                                                                                minHeightUnit: "none",
                                                                                                                                minHeight: 0,
                                                                                                                                maxHeightUnit: "none",
                                                                                                                                maxHeight: 0,
                                                                                                                                class: "mx-name-image3 mx-unit-test-icon"
                                                                                                                              }
                                                                                                                            )
                                                                                                                          ]
                                                                                                                        }
                                                                                                                      )
                                                                                                                    ],
                                                                                                                    ariaHidden: false
                                                                                                                  }
                                                                                                                )
                                                                                                              ]
                                                                                                            }
                                                                                                          ),
                                                                                                          /* @__PURE__ */ React.createElement(
                                                                                                            $Container,
                                                                                                            {
                                                                                                              key: "p.UnitTesting.SNIP_UnitTest_Result.container31",
                                                                                                              $widgetId: "p.UnitTesting.SNIP_UnitTest_Result.container31",
                                                                                                              class: "mx-name-container31 spacing-outer-left",
                                                                                                              renderMode: "div",
                                                                                                              content: [
                                                                                                                /* @__PURE__ */ React.createElement(
                                                                                                                  $Text,
                                                                                                                  {
                                                                                                                    key: "p.UnitTesting.SNIP_UnitTest_Result.text12",
                                                                                                                    $widgetId: "p.UnitTesting.SNIP_UnitTest_Result.text12",
                                                                                                                    class: "mx-name-text12 text-semibold spacing-outer-bottom-none",
                                                                                                                    caption: ExpressionProperty({
                                                                                                                      "expression": { "expr": { "type": "variable", "variable": "UnitTest", "path": "DisplayName" }, "args": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView5", "source": "object" } } }
                                                                                                                    }),
                                                                                                                    renderMode: "p"
                                                                                                                  }
                                                                                                                ),
                                                                                                                /* @__PURE__ */ React.createElement(
                                                                                                                  $ConditionalVisibilityWrapper,
                                                                                                                  {
                                                                                                                    key: "p.UnitTesting.SNIP_UnitTest_Result.text42$visibility",
                                                                                                                    $widgetId: "p.UnitTesting.SNIP_UnitTest_Result.text42$visibility",
                                                                                                                    visible: ExpressionProperty({
                                                                                                                      "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "UnitTest", "path": "Result" }, { "type": "literal", "value": null }] }, "args": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView5", "source": "object" } } }
                                                                                                                    }),
                                                                                                                    contents: [
                                                                                                                      /* @__PURE__ */ React.createElement(
                                                                                                                        $Text,
                                                                                                                        {
                                                                                                                          key: "p.UnitTesting.SNIP_UnitTest_Result.text42",
                                                                                                                          $widgetId: "p.UnitTesting.SNIP_UnitTest_Result.text42",
                                                                                                                          class: "mx-name-text42 text-detail",
                                                                                                                          caption: ExpressionProperty({
                                                                                                                            "expression": { "expr": { "type": "literal", "value": "Didn't run yet" }, "args": {} }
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
                                                                                                                    key: "p.UnitTesting.SNIP_UnitTest_Result.text41$visibility",
                                                                                                                    $widgetId: "p.UnitTesting.SNIP_UnitTest_Result.text41$visibility",
                                                                                                                    visible: ExpressionProperty({
                                                                                                                      "expression": { "expr": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "UnitTest", "path": "Result" }, { "type": "literal", "value": "_2_Failed" }] }, "then": { "type": "literal", "value": true }, "else": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "UnitTest", "path": "Result" }, { "type": "literal", "value": "_3_Success" }] } }, "args": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView5", "source": "object" } } }
                                                                                                                    }),
                                                                                                                    contents: [
                                                                                                                      /* @__PURE__ */ React.createElement(
                                                                                                                        $Text,
                                                                                                                        {
                                                                                                                          key: "p.UnitTesting.SNIP_UnitTest_Result.text41",
                                                                                                                          $widgetId: "p.UnitTesting.SNIP_UnitTest_Result.text41",
                                                                                                                          class: "mx-name-text41 text-detail",
                                                                                                                          caption: ExpressionProperty({
                                                                                                                            "expression": { "expr": { "type": "function", "name": "+", "parameters": [{ "type": "literal", "value": "Completed test in " }, { "type": "variable", "variable": "UnitTest", "path": "ReadableTime" }] }, "args": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView5", "source": "object" } } }
                                                                                                                          }),
                                                                                                                          renderMode: "span"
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
                                                                                                        ariaHidden: false
                                                                                                      }
                                                                                                    )
                                                                                                  ]
                                                                                                }
                                                                                              ),
                                                                                              /* @__PURE__ */ React.createElement(
                                                                                                $Div,
                                                                                                {
                                                                                                  key: "p.UnitTesting.UnitTestOverviewForm.layoutGrid1$row0$column1.296",
                                                                                                  $widgetId: "p.UnitTesting.UnitTestOverviewForm.layoutGrid1$row0$column1.296",
                                                                                                  class: "col-lg-auto col-md-auto col-auto",
                                                                                                  content: [
                                                                                                    /* @__PURE__ */ React.createElement(
                                                                                                      $Container,
                                                                                                      {
                                                                                                        key: "p.UnitTesting.SNIP_UnitTest_Result.container1",
                                                                                                        $widgetId: "p.UnitTesting.SNIP_UnitTest_Result.container1",
                                                                                                        class: "mx-name-container1 mx-unit-test-details-button-container mx-unit-test-button-container-gap",
                                                                                                        renderMode: "div",
                                                                                                        content: [
                                                                                                          /* @__PURE__ */ React.createElement(
                                                                                                            $ConditionalVisibilityWrapper,
                                                                                                            {
                                                                                                              key: "p.UnitTesting.SNIP_UnitTest_Result.actionButton3$visibility",
                                                                                                              $widgetId: "p.UnitTesting.SNIP_UnitTest_Result.actionButton3$visibility",
                                                                                                              visible: ExpressionProperty({
                                                                                                                "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [{ "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" }] }, "args": {} }
                                                                                                              }),
                                                                                                              contents: [
                                                                                                                /* @__PURE__ */ React.createElement(
                                                                                                                  $ActionButton,
                                                                                                                  {
                                                                                                                    key: "p.UnitTesting.SNIP_UnitTest_Result.actionButton3",
                                                                                                                    $widgetId: "p.UnitTesting.SNIP_UnitTest_Result.actionButton3",
                                                                                                                    buttonId: "p.UnitTesting.SNIP_UnitTest_Result.actionButton3",
                                                                                                                    class: DynamicClassProperty({
                                                                                                                      "staticClasses": "mx-name-actionButton3",
                                                                                                                      "dynamicClasses": { "expr": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "UnitTestView", "path": "IsEnabled" }, { "type": "literal", "value": false }] }, "then": { "type": "literal", "value": "disabled" }, "else": { "type": "literal", "value": "" } }, "args": { "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                                                    }),
                                                                                                                    renderType: "button",
                                                                                                                    buttonClass: "btn-primary",
                                                                                                                    caption: ExpressionProperty({
                                                                                                                      "expression": { "expr": { "type": "literal", "value": "Run" }, "args": {} }
                                                                                                                    }),
                                                                                                                    tooltip: TextProperty({
                                                                                                                      "value": ""
                                                                                                                    }),
                                                                                                                    icon: WebIconProperty({
                                                                                                                      "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-controls-play" }
                                                                                                                    }),
                                                                                                                    action: ActionProperty({
                                                                                                                      "action": { "type": "callMicroflow", "argMap": { "UnitTestRun": { "widget": "p.UnitTesting.UnitTestOverview.listView5", "source": "object" }, "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "0Vf7rsr/T1Kg/D022Wj+xA", "validate": "view", "allowedRoles": ["Administrator", "User"] }, "disabledDuringExecution": true },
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
                                                                                                              key: "p.UnitTesting.SNIP_UnitTest_Result.actionButton1$visibility",
                                                                                                              $widgetId: "p.UnitTesting.SNIP_UnitTest_Result.actionButton1$visibility",
                                                                                                              visible: ExpressionProperty({
                                                                                                                "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [{ "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" }] }, "args": {} }
                                                                                                              }),
                                                                                                              contents: [
                                                                                                                /* @__PURE__ */ React.createElement(
                                                                                                                  $ActionButton,
                                                                                                                  {
                                                                                                                    key: "p.UnitTesting.SNIP_UnitTest_Result.actionButton1",
                                                                                                                    $widgetId: "p.UnitTesting.SNIP_UnitTest_Result.actionButton1",
                                                                                                                    buttonId: "p.UnitTesting.SNIP_UnitTest_Result.actionButton1",
                                                                                                                    class: DynamicClassProperty({
                                                                                                                      "staticClasses": "mx-name-actionButton1 btn-bordered btn-primary",
                                                                                                                      "dynamicClasses": { "expr": { "type": "conditional", "condition": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "UnitTest", "path": "Result" }, { "type": "literal", "value": null }] }, "then": { "type": "literal", "value": true }, "else": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "UnitTest", "path": "Result" }, { "type": "literal", "value": "_1_Running" }] } }, "then": { "type": "literal", "value": "disabled" }, "else": { "type": "literal", "value": "" } }, "args": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView5", "source": "object" } } }
                                                                                                                    }),
                                                                                                                    renderType: "button",
                                                                                                                    buttonClass: "btn-default",
                                                                                                                    caption: ExpressionProperty({
                                                                                                                      "expression": { "expr": { "type": "literal", "value": "Reset" }, "args": {} }
                                                                                                                    }),
                                                                                                                    tooltip: TextProperty({
                                                                                                                      "value": ""
                                                                                                                    }),
                                                                                                                    icon: WebIconProperty({
                                                                                                                      "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-repeat" }
                                                                                                                    }),
                                                                                                                    action: ActionProperty({
                                                                                                                      "action": { "type": "callMicroflow", "argMap": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView5", "source": "object" }, "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "1oFPzkYhWVyF/2OucT6emw", "validate": "view", "allowedRoles": ["Administrator", "User"] }, "disabledDuringExecution": true },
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
                                                                                                              key: "p.UnitTesting.SNIP_UnitTest_Result.actionButton4$visibility",
                                                                                                              $widgetId: "p.UnitTesting.SNIP_UnitTest_Result.actionButton4$visibility",
                                                                                                              visible: ExpressionProperty({
                                                                                                                "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [{ "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" }] }, "args": {} }
                                                                                                              }),
                                                                                                              contents: [
                                                                                                                /* @__PURE__ */ React.createElement(
                                                                                                                  $ActionButton,
                                                                                                                  {
                                                                                                                    key: "p.UnitTesting.SNIP_UnitTest_Result.actionButton4",
                                                                                                                    $widgetId: "p.UnitTesting.SNIP_UnitTest_Result.actionButton4",
                                                                                                                    buttonId: "p.UnitTesting.SNIP_UnitTest_Result.actionButton4",
                                                                                                                    class: "mx-name-actionButton4 btn-bordered btn-primary",
                                                                                                                    renderType: "button",
                                                                                                                    buttonClass: "btn-default",
                                                                                                                    caption: ExpressionProperty({
                                                                                                                      "expression": { "expr": { "type": "literal", "value": "Details" }, "args": {} }
                                                                                                                    }),
                                                                                                                    tooltip: TextProperty({
                                                                                                                      "value": ""
                                                                                                                    }),
                                                                                                                    action: ActionProperty({
                                                                                                                      "action": { "type": "callMicroflow", "argMap": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.listView5", "source": "object" }, "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "zvpgCUCRI1KCrnW6n6TEaQ", "validate": "view", "allowedRoles": ["Administrator", "User"] }, "disabledDuringExecution": true },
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
                                                                          ]
                                                                        }),
                                                                        pageSize: 1e3
                                                                      }
                                                                    )
                                                                  ],
                                                                  hideFooter: false
                                                                }
                                                              )
                                                            ]
                                                          }
                                                        ),
                                                        /* @__PURE__ */ React.createElement(
                                                          $ConditionalVisibilityWrapper,
                                                          {
                                                            key: "p.UnitTesting.UnitTestOverview.dataView1$visibility",
                                                            $widgetId: "p.UnitTesting.UnitTestOverview.dataView1$visibility",
                                                            visible: ExpressionProperty({
                                                              "expression": { "expr": { "type": "function", "name": "!=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "UnitTesting.UnitTestView_UnitTest" }, { "type": "literal", "value": null }] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                            }),
                                                            contents: [
                                                              /* @__PURE__ */ React.createElement(
                                                                $DataView,
                                                                {
                                                                  key: "p.UnitTesting.UnitTestOverview.dataView1",
                                                                  $widgetId: "p.UnitTesting.UnitTestOverview.dataView1",
                                                                  class: "mx-name-dataView1 form-vertical",
                                                                  object: AssociationObjectProperty({
                                                                    "dataSourceId": "p.305",
                                                                    "scope": "p.UnitTesting.UnitTestOverview.unitTestView",
                                                                    "editable": true,
                                                                    "path": "UnitTesting.UnitTestView_UnitTest/UnitTesting.UnitTest",
                                                                    "operationId": "itBh2OQ5qVOOVyXpAARATA"
                                                                  }),
                                                                  emptyMessage: TextProperty({
                                                                    "value": ""
                                                                  }),
                                                                  body: [
                                                                    /* @__PURE__ */ React.createElement(
                                                                      $Div,
                                                                      {
                                                                        key: "p.UnitTesting.UnitTestOverview.layoutGrid6",
                                                                        $widgetId: "p.UnitTesting.UnitTestOverview.layoutGrid6",
                                                                        class: "mx-name-layoutGrid6 mx-layoutgrid mx-layoutgrid-fluid",
                                                                        content: [
                                                                          /* @__PURE__ */ React.createElement(
                                                                            $Div,
                                                                            {
                                                                              key: "p.UnitTesting.UnitTestOverviewForm.layoutGrid6$row0",
                                                                              $widgetId: "p.UnitTesting.UnitTestOverviewForm.layoutGrid6$row0",
                                                                              class: "row",
                                                                              content: [
                                                                                /* @__PURE__ */ React.createElement(
                                                                                  $Div,
                                                                                  {
                                                                                    key: "p.UnitTesting.UnitTestOverviewForm.layoutGrid6$row0$column0",
                                                                                    $widgetId: "p.UnitTesting.UnitTestOverviewForm.layoutGrid6$row0$column0",
                                                                                    class: "col-lg col-md col",
                                                                                    content: [
                                                                                      /* @__PURE__ */ React.createElement(
                                                                                        $Container,
                                                                                        {
                                                                                          key: "p.UnitTesting.UnitTestOverview.container4",
                                                                                          $widgetId: "p.UnitTesting.UnitTestOverview.container4",
                                                                                          class: "mx-name-container4",
                                                                                          renderMode: "div",
                                                                                          content: [
                                                                                            /* @__PURE__ */ React.createElement(
                                                                                              $ConditionalVisibilityWrapper,
                                                                                              {
                                                                                                key: "p.UnitTesting.UnitTestOverview.actionButton4$visibility",
                                                                                                $widgetId: "p.UnitTesting.UnitTestOverview.actionButton4$visibility",
                                                                                                visible: ExpressionProperty({
                                                                                                  "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [{ "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" }] }, "args": {} }
                                                                                                }),
                                                                                                contents: [
                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                    $ActionButton,
                                                                                                    {
                                                                                                      key: "p.UnitTesting.UnitTestOverview.actionButton4",
                                                                                                      $widgetId: "p.UnitTesting.UnitTestOverview.actionButton4",
                                                                                                      buttonId: "p.UnitTesting.UnitTestOverview.actionButton4",
                                                                                                      class: "mx-name-actionButton4",
                                                                                                      renderType: "link",
                                                                                                      role: "button",
                                                                                                      buttonClass: "btn-default",
                                                                                                      caption: ExpressionProperty({
                                                                                                        "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "UnitTesting.UnitTest_TestSuite/UnitTesting.TestSuite/Module" }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                      }),
                                                                                                      tooltip: TextProperty({
                                                                                                        "value": ""
                                                                                                      }),
                                                                                                      icon: WebIconProperty({
                                                                                                        "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-chevron-left" }
                                                                                                      }),
                                                                                                      action: ActionProperty({
                                                                                                        "action": { "type": "callMicroflow", "argMap": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" }, "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "WHJuMiCVW1qi7LnAPc3nAQ", "validate": "view", "allowedRoles": ["Administrator", "User"] }, "disabledDuringExecution": true },
                                                                                                        "abortOnServerValidation": true
                                                                                                      })
                                                                                                    }
                                                                                                  )
                                                                                                ]
                                                                                              }
                                                                                            ),
                                                                                            /* @__PURE__ */ React.createElement(
                                                                                              $Text,
                                                                                              {
                                                                                                key: "p.UnitTesting.UnitTestOverview.text10",
                                                                                                $widgetId: "p.UnitTesting.UnitTestOverview.text10",
                                                                                                class: "mx-name-text10 mx-unit-test-header spacing-outer-top",
                                                                                                caption: ExpressionProperty({
                                                                                                  "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "DisplayName" }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                }),
                                                                                                renderMode: "h2"
                                                                                              }
                                                                                            ),
                                                                                            /* @__PURE__ */ React.createElement(
                                                                                              $ConditionalVisibilityWrapper,
                                                                                              {
                                                                                                key: "p.UnitTesting.UnitTestOverview.text42$visibility",
                                                                                                $widgetId: "p.UnitTesting.UnitTestOverview.text42$visibility",
                                                                                                visible: ExpressionProperty({
                                                                                                  "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": null }] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                }),
                                                                                                contents: [
                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                    $Text,
                                                                                                    {
                                                                                                      key: "p.UnitTesting.UnitTestOverview.text42",
                                                                                                      $widgetId: "p.UnitTesting.UnitTestOverview.text42",
                                                                                                      class: "mx-name-text42 text-detail",
                                                                                                      caption: ExpressionProperty({
                                                                                                        "expression": { "expr": { "type": "literal", "value": "Didn't run yet" }, "args": {} }
                                                                                                      }),
                                                                                                      renderMode: "p"
                                                                                                    }
                                                                                                  )
                                                                                                ]
                                                                                              }
                                                                                            ),
                                                                                            /* @__PURE__ */ React.createElement(
                                                                                              $ConditionalVisibilityWrapper,
                                                                                              {
                                                                                                key: "p.UnitTesting.UnitTestOverview.text41$visibility",
                                                                                                $widgetId: "p.UnitTesting.UnitTestOverview.text41$visibility",
                                                                                                visible: ExpressionProperty({
                                                                                                  "expression": { "expr": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": "_2_Failed" }] }, "then": { "type": "literal", "value": true }, "else": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": "_3_Success" }] } }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                }),
                                                                                                contents: [
                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                    $Text,
                                                                                                    {
                                                                                                      key: "p.UnitTesting.UnitTestOverview.text41",
                                                                                                      $widgetId: "p.UnitTesting.UnitTestOverview.text41",
                                                                                                      class: "mx-name-text41 text-detail",
                                                                                                      caption: ExpressionProperty({
                                                                                                        "expression": { "expr": { "type": "function", "name": "+", "parameters": [{ "type": "literal", "value": "Completed test in " }, { "type": "variable", "variable": "currentObject", "path": "ReadableTime" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                      }),
                                                                                                      renderMode: "p"
                                                                                                    }
                                                                                                  )
                                                                                                ]
                                                                                              }
                                                                                            ),
                                                                                            /* @__PURE__ */ React.createElement(
                                                                                              $ConditionalVisibilityWrapper,
                                                                                              {
                                                                                                key: "p.UnitTesting.UnitTestOverview.text9$visibility",
                                                                                                $widgetId: "p.UnitTesting.UnitTestOverview.text9$visibility",
                                                                                                visible: ExpressionProperty({
                                                                                                  "expression": { "expr": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": "_2_Failed" }] }, "then": { "type": "literal", "value": true }, "else": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": "_3_Success" }] } }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                }),
                                                                                                contents: [
                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                    $Text,
                                                                                                    {
                                                                                                      key: "p.UnitTesting.UnitTestOverview.text9",
                                                                                                      $widgetId: "p.UnitTesting.UnitTestOverview.text9",
                                                                                                      class: "mx-name-text9 text-detail",
                                                                                                      caption: ExpressionProperty({
                                                                                                        "expression": { "expr": { "type": "function", "name": "+", "parameters": [{ "type": "literal", "value": "Last run was at " }, { "type": "function", "name": "_format", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "LastRun" }, { "type": "literal", "value": '{"type":"custom","pattern":"hh:mm aa, dd MMMM YYYY"}' }] }] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                      }),
                                                                                                      renderMode: "span"
                                                                                                    }
                                                                                                  )
                                                                                                ]
                                                                                              }
                                                                                            )
                                                                                          ],
                                                                                          ariaHidden: false
                                                                                        }
                                                                                      )
                                                                                    ]
                                                                                  }
                                                                                ),
                                                                                /* @__PURE__ */ React.createElement(
                                                                                  $Div,
                                                                                  {
                                                                                    key: "p.UnitTesting.UnitTestOverviewForm.layoutGrid6$row0$column1",
                                                                                    $widgetId: "p.UnitTesting.UnitTestOverviewForm.layoutGrid6$row0$column1",
                                                                                    class: "col-lg-auto col-md-auto col-auto",
                                                                                    content: [
                                                                                      /* @__PURE__ */ React.createElement(
                                                                                        $Container,
                                                                                        {
                                                                                          key: "p.UnitTesting.UnitTestOverview.container14",
                                                                                          $widgetId: "p.UnitTesting.UnitTestOverview.container14",
                                                                                          class: "mx-name-container14 mx-unit-test-button-container-gap spacing-outer-top-medium row-right",
                                                                                          renderMode: "div",
                                                                                          content: [
                                                                                            /* @__PURE__ */ React.createElement(
                                                                                              $ConditionalVisibilityWrapper,
                                                                                              {
                                                                                                key: "p.UnitTesting.UnitTestOverview.actionButton3$visibility",
                                                                                                $widgetId: "p.UnitTesting.UnitTestOverview.actionButton3$visibility",
                                                                                                visible: ExpressionProperty({
                                                                                                  "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [{ "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" }] }, "args": {} }
                                                                                                }),
                                                                                                contents: [
                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                    $ActionButton,
                                                                                                    {
                                                                                                      key: "p.UnitTesting.UnitTestOverview.actionButton3",
                                                                                                      $widgetId: "p.UnitTesting.UnitTestOverview.actionButton3",
                                                                                                      buttonId: "p.UnitTesting.UnitTestOverview.actionButton3",
                                                                                                      class: DynamicClassProperty({
                                                                                                        "staticClasses": "mx-name-actionButton3",
                                                                                                        "dynamicClasses": { "expr": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "unitTestView", "path": "IsEnabled" }, { "type": "literal", "value": false }] }, "then": { "type": "literal", "value": "disabled" }, "else": { "type": "literal", "value": "" } }, "args": { "unitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } } }
                                                                                                      }),
                                                                                                      renderType: "button",
                                                                                                      buttonClass: "btn-primary",
                                                                                                      caption: ExpressionProperty({
                                                                                                        "expression": { "expr": { "type": "literal", "value": "Run test" }, "args": {} }
                                                                                                      }),
                                                                                                      tooltip: TextProperty({
                                                                                                        "value": ""
                                                                                                      }),
                                                                                                      icon: WebIconProperty({
                                                                                                        "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-controls-play" }
                                                                                                      }),
                                                                                                      action: ActionProperty({
                                                                                                        "action": { "type": "callMicroflow", "argMap": { "UnitTestRun": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" }, "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "0Vf7rsr/T1Kg/D022Wj+xA", "validate": "view", "allowedRoles": ["Administrator", "User"] }, "disabledDuringExecution": true },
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
                                                                                                key: "p.UnitTesting.UnitTestOverview.actionButton10$visibility",
                                                                                                $widgetId: "p.UnitTesting.UnitTestOverview.actionButton10$visibility",
                                                                                                visible: ExpressionProperty({
                                                                                                  "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [{ "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" }] }, "args": {} }
                                                                                                }),
                                                                                                contents: [
                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                    $ActionButton,
                                                                                                    {
                                                                                                      key: "p.UnitTesting.UnitTestOverview.actionButton10",
                                                                                                      $widgetId: "p.UnitTesting.UnitTestOverview.actionButton10",
                                                                                                      buttonId: "p.UnitTesting.UnitTestOverview.actionButton10",
                                                                                                      class: DynamicClassProperty({
                                                                                                        "staticClasses": "mx-name-actionButton10 btn-bordered btn-primary",
                                                                                                        "dynamicClasses": { "expr": { "type": "conditional", "condition": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": null }] }, "then": { "type": "literal", "value": true }, "else": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": "_1_Running" }] } }, "then": { "type": "literal", "value": "disabled" }, "else": { "type": "literal", "value": "" } }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                      }),
                                                                                                      renderType: "button",
                                                                                                      buttonClass: "btn-default",
                                                                                                      caption: ExpressionProperty({
                                                                                                        "expression": { "expr": { "type": "literal", "value": "Reset test" }, "args": {} }
                                                                                                      }),
                                                                                                      tooltip: TextProperty({
                                                                                                        "value": ""
                                                                                                      }),
                                                                                                      icon: WebIconProperty({
                                                                                                        "icon": { "type": "icon", "iconClass": "mx-icon-lined mx-icon-repeat" }
                                                                                                      }),
                                                                                                      action: ActionProperty({
                                                                                                        "action": { "type": "callMicroflow", "argMap": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" }, "UnitTestView": { "widget": "p.UnitTesting.UnitTestOverview.unitTestView", "source": "object" } }, "config": { "operationId": "1oFPzkYhWVyF/2OucT6emw", "validate": "view", "allowedRoles": ["Administrator", "User"] }, "disabledDuringExecution": true },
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
                                                                                    ]
                                                                                  }
                                                                                )
                                                                              ]
                                                                            }
                                                                          )
                                                                        ]
                                                                      }
                                                                    ),
                                                                    /* @__PURE__ */ React.createElement(
                                                                      $ConditionalVisibilityWrapper,
                                                                      {
                                                                        key: "p.UnitTesting.UnitTestOverview.container30$visibility",
                                                                        $widgetId: "p.UnitTesting.UnitTestOverview.container30$visibility",
                                                                        visible: ExpressionProperty({
                                                                          "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": "_3_Success" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                        }),
                                                                        contents: [
                                                                          /* @__PURE__ */ React.createElement(
                                                                            $Container,
                                                                            {
                                                                              key: "p.UnitTesting.UnitTestOverview.container30",
                                                                              $widgetId: "p.UnitTesting.UnitTestOverview.container30",
                                                                              class: "mx-name-container30 spacing-outer-top-large",
                                                                              renderMode: "div",
                                                                              content: [
                                                                                /* @__PURE__ */ React.createElement(
                                                                                  $Container,
                                                                                  {
                                                                                    key: "p.UnitTesting.UnitTestOverview.container31",
                                                                                    $widgetId: "p.UnitTesting.UnitTestOverview.container31",
                                                                                    class: "mx-name-container31 alert alert-success spacing-inner-top-medium spacing-inner-bottom-medium spacing-inner-left-medium spacing-inner-right-medium",
                                                                                    renderMode: "div",
                                                                                    content: [
                                                                                      /* @__PURE__ */ React.createElement(
                                                                                        $Div,
                                                                                        {
                                                                                          key: "p.UnitTesting.UnitTestOverview.layoutGrid8",
                                                                                          $widgetId: "p.UnitTesting.UnitTestOverview.layoutGrid8",
                                                                                          class: "mx-name-layoutGrid8 mx-layoutgrid mx-layoutgrid-fluid",
                                                                                          content: [
                                                                                            /* @__PURE__ */ React.createElement(
                                                                                              $Div,
                                                                                              {
                                                                                                key: "p.UnitTesting.UnitTestOverviewForm.layoutGrid8$row0",
                                                                                                $widgetId: "p.UnitTesting.UnitTestOverviewForm.layoutGrid8$row0",
                                                                                                class: "row",
                                                                                                content: [
                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                    $Div,
                                                                                                    {
                                                                                                      key: "p.UnitTesting.UnitTestOverviewForm.layoutGrid8$row0$column0",
                                                                                                      $widgetId: "p.UnitTesting.UnitTestOverviewForm.layoutGrid8$row0$column0",
                                                                                                      class: "col-lg col-md col align-self-center",
                                                                                                      content: [
                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                          $Container,
                                                                                                          {
                                                                                                            key: "p.UnitTesting.UnitTestOverview.container42",
                                                                                                            $widgetId: "p.UnitTesting.UnitTestOverview.container42",
                                                                                                            class: "mx-name-container42 row-left",
                                                                                                            renderMode: "div",
                                                                                                            content: [
                                                                                                              /* @__PURE__ */ React.createElement(
                                                                                                                $Image,
                                                                                                                {
                                                                                                                  key: "p.UnitTesting.UnitTestOverview.image8",
                                                                                                                  $widgetId: "p.UnitTesting.UnitTestOverview.image8",
                                                                                                                  datasource: "image",
                                                                                                                  imageObject: WebStaticImageProperty({
                                                                                                                    "image": { "uri": "img/UnitTesting$Images$Success.png" }
                                                                                                                  }),
                                                                                                                  imageUrl: ExpressionProperty({
                                                                                                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                  }),
                                                                                                                  isBackgroundImage: false,
                                                                                                                  onClickType: "action",
                                                                                                                  alternativeText: ExpressionProperty({
                                                                                                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                  }),
                                                                                                                  widthUnit: "auto",
                                                                                                                  width: 100,
                                                                                                                  heightUnit: "auto",
                                                                                                                  height: 100,
                                                                                                                  iconSize: 14,
                                                                                                                  displayAs: "fullImage",
                                                                                                                  responsive: true,
                                                                                                                  minHeightUnit: "none",
                                                                                                                  minHeight: 0,
                                                                                                                  maxHeightUnit: "none",
                                                                                                                  maxHeight: 0,
                                                                                                                  class: "mx-name-image8 mx-unit-test-icon-large"
                                                                                                                }
                                                                                                              ),
                                                                                                              /* @__PURE__ */ React.createElement(
                                                                                                                $Container,
                                                                                                                {
                                                                                                                  key: "p.UnitTesting.UnitTestOverview.container53",
                                                                                                                  $widgetId: "p.UnitTesting.UnitTestOverview.container53",
                                                                                                                  class: "mx-name-container53 spacing-outer-left col-left",
                                                                                                                  renderMode: "div",
                                                                                                                  content: [
                                                                                                                    /* @__PURE__ */ React.createElement(
                                                                                                                      $Text,
                                                                                                                      {
                                                                                                                        key: "p.UnitTesting.UnitTestOverview.text57",
                                                                                                                        $widgetId: "p.UnitTesting.UnitTestOverview.text57",
                                                                                                                        class: "mx-name-text57 alert-title text-bold spacing-outer-bottom-none",
                                                                                                                        caption: ExpressionProperty({
                                                                                                                          "expression": { "expr": { "type": "literal", "value": "Test passed" }, "args": {} }
                                                                                                                        }),
                                                                                                                        renderMode: "h5"
                                                                                                                      }
                                                                                                                    ),
                                                                                                                    /* @__PURE__ */ React.createElement(
                                                                                                                      $Text,
                                                                                                                      {
                                                                                                                        key: "p.UnitTesting.UnitTestOverview.text62",
                                                                                                                        $widgetId: "p.UnitTesting.UnitTestOverview.text62",
                                                                                                                        class: "mx-name-text62 alert-description spacing-outer-bottom-none",
                                                                                                                        caption: ExpressionProperty({
                                                                                                                          "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "ResultMessage" }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                                        }),
                                                                                                                        renderMode: "p"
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
                                                                                            )
                                                                                          ]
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
                                                                    ),
                                                                    /* @__PURE__ */ React.createElement(
                                                                      $ConditionalVisibilityWrapper,
                                                                      {
                                                                        key: "p.UnitTesting.UnitTestOverview.container33$visibility",
                                                                        $widgetId: "p.UnitTesting.UnitTestOverview.container33$visibility",
                                                                        visible: ExpressionProperty({
                                                                          "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": "_2_Failed" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                        }),
                                                                        contents: [
                                                                          /* @__PURE__ */ React.createElement(
                                                                            $Container,
                                                                            {
                                                                              key: "p.UnitTesting.UnitTestOverview.container33",
                                                                              $widgetId: "p.UnitTesting.UnitTestOverview.container33",
                                                                              class: "mx-name-container33 spacing-outer-top-large",
                                                                              renderMode: "div",
                                                                              content: [
                                                                                /* @__PURE__ */ React.createElement(
                                                                                  $ConditionalVisibilityWrapper,
                                                                                  {
                                                                                    key: "p.UnitTesting.UnitTestOverview.container45$visibility",
                                                                                    $widgetId: "p.UnitTesting.UnitTestOverview.container45$visibility",
                                                                                    visible: ExpressionProperty({
                                                                                      "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "IsMf" }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                    }),
                                                                                    contents: [
                                                                                      /* @__PURE__ */ React.createElement(
                                                                                        $Container,
                                                                                        {
                                                                                          key: "p.UnitTesting.UnitTestOverview.container45",
                                                                                          $widgetId: "p.UnitTesting.UnitTestOverview.container45",
                                                                                          class: "mx-name-container45",
                                                                                          renderMode: "div",
                                                                                          content: [
                                                                                            /* @__PURE__ */ React.createElement(
                                                                                              $Container,
                                                                                              {
                                                                                                key: "p.UnitTesting.UnitTestOverview.container46",
                                                                                                $widgetId: "p.UnitTesting.UnitTestOverview.container46",
                                                                                                class: "mx-name-container46 alert alert-danger spacing-inner-top-medium spacing-inner-bottom-medium spacing-inner-left-medium spacing-inner-right-medium",
                                                                                                renderMode: "div",
                                                                                                content: [
                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                    $Div,
                                                                                                    {
                                                                                                      key: "p.UnitTesting.UnitTestOverview.layoutGrid11",
                                                                                                      $widgetId: "p.UnitTesting.UnitTestOverview.layoutGrid11",
                                                                                                      class: "mx-name-layoutGrid11 mx-layoutgrid mx-layoutgrid-fluid",
                                                                                                      content: [
                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                          $Div,
                                                                                                          {
                                                                                                            key: "p.UnitTesting.UnitTestOverviewForm.layoutGrid11$row0",
                                                                                                            $widgetId: "p.UnitTesting.UnitTestOverviewForm.layoutGrid11$row0",
                                                                                                            class: "row",
                                                                                                            content: [
                                                                                                              /* @__PURE__ */ React.createElement(
                                                                                                                $Div,
                                                                                                                {
                                                                                                                  key: "p.UnitTesting.UnitTestOverviewForm.layoutGrid11$row0$column0",
                                                                                                                  $widgetId: "p.UnitTesting.UnitTestOverviewForm.layoutGrid11$row0$column0",
                                                                                                                  class: "col-lg col-md col align-self-center",
                                                                                                                  content: [
                                                                                                                    /* @__PURE__ */ React.createElement(
                                                                                                                      $Container,
                                                                                                                      {
                                                                                                                        key: "p.UnitTesting.UnitTestOverview.container48",
                                                                                                                        $widgetId: "p.UnitTesting.UnitTestOverview.container48",
                                                                                                                        class: "mx-name-container48 row-left",
                                                                                                                        renderMode: "div",
                                                                                                                        content: [
                                                                                                                          /* @__PURE__ */ React.createElement(
                                                                                                                            $Image,
                                                                                                                            {
                                                                                                                              key: "p.UnitTesting.UnitTestOverview.image9",
                                                                                                                              $widgetId: "p.UnitTesting.UnitTestOverview.image9",
                                                                                                                              datasource: "image",
                                                                                                                              imageObject: WebStaticImageProperty({
                                                                                                                                "image": { "uri": "img/UnitTesting$Images$Failed.png" }
                                                                                                                              }),
                                                                                                                              imageUrl: ExpressionProperty({
                                                                                                                                "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                              }),
                                                                                                                              isBackgroundImage: false,
                                                                                                                              onClickType: "action",
                                                                                                                              alternativeText: ExpressionProperty({
                                                                                                                                "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                              }),
                                                                                                                              widthUnit: "auto",
                                                                                                                              width: 100,
                                                                                                                              heightUnit: "auto",
                                                                                                                              height: 100,
                                                                                                                              iconSize: 14,
                                                                                                                              displayAs: "fullImage",
                                                                                                                              responsive: true,
                                                                                                                              minHeightUnit: "none",
                                                                                                                              minHeight: 0,
                                                                                                                              maxHeightUnit: "none",
                                                                                                                              maxHeight: 0,
                                                                                                                              class: "mx-name-image9 mx-unit-test-icon-large"
                                                                                                                            }
                                                                                                                          ),
                                                                                                                          /* @__PURE__ */ React.createElement(
                                                                                                                            $Container,
                                                                                                                            {
                                                                                                                              key: "p.UnitTesting.UnitTestOverview.container50",
                                                                                                                              $widgetId: "p.UnitTesting.UnitTestOverview.container50",
                                                                                                                              class: "mx-name-container50 spacing-outer-left col-left",
                                                                                                                              renderMode: "div",
                                                                                                                              content: [
                                                                                                                                /* @__PURE__ */ React.createElement(
                                                                                                                                  $Text,
                                                                                                                                  {
                                                                                                                                    key: "p.UnitTesting.UnitTestOverview.text69",
                                                                                                                                    $widgetId: "p.UnitTesting.UnitTestOverview.text69",
                                                                                                                                    class: "mx-name-text69 alert-title text-bold spacing-outer-bottom-none",
                                                                                                                                    caption: ExpressionProperty({
                                                                                                                                      "expression": { "expr": { "type": "literal", "value": "Test failed" }, "args": {} }
                                                                                                                                    }),
                                                                                                                                    renderMode: "h5"
                                                                                                                                  }
                                                                                                                                ),
                                                                                                                                /* @__PURE__ */ React.createElement(
                                                                                                                                  $Text,
                                                                                                                                  {
                                                                                                                                    key: "p.UnitTesting.UnitTestOverview.text68",
                                                                                                                                    $widgetId: "p.UnitTesting.UnitTestOverview.text68",
                                                                                                                                    class: "mx-name-text68 alert-description spacing-outer-bottom-none",
                                                                                                                                    caption: ExpressionProperty({
                                                                                                                                      "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "ResultMessage" }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                                                    }),
                                                                                                                                    renderMode: "p"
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
                                                                                                        )
                                                                                                      ]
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
                                                                                ),
                                                                                /* @__PURE__ */ React.createElement(
                                                                                  $ConditionalVisibilityWrapper,
                                                                                  {
                                                                                    key: "p.UnitTesting.UnitTestOverview.container34$visibility",
                                                                                    $widgetId: "p.UnitTesting.UnitTestOverview.container34$visibility",
                                                                                    visible: ExpressionProperty({
                                                                                      "expression": { "expr": { "type": "function", "name": "not", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "IsMf" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                    }),
                                                                                    contents: [
                                                                                      /* @__PURE__ */ React.createElement(
                                                                                        $Container,
                                                                                        {
                                                                                          key: "p.UnitTesting.UnitTestOverview.container34",
                                                                                          $widgetId: "p.UnitTesting.UnitTestOverview.container34",
                                                                                          class: "mx-name-container34 alert alert-danger spacing-inner-top-none spacing-inner-bottom-none spacing-inner-left-none spacing-inner-right-none",
                                                                                          renderMode: "div",
                                                                                          content: [
                                                                                            /* @__PURE__ */ React.createElement(
                                                                                              $Accordion,
                                                                                              {
                                                                                                key: "p.UnitTesting.UnitTestOverview.accordion4",
                                                                                                $widgetId: "p.UnitTesting.UnitTestOverview.accordion4",
                                                                                                advancedMode: false,
                                                                                                groups: [
                                                                                                  {
                                                                                                    "headerRenderMode": "custom",
                                                                                                    "headerText": ExpressionProperty({
                                                                                                      "expression": { "expr": { "type": "literal", "value": "Header" }, "args": {} }
                                                                                                    }),
                                                                                                    "headerHeading": "headingThree",
                                                                                                    "headerContent": [
                                                                                                      /* @__PURE__ */ React.createElement(
                                                                                                        $Div,
                                                                                                        {
                                                                                                          key: "p.UnitTesting.UnitTestOverview.layoutGrid9",
                                                                                                          $widgetId: "p.UnitTesting.UnitTestOverview.layoutGrid9",
                                                                                                          class: "mx-name-layoutGrid9 mx-layoutgrid mx-layoutgrid-fluid",
                                                                                                          content: [
                                                                                                            /* @__PURE__ */ React.createElement(
                                                                                                              $Div,
                                                                                                              {
                                                                                                                key: "p.UnitTesting.UnitTestOverviewForm.layoutGrid9$row0",
                                                                                                                $widgetId: "p.UnitTesting.UnitTestOverviewForm.layoutGrid9$row0",
                                                                                                                class: "row",
                                                                                                                content: [
                                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                                    $Div,
                                                                                                                    {
                                                                                                                      key: "p.UnitTesting.UnitTestOverviewForm.layoutGrid9$row0$column0",
                                                                                                                      $widgetId: "p.UnitTesting.UnitTestOverviewForm.layoutGrid9$row0$column0",
                                                                                                                      class: "col-lg col-md col align-self-center",
                                                                                                                      content: [
                                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                                          $Container,
                                                                                                                          {
                                                                                                                            key: "p.UnitTesting.UnitTestOverview.container49",
                                                                                                                            $widgetId: "p.UnitTesting.UnitTestOverview.container49",
                                                                                                                            class: "mx-name-container49 row-left",
                                                                                                                            renderMode: "div",
                                                                                                                            content: [
                                                                                                                              /* @__PURE__ */ React.createElement(
                                                                                                                                $Image,
                                                                                                                                {
                                                                                                                                  key: "p.UnitTesting.UnitTestOverview.image11",
                                                                                                                                  $widgetId: "p.UnitTesting.UnitTestOverview.image11",
                                                                                                                                  datasource: "image",
                                                                                                                                  imageObject: WebStaticImageProperty({
                                                                                                                                    "image": { "uri": "img/UnitTesting$Images$Failed.png" }
                                                                                                                                  }),
                                                                                                                                  imageUrl: ExpressionProperty({
                                                                                                                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                  }),
                                                                                                                                  isBackgroundImage: false,
                                                                                                                                  onClickType: "action",
                                                                                                                                  alternativeText: ExpressionProperty({
                                                                                                                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                  }),
                                                                                                                                  widthUnit: "auto",
                                                                                                                                  width: 100,
                                                                                                                                  heightUnit: "auto",
                                                                                                                                  height: 100,
                                                                                                                                  iconSize: 14,
                                                                                                                                  displayAs: "fullImage",
                                                                                                                                  responsive: true,
                                                                                                                                  minHeightUnit: "none",
                                                                                                                                  minHeight: 0,
                                                                                                                                  maxHeightUnit: "none",
                                                                                                                                  maxHeight: 0,
                                                                                                                                  class: "mx-name-image11 mx-unit-test-icon-large"
                                                                                                                                }
                                                                                                                              ),
                                                                                                                              /* @__PURE__ */ React.createElement(
                                                                                                                                $Container,
                                                                                                                                {
                                                                                                                                  key: "p.UnitTesting.UnitTestOverview.container51",
                                                                                                                                  $widgetId: "p.UnitTesting.UnitTestOverview.container51",
                                                                                                                                  class: "mx-name-container51 spacing-outer-left col-left",
                                                                                                                                  renderMode: "div",
                                                                                                                                  content: [
                                                                                                                                    /* @__PURE__ */ React.createElement(
                                                                                                                                      $Text,
                                                                                                                                      {
                                                                                                                                        key: "p.UnitTesting.UnitTestOverview.text70",
                                                                                                                                        $widgetId: "p.UnitTesting.UnitTestOverview.text70",
                                                                                                                                        class: "mx-name-text70 alert-title text-bold spacing-outer-bottom-none",
                                                                                                                                        caption: ExpressionProperty({
                                                                                                                                          "expression": { "expr": { "type": "literal", "value": "Test failed" }, "args": {} }
                                                                                                                                        }),
                                                                                                                                        renderMode: "h5"
                                                                                                                                      }
                                                                                                                                    ),
                                                                                                                                    /* @__PURE__ */ React.createElement(
                                                                                                                                      $Text,
                                                                                                                                      {
                                                                                                                                        key: "p.UnitTesting.UnitTestOverview.text71",
                                                                                                                                        $widgetId: "p.UnitTesting.UnitTestOverview.text71",
                                                                                                                                        class: "mx-name-text71 alert-description spacing-outer-bottom-none",
                                                                                                                                        caption: ExpressionProperty({
                                                                                                                                          "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "ResultMessage" }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                                                        }),
                                                                                                                                        renderMode: "p"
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
                                                                                                            )
                                                                                                          ]
                                                                                                        }
                                                                                                      )
                                                                                                    ],
                                                                                                    "content": [
                                                                                                      /* @__PURE__ */ React.createElement(
                                                                                                        $Container,
                                                                                                        {
                                                                                                          key: "p.UnitTesting.UnitTestOverview.container27",
                                                                                                          $widgetId: "p.UnitTesting.UnitTestOverview.container27",
                                                                                                          class: "mx-name-container27 spacing-outer-bottom-medium",
                                                                                                          renderMode: "div",
                                                                                                          content: [
                                                                                                            /* @__PURE__ */ React.createElement(
                                                                                                              $Text,
                                                                                                              {
                                                                                                                key: "p.UnitTesting.UnitTestOverview.text33",
                                                                                                                $widgetId: "p.UnitTesting.UnitTestOverview.text33",
                                                                                                                class: "mx-name-text33 text-semibold",
                                                                                                                caption: ExpressionProperty({
                                                                                                                  "expression": { "expr": { "type": "literal", "value": "Last step" }, "args": {} }
                                                                                                                }),
                                                                                                                renderMode: "p"
                                                                                                              }
                                                                                                            ),
                                                                                                            /* @__PURE__ */ React.createElement(
                                                                                                              $ConditionalVisibilityWrapper,
                                                                                                              {
                                                                                                                key: "p.UnitTesting.UnitTestOverview.text34$visibility",
                                                                                                                $widgetId: "p.UnitTesting.UnitTestOverview.text34$visibility",
                                                                                                                visible: ExpressionProperty({
                                                                                                                  "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "function", "name": "trim", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "LastStep" }] }, { "type": "literal", "value": "" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                                }),
                                                                                                                contents: [
                                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                                    $Text,
                                                                                                                    {
                                                                                                                      key: "p.UnitTesting.UnitTestOverview.text34",
                                                                                                                      $widgetId: "p.UnitTesting.UnitTestOverview.text34",
                                                                                                                      class: "mx-name-text34",
                                                                                                                      caption: ExpressionProperty({
                                                                                                                        "expression": { "expr": { "type": "literal", "value": "No last step available" }, "args": {} }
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
                                                                                                                key: "p.UnitTesting.UnitTestOverview.text35$visibility",
                                                                                                                $widgetId: "p.UnitTesting.UnitTestOverview.text35$visibility",
                                                                                                                visible: ExpressionProperty({
                                                                                                                  "expression": { "expr": { "type": "function", "name": "!=", "parameters": [{ "type": "function", "name": "trim", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "LastStep" }] }, { "type": "literal", "value": "" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                                }),
                                                                                                                contents: [
                                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                                    $Text,
                                                                                                                    {
                                                                                                                      key: "p.UnitTesting.UnitTestOverview.text35",
                                                                                                                      $widgetId: "p.UnitTesting.UnitTestOverview.text35",
                                                                                                                      class: "mx-name-text35",
                                                                                                                      caption: ExpressionProperty({
                                                                                                                        "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "LastStep" }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                                      }),
                                                                                                                      renderMode: "p"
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
                                                                                                        $Container,
                                                                                                        {
                                                                                                          key: "p.UnitTesting.UnitTestOverview.container35",
                                                                                                          $widgetId: "p.UnitTesting.UnitTestOverview.container35",
                                                                                                          class: "mx-name-container35",
                                                                                                          renderMode: "div",
                                                                                                          content: [
                                                                                                            /* @__PURE__ */ React.createElement(
                                                                                                              $Text,
                                                                                                              {
                                                                                                                key: "p.UnitTesting.UnitTestOverview.text36",
                                                                                                                $widgetId: "p.UnitTesting.UnitTestOverview.text36",
                                                                                                                class: "mx-name-text36 text-semibold",
                                                                                                                caption: ExpressionProperty({
                                                                                                                  "expression": { "expr": { "type": "literal", "value": "Stack trace" }, "args": {} }
                                                                                                                }),
                                                                                                                renderMode: "p"
                                                                                                              }
                                                                                                            ),
                                                                                                            /* @__PURE__ */ React.createElement(
                                                                                                              $ConditionalVisibilityWrapper,
                                                                                                              {
                                                                                                                key: "p.UnitTesting.UnitTestOverview.text49$visibility",
                                                                                                                $widgetId: "p.UnitTesting.UnitTestOverview.text49$visibility",
                                                                                                                visible: ExpressionProperty({
                                                                                                                  "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "function", "name": "trim", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "StackTrace" }] }, { "type": "literal", "value": "" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                                }),
                                                                                                                contents: [
                                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                                    $Text,
                                                                                                                    {
                                                                                                                      key: "p.UnitTesting.UnitTestOverview.text49",
                                                                                                                      $widgetId: "p.UnitTesting.UnitTestOverview.text49",
                                                                                                                      class: "mx-name-text49",
                                                                                                                      caption: ExpressionProperty({
                                                                                                                        "expression": { "expr": { "type": "literal", "value": "No stack trace available" }, "args": {} }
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
                                                                                                                key: "p.UnitTesting.UnitTestOverview.text56$visibility",
                                                                                                                $widgetId: "p.UnitTesting.UnitTestOverview.text56$visibility",
                                                                                                                visible: ExpressionProperty({
                                                                                                                  "expression": { "expr": { "type": "function", "name": "!=", "parameters": [{ "type": "function", "name": "trim", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "StackTrace" }] }, { "type": "literal", "value": "" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                                }),
                                                                                                                contents: [
                                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                                    $Text,
                                                                                                                    {
                                                                                                                      key: "p.UnitTesting.UnitTestOverview.text56",
                                                                                                                      $widgetId: "p.UnitTesting.UnitTestOverview.text56",
                                                                                                                      class: "mx-name-text56",
                                                                                                                      caption: ExpressionProperty({
                                                                                                                        "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "StackTrace" }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                                      }),
                                                                                                                      renderMode: "p"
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
                                                                                                    "visible": ExpressionProperty({
                                                                                                      "expression": { "expr": { "type": "literal", "value": true }, "args": {} }
                                                                                                    }),
                                                                                                    "loadContent": "always",
                                                                                                    "initialCollapsedState": "collapsed",
                                                                                                    "initiallyCollapsed": ExpressionProperty({
                                                                                                      "expression": { "expr": { "type": "literal", "value": true }, "args": {} }
                                                                                                    })
                                                                                                  }
                                                                                                ],
                                                                                                collapsible: true,
                                                                                                expandBehavior: "singleExpanded",
                                                                                                animate: false,
                                                                                                showIcon: "right",
                                                                                                animateIcon: true,
                                                                                                class: "mx-name-accordion4 mx-unit-test-result-failed widget-accordion-bordered-all"
                                                                                              }
                                                                                            )
                                                                                          ],
                                                                                          ariaHidden: false
                                                                                        }
                                                                                      )
                                                                                    ]
                                                                                  }
                                                                                )
                                                                              ],
                                                                              ariaHidden: false
                                                                            }
                                                                          )
                                                                        ]
                                                                      }
                                                                    ),
                                                                    /* @__PURE__ */ React.createElement(
                                                                      $ConditionalVisibilityWrapper,
                                                                      {
                                                                        key: "p.UnitTesting.UnitTestOverview.container1$visibility",
                                                                        $widgetId: "p.UnitTesting.UnitTestOverview.container1$visibility",
                                                                        visible: ExpressionProperty({
                                                                          "expression": { "expr": { "type": "conditional", "condition": { "type": "variable", "variable": "currentObject", "path": "IsMf" }, "then": { "type": "conditional", "condition": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": "_2_Failed" }] }, "then": { "type": "literal", "value": true }, "else": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": "_3_Success" }] } }, "else": { "type": "literal", "value": false } }, "args": { "currentObject": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                        }),
                                                                        contents: [
                                                                          /* @__PURE__ */ React.createElement(
                                                                            $Container,
                                                                            {
                                                                              key: "p.UnitTesting.UnitTestOverview.container1",
                                                                              $widgetId: "p.UnitTesting.UnitTestOverview.container1",
                                                                              class: "mx-name-container1 spacing-outer-top-large",
                                                                              renderMode: "div",
                                                                              content: [
                                                                                /* @__PURE__ */ React.createElement(
                                                                                  $Fragment,
                                                                                  {
                                                                                    key: "p.UnitTesting.UnitTestOverview.snippetCall1",
                                                                                    $widgetId: "p.UnitTesting.UnitTestOverview.snippetCall1",
                                                                                    content: [
                                                                                      /* @__PURE__ */ React.createElement(
                                                                                        $Div,
                                                                                        {
                                                                                          key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.layoutGrid1",
                                                                                          $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.layoutGrid1",
                                                                                          class: "mx-name-layoutGrid1 mx-layoutgrid mx-layoutgrid-fluid",
                                                                                          content: [
                                                                                            /* @__PURE__ */ React.createElement(
                                                                                              $Div,
                                                                                              {
                                                                                                key: "p.UnitTesting.UnitTestOverviewForm.layoutGrid1$row0.425",
                                                                                                $widgetId: "p.UnitTesting.UnitTestOverviewForm.layoutGrid1$row0.425",
                                                                                                class: "row",
                                                                                                content: [
                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                    $Div,
                                                                                                    {
                                                                                                      key: "p.UnitTesting.UnitTestOverviewForm.layoutGrid1$row0$column0.426",
                                                                                                      $widgetId: "p.UnitTesting.UnitTestOverviewForm.layoutGrid1$row0$column0.426",
                                                                                                      class: "col-lg col-md col",
                                                                                                      content: [
                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                          $ListView,
                                                                                                          {
                                                                                                            key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1",
                                                                                                            $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1",
                                                                                                            class: "mx-name-listView1 mx-unit-test-timeline-listview listview-stylingless",
                                                                                                            listValue: DatabaseObjectListProperty({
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
                                                                                                              "constraints": { "type": "function", "name": "=", "parameters": [{ "type": "attribute", "attribute": "UnitTesting.TestActivity_UnitTest", "context": "UnitTesting.TestActivity", "attributeType": "ObjectReference" }, { "type": "variable", "name": "UnitTest" }] }
                                                                                                            }),
                                                                                                            itemTemplate: TemplatedWidgetProperty({
                                                                                                              "dataSourceId": "p.43",
                                                                                                              "editable": false,
                                                                                                              "children": () => [
                                                                                                                /* @__PURE__ */ React.createElement(
                                                                                                                  $ConditionalVisibilityWrapper,
                                                                                                                  {
                                                                                                                    key: "p.429",
                                                                                                                    $widgetId: "p.429",
                                                                                                                    visible: ExpressionProperty({
                                                                                                                      "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "type" }, { "type": "literal", "value": "UnitTesting.AssertionActivity" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                    }),
                                                                                                                    contents: [
                                                                                                                      /* @__PURE__ */ React.createElement(
                                                                                                                        $ConditionalVisibilityWrapper,
                                                                                                                        {
                                                                                                                          key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container12$visibility",
                                                                                                                          $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container12$visibility",
                                                                                                                          visible: ExpressionProperty({
                                                                                                                            "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": "_3_Success" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                          }),
                                                                                                                          contents: [
                                                                                                                            /* @__PURE__ */ React.createElement(
                                                                                                                              $Container,
                                                                                                                              {
                                                                                                                                key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container12",
                                                                                                                                $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container12",
                                                                                                                                class: "mx-name-container12 mx-unit-test-timeline-item mx-unit-test-timeline-item-static",
                                                                                                                                renderMode: "div",
                                                                                                                                content: [
                                                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                                                    $Container,
                                                                                                                                    {
                                                                                                                                      key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container15",
                                                                                                                                      $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container15",
                                                                                                                                      class: "mx-name-container15 mx-unit-test-timeline-circle",
                                                                                                                                      renderMode: "div",
                                                                                                                                      ariaHidden: false
                                                                                                                                    }
                                                                                                                                  ),
                                                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                                                    $Container,
                                                                                                                                    {
                                                                                                                                      key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container1",
                                                                                                                                      $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container1",
                                                                                                                                      class: "mx-name-container1 mx-unit-test-timeline-static-content mx-unit-test-default-container-gap row-left",
                                                                                                                                      renderMode: "div",
                                                                                                                                      content: [
                                                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                                                          $Fragment,
                                                                                                                                          {
                                                                                                                                            key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.snippetCall2",
                                                                                                                                            $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.snippetCall2",
                                                                                                                                            content: [
                                                                                                                                              /* @__PURE__ */ React.createElement(
                                                                                                                                                $Container,
                                                                                                                                                {
                                                                                                                                                  key: "p.UnitTesting.SNIP_AssertionActivity_Status.container33",
                                                                                                                                                  $widgetId: "p.UnitTesting.SNIP_AssertionActivity_Status.container33",
                                                                                                                                                  class: "mx-name-container33",
                                                                                                                                                  renderMode: "div",
                                                                                                                                                  content: [
                                                                                                                                                    /* @__PURE__ */ React.createElement(
                                                                                                                                                      $ConditionalVisibilityWrapper,
                                                                                                                                                      {
                                                                                                                                                        key: "p.UnitTesting.SNIP_AssertionActivity_Status.image3$visibility",
                                                                                                                                                        $widgetId: "p.UnitTesting.SNIP_AssertionActivity_Status.image3$visibility",
                                                                                                                                                        visible: ExpressionProperty({
                                                                                                                                                          "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "AssertionActivity", "path": "Result" }, { "type": "literal", "value": "_2_Failed" }] }, "args": { "AssertionActivity": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                        }),
                                                                                                                                                        contents: [
                                                                                                                                                          /* @__PURE__ */ React.createElement(
                                                                                                                                                            $Image,
                                                                                                                                                            {
                                                                                                                                                              key: "p.UnitTesting.SNIP_AssertionActivity_Status.image3",
                                                                                                                                                              $widgetId: "p.UnitTesting.SNIP_AssertionActivity_Status.image3",
                                                                                                                                                              datasource: "image",
                                                                                                                                                              imageObject: WebStaticImageProperty({
                                                                                                                                                                "image": { "uri": "img/UnitTesting$Images$Failed.png" }
                                                                                                                                                              }),
                                                                                                                                                              imageUrl: ExpressionProperty({
                                                                                                                                                                "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                              }),
                                                                                                                                                              isBackgroundImage: false,
                                                                                                                                                              onClickType: "action",
                                                                                                                                                              alternativeText: ExpressionProperty({
                                                                                                                                                                "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                              }),
                                                                                                                                                              widthUnit: "auto",
                                                                                                                                                              width: 100,
                                                                                                                                                              heightUnit: "auto",
                                                                                                                                                              height: 100,
                                                                                                                                                              iconSize: 14,
                                                                                                                                                              displayAs: "fullImage",
                                                                                                                                                              responsive: true,
                                                                                                                                                              minHeightUnit: "none",
                                                                                                                                                              minHeight: 0,
                                                                                                                                                              maxHeightUnit: "none",
                                                                                                                                                              maxHeight: 0,
                                                                                                                                                              class: "mx-name-image3 mx-unit-test-icon-large"
                                                                                                                                                            }
                                                                                                                                                          )
                                                                                                                                                        ]
                                                                                                                                                      }
                                                                                                                                                    ),
                                                                                                                                                    /* @__PURE__ */ React.createElement(
                                                                                                                                                      $ConditionalVisibilityWrapper,
                                                                                                                                                      {
                                                                                                                                                        key: "p.UnitTesting.SNIP_AssertionActivity_Status.image2$visibility",
                                                                                                                                                        $widgetId: "p.UnitTesting.SNIP_AssertionActivity_Status.image2$visibility",
                                                                                                                                                        visible: ExpressionProperty({
                                                                                                                                                          "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "AssertionActivity", "path": "Result" }, { "type": "literal", "value": "_3_Success" }] }, "args": { "AssertionActivity": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                        }),
                                                                                                                                                        contents: [
                                                                                                                                                          /* @__PURE__ */ React.createElement(
                                                                                                                                                            $Image,
                                                                                                                                                            {
                                                                                                                                                              key: "p.UnitTesting.SNIP_AssertionActivity_Status.image2",
                                                                                                                                                              $widgetId: "p.UnitTesting.SNIP_AssertionActivity_Status.image2",
                                                                                                                                                              datasource: "image",
                                                                                                                                                              imageObject: WebStaticImageProperty({
                                                                                                                                                                "image": { "uri": "img/UnitTesting$Images$Success.png" }
                                                                                                                                                              }),
                                                                                                                                                              imageUrl: ExpressionProperty({
                                                                                                                                                                "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                              }),
                                                                                                                                                              isBackgroundImage: false,
                                                                                                                                                              onClickType: "action",
                                                                                                                                                              alternativeText: ExpressionProperty({
                                                                                                                                                                "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                              }),
                                                                                                                                                              widthUnit: "auto",
                                                                                                                                                              width: 100,
                                                                                                                                                              heightUnit: "auto",
                                                                                                                                                              height: 100,
                                                                                                                                                              iconSize: 14,
                                                                                                                                                              displayAs: "fullImage",
                                                                                                                                                              responsive: true,
                                                                                                                                                              minHeightUnit: "none",
                                                                                                                                                              minHeight: 0,
                                                                                                                                                              maxHeightUnit: "none",
                                                                                                                                                              maxHeight: 0,
                                                                                                                                                              class: "mx-name-image2 mx-unit-test-icon-large"
                                                                                                                                                            }
                                                                                                                                                          )
                                                                                                                                                        ]
                                                                                                                                                      }
                                                                                                                                                    )
                                                                                                                                                  ],
                                                                                                                                                  ariaHidden: false
                                                                                                                                                }
                                                                                                                                              )
                                                                                                                                            ]
                                                                                                                                          }
                                                                                                                                        ),
                                                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                                                          $Container,
                                                                                                                                          {
                                                                                                                                            key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container8",
                                                                                                                                            $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container8",
                                                                                                                                            class: "mx-name-container8 spacing-outer-left col-left",
                                                                                                                                            renderMode: "div",
                                                                                                                                            content: [
                                                                                                                                              /* @__PURE__ */ React.createElement(
                                                                                                                                                $Text,
                                                                                                                                                {
                                                                                                                                                  key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text8",
                                                                                                                                                  $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text8",
                                                                                                                                                  class: "mx-name-text8 text-semibold spacing-outer-bottom-none",
                                                                                                                                                  caption: ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "literal", "value": "Assertion" }, "args": {} }
                                                                                                                                                  }),
                                                                                                                                                  renderMode: "p"
                                                                                                                                                }
                                                                                                                                              ),
                                                                                                                                              /* @__PURE__ */ React.createElement(
                                                                                                                                                $ConditionalVisibilityWrapper,
                                                                                                                                                {
                                                                                                                                                  key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text3$visibility",
                                                                                                                                                  $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text3$visibility",
                                                                                                                                                  visible: ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "function", "name": "trim", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Name" }] }, { "type": "literal", "value": "" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                  }),
                                                                                                                                                  contents: [
                                                                                                                                                    /* @__PURE__ */ React.createElement(
                                                                                                                                                      $Text,
                                                                                                                                                      {
                                                                                                                                                        key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text3",
                                                                                                                                                        $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text3",
                                                                                                                                                        class: "mx-name-text3 text-detail",
                                                                                                                                                        caption: ExpressionProperty({
                                                                                                                                                          "expression": { "expr": { "type": "literal", "value": "Unnamed assertion" }, "args": {} }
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
                                                                                                                                                  key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text13$visibility",
                                                                                                                                                  $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text13$visibility",
                                                                                                                                                  visible: ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "function", "name": "!=", "parameters": [{ "type": "function", "name": "trim", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Name" }] }, { "type": "literal", "value": "" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                  }),
                                                                                                                                                  contents: [
                                                                                                                                                    /* @__PURE__ */ React.createElement(
                                                                                                                                                      $Text,
                                                                                                                                                      {
                                                                                                                                                        key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text13",
                                                                                                                                                        $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text13",
                                                                                                                                                        class: "mx-name-text13 text-detail",
                                                                                                                                                        caption: ExpressionProperty({
                                                                                                                                                          "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "Name" }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                        }),
                                                                                                                                                        renderMode: "span"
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
                                                                                                                                      ariaHidden: false
                                                                                                                                    }
                                                                                                                                  )
                                                                                                                                ],
                                                                                                                                ariaHidden: false
                                                                                                                              }
                                                                                                                            )
                                                                                                                          ]
                                                                                                                        }
                                                                                                                      ),
                                                                                                                      /* @__PURE__ */ React.createElement(
                                                                                                                        $ConditionalVisibilityWrapper,
                                                                                                                        {
                                                                                                                          key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container28$visibility",
                                                                                                                          $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container28$visibility",
                                                                                                                          visible: ExpressionProperty({
                                                                                                                            "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": "_2_Failed" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                          }),
                                                                                                                          contents: [
                                                                                                                            /* @__PURE__ */ React.createElement(
                                                                                                                              $Container,
                                                                                                                              {
                                                                                                                                key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container28",
                                                                                                                                $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container28",
                                                                                                                                class: "mx-name-container28 mx-unit-test-timeline-item mx-unit-test-timeline-item-expandable",
                                                                                                                                renderMode: "div",
                                                                                                                                content: [
                                                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                                                    $Container,
                                                                                                                                    {
                                                                                                                                      key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container29",
                                                                                                                                      $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container29",
                                                                                                                                      class: "mx-name-container29 mx-unit-test-timeline-circle",
                                                                                                                                      renderMode: "div",
                                                                                                                                      ariaHidden: false
                                                                                                                                    }
                                                                                                                                  ),
                                                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                                                    $Accordion,
                                                                                                                                    {
                                                                                                                                      key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.accordion3",
                                                                                                                                      $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.accordion3",
                                                                                                                                      advancedMode: false,
                                                                                                                                      groups: [
                                                                                                                                        {
                                                                                                                                          "headerRenderMode": "custom",
                                                                                                                                          "headerText": ExpressionProperty({
                                                                                                                                            "expression": { "expr": { "type": "literal", "value": "Header" }, "args": {} }
                                                                                                                                          }),
                                                                                                                                          "headerHeading": "headingThree",
                                                                                                                                          "headerContent": [
                                                                                                                                            /* @__PURE__ */ React.createElement(
                                                                                                                                              $Container,
                                                                                                                                              {
                                                                                                                                                key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container32",
                                                                                                                                                $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container32",
                                                                                                                                                class: "mx-name-container32 mx-unit-test-default-container-gap row-left",
                                                                                                                                                renderMode: "div",
                                                                                                                                                content: [
                                                                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                                                                    $Fragment,
                                                                                                                                                    {
                                                                                                                                                      key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.snippetCall4",
                                                                                                                                                      $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.snippetCall4",
                                                                                                                                                      content: [
                                                                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                                                                          $Container,
                                                                                                                                                          {
                                                                                                                                                            key: "p.UnitTesting.SNIP_AssertionActivity_Status.container33.468",
                                                                                                                                                            $widgetId: "p.UnitTesting.SNIP_AssertionActivity_Status.container33.468",
                                                                                                                                                            class: "mx-name-container33",
                                                                                                                                                            renderMode: "div",
                                                                                                                                                            content: [
                                                                                                                                                              /* @__PURE__ */ React.createElement(
                                                                                                                                                                $ConditionalVisibilityWrapper,
                                                                                                                                                                {
                                                                                                                                                                  key: "p.UnitTesting.SNIP_AssertionActivity_Status.image3$visibility.469",
                                                                                                                                                                  $widgetId: "p.UnitTesting.SNIP_AssertionActivity_Status.image3$visibility.469",
                                                                                                                                                                  visible: ExpressionProperty({
                                                                                                                                                                    "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "AssertionActivity", "path": "Result" }, { "type": "literal", "value": "_2_Failed" }] }, "args": { "AssertionActivity": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                  }),
                                                                                                                                                                  contents: [
                                                                                                                                                                    /* @__PURE__ */ React.createElement(
                                                                                                                                                                      $Image,
                                                                                                                                                                      {
                                                                                                                                                                        key: "p.UnitTesting.SNIP_AssertionActivity_Status.image3.469",
                                                                                                                                                                        $widgetId: "p.UnitTesting.SNIP_AssertionActivity_Status.image3.469",
                                                                                                                                                                        datasource: "image",
                                                                                                                                                                        imageObject: WebStaticImageProperty({
                                                                                                                                                                          "image": { "uri": "img/UnitTesting$Images$Failed.png" }
                                                                                                                                                                        }),
                                                                                                                                                                        imageUrl: ExpressionProperty({
                                                                                                                                                                          "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                        }),
                                                                                                                                                                        isBackgroundImage: false,
                                                                                                                                                                        onClickType: "action",
                                                                                                                                                                        alternativeText: ExpressionProperty({
                                                                                                                                                                          "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                        }),
                                                                                                                                                                        widthUnit: "auto",
                                                                                                                                                                        width: 100,
                                                                                                                                                                        heightUnit: "auto",
                                                                                                                                                                        height: 100,
                                                                                                                                                                        iconSize: 14,
                                                                                                                                                                        displayAs: "fullImage",
                                                                                                                                                                        responsive: true,
                                                                                                                                                                        minHeightUnit: "none",
                                                                                                                                                                        minHeight: 0,
                                                                                                                                                                        maxHeightUnit: "none",
                                                                                                                                                                        maxHeight: 0,
                                                                                                                                                                        class: "mx-name-image3 mx-unit-test-icon-large"
                                                                                                                                                                      }
                                                                                                                                                                    )
                                                                                                                                                                  ]
                                                                                                                                                                }
                                                                                                                                                              ),
                                                                                                                                                              /* @__PURE__ */ React.createElement(
                                                                                                                                                                $ConditionalVisibilityWrapper,
                                                                                                                                                                {
                                                                                                                                                                  key: "p.UnitTesting.SNIP_AssertionActivity_Status.image2$visibility.470",
                                                                                                                                                                  $widgetId: "p.UnitTesting.SNIP_AssertionActivity_Status.image2$visibility.470",
                                                                                                                                                                  visible: ExpressionProperty({
                                                                                                                                                                    "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "AssertionActivity", "path": "Result" }, { "type": "literal", "value": "_3_Success" }] }, "args": { "AssertionActivity": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                  }),
                                                                                                                                                                  contents: [
                                                                                                                                                                    /* @__PURE__ */ React.createElement(
                                                                                                                                                                      $Image,
                                                                                                                                                                      {
                                                                                                                                                                        key: "p.UnitTesting.SNIP_AssertionActivity_Status.image2.470",
                                                                                                                                                                        $widgetId: "p.UnitTesting.SNIP_AssertionActivity_Status.image2.470",
                                                                                                                                                                        datasource: "image",
                                                                                                                                                                        imageObject: WebStaticImageProperty({
                                                                                                                                                                          "image": { "uri": "img/UnitTesting$Images$Success.png" }
                                                                                                                                                                        }),
                                                                                                                                                                        imageUrl: ExpressionProperty({
                                                                                                                                                                          "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                        }),
                                                                                                                                                                        isBackgroundImage: false,
                                                                                                                                                                        onClickType: "action",
                                                                                                                                                                        alternativeText: ExpressionProperty({
                                                                                                                                                                          "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                                        }),
                                                                                                                                                                        widthUnit: "auto",
                                                                                                                                                                        width: 100,
                                                                                                                                                                        heightUnit: "auto",
                                                                                                                                                                        height: 100,
                                                                                                                                                                        iconSize: 14,
                                                                                                                                                                        displayAs: "fullImage",
                                                                                                                                                                        responsive: true,
                                                                                                                                                                        minHeightUnit: "none",
                                                                                                                                                                        minHeight: 0,
                                                                                                                                                                        maxHeightUnit: "none",
                                                                                                                                                                        maxHeight: 0,
                                                                                                                                                                        class: "mx-name-image2 mx-unit-test-icon-large"
                                                                                                                                                                      }
                                                                                                                                                                    )
                                                                                                                                                                  ]
                                                                                                                                                                }
                                                                                                                                                              )
                                                                                                                                                            ],
                                                                                                                                                            ariaHidden: false
                                                                                                                                                          }
                                                                                                                                                        )
                                                                                                                                                      ]
                                                                                                                                                    }
                                                                                                                                                  ),
                                                                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                                                                    $Container,
                                                                                                                                                    {
                                                                                                                                                      key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container34",
                                                                                                                                                      $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container34",
                                                                                                                                                      class: "mx-name-container34 spacing-outer-left col-left",
                                                                                                                                                      renderMode: "div",
                                                                                                                                                      content: [
                                                                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                                                                          $Text,
                                                                                                                                                          {
                                                                                                                                                            key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text29",
                                                                                                                                                            $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text29",
                                                                                                                                                            class: "mx-name-text29 text-semibold spacing-outer-bottom-none",
                                                                                                                                                            caption: ExpressionProperty({
                                                                                                                                                              "expression": { "expr": { "type": "literal", "value": "Assertion" }, "args": {} }
                                                                                                                                                            }),
                                                                                                                                                            renderMode: "p"
                                                                                                                                                          }
                                                                                                                                                        ),
                                                                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                                                                          $ConditionalVisibilityWrapper,
                                                                                                                                                          {
                                                                                                                                                            key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text30$visibility",
                                                                                                                                                            $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text30$visibility",
                                                                                                                                                            visible: ExpressionProperty({
                                                                                                                                                              "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "function", "name": "trim", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Name" }] }, { "type": "literal", "value": "" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                            }),
                                                                                                                                                            contents: [
                                                                                                                                                              /* @__PURE__ */ React.createElement(
                                                                                                                                                                $Text,
                                                                                                                                                                {
                                                                                                                                                                  key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text30",
                                                                                                                                                                  $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text30",
                                                                                                                                                                  class: "mx-name-text30 text-detail",
                                                                                                                                                                  caption: ExpressionProperty({
                                                                                                                                                                    "expression": { "expr": { "type": "literal", "value": "Unnamed assertion" }, "args": {} }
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
                                                                                                                                                            key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text32$visibility",
                                                                                                                                                            $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text32$visibility",
                                                                                                                                                            visible: ExpressionProperty({
                                                                                                                                                              "expression": { "expr": { "type": "function", "name": "!=", "parameters": [{ "type": "function", "name": "trim", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Name" }] }, { "type": "literal", "value": "" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                            }),
                                                                                                                                                            contents: [
                                                                                                                                                              /* @__PURE__ */ React.createElement(
                                                                                                                                                                $Text,
                                                                                                                                                                {
                                                                                                                                                                  key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text32",
                                                                                                                                                                  $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text32",
                                                                                                                                                                  class: "mx-name-text32 mx-unit-test-single-line text-detail",
                                                                                                                                                                  caption: ExpressionProperty({
                                                                                                                                                                    "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "Name" }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                                  }),
                                                                                                                                                                  renderMode: "span"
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
                                                                                                                                                ariaHidden: false
                                                                                                                                              }
                                                                                                                                            )
                                                                                                                                          ],
                                                                                                                                          "content": [
                                                                                                                                            /* @__PURE__ */ React.createElement(
                                                                                                                                              $Container,
                                                                                                                                              {
                                                                                                                                                key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container37",
                                                                                                                                                $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container37",
                                                                                                                                                class: "mx-name-container37",
                                                                                                                                                renderMode: "div",
                                                                                                                                                content: [
                                                                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                                                                    $Text,
                                                                                                                                                    {
                                                                                                                                                      key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text38",
                                                                                                                                                      $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text38",
                                                                                                                                                      class: "mx-name-text38 text-semibold",
                                                                                                                                                      caption: ExpressionProperty({
                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "Name" }, "args": {} }
                                                                                                                                                      }),
                                                                                                                                                      renderMode: "p"
                                                                                                                                                    }
                                                                                                                                                  ),
                                                                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                                                                    $ConditionalVisibilityWrapper,
                                                                                                                                                    {
                                                                                                                                                      key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text33$visibility",
                                                                                                                                                      $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text33$visibility",
                                                                                                                                                      visible: ExpressionProperty({
                                                                                                                                                        "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "function", "name": "trim", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Name" }] }, { "type": "literal", "value": "" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                      }),
                                                                                                                                                      contents: [
                                                                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                                                                          $Text,
                                                                                                                                                          {
                                                                                                                                                            key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text33",
                                                                                                                                                            $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text33",
                                                                                                                                                            class: "mx-name-text33 text-detail",
                                                                                                                                                            caption: ExpressionProperty({
                                                                                                                                                              "expression": { "expr": { "type": "literal", "value": "Unnamed assertion" }, "args": {} }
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
                                                                                                                                                      key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text34$visibility",
                                                                                                                                                      $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text34$visibility",
                                                                                                                                                      visible: ExpressionProperty({
                                                                                                                                                        "expression": { "expr": { "type": "function", "name": "!=", "parameters": [{ "type": "function", "name": "trim", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Name" }] }, { "type": "literal", "value": "" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                      }),
                                                                                                                                                      contents: [
                                                                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                                                                          $Text,
                                                                                                                                                          {
                                                                                                                                                            key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text34",
                                                                                                                                                            $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text34",
                                                                                                                                                            class: "mx-name-text34 text-detail",
                                                                                                                                                            caption: ExpressionProperty({
                                                                                                                                                              "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "Name" }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                            }),
                                                                                                                                                            renderMode: "span"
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
                                                                                                                                              $Container,
                                                                                                                                              {
                                                                                                                                                key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container38",
                                                                                                                                                $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container38",
                                                                                                                                                class: "mx-name-container38 spacing-outer-top-medium",
                                                                                                                                                renderMode: "div",
                                                                                                                                                content: [
                                                                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                                                                    $Text,
                                                                                                                                                    {
                                                                                                                                                      key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text39",
                                                                                                                                                      $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text39",
                                                                                                                                                      class: "mx-name-text39 text-semibold",
                                                                                                                                                      caption: ExpressionProperty({
                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "Message" }, "args": {} }
                                                                                                                                                      }),
                                                                                                                                                      renderMode: "p"
                                                                                                                                                    }
                                                                                                                                                  ),
                                                                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                                                                    $ConditionalVisibilityWrapper,
                                                                                                                                                    {
                                                                                                                                                      key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text35$visibility",
                                                                                                                                                      $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text35$visibility",
                                                                                                                                                      visible: ExpressionProperty({
                                                                                                                                                        "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "function", "name": "trim", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Message" }] }, { "type": "literal", "value": "" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                      }),
                                                                                                                                                      contents: [
                                                                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                                                                          $Text,
                                                                                                                                                          {
                                                                                                                                                            key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text35",
                                                                                                                                                            $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text35",
                                                                                                                                                            class: "mx-name-text35 text-detail",
                                                                                                                                                            caption: ExpressionProperty({
                                                                                                                                                              "expression": { "expr": { "type": "literal", "value": "No message available" }, "args": {} }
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
                                                                                                                                                      key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text40$visibility",
                                                                                                                                                      $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text40$visibility",
                                                                                                                                                      visible: ExpressionProperty({
                                                                                                                                                        "expression": { "expr": { "type": "function", "name": "!=", "parameters": [{ "type": "function", "name": "trim", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Message" }] }, { "type": "literal", "value": "" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                      }),
                                                                                                                                                      contents: [
                                                                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                                                                          $Text,
                                                                                                                                                          {
                                                                                                                                                            key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text40",
                                                                                                                                                            $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text40",
                                                                                                                                                            class: "mx-name-text40 text-detail",
                                                                                                                                                            caption: ExpressionProperty({
                                                                                                                                                              "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "Message" }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                            }),
                                                                                                                                                            renderMode: "span"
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
                                                                                                                                          "visible": ExpressionProperty({
                                                                                                                                            "expression": { "expr": { "type": "literal", "value": true }, "args": {} }
                                                                                                                                          }),
                                                                                                                                          "loadContent": "always",
                                                                                                                                          "initialCollapsedState": "collapsed",
                                                                                                                                          "initiallyCollapsed": ExpressionProperty({
                                                                                                                                            "expression": { "expr": { "type": "literal", "value": true }, "args": {} }
                                                                                                                                          })
                                                                                                                                        }
                                                                                                                                      ],
                                                                                                                                      collapsible: true,
                                                                                                                                      expandBehavior: "singleExpanded",
                                                                                                                                      animate: false,
                                                                                                                                      showIcon: "right",
                                                                                                                                      animateIcon: true,
                                                                                                                                      class: "mx-name-accordion3 mx-unit-test-timeline-accordion widget-accordion-bordered-all"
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
                                                                                                                  $ConditionalVisibilityWrapper,
                                                                                                                  {
                                                                                                                    key: "p.501",
                                                                                                                    $widgetId: "p.501",
                                                                                                                    visible: ExpressionProperty({
                                                                                                                      "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "type" }, { "type": "literal", "value": "UnitTesting.StepActivity" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                    }),
                                                                                                                    contents: [
                                                                                                                      /* @__PURE__ */ React.createElement(
                                                                                                                        $Container,
                                                                                                                        {
                                                                                                                          key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container16",
                                                                                                                          $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container16",
                                                                                                                          class: "mx-name-container16 mx-unit-test-timeline-item mx-unit-test-timeline-item-static",
                                                                                                                          renderMode: "div",
                                                                                                                          content: [
                                                                                                                            /* @__PURE__ */ React.createElement(
                                                                                                                              $Container,
                                                                                                                              {
                                                                                                                                key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container18",
                                                                                                                                $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container18",
                                                                                                                                class: "mx-name-container18 mx-unit-test-timeline-circle",
                                                                                                                                renderMode: "div",
                                                                                                                                ariaHidden: false
                                                                                                                              }
                                                                                                                            ),
                                                                                                                            /* @__PURE__ */ React.createElement(
                                                                                                                              $Container,
                                                                                                                              {
                                                                                                                                key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container4",
                                                                                                                                $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container4",
                                                                                                                                class: "mx-name-container4 mx-unit-test-timeline-static-content mx-unit-test-default-container-gap row-left",
                                                                                                                                renderMode: "div",
                                                                                                                                content: [
                                                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                                                    $Container,
                                                                                                                                    {
                                                                                                                                      key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container5",
                                                                                                                                      $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container5",
                                                                                                                                      class: "mx-name-container5",
                                                                                                                                      renderMode: "div",
                                                                                                                                      content: [
                                                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                                                          $Image,
                                                                                                                                          {
                                                                                                                                            key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image1",
                                                                                                                                            $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image1",
                                                                                                                                            datasource: "image",
                                                                                                                                            imageObject: WebStaticImageProperty({
                                                                                                                                              "image": { "uri": "img/UnitTesting$Images$Step.png" }
                                                                                                                                            }),
                                                                                                                                            imageUrl: ExpressionProperty({
                                                                                                                                              "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                            }),
                                                                                                                                            isBackgroundImage: false,
                                                                                                                                            onClickType: "action",
                                                                                                                                            alternativeText: ExpressionProperty({
                                                                                                                                              "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                            }),
                                                                                                                                            widthUnit: "auto",
                                                                                                                                            width: 100,
                                                                                                                                            heightUnit: "auto",
                                                                                                                                            height: 100,
                                                                                                                                            iconSize: 14,
                                                                                                                                            displayAs: "fullImage",
                                                                                                                                            responsive: true,
                                                                                                                                            minHeightUnit: "none",
                                                                                                                                            minHeight: 0,
                                                                                                                                            maxHeightUnit: "none",
                                                                                                                                            maxHeight: 0,
                                                                                                                                            class: "mx-name-image1 mx-unit-test-icon-large"
                                                                                                                                          }
                                                                                                                                        )
                                                                                                                                      ],
                                                                                                                                      ariaHidden: false
                                                                                                                                    }
                                                                                                                                  ),
                                                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                                                    $Container,
                                                                                                                                    {
                                                                                                                                      key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container7",
                                                                                                                                      $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container7",
                                                                                                                                      class: "mx-name-container7 spacing-outer-left col-left",
                                                                                                                                      renderMode: "div",
                                                                                                                                      content: [
                                                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                                                          $Text,
                                                                                                                                          {
                                                                                                                                            key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text7",
                                                                                                                                            $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text7",
                                                                                                                                            class: "mx-name-text7 text-semibold spacing-outer-bottom-none",
                                                                                                                                            caption: ExpressionProperty({
                                                                                                                                              "expression": { "expr": { "type": "literal", "value": "Report step" }, "args": {} }
                                                                                                                                            }),
                                                                                                                                            renderMode: "p"
                                                                                                                                          }
                                                                                                                                        ),
                                                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                                                          $ConditionalVisibilityWrapper,
                                                                                                                                          {
                                                                                                                                            key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text6$visibility",
                                                                                                                                            $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text6$visibility",
                                                                                                                                            visible: ExpressionProperty({
                                                                                                                                              "expression": { "expr": { "type": "function", "name": "!=", "parameters": [{ "type": "function", "name": "trim", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Message" }] }, { "type": "literal", "value": "" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                            }),
                                                                                                                                            contents: [
                                                                                                                                              /* @__PURE__ */ React.createElement(
                                                                                                                                                $Text,
                                                                                                                                                {
                                                                                                                                                  key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text6",
                                                                                                                                                  $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text6",
                                                                                                                                                  class: "mx-name-text6 text-detail",
                                                                                                                                                  caption: ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "Message" }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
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
                                                                                                                                            key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text15$visibility",
                                                                                                                                            $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text15$visibility",
                                                                                                                                            visible: ExpressionProperty({
                                                                                                                                              "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "function", "name": "trim", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Message" }] }, { "type": "literal", "value": "" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                            }),
                                                                                                                                            contents: [
                                                                                                                                              /* @__PURE__ */ React.createElement(
                                                                                                                                                $Text,
                                                                                                                                                {
                                                                                                                                                  key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text15",
                                                                                                                                                  $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text15",
                                                                                                                                                  class: "mx-name-text15 text-detail",
                                                                                                                                                  caption: ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "literal", "value": "No message available" }, "args": {} }
                                                                                                                                                  }),
                                                                                                                                                  renderMode: "span"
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
                                                                                                                                ariaHidden: false
                                                                                                                              }
                                                                                                                            )
                                                                                                                          ],
                                                                                                                          ariaHidden: false
                                                                                                                        }
                                                                                                                      )
                                                                                                                    ]
                                                                                                                  }
                                                                                                                ),
                                                                                                                /* @__PURE__ */ React.createElement(
                                                                                                                  $ConditionalVisibilityWrapper,
                                                                                                                  {
                                                                                                                    key: "p.522",
                                                                                                                    $widgetId: "p.522",
                                                                                                                    visible: ExpressionProperty({
                                                                                                                      "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "type" }, { "type": "literal", "value": "UnitTesting.StartActivity" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                    }),
                                                                                                                    contents: [
                                                                                                                      /* @__PURE__ */ React.createElement(
                                                                                                                        $Container,
                                                                                                                        {
                                                                                                                          key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container19",
                                                                                                                          $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container19",
                                                                                                                          class: "mx-name-container19 mx-unit-test-timeline-item mx-unit-test-timeline-item-static",
                                                                                                                          renderMode: "div",
                                                                                                                          content: [
                                                                                                                            /* @__PURE__ */ React.createElement(
                                                                                                                              $Container,
                                                                                                                              {
                                                                                                                                key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container20",
                                                                                                                                $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container20",
                                                                                                                                class: "mx-name-container20 mx-unit-test-timeline-circle",
                                                                                                                                renderMode: "div",
                                                                                                                                ariaHidden: false
                                                                                                                              }
                                                                                                                            ),
                                                                                                                            /* @__PURE__ */ React.createElement(
                                                                                                                              $Container,
                                                                                                                              {
                                                                                                                                key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container3",
                                                                                                                                $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container3",
                                                                                                                                class: "mx-name-container3 mx-unit-test-timeline-static-content mx-unit-test-default-container-gap row-left",
                                                                                                                                renderMode: "div",
                                                                                                                                content: [
                                                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                                                    $Container,
                                                                                                                                    {
                                                                                                                                      key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container6",
                                                                                                                                      $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container6",
                                                                                                                                      class: "mx-name-container6",
                                                                                                                                      renderMode: "div",
                                                                                                                                      content: [
                                                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                                                          $ConditionalVisibilityWrapper,
                                                                                                                                          {
                                                                                                                                            key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image2$visibility",
                                                                                                                                            $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image2$visibility",
                                                                                                                                            visible: ExpressionProperty({
                                                                                                                                              "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": "_3_Success" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                            }),
                                                                                                                                            contents: [
                                                                                                                                              /* @__PURE__ */ React.createElement(
                                                                                                                                                $Image,
                                                                                                                                                {
                                                                                                                                                  key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image2",
                                                                                                                                                  $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image2",
                                                                                                                                                  datasource: "image",
                                                                                                                                                  imageObject: WebStaticImageProperty({
                                                                                                                                                    "image": { "uri": "img/System$WorkflowImages$WorkflowEventStart.svg" }
                                                                                                                                                  }),
                                                                                                                                                  imageUrl: ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                  }),
                                                                                                                                                  isBackgroundImage: false,
                                                                                                                                                  onClickType: "action",
                                                                                                                                                  alternativeText: ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                  }),
                                                                                                                                                  widthUnit: "auto",
                                                                                                                                                  width: 100,
                                                                                                                                                  heightUnit: "auto",
                                                                                                                                                  height: 100,
                                                                                                                                                  iconSize: 14,
                                                                                                                                                  displayAs: "fullImage",
                                                                                                                                                  responsive: true,
                                                                                                                                                  minHeightUnit: "none",
                                                                                                                                                  minHeight: 0,
                                                                                                                                                  maxHeightUnit: "none",
                                                                                                                                                  maxHeight: 0,
                                                                                                                                                  class: "mx-name-image2 mx-unit-test-icon-large"
                                                                                                                                                }
                                                                                                                                              )
                                                                                                                                            ]
                                                                                                                                          }
                                                                                                                                        ),
                                                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                                                          $ConditionalVisibilityWrapper,
                                                                                                                                          {
                                                                                                                                            key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image7$visibility",
                                                                                                                                            $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image7$visibility",
                                                                                                                                            visible: ExpressionProperty({
                                                                                                                                              "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": "_2_Failed" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                            }),
                                                                                                                                            contents: [
                                                                                                                                              /* @__PURE__ */ React.createElement(
                                                                                                                                                $Image,
                                                                                                                                                {
                                                                                                                                                  key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image7",
                                                                                                                                                  $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image7",
                                                                                                                                                  datasource: "image",
                                                                                                                                                  imageObject: WebStaticImageProperty({
                                                                                                                                                    "image": { "uri": "img/UnitTesting$Images$Failed.png" }
                                                                                                                                                  }),
                                                                                                                                                  imageUrl: ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                  }),
                                                                                                                                                  isBackgroundImage: false,
                                                                                                                                                  onClickType: "action",
                                                                                                                                                  alternativeText: ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                  }),
                                                                                                                                                  widthUnit: "auto",
                                                                                                                                                  width: 100,
                                                                                                                                                  heightUnit: "auto",
                                                                                                                                                  height: 100,
                                                                                                                                                  iconSize: 14,
                                                                                                                                                  displayAs: "fullImage",
                                                                                                                                                  responsive: true,
                                                                                                                                                  minHeightUnit: "none",
                                                                                                                                                  minHeight: 0,
                                                                                                                                                  maxHeightUnit: "none",
                                                                                                                                                  maxHeight: 0,
                                                                                                                                                  class: "mx-name-image7 mx-unit-test-icon-large"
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
                                                                                                                                    $Container,
                                                                                                                                    {
                                                                                                                                      key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container9",
                                                                                                                                      $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container9",
                                                                                                                                      class: "mx-name-container9 spacing-outer-left col-left",
                                                                                                                                      renderMode: "div",
                                                                                                                                      content: [
                                                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                                                          $Text,
                                                                                                                                          {
                                                                                                                                            key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text5",
                                                                                                                                            $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text5",
                                                                                                                                            class: "mx-name-text5 text-semibold spacing-outer-bottom-none",
                                                                                                                                            caption: ExpressionProperty({
                                                                                                                                              "expression": { "expr": { "type": "literal", "value": "Start" }, "args": {} }
                                                                                                                                            }),
                                                                                                                                            renderMode: "p"
                                                                                                                                          }
                                                                                                                                        ),
                                                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                                                          $ConditionalVisibilityWrapper,
                                                                                                                                          {
                                                                                                                                            key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text14$visibility",
                                                                                                                                            $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text14$visibility",
                                                                                                                                            visible: ExpressionProperty({
                                                                                                                                              "expression": { "expr": { "type": "function", "name": "!=", "parameters": [{ "type": "function", "name": "trim", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Message" }] }, { "type": "literal", "value": "" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                            }),
                                                                                                                                            contents: [
                                                                                                                                              /* @__PURE__ */ React.createElement(
                                                                                                                                                $Text,
                                                                                                                                                {
                                                                                                                                                  key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text14",
                                                                                                                                                  $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text14",
                                                                                                                                                  class: "mx-name-text14 text-detail",
                                                                                                                                                  caption: ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "Message" }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                  }),
                                                                                                                                                  renderMode: "span"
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
                                                                                                                                ariaHidden: false
                                                                                                                              }
                                                                                                                            )
                                                                                                                          ],
                                                                                                                          ariaHidden: false
                                                                                                                        }
                                                                                                                      )
                                                                                                                    ]
                                                                                                                  }
                                                                                                                ),
                                                                                                                /* @__PURE__ */ React.createElement(
                                                                                                                  $ConditionalVisibilityWrapper,
                                                                                                                  {
                                                                                                                    key: "p.544",
                                                                                                                    $widgetId: "p.544",
                                                                                                                    visible: ExpressionProperty({
                                                                                                                      "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "type" }, { "type": "literal", "value": "UnitTesting.EndActivity" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                    }),
                                                                                                                    contents: [
                                                                                                                      /* @__PURE__ */ React.createElement(
                                                                                                                        $Container,
                                                                                                                        {
                                                                                                                          key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container21",
                                                                                                                          $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container21",
                                                                                                                          class: "mx-name-container21 mx-unit-test-timeline-item mx-unit-test-timeline-item-static",
                                                                                                                          renderMode: "div",
                                                                                                                          content: [
                                                                                                                            /* @__PURE__ */ React.createElement(
                                                                                                                              $Container,
                                                                                                                              {
                                                                                                                                key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container22",
                                                                                                                                $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container22",
                                                                                                                                class: "mx-name-container22 mx-unit-test-timeline-circle",
                                                                                                                                renderMode: "div",
                                                                                                                                ariaHidden: false
                                                                                                                              }
                                                                                                                            ),
                                                                                                                            /* @__PURE__ */ React.createElement(
                                                                                                                              $Container,
                                                                                                                              {
                                                                                                                                key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container11",
                                                                                                                                $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container11",
                                                                                                                                class: "mx-name-container11 mx-unit-test-timeline-static-content mx-unit-test-default-container-gap row-left",
                                                                                                                                renderMode: "div",
                                                                                                                                content: [
                                                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                                                    $Container,
                                                                                                                                    {
                                                                                                                                      key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container33",
                                                                                                                                      $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container33",
                                                                                                                                      class: "mx-name-container33",
                                                                                                                                      renderMode: "div",
                                                                                                                                      content: [
                                                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                                                          $ConditionalVisibilityWrapper,
                                                                                                                                          {
                                                                                                                                            key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image5$visibility",
                                                                                                                                            $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image5$visibility",
                                                                                                                                            visible: ExpressionProperty({
                                                                                                                                              "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": "_3_Success" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                            }),
                                                                                                                                            contents: [
                                                                                                                                              /* @__PURE__ */ React.createElement(
                                                                                                                                                $Image,
                                                                                                                                                {
                                                                                                                                                  key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image5",
                                                                                                                                                  $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image5",
                                                                                                                                                  datasource: "image",
                                                                                                                                                  imageObject: WebStaticImageProperty({
                                                                                                                                                    "image": { "uri": "img/System$WorkflowImages$WorkflowEventEnd.svg" }
                                                                                                                                                  }),
                                                                                                                                                  imageUrl: ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                  }),
                                                                                                                                                  isBackgroundImage: false,
                                                                                                                                                  onClickType: "action",
                                                                                                                                                  alternativeText: ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                  }),
                                                                                                                                                  widthUnit: "auto",
                                                                                                                                                  width: 100,
                                                                                                                                                  heightUnit: "auto",
                                                                                                                                                  height: 100,
                                                                                                                                                  iconSize: 14,
                                                                                                                                                  displayAs: "fullImage",
                                                                                                                                                  responsive: true,
                                                                                                                                                  minHeightUnit: "none",
                                                                                                                                                  minHeight: 0,
                                                                                                                                                  maxHeightUnit: "none",
                                                                                                                                                  maxHeight: 0,
                                                                                                                                                  class: "mx-name-image5 mx-unit-test-icon-large"
                                                                                                                                                }
                                                                                                                                              )
                                                                                                                                            ]
                                                                                                                                          }
                                                                                                                                        ),
                                                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                                                          $ConditionalVisibilityWrapper,
                                                                                                                                          {
                                                                                                                                            key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image4$visibility",
                                                                                                                                            $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image4$visibility",
                                                                                                                                            visible: ExpressionProperty({
                                                                                                                                              "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Result" }, { "type": "literal", "value": "_2_Failed" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                            }),
                                                                                                                                            contents: [
                                                                                                                                              /* @__PURE__ */ React.createElement(
                                                                                                                                                $Image,
                                                                                                                                                {
                                                                                                                                                  key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image4",
                                                                                                                                                  $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image4",
                                                                                                                                                  datasource: "image",
                                                                                                                                                  imageObject: WebStaticImageProperty({
                                                                                                                                                    "image": { "uri": "img/UnitTesting$Images$Failed.png" }
                                                                                                                                                  }),
                                                                                                                                                  imageUrl: ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                  }),
                                                                                                                                                  isBackgroundImage: false,
                                                                                                                                                  onClickType: "action",
                                                                                                                                                  alternativeText: ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                  }),
                                                                                                                                                  widthUnit: "auto",
                                                                                                                                                  width: 100,
                                                                                                                                                  heightUnit: "auto",
                                                                                                                                                  height: 100,
                                                                                                                                                  iconSize: 14,
                                                                                                                                                  displayAs: "fullImage",
                                                                                                                                                  responsive: true,
                                                                                                                                                  minHeightUnit: "none",
                                                                                                                                                  minHeight: 0,
                                                                                                                                                  maxHeightUnit: "none",
                                                                                                                                                  maxHeight: 0,
                                                                                                                                                  class: "mx-name-image4 mx-unit-test-icon-large"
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
                                                                                                                                    $Container,
                                                                                                                                    {
                                                                                                                                      key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container13",
                                                                                                                                      $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container13",
                                                                                                                                      class: "mx-name-container13 spacing-outer-left col-left",
                                                                                                                                      renderMode: "div",
                                                                                                                                      content: [
                                                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                                                          $Text,
                                                                                                                                          {
                                                                                                                                            key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text11",
                                                                                                                                            $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text11",
                                                                                                                                            class: "mx-name-text11 text-semibold spacing-outer-bottom-none",
                                                                                                                                            caption: ExpressionProperty({
                                                                                                                                              "expression": { "expr": { "type": "literal", "value": "End" }, "args": {} }
                                                                                                                                            }),
                                                                                                                                            renderMode: "p"
                                                                                                                                          }
                                                                                                                                        ),
                                                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                                                          $ConditionalVisibilityWrapper,
                                                                                                                                          {
                                                                                                                                            key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text10$visibility",
                                                                                                                                            $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text10$visibility",
                                                                                                                                            visible: ExpressionProperty({
                                                                                                                                              "expression": { "expr": { "type": "function", "name": "!=", "parameters": [{ "type": "function", "name": "trim", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Message" }] }, { "type": "literal", "value": "" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                            }),
                                                                                                                                            contents: [
                                                                                                                                              /* @__PURE__ */ React.createElement(
                                                                                                                                                $Text,
                                                                                                                                                {
                                                                                                                                                  key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text10",
                                                                                                                                                  $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text10",
                                                                                                                                                  class: "mx-name-text10 text-detail",
                                                                                                                                                  caption: ExpressionProperty({
                                                                                                                                                    "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "Message" }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                  }),
                                                                                                                                                  renderMode: "span"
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
                                                                                                                                ariaHidden: false
                                                                                                                              }
                                                                                                                            )
                                                                                                                          ],
                                                                                                                          ariaHidden: false
                                                                                                                        }
                                                                                                                      )
                                                                                                                    ]
                                                                                                                  }
                                                                                                                ),
                                                                                                                /* @__PURE__ */ React.createElement(
                                                                                                                  $ConditionalVisibilityWrapper,
                                                                                                                  {
                                                                                                                    key: "p.566",
                                                                                                                    $widgetId: "p.566",
                                                                                                                    visible: ExpressionProperty({
                                                                                                                      "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "type" }, { "type": "literal", "value": "UnitTesting.ExceptionActivity" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                    }),
                                                                                                                    contents: [
                                                                                                                      /* @__PURE__ */ React.createElement(
                                                                                                                        $Container,
                                                                                                                        {
                                                                                                                          key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container23",
                                                                                                                          $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container23",
                                                                                                                          class: "mx-name-container23 mx-unit-test-timeline-item mx-unit-test-timeline-item-expandable",
                                                                                                                          renderMode: "div",
                                                                                                                          content: [
                                                                                                                            /* @__PURE__ */ React.createElement(
                                                                                                                              $Container,
                                                                                                                              {
                                                                                                                                key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container24",
                                                                                                                                $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container24",
                                                                                                                                class: "mx-name-container24 mx-unit-test-timeline-circle",
                                                                                                                                renderMode: "div",
                                                                                                                                ariaHidden: false
                                                                                                                              }
                                                                                                                            ),
                                                                                                                            /* @__PURE__ */ React.createElement(
                                                                                                                              $Accordion,
                                                                                                                              {
                                                                                                                                key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.accordion2",
                                                                                                                                $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.accordion2",
                                                                                                                                advancedMode: false,
                                                                                                                                groups: [
                                                                                                                                  {
                                                                                                                                    "headerRenderMode": "custom",
                                                                                                                                    "headerText": ExpressionProperty({
                                                                                                                                      "expression": { "expr": { "type": "literal", "value": "Header" }, "args": {} }
                                                                                                                                    }),
                                                                                                                                    "headerHeading": "headingThree",
                                                                                                                                    "headerContent": [
                                                                                                                                      /* @__PURE__ */ React.createElement(
                                                                                                                                        $Container,
                                                                                                                                        {
                                                                                                                                          key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container17",
                                                                                                                                          $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container17",
                                                                                                                                          class: "mx-name-container17 mx-unit-test-default-container-gap row-left",
                                                                                                                                          renderMode: "div",
                                                                                                                                          content: [
                                                                                                                                            /* @__PURE__ */ React.createElement(
                                                                                                                                              $Image,
                                                                                                                                              {
                                                                                                                                                key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image6",
                                                                                                                                                $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.image6",
                                                                                                                                                datasource: "image",
                                                                                                                                                imageObject: WebStaticImageProperty({
                                                                                                                                                  "image": { "uri": "img/UnitTesting$Images$Failed.png" }
                                                                                                                                                }),
                                                                                                                                                imageUrl: ExpressionProperty({
                                                                                                                                                  "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                }),
                                                                                                                                                isBackgroundImage: false,
                                                                                                                                                onClickType: "action",
                                                                                                                                                alternativeText: ExpressionProperty({
                                                                                                                                                  "expression": { "expr": { "type": "literal", "value": "" }, "args": {} }
                                                                                                                                                }),
                                                                                                                                                widthUnit: "auto",
                                                                                                                                                width: 100,
                                                                                                                                                heightUnit: "auto",
                                                                                                                                                height: 100,
                                                                                                                                                iconSize: 14,
                                                                                                                                                displayAs: "fullImage",
                                                                                                                                                responsive: true,
                                                                                                                                                minHeightUnit: "none",
                                                                                                                                                minHeight: 0,
                                                                                                                                                maxHeightUnit: "none",
                                                                                                                                                maxHeight: 0,
                                                                                                                                                class: "mx-name-image6 mx-unit-test-icon-large"
                                                                                                                                              }
                                                                                                                                            ),
                                                                                                                                            /* @__PURE__ */ React.createElement(
                                                                                                                                              $Container,
                                                                                                                                              {
                                                                                                                                                key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container14",
                                                                                                                                                $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container14",
                                                                                                                                                class: "mx-name-container14 spacing-outer-left col-left",
                                                                                                                                                renderMode: "div",
                                                                                                                                                content: [
                                                                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                                                                    $Text,
                                                                                                                                                    {
                                                                                                                                                      key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text18",
                                                                                                                                                      $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text18",
                                                                                                                                                      class: "mx-name-text18 text-semibold spacing-outer-bottom-none",
                                                                                                                                                      caption: ExpressionProperty({
                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "Exception" }, "args": {} }
                                                                                                                                                      }),
                                                                                                                                                      renderMode: "p"
                                                                                                                                                    }
                                                                                                                                                  ),
                                                                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                                                                    $ConditionalVisibilityWrapper,
                                                                                                                                                    {
                                                                                                                                                      key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text20$visibility",
                                                                                                                                                      $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text20$visibility",
                                                                                                                                                      visible: ExpressionProperty({
                                                                                                                                                        "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "function", "name": "trim", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Message" }] }, { "type": "literal", "value": "" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                      }),
                                                                                                                                                      contents: [
                                                                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                                                                          $Text,
                                                                                                                                                          {
                                                                                                                                                            key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text20",
                                                                                                                                                            $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text20",
                                                                                                                                                            class: "mx-name-text20 text-detail",
                                                                                                                                                            caption: ExpressionProperty({
                                                                                                                                                              "expression": { "expr": { "type": "literal", "value": "No message available" }, "args": {} }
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
                                                                                                                                                      key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text19$visibility",
                                                                                                                                                      $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text19$visibility",
                                                                                                                                                      visible: ExpressionProperty({
                                                                                                                                                        "expression": { "expr": { "type": "function", "name": "!=", "parameters": [{ "type": "function", "name": "trim", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Message" }] }, { "type": "literal", "value": "" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                      }),
                                                                                                                                                      contents: [
                                                                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                                                                          $Text,
                                                                                                                                                          {
                                                                                                                                                            key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text19",
                                                                                                                                                            $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text19",
                                                                                                                                                            class: "mx-name-text19 text-detail",
                                                                                                                                                            caption: ExpressionProperty({
                                                                                                                                                              "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "Message" }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                            }),
                                                                                                                                                            renderMode: "span"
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
                                                                                                                                          ariaHidden: false
                                                                                                                                        }
                                                                                                                                      )
                                                                                                                                    ],
                                                                                                                                    "content": [
                                                                                                                                      /* @__PURE__ */ React.createElement(
                                                                                                                                        $Container,
                                                                                                                                        {
                                                                                                                                          key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container25",
                                                                                                                                          $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container25",
                                                                                                                                          class: "mx-name-container25",
                                                                                                                                          renderMode: "div",
                                                                                                                                          content: [
                                                                                                                                            /* @__PURE__ */ React.createElement(
                                                                                                                                              $Text,
                                                                                                                                              {
                                                                                                                                                key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text24",
                                                                                                                                                $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text24",
                                                                                                                                                class: "mx-name-text24 text-semibold",
                                                                                                                                                caption: ExpressionProperty({
                                                                                                                                                  "expression": { "expr": { "type": "literal", "value": "Message" }, "args": {} }
                                                                                                                                                }),
                                                                                                                                                renderMode: "p"
                                                                                                                                              }
                                                                                                                                            ),
                                                                                                                                            /* @__PURE__ */ React.createElement(
                                                                                                                                              $ConditionalVisibilityWrapper,
                                                                                                                                              {
                                                                                                                                                key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text16$visibility",
                                                                                                                                                $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text16$visibility",
                                                                                                                                                visible: ExpressionProperty({
                                                                                                                                                  "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "function", "name": "trim", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Message" }] }, { "type": "literal", "value": "" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                }),
                                                                                                                                                contents: [
                                                                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                                                                    $Text,
                                                                                                                                                    {
                                                                                                                                                      key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text16",
                                                                                                                                                      $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text16",
                                                                                                                                                      class: "mx-name-text16 text-detail",
                                                                                                                                                      caption: ExpressionProperty({
                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "No message available" }, "args": {} }
                                                                                                                                                      }),
                                                                                                                                                      renderMode: "p"
                                                                                                                                                    }
                                                                                                                                                  )
                                                                                                                                                ]
                                                                                                                                              }
                                                                                                                                            ),
                                                                                                                                            /* @__PURE__ */ React.createElement(
                                                                                                                                              $ConditionalVisibilityWrapper,
                                                                                                                                              {
                                                                                                                                                key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text17$visibility",
                                                                                                                                                $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text17$visibility",
                                                                                                                                                visible: ExpressionProperty({
                                                                                                                                                  "expression": { "expr": { "type": "function", "name": "!=", "parameters": [{ "type": "function", "name": "trim", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "Message" }] }, { "type": "literal", "value": "" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                }),
                                                                                                                                                contents: [
                                                                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                                                                    $Text,
                                                                                                                                                    {
                                                                                                                                                      key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text17",
                                                                                                                                                      $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text17",
                                                                                                                                                      class: "mx-name-text17 text-detail",
                                                                                                                                                      caption: ExpressionProperty({
                                                                                                                                                        "expression": { "expr": { "type": "variable", "variable": "currentObject", "path": "Message" }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                      }),
                                                                                                                                                      renderMode: "p"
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
                                                                                                                                        $Container,
                                                                                                                                        {
                                                                                                                                          key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container26",
                                                                                                                                          $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container26",
                                                                                                                                          class: "mx-name-container26 spacing-outer-top-medium",
                                                                                                                                          renderMode: "div",
                                                                                                                                          content: [
                                                                                                                                            /* @__PURE__ */ React.createElement(
                                                                                                                                              $Text,
                                                                                                                                              {
                                                                                                                                                key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text22",
                                                                                                                                                $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text22",
                                                                                                                                                class: "mx-name-text22 text-semibold",
                                                                                                                                                caption: ExpressionProperty({
                                                                                                                                                  "expression": { "expr": { "type": "literal", "value": "Stack trace" }, "args": {} }
                                                                                                                                                }),
                                                                                                                                                renderMode: "p"
                                                                                                                                              }
                                                                                                                                            ),
                                                                                                                                            /* @__PURE__ */ React.createElement(
                                                                                                                                              $ConditionalVisibilityWrapper,
                                                                                                                                              {
                                                                                                                                                key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text31$visibility",
                                                                                                                                                $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text31$visibility",
                                                                                                                                                visible: ExpressionProperty({
                                                                                                                                                  "expression": { "expr": { "type": "function", "name": "=", "parameters": [{ "type": "function", "name": "trim", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "StackTrace" }] }, { "type": "literal", "value": "" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                }),
                                                                                                                                                contents: [
                                                                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                                                                    $Text,
                                                                                                                                                    {
                                                                                                                                                      key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text31",
                                                                                                                                                      $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text31",
                                                                                                                                                      class: "mx-name-text31 text-detail",
                                                                                                                                                      caption: ExpressionProperty({
                                                                                                                                                        "expression": { "expr": { "type": "literal", "value": "No stack trace available" }, "args": {} }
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
                                                                                                                                                key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container27$visibility",
                                                                                                                                                $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container27$visibility",
                                                                                                                                                visible: ExpressionProperty({
                                                                                                                                                  "expression": { "expr": { "type": "function", "name": "!=", "parameters": [{ "type": "function", "name": "trim", "parameters": [{ "type": "variable", "variable": "currentObject", "path": "StackTrace" }] }, { "type": "literal", "value": "" }] }, "args": { "currentObject": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } } }
                                                                                                                                                }),
                                                                                                                                                contents: [
                                                                                                                                                  /* @__PURE__ */ React.createElement(
                                                                                                                                                    $Container,
                                                                                                                                                    {
                                                                                                                                                      key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container27",
                                                                                                                                                      $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.container27",
                                                                                                                                                      class: "mx-name-container27 mx-unit-test-stacktrace",
                                                                                                                                                      renderMode: "div",
                                                                                                                                                      content: [
                                                                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                                                                          $ConditionalVisibilityWrapper,
                                                                                                                                                          {
                                                                                                                                                            key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.actionButton2$visibility",
                                                                                                                                                            $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.actionButton2$visibility",
                                                                                                                                                            visible: ExpressionProperty({
                                                                                                                                                              "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [{ "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" }] }, "args": {} }
                                                                                                                                                            }),
                                                                                                                                                            contents: [
                                                                                                                                                              /* @__PURE__ */ React.createElement(
                                                                                                                                                                $ActionButton,
                                                                                                                                                                {
                                                                                                                                                                  key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.actionButton2",
                                                                                                                                                                  $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.actionButton2",
                                                                                                                                                                  buttonId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.actionButton2",
                                                                                                                                                                  class: "mx-name-actionButton2 mx-unit-test-stacktrace-copy-btn btn-lg",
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
                                                                                                                                                                    "action": { "type": "callNanoflow", "argMap": { "ExceptionActivity": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } }, "config": { "nanoflow": () => ACT_ExceptionActivity_StackTrace_Copy, "allowedRoles": ["Administrator", "User"] }, "disabledDuringExecution": true },
                                                                                                                                                                    "abortOnServerValidation": true
                                                                                                                                                                  })
                                                                                                                                                                }
                                                                                                                                                              )
                                                                                                                                                            ]
                                                                                                                                                          }
                                                                                                                                                        ),
                                                                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                                                                          $Text,
                                                                                                                                                          {
                                                                                                                                                            key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text21",
                                                                                                                                                            $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.text21",
                                                                                                                                                            class: "mx-name-text21 mx-unit-test-stacktrace-preview text-detail",
                                                                                                                                                            caption: ExpressionProperty({
                                                                                                                                                              "expression": { "expr": { "type": "variable", "variable": "UnitTest", "path": "StackTrace" }, "args": { "UnitTest": { "widget": "p.UnitTesting.UnitTestOverview.dataView1", "source": "object" } } }
                                                                                                                                                            }),
                                                                                                                                                            renderMode: "span"
                                                                                                                                                          }
                                                                                                                                                        ),
                                                                                                                                                        /* @__PURE__ */ React.createElement(
                                                                                                                                                          $ConditionalVisibilityWrapper,
                                                                                                                                                          {
                                                                                                                                                            key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.actionButton1$visibility",
                                                                                                                                                            $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.actionButton1$visibility",
                                                                                                                                                            visible: ExpressionProperty({
                                                                                                                                                              "expression": { "expr": { "type": "function", "name": "_hasSomeRole", "parameters": [{ "type": "literal", "value": "Administrator" }, { "type": "literal", "value": "User" }] }, "args": {} }
                                                                                                                                                            }),
                                                                                                                                                            contents: [
                                                                                                                                                              /* @__PURE__ */ React.createElement(
                                                                                                                                                                $ActionButton,
                                                                                                                                                                {
                                                                                                                                                                  key: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.actionButton1",
                                                                                                                                                                  $widgetId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.actionButton1",
                                                                                                                                                                  buttonId: "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.actionButton1",
                                                                                                                                                                  class: "mx-name-actionButton1 spacing-outer-top",
                                                                                                                                                                  renderType: "link",
                                                                                                                                                                  role: "button",
                                                                                                                                                                  buttonClass: "btn-default",
                                                                                                                                                                  caption: ExpressionProperty({
                                                                                                                                                                    "expression": { "expr": { "type": "literal", "value": "Read more..." }, "args": {} }
                                                                                                                                                                  }),
                                                                                                                                                                  tooltip: TextProperty({
                                                                                                                                                                    "value": ""
                                                                                                                                                                  }),
                                                                                                                                                                  action: ActionProperty({
                                                                                                                                                                    "action": { "type": "openPage", "argMap": { "param$ExceptionActivity": { "widget": "p.UnitTesting.SNIP_UnitTest_ActivityTimeline.listView1", "source": "object" } }, "config": { "name": "UnitTesting/ExceptionActivity_StackTrace_View.page.xml", "location": "modal", "resizable": true, "allowedRoles": ["Administrator", "User"] }, "disabledDuringExecution": true },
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
                                                                                                                                                ]
                                                                                                                                              }
                                                                                                                                            )
                                                                                                                                          ],
                                                                                                                                          ariaHidden: false
                                                                                                                                        }
                                                                                                                                      )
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
                                                                                                                                ],
                                                                                                                                collapsible: true,
                                                                                                                                expandBehavior: "singleExpanded",
                                                                                                                                animate: false,
                                                                                                                                showIcon: "right",
                                                                                                                                animateIcon: true,
                                                                                                                                class: "mx-name-accordion2 mx-unit-test-timeline-accordion widget-accordion-bordered-all"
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
                                                                                                            }),
                                                                                                            pageSize: 1e3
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
                                                                              ],
                                                                              ariaHidden: false
                                                                            }
                                                                          )
                                                                        ]
                                                                      }
                                                                    )
                                                                  ],
                                                                  hideFooter: false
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
                                    ]
                                  }
                                )
                              ],
                              hideFooter: false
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
  "Test Suite Overview"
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
