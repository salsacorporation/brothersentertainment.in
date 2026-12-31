/* Brothers Entertainment — site interactions (vanilla JS, no dependencies) */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------- toast ---------------- */
let toastTimer;
function showToast(message) {
  const toast = $('#toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-on'), 2600);
}

/* ---------------- header scroll state + back to top ---------------- */
function initScrollUi() {
  const header = $('#site-header');
  const toTop = $('#to-top');
  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 8);
    if (toTop) toTop.classList.toggle('is-on', y > 520);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (toTop) {
    toTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      const brand = $('.site-header .brand');
      if (brand) brand.focus({ preventScroll: true });
    });
  }
}

/* ---------------- desktop dropdowns ---------------- */
function initDropdowns() {
  const drops = $$('.has-drop[data-drop]');
  if (!drops.length) return;
  const backdrop = $('#nav-backdrop');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  let closeTimer;

  const setOpen = (drop, open) => {
    const btn = $('.nav-toggle', drop);
    drop.dataset.open = open ? 'true' : 'false';
    if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    const anyOpen = drops.some((d) => d.dataset.open === 'true');
    if (backdrop) backdrop.classList.toggle('is-on', anyOpen);
  };
  const closeAll = (except) => drops.forEach((d) => d !== except && setOpen(d, false));

  drops.forEach((drop) => {
    const btn = $('.nav-toggle', drop);
    if (!btn) return;
    drop.dataset.open = 'false';

    btn.addEventListener('click', (e) => {
      e.preventDefault();
      // If hover just opened the menu, a click on the toggle should keep it open
      if (drop.dataset.open === 'true' && finePointer && Date.now() - (drop._hoverAt || 0) < 700) {
        setOpen(drop, true);
        return;
      }
      const open = drop.dataset.open !== 'true';
      closeAll(drop);
      setOpen(drop, open);
    });

    if (finePointer) {
      drop.addEventListener('mouseenter', () => {
        clearTimeout(closeTimer);
        closeAll(drop);
        drop._hoverAt = Date.now();
        setOpen(drop, true);
      });
      drop.addEventListener('mouseleave', () => {
        clearTimeout(closeTimer);
        closeTimer = setTimeout(() => setOpen(drop, false), 160);
      });
    }

    drop.addEventListener('focusout', (e) => {
      if (!drop.contains(e.relatedTarget)) {
        clearTimeout(closeTimer);
        closeTimer = setTimeout(() => {
          if (!drop.contains(document.activeElement)) setOpen(drop, false);
        }, 0);
      }
    });

    drop.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        setOpen(drop, false);
        btn.focus();
      }
    });

    // Close after choosing a link
    $$('a', drop).forEach((a) =>
      a.addEventListener('click', () => {
        setOpen(drop, false);
      })
    );
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.has-drop')) closeAll();
  });
  if (backdrop) backdrop.addEventListener('click', () => closeAll());
}

/* ---------------- mobile navigation ---------------- */
function initMobileNav() {
  const openBtn = $('#menu-open');
  const nav = $('#mobile-nav');
  if (!openBtn || !nav) return;
  const closeBtn = $('#menu-close');
  let lastFocus = null;

  const open = () => {
    lastFocus = document.activeElement;
    nav.hidden = false;
    requestAnimationFrame(() => nav.classList.add('is-open'));
    document.body.classList.add('menu-open');
    openBtn.setAttribute('aria-expanded', 'true');
    if (closeBtn) closeBtn.focus();
    document.addEventListener('keydown', onKey);
  };
  const close = (restoreFocus = true) => {
    nav.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    openBtn.setAttribute('aria-expanded', 'false');
    document.removeEventListener('keydown', onKey);
    const finish = () => {
      nav.hidden = true;
    };
    setTimeout(finish, prefersReducedMotion ? 0 : 260);
    if (restoreFocus) (lastFocus && lastFocus.focus ? lastFocus : openBtn).focus();
  };
  const focusables = () =>
    $$('a[href], button:not([disabled]), summary, input, [tabindex]:not([tabindex="-1"])', nav).filter(
      (el) => el.offsetParent !== null
    );
  const onKey = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
      return;
    }
    if (e.key === 'Tab') {
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  openBtn.addEventListener('click', open);
  if (closeBtn) closeBtn.addEventListener('click', () => close());
  nav.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (link) close(false);
  });
  // close if the viewport grows to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1080 && nav.classList.contains('is-open')) close(false);
  });
}

/* ---------------- scroll reveal ---------------- */
function initReveal() {
  const items = $$('[data-reveal]');
  if (!items.length) return;
  if (!('IntersectionObserver' in window) || prefersReducedMotion) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
  );
  items.forEach((el) => io.observe(el));
  // stagger children inside groups
  $$('[data-reveal-group]').forEach((group) => {
    $$('[data-reveal]', group).forEach((el, i) => el.style.setProperty('--reveal-delay', `${Math.min(i * 70, 420)}ms`));
  });
}

