# Doctor Appointment Application

A full-stack web application for managing doctor appointments.

## Project Structure

- **backend/** - ASP.NET Core Web API
- **frontend/** - Angular application

## Prerequisites

- .NET 6.0 or higher
- Node.js 14+ and npm
- SQL Server or SQLite

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Restore dependencies:
   ```bash
   dotnet restore
   ```

3. Run the application:
   ```bash
   dotnet run
   ```

The API will be available at `https://localhost:7139` (or `http://localhost:5139`)

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm start
   ```

The application will be available at `http://localhost:4200`

## Features

- Doctor management (CRUD operations)
- Appointment scheduling
- Real-time notifications
- Responsive UI with modern design

## Technologies Used

### Backend
- ASP.NET Core Web API
- Entity Framework Core
- SQLite/SQL Server

### Frontend
- Angular
- TypeScript
- RxJS
- Bootstrap/CSS

## API Endpoints

### Doctors
- GET `/api/doctors` - Get all doctors
- GET `/api/doctors/{id}` - Get doctor by ID
- POST `/api/doctors` - Create new doctor
- PUT `/api/doctors/{id}` - Update doctor
- DELETE `/api/doctors/{id}` - Delete doctor

### Appointments
- GET `/api/appointments` - Get all appointments
- GET `/api/appointments/{id}` - Get appointment by ID
- POST `/api/appointments` - Create new appointment
- PUT `/api/appointments/{id}` - Update appointment
- DELETE `/api/appointments/{id}` - Delete appointment

## License

MIT
