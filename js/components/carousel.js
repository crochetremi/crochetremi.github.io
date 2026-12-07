import { createProjectCardHTML } from './project-card.js';

let destroyActiveCarousel = null;

function destroyCarousel() {
  if (typeof destroyActiveCarousel === 'function') {
    destroyActiveCarousel();
    destroyActiveCarousel = null;
  }
}

export function renderProjectsShowcase(container, projects) {
  if (!container) return;

  destroyCarousel();

  if (projects.length === 0) {
    container.innerHTML = `
      <div class="empty-state glass-panel">
        <h3 class="empty-state__title">Aucun projet correspondant</h3>
        <p class="empty-state__text">Essayez de modifier vos termes de recherche ou de réinitialiser les filtres.</p>
      </div>
    `;
    return;
  }

  // 4 projets ou moins : grille statique
  if (projects.length <= 4) {
    container.innerHTML = `
      <div class="projects-grid">
        ${projects.map((p) => createProjectCardHTML(p)).join('')}
      </div>
    `;
    return;
  }

  // Plus de 4 projets : carrousel circulaire infini
  container.innerHTML = `
    <div class="carousel" role="region" aria-roledescription="carrousel" aria-label="Carrousel des projets" tabindex="0">
      <div class="carousel__viewport">
        <div class="carousel__track" id="carousel-track">
          ${projects
            .map(
              (p, i) => `
              <div class="carousel__slide" role="group" aria-roledescription="diapositive" aria-label="${i + 1} sur ${projects.length}">
                ${createProjectCardHTML(p)}
              </div>`
            )
            .join('')}
        </div>
      </div>

      <div class="carousel__controls">
        <span class="carousel__counter" id="carousel-counter" aria-live="polite"></span>

        <div class="carousel__dots" role="tablist" aria-label="Navigation des projets">
          ${projects
            .map(
              (p, i) => `
              <button
                type="button"
                class="carousel__dot"
                role="tab"
                data-index="${i}"
                aria-label="Afficher le projet ${i + 1} : ${p.title}"
                aria-selected="false">
              </button>`
            )
            .join('')}
        </div>

        <div class="carousel__nav">
          <button type="button" class="carousel__btn glass-pill" id="carousel-prev" aria-label="Projet précédent">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </button>
          <button type="button" class="carousel__btn glass-pill" id="carousel-next" aria-label="Projet suivant">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  `;

  destroyActiveCarousel = setupCarousel(container);
}

