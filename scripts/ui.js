/* ==========================================================================
   Reusable UI Components & Interactive Shell v2 — Kost Griya Bagoes
   - Pure relative links (./...) for Netlify Drop, GitHub Pages, & local file://
   - Public Header/Footer, Admin Shell, Room Cards (with honest placeholder),
     Shared Facility Cards, 2-Click Status Modal, Delete Modal, Toast, & Quick Nav
   ========================================================================== */
(function (window) {
  'use strict';

  const ICONS = {
    'menu': '<path d="M4 6h16M4 12h16M4 18h16"/>',
    'close': '<path d="M18 6 6 18M6 6l12 12"/>',
    'check': '<path d="M20 6 9 17l-5-5"/>',
    'search': '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    'arrow-left': '<path d="m15 18-6-6 6-6"/>',
    'arrow-right': '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    'external': '<path d="M14 4h6v6M10 14 20 4M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"/>',
    'swap': '<path d="M4 8h16l-4-4M20 16H4l4 4"/>',
    'lock': '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    'info': '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    'alert': '<path d="m10.29 3.86-7.5 13A2 2 0 0 0 4.52 20h15a2 2 0 0 0 1.73-3.14l-7.5-13a2 2 0 0 0-3.46 0Z"/><path d="M12 9v4M12 17h.01"/>',
    'trash': '<path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m2 0v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6h12Z"/>',
    'edit': '<path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    'plus': '<path d="M12 5v14M5 12h14"/>',
    'dashboard': '<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="5" rx="1.5"/><rect x="13" y="10" width="8" height="11" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/>',
    'rooms': '<path d="M4 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16M2 21h20M14 12h.01"/>',
    'logout': '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4m7 14 5-5-5-5m5 5H9"/>',
    'phone': '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"/>',
    'whatsapp': '<path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.7-5.2A8.5 8.5 0 1 1 21 11.5Z"/><path d="M9.5 9.5c.3 1.8 2.2 3.7 4 4l1.3-.9c.3-.2.7-.2 1 0l1.2.8"/>',
    'map-pin': '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    'layers': '<path d="m12 2 10 5-10 5L2 7l10-5Zm10 10-10 5-10-5m20 5-10 5-10-5"/>',
    'balcony': '<path d="M3 13h18M3 20h18M6 13v7m4-7v7m4-7v7m4-7v7M7 13V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v8"/>',
    'upload': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4m14-7-5-5-5 5m5-5v12"/>'
  };

  function esc(str) {
    return String(str === undefined || str === null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function icon(name, cls) {
    const body = ICONS[name] || ICONS['rooms'];
    return `<svg class="icon ${cls || ''}" viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;
  }

  function logoMark() {
    return `<svg class="logo__mark" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <rect width="36" height="36" rx="8" fill="#345B50"/>
      <path d="M9 26V15.5L18 9L27 15.5V26H21.5V19.5H14.5V26H9Z" fill="#F6F7F4"/>
      <rect x="15.5" y="13.5" width="5" height="3" rx="1" fill="#A7B7A3"/>
    </svg>`;
  }

  function facilitySvg(slug) {
    switch (slug) {
      case 'ruang-tamu':
        return '<svg viewBox="0 0 24 24" class="facility-placeholder__svg" aria-hidden="true"><path d="M4 11V8a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v3"/><path d="M2 12a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4Z"/><path d="M5 18v2M19 18v2"/></svg>';
      case 'rooftop':
        return '<svg viewBox="0 0 24 24" class="facility-placeholder__svg" aria-hidden="true"><circle cx="12" cy="7" r="3"/><path d="M12 2v1M12 11v1M4.93 4.93l.7.7M18.36 4.93l-.7.7M3 16h18"/><path d="M5 16v4M19 16v4M9 16v4M15 16v4M3 20h18"/></svg>';
      case 'dapur-bersama':
        return '<svg viewBox="0 0 24 24" class="facility-placeholder__svg" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M8 7h.01M12 7h.01M16 7h.01"/><rect x="7" y="13" width="10" height="4" rx="1"/></svg>';
      default:
        return '<svg viewBox="0 0 24 24" class="facility-placeholder__svg" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/></svg>';
    }
  }

  function statusBadge(status, size, operationalLabel) {
    const sClass = size ? `badge--${size}` : '';
    if (operationalLabel) {
      return `<span class="badge badge--operational ${sClass}">${esc(operationalLabel)}</span>`;
    }
    const isAvail = status === 'Tersedia';
    const vClass = isAvail ? 'badge--available' : 'badge--occupied';
    return `<span class="badge ${vClass} ${sClass}">${esc(isAvail ? 'Tersedia' : 'Terisi')}</span>`;
  }

  function roomCard(room, opts) {
    const o = opts || {};
    const isAvail = room.status === 'Tersedia';
    const balkonText = window.KostStore.formatBalconyShort(room.hasBalcony);
    const firstPhoto = Array.isArray(room.foto) && room.foto.length > 0 ? room.foto[0] : '';
    const priceFormatted = window.KostStore.formatRupiah(room.harga);
    const detailHref = `./detail.html?no=${encodeURIComponent(room.no)}`;
    const tag = o.static ? 'div' : 'a';
    const hrefAttr = o.static ? '' : `href="${detailHref}"`;

    const mediaHtml = firstPhoto
      ? `<img src="${esc(firstPhoto)}" alt="Foto Kamar ${esc(room.no)}" loading="lazy" />`
      : `<div class="room-photo-placeholder room-photo-placeholder--card" role="img" aria-label="Foto Kamar ${esc(room.no)} belum tersedia">
           ${icon('rooms', 'icon--sm')}
           <span>Foto kamar belum tersedia</span>
         </div>`;

    return `<${tag} ${hrefAttr} class="room-card ${isAvail ? '' : 'is-occupied'} ${o.static ? 'room-card--static' : ''}" aria-label="Kamar ${esc(room.no)}, Lantai ${esc(room.lantai)}, ${esc(balkonText)}, status ${esc(room.status || 'Tersedia')}">
      <div class="room-card__media">${mediaHtml}</div>
      <div class="room-card__body">
        <div class="room-card__top">
          <h3 class="room-card__title">Kamar ${esc(room.no || '—')}</h3>
          ${statusBadge(room.status, 'sm')}
        </div>
        <div class="room-card__meta">
          <span>Lantai ${esc(room.lantai)}</span>
          <span class="sep" aria-hidden="true"></span>
          <span>${esc(balkonText)}</span>
        </div>
        <div class="room-card__foot">
          ${
            priceFormatted
              ? `<div class="room-card__price tabular">${esc(priceFormatted)} <small>/bulan</small></div>`
              : `<div class="room-card__price--na">Hubungi Pengelola</div>`
          }
          <span class="room-card__chev" aria-hidden="true">${icon('chevron-right', 'icon--sm')}</span>
        </div>
      </div>
    </${tag}>`;
  }

  function renderSharedFacilitiesHtml() {
    return window.KostStore.SHARED_FACILITIES.map((item) => `
      <article class="facility-card" data-facility-card="${esc(item.slug)}">
        <div class="facility-card__media">
          <div class="facility-placeholder" role="img" aria-label="Foto ${esc(item.nama)} belum tersedia">
            <span class="facility-placeholder__icon">${facilitySvg(item.slug)}</span>
            <span class="facility-placeholder__label">Foto fasilitas belum tersedia</span>
          </div>
          ${item.lokasiTag ? `<span class="facility-card__tag">${esc(item.lokasiTag)}</span>` : ''}
        </div>
        <div class="facility-card__body">
          <h3 class="facility-card__title">${esc(item.nama)}</h3>
          <p class="facility-card__desc">${esc(item.deskripsi)}</p>
        </div>
      </article>
    `).join('');
  }

  // ---------- Public User Header & Footer ----------
  function renderUserHeader(activePage) {
    const info = window.KostStore.KOST_INFO;
    const waHref = window.KostStore.buildWhatsAppUrl(
      `Halo Pengelola ${info.nama}, saya ingin menanyakan informasi ketersediaan kamar.`
    );

    const el = document.getElementById('site-header');
    if (!el) return;

    el.innerHTML = `
      <a href="#main-content" class="skip-link">Lewati ke konten utama</a>
      <header class="site-header">
        <div class="container site-header__inner">
          <a href="./index.html" class="logo">
            ${logoMark()}
            <span>
              <span class="logo__name">${esc(info.nama)}</span>
              <span class="logo__sub">Monitoring Ketersediaan Kamar</span>
            </span>
          </a>
          <nav class="site-nav" aria-label="Navigasi Utama">
            <a href="./index.html" class="site-nav__link" ${activePage === 'beranda' ? 'aria-current="page"' : ''}>Beranda</a>
            <a href="./kamar.html" class="site-nav__link" ${activePage === 'kamar' ? 'aria-current="page"' : ''}>Daftar Kamar</a>
          </nav>
          <a href="${esc(waHref)}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm site-header__cta">
            ${icon('whatsapp', 'icon--sm')}
            <span>Hubungi Pengelola</span>
          </a>
          <button type="button" class="btn btn--ghost btn--icon site-header__menu-btn" id="mobile-menu-toggle" aria-expanded="false" aria-controls="mobile-nav" aria-label="Buka menu navigasi">
            ${icon('menu')}
          </button>
        </div>
      </header>
      <div class="mobile-nav" id="mobile-nav" hidden>
        <div class="mobile-nav__scrim" id="mobile-nav-scrim"></div>
        <nav class="mobile-nav__panel" aria-label="Menu Mobile">
          <a href="./index.html" class="mobile-nav__link" ${activePage === 'beranda' ? 'aria-current="page"' : ''}>
            <span>Beranda</span>
            ${icon('chevron-right', 'icon--sm')}
          </a>
          <a href="./kamar.html" class="mobile-nav__link" ${activePage === 'kamar' ? 'aria-current="page"' : ''}>
            <span>Daftar Kamar</span>
            ${icon('chevron-right', 'icon--sm')}
          </a>
          <div class="mobile-nav__cta">
            <a href="${esc(waHref)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--block">
              ${icon('whatsapp')}
              <span>Hubungi Pengelola</span>
            </a>
            <div class="mobile-nav__meta">
              WhatsApp / Telepon <a href="${esc(info.teleponHref)}" class="contact-card__link tabular">${esc(info.telepon)}</a>
            </div>
          </div>
        </nav>
      </div>
    `;

    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const navDrawer = document.getElementById('mobile-nav');
    const scrim = document.getElementById('mobile-nav-scrim');

    function setMenuOpen(open) {
      if (!navDrawer || !toggleBtn) return;
      navDrawer.hidden = !open;
      toggleBtn.setAttribute('aria-expanded', String(open));
      toggleBtn.innerHTML = open ? icon('close') : icon('menu');
      toggleBtn.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
      document.body.classList.toggle('is-locked', open);
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
        setMenuOpen(!isOpen);
      });
    }
    if (scrim) scrim.addEventListener('click', () => setMenuOpen(false));
  }

  function renderUserFooter() {
    const info = window.KostStore.KOST_INFO;
    const waHref = window.KostStore.buildWhatsAppUrl(
      `Halo Pengelola ${info.nama}, saya ingin menanyakan informasi ketersediaan kamar.`
    );
    const el = document.getElementById('site-footer');
    if (!el) return;

    el.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="site-footer__grid">
            <div>
              <div class="logo" style="margin-bottom: 10px;">
                ${logoMark()}
                <span class="logo__name">${esc(info.nama)}</span>
              </div>
              <p style="max-width: 38ch;">Informasi ketersediaan kamar resmi ${esc(info.nama)}. Status kamar diperbarui secara terpusat oleh pengelola kost.</p>
            </div>
            <div>
              <div class="site-footer__heading">Alamat Tempat Kost</div>
              <p>${esc(info.alamat)}</p>
              <p style="margin-top: 10px;">
                <a href="${esc(info.mapsUrl)}" target="_blank" rel="noopener noreferrer" class="link-arrow">
                  ${icon('map-pin', 'icon--sm')}
                  <span>Lihat Lokasi di Google Maps</span>
                  ${icon('external', 'icon--sm')}
                </a>
              </p>
            </div>
            <div>
              <div class="site-footer__heading">Kontak Pengelola</div>
              <p>WhatsApp / Telepon: <a href="${esc(info.teleponHref)}" class="site-footer__contact-link tabular">${esc(info.telepon)}</a></p>
              <p style="margin-top: 8px;">
                <a href="${esc(waHref)}" target="_blank" rel="noopener noreferrer" class="link-arrow">
                  ${icon('whatsapp', 'icon--sm')}
                  <span>Hubungi via WhatsApp</span>
                </a>
              </p>
              <p style="margin-top: 6px; font-size: var(--fs-caption);">Komunikasi survei &amp; penyewaan dilakukan langsung dengan pengelola.</p>
            </div>
          </div>
          <div class="site-footer__bottom">
            <span>&copy; 2026 ${esc(info.nama)}. Seluruh informasi mengacu pada pencatatan terakhir pengelola.</span>
            <a href="./admin-login.html" class="site-footer__admin-link">
              ${icon('lock', 'icon--sm')}
              <span>Masuk Admin</span>
            </a>
          </div>
        </div>
      </footer>
    `;
  }

  // ---------- Admin Shell ----------
  function ensureAdminSessionOrRedirect() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('demo') === '1') {
      window.KostStore.loginDemo();
    }
    const session = window.KostStore.getSession();
    if (!session) {
      window.location.replace('./admin-login.html');
      return null;
    }
    return session;
  }

  function renderAdminShell(activeNav, breadcrumbHtml) {
    const session = ensureAdminSessionOrRedirect();
    if (!session) return false;

    const info = window.KostStore.KOST_INFO;
    const sidebarEl = document.getElementById('admin-sidebar-mount');
    const topbarEl = document.getElementById('admin-topbar-mount');

    if (sidebarEl) {
      sidebarEl.innerHTML = `
        <div class="admin-sidebar-scrim" id="admin-sidebar-scrim"></div>
        <aside class="admin-sidebar" aria-label="Menu Pengelolaan Admin">
          <div class="admin-sidebar__brand">
            ${logoMark()}
            <div class="admin-sidebar__brand-text">
              <div class="admin-sidebar__brand-name">${esc(info.nama)}</div>
              <span class="admin-sidebar__brand-sub">Panel Admin</span>
            </div>
            <button type="button" class="admin-sidebar__close" id="admin-drawer-close" aria-label="Tutup menu">
              ${icon('close')}
            </button>
          </div>
          <div class="admin-sidebar__section">
            <div class="admin-sidebar__heading">Menu Pengelolaan</div>
            <nav class="admin-nav">
              <a href="./admin-dashboard.html" class="admin-nav__link" ${activeNav === 'dashboard' ? 'aria-current="page"' : ''}>
                ${icon('dashboard')}
                <span class="admin-nav__label">Dashboard</span>
              </a>
              <a href="./admin-kamar.html" class="admin-nav__link" ${activeNav === 'kamar' ? 'aria-current="page"' : ''}>
                ${icon('rooms')}
                <span class="admin-nav__label">Kelola Kamar</span>
              </a>
            </nav>
          </div>
          <div class="admin-sidebar__foot">
            <div class="admin-user">
              <div class="admin-user__avatar" aria-hidden="true">GB</div>
              <div class="admin-user__info">
                <div class="admin-user__name">${esc(session.name)}</div>
                <div class="admin-user__role">${esc(session.username)}</div>
              </div>
            </div>
            <button type="button" class="admin-logout" id="admin-logout-btn">
              ${icon('logout', 'icon--sm')}
              <span class="admin-logout__label">Keluar</span>
            </button>
          </div>
        </aside>
      `;
    }

    if (topbarEl) {
      topbarEl.innerHTML = `
        <header class="admin-topbar">
          <div class="admin-topbar__left">
            <button type="button" class="btn btn--ghost btn--icon admin-topbar__menu-btn" id="admin-drawer-open" aria-label="Buka menu navigasi">
              ${icon('menu')}
            </button>
            <nav class="breadcrumb" aria-label="Breadcrumb">
              ${breadcrumbHtml || '<span>Admin</span>'}
            </nav>
          </div>
          <div class="admin-topbar__right">
            <button type="button" class="btn btn--ghost btn--sm" id="admin-reset-demo" title="Kembalikan 72 ruang ke data simulasi awal">
              <span class="admin-topbar__reset-label">Reset Data Awal</span>
              <span class="sr-only">Reset Data Awal</span>
              ${icon('swap', 'icon--sm')}
            </button>
            <a href="./index.html" class="btn btn--secondary btn--sm">
              <span>Situs Publik</span>
              ${icon('external', 'icon--sm')}
            </a>
          </div>
        </header>
      `;
    }

    const openBtn = document.getElementById('admin-drawer-open');
    const closeBtn = document.getElementById('admin-drawer-close');
    const scrim = document.getElementById('admin-sidebar-scrim');
    const logoutBtn = document.getElementById('admin-logout-btn');
    const resetBtn = document.getElementById('admin-reset-demo');

    function setDrawer(open) {
      document.body.classList.toggle('is-drawer-open', open);
    }
    if (openBtn) openBtn.addEventListener('click', () => setDrawer(true));
    if (closeBtn) closeBtn.addEventListener('click', () => setDrawer(false));
    if (scrim) scrim.addEventListener('click', () => setDrawer(false));

    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        window.KostStore.logout();
        window.KostStore.setFlash('Sesi admin telah diakhiri.', 'info');
        window.location.href = './admin-login.html';
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        window.KostStore.resetData();
        showToast('Data simulasi dikembalikan ke kondisi awal (71 kamar sewa + Ruang Server No. 21).', 'info');
      });
    }

    const flash = window.KostStore.popFlash();
    if (flash) {
      setTimeout(() => showToast(flash.message, flash.type), 80);
    }
    return true;
  }

  // ---------- Toast Notification ----------
  function ensureToastRegion() {
    let region = document.getElementById('toast-region');
    if (!region) {
      region = document.createElement('div');
      region.id = 'toast-region';
      region.className = 'toast-region';
      region.setAttribute('role', 'status');
      region.setAttribute('aria-live', 'polite');
      document.body.appendChild(region);
    }
    return region;
  }

  function showToast(message, type) {
    const region = ensureToastRegion();
    const toast = document.createElement('div');
    toast.className = `toast ${type === 'info' ? 'toast--info' : ''}`;
    toast.innerHTML = `
      <span class="toast__icon">${icon('check')}</span>
      <span>${esc(message)}</span>
      <button type="button" class="toast__close" aria-label="Tutup notifikasi">${icon('close', 'icon--sm')}</button>
    `;
    region.appendChild(toast);

    const dismiss = () => {
      toast.classList.add('is-leaving');
      setTimeout(() => toast.remove(), 200);
    };
    toast.querySelector('.toast__close').addEventListener('click', dismiss);
    setTimeout(dismiss, 4200);
  }

  // ---------- Modals (2-Click Status Change & Delete Confirmation) ----------
  function ensureModalRoot() {
    let root = document.getElementById('modal-root');
    if (!root) {
      root = document.createElement('div');
      root.id = 'modal-root';
      document.body.appendChild(root);
    }
    return root;
  }

  function openStatusModal(roomNo, onConfirm) {
    const room = window.KostStore.getAdminRoom(roomNo);
    if (!room || !room.isRentable) return;
    const currentStatus = room.status;
    const nextStatus = currentStatus === 'Tersedia' ? 'Terisi' : 'Tersedia';
    const balkonText = window.KostStore.formatBalconyShort(room.hasBalcony);
    const root = ensureModalRoot();

    root.innerHTML = `
      <div class="modal" id="active-modal" role="dialog" aria-modal="true" aria-labelledby="modal-status-title">
        <div class="modal__scrim" data-close-modal></div>
        <div class="modal__dialog">
          <div class="modal__head">
            <div class="modal__icon modal__icon--primary">${icon('swap')}</div>
            <div>
              <h2 class="modal__title" id="modal-status-title">Ubah Status Kamar ${esc(room.no)}</h2>
              <div class="modal__subtitle">Lantai ${esc(room.lantai)} &middot; ${esc(balkonText)}</div>
            </div>
            <button type="button" class="btn btn--ghost btn--icon modal__close" data-close-modal aria-label="Tutup dialog">
              ${icon('close')}
            </button>
          </div>
          <div class="modal__body">
            <div class="status-change">
              <div>
                <span class="status-change__label">Status saat ini</span>
                ${statusBadge(currentStatus, 'lg')}
              </div>
              <div class="status-change__arrow" aria-hidden="true">${icon('arrow-right', 'icon--lg')}</div>
              <div>
                <span class="status-change__label">Status baru</span>
                ${statusBadge(nextStatus, 'lg')}
              </div>
            </div>
            <p style="margin-top: 14px;">Perubahan akan langsung tersimpan dan diperbarui secara real-time pada halaman publik calon penyewa.</p>
          </div>
          <div class="modal__foot">
            <button type="button" class="btn btn--secondary" data-close-modal>Batal</button>
            <button type="button" class="btn btn--primary" id="confirm-status-btn">Simpan Perubahan</button>
          </div>
        </div>
      </div>
    `;
    document.body.classList.add('is-locked');

    const closeModal = () => {
      root.innerHTML = '';
      document.body.classList.remove('is-locked');
    };

    root.querySelectorAll('[data-close-modal]').forEach((el) => el.addEventListener('click', closeModal));
    const confirmBtn = document.getElementById('confirm-status-btn');
    if (confirmBtn) {
      confirmBtn.focus();
      confirmBtn.addEventListener('click', () => {
        const res = window.KostStore.updateStatus(room.no, nextStatus);
        closeModal();
        if (res.ok) {
          showToast(`Status Kamar ${room.no} diubah menjadi ${nextStatus}.`);
          if (typeof onConfirm === 'function') onConfirm(res.room);
        }
      });
    }
  }

  function openDeleteModal(roomNo, onConfirm) {
    const room = window.KostStore.getAdminRoom(roomNo);
    if (!room || !room.isRentable) return;
    const root = ensureModalRoot();

    root.innerHTML = `
      <div class="modal" id="active-modal" role="dialog" aria-modal="true" aria-labelledby="modal-del-title">
        <div class="modal__scrim" data-close-modal></div>
        <div class="modal__dialog">
          <div class="modal__head">
            <div class="modal__icon modal__icon--danger">${icon('alert')}</div>
            <div>
              <h2 class="modal__title" id="modal-del-title">Hapus Kamar ${esc(room.no)}?</h2>
              <div class="modal__subtitle">Lantai ${esc(room.lantai)} &middot; Status ${esc(room.status)}</div>
            </div>
            <button type="button" class="btn btn--ghost btn--icon modal__close" data-close-modal aria-label="Tutup dialog">
              ${icon('close')}
            </button>
          </div>
          <div class="modal__body">
            <p>Data <strong>Kamar ${esc(room.no)} (Lantai ${esc(room.lantai)})</strong> akan dihapus dari katalog kamar sewa dan tidak lagi ditampilkan di sisi publik.</p>
          </div>
          <div class="modal__foot">
            <button type="button" class="btn btn--secondary" data-close-modal>Batal</button>
            <button type="button" class="btn btn--danger" id="confirm-del-btn">
              ${icon('trash', 'icon--sm')}
              <span>Ya, Hapus Kamar</span>
            </button>
          </div>
        </div>
      </div>
    `;
    document.body.classList.add('is-locked');

    const closeModal = () => {
      root.innerHTML = '';
      document.body.classList.remove('is-locked');
    };

    root.querySelectorAll('[data-close-modal]').forEach((el) => el.addEventListener('click', closeModal));
    const confirmBtn = document.getElementById('confirm-del-btn');
    if (confirmBtn) {
      confirmBtn.focus();
      confirmBtn.addEventListener('click', () => {
        const res = window.KostStore.deleteRoom(room.no);
        closeModal();
        if (res.ok) {
          showToast(`Data Kamar ${room.no} berhasil dihapus.`);
          if (typeof onConfirm === 'function') onConfirm(res.room);
        }
      });
    }
  }

  // ---------- Discreet Prototype Quick-Navigator Pill ----------
  function renderProtoNavigator(activeId) {
    const wrap = document.createElement('div');
    wrap.innerHTML = `
      <button type="button" class="proto-fab" id="proto-fab" aria-expanded="false" aria-controls="proto-panel">
        <span class="proto-fab__dot" aria-hidden="true"></span>
        <span>Menu Prototipe v2</span>
      </button>
      <aside class="proto-panel" id="proto-panel" hidden aria-label="Navigasi Cepat Prototipe v2">
        <div class="proto-panel__head">
          <div>
            <div class="t-h4">Prototipe Interaktif v2</div>
            <div class="t-caption t-muted">Kost Griya Bagoes &middot; 4 Lantai &middot; 72 Ruang</div>
          </div>
          <button type="button" class="btn btn--ghost btn--icon btn--sm" id="proto-close" aria-label="Tutup panel">
            ${icon('close', 'icon--sm')}
          </button>
        </div>
        <div class="proto-group">
          <div class="proto-group__title">Sisi Publik (Calon Penyewa)</div>
          <div class="proto-links">
            <a href="./index.html" class="proto-link ${activeId === 'beranda' ? 'is-active' : ''}"><span>1. Beranda</span><span>&rarr;</span></a>
            <a href="./kamar.html" class="proto-link ${activeId === 'kamar' ? 'is-active' : ''}"><span>2. Katalog (71)</span><span>&rarr;</span></a>
            <a href="./detail.html?no=13" class="proto-link ${activeId === 'detail-13' ? 'is-active' : ''}"><span>3. Kamar 13 (Tersedia)</span><span>&rarr;</span></a>
            <a href="./detail.html?no=1" class="proto-link ${activeId === 'detail-1' ? 'is-active' : ''}"><span>4. Kamar 1 (Terisi)</span><span>&rarr;</span></a>
          </div>
        </div>
        <div class="proto-group">
          <div class="proto-group__title">Sisi Admin (Mode Demo Interaktif)</div>
          <div class="proto-links">
            <a href="./admin-login.html" class="proto-link ${activeId === 'login' ? 'is-active' : ''}"><span>1. Login Admin</span><span>&rarr;</span></a>
            <a href="./admin-dashboard.html?demo=1" class="proto-link ${activeId === 'dashboard' ? 'is-active' : ''}"><span>2. Dashboard</span><span>&rarr;</span></a>
            <a href="./admin-kamar.html?demo=1" class="proto-link ${activeId === 'admin-kamar' ? 'is-active' : ''}"><span>3. Kelola (72 Ruang)</span><span>&rarr;</span></a>
            <a href="./admin-form.html?demo=1" class="proto-link ${activeId === 'admin-tambah' ? 'is-active' : ''}"><span>4. Tambah Kamar</span><span>&rarr;</span></a>
          </div>
        </div>
        <div style="margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--color-border-subtle); display: flex; align-items: center; justify-content: space-between; gap: 8px;">
          <span class="t-caption t-muted">State: localStorage live</span>
          <button type="button" class="btn btn--secondary btn--sm" id="proto-reset-btn" style="--btn-h: 32px; font-size: 11px;">Reset Data Awal</button>
        </div>
      </aside>
    `;
    document.body.appendChild(wrap);

    const fab = document.getElementById('proto-fab');
    const panel = document.getElementById('proto-panel');
    const closeBtn = document.getElementById('proto-close');
    const resetBtn = document.getElementById('proto-reset-btn');

    function setOpen(open) {
      panel.hidden = !open;
      fab.setAttribute('aria-expanded', String(open));
    }
    fab.addEventListener('click', () => setOpen(panel.hidden));
    closeBtn.addEventListener('click', () => setOpen(false));
    resetBtn.addEventListener('click', () => {
      window.KostStore.resetData();
      setOpen(false);
      showToast('Data simulasi dikembalikan ke kondisi awal (70 Tersedia, 1 Terisi, Ruang Server No. 21).', 'info');
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const root = document.getElementById('modal-root');
      if (root && root.innerHTML.trim() !== '') {
        root.innerHTML = '';
        document.body.classList.remove('is-locked');
      }
      const protoPanel = document.getElementById('proto-panel');
      const protoFab = document.getElementById('proto-fab');
      if (protoPanel && !protoPanel.hidden) {
        protoPanel.hidden = true;
        if (protoFab) protoFab.setAttribute('aria-expanded', 'false');
      }
    }
  });

  window.KostUI = {
    esc,
    icon,
    logoMark,
    facilitySvg,
    statusBadge,
    roomCard,
    renderSharedFacilitiesHtml,
    renderUserHeader,
    renderUserFooter,
    renderAdminShell,
    showToast,
    openStatusModal,
    openDeleteModal,
    renderProtoNavigator
  };
})(window);
