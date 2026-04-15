/* ── STATE ── */
let curAktor   = null;
let curApproval = 'auto_approve';
let pkEditIdx  = -1;
let successBack = 'aktor';

/* ── BADGE HELPERS ── */
const statusBadge = s =>
  s === 'active'
    ? '<span class="bd bd-ok">Aktif</span>'
    : '<span class="bd bd-warn">Rencana</span>';

const boolBadge = (v, t = 'Ya', f = 'Tidak') =>
  v ? `<span class="bd bd-info">${t}</span>`
    : `<span class="bd bd-neu">${f}</span>`;

const approvalLabel = {
  auto_approve:    'Auto approve',
  ppk_only:        'PPK saja',
  tk_assisted_ppk: 'TK membantu PPK',
};

/* ── RENDER TABLES ── */
function renderAktor() {
  document.getElementById('aktor-meta').textContent =
    `${AKTOR.length} aktor · ${AKTOR.filter(a => a.status === 'active').length} aktif`;

  document.getElementById('aktor-tbody').innerHTML = AKTOR.map((a, i) => `
    <tr onclick="openAktorForm(${i})">
      <td class="td-n">${a.name}</td>
      <td style="color:var(--text-sub)">${a.ppk}</td>
      <td>${boolBadge(a.has_tk, 'Ada', 'Tidak ada')}</td>
      <td>${boolBadge(a.tt)}</td>
      <td>${statusBadge(a.status)}</td>
      <td><button class="btn btn-ghost btn-sm"
            onclick="event.stopPropagation();openAktorForm(${i})">Edit →</button></td>
    </tr>`).join('');
}

function renderP() {
  document.getElementById('p-tbody').innerHTML = AKTOR.map((a, i) => `
    <tr onclick="openPDetail(${i})">
      <td class="td-n">${a.name}</td>
      <td>${boolBadge(a.tt)}</td>
      <td style="font-size:11px;color:var(--text-sub)">${approvalLabel[a.approval]}</td>
      <td>${statusBadge(a.status)}</td>
      <td><button class="btn btn-ghost btn-sm"
            onclick="event.stopPropagation();openPDetail(${i})">Konfigurasi →</button></td>
    </tr>`).join('');
}

function renderL() {
  document.getElementById('l-tbody').innerHTML = AKTOR.map((a, i) => `
    <tr onclick="openLDetail(${i})">
      <td class="td-n">${a.name}</td>
      <td style="font-size:11px;color:var(--text-sub)">${a.format}</td>
      <td>${boolBadge(a.tt)}</td>
      <td>${statusBadge(a.status)}</td>
      <td><button class="btn btn-ghost btn-sm"
            onclick="event.stopPropagation();openLDetail(${i})">Konfigurasi →</button></td>
    </tr>`).join('');
}

function renderN() {
  document.getElementById('n-tbody').innerHTML = AKTOR.map((a, i) => `
    <tr onclick="openNDetail(${i})">
      <td class="td-n">${a.name}</td>
      <td><span class="bd bd-info">Selalu aktif</span></td>
      <td>${boolBadge(a.has_tk, 'Ada', '—')}</td>
      <td><span class="bd bd-neu">—</span></td>
      <td>${statusBadge(a.status)}</td>
      <td><button class="btn btn-ghost btn-sm"
            onclick="event.stopPropagation();openNDetail(${i})">Konfigurasi →</button></td>
    </tr>`).join('');
}

/* ── PK INDICATOR LIST ── */
function renderPKGrid(aktorName) {
  const items = PK_DATA[aktorName] || [];
  const hint  = document.getElementById('pk-count-hint');
  if (hint) hint.textContent = `${items.length} indikator`;

  const el = document.getElementById('pk-list');
  if (!el) return;
  el.innerHTML = items.map((pk, i) => `
    <div style="display:flex;align-items:center;justify-content:space-between;
                padding:8px 0;border-bottom:1px solid var(--border)">
      <div style="min-width:0;flex:1">
        <div style="font-size:12px;font-weight:600;color:var(--text);margin-bottom:3px">${pk.title}</div>
        <span style="font-size:10px;color:var(--blue-txt);background:var(--blue-bg);
                     padding:1px 7px;border-radius:4px;display:inline-block">${pk.dim}</span>
      </div>
      <button class="btn btn-ghost btn-sm" style="flex-shrink:0;margin-left:10px"
              onclick="openPKEditor(${i})">Edit</button>
    </div>`).join('');
}

