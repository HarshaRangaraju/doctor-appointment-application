import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { NotificationService } from '../../services/notification.service';
import { Appointment } from '../../models/models';

@Component({
  selector: 'app-appointment-list',
  templateUrl: './appointment-list.component.html',
  styleUrls: ['./appointment-list.component.css']
})
export class AppointmentListComponent implements OnInit {
  appointments: Appointment[] = [];

  constructor(
    private apiService: ApiService,
    private notificationService: NotificationService
  ) { }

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
        const errorMsg = this.getErrorMessage(error);
        this.notificationService.error(`Failed to load appointments: ${errorMsg}`);
      }
    });
  }

  deleteAppointment(id: number): void {
    if (confirm('Are you sure you want to cancel this appointment?')) {
      this.apiService.deleteAppointment(id).subscribe({
        next: () => {
          this.loadAppointments();
          this.notificationService.success('Appointment cancelled successfully.');
        },
        error: (error) => {
          console.error('Error cancelling appointment:', error);
          const errorMsg = this.getErrorMessage(error);
          this.notificationService.error(`Failed to cancel appointment: ${errorMsg}`);
        }
      });
    }
  }

  private getErrorMessage(error: any): string {
    if (error.error?.message) {
      return error.error.message;
    } else if (error.error?.title) {
      return error.error.title;
    } else if (error.message) {
      return error.message;
    } else if (error.status === 0) {
      return 'Cannot connect to server. Please check your connection.';
    } else if (error.status === 400) {
      return 'Invalid request.';
    } else if (error.status === 404) {
      return 'Appointment not found.';
    } else if (error.status === 500) {
      return 'Server error occurred.';
    } else {
      return 'An unexpected error occurred.';
    }
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  }
}
