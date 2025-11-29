import { Component, OnInit } from '@angular/core';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.css']
})
export class StudentListComponent implements OnInit {
  students: Student[] = [];
  loading = true;
  error = '';
  showForm = false;
  editingStudent: Student | null = null;

  constructor(private studentService: StudentService) { }

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.loading = true;
    this.error = '';
    this.studentService.getStudents().subscribe({
      next: (data) => {
        this.students = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load students. Please make sure the API is running.';
        this.loading = false;
        console.error('Error loading students:', err);
      }
    });
  }

  getStudentInitials(name: string): string {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }

  getStudentImage(id: number): string {
    // Using placeholder images with different colors based on ID
    const colors = ['667eea', '764ba2', '48c6ef', 'f093fb', 'fad0c4', '6a11cb'];
    const color = colors[id % colors.length];
    return `https://via.placeholder.com/300x250/${color}/ffffff?text=Student`;
  }

  onAddStudent(): void {
    this.editingStudent = null;
    this.showForm = true;
  }

  onEditStudent(student: Student): void {
    this.editingStudent = { ...student };
    this.showForm = true;
  }

  onDeleteStudent(id: number): void {
    if (confirm('Are you sure you want to delete this student?')) {
      this.studentService.deleteStudent(id).subscribe({
        next: () => {
          this.loadStudents();
        },
        error: (err) => {
          this.error = 'Failed to delete student.';
          console.error('Error deleting student:', err);
        }
      });
    }
  }

  onFormSubmit(student: Student): void {
    if (this.editingStudent) {
      // Update existing student
      this.studentService.updateStudent(student.id, student).subscribe({
        next: () => {
          this.showForm = false;
          this.editingStudent = null;
          this.loadStudents();
        },
        error: (err) => {
          this.error = 'Failed to update student.';
          console.error('Error updating student:', err);
        }
      });
    } else {
      // Create new student
      this.studentService.createStudent(student).subscribe({
        next: () => {
          this.showForm = false;
          this.loadStudents();
        },
        error: (err) => {
          this.error = 'Failed to create student.';
          console.error('Error creating student:', err);
        }
      });
    }
  }

  onFormCancel(): void {
    this.showForm = false;
    this.editingStudent = null;
  }
}
