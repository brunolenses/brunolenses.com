// Brasa Pizzaria — modelo Lenses Code. Troque os dados abaixo pelos da pizzaria do cliente.
const CASA = {
  nome: 'Brasa',
  whatsapp: '5515997730671', // só números, com 55 + DDD
};

// Sabores com foto (vão para o carrossel). cor = cor de destaque da tela quando o sabor está na frente.
const SABORES = [
  { id: 'calabresa', nome: 'Calabresa', desc: 'Calabresa artesanal fatiada, cebola roxa e muçarela.', preco: 59, cor: '#e8321e' },
  { id: 'margherita', nome: 'Margherita', desc: 'Molho de tomate italiano, muçarela de búfala e manjericão.', preco: 62, cor: '#3fae49' },
  { id: 'portuguesa', nome: 'Portuguesa', desc: 'Presunto, ovos, ervilha, cebola, azeitona e muçarela.', preco: 64, cor: '#e0a400' },
  { id: 'quatro-queijos', nome: 'Quatro queijos', desc: 'Muçarela, provolone, gorgonzola e parmesão.', preco: 66, cor: '#c98a2b' },
  { id: 'frango-catupiry', nome: 'Frango com catupiry', desc: 'Frango desfiado temperado e catupiry original.', preco: 63, cor: '#f07b1d' },
];

// Cardápio completo. foto = qual imagem aparece no pedido.
const CARDAPIO = [
  { grupo: 'Tradicionais', itens: [
    ['Muçarela', 'Muçarela, tomate e orégano.', 52, 'quatro-queijos'],
    ['Calabresa', 'Calabresa artesanal e cebola roxa.', 59, 'calabresa'],
    ['Margherita', 'Búfala, tomate e manjericão.', 62, 'margherita'],
    ['Portuguesa', 'Presunto, ovos, ervilha e azeitona.', 64, 'portuguesa'],
    ['Frango com catupiry', 'Frango desfiado e catupiry.', 63, 'frango-catupiry'],
  ]},
  { grupo: 'Especiais', itens: [
    ['Quatro queijos', 'Muçarela, provolone, gorgonzola e parmesão.', 66, 'quatro-queijos'],
    ['Pepperoni', 'Pepperoni fatiado fino e muçarela.', 72, 'calabresa'],
    ['Costela', 'Costela desfiada no forno e cebola caramelizada.', 78, 'portuguesa'],
    ['Brócolis com bacon', 'Brócolis, bacon crocante e alho.', 68, 'margherita'],
  ]},
  { grupo: 'Doces', itens: [
    ['Brigadeiro', 'Chocolate ao leite e granulado.', 54, 'quatro-queijos'],
    ['Romeu e Julieta', 'Goiabada cremosa e muçarela.', 54, 'quatro-queijos'],
    ['Banana com canela', 'Banana, açúcar e canela.', 52, 'frango-catupiry'],
  ]},
];
const TAMANHOS = [['Broto', '4 fatias', .6], ['Média', '6 fatias', .82], ['Grande', '8 fatias', 1]];
const BORDAS = [['Sem borda', 0], ['Catupiry', 10], ['Cheddar', 10], ['Chocolate', 12]];

const $ = (s, r = document) => r.querySelector(s);
const real = (v) => 'R$ ' + Math.round(v);
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const img = (id, tam = '-560') => `assets/pizza-${id}${tam}.webp`;
const raiz = document.documentElement;
const pinta = (cor) => raiz.style.setProperty('--cor', cor);

/* 1. Pizza da abertura inclina com o mouse */
const hero = $('#heroPizza');
if (!calmo && matchMedia('(pointer: fine)').matches) {
  addEventListener('pointermove', (e) => {
    if (scrollY > innerHeight) return;
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    hero.style.transform = `perspective(1200px) rotateX(${-y * 22}deg) rotateY(${x * 22}deg) translateZ(30px)`;
  }, { passive: true });
}

