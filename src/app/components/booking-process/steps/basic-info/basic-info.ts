import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { SelectModule } from 'primeng/select';
import { FileUploadModule } from 'primeng/fileupload';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-basic-info',
  standalone: true,
  imports: [
    CommonModule, 
    ButtonModule, 
    InputTextModule, 
    TextareaModule, 
    SelectModule, 
    FileUploadModule, 
    FormsModule
  ],
  templateUrl: './basic-info.html',
  styleUrl: './basic-info.css'
})
export class BasicInfo {
  @Output() onNext = new EventEmitter<void>();
  @Output() onBack = new EventEmitter<void>();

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

  formData = {
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    patient: 'Self',
    symptoms: '',
    reason: ''
  };

  patients = [
    { label: 'Self', value: 'Self' },
    { label: 'Family Member', value: 'Family Member' },
    { label: 'Friend', value: 'Friend' }
  ];
}