/* ── PK EDITOR ── */
function openPKEditor(idx) {
  pkEditIdx = idx;
  const aktorName = curAktor ? curAktor.name : 'Guru';
  const items = PK_DATA[aktorName] || [];

  document.getElementById('pk-editor').classList.add('open');
  document.getElementById('pk-editor-title').textContent =
    idx === -1 ? 'Tambah Indikator Baru' : 'Edit Indikator';
  document.getElementById('pk-del-btn').style.display = idx === -1 ? 'none' : 'inline-flex';

  if (idx === -1) {
    document.getElementById('pk-f-title').value = '';
    document.getElementById('pk-f-dim').value   = '';
    document.getElementById('pk-f-desc').value  = '';
  } else {
    const pk = items[idx];
    document.getElementById('pk-f-title').value = pk.title;
    document.getElementById('pk-f-dim').value   = pk.dim;
    document.getElementById('pk-f-desc').value  = pk.desc;
  }
  document.getElementById('pk-f-title').focus();
}

function closePKEditor() {
  document.getElementById('pk-editor').classList.remove('open');
}

function savePKItem() {
  const aktorName = curAktor ? curAktor.name : 'Guru';
  if (!PK_DATA[aktorName]) PK_DATA[aktorName] = [];
  const items = PK_DATA[aktorName];
  const title = document.getElementById('pk-f-title').value.trim();
  const dim   = document.getElementById('pk-f-dim').value.trim();
  const desc  = document.getElementById('pk-f-desc').value.trim();
  if (!title) return;

  if (pkEditIdx === -1) {
    items.push({ id: Date.now(), dim, title, desc });
  } else {
    items[pkEditIdx] = { ...items[pkEditIdx], dim, title, desc };
  }
  closePKEditor();
  renderPKGrid(aktorName);
  refreshPJSON();
}

function deletePKItem() {
  const aktorName = curAktor ? curAktor.name : 'Guru';
  const items = PK_DATA[aktorName];
  if (pkEditIdx >= 0) items.splice(pkEditIdx, 1);
  closePKEditor();
  renderPKGrid(aktorName);
  refreshPJSON();
}

/* ── OPEN DETAIL SCREENS ── */
function openAktorForm(idx) {
  const isNew = idx === -1;
  document.getElementById('af-crumb').textContent =
    isNew ? 'Tambah Aktor Baru' : `Edit Aktor — ${AKTOR[idx].name}`;

  if (!isNew) {
    const a = AKTOR[idx];
    document.getElementById('af-jab').value = a.name;
    document.getElementById('af-ppk').value = a.ppk;
    selTK(a.has_tk ? 'yes' : 'no');
    selStatus(a.status === 'active' ? 'aktif' : 'rencana');
  } else {
    document.getElementById('af-jab').value = '';
    document.getElementById('af-ppk').value = '';
    selTK('no');
    selStatus('rencana');
  }
  show('aktor-form');
}

function openPDetail(idx) {
  curAktor = AKTOR[idx];
  const st = P_STATE[curAktor.id];
  document.getElementById('p-crumb').textContent = curAktor.name;

  // Restore toggle state
  const ttTog = document.getElementById('p-tt-tog');
  ttTog.className = 'tog ' + (st.has_tt ? 'on' : 'off');

  // Clear validation
  document.getElementById('p-vbanner').classList.remove('show');
  document.getElementById('p-save-btn').disabled = false;

  // Restore approval & sepakat
  selApproval(st.approval, false);
  selSepakat(st.sepakat);

  // Close accordion and editor
  const pkAcc = document.getElementById('acc-pk-ind');
  const pkArr = document.getElementById('arr-pk-ind');
  if (pkAcc) pkAcc.classList.remove('open');
  if (pkArr) pkArr.classList.remove('open');
  closePKEditor();
  renderPKGrid(curAktor.name);

  // Default to config tab
  switchPTab('config');
  show('p-detail');
}

function openLDetail(idx) {
  curAktor = AKTOR[idx];
  document.getElementById('l-crumb').textContent = curAktor.name;
  document.getElementById('l-obs-lbl').textContent =
    curAktor.format === 'Pendampingan Satpen'
      ? 'Pendampingan Satuan Pendidikan'
      : 'Observasi Praktik Kinerja';
  document.getElementById('l-tt-tog').className =
    'tog derived ' + (curAktor.tt ? 'on' : 'off');
  show('l-detail');
}

function openNDetail(idx) {
  curAktor = AKTOR[idx];
  document.getElementById('n-crumb').textContent = curAktor.name;
  document.getElementById('n-tt-tog').className =
    'tog derived ' + (curAktor.tt ? 'on' : 'off');
  document.getElementById('n-dokak-row').style.display =
    curAktor.name === 'Pengawas Sekolah' ? 'flex' : 'none';
  show('n-detail');
}

