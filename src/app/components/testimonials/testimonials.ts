import { Component } from '@angular/core';
import { TESTIMONIALS } from '../../data/dental.data';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss',
})
export class Testimonials {
  stories = TESTIMONIALS;
}
