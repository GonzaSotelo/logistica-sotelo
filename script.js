const elements = document.querySelectorAll('.fade-in');

window.addEventListener('scroll', () => {
  elements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 50) {
      el.classList.add('visible');
    }
  });
});

const carousel = document.querySelector('#heroCarousel');

carousel.addEventListener('mouseenter', () => {
  bootstrap.Carousel.getInstance(carousel).pause();
});

carousel.addEventListener('mouseleave', () => {
  bootstrap.Carousel.getInstance(carousel).cycle();
});

