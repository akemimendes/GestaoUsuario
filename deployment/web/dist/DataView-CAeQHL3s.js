import { getUI, getData, methodToPromise, AssertionError, getByGuid, MxObject, evaluateActionExpression, toNumber, mapValues, getSession, crash, ValidationError, handleError, onlineData, ensure, offlineData, isOffline, getByGuids, translate, toLinkAddress, cancelChanges, nanoflowEngine, toNanoflowArguments, toRuntimeArguments, DescribedError, getActionArguments$, readUntracked, actionArgumentToExpressionVariable, getOrCrashL, evaluateFormExpression, isVariableMapWithAttribute, expressionVariableToAttributeValue, available, toFriendlyId, Big, getDecimalScale, LogManager, asProperty, useValue, fromComputation$, pageScope, partitionValues, attributeValueToActionArgument, getPageAddressExpressionResult$, dynAvailable, action, runSideEffect, runInAction, subtract, assertIsNonEnumValue, filterValues, HandledError, mapL, loading, withFormSuspension$, fromRequest$, getSubscribedObject$, asDynamicValue$, toObjectItem, fromConstant$, withSideEffect$, asResult, jsxRuntimeExports, reactExports, classNames, ActionContext, useEnsureConstantValues } from './index-BEauhA40.js';

async function synchronize() {
  const ui = getUI(), progressId = ui.showProgress(void 0, true);
  try {
    await getData().synchronizeOffline();
  } finally {
    ui.hideProgress(progressId);
  }
}
async function getUnsavedObjects(currentForm) {
  return await methodToPromise(currentForm, "publish", "submit"), await methodToPromise(currentForm, "publish", "commit"), currentForm.getSubmitObjects();
}
async function openPage(modelerConfig, clientConfig, actionArguments) {
  const [pageParameters, parameters] = (function(actionArguments2) {
    const pageParameters2 = {}, otherArguments = {};
    return Object.keys(actionArguments2).forEach((k) => {
      k.startsWith(PARAMETER_ARGUMENT_PREFIX) ? pageParameters2["$" + k.substring(PARAMETER_ARGUMENT_PREFIX.length)] = actionArguments2[k] : otherArguments[k] = actionArguments2[k];
    }), [pageParameters2, otherArguments];
  })(actionArguments);
  let pageArguments = [{}];
  for (const [name, value] of Object.entries(pageParameters)) if (value) if ("object" in value) pageArguments.forEach((p) => p[name] = value.object);
  else if ("objects" in value) {
    if (1 !== pageArguments.length) throw new AssertionError("Multiple parameters with multiple objects are not supported");
    const args = pageArguments[0];
    pageArguments = value.objects.map((o) => ({ ...args, [name]: o }));
  } else if ("id" in value) {
    const object = await getByGuid(value.id);
    pageArguments.forEach((p) => p[name] = object);
  } else {
    if ("ids" in value) throw new AssertionError("Parameters with multi-selection are not supported");
    "primitive" in value && pageArguments.forEach((p) => p[name] = value.primitive);
  }
  else pageArguments.forEach((p) => p[name] = void 0);
  clientConfig.abortOnClientValidations && await clientConfig.currentForm.triggerValidation(), clientConfig.abortOnServerValidations && await methodToPromise(getData(), "validate", clientConfig.currentForm.getSubmitObjects());
  const formsOpened = await Promise.all(pageArguments.map(async function(args) {
    let specializedSettings;
    if (modelerConfig.specializations) {
      const value = args[modelerConfig.specializations.argument];
      value instanceof MxObject && (specializedSettings = modelerConfig.specializations.pageSettings[value.getEntity()]);
    }
    const settings = specializedSettings ?? modelerConfig, title = settings.title ? await evaluateActionExpression(settings.title, parameters) ?? "" : void 0, numberOfPagesToClose = modelerConfig.numberOfPagesToClose ? toNumber(await evaluateActionExpression(modelerConfig.numberOfPagesToClose, parameters)) : void 0, formParameters = settings.params ? mapValues(settings.params, (p) => getFormParameterValue(args[p])) : mapValues(args, (o) => getFormParameterValue(o));
    function getFormParameterValue(arg) {
      return arg instanceof MxObject ? arg.getGuid() : arg;
    }
    return getUI().openForm2(settings.name, formParameters, title, clientConfig.currentForm, { ...settings, formParams: clientConfig.formParams }, numberOfPagesToClose);
  }));
  return pageArguments.length > 1 ? formsOpened : formsOpened[0];
}
const PARAMETER_ARGUMENT_PREFIX = "param$";
function executeAction(action, clientConfig, actionArguments, callback, errorHandler) {
  const session = getSession();
  function getObject(args) {
    return "$object" in args && args.$object ? "object" in args.$object ? args.$object.object : crash() : void 0;
  }
  function handleError$1(e) {
    errorHandler ? errorHandler(e) : e instanceof ValidationError || handleError(e);
  }
  session.hasSomeRole(action.config.allowedRoles) ? (async function() {
    switch (action.type) {
      case "callMicroflow":
        return (async function(modelerConfig, clientConfig2, actionArguments2) {
          const ui = getUI(), confirmation = modelerConfig.confirmation;
          if (confirmation && !await new Promise((resolve) => ui.confirmation({ cancel: confirmation.cancel, proceed: confirmation.proceed, content: confirmation.question, handler: () => resolve(true), onCancel: () => resolve(false) }))) return;
          if (clientConfig2.beforeExecuteAction && clientConfig2.beforeExecuteAction(), clientConfig2.abortOnClientValidations) switch (modelerConfig.validate) {
            case "node":
              if (!clientConfig2.widgetIsValid) throw new ValidationError();
              break;
            case "view":
              await clientConfig2.currentForm.triggerValidation();
          }
          const progressId = modelerConfig.progress ? ui.showProgress(modelerConfig.progress.message, modelerConfig.progress.modal) : void 0;
          try {
            await methodToPromise(clientConfig2.currentForm, "publish", "submit");
            const validationGuids = clientConfig2.abortOnServerValidations ? clientConfig2.currentForm.getSubmitObjects().map((mxobj) => mxobj.getGuid()) : [];
            return isOffline() ? await offlineData().executeMicroflow(modelerConfig.operationId, toRuntimeArguments(actionArguments2), clientConfig2.currentForm, validationGuids, Boolean(modelerConfig.async)) : await onlineData().executeMicroflow(modelerConfig.operationId, toRuntimeArguments(actionArguments2), clientConfig2.currentForm, validationGuids, Boolean(modelerConfig.async));
          } finally {
            void 0 !== progressId && ui.hideProgress(progressId);
          }
        })(action.config, clientConfig, actionArguments);
      case "callNanoflow":
        return (async function(modelerConfig, clientConfig2, actionArguments2) {
          return clientConfig2.beforeExecuteAction && clientConfig2.beforeExecuteAction(), clientConfig2.abortOnClientValidations && await clientConfig2.currentForm.triggerValidation(), await methodToPromise(clientConfig2.currentForm, "publish", "submit"), nanoflowEngine.execute(modelerConfig.nanoflow, await toNanoflowArguments(actionArguments2), clientConfig2.currentForm);
        })(action.config, clientConfig, actionArguments);
      case "cancelChanges":
        return cancelChanges(action.config, clientConfig);
      case "closePage":
        return (async function(modelerConfig, { currentForm }, parameters) {
          const numberOfPagesToClose = modelerConfig.numberOfPagesToClose ? toNumber(await evaluateActionExpression(modelerConfig.numberOfPagesToClose, parameters)) : 1;
          if (numberOfPagesToClose < 1) throw new AssertionError(`The number of pages to close evaluated to ${numberOfPagesToClose}. It must be at least 1.`);
          return currentForm.closePage(numberOfPagesToClose);
        })(action.config, clientConfig, actionArguments);
      case "doNothing":
        return;
      case "openLink":
        return (async function(config, parameter) {
          const address = "addressAttribute" in config ? await methodToPromise(ensure(parameter), "fetch", config.addressAttribute) : config.address, { href, target = "_self" } = toLinkAddress(address, config.schema) ?? {};
          if (void 0 === href) return void console.error("Attempted to open missing link URL");
          const features = "_blank" === target ? "noopener" : void 0;
          window.open(href, target, features);
        })(action.config, getObject(actionArguments));
      case "openPage":
        return openPage(action.config, clientConfig, actionArguments).then(() => {
        });
      case "saveChanges":
        return (async function(config, { currentForm }) {
          await currentForm.triggerValidation(), currentForm.setSuspend(true);
          try {
            const objectsToCommit = await getUnsavedObjects(currentForm);
            isOffline() ? await new Promise((resolve, reject) => {
              getData().commit({ mxobjs: objectsToCommit, callback: resolve, error: reject });
            }) : await onlineData().executeObjectAction(config.operationId, "commit", objectsToCommit);
            try {
              config.syncAutomatically && await synchronize();
            } finally {
              config.closePage && await methodToPromise(currentForm, "close");
            }
          } finally {
            currentForm.setSuspend(false);
          }
        })(action.config, clientConfig);
      case "signOut":
        return (async function() {
          getSession().isGuest() || (getUI().showProgress(void 0, true), mx.logout());
        })();
      case "synchronize":
        return synchronize();
      case "deleteObject":
        return (async function(config, { currentForm }, parameter) {
          let objects;
          if (parameter) if ("object" in parameter) objects = [parameter.object];
          else if ("objects" in parameter) objects = parameter.objects;
          else if ("id" in parameter) objects = await getByGuids([parameter.id]);
          else {
            if (!("ids" in parameter)) throw new AssertionError();
            objects = await getByGuids(parameter.ids);
          }
          else objects = [];
          const confirmation = translate(objects.length > 1 ? "mxui.widget.DataGrid" : "mxui.sys.UI", "confirm_delete", objects.length.toString()), ui = getUI();
          if (await new Promise((resolve) => ui.confirmation({ content: confirmation, handler: () => {
            resolve(true);
          }, onCancel: () => {
            resolve(false);
          } }))) {
            currentForm.setSuspend(true);
            try {
              isOffline() ? await offlineData().delete(objects) : config.operationId && await onlineData().executeObjectAction(config.operationId, "delete", objects), config.closePage && await methodToPromise(currentForm, "close");
            } finally {
              currentForm.setSuspend(false);
            }
          }
        })(action.config, clientConfig, actionArguments.$object);
      case "createObject":
        return (async function(modelerConfig, clientConfig2, { $object, ...parameters }) {
          const parameter = $object ? "object" in $object ? $object.object : crash() : void 0;
          if ("association" in modelerConfig && void 0 === parameter) throw new AssertionError();
          const ui = getUI(), pid = ui.showProgress("", false);
          try {
            let mxObject;
            mxObject = isOffline(modelerConfig.entity) ? await offlineData().create(modelerConfig.entity) : await onlineData().createObject(modelerConfig.entity, modelerConfig.operationId), modelerConfig.association && mxObject.addReference(modelerConfig.association, parameter.getGuid()), await openPage({ ...modelerConfig.pageSettings, numberOfPagesToClose: modelerConfig.numberOfPagesToClose }, clientConfig2, { [modelerConfig.objectParameter]: { object: mxObject }, ...parameters });
          } finally {
            ui.hideProgress(pid);
          }
        })(action.config, clientConfig, actionArguments);
      case "callExternalAction":
        return (async function(config, { currentForm }, actionObject) {
          config.commit && await currentForm.triggerValidation(), config.closePage && currentForm.setSuspend(true);
          try {
            const confirmation = config.confirmation;
            if (confirmation && !await new Promise((resolve) => getUI().confirmation({ cancel: confirmation.cancel, proceed: confirmation.proceed, content: confirmation.question, handler: () => resolve(true), onCancel: () => resolve(false) }))) return;
            const objectsToCommit = config.commit ? await getUnsavedObjects(currentForm) : [];
            await onlineData().executeExternalAction(config.operationId, actionObject, objectsToCommit), config.closePage && await methodToPromise(currentForm, "close");
          } finally {
            currentForm.setSuspend(false);
          }
        })(action.config, clientConfig, ensure(getObject(actionArguments)));
      default:
        throw new AssertionError();
    }
  })().then((result) => callback?.(result ?? void 0), handleError$1) : session.isGuest() ? getUI().showLogin() : handleError$1(new DescribedError("Unable to execute action because you do not have sufficient permissions."));
}
function createOutputMappers(outputMap, store, widgetId, actionType, predefinedArguments) {
  const outputMappingArgMap = {};
  outputMap && Object.entries(outputMap).forEach(([outputName, outputMapping]) => {
    if (outputMappingArgMap[outputName] = outputMapping.target, "expression" in outputMapping.source) for (const [varName, variable] of Object.entries(outputMapping.source.expression.args)) outputMappingArgMap[varName] = variable;
  });
  const outputMappingArguments$ = getActionArguments$(outputMappingArgMap, store, widgetId, predefinedArguments, "deleteObject" !== actionType, true), outputMappingSetters = Object.values(outputMap ?? {}).map((outputMapping) => (returnValue) => {
    let sourceValue;
    const outputMappingParams = readUntracked(outputMappingArguments$);
    if ("expression" in outputMapping.source) {
      const expressionArgs = {};
      for (const [varName, variable] of Object.entries(outputMapping.source.expression.args)) if ("actionreturnvalue" === variable.source) expressionArgs[varName] = () => returnValue;
      else {
        const param = outputMappingParams[varName];
        param && (expressionArgs[varName] = () => actionArgumentToExpressionVariable(getOrCrashL(param)));
      }
      sourceValue = evaluateFormExpression(outputMapping.source.expression, expressionArgs);
    } else if (isVariableMapWithAttribute(outputMapping.source)) {
      if (!(returnValue instanceof MxObject && returnValue.has(outputMapping.source.path))) throw new Error(`Output mapping source path '${outputMapping.source.path}' does not exist on the returned object`);
      sourceValue = returnValue.get2(outputMapping.source.path);
    } else sourceValue = returnValue;
    const { source, widget } = outputMapping.target, path = isVariableMapWithAttribute(outputMapping.target) ? outputMapping.target.path : void 0, attributeValue = expressionVariableToAttributeValue(sourceValue);
    if ("primitive" === source) {
      const [, setTargetValue] = store.useSlot(widget, source);
      setTargetValue(available(attributeValue));
    } else if ("object" === source && void 0 !== path) {
      const [targetObject$] = store.useSlot(widget, source), targetObjectL = readUntracked(targetObject$);
      if (void 0 === targetObjectL) throw new Error(`Output mapping target object is unavailable for widget ${toFriendlyId(widget)} at path '${path}'`);
      const targetObject = getOrCrashL(targetObjectL);
      if (!targetObject.has(path)) throw new Error(`Widget ${toFriendlyId(widgetId)} is attempting to change the value of attribute "${path}" of entity "${targetObject.getEntity()}" which is not available.`);
      if (targetObject.isReadonlyAttr(path)) throw new Error(`Widget ${toFriendlyId(widgetId)} is attempting to change the value of attribute "${path}" of entity "${targetObject.getEntity()}" which is not writable.`);
      targetObject.set(path, attributeValue instanceof Big ? attributeValue.round(getDecimalScale()) : attributeValue);
    }
  });
  return { callback: outputMappingSetters.length > 0 ? (result) => {
    for (const setter of outputMappingSetters) setter(result);
  } : void 0, outputMappingArguments$ };
}

