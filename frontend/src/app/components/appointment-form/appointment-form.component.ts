import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { NotificationService } from '../../services/notification.service';
import { Doctor, Appointment } from '../../models/models';

@Component({
  selector: 'app-appointment-form',
  templateUrl: './appointment-form.component.html',
  styleUrls: ['./appointment-form.component.css']
})
export class AppointmentFormComponent implements OnInit {
  @Output() appointmentCreated = new EventEmitter<void>();
  
  doctors: Doctor[] = [];
  appointment: Appointment = {
    id: 0,
    doctorId: 0,
    patientName: '',
    patientEmail: '',
    appointmentDate: '',
    timeSlot: '',
    reason: ''
  };
  
  timeSlots: string[] = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ];

  constructor(
    private apiService: ApiService,
    private notificationService: NotificationService
  ) { }

  ngOnInit(): void {
    this.loadDoctors();
  }

  loadDoctors(): void {
    this.apiService.getDoctors().subscribe({
      next: (data) => {
        this.doctors = data;
      },
      error: (error) => {
        console.error('Error loading doctors:', error);
        this.notificationService.error('Failed to load doctors. Please try again.');
      }
    });
  }

  bookAppointment(): void {
    if (this.appointment.doctorId && this.appointment.patientName && 
        this.appointment.patientEmail && this.appointment.appointmentDate && 
        this.appointment.timeSlot && this.appointment.reason) {
      
      this.apiService.createAppointment(this.appointment).subscribe({
        next: () => {
          this.notificationService.success('Appointment booked successfully!');
          this.appointment = {
            id: 0,
            doctorId: 0,
            patientName: '',
            patientEmail: '',
            appointmentDate: '',
            timeSlot: '',
            reason: ''
          };
          this.appointmentCreated.emit();
        },
        error: (error) => {
          console.error('Error booking appointment:', error);
          this.notificationService.error('Error booking appointment. Please try again.');
        }
      });
    } else {
      this.notificationService.warning('Please fill all fields.');
    }
  }
}
