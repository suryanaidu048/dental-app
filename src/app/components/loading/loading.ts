import {
  AfterViewInit,
  Component,
  ElementRef,
  Inject,
  Input,
  OnDestroy,
  PLATFORM_ID,
  ViewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import lottie, { AnimationItem } from 'lottie-web';

@Component({
  selector: 'app-loading',
  standalone: true,
  imports: [],
  templateUrl: './loading.html',
  styleUrl: './loading.scss',
})
export class Loading implements AfterViewInit, OnDestroy {
  @Input() fading = false;
  @ViewChild('lottieContainer', { static: true })
  container!: ElementRef<HTMLDivElement>;

  private animation?: AnimationItem;
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  async ngAfterViewInit() {
    // lottie-web needs the browser (window/document), so skip it during
    // server-side rendering — the overlay text still shows, and App hides
    // the overlay after its timeout either way.
    if (!this.isBrowser) return;

    try {
      const res = await fetch('/animations/dentist-checking-teeth.json', { signal: AbortSignal.timeout(2000) });
      const animationData = await res.json();
      this.animation = lottie.loadAnimation({
        container: this.container.nativeElement,
        renderer: 'svg',
        loop: true,
        autoplay: true,
        animationData,
      });
    } catch {
      // If the animation fails to load, the overlay still shows the
      // "Lohitha Dental" text and App hides it after its timeout.
    }
  }

  ngOnDestroy() {
    this.animation?.destroy();
  }
}
