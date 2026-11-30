import { Component } from '@angular/core';
import { DENTISTS } from '../../data/dental.data';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-dentists',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './dentists.html',
  styleUrl: './dentists.scss',
})
export class Dentists {
  dentist = DENTISTS[0];
}