const logger = LogManager.get().getLogger(), ActionProperty = asProperty((config, store, widgetId) => computeAction(config, store, widgetId));
function computeAction(config, store, widgetId, predefinedArguments, allowExecuteOnLoadingParameters) {
  const [actionsInProgress$, setActionsInProgress] = useValue(`Actions in progress for ${widgetId}`, 0), isExecuting$ = fromComputation$(`Action is executing for ${widgetId}`, () => actionsInProgress$.dependOn() > 0), [isInvalid$] = store.useSlot(widgetId, "isInvalid"), [currentForm$] = store.useSlot(pageScope, "form"), [externalArgs, setExternalArgs] = useValue(`External action parameters for ${widgetId}`, void 0), session = getSession(), hasAnyAllowedRole = session.hasSomeRole(config.action.config.allowedRoles), requiresNamedUser = config.action.config.namedUser ?? false, isAuthorized = hasAnyAllowedRole && !(requiresNamedUser && session.isGuest()), showsLoginDialog = session.isGuest() && !hasAnyAllowedRole, [pageContextArguments, deferredArguments] = partitionValues(config.action.argMap, (value) => "expression" in value ? !Object.values(value.expression.args).some((v) => "actionvariable" === v.source) : "actionvariable" !== value.source), [waitingForParameters$, setWaitingForParameters] = useValue("Waiting for action arguments", false), actionParameters$ = getActionArguments$(pageContextArguments, store, widgetId, predefinedArguments, "deleteObject" !== config.action.type), { callback: outputMappingCallback, outputMappingArguments$ } = createOutputMappers(config.action.outputMap, store, widgetId, config.action.type, predefinedArguments), parametersStatus$ = fromComputation$(`Loadable status for parameters of action for ${widgetId}`, () => {
    const params = Object.values(actionParameters$.dependOn()), outputMappingParams = Object.values(outputMappingArguments$.dependOn());
    let result = "available";
    for (const param of params) {
      if ("unavailable" === param.status) return "unavailable";
      "loading" === param.status && (result = "loading");
    }
    for (const outputParam of outputMappingParams) {
      if ("unavailable" === outputParam.status) return "unavailable";
      "loading" === outputParam.status && (result = "loading");
    }
    return result;
  }), canExecuteLater$ = fromComputation$(`Action for ${widgetId} can execute`, () => (isAuthorized || showsLoginDialog) && "unavailable" !== parametersStatus$.dependOn()), canExecuteNow$ = fromComputation$(`Action for ${widgetId} can execute`, () => (isAuthorized || showsLoginDialog) && "available" === parametersStatus$.dependOn()), allExternalArgs = fromComputation$("Arguments which are predefined or supplied by widget ", () => ({ ...predefinedArguments?.dependOn(), ...mapValues(externalArgs.dependOn() ?? {}, (value) => ({ actionvariable: attributeValueToActionArgument(value, "primitive") })) })), deferredActionParameters = getActionArguments$(deferredArguments, store, widgetId, allExternalArgs, "deleteObject" !== config.action.type, true), disabledDuringExecution = config.action.disabledDuringExecution, address$ = (function({ address, pageAddressExpression }) {
    const pageAddress$ = pageAddressExpression && getPageAddressExpressionResult$(store, actionParameters$, pageAddressExpression);
    return fromComputation$("Address for action", () => {
      const linkAddress = toLinkAddress(address);
      return linkAddress ? dynAvailable(linkAddress) : pageAddress$?.dependOn();
    });
  })(config.action.config);
  return fromComputation$(`Action value for ${widgetId}`, () => {
    const canExecute = allowExecuteOnLoadingParameters ? canExecuteLater$.dependOn() : canExecuteNow$.dependOn(), isExecuting = isExecuting$.dependOn() || waitingForParameters$.dependOn(), address = address$.dependOn();
    return { isAuthorized, canExecute, isExecuting, disabledDuringExecution, address, execute: action((actionVariableArgs) => (allowExecuteOnLoadingParameters ? executeList : execute)(actionVariableArgs)) };
  });
  function executeList(actionVariableArgs) {
    readUntracked(waitingForParameters$) ? logger.debug(`Widget is attempting to execute a ${config.action.type} action which is already waiting for parameters.`) : (setWaitingForParameters(true), runSideEffect(parametersStatus$, (status, dispose) => {
      "available" === status ? (setWaitingForParameters(false), runInAction(() => execute(actionVariableArgs)), dispose()) : "unavailable" === status && (setWaitingForParameters(false), logger.debug(`Widget is attempting to execute a ${config.action.type} action with parameters that became unavailable`), dispose());
    }, true));
  }
  function execute(actionVariableArgs) {
    if (!readUntracked(canExecuteNow$) || disabledDuringExecution && readUntracked(isExecuting$)) return void logger.debug(`Widget is attempting to execute a ${config.action.type} action which is not executable.`);
    !(function(actionVariableArgs2, argumentTypes) {
      if (!argumentTypes || 0 === Object.keys(argumentTypes).length) return;
      const errorMessages = [], missingArguments = subtract(Object.keys(argumentTypes), Object.keys(actionVariableArgs2 ?? {}));
      missingArguments.length > 0 && errorMessages.push(`The action arguments are missing keys: ${missingArguments.join(", ")}.`);
      if (Object.entries(actionVariableArgs2 ?? {}).forEach(([key, value]) => {
        const type = argumentTypes[key];
        if (type) try {
          assertIsNonEnumValue(value, type, true, "Variable");
        } catch (error) {
          if (!(error instanceof AssertionError)) throw error;
          errorMessages.push(error.message);
        }
        else errorMessages.push(`'${key}' is not a valid key for an argument.`);
      }), errorMessages.length > 0) throw new AssertionError(`${errorMessages.join("\n")}`);
    })(actionVariableArgs, config.argumentTypes), setExternalArgs(actionVariableArgs);
    const parameters = { ...mapValues({ ...readUntracked(actionParameters$) }, getOrCrashL), ...filterValues(mapValues({ ...readUntracked(deferredActionParameters) }, getOrCrashL), (value) => (value && "primitive" in value && void 0 !== value.primitive) ?? false) }, isInvalid = readUntracked(isInvalid$), currentForm = ensure(readUntracked(currentForm$))[0];
    setActionsInProgress(readUntracked(actionsInProgress$) + 1), executeAction(config.action, { abortOnClientValidations: !config.skipClientValidation, abortOnServerValidations: config.abortOnServerValidation ?? false, widgetIsValid: !isInvalid, currentForm }, parameters, action(async (result) => {
      outputMappingCallback && outputMappingCallback(result), setActionsInProgress(readUntracked(actionsInProgress$) - 1);
    }), action((e) => {
      setActionsInProgress(readUntracked(actionsInProgress$) - 1), e instanceof HandledError ? handleError(e) : e instanceof ValidationError || handleError(new Error(`An error occurred while executing an action of ${toFriendlyId(widgetId)}: ${e.message}`));
    }));
  }
}

