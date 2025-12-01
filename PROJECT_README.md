# Clinic Appointment Management System

A full-stack web application for managing clinic appointments with doctors.

## Technology Stack

### Backend
- **ASP.NET Core 6 Web API**
- **Entity Framework Core** with In-Memory Database
- **Swagger/OpenAPI** for API documentation
- Port: **8080**

### Frontend
- **Angular 16**
- **TypeScript**
- **RxJS** for reactive programming
- Port: **8081**

## Project Structure

```
├── backend/                    # ASP.NET Core 6 Web API
│   ├── Controllers/           # API Controllers
│   ├── Data/                  # Database Context
│   ├── Models/                # Data Models
│   ├── Program.cs             # Application entry point
│   └── backend.csproj         # Project file
│
├── frontend/                   # Angular 16 Application
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/   # Angular Components
│   │   │   ├── models/       # TypeScript Models
│   │   │   ├── services/     # API Services
│   │   │   ├── app.module.ts
│   │   │   └── app.component.ts
│   │   ├── index.html
│   │   ├── main.ts
│   │   └── styles.css
│   ├── angular.json
│   └── package.json
│
└── start-apps.sh              # Script to start both apps
```

## Features

### Backend Features
- RESTful API for doctors and appointments
- CRUD operations for both entities
- In-memory database (no setup required)
- Pre-seeded with sample doctor data
- CORS enabled for frontend integration
- Swagger UI for API testing

### Frontend Features
- Doctor management (view, add, edit, delete)
- Appointment booking with doctor selection
- View all scheduled appointments
- Modern, responsive UI with gradients
- Form validation
- Real-time data updates

## Quick Start

### Option 1: Using the Start Script (Linux/Mac)
```bash
chmod +x start-apps.sh
./start-apps.sh
```

### Option 2: Manual Start

#### Start Backend
```bash
cd backend
dotnet restore
dotnet run
# Backend will run on http://localhost:8080
```

#### Start Frontend (in a new terminal)
```bash
cd frontend
npm install
npm start
# Frontend will run on http://localhost:8081
```

## Access the Application

- **Frontend UI**: http://localhost:8081
- **Backend API**: http://localhost:8080
- **Swagger UI**: http://localhost:8080/swagger

## Port Configuration

⚠️ **Important**: The application is configured to run on specific ports:
- Backend: **Port 8080** (configured in `backend/Program.cs`)
- Frontend: **Port 8081** (configured in `frontend/angular.json`)

These ports are hardcoded and should not be changed.

## API Endpoints

### Doctors API
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/{id}` - Get doctor by ID
- `POST /api/doctors` - Create new doctor
- `PUT /api/doctors/{id}` - Update doctor
- `DELETE /api/doctors/{id}` - Delete doctor

### Appointments API
- `GET /api/appointments` - Get all appointments
- `GET /api/appointments/{id}` - Get appointment by ID
- `POST /api/appointments` - Create new appointment
- `PUT /api/appointments/{id}` - Update appointment
- `DELETE /api/appointments/{id}` - Delete appointment

## Sample Data

The backend is pre-seeded with sample doctors:
1. Dr. Sarah Johnson - Cardiology
2. Dr. Michael Chen - Pediatrics
3. Dr. Emily Brown - Dermatology

## Development

### Backend Development
- Framework: .NET 6.0
- Language: C#
- Database: In-Memory (Entity Framework Core)

### Frontend Development
- Framework: Angular 16
- Language: TypeScript
- HTTP Client: Angular HttpClient
- Forms: Template-driven forms (FormsModule)

## Notes

- The in-memory database is reset every time the backend restarts
- No additional database setup is required
- CORS is pre-configured to allow requests from the frontend
- All data is stored in memory and will be lost when the application stops
