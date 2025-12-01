# Project Architecture Diagram

## System Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         CLINIC APPOINTMENT SYSTEM                           │
└─────────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────────┐
│                              FRONTEND (Port 8081)                            │
│                                 Angular 16                                   │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌──────────────────┐   ┌──────────────────┐   ┌──────────────────┐       │
│  │  Doctor List     │   │ Appointment Form │   │ Appointment List │       │
│  │  Component       │   │   Component      │   │   Component      │       │
│  ├──────────────────┤   ├──────────────────┤   ├──────────────────┤       │
│  │ • View doctors   │   │ • Select doctor  │   │ • View appts     │       │
│  │ • Add doctor     │   │ • Patient info   │   │ • Cancel appts   │       │
│  │ • Edit doctor    │   │ • Date/time slot │   │ • Filter list    │       │
│  │ • Delete doctor  │   │ • Book appt      │   │                  │       │
│  └──────────────────┘   └──────────────────┘   └──────────────────┘       │
│           │                      │                       │                  │
│           └──────────────────────┼───────────────────────┘                  │
│                                  │                                          │
│                           ┌──────▼──────┐                                   │
│                           │ API Service │                                   │
│                           │             │                                   │
│                           │ HttpClient  │                                   │
│                           └──────┬──────┘                                   │
│                                  │                                          │
└──────────────────────────────────┼──────────────────────────────────────────┘
                                   │
                                   │ HTTP/REST API
                                   │ CORS Enabled
                                   │
┌──────────────────────────────────▼──────────────────────────────────────────┐
│                              BACKEND (Port 8080)                            │
│                          ASP.NET Core 6 Web API                             │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌──────────────────────────┐         ┌──────────────────────────┐         │
│  │  DoctorsController       │         │ AppointmentsController   │         │
│  ├──────────────────────────┤         ├──────────────────────────┤         │
│  │ GET    /api/doctors      │         │ GET    /api/appointments │         │
│  │ GET    /api/doctors/{id} │         │ GET    /api/appts/{id}   │         │
│  │ POST   /api/doctors      │         │ POST   /api/appointments │         │
│  │ PUT    /api/doctors/{id} │         │ PUT    /api/appts/{id}   │         │
│  │ DELETE /api/doctors/{id} │         │ DELETE /api/appts/{id}   │         │
│  └────────────┬─────────────┘         └────────────┬─────────────┘         │
│               │                                    │                        │
│               └────────────────┬───────────────────┘                        │
│                                │                                            │
│                         ┌──────▼──────┐                                     │
│                         │ AppDbContext│                                     │
│                         │             │                                     │
│                         │ EF Core 6   │                                     │
│                         └──────┬──────┘                                     │
│                                │                                            │
│  ┌─────────────────────────────┴──────────────────────────┐               │
│  │                                                          │               │
│  │  ┌──────────────────┐          ┌──────────────────┐   │               │
│  │  │  Doctor Model    │          │ Appointment Model│   │               │
│  │  ├──────────────────┤          ├──────────────────┤   │               │
│  │  │ • Id             │          │ • Id             │   │               │
│  │  │ • Name           │          │ • DoctorId       │   │               │
│  │  │ • Specialization │◄─────────│ • PatientName    │   │               │
│  │  │ • Email          │          │ • PatientEmail   │   │               │
│  │  └──────────────────┘          │ • ApptDate       │   │               │
│  │                                 │ • TimeSlot       │   │               │
│  │                                 │ • Reason         │   │               │
│  │                                 └──────────────────┘   │               │
│  │                                                          │               │
│  └──────────────────────────────────────────────────────────┘               │
│                                                                              │
│                       ┌──────────────────────────┐                          │
│                       │   IN-MEMORY DATABASE     │                          │
│                       │                          │                          │
│                       │  No setup required!      │                          │
│                       │  Data seeded on startup  │                          │
│                       └──────────────────────────┘                          │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────────┐
│                           ADDITIONAL FEATURES                                │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌─────────────────────┐                 ┌─────────────────────┐           │
│  │   Swagger UI        │                 │    CORS Policy      │           │
│  ├─────────────────────┤                 ├─────────────────────┤           │
│  │ • API Documentation │                 │ • Allow 8081        │           │
│  │ • Interactive Tests │                 │ • All methods       │           │
│  │ • Schema Explorer   │                 │ • All headers       │           │
│  │                     │                 │                     │           │
│  │ /swagger            │                 │                     │           │
│  └─────────────────────┘                 └─────────────────────┘           │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

## Data Flow

### Creating an Appointment

```
User → Frontend Form → API Service → POST /api/appointments → Controller
                                                                    ↓
User ← Frontend View ← API Response ← JSON Response ← DbContext ← Save
```

### Viewing Doctors

