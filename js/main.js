/* ===========================
   SCROLL SUAVE AL HACER CLIC EN ENLACES
=========================== */

document.querySelectorAll('a[href^="#"]').forEach(enlace => {
  enlace.addEventListener('click', function (e) {
    e.preventDefault();
    const destino = document.querySelector(this.getAttribute('href'));
    if (destino) {
      destino.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

/* ===========================
   LIGHTBOX DE IMÁGENES
=========================== */

const imagenes = document.querySelectorAll('.grid-galeria img');

// Crear el contenedor del lightbox
const lightbox = document.createElement('div');
lightbox.id = 'lightbox';
document.body.appendChild(lightbox);

lightbox.style.position = 'fixed';
lightbox.style.top = '0';
lightbox.style.left = '0';
lightbox.style.width = '100%';
lightbox.style.height = '100%';
lightbox.style.background = 'rgba(0,0,0,0.8)';
lightbox.style.display = 'none';
lightbox.style.alignItems = 'center';
lightbox.style.justifyContent = 'center';
lightbox.style.zIndex = '999';

const img = document.createElement('img');
img.style.maxWidth = '90%';
img.style.maxHeight = '90%';
img.style.borderRadius = '10px';
img.style.boxShadow = '0 0 20px rgba(255,255,255,0.3)';
lightbox.appendChild(img);

// Mostrar imagen al hacer clic
imagenes.forEach(image => {
  image.addEventListener('click', e => {
    lightbox.style.display = 'flex';
    img.src = image.src;
    document.body.style.overflow = 'hidden'; // evitar scroll
  });
});

// Cerrar al hacer clic fuera
lightbox.addEventListener('click', e => {
  if (e.target !== img) {
    lightbox.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
});

/* ===========================
   ANIMACIONES AL HACER SCROLL
=========================== */

// Detecta elementos que deben animarse al entrar en vista
const elementosAnimados = document.querySelectorAll('.info, .grid-galeria img, .servicios li, .footer');

const mostrarElemento = (element) => {
  const posicion = element.getBoundingClientRect().top;
  const altoVentana = window.innerHeight;
  if (posicion < altoVentana - 100) {
    element.classList.add('visible');
  }
};

window.addEventListener('scroll', () => {
  elementosAnimados.forEach(el => mostrarElemento(el));
});

// Al cargar por primera vez
document.addEventListener('DOMContentLoaded', () => {
  elementosAnimados.forEach(el => mostrarElemento(el));
});

// ======== LÓGICA DEL MODAL DE VIDEO ========

const thumbs = document.querySelectorAll('.video-thumb');
const modal = document.getElementById('videoModal');
const cerrar = document.querySelector('.cerrar-modal');
const reproductor = document.getElementById('videoReproductor');

// Abrir modal con fade-in
thumbs.forEach(thumb => {
  thumb.addEventListener('click', () => {
    const videoSrc = thumb.getAttribute('data-video');
    reproductor.src = videoSrc;
    modal.style.display = 'flex';
    requestAnimationFrame(() => {
      modal.classList.add('visible');
    });
  });
});

// Función para cerrar con fade-out
function cerrarModalConFade() {
  modal.classList.remove('visible');
  reproductor.pause();

  // Esperar la transición de opacidad
  modal.addEventListener('transitionend', function handler() {
    if (!modal.classList.contains('visible')) {
      modal.style.display = 'none';
    }
    modal.removeEventListener('transitionend', handler);
  });
}

cerrar.addEventListener('click', cerrarModalConFade);

modal.addEventListener('click', (e) => {
  if (e.target === modal) cerrarModalConFade();
});

modal.addEventListener('click', (e) => {
  // Si se hace clic fuera del video (en el fondo oscuro), cerrar
  if (e.target === modal) {
    modal.style.display = 'none';
    reproductor.pause();
  }
});

// Extra: permitir cerrar con swipe hacia abajo en pantallas pequeñas
let yStart = 0;
document.addEventListener('touchstart', function (ev) {
  this._yStart = ev.touches[0].clientY;
});

document.addEventListener('touchend', function (ev) {
  const yEnd = ev.changedTouches[0].clientY;
  if (modal.style.display === 'flex' && yEnd - this._yStart > 80) {
    modal.style.display = 'none';
    reproductor.pause();
  }
}); ('click', (e) => {
  if (e.target === modal) {
    modal.style.display = 'none';
    reproductor.pause();
  }
});

// ======== Botón Ir Arriba ========

const btnTop = document.getElementById("btnTop");

// Mostrar el botón al hacer scroll
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    btnTop.classList.add("show");
  } else {
    btnTop.classList.remove("show");
  }
});

// Volver arriba con smooth scroll
btnTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// ======== Lograr que siempre que se recargue la página vuelva al inicio, sin importar dónde estaba el usuario ========

window.history.scrollRestoration = "manual";

window.addEventListener("beforeunload", () => {
  window.scrollTo(0, 0);
});

window.addEventListener("load", () => {
  window.scrollTo(0, 0);
});
