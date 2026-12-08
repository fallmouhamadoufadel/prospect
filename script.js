document.getElementById('year').textContent = new Date().getFullYear();

// Menu mobile
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Boutons Acheter / Commander -> redirection WhatsApp avec message pré-rempli
const whatsappNumber = '221764026994';

document.querySelectorAll('.order-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.getAttribute('data-item');
    const message = encodeURIComponent(
      `Bonjour Thiès Digital Lab, je souhaite commander : ${item}.`
    );
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
  });
});

// Formulaire de demande rapide -> redirection WhatsApp
document.getElementById('quickForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('clientName').value.trim();
  const subject = document.getElementById('clientSubject').value.trim();
  const details = document.getElementById('clientMessage').value.trim();

  const message = encodeURIComponent(
    `Bonjour Thiès Digital Lab,\nNom : ${name}\nSujet : ${subject}\nMessage : ${details}`
  );
  window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
});
