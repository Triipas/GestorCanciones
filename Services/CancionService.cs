using GestorCanciones.Models;
using System.Text.Json;

namespace GestorCanciones.Services
{
    public interface ICancionService
    {
        Task<List<Cancion>> ObtenerCancionesAsync();
        Task<List<string>> ObtenerGenerosAsync();
    }

    public class CancionService : ICancionService
    {
        private readonly IWebHostEnvironment _environment;
        private readonly string _jsonPath;

        public CancionService(IWebHostEnvironment environment)
        {
            _environment = environment;
            _jsonPath = Path.Combine(_environment.ContentRootPath, "Data", "canciones.json");
        }

        public async Task<List<Cancion>> ObtenerCancionesAsync()
        {
            try
            {
                if (!File.Exists(_jsonPath))
                {
                    return new List<Cancion>();
                }

                var jsonString = await File.ReadAllTextAsync(_jsonPath);
                var canciones = JsonSerializer.Deserialize<List<Cancion>>(jsonString, new JsonSerializerOptions
                {
                    PropertyNameCaseInsensitive = true
                });

                return canciones ?? new List<Cancion>();
            }
            catch (Exception)
            {
                // En caso de error, retornar lista vacía
                return new List<Cancion>();
            }
        }

        public async Task<List<string>> ObtenerGenerosAsync()
        {
            var canciones = await ObtenerCancionesAsync();
            return canciones.Select(c => c.Genero)
                           .Distinct()
                           .OrderBy(g => g)
                           .ToList();
        }
    }
}