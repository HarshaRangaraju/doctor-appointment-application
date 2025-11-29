# Student Management System

A full-stack student management application with ASP.NET Core Web API backend and Angular 16 frontend.

## Project Structure

```
.
├── StudentWebApi/          # ASP.NET Core Web API backend
│   ├── Controllers/        # API Controllers
│   ├── Models/            # Data models
│   ├── Data/              # Database context
│   └── Program.cs         # Application entry point
│
└── student-ui/            # Angular 16 frontend
    ├── src/
    │   ├── app/
    │   │   ├── components/    # UI Components
    │   │   ├── models/        # TypeScript interfaces
    │   │   └── services/      # API services
    │   └── styles.css        # Global styles
    └── package.json
```

## Backend - Student Web API

### Features
- RESTful API for student management
- In-memory database for quick development
- CORS enabled for Angular frontend
- Swagger UI for API documentation

### Running the API

```bash
cd StudentWebApi
dotnet run
```

The API will be available at `http://localhost:8080`
Swagger UI: `http://localhost:8080/swagger`

### API Endpoints
- `GET /api/Students` - Get all students
- `GET /api/Students/{id}` - Get a specific student
- `POST /api/Students` - Create a new student
- `PUT /api/Students/{id}` - Update a student
- `DELETE /api/Students/{id}` - Delete a student

## Frontend - Angular UI

### Features
- 📋 Beautiful card-based layout for student display
- 🖼️ Student cards with images
- ➕ Add new students with form validation
- ✏️ Edit existing student information
- 🗑️ Delete students with confirmation
- 🎨 Modern gradient-based design
- 📱 Fully responsive layout

### Prerequisites
- Node.js (version 16 or higher)
- npm
- Angular CLI 16

### Installation

1. Install Node.js and npm from https://nodejs.org/

2. Install Angular CLI:
```bash
npm install -g @angular/cli@16
```

3. Install dependencies:
```bash
cd student-ui
npm install
```

### Running the Angular App

```bash
cd student-ui
npm start
# or
ng serve
```

The application will be available at `http://localhost:8081`

## Running the Full Application

1. **Start the Backend API** (Terminal 1):
```bash
cd StudentWebApi
dotnet run
```

2. **Start the Angular Frontend** (Terminal 2):
```bash
cd student-ui
npm install  # First time only
npm start
```

3. **Access the Application**:
   - Frontend UI: http://localhost:8081
   - Backend API: http://localhost:8080
   - Swagger Docs: http://localhost:8080/swagger

## Student Data Model

```typescript
{
  id: number;
  name: string;
  email: string;
  age: number;
  course: string;
}
```

## Technology Stack

### Backend
- ASP.NET Core 6.0
- Entity Framework Core (In-Memory Database)
- Swagger/OpenAPI

### Frontend
- Angular 16
- TypeScript
- RxJS
- Angular HttpClient
- Template-driven Forms
- Custom CSS with modern design

## Features Showcase

### Card Layout
- Grid-based responsive layout
- Beautiful gradient backgrounds
- Hover effects and animations
- Profile images for each student

### CRUD Operations
- **Create**: Add new students using a clean form
- **Read**: View all students in card format
- **Update**: Edit student information
- **Delete**: Remove students with confirmation

### User Experience
- Loading states
- Error handling and display
- Form validation
- Smooth transitions
- Mobile-responsive design

## Development Notes

- The backend uses an in-memory database, so data is reset on restart
- CORS is configured to allow requests from `http://localhost:8081`
- The Angular app automatically handles API errors and displays user-friendly messages

## Quality Metrics

https://sonar.server.examly.io/dashboard?id=iamneo-production-2_aeccbbbfacfc339561398cdbaeceone&codeScope=overall
