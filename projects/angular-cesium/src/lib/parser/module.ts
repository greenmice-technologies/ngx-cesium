import { ModuleWithProviders, NgModule } from '@angular/core';
import { Parse, PIPES_CONFIG, PipesConfig } from './parse';

@NgModule()
export class NgxCesiumParseModule {
  static forRoot(pipesConfigMap: PipesConfig[]): ModuleWithProviders<any> {
    return {
      ngModule: NgxCesiumParseModule,
      providers: [{provide: PIPES_CONFIG, multi: true, useValue: pipesConfigMap || []}]
    };
  }
}
