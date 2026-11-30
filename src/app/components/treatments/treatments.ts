import { Component } from '@angular/core';
import { TREATMENTS, Treatment } from '../../data/dental.data';

@Component({
  selector: 'app-treatments',
  standalone: true,
  imports: [],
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