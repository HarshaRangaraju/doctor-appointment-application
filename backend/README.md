# Backend - ASP.NET Core 6 Web API

## Description
This is an ASP.NET Core 6 Web API for a clinic appointment management system with an in-memory database.

## Features
- Doctor management (CRUD operations)
- Appointment booking and management
- In-memory database using Entity Framework Core
- CORS enabled for Angular frontend
- Swagger API documentation

## Running the Application

### Prerequisites
- .NET 6.0 SDK

### Installation & Run
```bash
cd backend
dotnet restore
dotnet run
```

The API will be available at: `http://localhost:8080`
Swagger documentation: `http://localhost:8080/swagger`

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

## Port Configuration
The backend runs on **port 8080** (configured in Program.cs)
