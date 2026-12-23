// =========================================================
// 1. TAB / VIEW SWITCHER (Zero Page Scroll Navigation)
// =========================================================
const tabButtons = document.querySelectorAll('.tab-btn');
const switchViewButtons = document.querySelectorAll('.switch-view-btn, .nav-brand');
const appViews = document.querySelectorAll('.app-view');

function switchView(targetId) {
  appViews.forEach(view => {
    view.classList.toggle('active', view.id === targetId);
  });

  tabButtons.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === targetId);
  });
}

tabButtons.forEach(btn => {
  btn.addEventListener('click', () => switchView(btn.dataset.view));
});

switchViewButtons.forEach(btn => {
  btn.addEventListener('click', () => switchView(btn.dataset.view));
});

// =========================================================
// 2. INTERACTIVE 3D DELEGATE ID CARD FLIP & TILT (FRONT + BACK)
// =========================================================
const idCard = document.getElementById('delegateIdCard');
const flipToBackBtn = document.getElementById('flipToBackBtn');
const flipToFrontBtn = document.getElementById('flipToFrontBtn');

let isFlipped = false;

function updateIdTransform(tiltX = 0, tiltY = 0) {
  const baseFlip = isFlipped ? 180 : 0;
  idCard.style.transform = `rotateY(${baseFlip + tiltX}deg) rotateX(${tiltY}deg)`;
}

flipToBackBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  isFlipped = true;
  idCard.classList.remove('tilting');
  updateIdTransform(0, 0);
});

flipToFrontBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  isFlipped = false;
  idCard.classList.remove('tilting');
  updateIdTransform(0, 0);
});

idCard.addEventListener('mousemove', (e) => {
  idCard.classList.add('tilting');
  const rect = idCard.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width - 0.5;
  const y = (e.clientY - rect.top) / rect.height - 0.5;

  // Invert horizontal tilt when flipped so perspective follows the cursor naturally
  const tiltX = isFlipped ? -x * 16 : x * 16;
  const tiltY = -y * 16;

  updateIdTransform(tiltX, tiltY);
});

idCard.addEventListener('mouseleave', () => {
  idCard.classList.remove('tilting');
  updateIdTransform(0, 0);
});

// =========================================================
// 3. DATA FOR ALL 5 DAVAO TOUR STOPS
// =========================================================
const tourStops = [
  {
    step: "STOP 01 OF 05",
    category: "INFRASTRUCTURE & CONNECTIVITY",
    location: "📍 Davao City",
    title: "911 & VITRO Data Center",
    summary: "Our first stop introduced us to mission-critical telecommunications, data center operations, and how emergency infrastructure stays resilient around the clock.",
    takeaways: [
      "Observed enterprise-grade server racks, cooling systems, and backup power architecture.",
      "Learned how high-availability networks support both private businesses and public emergency hotlines.",
      "Understood strict physical and cybersecurity access protocols."
    ],
    reflection: "Seeing the physical hardware behind cloud services and emergency networks made abstract IT concepts feel tangible and essential.",
    photos: [
      "assets/2 (2).jpg",
      "assets/3 (2).jpg"
    ]
  },
  {
    step: "STOP 02 OF 05",
    category: "FELLOWSHIP & MID-TOUR BREAK",
    location: "📍 SM Lanang Premier, Davao City",
    title: "Buffet 101 — SM Lanang",
    summary: "After a packed morning technical session, our group gathered at Buffet 101 in SM Lanang to recharge, enjoy diverse cuisines, and reflect on our morning discoveries.",
    takeaways: [
      "Experienced hospitality operations at one of Davao's premier dining venues.",
      "Collaborated and exchanged notes with classmates over lunch.",
      "Re-energized for our afternoon software and public safety visits."
    ],
    reflection: "Sharing meals together turned a formal academic requirement into an unforgettable bonding experience with our classmates.",
    photos: [
      "assets/4 (3).jpg",
      "assets/5 (2).jpg"
    ]
  },
  {
    step: "STOP 03 OF 05",
    category: "SOFTWARE ENGINEERING & AI",
    location: "📍 Davao City",
    title: "Jairosoft",
    summary: "At Jairosoft, we stepped inside a thriving Davao-based software development company building modern web, mobile, and AI-powered business solutions.",
    takeaways: [
      "Learned how agile development teams collaborate from client requirements to deployment.",
      "Explored real-world software stacks, AI integration, and quality assurance workflows.",
      "Gained career advice on skills expected from aspiring software engineers."
    ],
    reflection: "Visiting Jairosoft inspired us by showing that world-class software engineering happens right here in Davao City.",
    photos: [
      "assets/6 (2).jpg",
      "assets/7.jpg"
    ]
  },
  {
    step: "STOP 04 OF 05",
    category: "PUBLIC SAFETY GOVERNANCE",
    location: "📍 Davao City",
    title: "Public Safety and Security Office (PSSO)",
    summary: "Our fourth stop focused on Davao City's proactive peace, order, and security coordination led by the Public Safety and Security Office.",
    takeaways: [
      "Understood how PSSO coordinates police, traffic management, and local security units.",
      "Learned about intelligence-led monitoring and preventive safety planning for major city events.",
      "Saw how policy, discipline, and technology work together to keep communities safe."
    ],
    reflection: "It gave us a deeper respect for the planning and coordination required behind the scenes to maintain Davao's safety reputation.",
    photos: [
      "assets/8.jpg",
      "assets/9.jpg"
    ]
  },
  {
    step: "STOP 05 OF 05",
    category: "EMERGENCY COMMAND & DISPATCH",
    location: "📍 Davao City",
    title: "Central 911 Command Center",
    summary: "We concluded our educational tour at Davao's iconic Central Communication and Emergency Response Center—one of the most advanced integrated 911 systems in Asia.",
    takeaways: [
      "Learned how fire, medical, police, and search-and-rescue units are dispatched from one hub.",
      "Observed real-time disaster monitoring systems for floods, earthquakes, and urban incidents."
    ],
    reflection: "Standing inside Central 911 was the highlight of our tour—seeing technology directly save lives in real time.",
    photos: [
      "assets/10.jpg",
      "assets/11.jpg"
    ]
  }
];

