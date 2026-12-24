(() => {
  const body = document.body;
  const languageButton = document.querySelector('[data-language-toggle]');
  const navButton = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('[data-nav]');
  let saved = null;
  try { saved = localStorage.getItem('cosmos-language'); } catch (_) {}
  const browserLanguage = (navigator.language || 'tr').toLowerCase().startsWith('tr') ? 'tr' : 'en';
  const setLanguage = language => {
    const current = language === 'en' ? 'en' : 'tr';
    body.classList.toggle('lang-en', current === 'en');
    body.classList.toggle('lang-tr', current === 'tr');
    document.documentElement.lang = current;
    const titleElement = document.querySelector('title');
    if (titleElement) document.title = current === 'tr' ? (titleElement.dataset.tr || titleElement.textContent) : (titleElement.dataset.en || titleElement.textContent);
    if (languageButton) {
      languageButton.textContent = current === 'tr' ? 'EN' : 'TR';
      languageButton.setAttribute('aria-label', current === 'tr' ? 'Switch to English' : 'Türkçeye geç');
    }
    document.querySelectorAll('[data-trailer]').forEach(button => button.dataset.language = current);
    try { localStorage.setItem('cosmos-language', current); } catch (_) {}
  };
  setLanguage(saved || browserLanguage);
  languageButton?.addEventListener('click', () => setLanguage(body.classList.contains('lang-en') ? 'tr' : 'en'));
  navButton?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    navButton.setAttribute('aria-expanded', String(open));
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open'); navButton?.setAttribute('aria-expanded', 'false');
  }));
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), {threshold: .12}) : null;
  document.querySelectorAll('.reveal').forEach(el => observer ? observer.observe(el) : el.classList.add('visible'));
  const dialog = document.querySelector('[data-gallery-dialog]');
  const dialogImage = dialog?.querySelector('img');
  document.querySelectorAll('[data-gallery-image]').forEach(button => button.addEventListener('click', () => {
    const image = button.querySelector('img'); if (!dialog || !image) return;
    dialogImage.src = image.src; dialogImage.alt = image.alt; dialog.showModal();
  }));
  dialog?.querySelector('[data-dialog-close]')?.addEventListener('click', () => dialog.close());
  dialog?.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  document.querySelectorAll('[data-trailer]').forEach(button => button.addEventListener('click', () => {
    const wrap = button.closest('.trailer'); const video = wrap?.querySelector('video'); if (!video) return;
    const lang = body.classList.contains('lang-en') ? 'en' : 'tr';
    const source = `assets/video/trailer-${lang}.mp4`;
    if (video.dataset.loaded !== source) { video.src = source; video.dataset.loaded = source; }
    video.querySelectorAll('track').forEach(track => track.remove());
    const captions = document.createElement('track');
    captions.kind = 'captions'; captions.srclang = lang; captions.label = lang === 'tr' ? 'Türkçe' : 'English'; captions.src = 'assets/video/trailer-' + lang + '.vtt'; captions.default = true;
    video.append(captions);
    video.classList.add('active'); video.setAttribute('aria-label', lang === 'tr' ? 'STACK COSMOS arşiv fragmanı Türkçe' : 'STACK COSMOS archive trailer English');
    video.play().catch(() => {});
  }));
})();