/* ── FORM CONTROLS ── */
function selApproval(val, doRefresh = true) {
  curApproval = val;
  ['auto_approve', 'ppk_only', 'tk_assisted_ppk'].forEach(v => {
    const el = document.getElementById('ro-' + v);
    el.classList.toggle('sel', v === val);
    el.querySelector('input').checked = v === val;
  });

  const isAuto  = val === 'auto_approve';
  const needsTK = val === 'tk_assisted_ppk';
  const noTK    = curAktor && !curAktor.has_tk;
  const err     = needsTK && noTK;

  document.getElementById('sepakat-card').classList.toggle('dis', isAuto);
  document.getElementById('p-vbanner').classList.toggle('show', err);
  document.getElementById('p-save-btn').disabled = err;

  if (!isAuto && curAktor) selSepakat(P_STATE[curAktor.id].sepakat);
  if (doRefresh) refreshPJSON();
}

function selSepakat(val) {
  if (curAktor) P_STATE[curAktor.id].sepakat = val;
  ['pegawai', 'atasan'].forEach(v => {
    const el = document.getElementById('rs-' + v);
    el.classList.toggle('sel', v === val);
    el.querySelector('input').checked = v === val;
  });
  refreshPJSON();
}

function selTK(val) {
  document.getElementById('ftk-no').classList.toggle('sel',  val === 'no');
  document.getElementById('ftk-yes').classList.toggle('sel', val === 'yes');
  document.getElementById('ftk-no').querySelector('input').checked  = val === 'no';
  document.getElementById('ftk-yes').querySelector('input').checked = val === 'yes';
}

function selStatus(val) {
  document.getElementById('fst-rencana').classList.toggle('sel', val === 'rencana');
  document.getElementById('fst-aktif').classList.toggle('sel',   val === 'aktif');
}

function selPenilai(val) {
  ['tk', 'ppk'].forEach(v => {
    const el = document.getElementById('lp-' + v);
    el.classList.toggle('sel', v === val);
    el.querySelector('input').checked = v === val;
  });
}

function togClick(el) {
  el.classList.toggle('on');
  el.classList.toggle('off');
  refreshPJSON();
}

function togAcc(id) {
  const c = document.getElementById('acc-' + id);
  const a = document.getElementById('arr-' + id);
  const o = c.classList.toggle('open');
  if (a) a.classList.toggle('open', o);
}

/* ── SAVE ── */
function saveAktor() {
  showSuccess('Aktor berhasil disimpan.', 'aktor');
}

function saveP() {
  if (document.getElementById('p-save-btn').disabled) return;
  if (!curAktor) return;

  // Persist to AKTOR and P_STATE
  const ttTog = document.getElementById('p-tt-tog');
  curAktor.tt       = ttTog.classList.contains('on');
  curAktor.approval = curApproval;
  P_STATE[curAktor.id].approval = curApproval;
  P_STATE[curAktor.id].has_tt   = curAktor.tt;

  renderAktor(); renderP(); renderL(); renderN();
  showSuccess('Konfigurasi Perencanaan berhasil disimpan.', 'perencanaan');
}

function saveSimple(back, msg) {
  showSuccess(msg, back);
}

function showSuccess(msg, back) {
  successBack = back;
  document.getElementById('suc-msg').textContent = msg;
  document.getElementById('suc-back').onclick = () => show(back);
  show('success');
}

/* ── TAB SWITCHER (Perencanaan) ── */
function switchPTab(tab) {
  const isOutput = tab === 'output';
  document.getElementById('p-output-panel').style.display = isOutput ? 'block' : 'none';
  document.getElementById('p-config-panel').style.display = isOutput ? 'none'  : 'block';
  document.getElementById('ptab-config').classList.toggle('active', !isOutput);
  document.getElementById('ptab-output').classList.toggle('active',  isOutput);
  if (isOutput) refreshPJSON();
}

