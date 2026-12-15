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

function formatNum(index) {
  return String(index + 1).padStart(2, '0');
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

function getNormalizedSections(project) {
  let sections = [];

  if (Array.isArray(project.sections) && project.sections.length > 0) {
    sections = [...project.sections];
  } else {
    if (project.context) {
      sections.push({
        title: 'Contexte & enjeux',
        paragraphs: project.context,
      });
    }
    if (Array.isArray(project.objectives) && project.objectives.length > 0) {
      sections.push({
        title: 'Objectifs',
        list: project.objectives,
      });
    }
    if (Array.isArray(project.details) && project.details.length > 0) {
      sections.push({
        title: 'Mise en œuvre technique',
        list: project.details,
      });
    }
  }

  if (Array.isArray(project.gallery) && project.gallery.length > 0) {
    sections.push({
      title: 'Captures & schémas',
      gallery: project.gallery,
    });
  }

  return sections.map((sec, i) => ({
    ...sec,
    anchor: `section-${formatNum(i)}`,
    num: formatNum(i),
  }));
}

function renderHeaderActions(project) {
  const docs = Array.isArray(project.documents) ? project.documents : [];
  const links = Array.isArray(project.externalLinks) ? project.externalLinks : [];

  if (docs.length === 0 && links.length === 0) return '';

  const docsHTML = docs
    .map(
      (doc) => `
      <a href="${escapeHTML(doc.url)}" class="btn-primary project-hero__btn" download>
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
          <polyline points="7 10 12 15 17 10"/>
          <line x1="12" y1="15" x2="12" y2="3"/>
        </svg>
        <span>${escapeHTML(doc.label || 'Télécharger le PDF')}</span>
      </a>`
    )
    .join('');

  const linksHTML = links
    .map(
      (item) => `
      <a href="${escapeHTML(item.url)}" class="btn-primary project-hero__btn" target="_blank" rel="noopener noreferrer">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
          <polyline points="15 3 21 3 21 9"/>
          <line x1="10" y1="14" x2="21" y2="3"/>
        </svg>
        <span>${escapeHTML(item.label)}</span>
      </a>`
    )
    .join('');

  return `<div class="project-hero__actions">${docsHTML}${linksHTML}</div>`;
}

function renderHeaderMeta(project) {
  const facts = [
    { label: 'Catégorie', value: project.category },
    { label: 'Date', value: project.displayDate },
    ...(project.organization ? [{ label: 'Structure', value: project.organization }] : []),
    ...(project.role ? [{ label: 'Rôle', value: project.role }] : []),
    ...(project.duration ? [{ label: 'Durée', value: project.duration }] : []),
  ];

  const factsHTML = facts
    .map(
      (f) => `
      <div class="project-hero__fact">
        <span class="project-hero__fact-label">${escapeHTML(f.label)}</span>
        <span class="project-hero__fact-value">${escapeHTML(f.value)}</span>
      </div>`
    )
    .join('');

  const tagsHTML =
    Array.isArray(project.tags) && project.tags.length > 0
      ? `<div class="project-hero__stack" aria-label="Technologies utilisées">
           ${project.tags.map((t) => `<span class="project-hero__tech">${escapeHTML(t)}</span>`).join('')}
         </div>`
      : '';

  return `
    <div class="project-hero__meta">
      <div class="project-hero__facts">${factsHTML}</div>
      ${tagsHTML}
    </div>
  `;
}

function renderSummary(summary) {
  if (!summary || (!summary.before && !summary.after)) return '';

  return `
    <section class="project-summary glass-panel" aria-label="Enjeu et résultat">
      ${summary.before ? `
        <div class="project-summary__col">
          <p class="project-summary__label">
            <span class="project-summary__dot" aria-hidden="true"></span>
            ${escapeHTML(summary.beforeTitle || 'Situation de départ')}
          </p>
          <p class="project-summary__text">${escapeHTML(summary.before)}</p>
        </div>
      ` : ''}
      ${summary.after ? `
        <div class="project-summary__col project-summary__col--after">
          <p class="project-summary__label">
            <span class="project-summary__dot project-summary__dot--accent" aria-hidden="true"></span>
            ${escapeHTML(summary.afterTitle || 'Solution déployée')}
          </p>
          <p class="project-summary__text">${escapeHTML(summary.after)}</p>
        </div>
      ` : ''}
    </section>
  `;
}

function renderTOC(sections) {
  if (sections.length < 2) return '';

  return `
    <aside class="project-toc" aria-label="Sommaire du projet">
      <p class="project-toc__heading">Sommaire</p>
      <ol class="project-toc__list">
        ${sections
          .map(
            (sec, i) => `
            <li>
              <a href="#${sec.anchor}"
                 class="project-toc__link${i === 0 ? ' is-active' : ''}"
                 data-toc-target="${sec.anchor}">
                <span class="project-toc__num">${sec.num}</span>
                <span class="project-toc__label">${escapeHTML(sec.title || `Partie ${sec.num}`)}</span>
              </a>
            </li>`
          )
          .join('')}
      </ol>
    </aside>
  `;
}

function renderCallout(callout) {
  if (!callout) return '';
  if (typeof callout === 'string') {
    return `<blockquote class="project-callout"><p>${escapeHTML(callout)}</p></blockquote>`;
  }
  return `
    <blockquote class="project-callout">
      ${callout.title ? `<p class="project-callout__title">${escapeHTML(callout.title)}</p>` : ''}
      <p>${escapeHTML(callout.text || '')}</p>
    </blockquote>
  `;
}

function renderSteps(steps) {
  if (!Array.isArray(steps) || steps.length === 0) return '';

  return `
    <ol class="project-steps">
      ${steps
        .map(
          (step) => `
          <li class="project-steps__item">
            <h3 class="project-steps__title">${escapeHTML(step.title)}</h3>
            <p class="project-steps__text">${escapeHTML(step.text)}</p>
          </li>`
        )
        .join('')}
    </ol>
  `;
}

function renderSection(sec, projectTitle) {
  const listHTML =
    Array.isArray(sec.list) && sec.list.length > 0
      ? `<ul class="project-section__list">
           ${sec.list.map((item) => `<li>${escapeHTML(item)}</li>`).join('')}
         </ul>`
      : '';

  const figureHTML = sec.image
    ? `<figure class="project-figure">
         <img src="${escapeHTML(sec.image)}" alt="${escapeHTML(sec.imageAlt || sec.caption || projectTitle)}" loading="lazy">
         ${sec.caption ? `<figcaption>${escapeHTML(sec.caption)}</figcaption>` : ''}
       </figure>`
    : '';

  const galleryHTML =
    Array.isArray(sec.gallery) && sec.gallery.length > 0
      ? `<div class="project-gallery">
           ${sec.gallery
             .map(
               (img) => `
               <figure class="project-figure">
                 <img src="${escapeHTML(img.src)}" alt="${escapeHTML(img.alt || img.caption || projectTitle)}" loading="lazy">
                 ${img.caption ? `<figcaption>${escapeHTML(img.caption)}</figcaption>` : ''}
               </figure>`
             )
             .join('')}
         </div>`
      : '';

  return `
    <section class="project-section" id="${sec.anchor}">
      <header class="project-section__head">
        <span class="project-section__num" aria-hidden="true">${sec.num}</span>
        <h2>${escapeHTML(sec.title || `Partie ${sec.num}`)}</h2>
      </header>
      <div class="project-section__prose">
        ${renderParagraphs(sec.paragraphs)}
        ${listHTML}
      </div>
      ${renderSteps(sec.steps)}
      ${renderCallout(sec.callout)}
      ${figureHTML}
      ${galleryHTML}
    </section>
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

function setupScrollSpy(container) {
  const links = [...container.querySelectorAll('.project-toc__link')];
  if (links.length === 0) return;

  const sectionEls = links
    .map((link) => document.getElementById(link.dataset.tocTarget))
    .filter(Boolean);

  const setActive = (id) => {
    links.forEach((link) => {
      const active = link.dataset.tocTarget === id;
      link.classList.toggle('is-active', active);
      if (active) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  links.forEach((link) => {
    link.addEventListener('click', () => setActive(link.dataset.tocTarget));
  });

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

      if (visible.length > 0) {
        setActive(visible[0].target.id);
      }
    },
    { rootMargin: '-18% 0px -65% 0px', threshold: 0 }
  );

  sectionEls.forEach((el) => observer.observe(el));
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
  const sections = getNormalizedSections(project);
  const hasTOC = sections.length >= 2;

  container.innerHTML = `
    <nav class="project-breadcrumb" aria-label="Fil d'Ariane">
      <a href="./index.html" class="project-back-link">← Retour aux projets</a>
    </nav>

    <header class="project-hero glass-panel">
      <div class="project-hero__top">
        <div class="project-hero__media">
          <img src="${escapeHTML(project.image)}"
               alt="${escapeHTML(project.imageAlt || project.title)}"
               class="project-hero__img">
        </div>

        <div class="project-hero__info">
          <h1 class="project-hero__title">${escapeHTML(project.title)}</h1>
          <p class="project-hero__lead">${escapeHTML(project.lead || project.description)}</p>
        </div>

        ${renderHeaderActions(project)}
      </div>

      ${renderHeaderMeta(project)}
    </header>

    ${renderSummary(project.summary)}

    <div class="project-body${hasTOC ? '' : ' project-body--single'}">
      ${renderTOC(sections)}

      <article class="project-article glass-panel">
        ${sections.map((sec) => renderSection(sec, project.title)).join('')}
      </article>
    </div>

    ${renderPagination(currentIndex)}
  `;

  if (hasTOC) {
    setupScrollSpy(container);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', renderProjectDetail);
} else {
  renderProjectDetail();
}