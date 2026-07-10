import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { AppLanguage, I18nService, LanguageOption } from '../i18n/i18n.service';

@Component({
  selector: 'app-language',
  templateUrl: './language.page.html',
  styleUrls: ['./language.page.scss'],
  standalone: false,
})
export class LanguagePage {
  constructor(
    readonly i18n: I18nService,
    private readonly location: Location,
  ) {}

  get languages(): LanguageOption[] {
    return this.i18n.languages;
  }

  selectLanguage(language: AppLanguage): void {
    this.i18n.setLanguage(language);
  }

  goBack(): void {
    this.location.back();
  }
}