```
User → Frontend Click → API Service → GET /api/doctors → Controller
                                                              ↓
User ← Frontend Table ← API Response ← JSON Array ← DbContext ← Query
```

## Technology Stack Details

```
┌─────────────────────────────────────────────────────────────────┐
│ FRONTEND                                                        │
├─────────────────────────────────────────────────────────────────┤
│ Framework:    Angular 16.2.0                                    │
│ Language:     TypeScript 5.1.3                                  │
│ HTTP:         @angular/common/http                              │
│ Forms:        @angular/forms (Template-driven)                  │
│ State:        RxJS 7.8.0 Observables                           │
│ Styling:      CSS3 (Gradients, Flexbox, Grid)                  │
│ Build:        @angular-devkit/build-angular                     │
│ Dev Server:   webpack-dev-server                                │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│ BACKEND                                                         │
├─────────────────────────────────────────────────────────────────┤
│ Framework:    ASP.NET Core 6.0                                  │
│ Language:     C# 10.0                                           │
│ ORM:          Entity Framework Core 6.0                         │
│ Database:     In-Memory Provider                                │
│ API Docs:     Swashbuckle.AspNetCore 6.5.0                     │
│ Server:       Kestrel (built-in)                                │
│ Middleware:   CORS, Routing, Authorization                      │
└─────────────────────────────────────────────────────────────────┘
```

## File Structure

```
workspace/
│
├── backend/                          # Backend Project Root
│   │
│   ├── Controllers/                  # API Endpoints
│   │   ├── DoctorsController.cs     # CRUD for Doctors
│   │   └── AppointmentsController.cs # CRUD for Appointments
│   │
│   ├── Data/                         # Database Layer
│   │   └── AppDbContext.cs          # EF Core Context
│   │
│   ├── Models/                       # Data Models
│   │   ├── Doctor.cs                # Doctor Entity
│   │   └── Appointment.cs           # Appointment Entity
│   │
│   ├── Program.cs                    # Application Entry
│   │   • Kestrel config (port 8080)
│   │   • Service registration
│   │   • Middleware pipeline
│   │   • Database seeding
│   │
│   ├── appsettings.json             # Configuration
│   └── backend.csproj               # Project File
│
└── frontend/                         # Frontend Project Root
    │
    ├── src/
    │   │
    │   ├── app/
    │   │   │
    │   │   ├── components/
    │   │   │   ├── doctor-list/
    │   │   │   │   ├── doctor-list.component.ts
    │   │   │   │   ├── doctor-list.component.html
    │   │   │   │   └── doctor-list.component.css
    │   │   │   │
    │   │   │   ├── appointment-form/
    │   │   │   │   ├── appointment-form.component.ts
    │   │   │   │   ├── appointment-form.component.html
    │   │   │   │   └── appointment-form.component.css
    │   │   │   │
    │   │   │   └── appointment-list/
    │   │   │       ├── appointment-list.component.ts
    │   │   │       ├── appointment-list.component.html
    │   │   │       └── appointment-list.component.css
    │   │   │
    │   │   ├── models/
    │   │   │   └── models.ts                # TypeScript interfaces
    │   │   │
    │   │   ├── services/
    │   │   │   └── api.service.ts           # HTTP service
    │   │   │
    │   │   ├── app.component.ts             # Root component
    │   │   └── app.module.ts                # App module
    │   │
    │   ├── index.html                        # HTML entry point
    │   ├── main.ts                           # TypeScript entry
    │   └── styles.css                        # Global styles
    │
    ├── angular.json                          # Angular config
    │   • Port 8081 configured
    │   • Build options
    │   • Dev server settings
    │
    ├── package.json                          # Dependencies
    └── tsconfig.json                         # TypeScript config
```

## Security & Best Practices

```
✅ Implemented:
  • CORS properly configured
  • Input validation on forms
  • HTTP status codes (200, 201, 204, 400, 404)
  • Error handling in components
  • Try-catch blocks in controllers
  • Async/await patterns
  • Observable error handling
  • Clean separation of concerns

🔒 Production Considerations:
  • Add authentication/authorization
  • Implement JWT tokens
  • Add rate limiting
  • Use HTTPS
  • Replace in-memory DB with SQL Server/PostgreSQL
  • Add logging (Serilog, NLog)
  • Add unit tests
  • Environment-specific configs
```

## Port Configuration

```
Backend:  http://localhost:8080
          ├── /api/doctors
          ├── /api/appointments
          └── /swagger

Frontend: http://localhost:8081
          └── All Angular routes
```

These ports are **hardcoded** and configured in:
- Backend: `backend/Program.cs` (Kestrel configuration)
- Frontend: `frontend/angular.json` (serve options)
- CORS: `backend/Program.cs` (AllowAngularApp policy)
