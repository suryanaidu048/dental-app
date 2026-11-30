import { Component } from '@angular/core';
import { TESTIMONIALS } from '../../data/dental.data';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss',
})
export class Testimonials {
  stories = TESTIMONIALS;
}