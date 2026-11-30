import { Component } from '@angular/core';
import { PRICING_PLANS } from '../../data/dental.data';

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [],
  templateUrl: './pricing.html',
  styleUrl: './pricing.scss',
})
export class Pricing {
  plans = PRICING_PLANS;
}