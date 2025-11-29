using Microsoft.AspNetCore.Builder;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.EntityFrameworkCore;
using StudentWebApi.Data;
using StudentWebApi.Models;

var builder = WebApplication.CreateBuilder(args);

// Configure Kestrel to listen on port 8080
builder.WebHost.ConfigureKestrel(options =>
{
    options.ListenAnyIP(8080);
});

// Add services to the container.
builder.Services.AddDbContext<StudentContext>(options =>
    options.UseInMemoryDatabase("StudentList"));
builder.Services.AddControllers();

// Add CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngularApp",
        policy =>
        {
            policy.WithOrigins(
                "http://localhost:8081",
                "https://8081-aeccbbbfacfc339561398cdbaeceone.premiumproject.examly.io"
            )
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});

// Add Swagger services
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// Configure the HTTP request pipeline.
app.UseDeveloperExceptionPage();
app.UseSwagger();
app.UseSwaggerUI(c =>
{
    c.SwaggerEndpoint("/swagger/v1/swagger.json", "Student API V1");
    c.RoutePrefix = "swagger";
});

app.UseCors("AllowAngularApp");

app.UseAuthorization();
app.MapControllers();

// Seed initial data
using (var scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider.GetRequiredService<StudentContext>();
    
    if (!context.Students.Any())
    {
        context.Students.AddRange(
            new Student 
            { 
                Id = 1, 
                Name = "John Doe", 
                Email = "john.doe@example.com", 
                Age = 22, 
                Course = "Computer Science" 
            },
            new Student 
            { 
                Id = 2, 
                Name = "Jane Smith", 
                Email = "jane.smith@example.com", 
                Age = 21, 
                Course = "Information Technology" 
            },
            new Student 
            { 
                Id = 3, 
                Name = "Mike Johnson", 
                Email = "mike.johnson@example.com", 
                Age = 23, 
                Course = "Software Engineering" 
            },
            new Student 
            { 
                Id = 4, 
                Name = "Emily Davis", 
                Email = "emily.davis@example.com", 
                Age = 20, 
                Course = "Data Science" 
            },
            new Student 
            { 
                Id = 5, 
                Name = "Sarah Wilson", 
                Email = "sarah.wilson@example.com", 
                Age = 22, 
                Course = "Business Administration" 
            },
            new Student 
            { 
                Id = 6, 
                Name = "David Brown", 
                Email = "david.brown@example.com", 
                Age = 24, 
                Course = "Engineering" 
            }
        );
        context.SaveChanges();
    }
}

app.Run();