import { Component, Inject, OnDestroy, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';
import { Loading } from './components/loading/loading';

@Component({
  imports: [RouterOutlet, Header, Footer, Loading],
  selector: 'app-root',
  standalone: true,
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App implements OnInit, OnDestroy {
  protected readonly title = signal('dental-app');
  loading = true;
  fading = false;
  private isBrowser: boolean;
  private timers: ReturnType<typeof setTimeout>[] = [];

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit() {
    // Timers must only run in the browser. During SSR (Node) there is no
    // window/IntersectionObserver, and server-side setTimeout timing cannot
    // be relied on to hide the overlay — the client run below does that.
    // If this is the server render, leave loading=true in the HTML and let
    // the hydrated client hide it.
    if (!this.isBrowser) return;

    // Start fading the loading overlay out after ~1.8s, then remove it.
    this.timers.push(setTimeout(() => { this.fading = true; }, 1800));
    this.timers.push(setTimeout(() => { this.loading = false; }, 2150));
    // Hard fallback: never leave the loader up past 2.5s, even if the
    // Lottie fetch fails or an earlier timer is lost.
    this.timers.push(setTimeout(() => { this.fading = true; this.loading = false; }, 2500));
  }

  ngOnDestroy() {
    this.timers.forEach((t) => clearTimeout(t));
  }
}