/* ---------------- copy to clipboard ---------------- */
async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (_) {
    /* fall through to fallback */
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch (_) {
    return false;
  }
}

function initCopyButtons() {
  $$('[data-copy]').forEach((btn) => {
    // Copy buttons are shipped hidden and are shown only once the handler is ready,
    // so they never appear as dead controls when JavaScript is unavailable.
    btn.hidden = false;
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy') || '';
      const ok = await copyText(value);
      const label = btn.getAttribute('data-copy-label') || 'Copied';
      showToast(ok ? `${label}: ${value}` : `Could not copy. Please copy manually: ${value}`);
    });
  });
}

/* ---------------- FAQ accordion (single open per group, optional) ---------------- */
function initFaq() {
  $$('[data-faq-single]').forEach((group) => {
    const items = $$('details', group);
    items.forEach((d) =>
      d.addEventListener('toggle', () => {
        if (d.open) items.forEach((o) => o !== d && (o.open = false));
      })
    );
  });
}

/* ---------------- portfolio filter + search ---------------- */
function initPortfolioFilter() {
  const root = $('[data-portfolio]');
  if (!root) return;
  const buttons = $$('[data-filter]', root);
  const cards = $$('[data-categories]', root);
  const status = $('[data-filter-status]', root);
  const search = $('[data-portfolio-search]', root);
  let activeFilter = 'all';

  const apply = () => {
    const query = (search?.value || '').trim().toLowerCase();
    let shown = 0;
    cards.forEach((card) => {
      const cats = (card.getAttribute('data-categories') || '').split(' ');
      const text = (card.getAttribute('data-search') || card.textContent || '').toLowerCase();
      const matchCat = activeFilter === 'all' || cats.includes(activeFilter);
      const matchQuery = !query || text.includes(query);
      const show = matchCat && matchQuery;
      card.classList.toggle('is-hidden', !show);
      if (show) shown += 1;
    });
    if (status) {
      const activeBtn = buttons.find((b) => b.getAttribute('data-filter') === activeFilter);
      const label = activeFilter === 'all' ? 'all work' : activeBtn?.getAttribute('data-filter-label') || activeBtn?.textContent || '';
      status.textContent = `Showing ${shown} ${shown === 1 ? 'project' : 'projects'}${activeFilter === 'all' ? '' : ` in ${label}`}${query ? ` for “${search.value.trim()}”` : ''}.`;
    }
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.getAttribute('data-filter') || 'all';
      buttons.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
      apply();
    });
  });
  if (search) search.addEventListener('input', apply);
  apply();
}

/* ---------------- lightbox ---------------- */
function initLightbox() {
  const triggers = $$('[data-lightbox]');
  if (!triggers.length) return;
  const existing = $('#lightbox');
  if (existing) return; // page provides its own markup

  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.id = 'lightbox';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', 'Project image viewer');
  lb.hidden = true;
  lb.innerHTML = `
    <div class="lightbox-inner">
      <button class="lb-btn lb-close" type="button" data-lb-close aria-label="Close image viewer">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </button>
      <button class="lb-btn lb-prev" type="button" data-lb-prev aria-label="Previous image">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4.5L7 10l5.5 5.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
      <button class="lb-btn lb-next" type="button" data-lb-next aria-label="Next image">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4.5L13 10l-5.5 5.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
      <figure>
        <img src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" alt="" width="1" height="1" />
        <figcaption>
          <strong data-lb-title></strong>
          <span data-lb-caption></span>
          <div class="lightbox-count" data-lb-count></div>
        </figcaption>
      </figure>
    </div>`;
  document.body.appendChild(lb);

  const img = $('img', lb);
  const titleEl = $('[data-lb-title]', lb);
  const captionEl = $('[data-lb-caption]', lb);
  const countEl = $('[data-lb-count]', lb);
  let index = 0;
  let lastFocus = null;

  const render = () => {
    const t = triggers[index];
    img.src = t.getAttribute('data-src') || '';
    img.alt = t.getAttribute('data-alt') || t.getAttribute('data-title') || '';
    titleEl.textContent = t.getAttribute('data-title') || '';
    captionEl.textContent = t.getAttribute('data-caption') || '';
    countEl.textContent = `${index + 1} of ${triggers.length}`;
    const prev = $('[data-lb-prev]', lb);
    const next = $('[data-lb-next]', lb);
    const multi = triggers.length > 1;
    prev.style.display = multi ? '' : 'none';
    next.style.display = multi ? '' : 'none';
  };
  const open = (i) => {
    index = i;
    lastFocus = document.activeElement;
    lb.hidden = false;
    render();
    requestAnimationFrame(() => lb.classList.add('is-open'));
    document.documentElement.style.overflow = 'hidden';
    $('[data-lb-close]', lb).focus();
  };
  const close = () => {
    lb.classList.remove('is-open');
    document.documentElement.style.overflow = '';
    setTimeout(() => (lb.hidden = true), prefersReducedMotion ? 0 : 220);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  };
  const step = (dir) => {
    index = (index + dir + triggers.length) % triggers.length;
    render();
  };

  triggers.forEach((t, i) =>
    t.addEventListener('click', (e) => {
      e.preventDefault();
      open(i);
    })
  );
  $('[data-lb-close]', lb).addEventListener('click', close);
  $('[data-lb-prev]', lb).addEventListener('click', () => step(-1));
  $('[data-lb-next]', lb).addEventListener('click', () => step(1));
  lb.addEventListener('click', (e) => {
    if (e.target === lb) close();
  });
  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'Tab') {
      const f = $$('button', lb);
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

/* ---------------- process tabs ---------------- */
function initProcessTabs() {
  const roots = $$('[data-process]');
  roots.forEach((root) => {
    const tabs = $$('[data-process-tab]', root);
    const panels = $$('[data-process-panel]', root);
    if (!tabs.length) return;
    const select = (tab) => {
      const target = tab.getAttribute('data-process-tab');
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.setAttribute('tabindex', on ? '0' : '-1');
      });
      panels.forEach((p) => {
        p.hidden = p.getAttribute('data-process-panel') !== target;
      });
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', (e) => {
        let next = null;
        if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === 'Home') next = tabs[0];
        if (e.key === 'End') next = tabs[tabs.length - 1];
        if (next) {
          e.preventDefault();
          select(next);
          next.focus();
        }
      });
    });
    select(tabs[0]);
  });
}

