// ========== Śnieg na canvas ==========
function startSnow(canvas, count = 120) {
  const ctx = canvas.getContext('2d');
  const flakes = [];
  const resize = () => { canvas.width = canvas.clientWidth; canvas.height = canvas.clientHeight; };
  resize();
  window.addEventListener('resize', resize);
  for (let i = 0; i < count; i++)
    flakes.push({
      x: Math.random(), y: Math.random(),
      r: 0.8 + Math.random() * 2.6,
      v: 0.0004 + Math.random() * 0.0014,
      d: Math.random() * Math.PI * 2,
      wob: 0.004 + Math.random() * 0.014,
    });
  (function frame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const f of flakes) {
      f.y += f.v; f.d += 0.008;
      if (f.y > 1.03) { f.y = -0.03; f.x = Math.random(); }
      ctx.fillStyle = `rgba(255,255,255,${0.35 + f.r / 3.4 * 0.5})`;
      ctx.beginPath();
      ctx.arc((f.x + Math.sin(f.d) * f.wob) * canvas.width, f.y * canvas.height, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(frame);
  })();
}

// ========== Domyślni odbiorcy ==========
const DEFAULT_PEOPLE = [
  { name: 'Anna Kowalska',    email: 'anna.kowalska@student.wsb.pl' },
  { name: 'Piotr Nowak',      email: 'piotr.nowak@student.wsb.pl' },
  { name: 'Kasia Wiśniewska', email: 'kasia.wisniewska@student.wsb.pl' },
  { name: 'Marek Zieliński',  email: 'marek.zielinski@student.wsb.pl' },
  { name: 'Ola Lewandowska',  email: 'ola.lewandowska@student.wsb.pl' },
  { name: 'Tomek Wójcik',     email: 'tomek.wojcik@student.wsb.pl' },
  { name: 'Magda Szymańska',  email: 'magda.szymanska@student.wsb.pl' },
  { name: 'Dr Jan Mazur',     email: 'jan.mazur@wsb.pl' },
];

const CARD_FILE = () => location.pathname.split('/').pop() || 'index.html';
const firstName = full => String(full || '').trim().split(/\s+/)[0] || '';

// Wołacz — żeby kartka mówiła „Cześć, Aniu!", a nie „Cześć, Ania!".
// Nieznane wzorce zostawiamy bez zmian, zamiast ryzykować dziwną formę.
function wolacz(n) {
  if (!n) return '';
  const l = n.toLowerCase();
  const cut = k => n.slice(0, -k);
  // żeńskie
  if (/[lr]ia$/.test(l)) return cut(1) + 'o';     // Julia→Julio, Maria→Mario
  if (/ia$/.test(l))     return cut(1) + 'u';     // Ania→Aniu, Kasia→Kasiu
  if (/a$/.test(l))      return cut(1) + 'o';     // Anna→Anno, Ola→Olo
  // męskie
  if (/ek$/.test(l))     return cut(2) + 'ku';    // Marek→Marku, Tomek→Tomku
  if (/(sz|cz|rz|dz)$/.test(l)) return n + 'u';   // Tomasz→Tomaszu
  if (/[jkgl]$/.test(l)) return n + 'u';          // Maciej→Macieju, Dominik→Dominiku
  if (/eł$/.test(l))     return cut(2) + 'le';    // Paweł→Pawle
  if (/ł$/.test(l))      return cut(1) + 'le';    // Michał→Michale
  if (/r$/.test(l))      return cut(1) + 'rze';   // Piotr→Piotrze
  if (/st$/.test(l))     return cut(2) + 'ście';
  if (/t$/.test(l))      return cut(1) + 'cie';
  if (/d$/.test(l))      return cut(1) + 'dzie';  // Konrad→Konradzie
  if (/[nmbpwfs]$/.test(l)) return n + 'ie';      // Jan→Janie, Adam→Adamie
  return n;
}

// ===================================================================
//  initCard — dwa tryby:
//    • z danymi w adresie (#...)  → widok dla odbiorcy, bez panelu
//    • bez danych                 → edytor dla nadawcy
// ===================================================================
function initCard({ id, defaultTitle, defaultMessage }) {
  const shared = typeof cardFromUrl === 'function' ? cardFromUrl() : null;
  if (shared) return showSharedCard(shared, { defaultTitle, defaultMessage });
  return showEditor({ id, defaultTitle, defaultMessage });
}

