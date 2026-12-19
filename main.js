'use strict';

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-navigation');
const navLinks = document.querySelectorAll('.nav-link');

menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  menuToggle.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
  navigation.classList.toggle('is-open', !expanded);
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.forEach((item) => item.classList.remove('active'));
    link.classList.add('active');
    navigation.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
  });
});

// Search the sections that are actually present on this single-page site.
document.querySelector('#site-search').addEventListener('submit', (event) => {
  event.preventDefault();
  const query = document.querySelector('#search-field').value.trim().toLowerCase();
  const sections = Array.from(document.querySelectorAll('main section, main article'));
  const result = sections.find((section) => section.textContent.toLowerCase().includes(query));
  if (result) {
    result.scrollIntoView({ behavior: 'smooth' });
    navigation.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  } else {
    window.alert('No matching content was found.');
  }
});
