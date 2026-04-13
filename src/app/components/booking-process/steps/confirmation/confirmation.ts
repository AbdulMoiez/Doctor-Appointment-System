import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-confirmation',
  standalone: true,
  imports: [CommonModule, ButtonModule],
  templateUrl: './confirmation.html',
  styleUrl: './confirmation.css'
})
export class Confirmation {
  @Output() onNext = new EventEmitter<void>(); // Used for "Start New Booking"

  doctor = {
    name: 'Dr. Michael Brown',
    photo: 'assets/images/doctor.png'
  };

  booking = {
    number: 'DCRA12565',
    service: 'Cardiology (30 Mins)',
    additionalService: 'Echocardiograms',
    dateTime: '10:00 - 11:00 AM, 15, Oct 2025',
    appointmentType: 'Clinic',
    clinicName: 'Wellness Path',
    location: 'View Location'
  };
}
