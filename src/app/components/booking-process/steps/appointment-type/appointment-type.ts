import { Component, Output, EventEmitter, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import { BookingService } from '../../../../services/booking';

@Component({
  selector: 'app-appointment-type',
  standalone: true,
  imports: [CommonModule, ButtonModule, RippleModule],
  templateUrl: './appointment-type.html',
  styleUrl: './appointment-type.css'
})
export class AppointmentType implements OnInit {
  @Output() onNext = new EventEmitter<void>();
  @Output() onBack = new EventEmitter<void>();

  private bookingService = inject(BookingService);

  doctor = {
    name: 'Dr. Michael Brown',
    speciality: 'Psychologist',
    location: '5th Street - 1011 W 5th St, Suite 120, Austin, TX 78703',
    photo: 'assets/images/doctor.png'
  };

  // Initialize immediately
  appointmentTypes = [
    { id: 'clinic', label: 'Clinic', icon: 'pi pi-building', active: true },
    { id: 'video', label: 'Video Call', icon: 'pi pi-video', active: false },
    { id: 'audio', label: 'Audio Call', icon: 'pi pi-phone', active: false },
    { id: 'chat', label: 'Chat', icon: 'pi pi-comments', active: false },
    { id: 'home', label: 'Home Visit', icon: 'pi pi-home', active: false }
  ];

  clinics = [
    { name: 'AllCare Family Medicine', address: '3343 Private Lane, Valdosta', distance: '500 Meters', logo: 'assets/images/hospital1.png', active: false },
    { name: 'Vitalplus Clinic', address: '4223 Pleasant Hill Road, Miami, FL 33169', distance: '12 KM', logo: 'assets/images/hospital2.png', active: true },
    { name: 'Wellness Path Chiropractic', address: '418 Patton Lane, Garner, NC 27529', distance: '16 KM', logo: 'assets/images/hospital1.png', active: false }
  ];

  ngOnInit() {
    this.bookingService.getAppointmentTypes().subscribe(types => {
      if (types && types.length > 0) {
        this.appointmentTypes = types.map((t, index) => ({ ...t, active: index === 0 }));
      }
    });

    this.bookingService.getClinics().subscribe(cl => {
      if (cl && cl.length > 0) {
        this.clinics = cl.map((c, index) => ({ ...c, active: index === 1 }));
      }
    });
  }

  selectType(type: any) {
    this.appointmentTypes.forEach(t => t.active = false);
    type.active = true;
  }

  selectClinic(clinic: any) {
    this.clinics.forEach(c => c.active = false);
    clinic.active = true;
  }
}
