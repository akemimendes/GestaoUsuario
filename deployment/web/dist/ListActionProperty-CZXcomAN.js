import { asProperty, fromConstant$ } from './index-BEauhA40.js';
import { listItemProperty } from './Combobox-Cd-w7eZw.js';
import { computeAction } from './DataView-CAeQHL3s.js';
import './FormGroup-CaxmqHRa.js';

const ListActionProperty = asProperty((config, store, widgetId, propertyPath) => listItemProperty((object) => {
  const predefinedArguments = fromConstant$({ [widgetId]: { object: { object } } });
  return computeAction(config, store, widgetId, predefinedArguments, true);
}, `List action "${widgetId}/${propertyPath}"`, config.dataSourceId));

export { ListActionProperty };
