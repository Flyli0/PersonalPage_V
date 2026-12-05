import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { LanguageService, MainNavigationKey } from './language';
import { LanguageSwitcher } from './language-switcher';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet, LanguageSwitcher],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private readonly language = inject(LanguageService);

  protected readonly messages = this.language.messages;
  protected readonly navigationLinks = [
    { key: 'home', path: '/' },
    { key: 'about', path: '/about' },
    { key: 'skills', path: '/skills' },
    { key: 'education', path: '/education' },
    { key: 'experience', path: '/experience' },
    { key: 'projects', path: '/projects' },
    { key: 'contact', path: '/contact' }
  ] satisfies { key: MainNavigationKey; path: string }[];
}
