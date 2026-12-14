// ===================================================================
//  Moduł muzyczny: kolędy z domeny publicznej (syntezator Web Audio),
//  pliki z folderu docs/muzyka oraz wgrywanie własnej piosenki.
// ===================================================================

// ---------- Nuty → częstotliwość ----------
const SEMITONE = { C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11 };
function noteFreq(note) {
  if (note === '-') return 0;                       // pauza
  const m = /^([A-G]#?)(\d)$/.exec(note);
  if (!m) return 0;
  const semis = SEMITONE[m[1]] + (+m[2] - 4) * 12 - 9;   // A4 = 440 Hz
  return 440 * Math.pow(2, semis / 12);
}

// ---------- Melodie (tradycyjne kolędy, domena publiczna) ----------
// Format: [nuta, liczba jednostek rytmicznych]
const CAROLS = {
  'cicha-noc': {
    title: 'Cicha noc',
    note: 'kolęda tradycyjna, 1818',
    tempo: 300,          // ms na jednostkę
    melody: [
      ['G4',3],['A4',1],['G4',2],['E4',6],
      ['G4',3],['A4',1],['G4',2],['E4',6],
      ['D5',4],['D5',2],['B4',6],
      ['C5',4],['C5',2],['G4',6],
      ['A4',4],['A4',2],['C5',3],['B4',1],['A4',2],
      ['G4',3],['A4',1],['G4',2],['E4',6],
      ['A4',4],['A4',2],['C5',3],['B4',1],['A4',2],
      ['G4',3],['A4',1],['G4',2],['E4',6],
      ['D5',4],['D5',2],['F5',3],['D5',1],['B4',2],
      ['C5',6],['E5',6],
      ['C5',3],['G4',1],['E4',2],['G4',3],['F4',1],['D4',2],
      ['C4',12],['-',4],
    ],
  },
  'wsrod-nocnej-ciszy': {
    title: 'Wśród nocnej ciszy',
    note: 'kolęda tradycyjna, XVIII w.',
    tempo: 330,
    melody: [
      ['C4',2],['C4',1],['E4',1],['G4',2],['G4',2],
      ['A4',2],['G4',1],['F4',1],['E4',4],
      ['C4',2],['C4',1],['E4',1],['G4',2],['G4',2],
      ['A4',2],['G4',1],['F4',1],['E4',4],
      ['G4',2],['G4',2],['A4',2],['B4',2],
      ['C5',4],['G4',4],
      ['E4',2],['F4',1],['E4',1],['D4',2],['D4',2],
      ['C4',6],['-',3],
    ],
  },
  'lulajze-jezuniu': {
    title: 'Lulajże Jezuniu',
    note: 'kołysanka tradycyjna, XVII w.',
    tempo: 360,
    melody: [
      ['E4',2],['E4',1],['D4',1],['C4',2],['E4',2],
      ['G4',3],['F4',1],['E4',4],
      ['E4',2],['E4',1],['D4',1],['C4',2],['E4',2],
      ['D4',3],['C4',1],['C4',4],
      ['G4',2],['G4',2],['A4',2],['G4',2],
      ['F4',2],['E4',2],['D4',4],
      ['C4',2],['E4',1],['G4',1],['F4',2],['D4',2],
      ['C4',6],['-',3],
    ],
  },
  'o-tannenbaum': {
    title: 'O Tannenbaum',
    note: 'melodia niemiecka, XVI w.',
    tempo: 340,
    melody: [
      ['G3',1],
      ['C4',2],['C4',1],['C4',3],['D4',1],
      ['E4',2],['E4',1],['E4',3],['E4',1],
      ['D4',1],['E4',1],['F4',3],['B3',1],
      ['D4',2],['C4',4],['-',2],
      ['G4',2],['E4',1],['G4',2],['A4',1],
      ['G4',2],['F4',1],['E4',3],['D4',1],
      ['C4',2],['C4',1],['C4',3],['D4',1],
      ['E4',2],['E4',1],['E4',3],['E4',1],
      ['D4',1],['E4',1],['F4',3],['B3',1],
      ['D4',2],['C4',6],['-',3],
    ],
  },
  'jingle-bells': {
    title: 'Jingle Bells',
    note: 'James Pierpont, 1857',
    tempo: 230,
    melody: [
      ['E4',2],['E4',2],['E4',4],
      ['E4',2],['E4',2],['E4',4],
      ['E4',2],['G4',2],['C4',3],['D4',1],['E4',6],['-',2],
      ['F4',2],['F4',2],['F4',3],['F4',1],
      ['F4',2],['E4',2],['E4',2],['E4',1],['E4',1],
      ['E4',2],['D4',2],['D4',2],['E4',2],
      ['D4',4],['G4',4],['-',2],
    ],
  },
  'deck-the-halls': {
    title: 'Deck the Halls',
    note: 'melodia walijska, XVI w.',
    tempo: 250,
    melody: [
      ['C5',3],['B4',1],['A4',2],['G4',2],
      ['F4',2],['G4',2],['A4',2],['F4',2],
      ['G4',2],['A4',1],['B4',1],['C5',2],['A4',2],
      ['G4',2],['F4',2],['G4',4],
      ['C5',3],['B4',1],['A4',2],['G4',2],
      ['F4',2],['G4',2],['A4',2],['F4',2],
      ['G4',2],['A4',1],['B4',1],['C5',2],['A4',2],
      ['G4',2],['F4',2],['F4',4],['-',2],
    ],
  },
};

// ---------- Syntezator (dzwonkowy ton) ----------
let audioCtx = null;
let stopFlag = { v: false };
let activeTimers = [];
let currentAudio = null;   // <audio> dla plików / wgranych piosenek
let onStateChange = null;  // callback do odświeżenia UI
let playingId = null;

function ctx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function playTone(freq, startTime, durSec) {
  if (!freq) return;
  const ac = ctx();
  const gain = ac.createGain();
  gain.connect(ac.destination);

  // obwiednia dzwonka: szybki atak, długie wybrzmienie
  gain.gain.setValueAtTime(0, startTime);
  gain.gain.linearRampToValueAtTime(0.22, startTime + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0008, startTime + durSec * 0.95);

  // ton podstawowy + kwinta i oktawa (ciepłe brzmienie)
  [[1, 1], [2, 0.3], [3, 0.12]].forEach(([mult, amp]) => {
    const osc = ac.createOscillator();
    const g2 = ac.createGain();
    osc.type = 'triangle';
    osc.frequency.value = freq * mult;
    g2.gain.value = amp;
    osc.connect(g2); g2.connect(gain);
    osc.start(startTime);
    osc.stop(startTime + durSec);
  });
}

function playCarol(id) {
  stopMusic();
  const carol = CAROLS[id];
  if (!carol) return;
  stopFlag = { v: false };
  playingId = id;

  const ac = ctx();
  const unit = carol.tempo / 1000;
  let t = ac.currentTime + 0.1;
  let total = 0;

  for (const [note, beats] of carol.melody) {
    const dur = beats * unit;
    playTone(noteFreq(note), t, dur * 1.1);
    t += dur;
    total += dur;
  }

  // zapętlenie
  const loop = setTimeout(() => { if (!stopFlag.v) playCarol(id); }, (total + 0.6) * 1000);
  activeTimers.push(loop);
  if (onStateChange) onStateChange();
}

function playFile(url, id) {
  stopMusic();
  currentAudio = new Audio(url);
  currentAudio.loop = true;
  currentAudio.volume = 0.6;
  currentAudio.play().catch(() => {});
  playingId = id;
  if (onStateChange) onStateChange();
}

// id aktualnie wybranej kolędy (tylko wbudowane — pliki lokalne nie przeniosą się linkiem)
function currentCarolId() {
  return playingId && CAROLS[playingId] ? playingId : null;
}

function stopMusic() {
  stopFlag.v = true;
  activeTimers.forEach(clearTimeout);
  activeTimers = [];
  if (audioCtx) { audioCtx.close(); audioCtx = null; }
  if (currentAudio) { currentAudio.pause(); currentAudio = null; }
  playingId = null;
  if (onStateChange) onStateChange();
}

// ---------- UI sekcji muzycznej ----------
function initMusic(container) {
  const uploaded = [];   // { name, url, id }

  container.innerHTML = `
    <div class="music-list" id="musicList"></div>
    <label class="upload-btn">
      <input type="file" accept="audio/*" id="musicUpload" hidden>
      <span>⬆️ Wgraj własną piosenkę</span>
    </label>
    <p class="music-hint">Możesz też wrzucić pliki .mp3 do folderu <code>docs/muzyka</code></p>`;

  const listEl = container.querySelector('#musicList');

  function render(serverTracks) {
    listEl.innerHTML = '';

    const addRow = (id, title, note, onPlay) => {
      const row = document.createElement('button');
      row.className = 'track' + (playingId === id ? ' playing' : '');
      row.innerHTML = `<span class="ico">${playingId === id ? '⏸' : '▶'}</span>
        <span class="t-info"><span class="t-name"></span><span class="t-note"></span></span>
        ${playingId === id ? '<span class="eq"><i></i><i></i><i></i></span>' : ''}`;
      row.querySelector('.t-name').textContent = title;
      row.querySelector('.t-note').textContent = note;
      row.onclick = () => {
        if (playingId === id) stopMusic();
        else onPlay();
      };
      listEl.appendChild(row);
    };

    Object.entries(CAROLS).forEach(([id, c]) => addRow(id, c.title, c.note, () => playCarol(id)));
    (serverTracks || []).forEach(t => addRow('f:' + t.url, t.name, 'plik z folderu muzyka', () => playFile(t.url, 'f:' + t.url)));
    uploaded.forEach(u => addRow(u.id, u.name, 'Twoja piosenka', () => playFile(u.url, u.id)));
  }

  let serverTracks = [];
  onStateChange = () => render(serverTracks);

  fetch('api/music')
    .then(r => r.json())
    .then(d => { serverTracks = d.tracks || []; render(serverTracks); })
    .catch(() => render([]));
  render([]);

  container.querySelector('#musicUpload').onchange = e => {
    const f = e.target.files[0];
    if (!f) return;
    const id = 'u:' + f.name + Date.now();
    const url = URL.createObjectURL(f);
    uploaded.push({ name: f.name.replace(/\.[^.]+$/, ''), url, id });
    render(serverTracks);
    playFile(url, id);
  };
}
