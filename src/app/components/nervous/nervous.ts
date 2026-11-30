import { Component } from '@angular/core';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-nervous',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './nervous.html',
  styleUrl: './nervous.scss',
})
export class Nervous {}
