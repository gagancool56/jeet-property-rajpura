const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');

menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('enquiry-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = form.get('name').trim();
  const interest = form.get('interest');
  const message = form.get('message').trim();
  const text = [
    'Hello Jeet Property Rajpura,',
    '',
    `My name is ${name}.`,
    `I am interested in: ${interest}.`,
    message ? `Requirement: ${message}` : '',
    '',
    'Please share more details. Thank you.'
  ].filter(Boolean).join('\n');

  // Business contact number supplied by the owner (India country code +91).
  const businessWhatsApp = '919888131035';
  window.open(`https://wa.me/${businessWhatsApp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
});