/**
 * Business model type
 * id: string
 * name: string
 * summary: string
 * tags: string[]
 * hero: { src: string, alt: string }
 * details: { problem: string, solution: string, revenue: string[], risks: string[], metrics: string[] }
 */

(function(){
  const base = window.NB_CONFIG?.site?.basePath || '';
  const img = (name) => `${base}/assets/img/${name}`;

  const models = [
    {
      id: 'subscription-saas',
      name: 'Subscription SaaS',
      summary: 'Recurring revenue via tiered subscriptions and value-add features.',
      tags: ['B2B', 'Recurring', 'Scalable'],
      hero: { src: img('saas.jpg'), alt: 'SaaS dashboard' },
      details: {
        problem: 'Businesses struggle with manual workflows and fragmented tools.',
        solution: 'Provide an integrated, cloud-based platform with automation and insights.',
        revenue: ['Monthly/Annual tiers', 'Add-on features', 'Seat-based pricing'],
        risks: ['Churn risk', 'High CAC', 'Feature parity race'],
        metrics: ['ARR', 'Net Revenue Retention', 'LTV/CAC'],
      },
    },
    {
      id: 'marketplace-take-rate',
      name: 'Marketplace Take-Rate',
      summary: 'Connect buyers and sellers; capture a fee per transaction.',
      tags: ['Network Effects', 'Two-sided', 'Transactional'],
      hero: { src: img('marketplace.jpg'), alt: 'Marketplace interactions' },
      details: {
        problem: 'Fragmented markets with discovery and trust issues.',
        solution: 'A trusted platform with liquidity, escrow, and reputation systems.',
        revenue: ['Take-rate %', 'Listing fees', 'Value-added services'],
        risks: ['Chicken-and-egg', 'Disintermediation', 'Regulatory risk'],
        metrics: ['GMV', 'Take rate', 'Liquidity'],
      },
    },
    {
      id: 'api-usage-based',
      name: 'API Usage-Based',
      summary: 'Metered billing tied to consumption of API resources.',
      tags: ['Developer', 'Usage-based', 'Scalable'],
      hero: { src: img('api.jpg'), alt: 'API requests visualization' },
      details: {
        problem: 'Developers need reliable building blocks without managing infra.',
        solution: 'A robust API with SLAs, SDKs, and transparent pricing.',
        revenue: ['Per-call pricing', 'Committed use discounts', 'Premium SLAs'],
        risks: ['Noisy neighbor', 'Unpredictable bills', 'Vendor lock-in concerns'],
        metrics: ['Requests/min', 'Error rate', 'Revenue per unit'],
      },
    },
  ];

  // Fallback to placeholder images if not provided
  models.forEach(m => {
    if(!m.hero || !m.hero.src){
      m.hero = { src: window.NB_CONFIG.image.placeholder, alt: m.name };
    }
  });

  window.NB_REGISTRY = {
    getAll(){ return models.slice(); },
    getById(id){ return models.find(m => m.id === id) || null; },
    search(term){
      const q = (term||'').toLowerCase();
      if(!q) return models.slice();
      return models.filter(m =>
        m.name.toLowerCase().includes(q) ||
        m.summary.toLowerCase().includes(q) ||
        (m.tags||[]).some(t => t.toLowerCase().includes(q))
      );
    }
  };
})();