import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HomeNavigationKey, LanguageService, SectionContent, SectionKey } from './language';
import { LanguageSwitcher } from './language-switcher';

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

const SHOWCASE_NAVIGATION_KEYS: Record<Exclude<SectionKey, 'about'>, HomeNavigationKey> = {
  skills: 'skills',
  education: 'education',
  experience: 'workExperience',
  projects: 'portfolio',
  contact: 'contacts'
};

@Component({
  selector: 'app-profile-section',
  imports: [RouterLink, LanguageSwitcher],
  templateUrl: './profile-section.html',
  styleUrl: './profile-section.css'
})
export class ProfileSection {
  private readonly route = inject(ActivatedRoute);
  private readonly language = inject(LanguageService);

  protected readonly messages = this.language.messages;
  protected readonly skillGroups = [
    { category: 'Programming Languages', items: 'C++, Python, Java, TypeScript, JavaScript' },
    {
      category: 'Software Engineering',
      items: 'Object-Oriented Programming, Data Structures & Algorithms, Design Patterns, UML, Requirements Engineering, REST APIs, Debugging, AI-Driven Software Engineering'
    },
    {
      category: 'Frontend & Backend',
      items: 'Angular, Django, Django REST Framework, HTML, CSS, JWT Authentication'
    },
    {
      category: 'Databases',
      items: 'PostgreSQL, SQL, PL/pgSQL, Relational Database Design'
    },
    { category: 'Networking', items: 'Cisco IOS' },
    {
      category: 'Cybersecurity',
      items: 'AES, RSA, SHA-256, Digital Signatures, Cryptographic Fundamentals'
    },
    {
      category: 'Data Science',
      items: 'Pandas, NumPy, Scikit-learn, Data Preprocessing, Classification, Model Evaluation'
    },
    { category: 'Tools', items: 'PyCharm, PlantUML' }
  ] as const;

  protected get isAbout(): boolean {
    return this.route.snapshot.data['section'] === 'about';
  }

  protected get isShowcase(): boolean {
    const section = this.route.snapshot.data['section'];
    return isSectionKey(section) && section !== 'about';
  }

  protected get isSkills(): boolean {
    return this.route.snapshot.data['section'] === 'skills';
  }

  protected get isEducation(): boolean {
    return this.route.snapshot.data['section'] === 'education';
  }

  protected get isExperience(): boolean {
    return this.route.snapshot.data['section'] === 'experience';
  }

  protected get isContact(): boolean {
    return this.route.snapshot.data['section'] === 'contact';
  }

  protected get isPortfolio(): boolean {
    return this.route.snapshot.data['section'] === 'projects';
  }

  protected get showcaseTitle(): string {
    const section = this.route.snapshot.data['section'];
    if (!isSectionKey(section) || section === 'about') {
      throw new Error('The showcase route is missing valid section data.');
    }

    return this.messages().homeLinks[SHOWCASE_NAVIGATION_KEYS[section]];
  }

  protected get content(): SectionContent {
    const section = this.route.snapshot.data['section'];
    if (isSectionKey(section)) {
      return this.messages().sections[section];
    }

    throw new Error('The profile section route is missing valid section data.');
  }
}