// -------------------------------------------------------------------
//  TRYB ODBIORCY
// -------------------------------------------------------------------
function showSharedCard(data, fallback) {
  document.body.classList.add('view');

  const set = (sel, val) => { const el = document.querySelector(sel); if (el) el.textContent = val; };
  set('#titlePreview', data.t || fallback.defaultTitle);
  set('#msgPreview', data.m || fallback.defaultMessage);
  if (data.o) set('.stage .sub', data.o);

  const greet = document.getElementById('greetPreview');
  if (greet && data.n) { greet.textContent = `Cześć, ${data.n}!`; greet.style.display = 'block'; }

  const panel = document.getElementById('panel');
  if (panel) panel.remove();

  // pasek na dole: odtwarzanie kolędy + zachęta do zrobienia własnej kartki
  const bar = document.createElement('div');
  bar.className = 'viewbar';
  const carol = data.c && typeof CAROLS !== 'undefined' && CAROLS[data.c] ? data.c : null;
  bar.innerHTML = `
    ${carol ? `<button class="vbtn" id="playBtn">▶ Włącz kolędę<small>${CAROLS[carol].title}</small></button>` : ''}
    <a class="vbtn ghost" href="index.html">🎄 Zrób własną kartkę</a>`;
  document.body.appendChild(bar);

  if (carol) {
    const btn = document.getElementById('playBtn');
    let on = false;
    btn.onclick = () => {
      on = !on;
      if (on) { playCarol(carol); btn.innerHTML = `⏸ Zatrzymaj<small>${CAROLS[carol].title}</small>`; btn.classList.add('on'); }
      else { stopMusic(); btn.innerHTML = `▶ Włącz kolędę<small>${CAROLS[carol].title}</small>`; btn.classList.remove('on'); }
    };
  }
}

