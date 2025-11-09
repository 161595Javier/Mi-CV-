/**
 * Script.js - Funcionalidad interactiva del CV
 * Incluye: Toggle de secciones (acordeón), efecto hover en habilidades y modo oscuro
 */

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', inicializarCV);

/**
 * Función principal que inicializa todas las funcionalidades
 */
function inicializarCV() {
    configurarAcordeon();
    configurarEfectosHabilidades();
    configurarModoOscuro();
    console.log('CV interactivo inicializado correctamente');
}

/**
 * Configura el sistema de acordeón para mostrar/ocultar secciones
 * Permite al usuario hacer clic en los títulos de sección para expandir/contraer
 */
function configurarAcordeon() {
    // Seleccionar todos los títulos de sección (h2)
    const titulos = document.querySelectorAll('section h2');
    
    titulos.forEach(titulo => {
        // Agregar evento click a cada título
        titulo.addEventListener('click', function() {
            toggleSeccion(this);
        });

        // Agregar evento para navegación con teclado (accesibilidad)
        titulo.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleSeccion(this);
            }
        });

        // Hacer el título enfocable con teclado
        titulo.setAttribute('tabindex', '0');
    });
}

/**
 * Alterna la visibilidad de una sección específica
 * @param {HTMLElement} titulo - El elemento h2 que fue clickeado
 */
function toggleSeccion(titulo) {
    // Encontrar el contenido de la sección
    const contenido = titulo.nextElementSibling;
    const icono = titulo.querySelector('.toggle-icon');
    
    if (!contenido || !icono) {
        console.warn('No se encontró el contenido o icono de la sección');
        return;
    }

    // Verificar el estado actual y alternar
    if (contenido.classList.contains('visible')) {
        ocultarSeccion(contenido, icono);
    } else {
        mostrarSeccion(contenido, icono);
    }
}

/**
 * Oculta una sección con animación
 * @param {HTMLElement} contenido - El contenedor de contenido
 * @param {HTMLElement} icono - El icono de toggle
 */
function ocultarSeccion(contenido, icono) {
    contenido.classList.remove('visible');
    contenido.classList.add('oculto');
    icono.classList.add('rotated');
}

/**
 * Muestra una sección con animación
 * @param {HTMLElement} contenido - El contenedor de contenido
 * @param {HTMLElement} icono - El icono de toggle
 */
function mostrarSeccion(contenido, icono) {
    contenido.classList.remove('oculto');
    contenido.classList.add('visible');
    icono.classList.remove('rotated');
}

/**
 * Configura efectos visuales para las habilidades
 * Añade un efecto de resaltado mejorado al pasar el mouse
 */
function configurarEfectosHabilidades() {
    // Seleccionar tanto tags como items de lista
    const habilidades = document.querySelectorAll('.habilidad-item, .tags .habilidad-item');
    
    habilidades.forEach(habilidad => {
        // Evento al entrar el mouse
        habilidad.addEventListener('mouseenter', function() {
            aplicarEfectoHover(this);
        });

        // Evento al salir el mouse
        habilidad.addEventListener('mouseleave', function() {
            removerEfectoHover(this);
        });
    });
}

/**
 * Aplica efecto visual cuando el mouse entra en una habilidad
 * @param {HTMLElement} elemento - El elemento de habilidad
 */
function aplicarEfectoHover(elemento) {
    // Añadir clase para animación CSS
    elemento.style.fontWeight = '600';
    
    // Efecto de "brillo" a habilidades vecinas
    const hermanos = obtenerHermanos(elemento);
    hermanos.forEach(hermano => {
        hermano.style.opacity = '0.6';
    });
}

/**
 * Remueve el efecto visual cuando el mouse sale de una habilidad
 * @param {HTMLElement} elemento - El elemento de habilidad
 */
function removerEfectoHover(elemento) {
    elemento.style.fontWeight = '';
    
    // Restaurar opacidad de hermanos
    const hermanos = obtenerHermanos(elemento);
    hermanos.forEach(hermano => {
        hermano.style.opacity = '';
    });
}

/**
 * Obtiene los elementos hermanos de un elemento dado
 * @param {HTMLElement} elemento - El elemento de referencia
 * @returns {Array} Array de elementos hermanos
 */
function obtenerHermanos(elemento) {
    const hermanos = [];
    let hermano = elemento.parentElement.firstElementChild;
    
    while (hermano) {
        if (hermano !== elemento && hermano.classList.contains('habilidad-item')) {
            hermanos.push(hermano);
        }
        hermano = hermano.nextElementSibling;
    }
    
    return hermanos;
}

/**
 * Configura el modo oscuro con persistencia en localStorage
 */
function configurarModoOscuro() {
    const toggleBtn = document.getElementById('toggle-tema');
    
    if (!toggleBtn) {
        console.warn('No se encontró el botón de toggle de tema');
        return;
    }
    
    const icono = toggleBtn.querySelector('i');
    
    // Cargar preferencia guardada
    const temaGuardado = localStorage.getItem('tema');
    if (temaGuardado === 'dark') {
        activarModoOscuro(icono);
    }
    
    // Evento click en el botón
    toggleBtn.addEventListener('click', function() {
        toggleModoOscuro(icono);
    });
}

/**
 * Alterna entre modo claro y oscuro
 * @param {HTMLElement} icono - El icono del botón
 */
function toggleModoOscuro(icono) {
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('dark-mode')) {
        activarModoOscuro(icono);
        localStorage.setItem('tema', 'dark');
    } else {
        desactivarModoOscuro(icono);
        localStorage.setItem('tema', 'light');
    }
}

/**
 * Activa el modo oscuro
 * @param {HTMLElement} icono - El icono del botón
 */
function activarModoOscuro(icono) {
    document.body.classList.add('dark-mode');
    icono.classList.remove('fa-moon');
    icono.classList.add('fa-sun');
}

/**
 * Desactiva el modo oscuro
 * @param {HTMLElement} icono - El icono del botón
 */
function desactivarModoOscuro(icono) {
    document.body.classList.remove('dark-mode');
    icono.classList.remove('fa-sun');
    icono.classList.add('fa-moon');
}

/**
 * Funcionalidad adicional: Botón para expandir/contraer todas las secciones
 * (Opcional - puede ser útil para el usuario)
 */
function toggleTodasLasSecciones(expandir) {
    const secciones = document.querySelectorAll('.seccion-contenido');
    const iconos = document.querySelectorAll('.toggle-icon');
    
    secciones.forEach((seccion, index) => {
        if (expandir) {
            mostrarSeccion(seccion, iconos[index]);
        } else {
            ocultarSeccion(seccion, iconos[index]);
        }
    });
}

// Exportar funciones para uso externo si es necesario
// (útil si se quiere extender la funcionalidad)
window.CVInteractivo = {
    toggleTodasLasSecciones
};