import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

type FontVariant = 'cooper' | 'times' | 'avant-garde';

interface NavigationLetter {
  character: string;
  font: FontVariant;
}

interface NavigationLink {
  label: string;
  path: string;
  words: NavigationLetter[][];
}

const LINKS = [
  { label: 'About Me', path: '/about' },
  { label: 'Skills', path: '/skills' },
  { label: 'Education', path: '/education' },
  { label: 'Contacts', path: '/contact' },
  { label: 'Work Experience', path: '/experience' },
  { label: 'Portfolio', path: '/projects' }
];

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
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  protected readonly navigationLinks: NavigationLink[] = LINKS.map((link) => ({
    ...link,
    words: link.label.split(' ').map(styleWord)
  }));
}
