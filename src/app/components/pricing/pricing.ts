import { Component } from '@angular/core';
import { PRICING_PLANS } from '../../data/dental.data';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './pricing.html',
  styleUrl: './pricing.scss',
})
export class Pricing {
  plans = PRICING_PLANS;
}
