// Bruto Burger — modelo Lenses Code. Troque os dados abaixo pelos da hamburgueria do cliente.
const CASA = {
  nome: 'Bruto',
  whatsapp: '5515997730671', // só números, com 55 + DDD
};

// Burgers com foto (vão para o carrossel). cor = cor de destaque da tela quando o burger está na frente.
const SABORES = [
  { id: 'classico', nome: 'Clássico', desc: 'Blend 160 g, queijo prato, alface, tomate e molho da casa.', preco: 34, cor: '#e8321e' },
  { id: 'cheddar-bacon', nome: 'Cheddar bacon', desc: 'Blend 160 g, cheddar cremoso e bacon crocante.', preco: 39, cor: '#f07b1d' },
  { id: 'smash-duplo', nome: 'Smash duplo', desc: 'Dois smash de 90 g na chapa, queijo americano e cebola.', preco: 36, cor: '#e0a400' },
  { id: 'frango-crispy', nome: 'Frango crispy', desc: 'Sobrecoxa empanada crocante, maionese de ervas e alface.', preco: 33, cor: '#c98a2b' },
  { id: 'costela', nome: 'Costela', desc: 'Costela desfiada no bafo, queijo coalho e barbecue.', preco: 42, cor: '#b5361b' },
];

// Cardápio completo. foto = qual imagem aparece no pedido.
const CARDAPIO = [
  { grupo: 'Burgers', itens: [
    ['Clássico', 'Blend 160 g, prato, alface, tomate.', 34, 'classico'],
    ['Cheddar bacon', 'Cheddar cremoso e bacon.', 39, 'cheddar-bacon'],
    ['Smash duplo', 'Dois smash, americano e cebola.', 36, 'smash-duplo'],
    ['Costela', 'Costela no bafo, coalho e barbecue.', 42, 'costela'],
    ['Frango crispy', 'Sobrecoxa empanada e maionese de ervas.', 33, 'frango-crispy'],
  ]},
  { grupo: 'Porções', itens: [
    ['Fritas rústicas', 'Batata com casca, alecrim e sal grosso.', 22, 'classico'],
    ['Onion rings', 'Anéis de cebola empanados.', 24, 'classico'],
    ['Fritas com cheddar e bacon', 'A porção que ninguém divide.', 32, 'cheddar-bacon'],
  ]},
  { grupo: 'Bebidas', itens: [
    ['Refrigerante lata', 'Coca-Cola, Guaraná ou Sprite.', 7, 'classico'],
    ['Milk-shake', 'Chocolate, morango ou Ovomaltine.', 19, 'classico'],
    ['Limonada da casa', 'Limão siciliano e hortelã.', 12, 'classico'],
  ]},
];
const TAMANHOS = [['Só o burger', 'sanduíche', 0], ['Combo', '+ fritas', 14], ['Combo completo', '+ fritas e bebida', 20]];
const BORDAS = [['Sem adicional', 0], ['Bacon extra', 6], ['Carne extra', 12], ['Cheddar extra', 5]];

const $ = (s, r = document) => r.querySelector(s);
const real = (v) => 'R$ ' + Math.round(v);
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const img = (id, tam = '-560') => `assets/burger-${id}${tam}.webp`;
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
    const alto = (i - (n - 1) / 2) * -10 * (1 - p);   // vmin: aberto → lanche montado (as fotos já vêm na posição certa)
    const giro = (1 - p) * (i % 2 ? 6 : -6);
    c.style.transform = `translateY(${alto}vmin) rotate(${giro}deg)`;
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
  b.innerHTML = `<img src="${img(s.id)}" srcset="${img(s.id)} 560w, ${img(s.id, '')} 1000w" sizes="(max-width: 820px) 68vw, 40vw" width="1000" height="1000" alt="Hambúrguer ${s.nome.toLowerCase()}" loading="lazy">`;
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
    b.style.transform = `translate(-50%,-50%) translateX(${d * largo}vw) scale(${longe ? .52 : 1}) rotate(${d * 8}deg)`;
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
let tamanho = 0, qtd = 1, ultimoFoco = null;
fSabor.innerHTML = todos.map((s) => `<option>${s.nome}</option>`).join('');
fMeio.innerHTML += todos.map((s) => `<option>${s.nome}</option>`).join('');
fBorda.innerHTML = BORDAS.map(([n, v]) => `<option value="${v}">${n}${v ? ` (+${real(v)})` : ''}</option>`).join('');
$('#fTamanho').innerHTML = TAMANHOS.map(([n, f], i) => `<button type="button" data-i="${i}" aria-pressed="${i === 0}">${n}<small>${f}</small></button>`).join('');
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
  const unit = a.preco + fator + borda[1];
  const total = unit * qtd;
  $('#fQtd').textContent = qtd;
  $('#total').textContent = real(total);
  $('#modalPizza').src = img(a.foto);
  const sabor = a.nome;
  const linhas = [
    `Olá, ${CASA.nome}! Quero fazer um pedido:`,
    `• ${qtd}x ${sabor} — ${tNome}${fator ? ` (${tFatias})` : ''}`,
    borda[1] ? `• Adicional: ${borda[0]}` : '',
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
