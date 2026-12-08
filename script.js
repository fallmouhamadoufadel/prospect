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

// Formulaire de demande rapide -> réponse automatique + redirection WhatsApp
document.getElementById('quickForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('clientName').value.trim();
  const subject = document.getElementById('clientSubject').value.trim();
  const details = document.getElementById('clientMessage').value.trim();

  let statusEl = document.getElementById('formAutoReply');
  if (!statusEl) {
    statusEl = document.createElement('p');
    statusEl.id = 'formAutoReply';
    statusEl.style.cssText =
      'margin-top:8px;padding:10px;border-radius:6px;background:#E6FFFA;color:#102A43;font-size:0.88rem;font-weight:600;';
    e.target.appendChild(statusEl);
  }
  statusEl.textContent = `Merci ${name} ! Votre demande pour « ${subject} » est prête. Ouverture de WhatsApp...`;

  const message = encodeURIComponent(
    `Bonjour Thiès Digital Lab,\nNom : ${name}\nSujet : ${subject}\nMessage : ${details}`
  );
  window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
});

// Simulation interactive des produits
const modal = document.getElementById('previewModal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const closeModal = document.getElementById('closeModal');

const previews = {
  cv: {
    title: 'Aperçu : Pack de CV professionnels (2 500 FCFA)',
    html: `
      <p>Voici un exemple de structure incluse dans le pack (modifiable sur Word & Canva) :</p>
      <div class="sim-box">
        <h4 style="color:#102A43;margin-bottom:6px;">Moussa DIOP — Technicien Informatique & Réseaux</h4>
        <p style="font-size:0.85rem;color:#486581;margin-bottom:10px;">Thiès, Sénégal • +221 77 000 00 00 • moussa@email.com</p>
        <p style="font-size:0.88rem;"><strong>Profil :</strong> Technicien motivé, 2 ans d'expérience en maintenance PC, bureautique et support utilisateur.</p>
        <p style="font-size:0.88rem;margin-top:8px;"><strong>Compétences :</strong> Word, Excel, PowerPoint, Windows, Réseaux locaux, Canva.</p>
      </div>
      <div style="margin-top:16px;text-align:right;">
        <button class="btn btn-primary btn-sm" onclick="window.open('https://wa.me/${whatsappNumber}?text=' + encodeURIComponent('Bonjour Thiès Digital Lab, je veux acheter le Pack de CV professionnels (2 500 FCFA).'), '_blank')">Acheter ce pack (2 500 FCFA)</button>
      </div>
    `,
  },
  excel: {
    title: 'Simulation : Tableau Excel de gestion (3 000 FCFA)',
    html: `
      <p>Testez le fonctionnement du tableau en ajoutant une opération ci-dessous :</p>
      <div class="sim-controls">
        <input type="text" id="simDesc" placeholder="Ex: Vente produit" value="Vente Ebook" />
        <select id="simType">
          <option value="recette">Recette (+)</option>
          <option value="depense">Dépense (-)</option>
        </select>
        <input type="number" id="simAmount" placeholder="Montant FCFA" value="2500" />
        <button class="btn btn-primary btn-sm" id="simAddBtn">Ajouter</button>
      </div>
      <table class="sim-table">
        <thead>
          <tr><th>Opération</th><th>Type</th><th>Montant</th></tr>
        </thead>
        <tbody id="simRows">
          <tr><td>Vente Pack CV</td><td>Recette</td><td>+ 2 500 FCFA</td></tr>
          <tr><td>Crédit Internet</td><td>Dépense</td><td>- 500 FCFA</td></tr>
        </tbody>
      </table>
      <p style="margin-top:12px;font-weight:700;color:#102A43;">Bénéfice net estimé : <span id="simTotal" style="color:#FF8A00;">2 000 FCFA</span></p>
      <div style="margin-top:14px;text-align:right;">
        <button class="btn btn-primary btn-sm" onclick="window.open('https://wa.me/${whatsappNumber}?text=' + encodeURIComponent('Bonjour Thiès Digital Lab, je veux acheter le Tableau Excel de gestion (3 000 FCFA).'), '_blank')">Acheter le fichier Excel (3 000 FCFA)</button>
      </div>
    `,
  },
  fiches: {
    title: 'Aperçu : Pack de fiches de révision (2 000 FCFA)',
    html: `
      <p>Exemple de fiche synthétique prête à imprimer ou lire sur téléphone :</p>
      <div class="sim-box">
        <h4 style="color:#102A43;margin-bottom:8px;">Fiche N°1 — L'essentiel d'Excel pour débutants</h4>
        <ul class="product-examples" style="margin-bottom:0;">
          <li><strong>SOMME :</strong> <code>=SOMME(A1:A10)</code> additionne une colonne.</li>
          <li><strong>MOYENNE :</strong> <code>=MOYENNE(B1:B10)</code> calcule la moyenne.</li>
          <li><strong>SI :</strong> <code>=SI(C1>=10;"Validé";"À revoir")</code> teste une condition.</li>
        </ul>
      </div>
      <div style="margin-top:16px;text-align:right;">
        <button class="btn btn-primary btn-sm" onclick="window.open('https://wa.me/${whatsappNumber}?text=' + encodeURIComponent('Bonjour Thiès Digital Lab, je veux acheter le Pack de fiches de révision (2 000 FCFA).'), '_blank')">Acheter le pack (2 000 FCFA)</button>
      </div>
    `,
  },
  'vs-noel': {
    title: 'Démo en direct : Pack 5 animations de Noël (3 000 FCFA)',
    html: `
      <p>Aperçu d'une scène animée de Noël (livrée en MP4, GIF ou page autonome) :</p>
      <canvas id="studioCanvas" class="studio-canvas"></canvas>
      <div style="margin-top:16px;text-align:right;">
        <button class="btn btn-primary btn-sm" onclick="window.open('https://wa.me/${whatsappNumber}?text=' + encodeURIComponent('Bonjour Thiès Digital Lab, je veux acheter le Pack 5 animations de Noël (3 000 FCFA).'), '_blank')">Acheter le pack (3 000 FCFA)</button>
      </div>
    `,
  },
  'vs-2027': {
    title: 'Démo en direct : Pack 5 animations Bonne Année 2027 (3 000 FCFA)',
    html: `
      <p>Aperçu d'une animation festive Nouvel An 2027 avec particules dorées :</p>
      <canvas id="studioCanvas" class="studio-canvas"></canvas>
      <div style="margin-top:16px;text-align:right;">
        <button class="btn btn-primary btn-sm" onclick="window.open('https://wa.me/${whatsappNumber}?text=' + encodeURIComponent('Bonjour Thiès Digital Lab, je veux acheter le Pack 5 animations Bonne Année 2027 (3 000 FCFA).'), '_blank')">Acheter le pack (3 000 FCFA)</button>
      </div>
    `,
  },
  'vs-web': {
    title: 'Démo en direct : Pack 10 effets visuels web (5 000 FCFA)',
    html: `
      <p>Aperçu d'un arrière-plan interactif à particules lumineuses orange :</p>
      <canvas id="studioCanvas" class="studio-canvas"></canvas>
      <div style="margin-top:16px;text-align:right;">
        <button class="btn btn-primary btn-sm" onclick="window.open('https://wa.me/${whatsappNumber}?text=' + encodeURIComponent('Bonjour Thiès Digital Lab, je veux acheter le Pack 10 effets visuels web (5 000 FCFA).'), '_blank')">Acheter le pack (5 000 FCFA)</button>
      </div>
    `,
  },
};

let animFrameId = null;

function startStudioDemo(mode) {
  const canvas = document.getElementById('studioCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = canvas.offsetWidth || 560;
  canvas.height = 240;

  const particles = Array.from({ length: 45 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 3 + 1.5,
    vx: (Math.random() - 0.5) * 0.8,
    vy: mode === 'vs-noel' ? Math.random() * 1.4 + 0.6 : (Math.random() - 0.5) * 1.2,
  }));

  function draw() {
    ctx.fillStyle = '#0B1F33';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y > canvas.height) p.y = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.x > canvas.width) p.x = 0;
      if (p.x < 0) p.x = canvas.width;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = mode === 'vs-noel' ? 'rgba(255, 255, 255, 0.85)' : 'rgba(255, 138, 0, 0.85)';
      ctx.fill();
    });

    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 26px Inter, sans-serif';
    const label =
      mode === 'vs-noel'
        ? 'Joyeux Noël 2026'
        : mode === 'vs-2027'
        ? 'Bonne Année 2027'
        : 'Thiès Digital Lab • Visual Studio';
    ctx.fillText(label, canvas.width / 2, canvas.height / 2 + 8);

    animFrameId = requestAnimationFrame(draw);
  }

  if (animFrameId) cancelAnimationFrame(animFrameId);
  draw();
}

