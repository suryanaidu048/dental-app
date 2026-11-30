import { Component, signal } from '@angular/core';
import { Header } from './components/header/header';
import { Hero } from './components/hero/hero';
import { Treatments } from './components/treatments/treatments';
import { Pricing } from './components/pricing/pricing';
import { Dentists } from './components/dentists/dentists';
import { Nervous } from './components/nervous/nervous';
import { Testimonials } from './components/testimonials/testimonials';
import { Booking } from './components/booking/booking';
import { Footer } from './components/footer/footer';

@Component({
  imports: [Header, Hero, Treatments, Pricing, Dentists, Nervous, Testimonials, Booking, Footer],
  selector: 'app-root',
  standalone: true,
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('dental-app');
}