function fromObjectProperty$({ scope, dataSourceId, editable }, store, widgetId, parameters$, fetchData) {
  const shouldLoad$ = getParentIsReady$(scope, store, widgetId);
  let fetchId = -1;
  const rawFetchTrigger$ = fromComputation$(`Load trigger of data source of ${widgetId}`, () => shouldLoad$.dependOn() ? mapL(parameters$.dependOn(), (parameters) => ({ parameters, id: ++fetchId })) : loading()), fetchTrigger$ = withFormSuspension$(store, widgetId, rawFetchTrigger$), fetchResult$ = fromRequest$(`Load data of data source of ${widgetId}`, () => {
    const trigger = fetchTrigger$.dependOn();
    return "available" !== trigger.status ? trigger : fetchData(trigger.value.parameters);
  }), object$ = withObjectSharing$(getSubscribedObject$(widgetId, fetchResult$, store), store, widgetId, editable);
  return asDynamicValue$(fromComputation$(`Returned data of data source of ${widgetId}`, () => mapL(object$.dependOn(), (obj) => toObjectItem(obj, dataSourceId))));
}
function getParentIsReady$(scope, store, widgetId) {
  if (scope) {
    const [parentFirstLoadDone$] = store.useSlot(scope, "firstLoadDone");
    return fromComputation$(`Is parent ${scope} of ${widgetId} ready?`, () => Boolean(parentFirstLoadDone$.dependOn()));
  }
  return fromConstant$(true);
}
function withObjectSharing$(value$, store, widgetId, editable) {
  const [firstLoadDone$, setFirstLoadDone] = store.useSlot(widgetId, "firstLoadDone"), [, setEditableObject] = store.useSlot(widgetId, "editableObject"), [object$, setObject] = store.useSlot(widgetId, "object"), setObjectSlots = (value) => {
    editable && setEditableObject(value), setObject(value);
  };
  return withSideEffect$(`Share object of ${widgetId}`, value$, (value) => {
    if (readUntracked(firstLoadDone$) || setFirstLoadDone("loading" !== value.status), "loading" === value.status) {
      const oldState = readUntracked(object$);
      void 0 !== oldState && "unavailable" !== oldState.status || setObjectSlots(loading());
    } else setObjectSlots(value);
  });
}
function withFirstLoadDoneSharing$(value$, store, widgetId) {
  const [firstLoadDone$, setFirstLoadDone] = store.useSlot(widgetId, "firstLoadDone");
  return withSideEffect$(`Share first load done of ${widgetId}`, value$, (value) => {
    readUntracked(firstLoadDone$) || setFirstLoadDone("loading" !== value.status);
  });
}

