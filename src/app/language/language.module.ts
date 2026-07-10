import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { I18nModule } from '../i18n/i18n.module';
import { LanguagePageRoutingModule } from './language-routing.module';
import { LanguagePage } from './language.page';

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    I18nModule,
    LanguagePageRoutingModule,
  ],
  declarations: [LanguagePage],
})
export class LanguagePageModule {}
