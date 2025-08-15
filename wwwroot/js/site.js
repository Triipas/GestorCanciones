// ========================================
// GESTOR DE CANCIONES - JavaScript
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // Elementos del DOM
    const generoSelect = document.getElementById('generoSelect');
    const listaCanciones = document.getElementById('listaCanciones');
    const contadorCanciones = document.getElementById('contadorCanciones');
    const paginacion = document.getElementById('paginacion');
    const btnPrimera = document.getElementById('btnPrimera');
    const btnAnterior = document.getElementById('btnAnterior');
    const btnSiguiente = document.getElementById('btnSiguiente');
    const btnUltima = document.getElementById('btnUltima');
    const numerosPagina = document.getElementById('numerosPagina');
    const infoPagina = document.getElementById('infoPagina');
    
    // Variables de control
    const cancionesPorPagina = 12;
    let paginaActual = 1;
    let cancionesFiltradas = [];
    let todasLasCanciones = [];

    // ========================================
    // INICIALIZACION
    // ========================================
    function inicializar() {
        todasLasCanciones = Array.from(document.querySelectorAll('.cancion'));
        cancionesFiltradas = [...todasLasCanciones];
        
        // Configurar event listeners
        configurarEventListeners();
        
        // Actualizar vista inicial
        actualizarVista();
        
        console.log('✅ Gestor de Canciones inicializado correctamente');
        console.log(`📊 Total de canciones: ${todasLasCanciones.length}`);
    }

    // ========================================
    // EVENT LISTENERS
    // ========================================
    function configurarEventListeners() {
        // Filtro por género
        if (generoSelect) {
            generoSelect.addEventListener('change', filtrarPorGenero);
        }
        
        // Controles de paginación
        if (btnPrimera) {
            btnPrimera.addEventListener('click', irPrimeraPagina);
        }
        
        if (btnAnterior) {
            btnAnterior.addEventListener('click', paginaAnterior);
        }
        
        if (btnSiguiente) {
            btnSiguiente.addEventListener('click', paginaSiguiente);
        }
        
        if (btnUltima) {
            btnUltima.addEventListener('click', irUltimaPagina);
        }
    }

    // ========================================
    // FILTRADO POR GENERO
    // ========================================
    function filtrarPorGenero() {
        const generoSeleccionado = generoSelect.value;
        paginaActual = 1; // Resetear a la primera página
        
        console.log(`🔍 Filtrando por género: ${generoSeleccionado || 'Todos'}`);
        
        if (generoSeleccionado === '') {
            // Mostrar todas las canciones
            cancionesFiltradas = [...todasLasCanciones];
        } else {
            // Filtrar por género usando data-category
            cancionesFiltradas = todasLasCanciones.filter(cancion => 
                cancion.getAttribute('data-category') === generoSeleccionado
            );
        }
        
        console.log(`📊 Canciones filtradas: ${cancionesFiltradas.length}`);
        actualizarVista();
    }

    // ========================================
    // SISTEMA DE PAGINACION
    // ========================================
    function actualizarVista() {
        // Ocultar todas las canciones inicialmente
        todasLasCanciones.forEach(cancion => {
            cancion.style.display = 'none';
        });
        
        // Calcular índices para la página actual
        const inicio = (paginaActual - 1) * cancionesPorPagina;
        const fin = inicio + cancionesPorPagina;
        const cancionesPagina = cancionesFiltradas.slice(inicio, fin);
        
        console.log(`📄 Mostrando página ${paginaActual} - Canciones ${inicio + 1} a ${Math.min(inicio + cancionesPorPagina, cancionesFiltradas.length)}`);
        
        // Mostrar solo las canciones de la página actual
        cancionesPagina.forEach(cancion => {
            cancion.style.display = 'block';
        });
        
        // Actualizar contador de resultados
        actualizarContador();
        
        // Actualizar controles de paginación
        actualizarPaginacion();
    }

    function actualizarContador() {
        if (contadorCanciones) {
            const texto = cancionesFiltradas.length === 1 
                ? '1 canción' 
                : `${cancionesFiltradas.length} canciones`;
            contadorCanciones.textContent = texto;
        }
    }

    function actualizarPaginacion() {
        const totalPaginas = Math.ceil(cancionesFiltradas.length / cancionesPorPagina);
        
        if (!paginacion) return;
        
        // Mostrar/ocultar controles de paginación
        if (totalPaginas <= 1) {
            paginacion.style.display = 'none';
            return;
        }
        
        paginacion.style.display = 'flex';
        
        // Actualizar estado de botones de navegación
        if (btnPrimera) btnPrimera.disabled = paginaActual === 1;
        if (btnAnterior) btnAnterior.disabled = paginaActual === 1;
        if (btnSiguiente) btnSiguiente.disabled = paginaActual === totalPaginas;
        if (btnUltima) btnUltima.disabled = paginaActual === totalPaginas;
        
        // Generar botones numerados
        generarBotonesNumerados(totalPaginas);
        
        // Actualizar información de página
        if (infoPagina) {
            infoPagina.textContent = `Página ${paginaActual} de ${totalPaginas}`;
        }
    }

    function generarBotonesNumerados(totalPaginas) {
        if (!numerosPagina) return;
        
        numerosPagina.innerHTML = '';
        
        // Determinar rango de páginas a mostrar
        let inicio = Math.max(1, paginaActual - 2);
        let fin = Math.min(totalPaginas, paginaActual + 2);
        
        // Ajustar para mostrar siempre 5 botones cuando sea posible
        if (fin - inicio < 4) {
            if (inicio === 1) {
                fin = Math.min(totalPaginas, inicio + 4);
            } else if (fin === totalPaginas) {
                inicio = Math.max(1, fin - 4);
            }
        }
        
        // Mostrar primera página si no está en el rango
        if (inicio > 1) {
            const btn = crearBotonPagina(1);
            numerosPagina.appendChild(btn);
            
            if (inicio > 2) {
                const ellipsis = document.createElement('span');
                ellipsis.className = 'paginacion-ellipsis';
                ellipsis.textContent = '...';
                numerosPagina.appendChild(ellipsis);
            }
        }
        
        // Crear botones para el rango
        for (let i = inicio; i <= fin; i++) {
            const btn = crearBotonPagina(i);
            numerosPagina.appendChild(btn);
        }
        
        // Mostrar última página si no está en el rango
        if (fin < totalPaginas) {
            if (fin < totalPaginas - 1) {
                const ellipsis = document.createElement('span');
                ellipsis.className = 'paginacion-ellipsis';
                ellipsis.textContent = '...';
                numerosPagina.appendChild(ellipsis);
            }
            
            const btn = crearBotonPagina(totalPaginas);
            numerosPagina.appendChild(btn);
        }
    }

    function crearBotonPagina(numeroPagina) {
        const btn = document.createElement('button');
        btn.className = paginaActual === numeroPagina 
            ? 'btn-numero-pagina active' 
            : 'btn-numero-pagina';
        btn.textContent = numeroPagina;
        btn.addEventListener('click', () => irAPagina(numeroPagina));
        return btn;
    }

    // ========================================
    // NAVEGACION ENTRE PAGINAS
    // ========================================
    function irPrimeraPagina() {
        if (paginaActual !== 1) {
            paginaActual = 1;
            console.log('⏮️ Navegando a la primera página');
            actualizarVista();
            scrollToTop();
        }
    }

    function paginaAnterior() {
        if (paginaActual > 1) {
            paginaActual--;
            console.log(`⬅️ Navegando a página ${paginaActual}`);
            actualizarVista();
            scrollToTop();
        }
    }

    function paginaSiguiente() {
        const totalPaginas = Math.ceil(cancionesFiltradas.length / cancionesPorPagina);
        if (paginaActual < totalPaginas) {
            paginaActual++;
            console.log(`➡️ Navegando a página ${paginaActual}`);
            actualizarVista();
            scrollToTop();
        }
    }

    function irUltimaPagina() {
        const totalPaginas = Math.ceil(cancionesFiltradas.length / cancionesPorPagina);
        if (paginaActual !== totalPaginas) {
            paginaActual = totalPaginas;
            console.log(`⏭️ Navegando a la última página (${totalPaginas})`);
            actualizarVista();
            scrollToTop();
        }
    }

    function irAPagina(numeroPagina) {
        const totalPaginas = Math.ceil(cancionesFiltradas.length / cancionesPorPagina);
        if (numeroPagina >= 1 && numeroPagina <= totalPaginas && numeroPagina !== paginaActual) {
            paginaActual = numeroPagina;
            console.log(`🔢 Navegando a página ${paginaActual}`);
            actualizarVista();
            scrollToTop();
        }
    }

    // ========================================
    // UTILIDADES
    // ========================================
    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    // ========================================
    // API PUBLICA (opcional - para debugging)
    // ========================================
    window.GestorCanciones = {
        getTotalCanciones: () => todasLasCanciones.length,
        getCancionesFiltradas: () => cancionesFiltradas.length,
        getPaginaActual: () => paginaActual,
        irAPagina: (pagina) => {
            const totalPaginas = Math.ceil(cancionesFiltradas.length / cancionesPorPagina);
            if (pagina >= 1 && pagina <= totalPaginas) {
                irAPagina(pagina);
            }
        }
    };

    // ========================================
    // INICIALIZAR LA APLICACION
    // ========================================
    inicializar();
});