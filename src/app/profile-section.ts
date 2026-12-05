import { DOCUMENT } from '@angular/common';
import { Component, ElementRef, inject, signal, ViewChild } from '@angular/core';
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
  private readonly document = inject(DOCUMENT);
  private readonly route = inject(ActivatedRoute);
  private readonly language = inject(LanguageService);

  protected readonly messages = this.language.messages;
  protected readonly showtimePositioned = signal(false);

  @ViewChild('showtimeMessage')
  protected set showtimeMessage(elementRef: ElementRef<HTMLParagraphElement> | undefined) {
    if (!elementRef) {
      this.showtimePositioned.set(false);
      return;
    }

    this.showtimePositioned.set(false);
    const view = this.document.defaultView;
    if (!view) {
      return;
    }

    const positionMessage = () => {
      const rect = elementRef.nativeElement.getBoundingClientRect();
      elementRef.nativeElement.style.setProperty(
        '--stamp-x',
        `${view.innerWidth / 2 - rect.left - rect.width / 2}px`
      );
      elementRef.nativeElement.style.setProperty(
        '--stamp-y',
        `${view.innerHeight / 2 - rect.top - rect.height / 2}px`
      );
      this.showtimePositioned.set(true);
    };

    if (view.requestAnimationFrame) {
      view.requestAnimationFrame(positionMessage);
    } else {
      view.setTimeout(positionMessage, 0);
    }
  }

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
