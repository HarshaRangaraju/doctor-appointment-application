import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { Appointment } from '../../models/models';

@Component({
  selector: 'app-appointment-list',
  templateUrl: './appointment-list.component.html',
  styleUrls: ['./appointment-list.component.css']
})
export class AppointmentListComponent implements OnInit {
  appointments: Appointment[] = [];

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.loadAppointments();
  }

  loadAppointments(): void {
    this.apiService.getAppointments().subscribe({
      next: (data) => {
        this.appointments = data;
      },
      error: (error) => {
        console.error('Error loading appointments:', error);
      }
    });
  }

  deleteAppointment(id: number): void {
    if (confirm('Are you sure you want to cancel this appointment?')) {
      this.apiService.deleteAppointment(id).subscribe({
        next: () => {
          this.loadAppointments();
          alert('Appointment cancelled successfully.');
        },
        error: (error) => {
          console.error('Error cancelling appointment:', error);
        }
      });
    }
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  }
}
