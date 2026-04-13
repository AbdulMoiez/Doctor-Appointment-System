import { Component, Output, EventEmitter, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { BadgeModule } from 'primeng/badge';
import { TagModule } from 'primeng/tag';
import { BookingService } from '../../services/booking';

@Component({
  selector: 'app-doctor-info',
  standalone: true,
  imports: [CommonModule, ButtonModule, BadgeModule, TagModule],
  templateUrl: './doctor-info.html',
  styleUrl: './doctor-info.css',
})
export class DoctorInfo implements OnInit {
  @Output() onBook = new EventEmitter<void>();
  private bookingService = inject(BookingService);

  // Initialize with full data immediately to prevent "empty" load state
  doctor: any = {
    name: 'Dr. Martin Adian',
    speciality: 'Dentist',
    verified: true,
    qualification: 'BDS, MDS - Oral & Maxillofacial Surgery',
    languages: ['English', 'French', 'German'],
    location: 'No 14, 15th Cross, Old Trafford, UK',
    price: '$100 - $200',
    stats: [
      { label: 'Nearly 200+ Appointment Booked', icon: 'pi pi-calendar-plus', color: '#3B82F6', bgColor: '#EFF6FF' },
      { label: 'In Practice for 21 Years', icon: 'pi pi-briefcase', color: '#6366F1', bgColor: '#EEF2FF' },
      { label: '15+ Awards', icon: 'pi pi-bookmark-fill', color: '#22C55E', bgColor: '#F0FDF4' }
    ],
    details: [
      { label: 'Full Time, Online Therapy Available', icon: 'pi pi-clock' },
      { label: 'Royal Prince Alfred Hospital', icon: 'pi pi-building' },
      { label: 'Accepting New Patients', icon: 'pi pi-check-circle', success: true }
    ],
    experience: [
      {
        hospital: 'Cambridge University Hospital, NHS Foundation Trust Cambridge',
        speciality: 'ENT',
        location: 'Cambridge',
        period: 'Dec 2020 - Jan 2022',
        duration: '2 Years 2 months',
        description: 'Experienced in a wide variety of medical settings, with particular expertise in diagnostics, primary care and emergency medicine.',
        logo: 'assets/images/hospital1.png'
      },
      {
        hospital: 'Hill Medical Hospital, Newcastle',
        speciality: 'ENT',
        location: 'Cambridge',
        period: 'Dec 2022 - Jan 2022',
        duration: '1 Years 1 months',
        description: 'Experienced in a wide variety of medical settings, with particular expertise in diagnostics, primary care and emergency medicine.',
        logo: 'assets/images/hospital2.png'
      }
    ]
  };

  ngOnInit() {
    // Refresh from service (simulating real API update)
    this.bookingService.getDoctorInfo().subscribe(data => {
      if (data) Object.assign(this.doctor, data);
    });
  }

  activeTab: string = 'Doctor Bio';
  tabs: string[] = ['Doctor Bio', 'Experience', 'Speciality', 'Clinics', 'Review'];

  setActiveTab(tab: string) {
    this.activeTab = tab;
  }
}
