// Toggle responsive menu

const menuToggle = document.getElementById('menuToggle');

const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {

  navLinks.classList.toggle('active');

});

// Simple form submission alert

const form = document.getElementById('contactForm');

form.addEventListener('submit', function(e) {

  e.preventDefault();

  alert('Thank you for your message!');

  form.reset();

});