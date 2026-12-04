// VERA Lume — abertura com faixas de vidro, cards na rolagem e ponto que segue o mouse (sem bibliotecas)
document.documentElement.classList.add('js');
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

// o nome se monta em fatias ao abrir
requestAnimationFrame(() => document.querySelector('.hero')?.classList.add('pronto'));

// ---- apresentação: troca de slide com faixas verticais de vidro ----
const palco = document.getElementById('palco');
const slides = [...palco.querySelectorAll(':scope > .slide')];
const num = document.getElementById('num');
let atual = 0, rodando = false, visivel = true, timer;

function troca() {
  if (rodando) return;
  rodando = true;
  const prox = (atual + 1) % slides.length;
  const N = innerWidth < 700 ? 9 : 16;
  const caixa = document.createElement('div');
  caixa.className = 'faixas';
  const anims = [];
  for (let k = 0; k < N; k++) {
    const f = document.createElement('div');
    f.className = 'faixa-v';
    f.style.clipPath = `inset(0 ${100 - (k + 1) * 100 / N}% 0 ${k * 100 / N}%)`;
    const c = slides[prox].cloneNode(true);
    c.classList.add('ativo');
    c.setAttribute('aria-hidden', 'true');
    c.querySelector('h1')?.removeAttribute('aria-label');
    f.append(c);
    caixa.append(f);
    const desvio = (k % 2 ? 1 : -1) * (60 + Math.random() * 120);   // a refração do vidro
    const ordem = (N - 1 - k) + Math.random() * 3;                  // varre da direita pra esquerda
    const opt = { duration: 1050, delay: ordem * 58, easing: 'cubic-bezier(.65,0,.2,1)', fill: 'both' };
    anims.push(c.animate([{ transform: `translateX(${desvio}px) scale(1.14)`, filter: 'brightness(1.35)' }, { transform: 'none', filter: 'none' }], opt).finished);
    anims.push(f.animate([{ opacity: 0, '--brilho': 1 }, { opacity: 1, offset: .35 }, { opacity: 1 }], opt).finished);
    f.animate([{ '--brilho': 1 }, { '--brilho': 0 }], { ...opt, duration: 900 });
    f.style.setProperty('--brilho', '1');
    setTimeout(() => f.style.setProperty('--brilho', '0'), ordem * 58 + 950);
  }
  palco.append(caixa);
  Promise.all(anims).then(() => {
    slides[atual].classList.remove('ativo');
    slides[prox].classList.add('ativo');
    caixa.remove();
    atual = prox;
    if (num) num.textContent = String(atual + 1).padStart(2, '0');
    rodando = false;
    agenda();
  });
}
function agenda() {
  clearTimeout(timer);
  if (quieto || !visivel || document.hidden) return;
  timer = setTimeout(troca, atual === 0 ? 2600 : 3200);
}
if (slides.length > 1) {
  new IntersectionObserver(([e]) => { visivel = e.isIntersecting; agenda(); }, { threshold: .2 }).observe(palco);
  document.addEventListener('visibilitychange', agenda);
  palco.addEventListener('click', () => { clearTimeout(timer); troca(); });
}

// ---- cards aparecem quando entram na tela ----
const io = new IntersectionObserver((entradas) => {
  entradas.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visivel'), (i % 3) * 120);
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.card').forEach((c) => io.observe(c));

// ---- ponto vermelho que segue o mouse ----
const cur = document.querySelector('.cursor');
if (cur && matchMedia('(hover:hover)').matches) {
  let x = 0, y = 0, cx = 0, cy = 0;
  addEventListener('pointermove', (e) => { x = e.clientX; y = e.clientY; cur.classList.add('on'); });
  document.addEventListener('pointerleave', () => cur.classList.remove('on'));
  document.querySelectorAll('.card, .reel, .palco').forEach((el) => {
    el.addEventListener('pointerenter', () => cur.classList.add('grande'));
    el.addEventListener('pointerleave', () => cur.classList.remove('grande'));
  });
  (function mexe() { cx += (x - cx) * .22; cy += (y - cy) * .22; cur.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(mexe); })();
}
