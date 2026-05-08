import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { UesPageRoutingModule } from './ues-routing.module';

import { UesPage } from './ues.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    UesPageRoutingModule
  ],
  declarations: [UesPage]
})
export class UesPageModule {}
