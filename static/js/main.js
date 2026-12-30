// Lift the navigation off the page once you start scrolling
const nav = document.querySelector('nav');
const liftNav = () => nav.classList.toggle('scrolled', window.scrollY > 100);

window.addEventListener('scroll', liftNav, { passive: true });
liftNav();
