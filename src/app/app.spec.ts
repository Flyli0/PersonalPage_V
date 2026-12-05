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

    await router.navigateByUrl('/projects');
    fixture.detectChanges();
    expect(compiled.querySelector('h1')?.textContent).toContain('Projects');
    expect(compiled.querySelector('.about-background')).toBeNull();
  });
});
