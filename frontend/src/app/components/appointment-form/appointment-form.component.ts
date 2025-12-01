import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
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
  appointmentForm: FormGroup;
  
  timeSlots: string[] = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ];

  constructor(
    private apiService: ApiService,
    private notificationService: NotificationService,
    private fb: FormBuilder
  ) {
    this.appointmentForm = this.fb.group({
      doctorId: [0, [Validators.required, Validators.min(1)]],
      patientName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      patientEmail: ['', [Validators.required, Validators.email]],
      appointmentDate: ['', [Validators.required, this.futureDateValidator]],
      timeSlot: ['', Validators.required],
      reason: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(500)]]
    });
  }

  ngOnInit(): void {
    this.loadDoctors();
    this.setMinDate();
  }

  setMinDate(): void {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const minDate = tomorrow.toISOString().split('T')[0];
    // Store for template use if needed
  }

  futureDateValidator(control: any): { [key: string]: any } | null {
    const selectedDate = new Date(control.value);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate <= today) {
      return { pastDate: true };
    }
    return null;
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
    if (this.appointmentForm.invalid) {
      this.markFormGroupTouched(this.appointmentForm);
      this.notificationService.warning('Please fill all required fields correctly.');
      return;
    }

    const appointmentData: Appointment = {
      id: 0,
      ...this.appointmentForm.value
    };

    this.apiService.createAppointment(appointmentData).subscribe({
      next: () => {
        this.notificationService.success('Appointment booked successfully!');
        this.appointmentForm.reset();
        this.appointmentCreated.emit();
      },
      error: (error) => {
        console.error('Error booking appointment:', error);
        const errorMsg = this.getErrorMessage(error);
        this.notificationService.error(`Failed to book appointment: ${errorMsg}`);
      }
    });
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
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
      return 'Invalid appointment data provided.';
    } else if (error.status === 404) {
      return 'Doctor not found.';
    } else if (error.status === 409) {
      return 'Time slot already booked. Please choose another time.';
    } else if (error.status === 500) {
      return 'Server error occurred.';
    } else {
      return 'An unexpected error occurred.';
    }
  }

  get minDate(): string {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  }

  // Helper methods for template
  isFieldInvalid(fieldName: string): boolean {
    const field = this.appointmentForm.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }

  getFieldError(fieldName: string): string {
    const field = this.appointmentForm.get(fieldName);
    if (field?.hasError('required')) {
      return `${this.capitalize(fieldName)} is required.`;
    } else if (field?.hasError('email')) {
      return 'Please enter a valid email address.';
    } else if (field?.hasError('minlength')) {
      return `${this.capitalize(fieldName)} must be at least ${field.errors?.['minlength'].requiredLength} characters.`;
    } else if (field?.hasError('maxlength')) {
      return `${this.capitalize(fieldName)} must not exceed ${field.errors?.['maxlength'].requiredLength} characters.`;
    } else if (field?.hasError('min')) {
      return 'Please select a doctor.';
    } else if (field?.hasError('pastDate')) {
      return 'Please select a future date.';
    }
    return '';
  }

  private capitalize(text: string): string {
    // Handle camelCase field names
    const formatted = text.replace(/([A-Z])/g, ' $1').toLowerCase();
    return formatted.charAt(0).toUpperCase() + formatted.slice(1);
  }
}
