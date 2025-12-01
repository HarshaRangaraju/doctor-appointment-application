using Microsoft.AspNetCore.Builder;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.EntityFrameworkCore;
using backend.Data;
using backend.Models;

var builder = WebApplication.CreateBuilder(args);

// Configure Kestrel to listen on port 8080
builder.WebHost.ConfigureKestrel(options =>
{
    options.ListenAnyIP(8080);
});

// Add services to the container.
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseInMemoryDatabase("AppDatabase"));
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
    c.SwaggerEndpoint("/swagger/v1/swagger.json", "API V1");
    c.RoutePrefix = "swagger";
});

app.UseCors("AllowAngularApp");

app.UseAuthorization();
app.MapControllers();

// Seed initial data
using (var scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    
    if (!context.Doctors.Any())
    {
        context.Doctors.AddRange(
            new Doctor 
            { 
                Id = 1, 
                Name = "Dr. Sarah Johnson", 
                Specialization = "Cardiology",
                Email = "sarah.johnson@clinic.com"
            },
            new Doctor 
            { 
                Id = 2, 
                Name = "Dr. Michael Chen", 
                Specialization = "Pediatrics",
                Email = "michael.chen@clinic.com"
            },
            new Doctor 
            { 
                Id = 3, 
                Name = "Dr. Emily Brown", 
                Specialization = "Dermatology",
                Email = "emily.brown@clinic.com"
            }
        );
        context.SaveChanges();
    }
}

app.Run();
