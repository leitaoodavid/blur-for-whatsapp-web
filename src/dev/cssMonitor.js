/**
 * CSS Monitor - APENAS DESENVOLVIMENTO
 * 
 * Para usar: adicionar "dev/cssMonitor.js" no manifest content_scripts
 * ATENÇÃO: Build automático EXCLUI arquivos da pasta dev/ da produção
 * Verifica seletores críticos a cada 5min, logs ✅/❌ no console
 */

const CSS_SELECTORS = {
  messages: ['div._amk4 > ._amk6', '._2AOIt div:first-child', '._1qNn2 ._1nCcB'],
  messagesPrev: ['div._ak8k'],
  mediaPreview: ['div._ajwt .xm0mufa > div'],
  mediaGallery: ['div.x4t2iug'],
  profilePic: ['div.overlay ._ak8h', 'div.overlay:not([data-animate-media-viewer]) ._ajuf._ajuh > div', 'div.x1okw0bk.x1w0mnb'],
  names: ['div._ak1d > div:first-child > div:first-child > :not(:first-child)']
};

const checkCriticalSelectors = () => {
  let broken = 0;
  for (const [feature, selectors] of Object.entries(CSS_SELECTORS)) {
    const found = selectors.some(sel => document.querySelector(sel));
    if (!found) {
      console.error(`❌ CSS BROKEN: ${feature}`);
      broken++;
    }
  }
  if (broken === 0) console.log(`✅ All selectors working (${Object.keys(CSS_SELECTORS).length} features)`);
};

setTimeout(() => {
  setInterval(checkCriticalSelectors, 5 * 60 * 1000);
  checkCriticalSelectors();
}, 10000);