// Flamenco practice map: four stages of skills, ticked off and saved on this device.
(() => {
  const STAGES = [
    { n: 1, name: 'Foundations', when: 'Roughly months 0–3', tracks: [
      ['Right hand', [
        ['s1-thumb', 'Thumb rest strokes', 'Play through the string and land on the next one up for a full, round bass note. Drill below.'],
        ['s1-index', 'Index-finger strums', 'Down with the nail, up with the flesh, steady with the click.'],
        ['s1-rasg4', 'Slow 4-stroke rasgueado', 'Little, ring, middle, index (e-a-m-i) flicked out one at a time, evenly spaced.'],
      ]],
      ['Left hand and harmony', [
        ['s1-chords', 'Am, G, F, E shapes', "The four chords you'll use most in the E position (por arriba)."],
        ['s1-cadence', 'Andalusian cadence', 'Am – G – F – E, the descending progression at the heart of flamenco.'],
        ['s1-changes', 'Clean changes in time', 'Switch chords on the beat without stopping the strum.'],
      ]],
      ['Compás and palos', [
        ['s1-clap4', 'Count and clap in 4', 'Clap and count 1 to 4 out loud. The base for tangos and rumba.'],
        ['s1-palmas', 'Basic palmas', 'Sordas (muffled, cupped hands) and claras (sharp, fingers on palm).'],
        ['s1-metro', 'Metronome habit', "Every exercise gets a click. Start slow, add 4–5 bpm once it's clean."],
      ]],
      ['Ear and repertoire', [
        ['s1-rumba', 'Rumba strum pattern', 'A driving 4/4 strum with a muted chop. Your first full groove.'],
        ['s1-palos', 'Recognize the main palos', 'Tell soleá, bulerías, alegrías, tangos and seguiriya apart by ear.'],
      ]],
    ]},
    { n: 2, name: 'Core technique', when: 'Roughly months 3–9', tracks: [
      ['Right hand', [
        ['s2-golpe', 'Golpe with strums', 'Tap the top with the ring finger at the same moment as a down-strum.'],
        ['s2-picado', 'Picado i–m, slow and even', 'Alternating index and middle rest strokes on one string, then across scales.'],
        ['s2-arp', 'Arpegio p-i-m-a', 'Thumb, then each finger in turn across the strings, every note the same volume.'],
      ]],
      ['Left hand and harmony', [
        ['s2-medio', 'Por medio chords (Dm, C, B♭, A)', 'The A position, home of seguiriya and soleá por medio.'],
        ['s2-ligados', 'Ligados', 'Hammer-ons and pull-offs for smooth, fast falsetas.'],
        ['s2-barre', 'Barre chords', 'Full and half barres so chord shapes can move up the neck.'],
      ]],
      ['Compás and palos', [
        ['s2-solea', 'Soleá accents: 3, 6, 8, 10, 12', 'The 12-beat cycle at a slow tempo. Clap it, then strum it.'],
        ['s2-tangos', 'Tangos compás', 'The 4-beat tangos pattern with its rasgueado accents and endings.'],
        ['s2-sevillanas', 'Sevillanas (3/4)', 'Short coplas in 3/4. A friendly, clearly structured first piece.'],
      ]],
      ['Ear and repertoire', [
        ['s2-falsetas', 'First soleá falsetas', 'Learn two or three traditional melodic phrases and fit them into the compás.'],
        ['s2-llamadas', 'Llamadas and remates', 'The calls and closing phrases that signal new sections and endings.'],
      ]],
    ]},
    { n: 3, name: 'Expanding', when: 'Roughly months 9–18', tracks: [
      ['Right hand', [
        ['s3-alza', 'Alzapúa (thumb technique)', 'Single thumb notes mixed with down-up thumb strums. Built on the rest stroke.'],
        ['s3-trem', 'Tremolo p-i-a-m-i', "Flamenco's five-note tremolo: a bass note, then four repeated treble notes."],
        ['s3-rasgcont', 'Continuous and triplet rasgueado', 'Unbroken rolls and three-note figures with no gaps between strokes.'],
      ]],
      ['Left hand and harmony', [
        ['s3-phryg', 'Phrygian scale positions', 'E Phrygian in several positions, with and without the raised G♯.'],
        ['s3-capo', 'Capo (cejilla) transposing', "Move your chord positions to suit a singer's key."],
        ['s3-ligruns', 'Faster ligado runs', 'Long slurred passages with every note still clear.'],
      ]],
      ['Compás and palos', [
        ['s3-alegrias', 'Alegrías', "Soleá's 12-beat compás in a bright major key, usually E or A."],
        ['s3-tientos', 'Tientos', 'A slow, heavy 4-beat palo, a close relative of tangos.'],
        ['s3-farruca', 'Farruca or guajiras', 'Farruca is minor and in 4. Guajiras is major, 12-beat, with a Cuban lilt.'],
      ]],
      ['Ear and repertoire', [
        ['s3-solo', 'Build a solo: falseta, compás, falseta', 'String falsetas together with compás sections and a clear ending.'],
        ['s3-cante', 'Play along with cante recordings', 'Follow a singer: stay quiet under the voice and fill the gaps between lines.'],
      ]],
    ]},
    { n: 4, name: 'Fluency', when: '18 months and beyond', tracks: [
      ['Right hand', [
        ['s4-picado', 'Fast, relaxed picado', 'Speed that comes from small movements and a loose hand, not force.'],
        ['s4-alza', 'Alzapúa at bulerías speed', 'Clean alzapúa patterns inside a fast 12-beat compás.'],
        ['s4-trem', 'Sustained tremolo', 'Long, even tremolo passages, as in granaína or rondeña pieces.'],
      ]],
      ['Left hand and harmony', [
        ['s4-keys', 'Por granaína and por taranta', 'The B (granaína) and F♯ (taranta) tonal centers of the free-rhythm palos.'],
        ['s4-rondena', 'Rondeña tuning', 'Drop the 6th string to D and the 3rd to F♯ for the rondeña sound.'],
        ['s4-modern', 'Modern voicings', 'Color tones and open-string clusters in the style of Paco de Lucía and after.'],
      ]],
      ['Compás and palos', [
        ['s4-bulerias', 'Bulerías', 'The fast, playful 12-beat palo, usually felt starting from beat 12.'],
        ['s4-seguiriya', 'Seguiriya (2-2-3-3-2)', 'Five uneven beats across a 12-count. Deep and serious, played por medio.'],
        ['s4-libres', 'Toques libres (free rhythm)', 'Granaína, taranta and malagueña, played without a fixed compás.'],
      ]],
      ['Ear and repertoire', [
        ['s4-acc', 'Accompany singers and dancers', 'Follow their cues, shape the dynamics and lock in with the footwork.'],
        ['s4-compose', 'Compose your own falsetas', 'Phrases in your own voice that still sit inside the compás.'],
        ['s4-improv', 'Improvise in compás', 'Make up rasgueado and falseta ideas on the spot without losing the count.'],
      ]],
    ]},
  ];

  const KEY = 'flamenco-skills';
  const known = new Set(STAGES.flatMap(s => s.tracks.flatMap(([, skills]) => skills.map(k => k[0]))));
  let checked = {};
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '{}');
    for (const id of Object.keys(raw)) if (known.has(id) && raw[id] === true) checked[id] = true;
  } catch {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(checked)); } catch {} };

  const el = id => document.getElementById(id);
  const wrap = el('practiceStages');
  const countIn = stage => stage.tracks.reduce((n, [, skills]) => n + skills.filter(k => checked[k[0]]).length, 0);
  const sizeOf = stage => stage.tracks.reduce((n, [, skills]) => n + skills.length, 0);

  // Open the first stage that still has unticked skills.
  const openStage = (STAGES.find(s => countIn(s) < sizeOf(s)) || STAGES[STAGES.length - 1]).n;

  wrap.innerHTML = STAGES.map(s => `
    <details class="stage" id="stage-${s.n}" ${s.n === openStage ? 'open' : ''}>
      <summary>
        <span class="stage-num">${s.n}</span>
        <span class="stage-title"><b>${s.name}</b><span>${s.when}</span></span>
        <span class="stage-count" data-count="${s.n}"></span>
        <span class="chev" aria-hidden="true">▾</span>
      </summary>
      <div class="stage-body">
        ${s.tracks.map(([track, skills]) => `
          <div class="track">
            <h3>${track}</h3>
            ${skills.map(([id, name, desc]) => `
              <label class="skill">
                <input type="checkbox" id="${id}" data-skill="${id}">
                <span><span class="sk-name">${name}</span><span class="sk-desc">${desc}</span></span>
              </label>`).join('')}
          </div>`).join('')}
      </div>
    </details>`).join('');

  function refresh() {
    let total = 0, all = 0;
    for (const s of STAGES) {
      const done = countIn(s), size = sizeOf(s);
      total += done; all += size;
      wrap.querySelector(`[data-count="${s.n}"]`).textContent = `${done}/${size}`;
      el(`stage-${s.n}`).classList.toggle('complete', done === size);
    }
    el('prDone').textContent = total;
    el('prAll').textContent = all;
    el('prBar').style.width = Math.round(total / all * 100) + '%';
    el('prBarWrap').setAttribute('aria-valuenow', total);
    el('prBarWrap').setAttribute('aria-valuemax', all);
  }

  wrap.querySelectorAll('input[data-skill]').forEach(i => { i.checked = !!checked[i.dataset.skill]; });
  wrap.addEventListener('change', e => {
    const id = e.target.dataset && e.target.dataset.skill;
    if (!id) return;
    if (e.target.checked) checked[id] = true; else delete checked[id];
    save(); refresh();
  });
  refresh();

  // Clearing everything takes two taps, so a stray tap can't wipe months of progress.
  const reset = el('prReset');
  let armed = null;
  reset.onclick = () => {
    if (!armed) {
      reset.textContent = `Tap again to clear all ${Object.keys(checked).length}`;
      reset.classList.add('armed');
      armed = setTimeout(() => { armed = null; reset.textContent = 'Clear all ticks'; reset.classList.remove('armed'); }, 4000);
      return;
    }
    clearTimeout(armed); armed = null;
    reset.textContent = 'Clear all ticks'; reset.classList.remove('armed');
    checked = {}; save();
    wrap.querySelectorAll('input[data-skill]').forEach(i => { i.checked = false; });
    refresh();
  };
})();
