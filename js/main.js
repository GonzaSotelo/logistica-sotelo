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
