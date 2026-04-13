import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, delay, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private http = inject(HttpClient);
  private apiUrl = 'api/booking'; // Placeholder URL

  /**
   * Fetch doctor information
   */
  getDoctorInfo(): Observable<any> {
    // For now, returning mock data as the backend is not ready
    const mockDoctor = {
      name: 'Dr. Martin Adian',
      speciality: 'Dentist',
      verified: true,
      qualification: 'BDS, MDS - Oral & Maxillofacial Surgery',
      languages: ['English', 'French', 'German'],
      location: 'No 14, 15th Cross, Old Trafford, UK',
      price: '$100 - $200'
    };
    return of(mockDoctor).pipe(delay(500));
  }

  /**
   * Fetch clinical locations
   */
  getClinics(): Observable<any[]> {
    const mockClinics = [
      { id: 1, name: 'AllCare Family Medicine', address: '3343 Private Lane, Valdosta', distance: '500 Meters', logo: 'assets/images/hospital1.png' },
      { id: 2, name: 'Vitalplus Clinic', address: '4223 Pleasant Hill Road, Miami, FL 33169', distance: '12 KM', logo: 'assets/images/hospital2.png' },
      { id: 3, name: 'Wellness Path Chiropractic', address: '418 Patton Lane, Garner, NC 27529', distance: '16 KM', logo: 'assets/images/hospital1.png' }
    ];
    return of(mockClinics).pipe(delay(500));
  }

  /**
   * Fetch available appointment types
   */
  getAppointmentTypes(): Observable<any[]> {
    const types = [
      { id: 'clinic', label: 'Clinic', icon: 'pi pi-building' },
      { id: 'video', label: 'Video Call', icon: 'pi pi-video' },
      { id: 'audio', label: 'Audio Call', icon: 'pi pi-phone' },
      { id: 'chat', label: 'Chat', icon: 'pi pi-comments' },
      { id: 'home', label: 'Home Visit', icon: 'pi pi-home' }
    ];
    return of(types);
  }

  /**
   * Post booking request
   */
  submitBooking(bookingData: any): Observable<any> {
    console.log('Submitting booking data:', bookingData);
    // return this.http.post(`${this.apiUrl}/submit`, bookingData);
    
    // Mock response
    return of({ success: true, bookingId: 'DCRA' + Math.floor(Math.random() * 90000 + 10000) }).pipe(delay(1000));
  }

  /**
   * Fetch available time slots for a specific date
   */
  getTimeSlots(date: string): Observable<string[]> {
    const slots = [
      '09:45', '10:15', '10:45', '11:15', 
      '13:00', '13:30', '14:00', '14:30', 
      '17:00', '17:30', '18:00', '18:30'
    ];
    return of(slots).pipe(delay(300));
  }
}
