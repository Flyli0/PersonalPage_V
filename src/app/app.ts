import { DOCUMENT } from '@angular/common';
import { Component, DestroyRef, HostListener, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  NavigationCancel,
  NavigationEnd,
  NavigationError,
  NavigationStart,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
  UrlTree
} from '@angular/router';
import { LanguageService, MainNavigationKey } from './language';
import { LanguageSwitcher } from './language-switcher';

type TransitionState = 'idle' | 'expanding' | 'loading' | 'revealing';

interface Point {
  x: number;
  y: number;
}

interface RevealCircle extends Point {
  id: number;
  radius: number;
  delay: number;
}

const CIRCLE_POSITIONS = [
  [0.5, 0.5],
  [0.18, 0.2],
  [0.82, 0.22],
  [0.2, 0.78],
  [0.8, 0.8]
] as const;
const ENTRANCE_DURATION_MS = 700;
const MIN_LOADING_DURATION_MS = 3000;
const REVEAL_DURATION_MS = 1800;

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet, LanguageSwitcher],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private readonly document = inject(DOCUMENT);
  private readonly language = inject(LanguageService);
  private readonly router = inject(Router);
  private initialNavigationComplete = false;
  private navigationLoaded = false;
  private minimumLoadingTimeElapsed = false;
  private pendingClick: { point: Point; time: number } | undefined;
  private deferredDestination: UrlTree | undefined;
  private entranceTimer: ReturnType<typeof setTimeout> | undefined;
  private loadingTimer: ReturnType<typeof setTimeout> | undefined;
  private revealTimer: ReturnType<typeof setTimeout> | undefined;

  protected readonly messages = this.language.messages;
  protected readonly transitionState = signal<TransitionState>('idle');
  protected readonly transitionOrigin = signal<Point>({ x: 0, y: 0 });
  protected readonly viewport = signal({ width: 1280, height: 720 });
  protected readonly viewBox = () => {
    const { width, height } = this.viewport();
    return `0 0 ${width} ${height}`;
  };
  protected readonly revealCircles = () => {
    const { width, height } = this.viewport();
    const radius = Math.ceil(Math.hypot(width, height));

    return CIRCLE_POSITIONS.map(([x, y], id): RevealCircle => ({
      id,
      x: Math.round(width * x),
      y: Math.round(height * y),
      radius,
      delay: id * 90
    }));
  };
  protected readonly navigationLinks = [
    { key: 'home', path: '/' },
    { key: 'about', path: '/about' },
    { key: 'skills', path: '/skills' },
    { key: 'education', path: '/education' },
    { key: 'experience', path: '/experience' },
    { key: 'projects', path: '/projects' },
    { key: 'contact', path: '/contact' }
  ] satisfies { key: MainNavigationKey; path: string }[];

  constructor() {
    this.updateViewport();
    this.initialNavigationComplete = this.router.navigated;
    const destroyRef = inject(DestroyRef);
    const captureClick = (event: MouseEvent) => this.captureNavigationClick(event);
    this.document.addEventListener('click', captureClick, true);
    destroyRef.onDestroy(() => this.document.removeEventListener('click', captureClick, true));
    destroyRef.onDestroy(() => this.clearTimers());

    this.router.events.pipe(takeUntilDestroyed()).subscribe((event) => {
      if (event instanceof NavigationStart) {
        if (this.initialNavigationComplete && this.transitionState() === 'idle') {
          this.beginTransition();
        }
      } else if (event instanceof NavigationEnd) {
        if (!this.initialNavigationComplete) {
          this.initialNavigationComplete = true;
        } else {
          this.completeNavigation();
        }
      } else if (event instanceof NavigationCancel || event instanceof NavigationError) {
        if (this.initialNavigationComplete) {
          this.completeNavigation();
        }
      }
    });
  }

  protected captureNavigationClick(event: MouseEvent): void {
    if (
      !this.initialNavigationComplete ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const target = event.target as Element | null;
    const anchor = target?.closest<HTMLAnchorElement>('a[href]');
    const view = this.document.defaultView;
    if (!anchor || !view || anchor.target === '_blank' || anchor.hasAttribute('download')) {
      return;
    }

    const destination = new URL(anchor.href, view.location.href);
    if (
      destination.origin !== view.location.origin ||
      (destination.pathname === view.location.pathname &&
        destination.search === view.location.search)
    ) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();
    this.deferredDestination = this.router.parseUrl(
      anchor.getAttribute('href') ?? `${destination.pathname}${destination.search}${destination.hash}`
    );
    this.pendingClick = {
      point: event.detail === 0
        ? { x: this.viewport().width / 2, y: this.viewport().height / 2 }
        : { x: event.clientX, y: event.clientY },
      time: Date.now()
    };
    this.beginTransition();
  }

  @HostListener('window:resize')
  protected updateViewport(): void {
    const view = this.document.defaultView;
    if (view) {
      this.viewport.set({ width: view.innerWidth, height: view.innerHeight });
    }
  }

  private beginTransition(): void {
    this.clearTimers();
    this.navigationLoaded = false;
    this.minimumLoadingTimeElapsed = false;

    const viewport = this.viewport();
    const recentClick = this.pendingClick && Date.now() - this.pendingClick.time < 1500
      ? this.pendingClick.point
      : { x: viewport.width / 2, y: viewport.height / 2 };
    this.pendingClick = undefined;
    this.transitionOrigin.set(recentClick);
    this.transitionState.set('expanding');

    this.entranceTimer = setTimeout(() => this.showLoadingScreen(), this.motionDuration(ENTRANCE_DURATION_MS));
  }

  private showLoadingScreen(): void {
    this.transitionState.set('loading');
    this.loadingTimer = setTimeout(() => {
      this.minimumLoadingTimeElapsed = true;
      this.tryRevealPage();
    }, MIN_LOADING_DURATION_MS);

    const destination = this.deferredDestination;
    this.deferredDestination = undefined;
    if (destination) {
      void this.router.navigateByUrl(destination);
    }
  }

  private completeNavigation(): void {
    this.navigationLoaded = true;
    this.tryRevealPage();
  }

  private tryRevealPage(): void {
    if (
      this.transitionState() !== 'loading' ||
      !this.navigationLoaded ||
      !this.minimumLoadingTimeElapsed
    ) {
      return;
    }

    clearTimeout(this.loadingTimer);
    this.transitionState.set('revealing');
    this.revealTimer = setTimeout(() => {
      this.transitionState.set('idle');
      this.clearTimers();
    }, this.motionDuration(REVEAL_DURATION_MS));
  }

  private clearTimers(): void {
    clearTimeout(this.entranceTimer);
    clearTimeout(this.loadingTimer);
    clearTimeout(this.revealTimer);
    this.entranceTimer = undefined;
    this.loadingTimer = undefined;
    this.revealTimer = undefined;
  }

  private motionDuration(duration: number): number {
    return this.document.defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      ? 1
      : duration;
  }
}
