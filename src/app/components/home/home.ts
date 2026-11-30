import { Component } from '@angular/core';
import { Hero } from '../hero/hero';
import { Stats } from '../stats/stats';
import { Treatments } from '../treatments/treatments';
import { Pricing } from '../pricing/pricing';
import { Dentists } from '../dentists/dentists';
import { Practice } from '../practice/practice';
import { Nervous } from '../nervous/nervous';
import { Testimonials } from '../testimonials/testimonials';
import { Booking } from '../booking/booking';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Hero, Stats, Treatments, Pricing, Dentists, Practice, Nervous, Testimonials, Booking],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}
