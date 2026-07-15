/**
 * The interface defines the options object that can be passed to NgxCesiumModule on initialization.
 */
import { PipesConfig } from '../../parser/parse';

export interface ModuleConfiguration {
  fixEntitiesShadows?: boolean;
  customPipes: PipesConfig[];
}
