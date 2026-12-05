import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { LanguageService, SectionContent, SectionKey } from './language';

const SECTION_KEYS = new Set<string>([
  'about',
  'skills',
  'education',
  'experience',
  'projects',
  'contact'
]);

function isSectionKey(value: unknown): value is SectionKey {
  return typeof value === 'string' && SECTION_KEYS.has(value);
}

@Component({
  selector: 'app-profile-section',
  imports: [RouterLink],
  templateUrl: './profile-section.html',
  styleUrl: './profile-section.css'
})
export class ProfileSection {
  private readonly route = inject(ActivatedRoute);
  private readonly language = inject(LanguageService);

  protected readonly messages = this.language.messages;

  protected get isAbout(): boolean {
    return this.route.snapshot.data['section'] === 'about';
  }

  protected get content(): SectionContent {
    const section = this.route.snapshot.data['section'];
    if (isSectionKey(section)) {
      return this.messages().sections[section];
    }

    throw new Error('The profile section route is missing valid section data.');
  }
}
