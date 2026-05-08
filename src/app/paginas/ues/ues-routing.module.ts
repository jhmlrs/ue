import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { UesPage } from './ues.page';

const routes: Routes = [
  {
    path: '',
    component: UesPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class UesPageRoutingModule {}