/* ── JSON CONFIG BUILDER (PRD §3.2 schema) ── */
function buildPConfig() {
  if (!curAktor) return {};
  const aktorName = curAktor.name;
  const st        = P_STATE[curAktor.id];
  const ttTog     = document.getElementById('p-tt-tog');
  const hasTT     = ttTog ? ttTog.classList.contains('on') : st.has_tt;
  const sepakatEl = document.getElementById('rs-pegawai');
  const sepakatBy = sepakatEl && sepakatEl.classList.contains('sel')
    ? 'pegawai' : 'tk_dan_ppk';

  const indikator = (PK_DATA[aktorName] || []).map((pk, i) => ({
    id:              pk.id,
    sort_order:      i + 1,
    title:           pk.title,
    dimension_label: pk.dim,
    description:     pk.desc,
  }));

  return {
    actor_id:   curAktor.id,
    actor_name: aktorName,
    phase:      'perencanaan',
    components: {
      tugas_pokok_tambahan: {
        enabled: hasTT,
        _note: 'Jika true, propagate ke pelaksanaan_config.has_tt dan penilaian_config.has_tt',
      },
      praktik_kinerja: {
        enabled:        true,
        always_active:  true,
        indikator_count: indikator.length,
        indikator,
        _note: 'Konten di-seed dari CMS ini — bukan auto-generate dari Rapor Pendidikan',
      },
      perilaku_kerja: {
        enabled:       true,
        always_active: true,
        _note: 'Konten ekspektasi khusus pimpinan diambil dari content system terpisah',
      },
      pengembangan_kompetensi: {
        enabled:       true,
        always_active: true,
      },
    },
    approval_flow: {
      type:         curApproval,
      ppk_jabatan:  curAktor.ppk,
      has_tk:       curAktor.has_tk,
      ...(curApproval === 'auto_approve' && {
        _note: 'Langsung approved — tidak ada review manual',
      }),
      ...(curApproval === 'tk_assisted_ppk' && {
        _note: 'TK hanya bisa screening & rekomendasi. PPK yang approve.',
      }),
    },
    sepakat_flow: curApproval === 'auto_approve' ? null : {
      initiated_by: sepakatBy,
    },
    _meta: {
      generated_at: new Date().toISOString(),
      cms_version:  '0.4',
    },
  };
}

function refreshPJSON() {
  const el = document.getElementById('p-json-out');
  if (!el) return;
  const cfg = buildPConfig();
  el.textContent = JSON.stringify(cfg, (k, v) => v === undefined ? undefined : v, 2);
  renderDeps();
}

/* ── DATA DEPENDENCIES TABLE ── */
function renderDeps() {
  const el = document.getElementById('p-deps-out');
  if (!el || !curAktor) return;

  const deps = [
    {
      field:  'perilaku_kerja.ekspektasi_khusus',
      source: 'Content system / CMS konten terpisah',
      note:   'Bukan dari CMS Pengkin',
    },
    {
      field:  'approval_flow.ppk_jabatan, approval_flow.has_tk',
      source: 'Role & Aktor (CMS ini)',
      note:   'Derived otomatis — tidak perlu diisi ulang di Perencanaan',
    },
  ];

  if (['Guru', 'GPK', 'Guru ASN Swasta'].includes(curAktor.name)) {
    deps.push({
      field:  'Jenjang, Kelas, Mata Pelajaran (pelaksanaan)',
      source: 'DAPODIK',
      note:   'Digunakan di fase Pelaksanaan, bukan Perencanaan',
    });
  }
  if (['Pengawas Sekolah', 'Penilik'].includes(curAktor.name)) {
    deps.push({
      field:  '1_satuan_pendampingan (pelaksanaan)',
      source: 'SIMTENDIK / data binaan',
      note:   'Digunakan di fase Pelaksanaan, bukan Perencanaan',
    });
  }

  el.innerHTML = deps.map(d => `
    <div style="padding:8px 0;border-bottom:1px solid var(--border)">
      <div style="margin-bottom:3px">
        <code style="font-size:11px;background:var(--surface-sub);
                     padding:1px 5px;border-radius:4px;color:var(--text)">${d.field}</code>
      </div>
      <div style="font-size:11px;color:var(--blue-txt);margin-bottom:2px">
        Sumber: ${d.source}
      </div>
      <div style="font-size:11px;color:var(--text-sub)">${d.note}</div>
    </div>`).join('');
}

function copyPJSON() {
  const txt = document.getElementById('p-json-out').textContent;
  navigator.clipboard.writeText(txt).then(() => {
    const btn = document.getElementById('copy-btn');
    btn.textContent = 'Tersalin!';
    setTimeout(() => btn.textContent = 'Salin JSON', 1500);
  }).catch(() => {});
}

