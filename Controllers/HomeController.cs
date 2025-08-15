using GestorCanciones.Models;
using GestorCanciones.Services;
using Microsoft.AspNetCore.Mvc;
using System.Diagnostics;

namespace GestorCanciones.Controllers
{
    public class HomeController : Controller
    {
        private readonly ICancionService _cancionService;
        private readonly ILogger<HomeController> _logger;

        public HomeController(ICancionService cancionService, ILogger<HomeController> logger)
        {
            _cancionService = cancionService;
            _logger = logger;
        }

        public async Task<IActionResult> Index()
        {
            try
            {
                var canciones = await _cancionService.ObtenerCancionesAsync();
                var generos = await _cancionService.ObtenerGenerosAsync();
                
                ViewBag.Generos = generos;
                return View(canciones);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error al cargar las canciones");
                ViewBag.Error = "Error al cargar las canciones";
                return View(new List<Cancion>());
            }
        }

        [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
        public IActionResult Error()
        {
            return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
        }
    }
}