let currentStopIndex = 0;

const stepNodes = document.querySelectorAll('.step-node');
const dossierMainImg = document.getElementById('dossierMainImg');
const dossierThumbs = document.getElementById('dossierThumbs');

function renderStop(index) {
  currentStopIndex = index;
  const stop = tourStops[index];

  stepNodes.forEach((node, i) => {
    node.classList.toggle('active', i === index);
  });

  document.getElementById('dossierStepTag').textContent = stop.step;
  document.getElementById('dossierCategory').textContent = stop.category;
  document.getElementById('dossierLocation').textContent = stop.location;
  document.getElementById('dossierTitle').textContent = stop.title;
  document.getElementById('dossierSummary').textContent = stop.summary;
  document.getElementById('dossierReflection').textContent = stop.reflection;

  const listEl = document.getElementById('dossierTakeaways');
  listEl.innerHTML = stop.takeaways.map(item => `<li>${item}</li>`).join('');

  dossierMainImg.src = stop.photos[0];
  dossierThumbs.innerHTML = '';

  stop.photos.forEach((photoSrc, idx) => {
    const thumb = document.createElement('img');
    thumb.src = photoSrc;
    thumb.alt = `${stop.title} photo ${idx + 1}`;
    thumb.onerror = function() {
      this.src = `https://placehold.co/200x140/1e293b/38bdf8?text=Photo+${idx + 1}`;
    };
    if (idx === 0) thumb.classList.add('active');

    thumb.addEventListener('click', () => {
      dossierMainImg.src = thumb.src;
      dossierThumbs.querySelectorAll('img').forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
    });

    dossierThumbs.appendChild(thumb);
  });
}

stepNodes.forEach((node, idx) => {
  node.addEventListener('click', () => renderStop(idx));
});

document.getElementById('prevStopBtn').addEventListener('click', () => {
  const prev = (currentStopIndex - 1 + tourStops.length) % tourStops.length;
  renderStop(prev);
});

document.getElementById('nextStopBtn').addEventListener('click', () => {
  const next = (currentStopIndex + 1) % tourStops.length;
  renderStop(next);
});

renderStop(0);

// =========================================================
// 4. PHOTO VAULT FILTERING & GLOBAL LIGHTBOX
// =========================================================
const vaultFilters = document.querySelectorAll('#vaultFilters .filter-btn');
const photoCards = document.querySelectorAll('.photo-card');

vaultFilters.forEach(btn => {
  btn.addEventListener('click', () => {
    vaultFilters.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    photoCards.forEach(card => {
      card.style.display = (filter === 'all' || card.dataset.stop === filter) ? 'block' : 'none';
    });
  });
});

// Works for Photo Vault, Certificate Frame, and Friends Cards
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');

document.querySelectorAll('.zoomable-photo').forEach(item => {
  item.addEventListener('click', () => {
    lightboxImg.src = item.querySelector('img').src;
    lightboxCaption.textContent = item.dataset.caption || '';
    lightbox.classList.add('open');
  });
});

document.getElementById('lightboxClose').addEventListener('click', () => lightbox.classList.remove('open'));
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) lightbox.classList.remove('open');
});