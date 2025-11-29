# Student Web API

This project is an ASP.NET Core 6 Web API that provides CRUD operations for a student model using an in-memory database.

## Project Structure

- **Controllers/StudentsController.cs**: Handles HTTP requests related to students, including methods for creating, reading, updating, and deleting student records.
- **Models/Student.cs**: Defines the `Student` class, representing the student model with properties such as `Id`, `Name`, `Age`, and `Email`.
- **Data/StudentContext.cs**: Sets up the in-memory database context for the student model and includes a `DbSet<Student>` property for accessing student records.
- **Program.cs**: The entry point of the application, configuring services and setting up the HTTP request pipeline.
- **appsettings.json**: Contains configuration settings for the application, including connection strings and logging settings.
- **appsettings.Development.json**: Contains development-specific configuration settings that override those in `appsettings.json`.

## Setup Instructions

1. Clone the repository or download the project files.
2. Open the project in your preferred IDE.
3. Restore the NuGet packages by running `dotnet restore`.
4. Run the application using `dotnet run`.

## Usage

Once the application is running, you can perform the following operations using HTTP requests:

- **GET** `/api/students`: Retrieve a list of all students.
- **GET** `/api/students/{id}`: Retrieve a specific student by ID.
- **POST** `/api/students`: Create a new student.
- **PUT** `/api/students/{id}`: Update an existing student by ID.
- **DELETE** `/api/students/{id}`: Delete a student by ID.

## Technologies Used

- ASP.NET Core 6
- In-Memory Database
- Entity Framework Core

## License

This project is licensed under the MIT License.