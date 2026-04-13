import { Component, Output, EventEmitter, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { DatePickerModule } from 'primeng/datepicker';
import { SelectModule } from 'primeng/select';
import { FormsModule } from '@angular/forms';
import { BookingService } from '../../../../services/booking';

@Component({
  selector: 'app-date-time',
  standalone: true,
  imports: [CommonModule, ButtonModule, DatePickerModule, SelectModule, FormsModule],
  templateUrl: './date-time.html',
  styleUrl: './date-time.css'
})
export class DateTime implements OnInit {
  @Output() onNext = new EventEmitter<void>();
  @Output() onBack = new EventEmitter<void>();

  private bookingService = inject(BookingService);

  doctor = {
    name: 'Dr. Michael Brown',
    speciality: 'Psychologist',
    rating: 5.0,
    location: '5th Street - 1011 W 5th St, Suite 120, Austin, TX 78703',
    photo: 'assets/images/doctor.png'
  };

  bookingInfo = {
    service: 'Cardiology (30 Mins)',
    additionalService: 'Echocardiograms',
    dateTime: '10:00 - 11:00 AM, 15, Oct',
    appointmentType: 'Clinic (Wellness Path)'
  };

  selectedDate: Date = new Date(2026, 3, 13);
  timeSlots: string[] = [];
  selectedTime: string = '';

  ngOnInit() {
    this.loadSlots();
  }

  loadSlots() {
    this.bookingService.getTimeSlots(this.selectedDate.toISOString()).subscribe(slots => {
      this.timeSlots = slots;
      if (this.timeSlots.length > 0) {
        this.selectedTime = this.timeSlots[0];
      }
    });
  }

  selectTime(time: string) {
    if (time !== '-') {
      this.selectedTime = time;
    }
  }
}

