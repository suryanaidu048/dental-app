import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TREATMENTS } from '../../data/dental.data';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [FormsModule, RevealDirective],
  templateUrl: './booking.html',
  styleUrl: './booking.scss',
})
export class Booking {
  treatments = TREATMENTS;
  submitted = false;

  form = {
    name: '',
    phone: '',
    treatment: 'Clear Aligners',
    date: '',
    time: '10:00',
  };

  submit() {
    if (this.form.name && this.form.phone && this.form.date) {
      this.submitted = true;
    }
  }
}
