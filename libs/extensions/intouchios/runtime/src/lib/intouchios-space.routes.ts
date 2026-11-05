import { Route } from '@angular/router';
import { SpaceComponentBaseParams } from '@sneat/space-components';
import { IntouchiosSpaceMenuComponent } from './space-menu/intouchios-space-menu.component';
import { intouchiosRoutes } from './intouchios-routing';

export const intouchiosSpaceRoutes: Route[] = [
  {
    path: '',
    providers: [SpaceComponentBaseParams],
    children: [
      {
        path: '',
        component: IntouchiosSpaceMenuComponent,
        outlet: 'menu',
      },
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'lists',
      },
      ...intouchiosRoutes,
    ],
  },
];