const TextProperty = (config) => asResult(dynAvailable(config.value));

function Icon({ icon, altText }) {
  if (!icon) return null;
  switch (icon.type) {
    case "image":
      return jsxRuntimeExports.jsx("img", { src: icon.iconUrl, alt: altText ?? "" });
    case "glyph":
      return jsxRuntimeExports.jsx("span", { className: `glyphicon ${icon.iconClass}`, ...altText ? { "aria-label": altText } : { "aria-hidden": true } });
    case "icon":
      return jsxRuntimeExports.jsx("span", { className: icon.iconClass, ...altText ? { "aria-label": altText } : { "aria-hidden": true } });
  }
}

const isModifierKeyPressed = (e) => e.ctrlKey || e.metaKey || e.altKey || e.shiftKey;

class ActionButton extends reactExports.Component {
  constructor() {
    super(...arguments), this.state = this.deriveState(this.props, { disabled: true, showDisabled: false }), this.onClickHandler = this.onClick.bind(this), this.onKeyDownHandler = this.onKeyDown.bind(this);
  }
  get href() {
    return this.props.action?.address?.value?.href;
  }
  get target() {
    return this.props.action?.address?.value?.target;
  }
  UNSAFE_componentWillReceiveProps(nextProps) {
    this.setState((curState) => this.deriveState(nextProps, curState));
  }
  componentDidMount() {
    this.context?.registerHandler(this.props.buttonId, () => {
      this.props.action && !this.state.disabled && this.props.action.execute();
    });
  }
  componentWillUnmount() {
    window.clearTimeout(this.disableTimeout), this.context?.unregisterHandler(this.props.buttonId);
  }
  shouldAllowBrowserDefault(e) {
    return "link" === this.props.renderType && !!this.href && isModifierKeyPressed(e);
  }
  onClick(e) {
    this.shouldAllowBrowserDefault(e) || (this.suppressEvent(e), "button" === this.props.renderType && this.actionButtonRef.focus(), this.executeAction());
  }
  executeAction() {
    this.props.action && !this.state.disabled && this.props.action.execute();
  }
  onKeyDown(e) {
    this.shouldAllowBrowserDefault(e) || "Enter" !== e.key && " " !== e.key || (this.suppressEvent(e), this.executeAction());
  }
  suppressEvent(e) {
    e.preventDefault(), this.props.action && e.stopPropagation();
  }
  render() {
    return "button" === this.props.renderType ? this.renderButton() : this.renderLink();
  }
  renderButton() {
    const ariaDisabled = this.state.showDisabled ? { "aria-disabled": true } : {};
    return jsxRuntimeExports.jsxs("button", { type: "button", className: classNames("btn", "mx-button", this.props.class, this.props.buttonClass), style: this.props.style, title: this.props.tooltip.value, "aria-label": this.getAriaLabel(), tabIndex: this.props.tabIndex, onClick: this.onClickHandler, onKeyDown: this.onKeyDownHandler, disabled: !!this.props.action && !this.props.action.canExecute, "data-button-id": this.props.buttonId, "data-disabled": this.state.disabled, ref: (e) => {
      this.actionButtonRef = e ?? void 0;
    }, ...this.props.ariaProps ? { "aria-haspopup": this.props.ariaProps.ariaHaspopup, "aria-expanded": this.props.ariaProps.ariaExpanded, "aria-controls": this.props.ariaProps.ariaControls } : null, ...ariaDisabled, children: [this.renderIcon(), " ", this.props.caption.value] });
  }
  renderLink() {
    const ariaDisabled = this.state.showDisabled ? { "aria-disabled": true } : {};
    return jsxRuntimeExports.jsxs("a", { className: classNames("mx-link", this.props.class), style: this.props.style, href: this.href ?? "#", role: this.props.role, title: this.props.tooltip.value, target: this.target, "aria-label": this.getAriaLabel(), tabIndex: !this.props.action || this.props.action.canExecute ? this.props.tabIndex : -1, "data-button-id": this.props.buttonId, "data-disabled": this.state.disabled, ref: (e) => {
      this.actionButtonRef = e ?? void 0;
    }, onClick: this.onClickHandler, onKeyDown: this.onKeyDownHandler, ...this.props.ariaProps ? { "aria-haspopup": this.props.ariaProps.ariaHaspopup, "aria-expanded": this.props.ariaProps.ariaExpanded, "aria-controls": this.props.ariaProps.ariaControls } : null, ...ariaDisabled, children: [this.renderIcon(), " ", this.props.caption.value] });
  }
  getAriaLabel() {
    if (!this.props.caption.value && this.props.tooltip.value) return this.props.tooltip.value;
  }
  renderIcon() {
    return this.props.icon && jsxRuntimeExports.jsx(Icon, { icon: this.props.icon.value });
  }
  deriveState(props, state) {
    const actionValue = props.action;
    return actionValue && !actionValue.canExecute ? { disabled: true, showDisabled: true } : actionValue?.isExecuting && actionValue.disabledDuringExecution ? (this.disableTimeout ?? (this.disableTimeout = window.setTimeout(() => {
      this.setState({ showDisabled: true }), this.disableTimeout = void 0;
    }, 1e3)), { disabled: true, showDisabled: state.showDisabled }) : (window.clearTimeout(this.disableTimeout), this.disableTimeout = void 0, { disabled: false, showDisabled: false });
  }
}
ActionButton.contextType = ActionContext;

