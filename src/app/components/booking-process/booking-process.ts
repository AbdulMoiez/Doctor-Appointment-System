import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StepsModule } from 'primeng/steps';
import { MenuItem } from 'primeng/api';
import { AppointmentType } from './steps/appointment-type/appointment-type';
import { DateTime } from './steps/date-time/date-time';
import { BasicInfo } from './steps/basic-info/basic-info';
import { Payment } from './steps/payment/payment';
import { Confirmation } from './steps/confirmation/confirmation';

@Component({
  selector: 'app-booking-process',
  standalone: true,
  imports: [
    CommonModule, 
    StepsModule, 
    AppointmentType, 
    DateTime, 
    BasicInfo, 
    Payment,
    Confirmation
  ],
  templateUrl: './booking-process.html',
  styleUrl: './booking-process.css'
})
export class BookingProcess implements OnInit {
  @Output() onBackToInfo = new EventEmitter<void>();
  items: MenuItem[] = [];
  activeIndex: number = 0;

  ngOnInit() {
    this.items = [
      { label: 'Appointment Type' },
      { label: 'Date & Time' },
      { label: 'Basic Information' },
      { label: 'Payment' },
      { label: 'Confirmation' }
    ];
  }

  nextStep() {
    if (this.activeIndex < this.items.length - 1) {
      this.activeIndex++;
    }
  }

  prevStep() {
    if (this.activeIndex > 0) {
      this.activeIndex--;
    }
  }

  goToStep(index: number) {
    this.activeIndex = index;
  }
}
