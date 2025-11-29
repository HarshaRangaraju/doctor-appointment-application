# Quick Start Guide - Student Management System

## Overview
This is a full-stack student management application with an ASP.NET Core Web API backend and Angular 16 frontend featuring a beautiful card-based UI.

## Prerequisites

### Required
- **.NET 6.0 SDK** or higher (for backend API)
- **Node.js** 16.x or higher (for Angular frontend)
- **npm** (comes with Node.js)

### Optional
- **Angular CLI** 16.x (will be installed during setup)

## Quick Setup (Automated)

### Option 1: Using Setup Script
```bash
./setup.sh
```
This will:
- Check for Node.js installation
- Install Angular CLI if needed
- Install all Angular dependencies

### Option 2: Manual Setup
```bash
# Install Angular CLI
npm install -g @angular/cli@16

# Install Angular dependencies
cd student-ui
npm install
cd ..
```

## Running the Application

### Method 1: Run Both Services Automatically
```bash
./start-all.sh
```
This will start both the API and UI in the background.

### Method 2: Run Services Separately

**Terminal 1 - Start Backend API:**
```bash
cd StudentWebApi
dotnet run
```
✅ API available at: http://localhost:8080
✅ Swagger UI at: http://localhost:8080/swagger

**Terminal 2 - Start Frontend UI:**
```bash
cd student-ui
npm start
# or
ng serve
```
✅ Angular app available at: http://localhost:8081

## Access Points

| Service | URL | Description |
|---------|-----|-------------|
| **Frontend UI** | http://localhost:8081 | Main Angular application |
| **Backend API** | http://localhost:8080 | REST API endpoints |
| **Swagger Docs** | http://localhost:8080/swagger | API documentation |

## Initial Data

The application comes pre-loaded with 6 sample students:
- John Doe (Computer Science)
- Jane Smith (Information Technology)
- Mike Johnson (Software Engineering)
- Emily Davis (Data Science)
- Sarah Wilson (Business Administration)
- David Brown (Engineering)

## Features Available

### View Students
- Beautiful card layout with gradient designs
- Student images with placeholder graphics
- Displays: Name, Email, Age, Course

### Add Student
1. Click "➕ Add New Student" button
2. Fill in the form:
   - Full Name (required)
   - Email Address (required)
   - Age (required, 1-100)
   - Course (required, dropdown selection)
3. Click "➕ Add Student" to save

### Edit Student
1. Click "✏️ Edit" on any student card
2. Modify the information in the form
3. Click "💾 Update Student" to save changes

### Delete Student
1. Click "🗑️ Delete" on any student card
2. Confirm the deletion in the popup
3. Student will be removed from the list

## Troubleshooting

### API Not Starting
**Issue**: Port 8080 already in use
**Solution**: 
```bash
# Find and kill the process using port 8080
lsof -ti:8080 | xargs kill -9
```

### Angular Not Starting
**Issue**: Port 8081 already in use
**Solution**:
```bash
# Find and kill the process using port 8081
lsof -ti:8081 | xargs kill -9
# Or run on a different port
ng serve --port 8082
```
Update the CORS policy in `StudentWebApi/Program.cs` to include the new port.

### CORS Errors
**Issue**: "Access blocked by CORS policy"
**Solution**: 
- Ensure the API is running
- Check that CORS is configured for http://localhost:8081 in Program.cs
- Clear browser cache and restart

### Dependencies Not Installing
**Issue**: npm install fails
**Solution**:
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### API Connection Failed
**Issue**: "Failed to load students"
**Solution**:
1. Verify API is running: http://localhost:8080/swagger
2. Check browser console for specific errors
3. Ensure both services are running
4. Check that apiUrl in `student.service.ts` is correct

## Project Structure

```
workspace/
├── StudentWebApi/              # Backend API
│   ├── Controllers/
│   │   └── StudentsController.cs
│   ├── Models/
│   │   └── Student.cs
│   ├── Data/
│   │   └── StudentContext.cs
│   └── Program.cs
│
├── student-ui/                 # Frontend App
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   │   ├── student-list/
│   │   │   │   └── student-form/
│   │   │   ├── models/
│   │   │   │   └── student.model.ts
│   │   │   └── services/
│   │   │       └── student.service.ts
│   │   └── styles.css
│   └── package.json
│
├── setup.sh                    # Setup script
├── start-all.sh               # Run both services
└── README.md                  # Main documentation
```

## Development Tips

### Hot Reload
- **Angular**: Changes auto-reload in browser (save and refresh)
- **API**: Restart required for code changes

### Debugging
- **Angular**: Open browser DevTools (F12)
- **API**: Check terminal output or use Visual Studio/VS Code debugger

### Adding New Courses
Edit `student-form.component.ts`:
```typescript
courses = [
  'Computer Science',
  'Your New Course',
  // ... add more
];
```

### Changing API URL
Edit `student.service.ts`:
```typescript
private apiUrl = 'http://your-api-url/api/Students';
```

## Next Steps

1. ✅ Run the application
2. ✅ Explore the UI and test CRUD operations
3. ✅ Check Swagger documentation
4. ✅ Customize the design in `styles.css`
5. ✅ Add more features or fields

## Support

For issues or questions:
1. Check this guide's Troubleshooting section
2. Review the main README.md
3. Check browser console for errors
4. Review API logs in the terminal

## Technologies Used

**Backend:**
- ASP.NET Core 6.0
- Entity Framework Core (In-Memory)
- Swagger/OpenAPI

**Frontend:**
- Angular 16
- TypeScript 5.1
- RxJS 7.8
- Custom CSS3

Enjoy building with the Student Management System! 🎓