var isProduction = false, prefix = "Invariant failed";
function invariant(condition, message) {
  if (isProduction) throw new Error(prefix);
  var provided = "function" == typeof message ? message() : message, value = provided ? "".concat(prefix, ": ").concat(provided) : prefix;
  throw new Error(value);
}
var getRect = function(_ref) {
  var top = _ref.top, right = _ref.right, bottom = _ref.bottom, left = _ref.left;
  return { top, right, bottom, left, width: right - left, height: bottom - top, x: left, y: top, center: { x: (right + left) / 2, y: (bottom + top) / 2 } };
}, shrink = function(target, shrinkBy) {
  return { top: target.top + shrinkBy.top, left: target.left + shrinkBy.left, bottom: target.bottom - shrinkBy.bottom, right: target.right - shrinkBy.right };
}, noSpacing = { top: 0, right: 0, bottom: 0, left: 0 }, parse = function(raw) {
  var value = raw.slice(0, -2);
  if ("px" !== raw.slice(-2)) return 0;
  var result = Number(value);
  return isNaN(result) && (true ? invariant(0, "Could not parse value [raw: " + raw + ", without suffix: " + value + "]") : invariant()), result;
}, calculateBox = function(borderBox, styles) {
  return (function(_ref2) {
    var target, expandBy, borderBox2 = _ref2.borderBox, _ref2$margin = _ref2.margin, margin = void 0 === _ref2$margin ? noSpacing : _ref2$margin, _ref2$border = _ref2.border, border = void 0 === _ref2$border ? noSpacing : _ref2$border, _ref2$padding = _ref2.padding, padding = void 0 === _ref2$padding ? noSpacing : _ref2$padding, marginBox = getRect((expandBy = margin, { top: (target = borderBox2).top - expandBy.top, left: target.left - expandBy.left, bottom: target.bottom + expandBy.bottom, right: target.right + expandBy.right })), paddingBox = getRect(shrink(borderBox2, border)), contentBox = getRect(shrink(paddingBox, padding));
    return { marginBox, borderBox: getRect(borderBox2), paddingBox, contentBox, margin, border, padding };
  })({ borderBox, margin: { top: parse(styles.marginTop), right: parse(styles.marginRight), bottom: parse(styles.marginBottom), left: parse(styles.marginLeft) }, padding: { top: parse(styles.paddingTop), right: parse(styles.paddingRight), bottom: parse(styles.paddingBottom), left: parse(styles.paddingLeft) }, border: { top: parse(styles.borderTopWidth), right: parse(styles.borderRightWidth), bottom: parse(styles.borderBottomWidth), left: parse(styles.borderLeftWidth) } });
}, getBox = function(el) {
  var borderBox = el.getBoundingClientRect(), styles = window.getComputedStyle(el);
  return calculateBox(borderBox, styles);
};
function useLegacyResize(nodeRef, adjustHeight, additionalResizeObservers = []) {
  useEnsureConstantValues(nodeRef, adjustHeight);
  const observersRef = reactExports.useRef([]);
  function startObservingResize(resizeObservers, fireImmediately) {
    const resizeContainer = (function(containerNode) {
      for (; containerNode?.classList.contains("mx-placeholder") || containerNode?.getAttribute("data-widget-wrapper"); ) containerNode = containerNode.parentElement;
      if (!containerNode) return;
      return 1 === resizableContainers.filter((k) => containerNode.classList.contains(k)).length ? containerNode : void 0;
    })(nodeRef.current?.parentElement ?? null);
    if (!resizeContainer) return;
    const dimensionSource = resizeContainer.classList.contains("mx-tabcontainer-pane") ? ensure(resizeContainer.parentElement) : resizeContainer, onResize = () => {
      nodeRef.current && adjustHeight((function(containerNode, dimensionSource2) {
        return "auto" !== dimensionSource2.style.height && 1 === getChildrenCount(containerNode);
      })(resizeContainer, dimensionSource) ? dimensionSource : void 0);
    };
    dimensionSource !== resizeContainer ? (createObserver(observersRef, dimensionSource, { attributes: true, attributeFilter: ["style"] }, onResize), createObserver(observersRef, resizeContainer, { childList: true }, onResize)) : createObserver(observersRef, resizeContainer, { attributes: true, attributeFilter: ["style"], childList: true }, onResize), resizeObservers.forEach(({ node, options }) => {
      node.current && createObserver(observersRef, node.current, options, onResize);
    }), fireImmediately && onResize();
  }
  reactExports.useEffect(() => () => observersRef.current.forEach((o) => o.disconnect()), []), reactExports.useEffect(() => {
    const widgetNode = (domNode = ensure(nodeRef.current), domNode.parentElement?.getAttribute("data-widget-wrapper") ? domNode.parentElement : domNode);
    var domNode;
    const incubatorParent = (function(widgetNode2) {
      return widgetNode2?.parentElement?.classList.contains("mx-placeholder") && widgetNode2.parentElement.parentElement?.classList.contains("mx-incubator") ? widgetNode2.parentElement.parentElement : void 0;
    })(widgetNode);
    if (incubatorParent) {
      const hatchingObserver = createObserver(observersRef, incubatorParent, { childList: true }, (entries) => {
        entries.forEach((entry) => {
          Array.from(entry.removedNodes).includes(widgetNode.parentElement) && (hatchingObserver.disconnect(), startObservingResize(additionalResizeObservers, true));
        });
      });
    } else startObservingResize(additionalResizeObservers, false);
  }, []);
}
function getChildrenCount(containerNode) {
  return Array.from(containerNode.children).reduce((acc, currentChild) => acc + (currentChild.classList.contains("mx-placeholder") ? getChildrenCount(currentChild) : 1), 0);
}
const resizableContainers = ["mx-window-body", "mx-page", "mx-dataview-content", "mx-scrollcontainer-wrapper", "mx-tabcontainer-pane"];
function createObserver(observersRef, target, options, callback) {
  const observer = new MutationObserver(callback);
  return observer.observe(target, options), observersRef.current.push(observer), observer;
}

