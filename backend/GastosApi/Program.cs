using System.Text.Json.Serialization;
using GastosApi.Data;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Serializa enums (ex: Tipo da transação) como texto ("Despesa"/"Receita") em vez
// de número, deixando a API mais legível para quem for consumi-la.
builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter());
    });

// Banco de dados SQLite baseado em arquivo: os dados persistem em disco e
// continuam disponíveis mesmo depois de fechar a aplicação.
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite("Data Source=gastos.db"));

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Libera o acesso do front-end (React, rodando em outra porta) à API durante o desenvolvimento.
const string corsPolicyFrontend = "FrontendDev";
builder.Services.AddCors(options =>
{
    options.AddPolicy(corsPolicyFrontend, policy =>
    {
        policy
            .WithOrigins("http://localhost:5173", "http://127.0.0.1:5173")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

var app = builder.Build();

// Garante que o banco de dados e as tabelas existam ao iniciar a aplicação,
// sem exigir a execução manual de migrations.
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.EnsureCreated();
}

app.UseSwagger();
app.UseSwaggerUI();

app.UseCors(corsPolicyFrontend);
app.UseAuthorization();
app.MapControllers();

app.Run();
