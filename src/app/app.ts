import { Component, OnInit, signal } from '@angular/core';
import { Header } from './components/header/header';
import { Hero } from './components/hero/hero';
import { Treatments } from './components/treatments/treatments';
import { Pricing } from './components/pricing/pricing';
import { Dentists } from './components/dentists/dentists';
import { Nervous } from './components/nervous/nervous';
import { Testimonials } from './components/testimonials/testimonials';
import { Booking } from './components/booking/booking';
import { Footer } from './components/footer/footer';
import { Loading } from './components/loading/loading';

@Component({
  imports: [Header, Hero, Treatments, Pricing, Dentists, Nervous, Testimonials, Booking, Footer, Loading],
  selector: 'app-root',
  standalone: true,
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App implements OnInit {
  protected readonly title = signal('dental-app');
  loading = true;
  fading = false;

  ngOnInit() {
    // Start fading the loading overlay out after ~1.8s, then remove it.
    setTimeout(() => {
      this.fading = true;
    }, 1800);
    setTimeout(() => {
      this.loading = false;
    }, 2150);
  }
}