/* ── PREVIEW FORM ── */
function renderPreview(role) {
  const hasTT   = ['guru', 'gpk'].includes(role);
  const isPS    = role === 'ps';
  const roleMap = { guru:'Guru', ks:'Kepala Sekolah', ps:'Pengawas Sekolah', gpk:'GPK' };
  const pkLabel = {
    guru: 'Praktik Pembelajaran', ks: 'Kepemimpinan Pembelajaran',
    ps:   'Pendampingan Satuan Pendidikan', gpk: 'Praktik Pembelajaran',
  }[role];
  const apprLbl = {
    guru: 'PPK (Kepala Sekolah) — approve',
    ks:   'TK screening → PPK approve',
    ps:   'Auto approve',
    gpk:  'Auto approve',
  }[role];

  document.getElementById('preview-body').innerHTML = `
    <div class="prev-shell">
      <div class="prev-form">
        <div style="font-size:11px;color:var(--text-sub);margin-bottom:3px">
          Form Perencanaan Kinerja 2026 — ${roleMap[role]}
        </div>
        <div style="font-size:14px;font-weight:600;margin-bottom:14px">{{Nama Pegawai}}</div>

        <div class="prev-sec">Praktik Kinerja</div>
        <label class="prev-chk"><input type="checkbox" checked> ${pkLabel} — Indikator terpilih</label>

        <div class="prev-sec">Perilaku Kerja</div>
        <label class="prev-chk"><input type="checkbox" checked> Berorientasi pelayanan</label>
        <label class="prev-chk"><input type="checkbox"> Akuntabel</label>

        <div class="prev-sec">Pengembangan Kompetensi</div>
        <label class="prev-chk"><input type="checkbox"> Pelatihan mandiri</label>

        ${hasTT ? `
        <div class="prev-sec">Tugas Tambahan</div>
        <div style="padding:7px 10px;background:var(--surface-sub);border-radius:var(--r-md);
                    font-size:11px;color:var(--text-sub)">
          Belum ada — <span style="color:var(--blue);cursor:pointer">+ Tambah</span>
        </div>` : ''}

        ${isPS ? `
        <div class="prev-sec">Dokumen Akuntabilitas</div>
        <div style="padding:7px 10px;background:var(--blue-bg);border-radius:var(--r-md);
                    font-size:11px;color:var(--blue-txt)">
          Dikonfirmasi Tim Kinerja — tidak perlu di-upload
        </div>` : ''}

        <div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border);
                    font-size:11px;color:var(--text-sub)">${apprLbl}</div>
        <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:14px">
          <button class="btn btn-sm">Simpan Draft</button>
          <button class="btn btn-primary btn-sm">Ajukan</button>
        </div>
      </div>
    </div>`;
}

/* ── SCREEN NAVIGATION ── */
const SCREEN_META = {
  'aktor':       { t:'Role & Aktor',               s:'Kelola konfigurasi aktor Pengelolaan Kinerja',         nav:'aktor' },
  'aktor-form':  { t:'Form Aktor',                 s:'Definisikan jabatan, PPK, dan Tim Kinerja',            nav:'aktor' },
  'perencanaan': { t:'Konfigurasi Perencanaan',    s:'Atur komponen dan approval per aktor',                 nav:'perencanaan' },
  'p-detail':    { t:'Konfigurasi Perencanaan',    s:'Toggle komponen, edit indikator, dan alur approval',   nav:'perencanaan' },
  'pelaksanaan': { t:'Konfigurasi Pelaksanaan',    s:'Atur sub-fase dan komponen per aktor',                 nav:'pelaksanaan' },
  'l-detail':    { t:'Konfigurasi Pelaksanaan',    s:'Toggle sub-fase dan penilai',                          nav:'pelaksanaan' },
  'penilaian':   { t:'Konfigurasi Penilaian',      s:'Komponen penilaian akhir per aktor',                   nav:'penilaian' },
  'n-detail':    { t:'Konfigurasi Penilaian',      s:'Review dan toggle komponen penilaian',                 nav:'penilaian' },
  'preview':     { t:'Preview Form',               s:'Tampilan form Perencanaan berdasarkan konfigurasi',    nav:'preview' },
  'success':     { t:'Tersimpan',                  s:'',                                                     nav:'' },
};

function show(id) {
  document.querySelectorAll('.sc').forEach(s => s.classList.remove('active'));
  document.getElementById('sc-' + id).classList.add('active');

  const m = SCREEN_META[id] || { t:'', s:'', nav:'' };
  document.getElementById('tt').innerHTML = m.t;
  document.getElementById('ts').textContent = m.s;
  document.querySelectorAll('.nav-it').forEach(n => {
    n.classList.toggle('active', n.dataset.nav === m.nav);
  });
  document.getElementById('content').scrollTop = 0;
}

function navTo(key, el) {
  document.querySelectorAll('.nav-it').forEach(n => n.classList.remove('active'));
  el.classList.add('active');
  show(key);
}

/* ── INIT ── */
renderAktor();
renderP();
renderL();
renderN();
renderPreview('guru');
curAktor = AKTOR[0];
