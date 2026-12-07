import * as projectsModule from '../../data/projects.js';

const projectsList =
  projectsModule.projects ||
  projectsModule.projectsData ||
  projectsModule.default ||
  [];

function escapeHTML(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function renderStorySections(project) {
  // Format libre et détaillé (prioritaire)
  if (Array.isArray(project.sections) && project.sections.length > 0) {
    return project.sections
      .map((sec) => {
        const paragraphsHTML = (sec.paragraphs || [])
          .map((p) => `<p>${escapeHTML(p)}</p>`)
          .join('');

        const listHTML =
          Array.isArray(sec.list) && sec.list.length > 0
            ? `<ul class="project-story__list">
                ${sec.list.map((item) => `<li>${escapeHTML(item)}</li>`).join('')}
              </ul>`
            : '';

        const calloutHTML = sec.callout
          ? `<blockquote class="project-story__callout">${escapeHTML(sec.callout)}</blockquote>`
          : '';

        const figureHTML = sec.image
          ? `<figure class="project-story__figure">
              <button type="button" class="project-gallery__trigger" data-lightbox-src="${escapeHTML(sec.image)}" data-lightbox-caption="${escapeHTML(sec.caption || sec.imageAlt || '')}" aria-label="Agrandir l'image">
                <img src="${escapeHTML(sec.image)}" alt="${escapeHTML(sec.imageAlt || sec.caption || project.title)}" loading="lazy">
              </button>
              ${sec.caption ? `<figcaption>${escapeHTML(sec.caption)}</figcaption>` : ''}
            </figure>`
          : '';

        return `
          <section class="project-story__block">
            ${sec.title ? `<h2>${escapeHTML(sec.title)}</h2>` : ''}
            ${paragraphsHTML}
            ${listHTML}
            ${calloutHTML}
            ${figureHTML}
          </section>
        `;
      })
      .join('');
  }

  // Rétrocompatibilité avec le format actuel (context / objectives / details)
  const fallbackBlocks = [];

  if (project.context) {
    fallbackBlocks.push(`
      <section class="project-story__block">
        <h2>Contexte & Enjeux</h2>
        <p>${escapeHTML(project.context)}</p>
      </section>
    `);
  }

  if (Array.isArray(project.objectives) && project.objectives.length > 0) {
    fallbackBlocks.push(`
      <section class="project-story__block">
        <h2>Objectifs</h2>
        <ul class="project-story__list">
          ${project.objectives.map((obj) => `<li>${escapeHTML(obj)}</li>`).join('')}
        </ul>
      </section>
    `);
  }

  if (Array.isArray(project.details) && project.details.length > 0) {
    fallbackBlocks.push(`
      <section class="project-story__block">
        <h2>Réalisations techniques</h2>
        <ul class="project-story__list">
          ${project.details.map((step) => `<li>${escapeHTML(step)}</li>`).join('')}
        </ul>
      </section>
    `);
  }

  return fallbackBlocks.join('');
}

function renderGallery(gallery = []) {
  if (!Array.isArray(gallery) || gallery.length === 0) return '';

  return `
    <section class="project-story__block">
      <h2>Captures & schémas</h2>
      <div class="project-gallery">
        ${gallery
          .map(
            (item) => `
            <figure class="project-gallery__item">
              <button type="button"
                      class="project-gallery__trigger"
                      data-lightbox-src="${escapeHTML(item.src)}"
                      data-lightbox-caption="${escapeHTML(item.caption || item.alt || '')}"
                      aria-label="Agrandir : ${escapeHTML(item.alt || item.caption || 'visuel du projet')}">
                <img src="${escapeHTML(item.src)}"
                     alt="${escapeHTML(item.alt || item.caption || '')}"
                     loading="lazy">
              </button>
              ${item.caption ? `<figcaption>${escapeHTML(item.caption)}</figcaption>` : ''}
            </figure>`
          )
          .join('')}
      </div>
    </section>
  `;
}

function renderDocuments(documents = []) {
  if (!Array.isArray(documents) || documents.length === 0) return '';

  return `
    <div class="project-sidebar__group">
      <h2 class="project-sidebar__title">Documents</h2>
      <div class="project-docs">
        ${documents
          .map(
            (doc) => `
            <a href="${escapeHTML(doc.url)}" class="btn-primary project-doc-btn" download>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              <span>${escapeHTML(doc.label || 'Télécharger le PDF')}</span>
            </a>
            ${doc.meta ? `<p class="project-doc-meta">${escapeHTML(doc.meta)}</p>` : ''}`
          )
          .join('')}
      </div>
    </div>
  `;
}

function renderExternalLinks(links = []) {
  if (!Array.isArray(links) || links.length === 0) return '';

  return `
    <div class="project-sidebar__group">
      <h2 class="project-sidebar__title">Liens</h2>
      <div class="project-links">
        ${links
          .map(
            (item) => `
            <a href="${escapeHTML(item.url)}"
               class="project-ext-link glass-pill"
               target="_blank"
               rel="noopener noreferrer">
              <span>${escapeHTML(item.label)}</span>
              <span aria-hidden="true">↗</span>
            </a>`
          )
          .join('')}
      </div>
    </div>
  `;
}

function renderMetadata(project) {
  const rows = [
    { label: 'Catégorie', value: project.category },
    { label: 'Date', value: project.displayDate },
    ...(project.organization ? [{ label: 'Structure', value: project.organization }] : []),
    ...(project.role ? [{ label: 'Rôle', value: project.role }] : []),
    ...(project.duration ? [{ label: 'Durée', value: project.duration }] : []),
  ];

  return `
    <div class="project-sidebar__group">
      <h2 class="project-sidebar__title">Repères</h2>
      <dl class="project-facts">
        ${rows
          .map(
            (row) => `
            <div class="project-facts__row">
              <dt>${escapeHTML(row.label)}</dt>
              <dd>${escapeHTML(row.value)}</dd>
            </div>`
          )
          .join('')}
      </dl>
    </div>
  `;
}

function renderAdjacentNav(currentIndex) {
  if (projectsList.length <= 1) return '';

  const prevIndex = (currentIndex - 1 + projectsList.length) % projectsList.length;
  const nextIndex = (currentIndex + 1) % projectsList.length;
  const prev = projectsList[prevIndex];
  const next = projectsList[nextIndex];

  return `
    <nav class="project-pagination" aria-label="Autres projets">
      <a href="./project.html?id=${encodeURIComponent(prev.id)}" class="project-pagination__link glass-card">
        <span class="project-pagination__dir">← Projet précédent</span>
        <span class="project-pagination__title">${escapeHTML(prev.title)}</span>
      </a>
      <a href="./project.html?id=${encodeURIComponent(next.id)}" class="project-pagination__link project-pagination__link--next glass-card">
        <span class="project-pagination__dir">Projet suivant →</span>
        <span class="project-pagination__title">${escapeHTML(next.title)}</span>
      </a>
    </nav>
  `;
}

function setupLightbox(container) {
  const triggers = container.querySelectorAll('[data-lightbox-src]');
  if (triggers.length === 0) return;

  const dialog = document.createElement('dialog');
  dialog.className = 'project-lightbox';
  dialog.innerHTML = `
    <div class="project-lightbox__inner">
      <button type="button" class="project-lightbox__close glass-pill" aria-label="Fermer l'aperçu">✕</button>
      <img class="project-lightbox__img" src="" alt="">
      <p class="project-lightbox__caption"></p>
    </div>
  `;
  document.body.appendChild(dialog);

  const img = dialog.querySelector('.project-lightbox__img');
  const caption = dialog.querySelector('.project-lightbox__caption');
  const closeBtn = dialog.querySelector('.project-lightbox__close');

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      img.src = btn.dataset.lightboxSrc;
      img.alt = btn.dataset.lightboxCaption || '';
      caption.textContent = btn.dataset.lightboxCaption || '';
      caption.hidden = !btn.dataset.lightboxCaption;
      dialog.showModal();
    });
  });

  closeBtn.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
}

