/* =========================================================
   TRANSPORTE ÁLVAREZ · Interacciones
   - Navbar que cambia al hacer scroll
   - Menú hamburguesa en mobile
   - Animaciones de aparición con Intersection Observer
   - Año dinámico en el copyright
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. Referencias a elementos ---------- */
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  /* ---------- 2. Navbar: fondo al hacer scroll ---------- */
  const handleNavbarScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  };
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll(); // estado inicial

  /* ---------- 3. Menú hamburguesa (mobile) ---------- */
  const openMenu = () => {
    navLinks.classList.add('open');
    menuToggle.classList.add('active');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Cerrar menú');
  };

  const closeMenu = () => {
    navLinks.classList.remove('open');
    menuToggle.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menú');
  };

  menuToggle.addEventListener('click', () => {
    navLinks.classList.contains('open') ? closeMenu() : openMenu();
  });

  // Cierra el menú al tocar un link
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  // Cierra el menú con la tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  /* ---------- 4. Animaciones al hacer scroll (Intersection Observer) ---------- */
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target); // se anima una sola vez
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    // Fallback para navegadores muy viejos: mostrar todo sin animación
    revealElements.forEach((el) => el.classList.add('visible'));
  }

  /* ---------- 5. Año dinámico en el copyright ---------- */
  const yearElement = document.getElementById('year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});