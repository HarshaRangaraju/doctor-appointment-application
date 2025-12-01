# Frontend - Angular 16 Application

## Description
This is an Angular 16 frontend application for a clinic appointment management system.

## Features
- View and manage doctors
- Book appointments with doctors
- View scheduled appointments
- Responsive and modern UI design
- Integration with ASP.NET Core Web API

## Running the Application

### Prerequisites
- Node.js (v16 or later)
- npm

### Installation
```bash
cd frontend
npm install
```

### Run Development Server
```bash
npm start
```

The application will be available at: `http://localhost:8081`

## Components
- **Doctor List** - View, add, edit, and delete doctors
- **Appointment Form** - Book new appointments
- **Appointment List** - View and cancel appointments

## Port Configuration
The frontend runs on **port 8081** (configured in angular.json)

## API Integration
The frontend connects to the backend API at `http://localhost:8080/api`
