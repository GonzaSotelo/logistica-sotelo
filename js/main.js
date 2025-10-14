// Función para hacer scroll suave a la sección de contacto
function scrollToContact() {
    const contactSection = document.getElementById("contacto");
    if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
    }
}

// Activar animaciones al cambiar de slide en el carrusel
document.addEventListener('DOMContentLoaded', () => {
    const carousel = document.querySelector('.carousel');
    carousel.addEventListener('slid.bs.carousel', () => {
        const activeSlide = carousel.querySelector('.carousel-item.active');
        const fadeElements = activeSlide.querySelectorAll('.fade-text');
        
        fadeElements.forEach(el => {
            el.style.animation = 'none';
            void el.offsetWidth; // Reiniciar animación
            el.style.animation = 'fadeInUp 1s forwards';
        });
    });
});


// Menú hamburguesa
document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");

  toggleBtn.addEventListener("click", () => {
    navMenu.classList.toggle("show");
  });

  // Cerrar el menú al hacer clic en un enlace
  document.querySelectorAll(".nav a").forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("show");
    });
  });
});



document.getElementById("contactForm").addEventListener("submit", function(event) {
  const nombre = document.getElementById("nombre").value.trim();
  const lugar = document.getElementById("lugar").value.trim();
  const cantidad = document.getElementById("cantidad").value.trim();
  const mensaje = document.getElementById("mensaje").value.trim();

  if (!nombre || !lugar || !cantidad || !mensaje) {
    alert("Por favor completá todos los campos obligatorios.");
    event.preventDefault();
  }
});



document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault(); // Evita que se envíe inmediatamente

  const form = e.target;

function mostrarModal(event) {
    event.preventDefault(); // Evita que se envíe de inmediato

    const modal = document.getElementById("modalGracias");
    modal.style.display = "flex";

    setTimeout(() => {
      event.target.submit(); // Envía el formulario después de mostrar el modal
    }, 2000);
}

function cerrarModal() {
    document.getElementById("modalGracias").style.display = "none";
}
