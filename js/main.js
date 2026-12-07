'use strict';
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const cfg = window.AYA || {};
  const digits = (cfg.whatsapp || '').replace(/\D/g, '');
  const web = (u) => (/^https?:\/\//i.test(u || '') ? u : '');

  /* ---------- Platzhalter füllen ---------- */
  const fill = (el, value, ltr) => {
    el.textContent = value;
    el.classList.remove('ph');
    if (ltr) el.dir = 'ltr';
  };
  const direct = {
    '[رقم الواتساب]': cfg.whatsappDisplay || (digits && '+' + digits),
    '[رقم الهاتف]': cfg.phone,
    '[البريد الإلكتروني]': cfg.email,
    '[حساب الإنستغرام]': cfg.instagramHandle
  };
  $$('.dur .ph').forEach((el, i) => { if (cfg.durations && cfg.durations[i]) fill(el, cfg.durations[i]); });
  $$('.ph').forEach((el) => {
    const key = el.textContent;
    if (direct[key]) fill(el, direct[key], true);
    else if (cfg.text && cfg.text[key]) fill(el, cfg.text[key]);
  });
  if (cfg.text && cfg.text['[العنوان الكامل]']) $$('[data-no-address]').forEach((el) => el.remove());

  /* ---------- Links ---------- */
  const external = (a, url) => { a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; };
  const waUrl = digits && `https://wa.me/${digits}?text=${encodeURIComponent(cfg.waText || '')}`;
  $$('[data-wa]').forEach((a) => { if (waUrl) external(a, waUrl); else a.classList.add('is-pending'); });
  const note = $('[data-wa-note]');
  if (note && waUrl) note.remove();

  const links = {
    whatsapp: waUrl,
    instagram: web(cfg.instagramUrl),
    map: web(cfg.mapUrl),
    phone: cfg.phone && 'tel:' + cfg.phone.replace(/[^\d+]/g, ''),
    email: cfg.email && 'mailto:' + cfg.email
  };
  $$('[data-link]').forEach((a) => {
    const url = links[a.dataset.link];
    if (!url) return;
    if (url.startsWith('http')) external(a, url); else a.href = url;
    a.hidden = false;
  });
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ---------- Mobiles Menü ---------- */
  const menu = $('#menu');
  const burger = $('.burger');
  if (menu && burger) {
    const shade = $('.menu-shade');
    const behind = $$('.header, main, .footer');
    let timer;
    const open = () => {
      clearTimeout(timer);
      menu.hidden = shade.hidden = false;
      void menu.offsetWidth;
      document.documentElement.classList.add('menu-open');
      behind.forEach((el) => { el.inert = true; });
      burger.setAttribute('aria-expanded', 'true');
      $('.menu-close').focus();
    };
    const close = (refocus = true) => {
      if (burger.getAttribute('aria-expanded') !== 'true') return;
      document.documentElement.classList.remove('menu-open');
      behind.forEach((el) => { el.inert = false; });
      burger.setAttribute('aria-expanded', 'false');
      timer = setTimeout(() => { menu.hidden = shade.hidden = true; }, 340);
      if (refocus) burger.focus({ preventScroll: true });
    };
    burger.addEventListener('click', open);
    $('.menu-close').addEventListener('click', () => close());
    shade.addEventListener('click', () => close());
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) close(false); });
    menu.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { close(); return; }
      if (e.key !== 'Tab') return;
      const f = $$('a[href], button', menu);
      const edge = e.shiftKey ? f[0] : f[f.length - 1];
      if (document.activeElement === edge) { e.preventDefault(); (e.shiftKey ? f[f.length - 1] : f[0]).focus(); }
    });
    window.matchMedia('(min-width: 1080px)').addEventListener('change', (e) => { if (e.matches) close(false); });
  }

  /* ---------- Noch fehlende WhatsApp-Nummer ---------- */
  if (note && !waUrl) {
    $$('[data-wa]').forEach((a) => a.addEventListener('click', () => {
      note.classList.remove('flash');
      void note.offsetWidth;
      note.classList.add('flash');
      note.focus({ preventScroll: true });
    }));
  }

  /* ---------- Dichte-Regler ---------- */
  const range = $('#density');
  if (range) {
    const lashes = $$('.art-density [data-r]');
    const draw = () => {
      const v = +range.value;
      const n = 12 + (lashes.length - 12) * v / 100;
      lashes.forEach((p) => p.classList.toggle('off', +p.dataset.r >= n));
      range.style.setProperty('--v', v + '%');
      range.setAttribute('aria-valuetext', v < 34 ? 'كثافة خفيفة' : v < 67 ? 'كثافة متوسطة' : 'كثافة عالية');
    };
    range.addEventListener('input', draw);
    draw();
  }

  /* ---------- Akkordeon ---------- */
  $$('.qa button').forEach((btn) => btn.addEventListener('click', () => {
    const on = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', on);
    btn.closest('.qa').classList.toggle('open', on);
  }));

  /* ---------- Lightbox ---------- */
  const box = $('.lightbox');
  const items = $$('[data-lightbox]');
  if (box && box.showModal && items.length) {
    const img = $('.lb-stage img');
    const count = $('.lb-count');
    let at = 0;
    const show = (i) => {
      at = (i + items.length) % items.length;
      const src = $('img', items[at]);
      img.src = items[at].href;
      img.alt = src.alt;
      img.width = src.getAttribute('width');
      img.height = src.getAttribute('height');
      // arbeit-03 hat schwarze Balken in der Datei: auch groß nur den Bildbereich zeigen
      img.classList.toggle('trim', items[at].href.includes('arbeit-03'));
      count.textContent = `${at + 1} من ${items.length}`;
    };
    items.forEach((a, i) => a.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      show(i);
      box.showModal();
      document.documentElement.classList.add('lb-open');
      $('.lb-close').focus();
    }));
    $('.lb-close').addEventListener('click', () => box.close());
    $('.lb-next').addEventListener('click', () => show(at + 1));
    $('.lb-prev').addEventListener('click', () => show(at - 1));
    box.addEventListener('click', (e) => { if (e.target === box || e.target.classList.contains('lb-stage')) box.close(); });
    // RTL: nach links geht es weiter
    box.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') show(at + 1);
      if (e.key === 'ArrowRight') show(at - 1);
    });
    let x0 = null;
    box.addEventListener('touchstart', (e) => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
    box.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const d = e.changedTouches[0].clientX - x0;
      if (Math.abs(d) > 50) show(at + (d > 0 ? 1 : -1));
      x0 = null;
    });
    box.addEventListener('close', () => {
      document.documentElement.classList.remove('lb-open');
      items[at].focus();
    });
  }

  /* ---------- Formular: prüft nur im Browser, Versand über das eigene E-Mail-Programm ---------- */
  const form = $('.form');
  if (form) {
    const msg = { name: 'يرجى كتابة اسمكِ.', contact: 'يرجى كتابة رقم هاتف أو بريد إلكتروني صحيح.', service: 'يرجى اختيار الخدمة.', message: 'يرجى كتابة رسالة قصيرة.' };
    const ok = (f) => {
      const v = f.value.trim();
      if (f.name === 'contact') return /^\S+@\S+\.\S+$/.test(v) || v.replace(/[^\d٠-٩]/g, '').length >= 6;
      return v.length > 0;
    };
    const status = $('.form-status');
    const fields = Object.keys(msg).map((n) => form.elements.namedItem(n));
    const check = (f) => {
      const good = ok(f);
      f.setAttribute('aria-invalid', String(!good));
      document.getElementById(f.getAttribute('aria-describedby')).textContent = good ? '' : msg[f.name];
      return good;
    };
    fields.forEach((f) => f.addEventListener('input', () => { if (f.getAttribute('aria-invalid') === 'true') check(f); }));
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      status.textContent = '';
      const bad = fields.filter((f) => !check(f));
      if (bad.length) { bad[0].focus(); return; }
      if (!cfg.email) {
        status.textContent = 'لم تُرسَل الرسالة بعد: [نقطة إرسال النموذج]';
        return;
      }
      const v = (n) => form.elements.namedItem(n).value.trim();
      const body = `الاسم: ${v('name')}\nوسيلة التواصل: ${v('contact')}\nالخدمة المطلوبة: ${v('service')}\n\n${v('message')}`;
      window.location.href = `mailto:${cfg.email}?subject=${encodeURIComponent('طلب موعد — Aya lashes')}&body=${encodeURIComponent(body)}`;
      status.textContent = 'رسالتكِ جاهزة في برنامج البريد. اضغطي هناك على إرسال.';
    });
  }
})();