function initExcelSim() {
  let total = 2000;
  const addBtn = document.getElementById('simAddBtn');
  if (!addBtn) return;
  addBtn.addEventListener('click', () => {
    const desc = document.getElementById('simDesc').value.trim() || 'Opération';
    const type = document.getElementById('simType').value;
    const amount = parseInt(document.getElementById('simAmount').value, 10) || 0;
    if (amount <= 0) return;

    const row = document.createElement('tr');
    const sign = type === 'recette' ? '+' : '-';
    total += type === 'recette' ? amount : -amount;
    row.innerHTML = `<td>${desc}</td><td>${type === 'recette' ? 'Recette' : 'Dépense'}</td><td>${sign} ${amount.toLocaleString('fr-FR')} FCFA</td>`;
    document.getElementById('simRows').appendChild(row);
    document.getElementById('simTotal').textContent = `${total.toLocaleString('fr-FR')} FCFA`;
  });
}

document.querySelectorAll('.preview-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.getAttribute('data-preview');
    const item = previews[key];
    if (!item) return;
    modalTitle.textContent = item.title;
    modalBody.innerHTML = item.html;
    modal.classList.add('open');
    if (key === 'excel') initExcelSim();
    if (key.startsWith('vs-')) startStudioDemo(key);
  });
});

closeModal.addEventListener('click', () => {
  if (animFrameId) cancelAnimationFrame(animFrameId);
  modal.classList.remove('open');
});
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    if (animFrameId) cancelAnimationFrame(animFrameId);
    modal.classList.remove('open');
  }
});
