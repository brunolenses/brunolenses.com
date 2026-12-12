/* ==========================================================================
   BRUNO LENSES · @LENSESCREATOR — Coreografia, Rolagem e Lightbox Nativo
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Catálogo completo do Lightbox (fotos da Ronco do Bugio + 5 vídeos @lensescreator intercalados + 4 fotos Espaço Tranquilum)
  const LIGHTBOX_ITEMS = [
    { type: 'image', src: './assets/img/ronco-cafe-cama.webp', legenda: '01 · Manhãs assim · Ronco do Bugio', alt: 'Café da manhã servido na cama, com bandeja de vime, bule branco, frutas e pães' },
    { type: 'video', src: './assets/video/jardim-do-palacio.mp4', poster: './assets/video/jardim-do-palacio.webp', legenda: '02 · Jardim do palácio · Vídeo @lensescreator', alt: 'Vídeo: Jardim do palácio' },
    { type: 'image', src: './assets/img/ronco-prato.webp', legenda: '03 · Detalhes que contam a história · Ronco do Bugio', alt: 'Prato servido com capricho em mesa posta, com taça ao lado' },
    { type: 'video', src: './assets/video/deck-com-vista.mp4', poster: './assets/video/deck-com-vista.webp', legenda: '04 · Deck com vista pro mar · Vídeo @lensescreator', alt: 'Vídeo: Deck com vista pro mar' },
    { type: 'image', src: './assets/img/ronco-cafe-jardim.webp', legenda: '05 · Café no jardim · Ronco do Bugio', alt: 'Mesa de café da manhã no jardim, com pães, frutas, suco e flores' },
    { type: 'image', src: './assets/img/ronco-picole-mata.webp', legenda: '06 · Leveza · Ronco do Bugio', alt: 'Mão segurando um picolé diante de uma pedra e da mata, com um fio de água caindo' },
    { type: 'video', src: './assets/video/vista-ilhabela.mp4', poster: './assets/video/vista-ilhabela.webp', legenda: '07 · Vista de Ilhabela · Vídeo @lensescreator', alt: 'Vídeo: Vista de Ilhabela' },
    { type: 'image', src: './assets/img/ronco-bar-drink.webp', legenda: '08 · O ofício por trás do drink · Ronco do Bugio', alt: 'Bartender preparando um drink sob a luz da janela, com taças penduradas acima' },
    { type: 'image', src: './assets/img/ronco-picole-close.webp', legenda: '09 · Doce · Ronco do Bugio', alt: 'Picolé escuro segurado na mão, em close, com a água desfocada ao fundo' },
    { type: 'video', src: './assets/video/sente-a-brisa.mp4', poster: './assets/video/sente-a-brisa.webp', legenda: '10 · Sente a brisa · Vídeo @lensescreator', alt: 'Vídeo: Sente a brisa' },
    { type: 'image', src: './assets/img/ronco-piscina.webp', legenda: '11 · Sol, piscina e calma · Ronco do Bugio', alt: 'Hóspede descansando à beira da piscina, com três bebidas sobre folha tropical' },
    { type: 'video', src: './assets/video/fim-de-tarde.mp4', poster: './assets/video/fim-de-tarde.webp', legenda: '12 · Fim de tarde · Vídeo @lensescreator', alt: 'Vídeo: Fim de tarde' },
    { type: 'image', src: './assets/img/ronco-bar-casa.webp', legenda: '13 · O bar da casa · Ronco do Bugio', alt: 'Bartender agitando a coqueteleira no bar da pousada, com prateleiras de garrafas ao fundo' },
    { type: 'image', src: './assets/img/tranquilum-externa.webp', legenda: '14 · Área externa e fogueira · Espaço Tranquilum', alt: 'Área externa do Espaço Tranquilum com fogueira de pedra, varanda de madeira e balanço' },
    { type: 'image', src: './assets/img/tranquilum-01.webp', legenda: '15 · Chegada na suíte · Espaço Tranquilum', alt: 'Hóspede de vestido verde segurando a mão do acompanhante ao chegar na suíte do Espaço Tranquilum' },
    { type: 'image', src: './assets/img/tranquilum-03.webp', legenda: '16 · Balanço na varanda · Espaço Tranquilum', alt: 'Hóspede sentada no balanço do Espaço Tranquilum com um drink na mão' },
    { type: 'image', src: './assets/img/tranquilum-02.webp', legenda: '17 · Luz quente na banheira · Espaço Tranquilum', alt: 'Hóspede de robe preto e renda em pé na banheira da suíte do Espaço Tranquilum entre paredes de troncos de madeira' },
  ];

  const body = document.body;
  const abertura = document.getElementById('abertura');
  const chromeUI = document.getElementById('chrome-ui');
  const seloRing = document.querySelector('.selo-texto-svg');
  const scrollCounter = document.getElementById('scroll-counter');
  const indicadorRole = document.getElementById('indicador-role');
  const secaoCapa = document.getElementById('capa');
  const barraMobile = document.getElementById('barra-mobile');

  let lenis = null;
  let introTimeline = null;
  let introRunning = false;
  let casePinProgress = 0;

  function splitWords(el) {
    if (!el || el.dataset.splitWords === '1') return el ? el.querySelectorAll('.blur-word') : [];
    const text = el.textContent.trim();
    el.setAttribute('aria-label', text);
    el.innerHTML = text
      .split(/\s+/)
      .map((w) => `<span class="blur-word" aria-hidden="true">${w}</span>`)
      .join(' ');
    el.dataset.splitWords = '1';
    return el.querySelectorAll('.blur-word');
  }

  function splitChars(el, text) {
    if (!el) return [];
    const value = typeof text === 'string' ? text : el.textContent.trim();
    el.setAttribute('aria-label', value);
    el.innerHTML = Array.from(value)
      .map((ch) => (ch === ' ' ? '<span class="char-span" aria-hidden="true">&nbsp;</span>' : `<span class="char-span" aria-hidden="true">${ch}</span>`))
      .join('');
    return el.querySelectorAll('.char-span');
  }

  /* ========================================================================
     ABERTURA EM ÍRIS DE LENTE (0–2,8 s)
     ======================================================================== */

  function playIntro(isReplay = false) {
    if (!abertura) return;

    if (prefersReducedMotion || typeof window.gsap === 'undefined') {
      abertura.classList.add('is-done');
      body.classList.remove('intro-active');
      if (lenis) lenis.start();
      return;
    }

    if (introTimeline) introTimeline.kill();
    introRunning = true;
    body.classList.add('intro-active');
    abertura.classList.remove('is-done');
    if (lenis) lenis.stop();

    const portalWrap = abertura.querySelector('.abertura-portal-wrap');
    const portalAnel = abertura.querySelector('.abertura-portal-anel');
    const portalCirculo = abertura.querySelector('.abertura-portal-circulo');
    const portalTitulo = abertura.querySelector('.abertura-portal-titulo');
    const aberturaStage = abertura.querySelector('.abertura-stage');
    const chars1 = splitChars(abertura.querySelector('.portal-t-line1'), 'BRUNO LENSES');
    const scriptEl = abertura.querySelector('.portal-t-script');

    gsap.set(abertura, { autoAlpha: 1 });
    gsap.set(aberturaStage, { autoAlpha: 1 });
    gsap.set(abertura.querySelector('.abertura-titulo-grupo'), { autoAlpha: 1 });
    gsap.set(portalWrap, { autoAlpha: 0, yPercent: 28 });
    gsap.set(portalAnel, { scale: 0.72, autoAlpha: 0.88 });
    gsap.set(portalCirculo, { clipPath: 'circle(0% at 50% 50%)' });
    gsap.set(portalTitulo, { autoAlpha: 0 });
    gsap.set(chars1, { autoAlpha: 0, filter: 'blur(10px)', y: 12 });
    gsap.set(scriptEl, { autoAlpha: 0, filter: 'blur(8px)', y: 8 });

    const hold = isReplay ? 0.85 : 1.25;

    introTimeline = gsap.timeline({
      onComplete: () => {
        abertura.classList.add('is-done');
        body.classList.remove('intro-active');
        introRunning = false;
        if (lenis) lenis.start();
        if (window.ScrollTrigger) ScrollTrigger.refresh();
      },
    });

    introTimeline
      .to({}, { duration: hold })
      // Portal circular sobe como abertura de diafragma
      .to(portalWrap, { autoAlpha: 1, yPercent: 0, duration: 0.45, ease: 'power3.out' }, hold)
      .to(portalCirculo, { clipPath: 'circle(22% at 50% 50%)', duration: 0.45, ease: 'power3.out' }, hold)
      .to(portalAnel, { scale: 1.0, duration: 0.45, ease: 'power3.out' }, hold)
      .to(abertura.querySelector('.abertura-titulo-grupo'), { autoAlpha: 0, duration: 0.25 }, hold + 0.08)
      // Cresce revelando título saindo do desfoque
      .to(portalCirculo, { clipPath: 'circle(30% at 50% 50%)', duration: 0.58, ease: 'power2.inOut' }, hold + 0.45)
      .to(portalAnel, { scale: 1.28, duration: 0.58, ease: 'power2.inOut' }, hold + 0.45)
      .set(portalTitulo, { autoAlpha: 1 }, hold + 0.52)
      .to(chars1, { autoAlpha: 1, filter: 'blur(0px)', y: 0, duration: 0.36, stagger: 0.022, ease: 'power2.out' }, hold + 0.54)
      .to(scriptEl, { autoAlpha: 1, filter: 'blur(0px)', y: 0, duration: 0.36, ease: 'power2.out' }, hold + 0.68)
      // Íris abre para a tela inteira
      .to(portalCirculo, { clipPath: 'circle(92% at 50% 50%)', duration: 0.6, ease: 'power3.inOut' }, hold + 1.03)
      .to(portalAnel, { scale: 3.4, autoAlpha: 0, duration: 0.55, ease: 'power3.inOut' }, hold + 1.03)
      .to(aberturaStage, { autoAlpha: 0, duration: 0.3 }, hold + 1.05)
      .to(abertura, { autoAlpha: 0, duration: 0.24 }, hold + 1.48);
  }

  /* ========================================================================
     INTERAÇÕES DA CAPA (Luz da Manhã ↔ Luz do Bar + Hotspots)
     ======================================================================== */

  function setupHeroInteractions() {
    const btnLuz = document.getElementById('btn-troca-luz');
    if (btnLuz && secaoCapa) {
      const labelA = btnLuz.querySelector('.dn-label-a');
      const labelB = btnLuz.querySelector('.dn-label-b');
      btnLuz.addEventListener('click', () => {
        const isBar = secaoCapa.classList.toggle('is-bar');
        btnLuz.setAttribute('aria-pressed', String(isBar));
        if (labelA) labelA.classList.toggle('is-active', !isBar);
        if (labelB) labelB.classList.toggle('is-active', isBar);
      });
    }

    const hotspots = document.querySelectorAll('.hotspot');
    hotspots.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const wasOpen = btn.classList.contains('is-open');
        hotspots.forEach((h) => h.classList.remove('is-open'));
        if (!wasOpen) btn.classList.add('is-open');
      });
    });
    document.addEventListener('click', () => hotspots.forEach((h) => h.classList.remove('is-open')));
  }

  /* ========================================================================
     CARROSSEL DO CARTÃO 3D (Seção Quem Sou Eu)
     ======================================================================== */

  function setupCarousels() {
    document.querySelectorAll('[data-carousel-ctrl]').forEach((ctrl) => {
      const id = ctrl.dataset.carouselCtrl;
      const wrap = document.querySelector(`[data-carousel="${id}"]`);
      if (!wrap) return;
      const slides = Array.from(wrap.querySelectorAll('.carrossel-slide'));
      const numBtns = Array.from(ctrl.querySelectorAll('.car-num'));
      const progBar = ctrl.querySelector('.car-progresso');
      let current = 0;

      function goTo(index) {
        current = (index + slides.length) % slides.length;
        slides.forEach((s, i) => s.classList.toggle('is-active', i === current));
        numBtns.forEach((b, i) => {
          b.classList.toggle('is-active', i === current);
          b.setAttribute('aria-current', i === current ? 'true' : 'false');
        });
        if (progBar) progBar.style.transform = `translateX(${current * 100}%)`;
      }

      ctrl.querySelectorAll('.car-btn').forEach((btn) => {
        btn.addEventListener('click', () => goTo(current + (btn.dataset.dir === 'prev' ? -1 : 1)));
      });
      numBtns.forEach((btn) => {
        btn.addEventListener('click', () => goTo(parseInt(btn.dataset.goto, 10) || 0));
      });
      goTo(0);
    });
  }

  /* ========================================================================
     LIGHTBOX NATIVO (<dialog closedby="any">) + MODAL CONTATO + SCROLL LINKS
     ======================================================================== */

  function setupDialogs() {
    const lbDialog = document.getElementById('lightbox-dialog');
    const lbImg = document.getElementById('lb-img');
    const lbVideo = document.getElementById('lb-video');
    const lbCaption = document.getElementById('lb-caption');
    let lbIndex = 0;

    function stopLightboxVideo() {
      if (!lbVideo) return;
      lbVideo.pause();
      lbVideo.removeAttribute('src');
      lbVideo.removeAttribute('poster');
      lbVideo.load();
      lbVideo.hidden = true;
    }

    function pauseAllCarouselVideos() {
      document.querySelectorAll('[data-video-card] video').forEach((v) => {
        v.pause();
      });
    }

    function showLightboxItem(idx) {
      lbIndex = (idx + LIGHTBOX_ITEMS.length) % LIGHTBOX_ITEMS.length;
      const item = LIGHTBOX_ITEMS[lbIndex];

      if (item.type === 'video' && lbVideo) {
        pauseAllCarouselVideos();
        if (lbImg) lbImg.hidden = true;
        lbVideo.hidden = false;
        lbVideo.poster = item.poster || '';
        lbVideo.src = item.src;
        lbVideo.setAttribute('aria-label', item.alt || item.legenda);
        lbVideo.muted = false;
        lbVideo.playsInline = true;
        lbVideo.load();
        const playPromise = lbVideo.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            lbVideo.muted = true;
            lbVideo.play().catch(() => {});
          });
        }
      } else {
        stopLightboxVideo();
        if (lbImg) {
          lbImg.hidden = false;
          lbImg.src = item.src;
          lbImg.alt = item.alt;
        }
      }

      if (lbCaption) lbCaption.textContent = item.legenda;
    }

    function openLightboxAt(idx) {
      if (lbDialog && !lbDialog.open) {
        if (lenis) lenis.stop();
        lbDialog.showModal();
      }
      showLightboxItem(idx);
    }

    document.querySelectorAll('[data-lightbox-idx]').forEach((trigger) => {
      trigger.addEventListener('click', (e) => {
        if (e.target.closest('[data-video-sound]')) return;
        const idx = parseInt(trigger.dataset.lightboxIdx, 10) || 0;
        openLightboxAt(idx);
      });
      if (trigger.tagName !== 'BUTTON' && trigger.tagName !== 'A') {
        trigger.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            const idx = parseInt(trigger.dataset.lightboxIdx, 10) || 0;
            openLightboxAt(idx);
          }
        });
      }
    });

    document.getElementById('lb-prev')?.addEventListener('click', () => showLightboxItem(lbIndex - 1));
    document.getElementById('lb-next')?.addEventListener('click', () => showLightboxItem(lbIndex + 1));

    if (lbDialog) {
      lbDialog.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') showLightboxItem(lbIndex - 1);
        if (e.key === 'ArrowRight') showLightboxItem(lbIndex + 1);
      });
      let touchX = null;
      lbDialog.addEventListener('touchstart', (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
      lbDialog.addEventListener('touchend', (e) => {
        if (touchX === null) return;
        const dx = e.changedTouches[0].clientX - touchX;
        if (Math.abs(dx) > 48) showLightboxItem(lbIndex + (dx < 0 ? 1 : -1));
        touchX = null;
      }, { passive: true });
      lbDialog.addEventListener('close', () => {
        stopLightboxVideo();
        if (typeof window.__syncCarouselVideos === 'function') window.__syncCarouselVideos();
      });
    }

    // Gatilhos de modais gerais
    document.querySelectorAll('[data-open-modal]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const dialog = document.getElementById(trigger.dataset.openModal);
        if (!dialog || dialog.open) return;
        if (lenis) lenis.stop();
        dialog.showModal();
      });
    });

    document.querySelectorAll('dialog').forEach((dialog) => {
      dialog.addEventListener('close', () => {
        dialog.returnValue = '';
        if (lenis && !introRunning) lenis.start();
      });
    });

    // Fallback Safari para closedby="any"
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e, d) => {
        const r = d.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
        let downOut = false;
        dialog.addEventListener('pointerdown', (e) => { downOut = outside(e, dialog); });
        dialog.addEventListener('pointerup', (e) => { if (downOut && outside(e, dialog)) dialog.close(); });
      });
    }

    // Navegação suave interna
    document.querySelectorAll('[data-scroll-to]').forEach((el) => {
      el.addEventListener('click', (e) => {
        const sel = el.dataset.scrollTo;
        const target = sel ? document.querySelector(sel) : null;
        if (!target) return;
        e.preventDefault();
        if (lenis) {
          lenis.scrollTo(target, { duration: 1.35 });
        } else {
          target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
      });
    });

    // Voltar ao topo (toca abertura de lente de novo!)
    document.getElementById('btn-voltar-topo')?.addEventListener('click', () => {
      if (prefersReducedMotion) {
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }
      if (lenis) {
        lenis.scrollTo(0, {
          duration: 1.05,
          onComplete: () => {
            window.scrollTo(0, 0);
            playIntro(true);
          },
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setTimeout(() => playIntro(true), 520);
      }
    });
  }

  /* ========================================================================
     CHROME FIXO & BARRA MOBILE
     ======================================================================== */

  function setChromeTheme(theme) {
    if (!chromeUI) return;
    chromeUI.classList.toggle('is-light', theme === 'light');
    chromeUI.classList.toggle('is-dark', theme === 'dark');
  }

  function updateChromeThemeFromViewport() {
    const probeY = 64;
    const hits = (el) => {
      if (!el) return false;
      const r = el.getBoundingClientRect();
      return r.top <= probeY && r.bottom > probeY;
    };

    const rodape = document.getElementById('rodape');
    const contato = document.getElementById('contato');
    const como = document.getElementById('como');
    const propCorpo = document.querySelector('.proposta-corpo');
    const propArco = document.getElementById('arco-cupula-verde');
    const caseColagem = document.querySelector('.case-colagem');
    const caseStage = document.getElementById('case-pin-stage');
    const oficio = document.getElementById('oficio');
    const portfolio = document.getElementById('portfolio');
    const sobreCorpo = document.querySelector('.sobre-corpo');
    const sobreArco = document.getElementById('arco-cupula-areia');

    if (hits(rodape) || hits(contato)) {
      setChromeTheme('light');
      return;
    }
    if (hits(como)) {
      setChromeTheme('dark');
      return;
    }
    const propThreshold = window.innerWidth > 820 ? -160 : 12;
    if (hits(propCorpo) || (propArco && propArco.getBoundingClientRect().top <= propThreshold && propArco.getBoundingClientRect().bottom > probeY)) {
      setChromeTheme('light');
      return;
    }
    if (hits(caseColagem)) {
      setChromeTheme('dark');
      return;
    }
    if (hits(caseStage)) {
      const isDesktop = window.innerWidth > 820 && !prefersReducedMotion;
      setChromeTheme(!isDesktop || casePinProgress > 0.48 ? 'light' : 'dark');
      return;
    }
    if (hits(oficio)) {
      setChromeTheme('light');
      return;
    }
    if (hits(portfolio)) {
      setChromeTheme('dark');
      return;
    }
    if (hits(sobreCorpo) || (sobreArco && sobreArco.getBoundingClientRect().top <= 12 && sobreArco.getBoundingClientRect().bottom > probeY)) {
      setChromeTheme('dark');
      return;
    }
    setChromeTheme('light');
  }

  function updateScrollChrome() {
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    const pct = Math.round(progress * 100);

    if (scrollCounter) scrollCounter.textContent = String(pct).padStart(2, '0');
    if (seloRing && !prefersReducedMotion) {
      seloRing.style.transform = `rotate(${(progress * 580).toFixed(2)}deg)`;
    }
    if (indicadorRole) indicadorRole.classList.toggle('is-hidden', pct >= 96);

    if (barraMobile) {
      const contato = document.getElementById('contato');
      const passou = window.scrollY > window.innerHeight * 0.72;
      const noFim = contato ? contato.getBoundingClientRect().top < window.innerHeight * 0.72 : false;
      barraMobile.classList.toggle('visivel', passou && !noFim);
    }

    updateChromeThemeFromViewport();
    if (typeof window.__syncCarouselVideos === 'function') window.__syncCarouselVideos();
  }

  /* ========================================================================
     ANIMAÇÕES DE ROLAGEM (GSAP + ScrollTrigger + Lenis)
     ======================================================================== */

  function setupScrollAnimations() {
    window.addEventListener('scroll', updateScrollChrome, { passive: true });
    updateScrollChrome();

    if (typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    if (!prefersReducedMotion && typeof window.Lenis !== 'undefined') {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 0.95,
      });
      lenis.on('scroll', () => {
        ScrollTrigger.update();
        updateScrollChrome();
      });
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    if (prefersReducedMotion) return;

    // 1. Capa: paralaxe + saída do título + botão circular
    const capaTrack = document.getElementById('capa-midia-track');
    const capaConteudo = document.getElementById('capa-conteudo');
    const capaCta = document.getElementById('capa-cta-wrap');
    if (secaoCapa && capaTrack) {
      gsap.timeline({
        scrollTrigger: {
          trigger: secaoCapa,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.5,
        },
      })
        .to(capaTrack, { yPercent: -22, ease: 'none' }, 0)
        .to(capaConteudo, { y: -180, autoAlpha: 0, ease: 'power1.in' }, 0.08)
        .fromTo(capaCta, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.25 }, 0.34)
        .to(capaCta, { autoAlpha: 0, y: -18, duration: 0.16 }, 0.84);
    }

    // 2. Arco Circular Areia "Três Pilares" + Quem Sou Eu (mantém forma circular real ao subir)
    const arcoAreia = document.getElementById('arco-cupula-areia');
    if (arcoAreia) {
      gsap.fromTo(
        arcoAreia,
        { scale: 0.68, y: 110, borderTopLeftRadius: '52vw 52vw', borderTopRightRadius: '52vw 52vw' },
        {
          scale: 1,
          y: 0,
          borderTopLeftRadius: '52vw 42vw',
          borderTopRightRadius: '52vw 42vw',
          ease: 'none',
          scrollTrigger: { trigger: '#arco-pilares', start: 'top 96%', end: 'top -8%', scrub: 0.55 },
        }
      );
    }

    const sobreTituloInner = document.querySelector('#titulo-sobre .mascara-inner');
    if (sobreTituloInner) {
      gsap.fromTo(
        sobreTituloInner,
        { yPercent: 112 },
        { yPercent: 0, duration: 0.85, ease: 'power3.out', scrollTrigger: { trigger: '#titulo-sobre', start: 'top 86%', once: true } }
      );
    }

    // Palavras saindo do desfoque + Cartão giratório 3D
    const sobreWords = splitWords(document.getElementById('sobre-frase-destaque'));
    if (sobreWords.length) {
      gsap.fromTo(
        sobreWords,
        { autoAlpha: 0, filter: 'blur(8px)', y: 12 },
        { autoAlpha: 1, filter: 'blur(0px)', y: 0, duration: 0.55, stagger: 0.025, ease: 'power2.out', scrollTrigger: { trigger: '#sobre-frase-destaque', start: 'top 82%', once: true } }
      );
    }

    const cartaoDestaque = document.getElementById('cartao-destaque');
    if (cartaoDestaque) {
      gsap.fromTo(
        cartaoDestaque,
        { rotateY: 86, scale: 0.88, autoAlpha: 0.15 },
        { rotateY: 0, scale: 1, autoAlpha: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: cartaoDestaque, start: 'top 84%', once: true } }
      );
    }

    // 3. Portfólio Ronco do Bugio (trilha horizontal desktop) + 5. Case Tranquilum (metades que se juntam)
    const mm = gsap.matchMedia();

    mm.add('(min-width: 821px)', () => {
      const track = document.getElementById('horizontal-track');
      if (track) {
        const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        gsap.to(track, {
          x: () => -getDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: '#portfolio',
            start: 'top top',
            end: () => `+=${Math.round(getDistance() * 1.04)}`,
            pin: true,
            scrub: 0.75,
            invalidateOnRefresh: true,
            onEnter: () => {
              setChromeTheme('dark');
              if (typeof window.__syncCarouselVideos === 'function') window.__syncCarouselVideos();
            },
            onEnterBack: () => {
              setChromeTheme('dark');
              if (typeof window.__syncCarouselVideos === 'function') window.__syncCarouselVideos();
            },
            onUpdate: () => {
              setChromeTheme('dark');
              if (typeof window.__syncCarouselVideos === 'function') window.__syncCarouselVideos();
            },
          },
        });
      }

      // Case Espaço Tranquilum: duas metades se encaixam -> expande tela cheia -> TRANQUILUM letra por letra
      const caseStage = document.getElementById('case-pin-stage');
      const caseBox = document.getElementById('case-foto-box');
      const halfL = document.getElementById('case-half-left');
      const halfR = document.getElementById('case-half-right');
      const caseScrim = document.getElementById('case-scrim');
      const caseOverlay = document.getElementById('case-overlay');
      const caseChars = splitChars(document.getElementById('case-titulo-gigante'), 'TRANQUILUM');

      if (caseStage && caseBox && halfL && halfR) {
        gsap.set(halfL, { x: -24, y: 54 });
        gsap.set(halfR, { x: 24, y: -42 });
        gsap.set(caseBox, { scale: 0.58 });
        gsap.set([caseScrim, caseOverlay], { autoAlpha: 0 });
        gsap.set(caseChars, { autoAlpha: 0, y: 26, filter: 'blur(8px)' });

        gsap.timeline({
          scrollTrigger: {
            trigger: caseStage,
            start: 'top top',
            end: '+=220%',
            pin: true,
            scrub: 0.65,
            onUpdate: (self) => {
              casePinProgress = self.progress;
              updateChromeThemeFromViewport();
            },
          },
        })
          .to(halfL, { x: 0, y: 0, duration: 0.34, ease: 'power2.out' }, 0)
          .to(halfR, { x: 0, y: 0, duration: 0.34, ease: 'power2.out' }, 0)
          .to(caseBox, { scale: 1, duration: 0.32, ease: 'power2.inOut' }, 0.35)
          .to(caseScrim, { autoAlpha: 1, duration: 0.2 }, 0.62)
          .to(caseOverlay, { autoAlpha: 1, duration: 0.14 }, 0.65)
          .to(caseChars, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.22, stagger: 0.018, ease: 'power2.out' }, 0.66);
      }
    });

    mm.add('(max-width: 820px)', () => {
      ScrollTrigger.create({
        trigger: '#case-pin-stage',
        start: 'top 22%',
        end: 'bottom 22%',
        onEnter: () => setChromeTheme('light'),
        onEnterBack: () => setChromeTheme('light'),
      });
    });

    // 4. Foto cheia Ofício no Bar (paralaxe)
    const oficioImg = document.querySelector('.foto-cheia-img');
    if (oficioImg) {
      gsap.fromTo(
        oficioImg,
        { yPercent: -6, scale: 1.06 },
        { yPercent: 6, scale: 1, ease: 'none', scrollTrigger: { trigger: '#oficio', start: 'top bottom', end: 'bottom top', scrub: true } }
      );
    }

    // 6. Arco circular verde mata Proposta
    const arcoVerde = document.getElementById('arco-cupula-verde');
    if (arcoVerde) {
      gsap.fromTo(
        arcoVerde,
        { scale: 0.72, y: 96, borderTopLeftRadius: '52vw 52vw', borderTopRightRadius: '52vw 52vw' },
        {
          scale: 1,
          y: 0,
          borderTopLeftRadius: '52vw 38vw',
          borderTopRightRadius: '52vw 38vw',
          ease: 'none',
          scrollTrigger: { trigger: '#arco-proposta-stage', start: 'top 96%', end: 'top -4%', scrub: 0.55 },
        }
      );
    }

    // 7. Como Funciona: ícone da lente andando na curva SVG + 3 linhas subindo de máscara
    const comoWave = document.getElementById('como-wave-path');
    const comoMarker = document.getElementById('como-lente-marker');
    if (comoWave && comoMarker) {
      const totalLen = comoWave.getTotalLength();
      ScrollTrigger.create({
        trigger: '#como',
        start: 'top 78%',
        end: 'bottom 35%',
        scrub: 0.5,
        onUpdate: (self) => {
          const pt = comoWave.getPointAtLength((0.12 + self.progress * 0.78) * totalLen);
          comoMarker.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
        },
      });
    }

    const passoInners = document.querySelectorAll('.passo-row .mascara-inner');
    if (passoInners.length) {
      gsap.fromTo(
        passoInners,
        { yPercent: 112 },
        { yPercent: 0, duration: 0.75, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: '.passos-lista', start: 'top 82%', once: true } }
      );
    }

    // 8. Fechamento (título subindo + paralaxe)
    const fechInner = document.querySelector('#fechamento-titulo .mascara-inner');
    if (fechInner) {
      gsap.fromTo(
        fechInner,
        { yPercent: 112 },
        { yPercent: 0, duration: 0.85, ease: 'power3.out', scrollTrigger: { trigger: '#contato', start: 'top 72%', once: true } }
      );
    }
    const fechImg = document.querySelector('.fechamento-img');
    if (fechImg) {
      gsap.fromTo(
        fechImg,
        { yPercent: -5 },
        { yPercent: 5, ease: 'none', scrollTrigger: { trigger: '#contato', start: 'top bottom', end: 'bottom top', scrub: true } }
      );
    }

    window.addEventListener('resize', updateChromeThemeFromViewport, { passive: true });
    ScrollTrigger.refresh();
    updateChromeThemeFromViewport();
    if (typeof window.__syncCarouselVideos === 'function') window.__syncCarouselVideos();
  }

  function init() {
    setupHeroInteractions();
    setupCarousels();
    setupDialogs();
    setupScrollAnimations();

    const start = () => {
      window.scrollTo(0, 0);
      playIntro(false);
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(start);
    } else {
      start();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

/* Vídeos intercalados no carrossel do portfólio: autoplay confiável no Safari/Chrome e botão de som independente */
(function () {
  var cards = Array.from(document.querySelectorAll('[data-video-card]'));
  if (!cards.length) return;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = [];

  function syncBadge(card, v) {
    var unmuted = !v.muted;
    card.classList.toggle('is-unmuted', unmuted);
    var btn = card.querySelector('[data-video-sound]');
    if (btn) btn.setAttribute('aria-pressed', String(unmuted));
    var txt = card.querySelector('.gal-video-txt');
    if (txt) txt.textContent = unmuted ? 'SOM ATIVO' : 'VÍDEO · SOM';
  }

  function safeAutoplay(v) {
    v.defaultMuted = true;
    v.playsInline = true;
    v.setAttribute('playsinline', '');
    v.setAttribute('webkit-playsinline', '');
    if (v.preload !== 'auto') {
      v.preload = 'auto';
      if (v.readyState === 0) v.load();
    }
    var p = v.play();
    if (p && typeof p.catch === 'function') {
      p.catch(function () {
        v.muted = true;
        v.play().catch(function () {});
      });
    }
  }

  function syncVisibleVideos() {
    var lb = document.getElementById('lightbox-dialog');
    var lbOpen = !!(lb && lb.open);
    var vw = window.innerWidth;
    var vh = window.innerHeight;

    items.forEach(function (item) {
      var v = item.v;
      var card = item.card;
      if (lbOpen) {
        if (!v.paused) v.pause();
        return;
      }
      var r = card.getBoundingClientRect();
      var near = r.bottom > -240 && r.top < vh + 240 && r.right > -480 && r.left < vw + 480;
      var visible = r.bottom > 20 && r.top < vh - 20 && r.right > 20 && r.left < vw - 20;

      if (near && v.preload !== 'auto') {
        v.preload = 'auto';
        if (v.readyState === 0) v.load();
      }

      if (visible && !reduced) {
        if (v.paused) safeAutoplay(v);
      } else if (!visible) {
        if (!v.paused) v.pause();
        if (!v.muted) {
          v.muted = true;
          syncBadge(card, v);
        }
      }
    });
  }

  window.__syncCarouselVideos = syncVisibleVideos;

  cards.forEach(function (card) {
    var v = card.querySelector('video');
    if (!v) return;
    v.defaultMuted = true;
    v.muted = true;
    v.playsInline = true;
    items.push({ card: card, v: v });

    var soundBtn = card.querySelector('[data-video-sound]');
    if (soundBtn) {
      soundBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var willUnmute = v.muted;
        items.forEach(function (other) {
          if (other.v !== v) {
            other.v.muted = true;
            syncBadge(other.card, other.v);
          }
        });
        v.muted = !willUnmute;
        if (v.preload !== 'auto') {
          v.preload = 'auto';
          if (v.readyState === 0) v.load();
        }
        v.play().catch(function () {});
        syncBadge(card, v);
      });
    }
  });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function () {
      syncVisibleVideos();
    }, { threshold: [0, 0.25] });
    cards.forEach(function (c) { io.observe(c); });
  }

  window.addEventListener('scroll', syncVisibleVideos, { passive: true });
  window.addEventListener('resize', syncVisibleVideos, { passive: true });
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) syncVisibleVideos();
  });
  syncVisibleVideos();
})();
