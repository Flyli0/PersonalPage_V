import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the home navigation and all profile section links', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/');
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.home-navigation')).toBeTruthy();
    expect(compiled.querySelectorAll('.home-navigation-link')).toHaveLength(6);
    const aboutLink = compiled.querySelector('.home-navigation-link[href="/about"]');
    expect(aboutLink?.getAttribute('aria-label')).toBe('About Me');

    for (const word of compiled.querySelectorAll('.home-navigation-foreground .home-navigation-word')) {
      const letterCount = word.textContent?.length ?? 0;
      const alternateFontLetters = word.querySelectorAll(
        '.nav-letter-times, .nav-letter-avant-garde'
      );
      expect(alternateFontLetters).toHaveLength(Math.min(3, letterCount));
    }
  });

  it('should switch home and profile content between languages', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const kazakhButton = compiled.querySelector<HTMLButtonElement>(
      '.home-language-switcher [data-language="kz"]'
    );
    kazakhButton?.click();
    fixture.detectChanges();
    expect(compiled.querySelector('.home-navigation-link[href="/about"]')?.getAttribute('aria-label'))
      .toBe('Мен туралы');
    expect(document.documentElement.lang).toBe('kk');

    await router.navigateByUrl('/about');
    fixture.detectChanges();
    expect(compiled.querySelector('h1')?.textContent).toContain('Мен туралы');

    compiled.querySelector<HTMLButtonElement>('.site-header [data-language="lat"]')?.click();
    fixture.detectChanges();
    expect(compiled.querySelector('h1')?.textContent).toContain('De me');
    expect(document.documentElement.lang).toBe('la');
  });

  it('should translate the About Me copy in every supported language', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/about');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const translations = [
      { language: 'eng', prompt: "My name's Kirill", introduction: "I'm a student", background: 'work experience', focus: 'IT fields' },
      { language: 'ru', prompt: 'Меня зовут Кирилл', introduction: 'Я студент', background: 'опыта работы', focus: 'сфер IT' },
      { language: 'kz', prompt: 'Менің атым', introduction: 'Мен студентпін', background: 'жұмыс тәжірибем', focus: 'бағытын' },
      { language: 'lat', prompt: 'Kirillus appellor', introduction: 'Discipulus sum', background: 'Nondum laboris', focus: 'informaticae regiones' }
    ];

    for (const translation of translations) {
      compiled.querySelector<HTMLButtonElement>(
        `.site-header [data-language="${translation.language}"]`
      )?.click();
      fixture.detectChanges();

      const cardCopy = [...compiled.querySelectorAll('.profile-field p')]
        .map((paragraph) => paragraph.textContent ?? '');
      expect(compiled.querySelector('.section-prompt p')?.textContent)
        .toContain(translation.prompt);
      expect(cardCopy[0]).toContain(translation.introduction);
      expect(cardCopy[1]).toContain(translation.background);
      expect(cardCopy[2]).toContain(translation.focus);
    }
  });

  it('should translate Education details while preserving quoted course names', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/education');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const translations = [
      { language: 'eng', school: 'SCHOOL EDUCATION', university: '3rd-year Bachelor', courses: 'Basics of cybersecurity' },
      { language: 'ru', school: 'ШКОЛЬНОЕ ОБРАЗОВАНИЕ', university: '3-й курс бакалавриата', courses: 'Основы кибербезопасности' },
      { language: 'kz', school: 'МЕКТЕП БІЛІМІ', university: '3-курс студенті', courses: 'Киберқауіпсіздік негіздері' },
      { language: 'lat', school: 'EDUCATIO SCHOLASTICA', university: 'Anno tertio', courses: 'Fundamenta securitatis cyberneticae' }
    ];

    for (const translation of translations) {
      compiled.querySelector<HTMLButtonElement>(
        `.showcase-language-switcher [data-language="${translation.language}"]`
      )?.click();
      fixture.detectChanges();

      const items = [...compiled.querySelectorAll('.education-content li')];
      expect(items[0].querySelector('strong')?.textContent)
        .toContain(translation.school);
      expect(items[1].textContent)
        .toContain(translation.university);
      expect(items[2].textContent)
        .toContain(translation.courses);
      expect(items[2].textContent)
        .toContain("'Huawei HCIA computing V3.0'");
      expect(items[2].textContent)
        .toContain("'Cisco netacad Networking '");
    }
  });

  it('should translate project descriptions while keeping project names and links unchanged', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/projects');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const projectNames = [
      'RSA and Digital Signatures',
      'University system on Java',
      'Hashing Algorithms',
      'Algorithms and Data Structures'
    ];
    const projectUrls = [
      'https://github.com/Flyli0/RSA-and-Signatures',
      'https://github.com/Flyli0/OOP_final_Project',
      'https://github.com/Flyli0/Hashing',
      'https://github.com/Flyli0/ADS'
    ];
    const translations = [
      { language: 'eng', fromScratch: 'Built from scratch', oop: 'Very cool OOP' },
      { language: 'ru', fromScratch: 'Реализовано с нуля', oop: 'Очень крутое ООП' },
      { language: 'kz', fromScratch: 'Нөлден бастап жасалған', oop: 'Объектіге бағытталған бағдарламалаудың керемет үлгісі' },
      { language: 'lat', fromScratch: 'Ab initio effectum', oop: 'Programmatio obiectis ordinata valde praeclara' }
    ];

    for (const translation of translations) {
      compiled.querySelector<HTMLButtonElement>(
        `.showcase-language-switcher [data-language="${translation.language}"]`
      )?.click();
      fixture.detectChanges();

      const projects = [...compiled.querySelectorAll('.portfolio-content li')];
      expect(projects).toHaveLength(4);
      expect(projects.map((project) => project.querySelector('a')?.textContent))
        .toEqual(projectNames);
      expect(projects.map((project) => project.querySelector('a')?.getAttribute('href')))
        .toEqual(projectUrls);
      expect(projects[0].querySelector('p')?.textContent)
        .toContain(translation.fromScratch);
      expect(projects[1].querySelector('p')?.textContent)
        .toContain(translation.oop);
      expect(projects[2].querySelector('p')?.textContent)
        .toContain(translation.fromScratch);
      expect(projects[3].querySelector('p')).toBeNull();
    }
  });

  it('should wait for the expanding circle before navigating', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    compiled.querySelector<HTMLAnchorElement>('.home-navigation-link[href="/about"]')?.click();
    fixture.detectChanges();
    expect(router.url).toBe('/');
    expect(compiled.querySelector('.page-transition-circle')).toBeTruthy();

    await new Promise((resolve) => setTimeout(resolve, 750));
    fixture.detectChanges();
    expect(router.url).toBe('/about');
    expect(compiled.querySelector('.page-transition-black-screen')).toBeTruthy();
    fixture.destroy();
  });

  it('should update the reusable section template when navigating between sections', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/about');
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('About me');
    expect(compiled.querySelector('.about-background img[src="starcopyRed.jpg"]')).toBeTruthy();
    expect(compiled.querySelector('.about-background img[src="Hero2.png"]')).toBeTruthy();
    expect(compiled.querySelector('.showtime-message')?.textContent).toBe("It's Showtime!");

    const showcasePages = [
      ['/skills', 'Skills'],
      ['/education', 'Education'],
      ['/contact', 'Contacts'],
      ['/experience', 'Work Experience'],
      ['/projects', 'Portfolio']
    ] as const;

    for (const [path, title] of showcasePages) {
      await router.navigateByUrl(path);
      fixture.detectChanges();
      expect(compiled.querySelector('h1')?.textContent).toContain(title);
      expect(compiled.querySelector('.about-background')).toBeNull();
      expect(compiled.querySelector('.showcase-background img[src="starcopyRed.jpg"]')).toBeTruthy();
      expect(compiled.querySelector('.showcase-background img[src="Hero3.png"]')).toBeTruthy();
      expect(compiled.querySelectorAll('.showcase-shine')).toHaveLength(3);
      expect(compiled.querySelector('.showcase-back-link[href="/"]')).toBeTruthy();
      expect(compiled.querySelectorAll('.showcase-language-switcher button')).toHaveLength(4);

      if (path === '/skills') {
        expect(compiled.querySelectorAll('.skills-content li')).toHaveLength(8);
        expect(compiled.querySelector('.skills-content')?.textContent).toContain('Programming Languages');
        expect(compiled.querySelector('.skills-content')?.textContent).toContain('Digital Signatures');
        expect(compiled.querySelector('.skills-content')?.textContent).toContain('AI-Driven Software Engineering');
        expect(compiled.querySelector('.skills-coming-soon')?.textContent).toBe('Coming soon');
      }

      if (path === '/experience') {
        expect(compiled.querySelector('.experience-coming-soon')?.textContent).toBe('COMING SOON');
      }

      if (path === '/contact') {
        const githubLink = compiled.querySelector<HTMLAnchorElement>('.contact-content a');
        expect(githubLink?.getAttribute('href')).toBe('https://github.com/Flyli0');
        expect(githubLink?.getAttribute('target')).toBe('_blank');
      }
    }
  });
});
