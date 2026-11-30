import { Component } from '@angular/core';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-practice',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './practice.html',
  styleUrl: './practice.scss',
})
export class Practice {}
