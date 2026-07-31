// =========================================================
// ROBOTIX — Main interactions (vanilla ES6)
// =========================================================

document.addEventListener('DOMContentLoaded', () => {
  initHeaderNav();
  initHeroSlider();
  initProductModal();
  initScrollSpy();
});

// ---------------------------------------------------------
// Header / mobile nav
// ---------------------------------------------------------
function initHeaderNav() {
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('main-nav');

  hamburger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    hamburger.classList.toggle('is-open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      hamburger.classList.remove('is-open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
}

// ---------------------------------------------------------
// Hero slider — fade autoplay + arrows + dots
// ---------------------------------------------------------
function initHeroSlider() {
  const slidesEl = document.querySelectorAll('.slide');
  const dotsWrap = document.getElementById('slideDots');
  const prevBtn = document.getElementById('prevSlide');
  const nextBtn = document.getElementById('nextSlide');
  const AUTOPLAY_MS = 2000;

  if (!slidesEl.length) return;

  let current = 0;
  let timer = null;

  slidesEl.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', `${i + 1}번 슬라이드로 이동`);
    if (i === 0) dot.classList.add('is-active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsWrap.appendChild(dot);
  });
  const dots = dotsWrap.querySelectorAll('button');

  function render() {
    slidesEl.forEach((slide, i) => slide.classList.toggle('is-active', i === current));
    dots.forEach((dot, i) => dot.classList.toggle('is-active', i === current));
  }

  function goToSlide(index) {
    current = (index + slidesEl.length) % slidesEl.length;
    render();
    restartAutoplay();
  }

  function nextSlide() { goToSlide(current + 1); }
  function prevSlide() { goToSlide(current - 1); }

  function restartAutoplay() {
    clearInterval(timer);
    timer = setInterval(nextSlide, AUTOPLAY_MS);
  }

  nextBtn.addEventListener('click', nextSlide);
  prevBtn.addEventListener('click', prevSlide);

  const heroSection = document.getElementById('hero');
  heroSection.addEventListener('mouseenter', () => clearInterval(timer));
  heroSection.addEventListener('mouseleave', restartAutoplay);

  render();
  restartAutoplay();
}

// ---------------------------------------------------------
// Product popup modal
// ---------------------------------------------------------
const PRODUCT_DATA = {
  p1: {
    name: 'Industrial Arm X1',
    img: 'img/products/product1-arm.svg',
    desc: '고정밀 제어가 가능한 6축 산업용 로봇암으로, 조립·용접·핸들링 라인에 최적화되어 있습니다.',
    specs: [
      ['가반 하중', '20kg'],
      ['반복 정밀도', '±0.02mm'],
      ['가동 범위', '6축 / 1,800mm'],
      ['용도', '조립, 용접, 핸들링']
    ]
  },
  p2: {
    name: 'Smart AGV-200',
    img: 'img/products/product2-agv.svg',
    desc: '라이다 기반 자율 주행으로 창고와 공장 내 물류를 자동 이송하는 무인 운반 로봇입니다.',
    specs: [
      ['최대 적재량', '200kg'],
      ['주행 속도', '최대 1.5m/s'],
      ['배터리', '8시간 연속 가동'],
      ['용도', '물류 이송, 창고 자동화']
    ]
  },
  p3: {
    name: 'Humanoid H-3',
    img: 'img/products/product3-humanoid.svg',
    desc: '사람과 나란히 작업할 수 있는 협동형 휴머노이드 로봇으로, 안전 센서를 탑재했습니다.',
    specs: [
      ['높이', '160cm'],
      ['자유도', '28축'],
      ['안전 인증', 'ISO 10218-1'],
      ['용도', '협동 작업, 안내 서비스']
    ]
  },
  p4: {
    name: 'SkyEye Drone',
    img: 'img/products/product4-drone.svg',
    desc: '공장 및 설비 점검을 위한 산업용 자율비행 드론으로, 고해상도 카메라를 탑재했습니다.',
    specs: [
      ['비행 시간', '35분'],
      ['카메라', '4K 짐벌 카메라'],
      ['통신 거리', '최대 3km'],
      ['용도', '설비 점검, 안전 모니터링']
    ]
  },
  p5: {
    name: 'MediCare Bot',
    img: 'img/products/product5-medical.svg',
    desc: '병원 및 요양 시설에서 물품 이송과 환자 모니터링을 지원하는 의료 케어 로봇입니다.',
    specs: [
      ['적재 용량', '30kg'],
      ['모니터링', '생체 신호 센서'],
      ['자율주행', 'SLAM 기반'],
      ['용도', '병원 물류, 환자 케어 보조']
    ]
  },
  p6: {
    name: 'ServiceMate S1',
    img: 'img/products/product6-service.svg',
    desc: '매장과 레스토랑에서 서빙 및 안내를 담당하는 대화형 서비스 로봇입니다.',
    specs: [
      ['적재 트레이', '3단'],
      ['음성 인식', '다국어 지원'],
      ['배터리', '10시간 연속 가동'],
      ['용도', '서빙, 안내, 고객 응대']
    ]
  }
};

function initProductModal() {
  const overlay = document.getElementById('productModal');
  const closeBtn = document.getElementById('modalClose');
  const modalImg = document.getElementById('modalImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalSpecs = document.getElementById('modalSpecs');
  const cards = document.querySelectorAll('.product-card');

  let lastFocused = null;

  function openModal(key) {
    const data = PRODUCT_DATA[key];
    if (!data) return;

    modalImg.src = data.img;
    modalImg.alt = data.name;
    modalTitle.textContent = data.name;
    modalDesc.textContent = data.desc;
    modalSpecs.innerHTML = data.specs
      .map(([label, value]) => `<li><span>${label}</span>${value}</li>`)
      .join('');

    lastFocused = document.activeElement;
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeModal() {
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  }

  cards.forEach(card => {
    card.addEventListener('click', () => openModal(card.dataset.modal));
  });

  closeBtn.addEventListener('click', closeModal);

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('is-open')) closeModal();
  });
}

// ---------------------------------------------------------
// Scrollspy — highlight current nav link
// ---------------------------------------------------------
function initScrollSpy() {
  const sections = document.querySelectorAll('main section[id], footer[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    });
  }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

  sections.forEach(section => observer.observe(section));
}
