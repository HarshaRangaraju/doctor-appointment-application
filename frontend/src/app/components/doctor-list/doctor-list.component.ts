import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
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

  constructor(private apiService: ApiService) { }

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
      }
    });
  }

  addDoctor(): void {
    if (this.newDoctor.name && this.newDoctor.specialization && this.newDoctor.email) {
      this.apiService.createDoctor(this.newDoctor).subscribe({
        next: () => {
          this.loadDoctors();
          this.newDoctor = { id: 0, name: '', specialization: '', email: '' };
        },
        error: (error) => {
          console.error('Error adding doctor:', error);
        }
      });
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
        },
        error: (error) => {
          console.error('Error updating doctor:', error);
        }
      });
    }
  }

  deleteDoctor(id: number): void {
    if (confirm('Are you sure you want to delete this doctor?')) {
      this.apiService.deleteDoctor(id).subscribe({
        next: () => {
          this.loadDoctors();
        },
        error: (error) => {
          console.error('Error deleting doctor:', error);
        }
      });
    }
  }

  cancelEdit(): void {
    this.editingDoctor = null;
  }
}
