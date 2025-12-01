# Setup Instructions

## What Has Been Created

I've created a complete full-stack application with:

### Backend (`/backend` folder)
- ✅ ASP.NET Core 6 Web API
- ✅ In-memory database using Entity Framework Core
- ✅ Two models: Doctor and Appointment
- ✅ Full CRUD operations for both entities
- ✅ CORS configured for frontend (port 8081)
- ✅ Swagger/OpenAPI documentation
- ✅ Pre-seeded with sample doctor data
- ✅ Configured to run on **port 8080**

### Frontend (`/frontend` folder)
- ✅ Angular 16 application
- ✅ Three main components:
  - Doctor List (manage doctors)
  - Appointment Form (book appointments)
  - Appointment List (view appointments)
- ✅ API service for backend communication
- ✅ Modern, responsive UI with gradients
- ✅ Configured to run on **port 8081**

## How to Run

### Backend (Port 8080)

The backend is ready to run. Simply execute:

```bash
cd /home/coder/project/workspace/backend
dotnet run
```

The API will be available at:
- API: http://localhost:8080
- Swagger UI: http://localhost:8080/swagger

Test the API:
```bash
curl http://localhost:8080/api/doctors
```

### Frontend (Port 8081)

**⚠️ Node.js Required**: The frontend requires Node.js and npm to be installed.

If Node.js is installed:
```bash
cd /home/coder/project/workspace/frontend
npm install
npm start
```

If Node.js is NOT installed, you need to install it first:
```bash
# Install Node.js (example for Ubuntu/Debian)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Then install and run the frontend
cd /home/coder/project/workspace/frontend
npm install
npm start
```

## Testing the Backend

Once the backend is running, you can test it using:

### 1. Swagger UI
Visit: http://localhost:8080/swagger

### 2. cURL commands
```bash
# Get all doctors
curl http://localhost:8080/api/doctors

# Get a specific doctor
curl http://localhost:8080/api/doctors/1

# Create a new doctor
curl -X POST http://localhost:8080/api/doctors \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Dr. John Doe",
    "specialization": "Neurology",
    "email": "john.doe@clinic.com"
  }'

# Get all appointments
curl http://localhost:8080/api/appointments

# Create an appointment
curl -X POST http://localhost:8080/api/appointments \
  -H "Content-Type: application/json" \
  -d '{
    "doctorId": 1,
    "patientName": "Jane Smith",
    "patientEmail": "jane@example.com",
    "appointmentDate": "2025-12-15",
    "timeSlot": "10:00 AM",
    "reason": "Regular checkup"
  }'
```

## Project Structure

```
workspace/
├── backend/                         # ASP.NET Core 6 Web API
│   ├── Controllers/
│   │   ├── DoctorsController.cs    # Doctors API
│   │   └── AppointmentsController.cs
│   ├── Data/
│   │   └── AppDbContext.cs         # EF Core context
│   ├── Models/
│   │   ├── Doctor.cs               # Doctor model
│   │   └── Appointment.cs          # Appointment model
│   ├── Program.cs                  # Entry point, port 8080
│   ├── appsettings.json
│   └── backend.csproj
│
├── frontend/                        # Angular 16 Application
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   │   ├── doctor-list/
│   │   │   │   ├── appointment-form/
│   │   │   │   └── appointment-list/
│   │   │   ├── models/
│   │   │   │   └── models.ts
│   │   │   ├── services/
│   │   │   │   └── api.service.ts
│   │   │   ├── app.module.ts
│   │   │   └── app.component.ts
│   │   ├── index.html
│   │   ├── main.ts
│   │   └── styles.css              # Beautiful gradient styles
│   ├── angular.json                # Port 8081 configured
│   ├── package.json
│   └── tsconfig.json
│
├── start-apps.sh                    # Script to start both apps
└── PROJECT_README.md                # Full documentation
```

## Port Configuration

**IMPORTANT**: The ports are hardcoded as required:
- **Backend**: Port 8080 (configured in `backend/Program.cs`)
- **Frontend**: Port 8081 (configured in `frontend/angular.json`)
- **CORS**: Backend allows requests from port 8081

## Features Implemented

### Backend Features
✅ Doctor CRUD operations
✅ Appointment CRUD operations  
✅ In-memory database (no setup needed)
✅ Entity relationships (Appointment -> Doctor)
✅ Pre-seeded data
✅ Swagger documentation
✅ CORS enabled

### Frontend Features
✅ View all doctors
✅ Add/Edit/Delete doctors
✅ Book appointments with doctor selection
✅ View all scheduled appointments
✅ Cancel appointments
✅ Beautiful modern UI with gradients
✅ Form validation
✅ Date and time slot selection

## Next Steps

1. **Start the backend** (it's ready to run):
   ```bash
   cd backend
   dotnet run
   ```

2. **Install Node.js** (if not already installed)

3. **Start the frontend**:
   ```bash
   cd frontend
   npm install
   npm start
   ```

4. **Access the application**:
   - Frontend: http://localhost:8081
   - Backend API: http://localhost:8080
   - Swagger: http://localhost:8080/swagger

## Troubleshooting

### Backend won't start
- Ensure .NET 6.0 SDK is installed: `dotnet --version`
- Check if port 8080 is available: `lsof -i :8080`

### Frontend won't start
- Ensure Node.js is installed: `node --version`
- Ensure npm is installed: `npm --version`
- Delete node_modules and reinstall: `rm -rf node_modules && npm install`
- Check if port 8081 is available: `lsof -i :8081`

### CORS errors
- Make sure backend is running
- Verify frontend URL in backend's Program.cs CORS policy
- Check browser console for specific error messages

## Note on In-Memory Database

The backend uses an in-memory database, which means:
- ✅ No database setup required
- ✅ Fast and easy to develop with
- ⚠️ Data is reset when the application restarts
- ⚠️ Not suitable for production (use SQL Server, PostgreSQL, etc.)

To switch to a persistent database in the future, modify `Program.cs` and replace:
```csharp
options.UseInMemoryDatabase("AppDatabase")
```
with:
```csharp
options.UseSqlServer(connectionString)
// or
options.UseNpgsql(connectionString)
```