// -------------------------------------------------------------------
//  TRYB NADAWCY (edytor + generowanie linków)
// -------------------------------------------------------------------
function showEditor({ id, defaultTitle, defaultMessage }) {
  const KEY = 'kartki-wsb-people';
  const BASE_KEY = 'kartki-wsb-base';
  let people;
  try { people = JSON.parse(localStorage.getItem(KEY)) || DEFAULT_PEOPLE.slice(); }
  catch { people = DEFAULT_PEOPLE.slice(); }
  if (!Array.isArray(people) || !people.length) people = DEFAULT_PEOPLE.slice();
  people.forEach(p => { if (p.checked === undefined) p.checked = true; });

  let filter = '';

  const panel = document.getElementById('panel');
  panel.innerHTML = `
    <div class="panel-scroll">
      <div class="sect">
        <h2>✏️ Treść kartki</h2>
        <label class="fld">Nagłówek</label>
        <textarea id="cardTitle" spellcheck="false"></textarea>
        <label class="fld" style="margin-top:10px">Życzenia</label>
        <textarea id="msg"></textarea>
        <label class="fld" style="margin-top:10px">Podpis</label>
        <input type="text" id="sender" placeholder="np. Kuba z grupy 3B">
      </div>

      <div class="sect">
        <h2>🎵 Muzyka</h2>
        <div id="musicBox"></div>
      </div>

      <div class="sect">
        <h2>📨 Odbiorcy</h2>
        <div class="search-wrap">
          <input type="search" id="search" placeholder="Szukaj po imieniu lub e-mailu…">
        </div>
        <div class="row">
          <button class="linkbtn" id="all">zaznacz / odznacz widoczne</button>
          <span class="count-pill" id="count"></span>
        </div>
        <ul class="people" id="list"></ul>
        <button class="add-toggle" id="addToggle">+ Dodaj nowego odbiorcę</button>
        <div class="add-form" id="addForm">
          <input type="text" id="newName" placeholder="Imię i nazwisko">
          <input type="email" id="newMail" placeholder="adres@e-mail.pl">
          <div class="btns">
            <button class="ok" id="addOk">Dodaj</button>
            <button class="cancel" id="addCancel">Anuluj</button>
          </div>
        </div>
      </div>
    </div>
    <div class="panel-footer">
      <button class="send" id="gen">🔗 Generuj linki</button>
    </div>
    <div class="toast" id="toast"></div>`;

  const $ = s => panel.querySelector(s);

  // ---------- Podgląd na żywo ----------
  const titleBox = $('#cardTitle'), msgBox = $('#msg'), senderBox = $('#sender');
  const titlePrev = document.getElementById('titlePreview');
  const msgPrev = document.getElementById('msgPreview');
  const subPrev = document.querySelector('.stage .sub');
  const defaultSub = subPrev ? subPrev.textContent : '';
  titleBox.value = defaultTitle;
  msgBox.value = defaultMessage;
  const sync = () => {
    if (titlePrev) titlePrev.textContent = titleBox.value;
    if (msgPrev) msgPrev.textContent = msgBox.value;
    if (subPrev) subPrev.textContent = senderBox.value.trim() || defaultSub;
  };
  [titleBox, msgBox, senderBox].forEach(el => el.addEventListener('input', sync));
  sync();

  // ---------- Muzyka ----------
  if (typeof initMusic === 'function') initMusic($('#musicBox'));

  // ---------- Odbiorcy ----------
  const save = () => localStorage.setItem(KEY, JSON.stringify(people.map(({ name, email }) => ({ name, email }))));
  const visible = () => {
    const q = filter.trim().toLowerCase();
    return people.filter(p => !q || p.name.toLowerCase().includes(q) || p.email.toLowerCase().includes(q));
  };

  function render() {
    const list = $('#list');
    const vis = visible();
    list.innerHTML = '';
    if (!vis.length) {
      list.innerHTML = '<li class="empty">Brak wyników dla tego wyszukiwania</li>';
    } else {
      vis.forEach(p => {
        const li = document.createElement('li');
        li.innerHTML = `<input type="checkbox" ${p.checked ? 'checked' : ''}>
          <div class="info"><div class="name"></div><div class="mail"></div></div>
          <button class="del" title="Usuń z listy">×</button>`;
        li.querySelector('.name').textContent = p.name;
        li.querySelector('.mail').textContent = p.email;
        li.querySelector('input').onchange = e => { p.checked = e.target.checked; count(); };
        li.querySelector('.del').onclick = () => { people = people.filter(x => x !== p); save(); render(); };
        list.appendChild(li);
      });
    }
    count();
  }
  const count = () => { $('#count').textContent = `${people.filter(p => p.checked).length} z ${people.length}`; };

  $('#search').oninput = e => { filter = e.target.value; render(); };
  $('#all').onclick = () => {
    const vis = visible();
    const allOn = vis.length > 0 && vis.every(p => p.checked);
    vis.forEach(p => { p.checked = !allOn; });
    render();
  };

  const form = $('#addForm');
  $('#addToggle').onclick = () => { form.classList.toggle('open'); if (form.classList.contains('open')) $('#newName').focus(); };
  $('#addCancel').onclick = () => { form.classList.remove('open'); $('#newName').value = ''; $('#newMail').value = ''; };
  const addPerson = () => {
    const name = $('#newName').value.trim(), email = $('#newMail').value.trim();
    if (!name) return toast('Podaj imię i nazwisko', true);
    if (!/^\S+@\S+\.\S+$/.test(email)) return toast('Podaj poprawny adres e-mail', true);
    if (people.some(p => p.email.toLowerCase() === email.toLowerCase())) return toast('Ten e-mail jest już na liście', true);
    people.push({ name, email, checked: true });
    $('#newName').value = ''; $('#newMail').value = '';
    form.classList.remove('open');
    filter = ''; $('#search').value = '';
    save(); render();
    toast(`Dodano: ${name}`);
  };
  $('#addOk').onclick = addPerson;
  $('#newMail').onkeydown = e => { if (e.key === 'Enter') addPerson(); };
  $('#newName').onkeydown = e => { if (e.key === 'Enter') $('#newMail').focus(); };

  function toast(text, isErr) {
    const t = $('#toast');
    t.textContent = text;
    t.classList.toggle('err', !!isErr);
    t.classList.add('show');
    clearTimeout(t._tm);
    t._tm = setTimeout(() => t.classList.remove('show'), 3600);
  }

  // ---------- Generowanie linków ----------
  $('#gen').onclick = () => {
    const chosen = people.filter(p => p.checked);
    if (!chosen.length) return toast('Zaznacz przynajmniej jedną osobę!', true);
    openLinks(chosen);
  };

  function cardData(extra) {
    const d = { t: titleBox.value, m: msgBox.value };
    const s = senderBox.value.trim();
    if (s) d.o = s;
    const carol = typeof currentCarolId === 'function' ? currentCarolId() : null;
    if (carol) d.c = carol;
    return Object.assign(d, extra || {});
  }

  function openLinks(chosen) {
    let base = localStorage.getItem(BASE_KEY) || currentBase();
    const file = CARD_FILE();

    const modal = document.createElement('div');
    modal.className = 'modal-bg';
    modal.innerHTML = `
      <div class="modal">
        <div class="modal-head">
          <h2>🔗 Linki do kartki</h2>
          <button class="x" id="mClose" title="Zamknij">×</button>
        </div>
        <div class="modal-body">
          <label class="fld">Adres strony (GitHub Pages)</label>
          <input type="text" id="baseUrl" spellcheck="false">
          <div class="warn" id="baseWarn"></div>

          <div class="common">
            <div>
              <b>Wspólny link</b>
              <small>ten sam dla wszystkich — do wklejenia na Messengera czy WhatsAppa</small>
            </div>
            <button class="minibtn" id="copyCommon">Kopiuj</button>
          </div>

          <label class="fld" style="margin-top:16px">Osobny link dla każdej osoby <span>(kartka wita po imieniu)</span></label>
          <ul class="links" id="linkList"></ul>
        </div>
      </div>`;
    document.body.appendChild(modal);

    const q = s => modal.querySelector(s);
    const baseInput = q('#baseUrl');
    baseInput.value = base;

    const refresh = () => {
      base = baseInput.value.trim();
      localStorage.setItem(BASE_KEY, base);
      q('#baseWarn').innerHTML = isLocalBase(base)
        ? '⚠️ To adres Twojego komputera — odbiorca go nie otworzy. Wpisz tu adres z GitHub Pages, np. <code>https://twoj-login.github.io/kartki-wsb</code>'
        : '';
      q('#baseWarn').style.display = isLocalBase(base) ? 'block' : 'none';

      const list = q('#linkList');
      list.innerHTML = '';
      chosen.forEach(p => {
        const url = buildCardLink(base, file, cardData({ n: wolacz(firstName(p.name)) }));
        const li = document.createElement('li');
        li.innerHTML = `<div class="who"><b></b><small></small></div>
          <button class="minibtn copy">Kopiuj</button>
          <a class="minibtn mail" target="_blank" rel="noopener">Napisz mail</a>`;
        li.querySelector('b').textContent = p.name;
        li.querySelector('small').textContent = p.email;
        li.querySelector('.copy').onclick = e => copy(url, e.target);

        const subject = titleBox.value.replace(/\s*\n\s*/g, ' ').trim() || 'Życzenia świąteczne';
        const body = `Cześć ${wolacz(firstName(p.name))}!\n\nMam dla Ciebie kartkę świąteczną:\n${url}\n\n${senderBox.value.trim() || ''}`;
        li.querySelector('.mail').href =
          `mailto:${encodeURIComponent(p.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        list.appendChild(li);
      });
    };

    const copy = (text, btn) => {
      const done = () => { const o = btn.textContent; btn.textContent = '✓ Skopiowano'; btn.classList.add('ok'); setTimeout(() => { btn.textContent = o; btn.classList.remove('ok'); }, 1600); };
      if (navigator.clipboard && location.protocol !== 'file:') navigator.clipboard.writeText(text).then(done).catch(() => fallback(text, done));
      else fallback(text, done);
    };
    const fallback = (text, done) => {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch { prompt('Skopiuj link ręcznie:', text); }
      ta.remove();
    };

    q('#copyCommon').onclick = e => copy(buildCardLink(base, file, cardData()), e.target);
    baseInput.oninput = refresh;
    q('#mClose').onclick = () => modal.remove();
    modal.onclick = e => { if (e.target === modal) modal.remove(); };
    refresh();
  }

  render();
}
