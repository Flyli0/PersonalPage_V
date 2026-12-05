import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

interface SectionCard {
  label: string;
  placeholder: string;
}

interface SectionContent {
  number: string;
  title: string;
  summary: string;
  prompt: string;
  cards: SectionCard[];
}

const SECTION_CONTENT: Record<string, SectionContent> = {
  about: {
    number: '01',
    title: 'About me',
    summary: 'A personal introduction and professional background.',
    prompt: 'Write a concise introduction in your own words. Focus on your interests, approach, and goals.',
    cards: [
      { label: 'INTRODUCTION', placeholder: '[Add a short personal introduction]' },
      { label: 'PROFESSIONAL BACKGROUND', placeholder: '[Add relevant background and experience]' },
      { label: 'CURRENT FOCUS', placeholder: '[What are you learning or working on?]' }
    ]
  },
  skills: {
    number: '02',
    title: 'Skills',
    summary: 'A clear overview of your technical and interpersonal strengths.',
    prompt: 'Group skills by category and include only tools or abilities you can confidently describe.',
    cards: [
      { label: 'TECHNICAL SKILLS', placeholder: '[Add languages, frameworks, and tools]' },
      { label: 'SOFT SKILLS', placeholder: '[Add relevant interpersonal skills]' },
      { label: 'LANGUAGES', placeholder: '[Add languages and proficiency levels]' }
    ]
  },
  education: {
    number: '03',
    title: 'Education',
    summary: 'Studies, courses, and academic milestones.',
    prompt: 'List your education in reverse chronological order and add relevant subjects or courses.',
    cards: [
      { label: 'INSTITUTION', placeholder: '[Add school, college, or university]' },
      { label: 'PROGRAM / DEGREE', placeholder: '[Add program or qualification]' },
      { label: 'DATES & DETAILS', placeholder: '[Add dates and relevant coursework]' }
    ]
  },
  experience: {
    number: '04',
    title: 'Experience',
    summary: 'Professional roles, responsibilities, and achievements.',
    prompt: 'Describe each role with accurate dates, responsibilities, and outcomes you can verify.',
    cards: [
      { label: 'ROLE & ORGANIZATION', placeholder: '[Add position and organization]' },
      { label: 'DATES', placeholder: '[Add start and end dates]' },
      { label: 'RESPONSIBILITIES & IMPACT', placeholder: '[Add key responsibilities and achievements]' }
    ]
  },
  projects: {
    number: '05',
    title: 'Projects',
    summary: 'Selected work, project descriptions, and technologies.',
    prompt: 'Feature projects you have contributed to. Include your role and the technologies actually used.',
    cards: [
      { label: 'PROJECT NAME', placeholder: '[Add project name and concise description]' },
      { label: 'YOUR CONTRIBUTION', placeholder: '[Describe your role]' },
      { label: 'TECHNOLOGIES & LINKS', placeholder: '[Add technologies and project URLs]' }
    ]
  },
  contact: {
    number: '06',
    title: 'Contact',
    summary: 'Professional contact details and profile links.',
    prompt: 'Share only the contact information and professional profiles you want to make public.',
    cards: [
      { label: 'EMAIL', placeholder: '[Add a professional email address]' },
      { label: 'GITHUB', placeholder: '[Add your GitHub profile URL]' },
      { label: 'LINKEDIN', placeholder: '[Add your LinkedIn profile URL]' }
    ]
  }
};

function isSectionKey(value: unknown): value is keyof typeof SECTION_CONTENT {
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(SECTION_CONTENT, value);
}

@Component({
  selector: 'app-profile-section',
  imports: [RouterLink],
  templateUrl: './profile-section.html',
  styleUrl: './profile-section.css'
})
export class ProfileSection {
  private readonly route = inject(ActivatedRoute);

  protected get content(): SectionContent {
    const section = this.route.snapshot.data['section'];
    if (isSectionKey(section)) {
      return SECTION_CONTENT[section];
    }

    throw new Error('The profile section route is missing valid section data.');
  }
}
