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

  // Plus de 4 projets : carrousel Scroll Snap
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
  const slides = [...track.querySelectorAll('.carousel__slide')];
  const dots = [...container.querySelectorAll('.carousel__dot')];
  const count = slides.length;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let activeIndex = 0;
  let scrollRaf = null;

  const formatNum = (n) => String(n).padStart(2, '0');

  const getClosestIndex = () => {
    const viewportCenter = track.scrollLeft + track.clientWidth / 2;
    let closest = 0;
    let minDistance = Infinity;

    for (let i = 0; i < count; i++) {
      const slideCenter = slides[i].offsetLeft + slides[i].offsetWidth / 2;
      const dist = Math.abs(slideCenter - viewportCenter);
      if (dist < minDistance) {
        minDistance = dist;
        closest = i;
      }
    }
    return closest;
  };

  const setActiveUI = (index) => {
    activeIndex = index;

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

  const scrollToIndex = (index, instant = false) => {
    const wrapped = ((index % count) + count) % count;
    const slide = slides[wrapped];
    const targetLeft = slide.offsetLeft + slide.offsetWidth / 2 - track.clientWidth / 2;

    track.scrollTo({
      left: targetLeft,
      behavior: instant || prefersReducedMotion.matches ? 'auto' : 'smooth',
    });

    setActiveUI(wrapped);
  };

  // Synchronisation pendant le scroll (trackpad, tactile, boutons)
  const onScroll = () => {
    if (scrollRaf !== null) return;
    scrollRaf = requestAnimationFrame(() => {
      scrollRaf = null;
      const next = getClosestIndex();
      if (next !== activeIndex) setActiveUI(next);
    });
  };

  // Boutons Précédent / Suivant
  const onPrev = () => scrollToIndex(activeIndex - 1);
  const onNext = () => scrollToIndex(activeIndex + 1);

  // Pastilles de pagination
  const onDotsClick = (e) => {
    const dot = e.target.closest('.carousel__dot');
    if (!dot) return;
    scrollToIndex(Number(dot.dataset.index));
  };

  // Navigation clavier
  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollToIndex(activeIndex - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollToIndex(activeIndex + 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      scrollToIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      scrollToIndex(count - 1);
    }
  };

  // Drag souris sur desktop (le tactile/trackpad reste 100 % natif)
  let isMouseDown = false;
  let isDragging = false;
  let startX = 0;
  let startScrollLeft = 0;
  let suppressNextClick = false;

  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    isMouseDown = true;
    isDragging = false;
    startX = e.clientX;
    startScrollLeft = track.scrollLeft;
  };

  const onPointerMove = (e) => {
    if (!isMouseDown) return;
    const dx = e.clientX - startX;

    if (!isDragging && Math.abs(dx) > 6) {
      isDragging = true;
      suppressNextClick = true;
      track.classList.add('is-dragging');
      track.setPointerCapture(e.pointerId);
    }

    if (isDragging) {
      track.scrollLeft = startScrollLeft - dx;
    }
  };

  const onPointerUp = (e) => {
    if (!isMouseDown) return;
    isMouseDown = false;

    if (isDragging) {
      isDragging = false;
      track.classList.remove('is-dragging');
      if (track.hasPointerCapture(e.pointerId)) {
        track.releasePointerCapture(e.pointerId);
      }
      scrollToIndex(getClosestIndex());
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
      scrollToIndex(clickedIndex);
    }
  };

  // Recentre proprement lors d'un redimensionnement de fenêtre
  let resizeTimer = null;
  const onResize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => scrollToIndex(activeIndex, true), 120);
  };

  const dotsContainer = container.querySelector('.carousel__dots');

  track.addEventListener('scroll', onScroll, { passive: true });
  track.addEventListener('pointerdown', onPointerDown);
  track.addEventListener('pointermove', onPointerMove);
  track.addEventListener('pointerup', onPointerUp);
  track.addEventListener('pointercancel', onPointerUp);
  track.addEventListener('dragstart', onDragStart);
  track.addEventListener('click', onTrackClick, true);
  prevBtn.addEventListener('click', onPrev);
  nextBtn.addEventListener('click', onNext);
  dotsContainer.addEventListener('click', onDotsClick);
  carouselEl.addEventListener('keydown', onKeyDown);
  window.addEventListener('resize', onResize);

  // Positionnement initial sur la première carte
  scrollToIndex(0, true);

  return () => {
    if (scrollRaf !== null) cancelAnimationFrame(scrollRaf);
    clearTimeout(resizeTimer);
    track.removeEventListener('scroll', onScroll);
    track.removeEventListener('pointerdown', onPointerDown);
    track.removeEventListener('pointermove', onPointerMove);
    track.removeEventListener('pointerup', onPointerUp);
    track.removeEventListener('pointercancel', onPointerUp);
    track.removeEventListener('dragstart', onDragStart);
    track.removeEventListener('click', onTrackClick, true);
    prevBtn.removeEventListener('click', onPrev);
    nextBtn.removeEventListener('click', onNext);
    dotsContainer.removeEventListener('click', onDotsClick);
    carouselEl.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('resize', onResize);
  };
}