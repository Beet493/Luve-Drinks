const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

const testimonials = [
  '“Bebidas deliciosas, una presentación hermosa y una experiencia increíble.”',
  '“La barra fue el detalle perfecto para nuestra celebración.”',
  '“Todos quedaron encantados con los colores y sabores de cada bebida.”'
];

let current = 0;
const quote = document.querySelector('.testimonial-wrap blockquote');
const dots = [...document.queryAllSelectorAll('.dots span')];

function showTestimonial(index) {
  current = (index + testimonials.length) % testimonials.length;
  quote.innerHTML = `${testimonials[current]}<cite>— Cliente Luvé Drinks</cite>`;
  dots.forEach((dot, dotIndex) => dot.classList.toggle('active', dotIndex === current));
}

document.querySelector('.testimonial-arrow.prev')?.addEventListener('click', () => showTestimonial(current - 1));
document.querySelector('.testimonial-arrow.next')?.addEventListener('click', () => showTestimonial(current + 1));
