window.NB_CONFIG = {
  site: {
    name: 'nanobanana',
    basePath: '',
  },
  image: {
    defaultAspectRatio: '16/9',
    placeholder: 'data:image/svg+xml;utf8,' + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
        <defs>
          <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stop-color="#1f2937"/>
            <stop offset="100%" stop-color="#0b1020"/>
          </linearGradient>
        </defs>
        <rect width="800" height="450" fill="url(#g)"/>
        <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#94a3b8" font-family="Inter,Arial" font-size="28">nanobanana</text>
      </svg>`
    ),
  },
  routes: {
    index: 'index.html',
    model: 'model.html',
  },
};