/* 2. Camadas: a rolagem e o controle montam a pizza */
const camadas = [...document.querySelectorAll('#pilha img')];
const listaCamadas = [...document.querySelectorAll('#listaCamadas li')];
const montar = $('#montar');
const secCamadas = $('#camadas');
let mexeu = false;
function desenhaCamadas(p) {
  const n = camadas.length;
  camadas.forEach((c, i) => {
    const alto = (i - (n - 1) / 2) * -17 * (1 - p);      // % da altura: aberto → empilhado
    const giro = (1 - p) * (i % 2 ? 14 : -14);
    c.style.transform = `translateY(${alto}vmin) translateZ(${i * 2}px) rotateX(62deg) rotateZ(${giro}deg)`;
    c.style.opacity = Math.min(1, .35 + p * 1.4 + (i === 0 ? 1 : 0));
  });
  const ativas = Math.round(p * (n - 1));
  listaCamadas.forEach((li, i) => li.classList.toggle('on', i <= ativas));
  montar.style.setProperty('--p', p * 100 + '%');
}
montar.addEventListener('input', () => { mexeu = true; desenhaCamadas(montar.value / 100); });
function rolagemCamadas() {
  if (mexeu) return;
  const r = secCamadas.getBoundingClientRect();
  const p = Math.min(1, Math.max(0, 1 - (r.top + r.height * .15) / (innerHeight * .85)));
  montar.value = Math.round(p * 100);
  desenhaCamadas(p);
}
addEventListener('scroll', rolagemCamadas, { passive: true });
rolagemCamadas();

