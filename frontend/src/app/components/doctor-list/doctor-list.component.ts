import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { NotificationService } from '../../services/notification.service';
import { Doctor } from '../../models/models';

@Component({
  selector: 'app-doctor-list',
  templateUrl: './doctor-list.component.html',
  styleUrls: ['./doctor-list.component.css']
})
export class DoctorListComponent implements OnInit {
  doctors: Doctor[] = [];
  doctorForm: FormGroup;
  editingDoctor: Doctor | null = null;
  isEditMode = false;

  constructor(
    private apiService: ApiService,
    private notificationService: NotificationService,
    private fb: FormBuilder
  ) {
    this.doctorForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      specialization: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      email: ['', [Validators.required, Validators.email]]
    });
  }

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

  addDoctor(): void {
    if (this.doctorForm.invalid) {
      this.markFormGroupTouched(this.doctorForm);
      this.notificationService.warning('Please fill all required fields correctly.');
      return;
    }

    const doctorData: Doctor = {
      id: 0,
      ...this.doctorForm.value
    };

    this.apiService.createDoctor(doctorData).subscribe({
      next: () => {
        this.loadDoctors();
        this.doctorForm.reset();
        this.notificationService.success('Doctor added successfully!');
      },
      error: (error) => {
        console.error('Error adding doctor:', error);
        const errorMsg = this.getErrorMessage(error);
        this.notificationService.error(`Failed to add doctor: ${errorMsg}`);
      }
    });
  }

  editDoctor(doctor: Doctor): void {
    this.editingDoctor = { ...doctor };
    this.isEditMode = true;
    this.doctorForm.patchValue({
      name: doctor.name,
      specialization: doctor.specialization,
      email: doctor.email
    });
  }

  updateDoctor(): void {
    if (this.doctorForm.invalid) {
      this.markFormGroupTouched(this.doctorForm);
      this.notificationService.warning('Please fill all required fields correctly.');
      return;
    }

    if (this.editingDoctor) {
      const updatedDoctor: Doctor = {
        ...this.editingDoctor,
        ...this.doctorForm.value
      };

      this.apiService.updateDoctor(this.editingDoctor.id, updatedDoctor).subscribe({
        next: () => {
          this.loadDoctors();
          this.cancelEdit();
          this.notificationService.success('Doctor updated successfully!');
        },
        error: (error) => {
          console.error('Error updating doctor:', error);
          const errorMsg = this.getErrorMessage(error);
          this.notificationService.error(`Failed to update doctor: ${errorMsg}`);
        }
      });
    }
  }

  deleteDoctor(id: number): void {
    if (confirm('Are you sure you want to delete this doctor?')) {
      this.apiService.deleteDoctor(id).subscribe({
        next: () => {
          this.loadDoctors();
          this.notificationService.success('Doctor deleted successfully!');
        },
        error: (error) => {
          console.error('Error deleting doctor:', error);
          const errorMsg = this.getErrorMessage(error);
          this.notificationService.error(`Failed to delete doctor: ${errorMsg}`);
        }
      });
    }
  }

  cancelEdit(): void {
    this.editingDoctor = null;
    this.isEditMode = false;
    this.doctorForm.reset();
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
      return 'Invalid data provided.';
    } else if (error.status === 404) {
      return 'Doctor not found.';
    } else if (error.status === 500) {
      return 'Server error occurred.';
    } else {
      return 'An unexpected error occurred.';
    }
  }

  // Helper methods for template
  isFieldInvalid(fieldName: string): boolean {
    const field = this.doctorForm.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }

  getFieldError(fieldName: string): string {
    const field = this.doctorForm.get(fieldName);
    if (field?.hasError('required')) {
      return `${this.capitalize(fieldName)} is required.`;
    } else if (field?.hasError('email')) {
      return 'Please enter a valid email address.';
    } else if (field?.hasError('minlength')) {
      return `${this.capitalize(fieldName)} must be at least ${field.errors?.['minlength'].requiredLength} characters.`;
    } else if (field?.hasError('maxlength')) {
      return `${this.capitalize(fieldName)} must not exceed ${field.errors?.['maxlength'].requiredLength} characters.`;
    }
    return '';
  }

  private capitalize(text: string): string {
    return text.charAt(0).toUpperCase() + text.slice(1);
  }
}
