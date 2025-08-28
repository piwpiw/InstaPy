(function(){
  const root = document.getElementById('app-root');
  const { getAll, getById, search } = window.NB_REGISTRY;
  const { card, hero, detailSection, unorderedList } = window.NB_UI;
  const { basePath, } = window.NB_CONFIG.site;

  function setYear(){
    const y = document.getElementById('year');
    if(y) y.textContent = String(new Date().getFullYear());
  }

  function setupThemeToggle(){
    const btn = document.getElementById('theme-toggle');
    if(!btn) return;
    btn.addEventListener('click', ()=>{
      const current = document.documentElement.dataset.theme || 'auto';
      const next = current === 'light' ? 'dark' : current === 'dark' ? 'auto' : 'light';
      document.documentElement.dataset.theme = next;
      localStorage.setItem('nb-theme', next);
    });
    const saved = localStorage.getItem('nb-theme');
    if(saved) document.documentElement.dataset.theme = saved;
  }

  function onIndex(){
    const header = `
      <section style="display:flex;justify-content:space-between;gap:16px;align-items:center;margin-bottom:16px">
        <h1 style="font-size:22px;margin:0">Business Models</h1>
        <input id="nb-search" placeholder="Search models, tags..." style="flex:0 0 320px;padding:10px 12px;border-radius:10px;border:1px solid var(--border);background:var(--bg-elev);color:var(--text)"/>
      </section>`;
    const list = getAll();
    const grid = `<div class="nb-grid">${list.map(card).join('')}</div>`;
    root.innerHTML = header + grid;

    const input = document.getElementById('nb-search');
    input && input.addEventListener('input', (e)=>{
      const value = e.target.value || '';
      const results = search(value);
      const gridEl = document.createElement('div');
      gridEl.className = 'nb-grid';
      gridEl.innerHTML = results.map(card).join('');
      // Replace grid
      const existing = root.querySelector('.nb-grid');
      if(existing) existing.replaceWith(gridEl);
    });

    root.addEventListener('click', (e)=>{
      const target = e.target.closest('button[data-model]');
      if(target){
        const id = target.getAttribute('data-model');
        window.NB_ROUTER.navigate(`${basePath}/model.html?id=${encodeURIComponent(id)}`);
      }
    });
  }

  function onModel(){
    const { id } = window.NB_ROUTER.getQuery();
    const model = getById(id);
    if(!model){
      root.innerHTML = `<p class="nb-card-desc">모델을 찾을 수 없습니다.</p>`;
      return;
    }
    const sections = [
      { title: 'Problem', content: `<p class="nb-card-desc">${model.details.problem}</p>` },
      { title: 'Solution', content: `<p class="nb-card-desc">${model.details.solution}</p>` },
      { title: 'Revenue', content: unorderedList(model.details.revenue) },
      { title: 'Risks', content: unorderedList(model.details.risks) },
      { title: 'Key Metrics', content: unorderedList(model.details.metrics) },
    ];

    root.innerHTML = [
      hero(model),
      ...sections.map(s => detailSection(s.title, s.content))
    ].join('');
  }

  function boot(){
    setYear();
    setupThemeToggle();
    const isModelPage = /model\.html$/.test(window.location.pathname);
    if(isModelPage) onModel(); else onIndex();
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', boot);
  } else { boot(); }
})();