(function(){
  const cfg = window.NB_CONFIG;

  function escapeHtml(text){
    const map = { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#039;' };
    return String(text).replace(/[&<>"']/g, m => map[m]);
  }

  function aspectWrapper(inner){
    return `<div class="nb-card-media" style="aspect-ratio:${cfg.image.defaultAspectRatio}">${inner}</div>`;
  }

  function image({src, alt}){
    const realSrc = src || cfg.image.placeholder;
    const safeAlt = escapeHtml(alt || '');
    return aspectWrapper(`<img loading="lazy" decoding="async" src="${realSrc}" alt="${safeAlt}">`);
  }

  function chip(text){
    return `<span class="nb-chip">${escapeHtml(text)}</span>`;
  }

  function card(model){
    const href = `${cfg.site.basePath}/${cfg.routes.model}?id=${encodeURIComponent(model.id)}`;
    return `
      <article class="nb-card">
        ${image(model.hero)}
        <div class="nb-card-body">
          <h3 class="nb-card-title">${escapeHtml(model.name)}</h3>
          <p class="nb-card-desc">${escapeHtml(model.summary)}</p>
          <div class="nb-chip-row">${(model.tags||[]).map(chip).join('')}</div>
          <div class="nb-card-cta">
            <a class="nb-link" href="${href}">View details →</a>
            <button class="nb-btn" data-model="${escapeHtml(model.id)}">Explore</button>
          </div>
        </div>
      </article>`;
  }

  function hero(model){
    return `
      <section class="nb-hero">
        <div class="nb-hero-media">${image(model.hero)}</div>
        <div>
          <h1 class="nb-card-title" style="font-size:24px">${escapeHtml(model.name)}</h1>
          <p class="nb-card-desc" style="font-size:15px">${escapeHtml(model.summary)}</p>
          <div class="nb-chip-row" style="margin-top:10px">${(model.tags||[]).map(chip).join('')}</div>
        </div>
      </section>`;
  }

  function detailSection(title, contentHtml){
    return `
      <section class="nb-section">
        <h2>${escapeHtml(title)}</h2>
        ${contentHtml}
      </section>`;
  }

  function unorderedList(items){
    return `<ul class="nb-list">${(items||[]).map(i => `<li>${escapeHtml(i)}</li>`).join('')}</ul>`;
  }

  window.NB_UI = {
    card, hero, detailSection, unorderedList,
    image,
  };
})();