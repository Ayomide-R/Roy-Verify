using Roy.VirtualSms.Api.Hubs;
using Roy.VirtualSms.Api.Services;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();
builder.Services.AddSignalR();
builder.Services.AddCors(options =>
{
    options.AddPolicy("ClientPermission", policy =>
    {
        policy.AllowAnyHeader()
              .AllowAnyMethod()
              .WithOrigins("http://localhost:5173") // Vite default port
              .AllowCredentials();
    });
});

// Register Domain Services
builder.Services.AddScoped<IProvider, TelnyxProvider>();
builder.Services.AddScoped<ProviderService>();

var app = builder.Build();

// Configure the HTTP request pipeline.
app.UseCors("ClientPermission");

app.UseAuthorization();

app.MapControllers();
app.MapHub<SmsHub>("/hubs/sms");

app.Run();