const DataView = (props) => {
  const dvNode = reactExports.useRef(null), controlsNode = reactExports.useRef(null), contentNode = reactExports.useRef(null), adjustHeightCallback = reactExports.useCallback((container) => {
    !(function(container2, contentNode2, dvNode2, controlsNode2, hasFooter) {
      const content = ensure(contentNode2);
      if (!container2) return content.style.height = "auto", void (content.style.overflow = "");
      const parentBox = getBox(container2), dataView = getBox(dvNode2), remainder = parentBox.contentBox.height - (dataView.marginBox.height - dataView.contentBox.height) - (hasFooter ? getBox(controlsNode2).marginBox.height : 0);
      content.style.height = `${remainder}px`, content.style.overflow = "auto";
    })(container, contentNode.current, dvNode.current, controlsNode.current, !!props.footer);
  }, [props.footer, contentNode, dvNode, controlsNode]);
  return useLegacyResize(dvNode, adjustHeightCallback, [{ node: controlsNode, options: { childList: true, subtree: true, characterData: true } }]), jsxRuntimeExports.jsxs("div", { className: classNames("mx-dataview", props.class), style: props.style, "data-focusindex": props.tabIndex, ref: dvNode, children: [jsxRuntimeExports.jsx("div", { className: "mx-dataview-content", ref: contentNode, children: props.body }), props.emptyMessage.value && "unavailable" === props.object.status && jsxRuntimeExports.jsx("div", { className: "mx-dataview-message", children: jsxRuntimeExports.jsx("div", { children: jsxRuntimeExports.jsx("p", { children: props.emptyMessage.value }) }) }), props.footer && jsxRuntimeExports.jsx("div", { className: "mx-dataview-controls", style: props.hideFooter ? { display: "none" } : {}, ref: controlsNode, children: props.footer })] });
};

export { ActionButton, ActionProperty, DataView, Icon, TextProperty, computeAction, createOutputMappers, executeAction, fromObjectProperty$, getBox, getParentIsReady$, isModifierKeyPressed, useLegacyResize };
