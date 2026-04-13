import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DoctorInfo } from './components/doctor-info/doctor-info';
import { BookingProcess } from './components/booking-process/booking-process';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, DoctorInfo, BookingProcess],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  currentView = signal<'info' | 'booking'>('info');

  showBooking() {
    this.currentView.set('booking');
  }

  showInfo() {
    this.currentView.set('info');
  }
}

