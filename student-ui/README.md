# Student Management UI - Angular 16

A modern, responsive Angular 16 application to manage students with a beautiful card-based layout.

## Features

- 📋 View all students in a beautiful card grid layout
- ➕ Add new students
- ✏️ Edit existing student information
- 🗑️ Delete students
- 🎨 Modern, gradient-based UI design
- 📱 Fully responsive design
- 🖼️ Student cards with images

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (version 16 or higher)
- npm (comes with Node.js)
- Angular CLI (version 16)

## Installation

1. Install Node.js and npm if not already installed:
   ```bash
   # Download from https://nodejs.org/
   ```

2. Install Angular CLI globally:
   ```bash
   npm install -g @angular/cli@16
   ```

3. Navigate to the student-ui directory:
   ```bash
   cd student-ui
   ```

4. Install project dependencies:
   ```bash
   npm install
   ```

## Running the Application

### 1. Start the Backend API

First, make sure the Student Web API is running:

```bash
cd ../StudentWebApi
dotnet run
```

The API will be available at `http://localhost:8080`

### 2. Start the Angular Application

In a new terminal, start the Angular development server:

```bash
cd student-ui
npm start
# or
ng serve
```

The application will be available at `http://localhost:8081`

## Project Structure

```
student-ui/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── student-list/          # Main list component with cards
│   │   │   └── student-form/          # Form for add/edit operations
│   │   ├── models/
│   │   │   └── student.model.ts       # Student interface
│   │   ├── services/
│   │   │   └── student.service.ts     # API communication service
│   │   ├── app.component.ts
│   │   ├── app.module.ts
│   │   └── app-routing.module.ts
│   ├── assets/                        # Static assets
│   ├── styles.css                     # Global styles
│   └── index.html
├── angular.json
├── package.json
└── tsconfig.json
```

## Student Model

The application works with the following student data structure:

```typescript
interface Student {
  id: number;
  name: string;
  email: string;
  age: number;
  course: string;
}
```

## API Endpoints Used

- `GET /api/Students` - Get all students
- `GET /api/Students/{id}` - Get a specific student
- `POST /api/Students` - Create a new student
- `PUT /api/Students/{id}` - Update a student
- `DELETE /api/Students/{id}` - Delete a student

## Features in Detail

### Student Cards
- Each student is displayed in a card with:
  - Profile image (placeholder with gradient)
  - Name
  - Email address
  - Age
  - Course
  - Edit and Delete buttons

### Add/Edit Form
- Clean, modern form with validation
- Pre-populated course dropdown
- Required field validation
- Cancel functionality

### Responsive Design
- Cards automatically adjust to screen size
- Mobile-friendly interface
- Modern gradient backgrounds
- Smooth animations and transitions

## Styling

The application uses custom CSS with:
- Gradient backgrounds
- Card-based layout
- Hover effects
- Smooth transitions
- Modern color scheme (purple/blue theme)

## Troubleshooting

### CORS Issues
If you encounter CORS errors, make sure the backend API has CORS enabled for `http://localhost:8081`

### API Connection Issues
- Verify the API is running on `http://localhost:8080`
- Check the `apiUrl` in `student.service.ts`
- Ensure both applications are running simultaneously

### Port Already in Use
If port 8081 is already in use, you can run on a different port:
```bash
ng serve --port 8082
```

## Build for Production

To build the application for production:

```bash
npm run build
# or
ng build --configuration production
```

The build artifacts will be stored in the `dist/` directory.

## Technology Stack

- **Framework**: Angular 16
- **Language**: TypeScript
- **Styling**: CSS3 (Custom styles with gradients and animations)
- **HTTP Client**: Angular HttpClient
- **Forms**: Angular Template-driven Forms
- **Routing**: Angular Router

## License

This project is part of the Student Management System.