function setupCarousel(container) {
  const carouselEl = container.querySelector('.carousel');
  const track = container.querySelector('#carousel-track');
  const prevBtn = container.querySelector('#carousel-prev');
  const nextBtn = container.querySelector('#carousel-next');
  const counterEl = container.querySelector('#carousel-counter');
  const dotsContainer = container.querySelector('.carousel__dots');
  const slides = [...track.querySelectorAll('.carousel__slide')];
  const dots = [...dotsContainer.querySelectorAll('.carousel__dot')];
  const count = slides.length;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  let slideWidth = 360;
  let gap = 24;
  let step = 384;

  // Position continue en unités d'index
  let pos = 0;
  let targetPos = 0;
  let velocity = 0;
  let activeIndex = -1;
  let rafId = null;
  let lastTime = 0;

  // Ressort rapide et amorti (sans rebond mou)
  const STIFFNESS = 220;
  const DAMPING = 28;

  const mod = (n, m) => ((n % m) + m) % m;
  const formatNum = (n) => String(n).padStart(2, '0');

  const shortestDelta = (index, currentPos) => {
    const half = count / 2;
    return mod(index - currentPos + half, count) - half;
  };

  const setActiveUI = (rawIndex) => {
    const next = mod(rawIndex, count);
    if (next === activeIndex) return;
    activeIndex = next;

    slides.forEach((slide, i) => {
      const isActive = i === activeIndex;
      slide.classList.toggle('is-active', isActive);
      if (isActive) {
        slide.setAttribute('aria-current', 'true');
      } else {
        slide.removeAttribute('aria-current');
      }
    });

    dots.forEach((dot, i) => {
      const isActive = i === activeIndex;
      dot.classList.toggle('is-active', isActive);
      dot.setAttribute('aria-selected', String(isActive));
    });

    counterEl.textContent = `${formatNum(activeIndex + 1)} / ${formatNum(count)}`;
  };

  // Rendu 100 % GPU : uniquement transform + opacity (aucune modification de width/height)
  const renderFrame = () => {
    const half = count / 2;

    for (let i = 0; i < count; i++) {
      const delta = shortestDelta(i, pos);
      const absDelta = Math.abs(delta);

      // Courbe douce entre 1 (centre) et 0 (latérales)
      const t = Math.max(0, 1 - absDelta);
      const focus = t * t * (3 - 2 * t);

      const x = delta * step - slideWidth * 0.5;
      const scale = 0.91 + 0.09 * focus;

      // Masque proprement la tuile au moment exact où elle bascule d'un bord à l'autre hors champ
      const isWrapping = absDelta > half - 0.25;
      const opacity = isWrapping ? 0 : 0.5 + 0.5 * focus;

      const slide = slides[i];
      slide.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0) scale(${scale.toFixed(4)})`;
      slide.style.opacity = opacity.toFixed(3);
      slide.style.zIndex = absDelta < 0.5 ? '2' : '1';
    }
  };

  const stopLoop = () => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  const tick = (now) => {
    const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.032) : 1 / 60;
    lastTime = now;

    if (prefersReducedMotion.matches) {
      pos = targetPos;
      velocity = 0;
      renderFrame();
      stopLoop();
      return;
    }

    const displacement = targetPos - pos;
    const force = displacement * STIFFNESS - velocity * DAMPING;
    velocity += force * dt;
    pos += velocity * dt;

    renderFrame();

    if (Math.abs(displacement) < 0.0005 && Math.abs(velocity) < 0.0005) {
      pos = targetPos;
      velocity = 0;
      renderFrame();
      stopLoop();
    } else {
      rafId = requestAnimationFrame(tick);
    }
  };

  const startLoop = () => {
    if (rafId !== null) return;
    lastTime = 0;
    rafId = requestAnimationFrame(tick);
  };

  const goTo = (nextTarget) => {
    targetPos = nextTarget;
    setActiveUI(Math.round(targetPos));
    startLoop();
  };

  const stepBy = (dir) => goTo(Math.round(targetPos) + dir);

  // Mesure unique (init + resize) : égalise la hauteur sans jamais toucher à la largeur
  const measureLayout = () => {
    slides.forEach((s) => {
      s.style.height = 'auto';
    });

    slideWidth = slides[0].offsetWidth;
    gap = parseFloat(getComputedStyle(slides[0]).marginRight) || 24;
    step = slideWidth + gap;

    const maxHeight = Math.max(...slides.map((s) => s.offsetHeight));
    slides.forEach((s) => {
      s.style.height = `${maxHeight}px`;
    });
    track.style.height = `${maxHeight}px`;

    renderFrame();
  };

  // Boutons et pastilles (toujours le chemin circulaire le plus court)
  const onPrev = () => stepBy(-1);
  const onNext = () => stepBy(1);

  const onDotsClick = (e) => {
    const dot = e.target.closest('.carousel__dot');
    if (!dot) return;
    const idx = Number(dot.dataset.index);
    const delta = shortestDelta(idx, Math.round(targetPos));
    goTo(Math.round(targetPos) + delta);
  };

  // Clavier
  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepBy(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepBy(1);
    }
  };

  // Trackpad horizontal 1:1 avec snap doux à l'arrêt
  let wheelSnapTimer = null;
  const onWheel = (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 2) return;
    e.preventDefault();
    stopLoop();
    pos += e.deltaX / step;
    targetPos = pos;
    velocity = 0;
    setActiveUI(Math.round(pos));
    renderFrame();

    clearTimeout(wheelSnapTimer);
    wheelSnapTimer = setTimeout(() => {
      goTo(Math.round(pos));
    }, 90);
  };

  // Drag souris + tactile
  let isPointerDown = false;
  let isDragging = false;
  let pointerId = null;
  let startX = 0;
  let startY = 0;
  let dragStartPos = 0;
  let lastMoveX = 0;
  let lastMoveTime = 0;
  let dragVelocity = 0;
  let suppressNextClick = false;

  const onPointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    isPointerDown = true;
    isDragging = false;
    pointerId = e.pointerId;
    startX = lastMoveX = e.clientX;
    startY = e.clientY;
    lastMoveTime = performance.now();
    dragStartPos = pos;
    dragVelocity = 0;
  };

  const onPointerMove = (e) => {
    if (!isPointerDown || e.pointerId !== pointerId) return;

    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    if (!isDragging) {
      if (Math.hypot(dx, dy) < 6) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        isPointerDown = false;
        return;
      }
      isDragging = true;
      suppressNextClick = true;
      stopLoop();
      clearTimeout(wheelSnapTimer);
      track.classList.add('is-dragging');
      track.setPointerCapture(pointerId);
    }

    e.preventDefault();
    const now = performance.now();
    const dt = Math.max((now - lastMoveTime) / 1000, 0.001);
    const instantVel = -((e.clientX - lastMoveX) / step) / dt;
    dragVelocity = dragVelocity * 0.65 + instantVel * 0.35;

    lastMoveX = e.clientX;
    lastMoveTime = now;

    pos = dragStartPos - dx / step;
    targetPos = pos;
    setActiveUI(Math.round(pos));
    renderFrame();
  };

  const endDrag = (e) => {
    if (!isPointerDown || e.pointerId !== pointerId) return;
    isPointerDown = false;

    if (isDragging) {
      isDragging = false;
      track.classList.remove('is-dragging');
      if (track.hasPointerCapture(pointerId)) {
        track.releasePointerCapture(pointerId);
      }

      const projected = pos + dragVelocity * 0.14;
      velocity = dragVelocity;
      goTo(Math.round(projected));
    }
  };

  const onDragStart = (e) => e.preventDefault();

  // Clic sur une carte latérale : la centre ; clic sur la carte active : ouvre le lien
  const onTrackClick = (e) => {
    if (suppressNextClick) {
      suppressNextClick = false;
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    const slide = e.target.closest('.carousel__slide');
    if (!slide) return;

    const clickedIndex = slides.indexOf(slide);
    if (clickedIndex !== -1 && clickedIndex !== activeIndex) {
      e.preventDefault();
      e.stopPropagation();
      const delta = shortestDelta(clickedIndex, Math.round(targetPos));
      goTo(Math.round(targetPos) + delta);
    }
  };

  let resizeTimer = null;
  const onResize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(measureLayout, 120);
  };

  prevBtn.addEventListener('click', onPrev);
  nextBtn.addEventListener('click', onNext);
  dotsContainer.addEventListener('click', onDotsClick);
  carouselEl.addEventListener('keydown', onKeyDown);
  track.addEventListener('wheel', onWheel, { passive: false });
  track.addEventListener('pointerdown', onPointerDown);
  track.addEventListener('pointermove', onPointerMove);
  track.addEventListener('pointerup', endDrag);
  track.addEventListener('pointercancel', endDrag);
  track.addEventListener('dragstart', onDragStart);
  track.addEventListener('click', onTrackClick, true);
  window.addEventListener('resize', onResize);

  // Initialisation
  setActiveUI(0);
  measureLayout();

  if (document.fonts?.ready) {
    document.fonts.ready.then(measureLayout);
  }

  return () => {
    stopLoop();
    clearTimeout(wheelSnapTimer);
    clearTimeout(resizeTimer);
    prevBtn.removeEventListener('click', onPrev);
    nextBtn.removeEventListener('click', onNext);
    dotsContainer.removeEventListener('click', onDotsClick);
    carouselEl.removeEventListener('keydown', onKeyDown);
    track.removeEventListener('wheel', onWheel);
    track.removeEventListener('pointerdown', onPointerDown);
    track.removeEventListener('pointermove', onPointerMove);
    track.removeEventListener('pointerup', endDrag);
    track.removeEventListener('pointercancel', endDrag);
    track.removeEventListener('dragstart', onDragStart);
    track.removeEventListener('click', onTrackClick, true);
    window.removeEventListener('resize', onResize);
  };
}