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

function renderParagraphs(paragraphs) {
  if (!paragraphs) return '';
  const list = Array.isArray(paragraphs)
    ? paragraphs
    : String(paragraphs).split(/\n\s*\n/);

  return list
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => `<p>${escapeHTML(p)}</p>`)
    .join('');
}

function renderArticleBody(project) {
  // Format libre façon Markdown
  if (Array.isArray(project.sections) && project.sections.length > 0) {
    return project.sections
      .map((sec) => {
        const listHTML =
          Array.isArray(sec.list) && sec.list.length > 0
            ? `<ul>${sec.list.map((item) => `<li>${escapeHTML(item)}</li>`).join('')}</ul>`
            : '';

        const calloutHTML = sec.callout
          ? `<blockquote>${escapeHTML(sec.callout)}</blockquote>`
          : '';

        const figureHTML = sec.image
          ? `<figure>
              <img src="${escapeHTML(sec.image)}" alt="${escapeHTML(sec.imageAlt || sec.caption || project.title)}" loading="lazy">
              ${sec.caption ? `<figcaption>${escapeHTML(sec.caption)}</figcaption>` : ''}
            </figure>`
          : '';

        return `
          <section class="project-md__section">
            ${sec.title ? `<h2>${escapeHTML(sec.title)}</h2>` : ''}
            ${renderParagraphs(sec.paragraphs)}
            ${listHTML}
            ${calloutHTML}
            ${figureHTML}
          </section>
        `;
      })
      .join('');
  }

  // Rétrocompatibilité avec context / objectives / details
  const blocks = [];

  if (project.context) {
    blocks.push(`
      <section class="project-md__section">
        <h2>Contexte & Enjeux</h2>
        ${renderParagraphs(project.context)}
      </section>
    `);
  }

  if (Array.isArray(project.objectives) && project.objectives.length > 0) {
    blocks.push(`
      <section class="project-md__section">
        <h2>Objectifs</h2>
        <ul>${project.objectives.map((obj) => `<li>${escapeHTML(obj)}</li>`).join('')}</ul>
      </section>
    `);
  }

  if (Array.isArray(project.details) && project.details.length > 0) {
    blocks.push(`
      <section class="project-md__section">
        <h2>Réalisations techniques</h2>
        <ul>${project.details.map((step) => `<li>${escapeHTML(step)}</li>`).join('')}</ul>
      </section>
    `);
  }

  return blocks.join('');
}

function renderGallery(gallery = []) {
  if (!Array.isArray(gallery) || gallery.length === 0) return '';

  return `
    <section class="project-md__section">
      <h2>Captures & schémas</h2>
      ${gallery
        .map(
          (item) => `
          <figure>
            <img src="${escapeHTML(item.src)}" alt="${escapeHTML(item.alt || item.caption || '')}" loading="lazy">
            ${item.caption ? `<figcaption>${escapeHTML(item.caption)}</figcaption>` : ''}
          </figure>`
        )
        .join('')}
    </section>
  `;
}

function renderHeaderActions(project) {
  const docs = Array.isArray(project.documents) ? project.documents : [];
  const links = Array.isArray(project.externalLinks) ? project.externalLinks : [];

  if (docs.length === 0 && links.length === 0) return '';

  const docsHTML = docs
    .map(
      (doc) => `
      <a href="${escapeHTML(doc.url)}" class="btn-primary" download>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
          <polyline points="7 10 12 15 17 10"/>
          <line x1="12" y1="15" x2="12" y2="3"/>
        </svg>
        ${escapeHTML(doc.label || 'Télécharger le PDF')}
      </a>`
    )
    .join('');

  const linksHTML = links
    .map(
      (item) => `
      <a href="${escapeHTML(item.url)}" class="project-header__ext-link" target="_blank" rel="noopener noreferrer">
        ${escapeHTML(item.label)} ↗
      </a>`
    )
    .join('');

  return `<div class="project-header__actions">${docsHTML}${linksHTML}</div>`;
}

function renderHeaderMeta(project) {
  const items = [
    { label: 'Catégorie', value: project.category },
    { label: 'Date', value: project.displayDate },
    ...(project.organization ? [{ label: 'Structure', value: project.organization }] : []),
    ...(project.role ? [{ label: 'Rôle', value: project.role }] : []),
    ...(project.duration ? [{ label: 'Durée', value: project.duration }] : []),
  ];

  const metaItemsHTML = items
    .map(
      (item) => `
      <div class="project-meta__item">
        <span class="project-meta__label">${escapeHTML(item.label)} :</span>
        <span class="project-meta__value">${escapeHTML(item.value)}</span>
      </div>`
    )
    .join('');

  const tagsHTML =
    Array.isArray(project.tags) && project.tags.length > 0
      ? `<p class="project-meta__tags">${project.tags.map((t) => escapeHTML(t)).join(' · ')}</p>`
      : '';

  return `
    <div class="project-header__meta">
      <div class="project-meta__list">${metaItemsHTML}</div>
      ${tagsHTML}
    </div>
  `;
}

function renderPagination(currentIndex) {
  if (projectsList.length <= 1) return '';

  const prev = projectsList[(currentIndex - 1 + projectsList.length) % projectsList.length];
  const next = projectsList[(currentIndex + 1) % projectsList.length];

  return `
    <nav class="project-nav" aria-label="Navigation entre les projets">
      <a href="./project.html?id=${encodeURIComponent(prev.id)}" class="project-nav__link">
        <span class="project-nav__hint">← Projet précédent</span>
        <span class="project-nav__title">${escapeHTML(prev.title)}</span>
      </a>
      <a href="./project.html?id=${encodeURIComponent(next.id)}" class="project-nav__link project-nav__link--next">
        <span class="project-nav__hint">Projet suivant →</span>
        <span class="project-nav__title">${escapeHTML(next.title)}</span>
      </a>
    </nav>
  `;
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
        <a href="./index.html" class="btn-primary">← Retour à l'accueil</a>
      </section>
    `;
    return;
  }

  document.title = `${project.title} — Rémi Crochet`;

  container.innerHTML = `
    <nav class="project-breadcrumb" aria-label="Fil d'Ariane">
      <a href="./index.html" class="project-back-link">← Retour aux projets</a>
    </nav>

    <header class="project-header glass-panel">
      <div class="project-header__top">
        <div class="project-header__info">
          <h1 class="project-header__title">${escapeHTML(project.title)}</h1>
          <p class="project-header__lead">${escapeHTML(project.lead || project.description)}</p>
        </div>
        ${renderHeaderActions(project)}
      </div>
      ${renderHeaderMeta(project)}
    </header>

    <article class="project-md glass-panel">
      ${renderArticleBody(project)}
      ${renderGallery(project.gallery)}
    </article>

    ${renderPagination(currentIndex)}
  `;
}

document.addEventListener('DOMContentLoaded', renderProjectDetail);