import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  imports: [CommonModule],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
  standalone: true,
})
export class Header {
  links=[
    {label:'Treatments',href:'#treatments'},
    {label:'Prices',href:'#pricing'},
    {label:'Your dentist',href:'#dentists'},
    {label:'Nervous patients',href:'#nervous'},
  ];
  menuOpen=false;
  toggleMenu(){
    this.menuOpen=!this.menuOpen;
  }
}
