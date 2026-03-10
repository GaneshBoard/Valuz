// =============================================
// VALUZ ARQUITECTURA — JS PRINCIPAL
// =============================================

document.addEventListener('DOMContentLoaded', () => {

  // --- Navbar scroll effect ---
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  // --- Hamburger menu ---
  const hamburger = document.getElementById('hamburger');
  const navMenu   = document.getElementById('navMenu');

  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    hamburger.classList.toggle('open');
  });

  // --- Mobile dropdown toggle ---
  const dropdowns = document.querySelectorAll('.dropdown');
  dropdowns.forEach(drop => {
    const link = drop.querySelector('a');
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 900) {
        e.preventDefault();
        drop.classList.toggle('open');
      }
    });
  });

  // --- Active nav link ---
  const navLinks = document.querySelectorAll('.navbar__menu a');
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) link.classList.add('active');
  });

});
