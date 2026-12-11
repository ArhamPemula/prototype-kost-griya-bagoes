/* ==========================================================================
   Kost Griya Bagoes — Client-Side Data Store v2 (Pure Static Prototype)
   - 72 Physical Spaces across 4 Floors (1–12, 13–32, 33–52, 53–72)
   - Space No. 21 (Floor 2) = Ruang Server (Operational, Non-Rentable, Read-Only)
   - 71 Rentable Rooms (Initial: Room 1 Terisi, 70 Rooms Tersedia)
   - Floor 1: hasBalcony = false (Locked); Floors 2–4: default hasBalcony = true
   - 6 Default Facilities pre-checked in all 71 rooms (no Kipas angin by default)
   - Default price = null ("Hubungi Pengelola"), Default photo = [] (honest placeholder)
   - Persists in localStorage & syncs live across tabs
   ========================================================================== */
(function (window) {
  'use strict';

  const STORAGE_KEY = 'kost_griya_bagoes_data_v2';
  const AUTH_KEY = 'kost_griya_bagoes_admin_session_v2';
  const FLASH_KEY = 'kost_griya_bagoes_flash_v2';

  const KOST_INFO = {
    nama: 'Kost Griya Bagoes',
    namaPrefix: 'Kost',
    namaHighlight: 'Griya Bagoes',
    tagline: 'DEPOK, JAWA BARAT',
    deskripsiSingkat:
      'Hunian kost empat lantai dengan 71 kamar sewa ber-AC. Cek ketersediaan kamar secara praktis sebelum menghubungi pengelola atau berkunjung ke lokasi.',
    tentang:
      'Kost Griya Bagoes memiliki empat lantai hunian dengan 71 kamar sewa ber-AC serta fasilitas bersama bagi penghuni. Seluruh informasi kamar dan status ketersediaan pada website ini dikelola langsung oleh pengelola kost.',
    alamat:
      'Jl. Karya Bhakti, Pondok Cina, Kecamatan Beji, Kota Depok, Jawa Barat 16424',
    telepon: '+62 813-8699-2445',
    teleponHref: 'tel:+6281386992445',
    whatsapp: '6281386992445',
    whatsappBaseUrl: 'https://wa.me/6281386992445',
    mapsUrl: 'https://maps.app.goo.gl/Qb8BLgJMc39gMQp96'
  };

  const BUILDING_FLOORS = [1, 2, 3, 4];

  const FACILITIES = [
    'Kasur & bantal',
    'Lemari pakaian',
    'Meja & kursi belajar',
    'Kamar mandi dalam',
    'AC',
    'Kipas angin',
    'Wi-Fi'
  ];

  const DEFAULT_ROOM_FACILITIES = [
    'Kasur & bantal',
    'Lemari pakaian',
    'Meja & kursi belajar',
    'Kamar mandi dalam',
    'AC',
    'Wi-Fi'
  ];

  const SHARED_FACILITIES = [
    {
      slug: 'ruang-tamu',
      nama: 'Ruang Tamu',
      deskripsi: 'Area bersama untuk duduk dan menerima tamu.',
      lokasiTag: ''
    },
    {
      slug: 'rooftop',
      nama: 'Rooftop',
      deskripsi:
        'Area terbuka di bagian atap bangunan, di atas lantai 4, yang dapat digunakan penghuni untuk bersantai.',
      lokasiTag: 'Atap · Di atas Lantai 4'
    },
    {
      slug: 'dapur-bersama',
      nama: 'Dapur Bersama',
      deskripsi: 'Area dapur yang disediakan untuk kebutuhan memasak penghuni.',
      lokasiTag: ''
    },
    {
      slug: 'area-parkir',
      nama: 'Area Parkir',
      deskripsi: 'Area parkir kendaraan di lingkungan kost.',
      lokasiTag: ''
    }
  ];

  const ID_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const ID_MONTHS_FULL = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];

  function buildWhatsAppUrl(message) {
    if (!message || !String(message).trim()) {
      return KOST_INFO.whatsappBaseUrl;
    }
    return KOST_INFO.whatsappBaseUrl + '?text=' + encodeURIComponent(String(message).trim());
  }

  function formatBalconyLabel(hasBalcony) {
    if (hasBalcony === true) return 'Ada';
    if (hasBalcony === false) return 'Tidak ada';
    return 'Belum dikonfirmasi';
  }

  function formatBalconyShort(hasBalcony) {
    if (hasBalcony === true) return 'Dengan balkon';
    if (hasBalcony === false) return 'Tanpa balkon';
    return 'Balkon: Belum dikonfirmasi';
  }

  function formatRupiah(num) {
    if (num === null || num === undefined || num === '' || Number.isNaN(Number(num)) || Number(num) <= 0) {
      return null;
    }
    return 'Rp' + Number(num).toLocaleString('id-ID');
  }

  function formatShortDateTime(isoStr) {
    if (!isoStr) return 'baru saja';
    const d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) return String(isoStr);
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getDate()} ${ID_MONTHS[d.getMonth()]} ${d.getFullYear()}, ${pad(d.getHours())}.${pad(d.getMinutes())}`;
  }

  function formatWibTimestamp(isoStr) {
    if (!isoStr) return null;
    const d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) return null;
    try {
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Jakarta',
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23'
      }).formatToParts(d);
      const getPart = (t) => (parts.find((p) => p.type === t) || {}).value;
      const day = Number(getPart('day'));
      const mIdx = Number(getPart('month')) - 1;
      const year = getPart('year');
      const hh = (getPart('hour') === '24' ? '00' : String(getPart('hour') || '00')).padStart(2, '0');
      const mm = String(getPart('minute') || '00').padStart(2, '0');
      return {
        date: `${day} ${ID_MONTHS_FULL[mIdx] || 'Januari'} ${year}`,
        time: `${hh}.${mm}`
      };
    } catch (e) {
      const pad = (n) => String(n).padStart(2, '0');
      return {
        date: `${d.getDate()} ${ID_MONTHS_FULL[d.getMonth()]} ${d.getFullYear()}`,
        time: `${pad(d.getHours())}.${pad(d.getMinutes())}`
      };
    }
  }

  function deriveFloorForSeedNumber(num) {
    if (num <= 12) return 1;
    if (num <= 32) return 2;
    if (num <= 52) return 3;
    return 4;
  }

  function defaultDescription(no, lantai) {
    if (Number(lantai) === 1) {
      return `Kamar ${no} berada di Lantai 1 (tanpa balkon) dengan fasilitas kamar mandi dalam, AC, perabot lengkap, serta koneksi Wi-Fi.`;
    }
    return `Kamar ${no} berada di Lantai ${lantai} dan dilengkapi balkon pribadi, kamar mandi dalam, AC, perabot lengkap, serta koneksi Wi-Fi.`;
  }

  function buildSeedState() {
    const seedIso = '2026-11-25T08:30:00+07:00';
    const rooms = [];

    for (let i = 1; i <= 72; i++) {
      const no = String(i);
      const lantai = deriveFloorForSeedNumber(i);

      if (i === 21) {
        rooms.push({
          no: '21',
          lantai: 2,
          isRentable: false,
          operationalLabel: 'Ruang Server',
          status: null,
          hasBalcony: null,
          harga: null,
          fasilitas: [],
          deskripsi: 'Ruang Server operasional gedung Kost Griya Bagoes (tidak disewakan).',
          foto: [],
          statusUpdatedAt: seedIso,
          updatedAt: seedIso
        });
      } else {
        rooms.push({
          no,
          lantai,
          isRentable: true,
          operationalLabel: null,
          status: i === 1 ? 'Terisi' : 'Tersedia',
          hasBalcony: lantai === 1 ? false : true,
          harga: null,
          fasilitas: DEFAULT_ROOM_FACILITIES.slice(),
          deskripsi: defaultDescription(no, lantai),
          foto: [],
          statusUpdatedAt: seedIso,
          updatedAt: seedIso
        });
      }
    }

    return {
      version: 2,
      lastUpdated: seedIso,
      rooms
    };
  }

  function normalizeLoadedRoom(r) {
    const no = String(r.no || '').trim();
    const lantai = Math.min(4, Math.max(1, Number(r.lantai) || 1));

    if (no === '21' || r.isRentable === false) {
      return {
        no: no || '21',
        lantai: no === '21' ? 2 : lantai,
        isRentable: false,
        operationalLabel: r.operationalLabel || 'Ruang Server',
        status: null,
        hasBalcony: null,
        harga: null,
        fasilitas: [],
        deskripsi: r.deskripsi || 'Ruang Server operasional gedung (tidak disewakan).',
        foto: [],
        statusUpdatedAt: r.statusUpdatedAt || r.updatedAt || new Date().toISOString(),
        updatedAt: r.updatedAt || new Date().toISOString()
      };
    }

    const hasBalcony = lantai === 1 ? false : (r.hasBalcony === false ? false : true);
    const hargaNum = r.harga !== null && r.harga !== undefined && r.harga !== '' && Number(r.harga) > 0
      ? Number(r.harga)
      : null;

    return {
      no,
      lantai,
      isRentable: true,
      operationalLabel: null,
      status: r.status === 'Terisi' ? 'Terisi' : 'Tersedia',
      hasBalcony,
      harga: hargaNum,
      fasilitas: Array.isArray(r.fasilitas)
        ? r.fasilitas.filter((f) => FACILITIES.includes(f))
        : DEFAULT_ROOM_FACILITIES.slice(),
      deskripsi: typeof r.deskripsi === 'string' ? r.deskripsi : defaultDescription(no, lantai),
      foto: Array.isArray(r.foto) ? r.foto.slice(0, 4) : [],
      statusUpdatedAt: r.statusUpdatedAt || r.updatedAt || new Date().toISOString(),
      updatedAt: r.updatedAt || new Date().toISOString()
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const seed = buildSeedState();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
        return seed;
      }
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.rooms) || parsed.version !== 2) {
        const seed = buildSeedState();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
        return seed;
      }
      parsed.rooms = parsed.rooms.map(normalizeLoadedRoom);
      // Ensure Ruang Server No. 21 always exists
      if (!parsed.rooms.some((r) => r.no === '21')) {
        parsed.rooms.push(normalizeLoadedRoom({ no: '21', lantai: 2, isRentable: false, operationalLabel: 'Ruang Server' }));
      }
      return parsed;
    } catch (e) {
      return buildSeedState();
    }
  }

  function saveState(state) {
    state.lastUpdated = new Date().toISOString();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Tidak dapat menyimpan ke localStorage:', e);
    }
    window.dispatchEvent(new CustomEvent('kost:data-changed', { detail: state }));
  }

  function sortRooms(rooms) {
    return rooms.slice().sort((a, b) => {
      if (a.lantai !== b.lantai) return a.lantai - b.lantai;
      return String(a.no).localeCompare(String(b.no), 'id', { numeric: true });
    });
  }

  function getPublicRooms(filterStatus, filterFloor) {
    const state = loadState();
    let list = sortRooms(state.rooms.filter((r) => r.isRentable));
    if (filterStatus === 'Tersedia' || filterStatus === 'Terisi') {
      list = list.filter((r) => r.status === filterStatus);
    }
    if (filterFloor && filterFloor !== 'Semua') {
      list = list.filter((r) => r.lantai === Number(filterFloor));
    }
    return list;
  }

  function getPublicRoom(no) {
    if (!no) return null;
    const state = loadState();
    const found = state.rooms.find((r) => r.no.toLowerCase() === String(no).trim().toLowerCase());
    if (!found || !found.isRentable) return null;
    return found;
  }

  function getAdminRooms(opts) {
    const o = opts || {};
    const state = loadState();
    let list = sortRooms(state.rooms);

    if (o.scope === 'operational') {
      list = list.filter((r) => !r.isRentable);
    } else if (o.scope === 'rentable') {
      list = list.filter((r) => r.isRentable);
    }

    if (o.status === 'Tersedia' || o.status === 'Terisi') {
      list = list.filter((r) => r.isRentable && r.status === o.status);
    }

    if (o.lantai && o.lantai !== 'Semua') {
      list = list.filter((r) => r.lantai === Number(o.lantai));
    }

    if (o.q && String(o.q).trim()) {
      const q = String(o.q).trim().toLowerCase();
      list = list.filter((r) => {
        const balkonStr = formatBalconyLabel(r.hasBalcony).toLowerCase();
        const opStr = (r.operationalLabel || '').toLowerCase();
        return (
          r.no.toLowerCase().includes(q) ||
          `kamar ${r.no.toLowerCase()}`.includes(q) ||
          `lantai ${r.lantai}`.includes(q) ||
          balkonStr.includes(q) ||
          opStr.includes(q)
        );
      });
    }

    return list;
  }

  function getAdminRoom(no) {
    if (!no) return null;
    const state = loadState();
    return state.rooms.find((r) => r.no.toLowerCase() === String(no).trim().toLowerCase()) || null;
  }

  function getSummary() {
    const state = loadState();
    const allSpaces = sortRooms(state.rooms);
    const rentable = allSpaces.filter((r) => r.isRentable);
    const operational = allSpaces.filter((r) => !r.isRentable);
    const total = rentable.length;
    const tersedia = rentable.filter((r) => r.status === 'Tersedia').length;
    const terisi = total - tersedia;

    return {
      total,
      tersedia,
      terisi,
      totalPhysicalSpaces: allSpaces.length,
      operationalCount: operational.length,
      operationalRooms: operational.map((op) => ({
        no: op.no,
        lantai: op.lantai,
        operationalLabel: op.operationalLabel || 'Ruang Operasional'
      })),
      floorsCount: BUILDING_FLOORS.length,
      floors: BUILDING_FLOORS.slice(),
      pctTersedia: total ? Math.round((tersedia / total) * 100) : 0,
      pctTerisi: total ? Math.round((terisi / total) * 100) : 0,
      lastUpdated: state.lastUpdated
    };
  }

  function addRoom(payload) {
    const state = loadState();
    const no = String(payload.no || '').trim();
    if (!no) return { ok: false, field: 'no', error: 'Nomor kamar wajib diisi.' };
    if (no.length > 20) return { ok: false, field: 'no', error: 'Nomor kamar maksimal 20 karakter.' };

    const existing = state.rooms.find((r) => r.no.toLowerCase() === no.toLowerCase());
    if (existing) {
      if (!existing.isRentable) {
        return { ok: false, field: 'no', error: `Nomor ${no} digunakan oleh ${existing.operationalLabel} (hanya-baca).` };
      }
      return { ok: false, field: 'no', error: `Nomor kamar ${no} sudah terdaftar.` };
    }

    const lantai = Number(payload.lantai);
    if (!BUILDING_FLOORS.includes(lantai)) {
      return { ok: false, field: 'lantai', error: 'Pilih lantai 1 sampai 4.' };
    }

    const hasBalcony = lantai === 1 ? false : (payload.hasBalcony === false || payload.hasBalcony === 'false' ? false : true);
    const status = payload.status === 'Terisi' ? 'Terisi' : 'Tersedia';
    const rawHarga = payload.harga !== '' && payload.harga !== null && payload.harga !== undefined
      ? Number(String(payload.harga).replace(/[^\d]/g, ''))
      : null;

    const nowIso = new Date().toISOString();
    const room = {
      no,
      lantai,
      isRentable: true,
      operationalLabel: null,
      status,
      hasBalcony,
      harga: rawHarga && rawHarga > 0 ? rawHarga : null,
      fasilitas: Array.isArray(payload.fasilitas)
        ? payload.fasilitas.filter((f) => FACILITIES.includes(f))
        : DEFAULT_ROOM_FACILITIES.slice(),
      deskripsi: String(payload.deskripsi || '').trim().slice(0, 500),
      foto: Array.isArray(payload.foto) ? payload.foto.slice(0, 4) : [],
      statusUpdatedAt: nowIso,
      updatedAt: nowIso
    };

    state.rooms.push(room);
    saveState(state);
    return { ok: true, room };
  }

  function updateRoom(originalNo, payload) {
    const state = loadState();
    const idx = state.rooms.findIndex((r) => r.no.toLowerCase() === String(originalNo).trim().toLowerCase());
    if (idx < 0) return { ok: false, field: 'no', error: 'Data kamar tidak ditemukan.' };
    if (!state.rooms[idx].isRentable) {
      return { ok: false, error: 'Ruang operasional bersifat hanya-baca dan tidak dapat diubah.' };
    }

    const no = String(payload.no || '').trim();
    if (!no) return { ok: false, field: 'no', error: 'Nomor kamar wajib diisi.' };
    const dup = state.rooms.find((r, i) => i !== idx && r.no.toLowerCase() === no.toLowerCase());
    if (dup) {
      return {
        ok: false,
        field: 'no',
        error: !dup.isRentable
          ? `Nomor ${no} digunakan oleh ${dup.operationalLabel} (hanya-baca).`
          : `Nomor kamar ${no} sudah digunakan kamar lain.`
      };
    }

    const lantai = Number(payload.lantai);
    if (!BUILDING_FLOORS.includes(lantai)) {
      return { ok: false, field: 'lantai', error: 'Pilih lantai 1 sampai 4.' };
    }

    const hasBalcony = lantai === 1 ? false : (payload.hasBalcony === false || payload.hasBalcony === 'false' ? false : true);
    const status = payload.status === 'Terisi' ? 'Terisi' : 'Tersedia';
    const rawHarga = payload.harga !== '' && payload.harga !== null && payload.harga !== undefined
      ? Number(String(payload.harga).replace(/[^\d]/g, ''))
      : null;

    const prev = state.rooms[idx];
    const nowIso = new Date().toISOString();
    const statusChanged = prev.status !== status;

    const updated = {
      ...prev,
      no,
      lantai,
      hasBalcony,
      status,
      harga: rawHarga && rawHarga > 0 ? rawHarga : null,
      fasilitas: Array.isArray(payload.fasilitas)
        ? payload.fasilitas.filter((f) => FACILITIES.includes(f))
        : [],
      deskripsi: String(payload.deskripsi || '').trim().slice(0, 500),
      foto: Array.isArray(payload.foto) ? payload.foto.slice(0, 4) : [],
      statusUpdatedAt: statusChanged ? nowIso : (prev.statusUpdatedAt || nowIso),
      updatedAt: nowIso
    };

    state.rooms[idx] = updated;
    saveState(state);
    return { ok: true, room: updated };
  }

  function updateStatus(no, newStatus) {
    const state = loadState();
    const room = state.rooms.find((r) => r.no.toLowerCase() === String(no).trim().toLowerCase());
    if (!room) return { ok: false, error: 'Kamar tidak ditemukan.' };
    if (!room.isRentable) return { ok: false, error: 'Ruang Server (No. 21) bersifat hanya-baca.' };

    const next = newStatus === 'Terisi' ? 'Terisi' : 'Tersedia';
    const nowIso = new Date().toISOString();
    room.status = next;
    room.statusUpdatedAt = nowIso;
    room.updatedAt = nowIso;
    saveState(state);
    return { ok: true, room };
  }

  function deleteRoom(no) {
    const state = loadState();
    const idx = state.rooms.findIndex((r) => r.no.toLowerCase() === String(no).trim().toLowerCase());
    if (idx < 0) return { ok: false, error: 'Kamar tidak ditemukan.' };
    if (!state.rooms[idx].isRentable) {
      return { ok: false, error: 'Ruang Server (No. 21) bersifat hanya-baca dan tidak dapat dihapus.' };
    }
    const removed = state.rooms.splice(idx, 1)[0];
    saveState(state);
    return { ok: true, room: removed };
  }

  function resetData() {
    const seed = buildSeedState();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    } catch (e) {
      // ignore
    }
    window.dispatchEvent(new CustomEvent('kost:data-changed', { detail: seed }));
    return seed;
  }

  // ---------- Simulated Admin Authentication ----------
  function login(username, password) {
    const u = String(username || '').trim();
    const p = String(password || '');
    if (!u || !p) {
      return { ok: false, error: 'Username dan kata sandi wajib diisi.' };
    }
    const valid =
      (u.toLowerCase() === 'admin' && (p === 'admin123' || p === 'griyabagoes2026')) ||
      (u.toLowerCase() === 'pengelola' && p === 'admin123');
    if (!valid) {
      return { ok: false, error: 'Username atau kata sandi tidak sesuai. Gunakan admin / admin123 untuk mode demo.' };
    }
    const session = {
      username: u.toLowerCase(),
      name: 'Pengelola Kost Griya Bagoes',
      loggedInAt: new Date().toISOString()
    };
    try {
      localStorage.setItem(AUTH_KEY, JSON.stringify(session));
    } catch (e) {
      // ignore
    }
    return { ok: true, session };
  }

  function loginDemo() {
    const session = {
      username: 'admin',
      name: 'Pengelola (Mode Demo)',
      loggedInAt: new Date().toISOString()
    };
    try {
      localStorage.setItem(AUTH_KEY, JSON.stringify(session));
    } catch (e) {
      // ignore
    }
    return { ok: true, session };
  }

  function logout() {
    try {
      localStorage.removeItem(AUTH_KEY);
    } catch (e) {
      // ignore
    }
  }

  function getSession() {
    try {
      const raw = localStorage.getItem(AUTH_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  // ---------- Flash message across page navigation ----------
  function setFlash(message, type) {
    try {
      sessionStorage.setItem(FLASH_KEY, JSON.stringify({ message, type: type || 'success' }));
    } catch (e) {
      // ignore
    }
  }

  function popFlash() {
    try {
      const raw = sessionStorage.getItem(FLASH_KEY);
      if (!raw) return null;
      sessionStorage.removeItem(FLASH_KEY);
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }

  // Sync changes from other browser tabs automatically
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY) {
      window.dispatchEvent(new CustomEvent('kost:data-changed', { detail: loadState() }));
    }
  });

  window.KostStore = {
    KOST_INFO,
    BUILDING_FLOORS,
    FACILITIES,
    DEFAULT_ROOM_FACILITIES,
    SHARED_FACILITIES,
    buildWhatsAppUrl,
    formatBalconyLabel,
    formatBalconyShort,
    formatRupiah,
    formatShortDateTime,
    formatWibTimestamp,
    getPublicRooms,
    getPublicRoom,
    getAdminRooms,
    getAdminRoom,
    getSummary,
    addRoom,
    updateRoom,
    updateStatus,
    deleteRoom,
    resetData,
    login,
    loginDemo,
    logout,
    getSession,
    setFlash,
    popFlash
  };
})(window);
