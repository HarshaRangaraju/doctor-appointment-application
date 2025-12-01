import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <app-notification></app-notification>
    <div class="container">
      <h1>🏥 Clinic Appointment System</h1>
      
      <div class="nav-tabs">
        <button [class.active]="activeTab === 'doctors'" (click)="activeTab = 'doctors'">
          Doctors
        </button>
        <button [class.active]="activeTab === 'appointments'" (click)="activeTab = 'appointments'">
          Book Appointment
        </button>
        <button [class.active]="activeTab === 'view-appointments'" (click)="activeTab = 'view-appointments'">
          View Appointments
        </button>
      </div>

      <div [style.display]="activeTab === 'doctors' ? 'block' : 'none'">
        <app-doctor-list></app-doctor-list>
      </div>

      <div [style.display]="activeTab === 'appointments' ? 'block' : 'none'">
        <app-appointment-form (appointmentCreated)="activeTab = 'view-appointments'"></app-appointment-form>
      </div>

      <div [style.display]="activeTab === 'view-appointments' ? 'block' : 'none'">
        <app-appointment-list></app-appointment-list>
      </div>
    </div>
  `,
  styles: []
})
export class AppComponent {
  activeTab: string = 'doctors';
}
