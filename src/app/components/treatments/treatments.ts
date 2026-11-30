import { Component } from '@angular/core';
import { TREATMENTS, Treatment } from '../../data/dental.data';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-treatments',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './treatments.html',
  styleUrl: './treatments.scss',
})
export class Treatments {
  treatments = TREATMENTS;
  selected: Treatment = TREATMENTS[0];

  select(treatment: Treatment) {
    this.selected = treatment;
  }
}
