import { Component, OnInit } from '@angular/core';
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
  newDoctor: Doctor = { id: 0, name: '', specialization: '', email: '' };
  editingDoctor: Doctor | null = null;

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

  addDoctor(): void {
    if (this.newDoctor.name && this.newDoctor.specialization && this.newDoctor.email) {
      this.apiService.createDoctor(this.newDoctor).subscribe({
        next: () => {
          this.loadDoctors();
          this.newDoctor = { id: 0, name: '', specialization: '', email: '' };
          this.notificationService.success('Doctor added successfully!');
        },
        error: (error) => {
          console.error('Error adding doctor:', error);
          this.notificationService.error('Failed to add doctor. Please try again.');
        }
      });
    } else {
      this.notificationService.warning('Please fill all doctor fields.');
    }
  }

  editDoctor(doctor: Doctor): void {
    this.editingDoctor = { ...doctor };
  }

  updateDoctor(): void {
    if (this.editingDoctor) {
      this.apiService.updateDoctor(this.editingDoctor.id, this.editingDoctor).subscribe({
        next: () => {
          this.loadDoctors();
          this.editingDoctor = null;
          this.notificationService.success('Doctor updated successfully!');
        },
        error: (error) => {
          console.error('Error updating doctor:', error);
          this.notificationService.error('Failed to update doctor. Please try again.');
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
          this.notificationService.error('Failed to delete doctor. Please try again.');
        }
      });
    }
  }

  cancelEdit(): void {
    this.editingDoctor = null;
  }
}
