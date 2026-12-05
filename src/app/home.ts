import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { HomeNavigationKey, LanguageService } from './language';
import { LanguageSwitcher } from './language-switcher';

type FontVariant = 'cooper' | 'times' | 'avant-garde';

interface NavigationLetter {
  character: string;
  font: FontVariant;
}

interface NavigationLink {
  key: HomeNavigationKey;
  label: string;
  path: string;
  words: NavigationLetter[][];
}

const LINKS = [
  { key: 'aboutMe', path: '/about' },
  { key: 'skills', path: '/skills' },
  { key: 'education', path: '/education' },
  { key: 'contacts', path: '/contact' },
  { key: 'workExperience', path: '/experience' },
  { key: 'portfolio', path: '/projects' }
] satisfies { key: HomeNavigationKey; path: string }[];

function styleWord(word: string): NavigationLetter[] {
  const alternateFontIndexes = new Set<number>();
  const alternateFontCount = Math.min(3, word.length);

  while (alternateFontIndexes.size < alternateFontCount) {
    alternateFontIndexes.add(Math.floor(Math.random() * word.length));
  }

  return Array.from(word, (character, index) => ({
    character,
    font: alternateFontIndexes.has(index)
      ? Math.random() < 0.5
        ? 'times'
        : 'avant-garde'
      : 'cooper'
  }));
}

@Component({
  selector: 'app-home',
  imports: [RouterLink, RouterLinkActive, LanguageSwitcher],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  private readonly language = inject(LanguageService);

  protected readonly messages = this.language.messages;
  protected readonly navigationLinks = computed<NavigationLink[]>(() => {
    const messages = this.messages();

    return LINKS.map((link) => {
      const label = messages.homeLinks[link.key];
      return {
        ...link,
        label,
        words: label.split(' ').map(styleWord)
      };
    });
  });
}
