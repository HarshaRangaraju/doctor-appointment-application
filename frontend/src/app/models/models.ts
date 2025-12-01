export interface Doctor {
  id: number;
  name: string;
  specialization: string;
  email: string;
}

export interface Appointment {
  id: number;
  doctorId: number;
  patientName: string;
  patientEmail: string;
  appointmentDate: string;
  timeSlot: string;
  reason: string;
  doctor?: Doctor;
}
