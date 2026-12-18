
/* SABAA PORTFOLIO — PROJECTS */

const projects = [
  {
    titleEn: 'NEXTVOR — Brand Identity',
    titleAr: 'NEXTVOR — الهوية البصرية',
    descEn: 'Visual identity · Digital creative studio',
    descAr: 'هوية بصرية · استوديو إبداع رقمي',
    category: 'design',
    images: [
      'assets/design/Nextvor/identy1.jpeg.jpeg',
      'assets/design/Nextvor/identy2.jpeg.jpeg',
      'assets/design/Nextvor/identy3.jpeg.jpeg'
    ],
    kind: 'image'
  },
  {
    titleEn: 'Dr. Pinky — Brand Identity',
    titleAr: 'Dr. Pinky — الهوية البصرية',
    descEn: 'Brand identity · Medical branding',
    descAr: 'هوية بصرية · تصميم هوية طبية',
    category: 'design',
    images: [
      'assets/design/dr.pinky/identy1.jpeg.jpeg',
      'assets/design/dr.pinky/identy2.jpeg.jpeg',
      'assets/design/dr.pinky/identy3.jpeg.jpeg'
    ],
    kind: 'image'
  },
  {
    titleEn: 'Dr. Alkaraki — Brand Identity',
    titleAr: 'Dr. Alkaraki — الهوية البصرية',
    descEn: 'Brand identity · Medical branding',
    descAr: 'هوية بصرية · تصميم هوية طبية',
    category: 'design',
    images: [
      'assets/design/dr.alkaraki_OBGYN/identy1.jpeg.jpeg',
      'assets/design/dr.alkaraki_OBGYN/identy2.jpeg.jpeg',
      'assets/design/dr.alkaraki_OBGYN/identy3.jpeg.PNG'
    ],
    kind: 'image'
  },
  {
    titleEn: 'NEXTVOR — Social Media Carousel',
    titleAr: 'NEXTVOR — تصميم كاروسيل',
    descEn: 'Social media content · 7 slides',
    descAr: 'محتوى سوشيال ميديا · 7 شرائح',
    category: 'social',
    images: [
      'assets/carousel/nextvor/carousel1.jpeg.jpeg',
      'assets/carousel/nextvor/carousel2.jpeg.jpeg',
      'assets/carousel/nextvor/carousel3.jpeg.jpeg',
      'assets/carousel/nextvor/carousel4.jpeg.jpeg',
      'assets/carousel/nextvor/carousel5.jpeg.jpeg',
      'assets/carousel/nextvor/carousel6.jpeg.jpeg',
      'assets/carousel/nextvor/carousel7.jpeg.jpeg'
    ],
    kind: 'carousel'
  },
  {
    titleEn: 'Dr. Alkaraki — Medical Carousel',
    titleAr: 'Dr. Alkaraki — كاروسيل طبي',
    descEn: 'Medical awareness · 7 slides',
    descAr: 'توعية طبية · 7 شرائح',
    category: 'social',
    images: [
      'assets/carousel/dr.alkaraki/carousel1.jpeg.jpeg',
      'assets/carousel/dr.alkaraki/carousel2.jpeg.jpeg',
      'assets/carousel/dr.alkaraki/carousel3.jpeg.jpeg',
      'assets/carousel/dr.alkaraki/carousel4.jpeg.jpeg',
      'assets/carousel/dr.alkaraki/carousel5.jpeg.jpeg',
      'assets/carousel/dr.alkaraki/carousel6.jpeg.jpeg',
      'assets/carousel/dr.alkaraki/carousel7.jpeg.jpeg'
    ],
    kind: 'carousel'
  },
  {
    titleEn: 'Reel 1 — Video Project',
    titleAr: 'ريلز 1 — تصميم فيديو',
    descEn: 'Video editing · Creative content',
    descAr: 'مونتاج فيديو · محتوى إبداعي',
    category: 'video',
    images: ['assets/Reels/reel1.mp4'],
    kind: 'video'
  },
  {
    titleEn: 'Reel 2 — Video Project',
    titleAr: 'ريلز 2 — تصميم فيديو',
    descEn: 'Video editing · Creative content',
    descAr: 'مونتاج فيديو · محتوى إبداعي',
    category: 'video',
    images: ['assets/Reels/reel2.mp4'],
    kind: 'video'
  },
  {
    titleEn: 'Lawyer Website — Web Design',
    titleAr: 'موقع المحامي — تصميم وتطوير ويب',
    descEn: 'Website design · Web development',
    descAr: 'تصميم وتطوير موقع إلكتروني',
    category: 'web',
    images: [],
    kind: 'website',
    url: 'assets/Website/website1.html.html'
  }
];

let currentLang = 'en';
let activeProject = null;
let activeSlide = 0;

const langToggle = document.getElementById('langToggle');
const grid = document.getElementById('projectGrid');
const modal = document.getElementById('projectModal');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalCount = document.getElementById('modalCount');

function setLanguage(lang) {
  currentLang = lang;

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-en][data-ar]').forEach(el => {
    el.innerHTML = el.dataset[lang];
  });

  langToggle.textContent = lang === 'en' ? 'عربي' : 'English';

  renderProjects();

  if (activeProject !== null) {
    updateModal();
  }
}

langToggle.addEventListener('click', () => {
  setLanguage(currentLang === 'en' ? 'ar' : 'en');
});


