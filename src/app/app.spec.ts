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

  it('should update the reusable section template when navigating between sections', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/about');
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('h1')?.textContent).toContain('About me');

    await router.navigateByUrl('/projects');
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('h1')?.textContent).toContain('Projects');
  });
});
