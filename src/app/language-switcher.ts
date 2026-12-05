import { Component, inject } from '@angular/core';
import { LanguageCode, LanguageService } from './language';

interface LanguageOption {
  code: LanguageCode;
  label: string;
}

@Component({
  selector: 'app-language-switcher',
  templateUrl: './language-switcher.html',
  styleUrl: './language-switcher.css',
  host: { class: 'language-switcher-host' }
})
export class LanguageSwitcher {
  protected readonly languageService = inject(LanguageService);
  protected readonly options: LanguageOption[] = [
    { code: 'ru', label: 'Ru' },
    { code: 'kz', label: 'KZ' },
    { code: 'eng', label: 'Eng' },
    { code: 'lat', label: 'Lat' }
  ];
}
