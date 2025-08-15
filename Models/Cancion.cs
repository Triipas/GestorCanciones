using System.ComponentModel.DataAnnotations;

namespace GestorCanciones.Models
{
    public class Cancion
    {
        [Display(Name = "Título")]
        public string Titulo { get; set; } = string.Empty;

        [Display(Name = "Artista")]
        public string Artista { get; set; } = string.Empty;

        [Display(Name = "Álbum")]
        public string Album { get; set; } = string.Empty;

        [Display(Name = "Año")]
        public int Anio { get; set; }

        [Display(Name = "Género")]
        public string Genero { get; set; } = string.Empty;

        [Display(Name = "Duración")]
        public string Duracion { get; set; } = string.Empty;
    }
}