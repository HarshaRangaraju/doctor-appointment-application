import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.css']
})
export class StudentFormComponent implements OnInit {
  @Input() student: Student | null = null;
  @Output() submitForm = new EventEmitter<Student>();
  @Output() cancelForm = new EventEmitter<void>();

  formData: Student = {
    id: 0,
    name: '',
    email: '',
    age: 18,
    course: ''
  };

  courses = [
    'Computer Science',
    'Information Technology',
    'Software Engineering',
    'Data Science',
    'Business Administration',
    'Engineering',
    'Mathematics',
    'Physics'
  ];

  ngOnInit(): void {
    if (this.student) {
      this.formData = { ...this.student };
    }
  }

  onSubmit(): void {
    if (this.isFormValid()) {
      this.submitForm.emit(this.formData);
    }
  }

  onCancel(): void {
    this.cancelForm.emit();
  }

  isFormValid(): boolean {
    return !!(
      this.formData.name.trim() &&
      this.formData.email.trim() &&
      this.formData.age > 0 &&
      this.formData.course.trim()
    );
  }
}