function renderProjectDetail() {
  const container = document.getElementById('project-detail');
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const projectId = params.get('id');

  const currentIndex = projectsList.findIndex(
    (item) => String(item.id) === String(projectId)
  );
  const project = projectsList[currentIndex];

  if (!project) {
    document.title = 'Projet introuvable — Rémi Crochet';
    container.innerHTML = `
      <section class="project-error glass-panel">
        <h1>Projet introuvable</h1>
        <p>Le projet demandé n'existe pas ou son identifiant est invalide.</p>
        <a href="./index.html" class="btn-primary">
          <span aria-hidden="true">←</span> Retour à l'accueil
        </a>
      </section>
    `;
    return;
  }

  document.title = `${project.title} — Rémi Crochet`;

  const tagsHTML = (project.tags || [])
    .map((tag) => `<span class="project-tag">${escapeHTML(tag)}</span>`)
    .join('');

  container.innerHTML = `
    <nav class="project-breadcrumb" aria-label="Fil d'Ariane">
      <a href="./index.html" class="project-back-link">
        <span aria-hidden="true">←</span> Retour aux projets
      </a>
    </nav>

    <header class="project-hero glass-panel">
      <div class="project-hero__content">
        <div class="project-hero__meta">
          <span class="project-card__category">${escapeHTML(project.category)}</span>
          <time class="project-card__date">${escapeHTML(project.displayDate)}</time>
        </div>
        <h1 class="project-hero__title">${escapeHTML(project.title)}</h1>
        <p class="project-hero__lead">${escapeHTML(project.lead || project.description)}</p>
      </div>

      <div class="project-hero__media">
        <img src="${escapeHTML(project.image)}"
             alt="${escapeHTML(project.imageAlt || project.title)}"
             class="project-hero__img">
      </div>
    </header>

    <div class="project-layout">
      <article class="project-story glass-panel">
        ${renderStorySections(project)}
        ${renderGallery(project.gallery)}
      </article>

      <aside class="project-sidebar">
        <div class="project-sidebar__card glass-panel">
          ${renderDocuments(project.documents)}
          ${renderExternalLinks(project.externalLinks)}
          ${renderMetadata(project)}
          ${tagsHTML ? `
            <div class="project-sidebar__group">
              <h2 class="project-sidebar__title">Stack & outils</h2>
              <div class="project-tags">${tagsHTML}</div>
            </div>
          ` : ''}
        </div>
      </aside>
    </div>

    ${renderAdjacentNav(currentIndex)}
  `;

  setupLightbox(container);
}

document.addEventListener('DOMContentLoaded', renderProjectDetail);