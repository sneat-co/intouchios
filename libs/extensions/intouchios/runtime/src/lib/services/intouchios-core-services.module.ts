import { NgModule } from '@angular/core';
import {
  IIntouchiosAppStateService,
  IntouchiosAppStateService,
} from './intouchios-app-state.service';

// Provides the template UI-state service. The concrete ListService is no longer
// provided here — it is bound to the INTOUCHIOS_SERVICE contract token by
// provideIntouchios() at app bootstrap (the app is the composition root).
@NgModule({
  providers: [
    {
      provide: IIntouchiosAppStateService,
      useClass: IntouchiosAppStateService,
    },
  ],
})
export class IntouchiosCoreServicesModule {}