/* ---------------- contact: project brief composer ---------------- */
function initBriefComposer() {
  const form = $('#brief-form');
  const composer = $('#brief-composer');
  const fallback = $('#composer-fallback');
  if (!form || !composer) return;
  const status = $('#form-status');
  const openMail = $('#open-email-app');
  const copyBtn = $('#copy-brief');
  const fields = {
    name: $('#bf-name'),
    org: $('#bf-org'),
    email: $('#bf-email'),
    phone: $('#bf-phone'),
    service: $('#bf-service'),
    location: $('#bf-location'),
    date: $('#bf-date'),
    description: $('#bf-description'),
  };
  const mailtoBase = form.getAttribute('data-mailto') || 'info@brothersentertainment.in';
  // Many desktop mail clients cap mailto links at about 2000 characters. Longer briefs
  // are handled through the copy-to-clipboard route instead.
  const MAILTO_LIMIT = 1800;

  const setStatus = (kind, message) => {
    if (!status) return;
    status.className = 'form-status' + (kind ? ` ${kind}` : '');
    status.textContent = message || '';
  };

  // Any change to any field invalidates the prepared draft and its link, so an old
  // version of the brief can never be opened by mistake.
  const invalidate = () => {
    if (openMail) {
      openMail.removeAttribute('href');
      openMail.classList.add('is-disabled');
    }
    if (status && status.classList.contains('ok')) setStatus('', '');
  };

  const setError = (el, message) => {
    const err = $(`#${el.id}-error`);
    if (message) {
      el.setAttribute('aria-invalid', 'true');
      if (err) err.textContent = message;
    } else {
      el.removeAttribute('aria-invalid');
      if (err) err.textContent = '';
    }
  };

  const validate = () => {
    const errors = [];
    const val = (k) => (fields[k]?.value || '').trim();
    if (val('name').length < 2) {
      setError(fields.name, 'Please enter your full name.');
      errors.push(fields.name);
    } else setError(fields.name, '');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val('email'))) {
      setError(fields.email, 'Please enter a valid email address.');
      errors.push(fields.email);
    } else setError(fields.email, '');
    if (val('phone') && !/^[+]?[\d\s()-]{7,18}$/.test(val('phone'))) {
      setError(fields.phone, 'Please enter a valid phone number, or leave it blank.');
      errors.push(fields.phone);
    } else setError(fields.phone, '');
    if (!val('service')) {
      setError(fields.service, 'Please select the service you need.');
      errors.push(fields.service);
    } else setError(fields.service, '');
    if (val('description').length < 10) {
      setError(fields.description, 'Please describe your project in a few words.');
      errors.push(fields.description);
    } else setError(fields.description, '');
    return errors;
  };

  const buildText = () => {
    const v = (k) => (fields[k]?.value || '').trim();
    const L = [];
    L.push('Project enquiry — Brothers Entertainment');
    L.push('');
    L.push(`Name: ${v('name')}`);
    if (v('org')) L.push(`Organisation: ${v('org')}`);
    L.push(`Email: ${v('email')}`);
    if (v('phone')) L.push(`Phone: ${v('phone')}`);
    L.push(`Service required: ${v('service')}`);
    if (v('location')) L.push(`Project location: ${v('location')}`);
    if (v('date')) L.push(`Expected project date: ${v('date')}`);
    L.push('');
    L.push('Project description:');
    L.push(v('description'));
    return L.join('\n');
  };

  const buildMailto = () => {
    const v = (k) => (fields[k]?.value || '').trim();
    const subject = `Project enquiry: ${v('service')} — ${v('name')}${v('org') ? ` (${v('org')})` : ''}`;
    return `mailto:${mailtoBase}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildText())}`;
  };

  // Build and validate the draft from the current field values.
  const prepare = () => {
    const errors = validate();
    if (errors.length) {
      setStatus('warn', `Please complete ${errors.length} field${errors.length > 1 ? 's' : ''} marked below before preparing your email.`);
      errors[0].focus();
      return false;
    }
    const mailto = buildMailto();
    if (mailto.length > MAILTO_LIMIT) {
      if (openMail) {
        openMail.removeAttribute('href');
        openMail.classList.add('is-disabled');
      }
      setStatus(
        'warn',
        'Your project brief is ready, but it is too long for some email applications to open from a link. Use “Copy Project Brief” and paste it into a new email to ' + mailtoBase + '.'
      );
      return true;
    }
    if (openMail) {
      openMail.setAttribute('href', mailto);
      openMail.classList.remove('is-disabled');
    }
    setStatus(
      'ok',
      'Your project brief is ready. Nothing has been sent yet. Select “Open Email App” to send it from your own email application, or copy the brief and email it to ' + mailtoBase + '.'
    );
    return true;
  };

  // The form is never submitted to the website server. This handler only prepares an email.
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (prepare() && openMail) openMail.focus();
  });

  // Enter inside a single-line field must not trigger a submission or navigation.
  form.addEventListener('keydown', (e) => {
    const t = e.target;
    if (e.key === 'Enter' && t instanceof HTMLElement && t.tagName !== 'TEXTAREA' && t.tagName !== 'BUTTON' && t.tagName !== 'A') {
      e.preventDefault();
    }
  });

  if (openMail) {
    openMail.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openMail.click();
      }
    });
    openMail.addEventListener('click', (e) => {
      e.preventDefault();
      // Always rebuild from the current field values, then validate the current data.
      const errors = validate();
      if (errors.length) {
        setStatus('warn', 'Please complete the marked fields first. Then you can open your email app with the brief filled in.');
        errors[0].focus();
        return;
      }
      const mailto = buildMailto();
      if (mailto.length > MAILTO_LIMIT) {
        setStatus(
          'warn',
          'Your brief is too long for a mailto link in some email applications. Use “Copy Project Brief” and paste it into a new email to ' + mailtoBase + '.'
        );
        return;
      }
      openMail.setAttribute('href', mailto);
      setStatus(
        '',
        'Your email application should now open with the brief filled in. Press Send there to deliver it. If nothing opened, copy the brief and email it to ' + mailtoBase + '.'
      );
      window.location.href = mailto;
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const errors = validate();
      const text = buildText();
      const ok = await copyText(text);
      if (ok) {
        setStatus(
          errors.length ? 'warn' : 'ok',
          (errors.length ? 'Some required fields are still empty. ' : '') +
            'Project brief copied. Paste it into an email to ' + mailtoBase + ' to send it. Nothing has been sent yet.'
        );
      } else {
        setStatus('warn', 'Could not copy automatically. Please select the text in the fields and copy it manually.');
      }
      showToast(ok ? 'Project brief copied' : 'Copy failed — please copy manually');
    });
  }

  // Any edit clears the field error and invalidates the prepared draft.
  Object.values(fields).forEach((el) => {
    if (!el) return;
    const onEdit = () => {
      if (el.getAttribute('aria-invalid') === 'true') setError(el, '');
      invalidate();
    };
    el.addEventListener('input', onEdit);
    el.addEventListener('change', onEdit);
  });

  // Prefill the service dropdown from ?service= links
  const params = new URLSearchParams(window.location.search);
  const svc = params.get('service');
  if (svc && fields.service) {
    const match = Array.from(fields.service.options).find((o) => o.value === svc);
    if (match) fields.service.value = svc;
  }

  // All handlers are registered. Only now show the composer and hide the static fallback.
  if (fallback) fallback.hidden = true;
  composer.hidden = false;
}

/* ---------------- project gallery (detail pages: prev/next anchors) ---------------- */
function init() {
  initScrollUi();
  initDropdowns();
  initMobileNav();
  initReveal();
  initCopyButtons();
  initFaq();
  initPortfolioFilter();
  initLightbox();
  initProcessTabs();
  initBriefComposer();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
