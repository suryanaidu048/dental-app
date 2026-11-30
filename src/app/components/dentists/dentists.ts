import { Component } from '@angular/core';
import { DENTISTS } from '../../data/dental.data';

@Component({
  selector: 'app-dentists',
  standalone: true,
  imports: [],
  templateUrl: './dentists.html',
  styleUrl: './dentists.scss',
})
export class Dentists {
  dentists = DENTISTS;
}