/* 3. Carrossel de sabores */
const carrossel = $('#carrossel');
let atual = 0;
SABORES.forEach((s, i) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.setAttribute('aria-label', `Ver sabor ${s.nome}`);
  b.innerHTML = `<img src="${img(s.id)}" srcset="${img(s.id)} 560w, ${img(s.id, '')} 1000w" sizes="(max-width: 820px) 68vw, 40vw" width="1000" height="1000" alt="Pizza de ${s.nome.toLowerCase()} vista de cima" loading="lazy">`;
  b.addEventListener('click', () => { if (!arrastou) i === atual ? abrirPedido(s.nome) : vai(i); });
  carrossel.append(b);
});
const botoes = [...carrossel.children];
function desenhaCarrossel() {
  const n = SABORES.length, largo = innerWidth < 820 ? 62 : 34;
  botoes.forEach((b, i) => {
    let d = i - atual;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    const longe = Math.abs(d);
    b.style.transform = `translate(-50%,-50%) translateX(${d * largo}vw) scale(${longe ? .52 : 1}) rotate(${d * 50 + (longe ? 0 : 0)}deg)`;
    b.style.opacity = longe > 1 ? 0 : longe ? .55 : 1;
    b.style.filter = longe ? 'brightness(.55) saturate(.8)' : 'none';
    b.style.zIndex = 10 - longe;
    b.tabIndex = longe ? -1 : 0;
  });
  const s = SABORES[atual];
  const nome = $('#saborNome');
  nome.classList.add('troca');
  setTimeout(() => { nome.textContent = s.nome.toUpperCase(); nome.classList.remove('troca'); }, calmo ? 0 : 180);
  $('#saborTitulo').textContent = s.nome;
  $('#saborDesc').textContent = s.desc;
  $('#saborPreco').textContent = real(s.preco);
  $('#saborNum').textContent = `${String(atual + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
  pinta(s.cor);
}
const vai = (i) => { atual = (i + SABORES.length) % SABORES.length; desenhaCarrossel(); };
$('#ant').addEventListener('click', () => vai(atual - 1));
$('#prox').addEventListener('click', () => vai(atual + 1));
$('#pedirSabor').addEventListener('click', () => abrirPedido(SABORES[atual].nome));
carrossel.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') vai(atual - 1); if (e.key === 'ArrowRight') vai(atual + 1); });
let inicioX = null, arrastou = false;
carrossel.addEventListener('pointerdown', (e) => { inicioX = e.clientX; arrastou = false; carrossel.classList.add('arrastando'); });
addEventListener('pointerup', (e) => {
  if (inicioX === null) return;
  const dx = e.clientX - inicioX;
  if (Math.abs(dx) > 40) { arrastou = true; vai(atual + (dx < 0 ? 1 : -1)); setTimeout(() => { arrastou = false; }, 0); }
  inicioX = null; carrossel.classList.remove('arrastando');
});
addEventListener('resize', desenhaCarrossel);
desenhaCarrossel();
// Fora do carrossel, a cor volta para o vermelho da casa
const secSabores = $('#sabores');
new IntersectionObserver(([e]) => pinta(e.isIntersecting ? SABORES[atual].cor : SABORES[0].cor), { threshold: .35 }).observe(secSabores);

/* 4. Cardápio */
const todos = CARDAPIO.flatMap((g) => g.itens.map(([nome, desc, preco, foto]) => ({ nome, desc, preco, foto, grupo: g.grupo })));
$('#cardapioGrade').innerHTML = CARDAPIO.map((g) => `<div><h3>${g.grupo}</h3>${g.itens.map(([nome, desc, preco]) =>
  `<button type="button" class="item" data-sabor="${nome}"><b>${nome}</b><span>${real(preco)}</span><small>${desc}</small></button>`).join('')}</div>`).join('');
document.querySelectorAll('.item').forEach((b) => b.addEventListener('click', () => abrirPedido(b.dataset.sabor)));

/* 5. Pedido pelo WhatsApp */
const modal = $('#modal'), fSabor = $('#fSabor'), fMeio = $('#fMeio'), fBorda = $('#fBorda');
let tamanho = 2, qtd = 1, ultimoFoco = null;
fSabor.innerHTML = todos.map((s) => `<option>${s.nome}</option>`).join('');
fMeio.innerHTML += todos.map((s) => `<option>${s.nome}</option>`).join('');
fBorda.innerHTML = BORDAS.map(([n, v]) => `<option value="${v}">${n}${v ? ` (+${real(v)})` : ''}</option>`).join('');
$('#fTamanho').innerHTML = TAMANHOS.map(([n, f], i) => `<button type="button" data-i="${i}" aria-pressed="${i === 2}">${n}<small>${f}</small></button>`).join('');
$('#fTamanho').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  tamanho = +b.dataset.i;
  document.querySelectorAll('#fTamanho button').forEach((x) => x.setAttribute('aria-pressed', x === b));
  calcula();
});
$('#menos').addEventListener('click', () => { qtd = Math.max(1, qtd - 1); calcula(); });
$('#mais').addEventListener('click', () => { qtd = Math.min(20, qtd + 1); calcula(); });
[fSabor, fMeio, fBorda, $('#fObs')].forEach((c) => c.addEventListener('input', calcula));

function calcula() {
  const a = todos.find((s) => s.nome === fSabor.value), b = todos.find((s) => s.nome === fMeio.value);
  const [tNome, tFatias, fator] = TAMANHOS[tamanho];
  const borda = BORDAS.find(([, v]) => String(v) === fBorda.value) || BORDAS[0];
  const unit = Math.max(a.preco, b ? b.preco : 0) * fator + borda[1];
  const total = unit * qtd;
  $('#fQtd').textContent = qtd;
  $('#total').textContent = real(total);
  $('#modalPizza').src = img(a.foto);
  const sabor = b && b.nome !== a.nome ? `meio ${a.nome} / meio ${b.nome}` : a.nome;
  const linhas = [
    `Olá, ${CASA.nome}! Quero fazer um pedido:`,
    `• ${qtd}x Pizza ${tNome} (${tFatias}) — ${sabor}`,
    borda[1] ? `• Borda: ${borda[0]}` : '',
    $('#fObs').value.trim() ? `• Obs.: ${$('#fObs').value.trim()}` : '',
    `Total: ${real(total)}`,
    'É pra entrega ou retirada?',
  ].filter(Boolean);
  $('#enviar').href = `https://wa.me/${CASA.whatsapp}?text=${encodeURIComponent(linhas.join('\n'))}`;
}
function abrirPedido(nome) {
  if (nome) fSabor.value = nome;
  const s = todos.find((x) => x.nome === fSabor.value);
  const comCor = SABORES.find((x) => x.id === s.foto);
  if (comCor) pinta(comCor.cor);
  ultimoFoco = document.activeElement;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  calcula();
  fSabor.focus();
}
function fecharPedido() {
  modal.hidden = true;
  document.body.style.overflow = '';
  ultimoFoco?.focus();
}
document.querySelectorAll('[data-pedir]').forEach((b) => b.addEventListener('click', () => abrirPedido()));
document.querySelectorAll('[data-fechar]').forEach((b) => b.addEventListener('click', fecharPedido));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) fecharPedido(); });
fSabor.value = SABORES[0].nome;
calcula();