function renderProjects() {
  const selected =
    document.querySelector('.filter.active')?.dataset.filter || 'all';

  grid.innerHTML = '';

  projects.forEach((p, index) => {
    if (selected !== 'all' && p.category !== selected) return;

    const card = document.createElement('article');
    card.className = 'project-card';
    card.dataset.category = p.category;

    const visual = document.createElement('button');
    visual.type = 'button';
    visual.className = 'project-visual uploaded-visual';

    visual.setAttribute(
      'aria-label',
      currentLang === 'ar' ? 'فتح المشروع' : 'Open project'
    );

    if (p.kind === 'website') {
      const label = document.createElement('span');
      label.className = 'visual-kicker';
      label.textContent = 'SABAA / WEB DESIGN';

      const word = document.createElement('span');
      word.className = 'empty-visual-word';
      word.textContent =
        currentLang === 'ar'
          ? '↗ استكشف الموقع'
          : '↗ Explore Website';

      visual.append(label, word);

      visual.addEventListener('click', () => {
        window.open(
          new URL(p.url, document.baseURI).href,
          '_blank'
        );
      });

    } else if (p.kind === 'video') {
      const label = document.createElement('span');
      label.className = 'visual-kicker';
      label.textContent = 'SABAA / VIDEO';

      const word = document.createElement('span');
      word.className = 'empty-visual-word';
      word.textContent =
        currentLang === 'ar'
          ? '▶ مشاهدة الفيديو'
          : '▶ Watch Video';

      visual.append(label, word);

      visual.addEventListener('click', () => openProject(index));

    } else {
      const img = document.createElement('img');

      img.src = p.images[0];
      img.alt = currentLang === 'ar' ? p.titleAr : p.titleEn;
      img.className = 'project-thumb';
      img.loading = 'lazy';

      visual.appendChild(img);

      if (p.images.length > 1) {
        const tag = document.createElement('span');
        tag.className = 'slide-tag';

        tag.textContent =
          currentLang === 'ar'
            ? `عرض ${p.images.length} شرائح`
            : `${p.images.length} slides`;

        visual.appendChild(tag);
      }

      visual.addEventListener('click', () => openProject(index));
    }

    const meta = document.createElement('div');
    meta.className = 'project-meta';

    const info = document.createElement('div');

    const h = document.createElement('h3');
    h.textContent = currentLang === 'ar' ? p.titleAr : p.titleEn;

    const d = document.createElement('p');
    d.textContent = currentLang === 'ar' ? p.descAr : p.descEn;

    info.append(h, d);

    const number = document.createElement('span');
    number.textContent =
      `${String(index + 1).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}`;

    meta.append(info, number);
    card.append(visual, meta);
    grid.append(card);
  });
}


// FILTERS
document.querySelectorAll('.filter').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(b => {
      b.classList.remove('active');
    });

    btn.classList.add('active');
    renderProjects();
  });
});


// OPEN IMAGE / VIDEO PROJECT
function openProject(index) {
  const p = projects[index];

  if (!p || !p.images || !p.images.length) return;

  activeProject = index;
  activeSlide = 0;

  modal.hidden = false;
  document.body.classList.add('modal-open');

  updateModal();
}


// UPDATE PROJECT VIEWER
function updateModal() {
  const p = projects[activeProject];
  if (!p) return;

  const file = p.images[activeSlide];
  const isVideo = p.kind === 'video';

  const modalVideo = document.getElementById('modalVideo');

  modalTitle.textContent =
    currentLang === 'ar' ? p.titleAr : p.titleEn;

  modalCount.textContent =
    `${activeSlide + 1} / ${p.images.length}`;

  if (isVideo) {
    modalImage.style.display = 'none';

    modalVideo.style.display = 'block';
    modalVideo.src = new URL(file, document.baseURI).href;

    modalVideo.load();

    modalVideo.onloadeddata = () => {
      console.log('Video loaded successfully');
    };

    modalVideo.onerror = () => {
      console.log('Video error:', modalVideo.error);
    };

  } else {
    modalVideo.pause();
    modalVideo.removeAttribute('src');
    modalVideo.load();

    modalVideo.style.display = 'none';

    modalImage.style.display = 'block';
    modalImage.src = file;

    modalImage.alt =
      currentLang === 'ar' ? p.titleAr : p.titleEn;
  }

  document.getElementById('prevSlide').disabled =
    activeSlide === 0;

  document.getElementById('nextSlide').disabled =
    activeSlide === p.images.length - 1;
}


// CLOSE VIEWER
function closeModal() {
  const modalVideo = document.getElementById('modalVideo');

  modalVideo.pause();
  modalVideo.removeAttribute('src');
  modalVideo.load();

  modal.hidden = true;
  document.body.classList.remove('modal-open');

  activeProject = null;
}


// BUTTON EVENTS
document.getElementById('closeModal').addEventListener('click', closeModal);

document.getElementById('prevSlide').addEventListener('click', () => {
  if (activeSlide > 0) {
    activeSlide--;
    updateModal();
  }
});

document.getElementById('nextSlide').addEventListener('click', () => {
  const p = projects[activeProject];

  if (p && activeSlide < p.images.length - 1) {
    activeSlide++;
    updateModal();
  }
});

modal.addEventListener('click', e => {
  if (e.target === modal) closeModal();
});

document.addEventListener('keydown', e => {
  if (modal.hidden || activeProject === null) return;

  const p = projects[activeProject];

  if (e.key === 'Escape') closeModal();

  if (e.key === 'ArrowRight' && activeSlide < p.images.length - 1) {
    activeSlide++;
    updateModal();
  }

  if (e.key === 'ArrowLeft' && activeSlide > 0) {
    activeSlide--;
    updateModal();
  }
});


// INITIALIZE
renderProjects();
