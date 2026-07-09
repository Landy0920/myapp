import { IonicModule } from '@ionic/angular';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MyQrPage } from './my-qr.page';
import { MyQrPageRoutingModule } from './my-qr-routing.module';

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    MyQrPageRoutingModule
  ],
  declarations: [MyQrPage]
})
export class MyQrPageModule {}
