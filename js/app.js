/**
 * ChartSpin — Main Application Controller
 * Zero-dependency, works offline and via file:// or local HTTP server.
 */
(function () {
  const { loadState, saveState, getSongProgress, recordAnswer, markMastered, getMastery, isDue, resetProgress } =
    window.ChartStorage;
  const Preview = window.ChartPreview;
  const playSfx = (name) => window.ChartAudio.play(name, state.settings.sound);
  let previewToken = 0;

  const YEAR_MIN = 1940;
  const YEAR_MAX = 2026;
  const RING_CIRCUMFERENCE = 2 * Math.PI * 42;

  const state = loadState();
  const ui = {
    view: 'home',
    activePackId: 'uk-christmas',
    mode: 'mixed',
    decade: 'all',
    focus: 'all',
    sessionLength: state.settings.sessionLength || 10,
    hideYears: false,
    studyFilter: 'all',
    studySearch: '',
    expandedCards: new Set(),
    session: null
  };

  /* -------------------- Helpers -------------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function esc(str) {
    return String(str ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function decadeBucket(year) {
    if (year < 1970) return 'vintage';
    if (year < 1980) return '70s';
    if (year < 1990) return '80s';
    if (year < 2000) return '90s';
    if (year < 2010) return '00s';
    return '10s+';
  }

  function decadeLabel(year) {
    if (year < 1950) return '1940s';
    if (year < 1960) return '1950s';
    if (year < 1970) return '1960s';
    if (year < 1980) return '1970s';
    if (year < 1990) return '1980s';
    if (year < 2000) return '1990s';
    if (year < 2010) return '2000s';
    if (year < 2020) return '2010s';
    return '2020s';
  }

  function decadeColor(year) {
    if (year < 1960) return '#5f7a8a';
    if (year < 1970) return '#4f8a8b';
    if (year < 1980) return '#d48d3b';
    if (year < 1990) return '#c83e4d';
    if (year < 2000) return '#8d5ca8';
    if (year < 2010) return '#3a7ca5';
    if (year < 2020) return '#4f9a78';
    return '#d9a75a';
  }

  function activePack() {
    return window.CHART_PACKS.find((p) => p.id === ui.activePackId) || window.CHART_PACKS[0];
  }

  function allSongs() {
    const pack = activePack();
    const base = pack ? pack.songs : [];
    const custom = state.customSongs.filter((s) => !s.packId || s.packId === ui.activePackId);
    return [...base, ...custom];
  }

  function filteredSongs() {
    return allSongs().filter((song) => {
      if (ui.decade !== 'all' && decadeBucket(song.year) !== ui.decade) return false;
      if (ui.focus === 'xmas-no1' && !song.xmasNo1) return false;
      if (ui.focus === 'uk-us-trap' && !song.tags?.includes('uk-us-trap') && !song.altYear) return false;
      if (ui.focus === 'missed') {
        const p = getSongProgress(state, song.id);
        const mastery = getMastery(p);
        if (mastery === 'mastered') return false;
        if (p.attempts > 0 && p.lastResult === 'exact' && !isDue(p)) return false;
      }
      return true;
    });
  }

  function sameYearPeers(song) {
    return allSongs().filter((s) => s.id !== song.id && s.year === song.year);
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  /* -------------------- Theme / Sound / Snow -------------------- */
  function applySettings() {
    document.documentElement.setAttribute('data-theme', state.settings.theme);
    $('#toggle-theme').textContent = state.settings.theme === 'dark' ? '☀️' : '🌙';
    $('#toggle-sound').textContent = state.settings.sound ? '🔊' : '🔇';
    $('#toggle-sound').classList.toggle('active', state.settings.sound);
    $('#toggle-snow').classList.toggle('active', state.settings.snow);
    $('#toggle-autoplay').classList.toggle('active', state.settings.autoPlay !== false);
    document.body.classList.toggle('no-snow', !state.settings.snow);
    Preview.setMuted(!state.settings.sound);
  }

  /* -------------------- View Switching -------------------- */
  function setView(viewName) {
    Preview.stop();
    ui.view = viewName;
    $$('.view').forEach((v) => v.classList.toggle('active', v.id === `view-${viewName}`));
    $$('.nav-tab').forEach((t) => t.classList.toggle('active', t.dataset.view === viewName));
    if (viewName === 'home') renderHome();
    if (viewName === 'study') renderStudy();
    if (viewName === 'packs') renderPacks();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* -------------------- Home Dashboard -------------------- */
  function renderHome() {
    const songs = allSongs();
    const pack = activePack();
    $('#active-pack-eyebrow').textContent = `${pack.icon} Active Pack · ${pack.name}`;

    let mastered = 0;
    let due = 0;
    songs.forEach((s) => {
      const p = getSongProgress(state, s.id);
      if (getMastery(p) === 'mastered') mastered++;
      if (isDue(p)) due++;
    });

    const pct = songs.length ? Math.round((mastered / songs.length) * 100) : 0;
    $('#mastery-pct').textContent = `${pct}%`;
    $('#mastery-ring-fg').style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - pct / 100));
    $('#shelf-summary').textContent = `${mastered} of ${songs.length} songs mastered. Missed years bounce back sooner!`;

    $('#stat-due').textContent = due;
    $('#due-count-btn').textContent = due;
    $('#btn-review-due').disabled = due === 0;

    const acc = state.stats.totalQuestions
      ? `${Math.round((state.stats.totalExact / state.stats.totalQuestions) * 100)}%`
      : '—';
    $('#stat-accuracy').textContent = acc;
    $('#stat-streak').textContent = state.stats.bestStreak;
    $('#stat-sessions').textContent = state.stats.sessionsCompleted;

    const pool = filteredSongs();
    const note = $('#pool-count-note');
    if (ui.mode === 'trivia') {
      const extraCount = pack.extraTrivia?.length || 0;
      note.textContent = `Trivia Blitz ready with ${extraCount} curated chart questions plus dynamic song trivia from ${pool.length} tracks.`;
    } else if (pool.length === 0) {
      note.textContent = 'No songs match those filters yet — widen your Era or Focus filter!';
    } else {
      note.textContent = `Ready with ${pool.length} song${pool.length === 1 ? '' : 's'} in this selection.`;
    }
    $('#btn-start-quiz').disabled = pool.length === 0 && ui.mode !== 'trivia';
  }

  /* -------------------- Question Builders -------------------- */
  function buildYearOptions(song) {
    const options = new Set([song.year]);
    // Sneaky trap: include altYear if within reasonable distance!
    if (song.altYear && Math.abs(song.altYear - song.year) <= 18 && song.altYear !== song.year) {
      options.add(song.altYear);
    }
    const candidateOffsets = shuffle([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5, -6, 6, -7, 7, -8, 8]);
    for (const off of candidateOffsets) {
      if (options.size >= 4) break;
      const y = song.year + off;
      if (y >= YEAR_MIN && y <= YEAR_MAX) options.add(y);
    }
    return shuffle(Array.from(options));
  }

  function buildDynamicTrivia(pool) {
    const questions = [];
    const shuffled = shuffle(pool);
    // Pattern 1: Christmas #1 vs non-#1
    const no1s = shuffled.filter((s) => s.xmasNo1);
    const nonNo1s = shuffled.filter((s) => !s.xmasNo1);
    if (no1s.length >= 1 && nonNo1s.length >= 3) {
      const target = no1s[0];
      const distractors = nonNo1s.slice(0, 3);
      const opts = shuffle([target, ...distractors]);
      questions.push({
        type: 'trivia',
        song: target,
        prompt: `Which of these songs actually claimed the UK Christmas #1 spot?`,
        options: opts.map((s) => `${s.artist} — "${s.title}"`),
        correct: opts.indexOf(target),
        explanation: `"${target.title}" (${target.year}) hit UK Christmas #1. ${target.trivia}`
      });
    }
    // Pattern 2: UK vs US/Original Trap
    const traps = shuffled.filter((s) => s.altYear && s.altYearNote && s.altYear !== s.year);
    if (traps.length >= 1) {
      const t = traps[0];
      const yrs = buildYearOptions(t);
      questions.push({
        type: 'trivia',
        song: t,
        prompt: `Plot twist! What was the UK release year for "${t.title}" by ${t.artist} (distinct from ${t.altYear})?`,
        options: yrs.map(String),
        correct: yrs.indexOf(t.year),
        explanation: `${t.year}! ${t.altYearNote}`
      });
    }
    // Pattern 3: UK Chart Peak
    const peakCandidates = shuffled.filter((s) => s.ukPeak && s.ukPeak >= 2 && s.ukPeak <= 45);
    if (peakCandidates.length >= 1) {
      const pSong = peakCandidates[0];
      const peaks = new Set([pSong.ukPeak]);
      [1, 2, 3, 4, 5, 6, 10, 12, 15, 20].forEach((n) => {
        if (peaks.size < 4 && n !== pSong.ukPeak) peaks.add(n);
      });
      const optNums = shuffle(Array.from(peaks)).slice(0, 4);
      if (!optNums.includes(pSong.ukPeak)) optNums[0] = pSong.ukPeak;
      const finalOpts = shuffle(optNums);
      questions.push({
        type: 'trivia',
        song: pSong,
        prompt: `What is the highest UK Singles Chart position "${pSong.title}" (${pSong.artist}) has reached?`,
        options: finalOpts.map((n) => `#${n}`),
        correct: finalOpts.indexOf(pSong.ukPeak),
        explanation: `It peaked at #${pSong.ukPeak} in the UK (released ${pSong.year}). ${pSong.trivia}`
      });
    }
    return questions;
  }

  function prioritizeQueue(songs, count) {
    // Due & weaker songs float earlier, with healthy randomness
    const scored = songs.map((s) => {
      const p = getSongProgress(state, s.id);
      let weight = Math.random() * 2;
      if (isDue(p)) weight += 3;
      if (p.attempts > 0 && p.lastResult === 'miss') weight += 3.5;
      if (p.attempts === 0) weight += 1.5;
      return { song: s, weight };
    });
    scored.sort((a, b) => b.weight - a.weight);
    return scored.slice(0, Math.min(count, scored.length)).map((x) => x.song);
  }

  function buildSession({ mode, pool, length, customSongsList = null }) {
    const sourcePool = customSongsList ? customSongsList : pool;
    const targetLen = Math.min(length, Math.max(sourcePool.length, mode === 'trivia' ? length : 0));
    const orderedSongs = customSongsList ? shuffle(customSongsList) : prioritizeQueue(sourcePool, Math.max(targetLen, 8));
    const pack = activePack();
    const extraTrivia = shuffle(pack.extraTrivia || []);
    const dynamicTrivia = buildDynamicTrivia(sourcePool);
    const triviaBank = shuffle([...extraTrivia, ...dynamicTrivia]);
    let triviaIdx = 0;

    const questions = [];
    for (let i = 0; i < targetLen; i++) {
      let qType = mode;
      if (mode === 'mixed') {
        const cycle = ['slider', 'choice', 'duel', 'slider', 'trivia'];
        qType = cycle[i % cycle.length];
        if (qType === 'duel' && sourcePool.length < 2) qType = 'choice';
        if (qType === 'trivia' && triviaIdx >= triviaBank.length) qType = 'slider';
      }

      if (qType === 'trivia') {
        if (triviaIdx < triviaBank.length) {
          const tq = triviaBank[triviaIdx++];
          questions.push({ type: 'trivia', ...tq, answered: false, hintShown: false });
          continue;
        }
        qType = 'choice';
      }

      const song = orderedSongs[i % orderedSongs.length];
      if (!song) break;

      if (qType === 'duel' && sourcePool.length >= 2) {
        // Pick an interesting opponent (close in time, or occasionally same year!)
        const others = sourcePool.filter((s) => s.id !== song.id);
        const closePeers = others.filter((s) => Math.abs(s.year - song.year) <= 8);
        const oppPool = closePeers.length >= 2 && Math.random() < 0.72 ? closePeers : others;
        const opponent = oppPool[Math.floor(Math.random() * oppPool.length)];
        const pair = Math.random() < 0.5 ? [song, opponent] : [opponent, song];
        questions.push({
          type: 'duel',
          songs: pair,
          song: song,
          answered: false,
          hintShown: false
        });
      } else if (qType === 'choice') {
        const options = buildYearOptions(song);
        questions.push({
          type: 'choice',
          song,
          options,
          answered: false,
          hintShown: false
        });
      } else {
        questions.push({
          type: 'slider',
          song,
          guess: 1985,
          answered: false,
          hintShown: false
        });
      }
    }

    return {
      mode,
      questions,
      index: 0,
      exact: 0,
      close: 0,
      misses: [],
      totalError: 0,
      errorCount: 0,
      streak: 0,
      bestSessionStreak: 0
    };
  }

  function startQuiz(options = {}) {
    const mode = options.mode || ui.mode;
    const pool = options.customList || filteredSongs();
    const length = options.length || ui.sessionLength;

    if (pool.length === 0 && mode !== 'trivia') {
      showToast('No songs match your filters yet!');
      return;
    }

    ui.session = buildSession({
      mode,
      pool: pool.length ? pool : allSongs(),
      length,
      customSongsList: options.customList || null
    });
    if (!ui.session.questions.length) {
      showToast('Could not build questions — check your pack!');
      return;
    }
    setView('quiz');
    renderQuestion();
  }

  /* -------------------- Audio Preview Helpers -------------------- */
  function fmtSec(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    return `0:${String(s).padStart(2, '0')}`;
  }

  function previewBarHTML(song) {
    const yt = Preview.ytMusicUrl(song);
    const snap = Preview.getState();
    const isPlayingThis = snap.activeId === song.id && snap.playing;
    return `
      <div class="preview-bar ${isPlayingThis ? 'is-playing' : ''}" id="preview-bar" data-song-id="${esc(song.id)}">
        <button type="button" class="preview-play-btn" id="preview-play-btn" aria-label="Play 30 second preview" disabled>
          ${isPlayingThis ? '⏸' : '▶'}
        </button>
        <div class="preview-meta">
          <div class="preview-status-row">
            <span class="preview-status-left" id="preview-status">
              <span class="eq-bars" aria-hidden="true"><span></span><span></span><span></span></span>
              <span id="preview-label">Loading 30s preview…</span>
            </span>
            <span class="preview-time" id="preview-time">0:00 / 0:30</span>
          </div>
          <div class="preview-scrub" id="preview-scrub" role="slider" aria-label="Preview progress" tabindex="0">
            <div class="preview-scrub-fill" id="preview-scrub-fill"></div>
          </div>
        </div>
        <a class="yt-link" href="${esc(yt)}" target="_blank" rel="noopener noreferrer" title="Open full track on YouTube Music">
          YT Music ↗
        </a>
      </div>
    `;
  }

  function sleeveArtHTML(song, revealed) {
    if (!revealed || !song) return '';
    const cached = Preview.getCached(song.id);
    if (cached?.artworkUrl) {
      return `<img class="sleeve-art" src="${esc(cached.artworkUrl)}" alt="" loading="lazy" />`;
    }
    return '';
  }

  function hasCachedArt(song, revealed) {
    return Boolean(revealed && song && Preview.getCached(song.id)?.artworkUrl);
  }

  function prefetchNextQuestion() {
    const s = ui.session;
    if (!s) return;
    const nextQ = s.questions[s.index + 1];
    if (!nextQ) return;
    if (nextQ.song) Preview.fetchPreview(nextQ.song).catch(() => {});
    if (nextQ.songs) nextQ.songs.forEach((sg) => Preview.fetchPreview(sg).catch(() => {}));
  }

  function attachQuizPreview(song, { autoPlay = false, revealArt = false } = {}) {
    const myToken = ++previewToken;
    const bar = $('#preview-bar');
    const playBtn = $('#preview-play-btn');
    const label = $('#preview-label');
    const scrub = $('#preview-scrub');
    if (!song) return;

    const applyArtwork = (url) => {
      if (!revealArt || !url) return;
      const sleeve = $('.vinyl-sleeve');
      if (!sleeve) return;
      let img = $('.sleeve-art', sleeve);
      if (!img) {
        img = document.createElement('img');
        img.className = 'sleeve-art';
        img.alt = '';
        sleeve.prepend(img);
      }
      if (img.src !== url) img.src = url;
      sleeve.classList.add('has-art');
    };

    const setUI = (text, disabled = false) => {
      if (myToken !== previewToken) return;
      if (label) label.textContent = text;
      if (playBtn) playBtn.disabled = disabled;
    };

    if (scrub) {
      scrub.addEventListener('click', (e) => {
        const rect = scrub.getBoundingClientRect();
        const frac = (e.clientX - rect.left) / Math.max(1, rect.width);
        Preview.seek(frac);
      });
    }

    Preview.fetchPreview(song).then(async (data) => {
      if (myToken !== previewToken) return;
      if (!data.found || !data.previewUrl) {
        setUI('Preview unavailable — open YT Music ↗', true);
        return;
      }

      if (revealArt && data.artworkUrl) applyArtwork(data.artworkUrl);

      if (playBtn) {
        playBtn.disabled = false;
        playBtn.onclick = async () => {
          const res = await Preview.playUrl(song.id, data.previewUrl);
          if (res === 'playing') setUI('Playing 30s preview');
          else if (res === 'paused') setUI('Paused · Tap to resume');
          else if (res === 'blocked') setUI('Tap ▶ to play preview');
        };
      }

      const snap = Preview.getState();
      if (snap.activeId === song.id && snap.playing) {
        setUI('Playing 30s preview');
        return;
      }

      if (autoPlay && state.settings.autoPlay !== false && state.settings.sound) {
        const res = await Preview.playUrl(song.id, data.previewUrl);
        if (myToken !== previewToken) return;
        if (res === 'playing') setUI('Playing 30s preview');
        else if (res === 'blocked') setUI('Tap ▶ to play (auto-play blocked)');
      } else {
        setUI('30s preview ready · Press P');
      }
    });

    if (revealArt) {
      const cached = Preview.getCached(song.id);
      if (cached?.artworkUrl) applyArtwork(cached.artworkUrl);
    }

    if (bar) {
      const snap = Preview.getState();
      if (snap.activeId === song.id && snap.playing) {
        bar.classList.add('is-playing');
      }
    }
  }

  function attachDuelPreviews(pair) {
    const myToken = ++previewToken;
    pair.forEach((song, idx) => {
      const btn = $(`[data-duel-clip="${idx}"]`);
      if (!btn) return;
      Preview.fetchPreview(song).then((data) => {
        if (myToken !== previewToken) return;
        if (!data.found || !data.previewUrl) {
          btn.disabled = false;
          btn.textContent = 'YT Music ↗';
          btn.onclick = (e) => {
            e.stopPropagation();
            window.open(Preview.ytMusicUrl(song), '_blank', 'noopener,noreferrer');
          };
          return;
        }
        btn.disabled = false;
        btn.onclick = async (e) => {
          e.stopPropagation();
          await Preview.playUrl(song.id, data.previewUrl);
        };
      });
    });
  }

  // Keep all active preview UI elements synced with the shared <audio> element
  Preview.subscribe((snap) => {
    const bar = $('#preview-bar');
    if (bar && bar.dataset.songId) {
      const isMine = snap.activeId === bar.dataset.songId;
      bar.classList.toggle('is-playing', isMine && snap.playing);
      const btn = $('#preview-play-btn');
      if (btn && !btn.disabled) btn.textContent = isMine && snap.playing ? '⏸' : '▶';
      const fill = $('#preview-scrub-fill');
      const time = $('#preview-time');
      if (fill && isMine) fill.style.width = `${Math.min(100, (snap.currentTime / snap.duration) * 100)}%`;
      if (time && isMine) time.textContent = `${fmtSec(snap.currentTime)} / ${fmtSec(snap.duration)}`;
      if (fill && !isMine) fill.style.width = '0%';
    }
    $$('[data-clip-id]').forEach((btn) => {
      const isMine = snap.activeId === btn.dataset.clipId && snap.playing;
      btn.classList.toggle('playing', isMine);
      btn.textContent = isMine ? '⏸ Stop' : '▶ Clip';
    });
  });

  /* -------------------- Quiz Rendering -------------------- */
  function renderRevealHTML(q, result) {
    const { verdict, tier, badgeText, body, song, absError } = result;
    const peers = song ? sameYearPeers(song) : [];
    return `
      <div class="reveal-panel ${tier}">
        <div class="reveal-headline">
          <div class="reveal-verdict">${verdict}</div>
          <div class="reveal-badges">
            ${badgeText ? `<span class="badge ${tier === 'exact' ? 'badge-sage' : tier === 'close' ? 'badge-amber' : 'badge-cranberry'}">${esc(badgeText)}</span>` : ''}
            ${song?.ukPeak ? `<span class="badge badge-gold">UK Peak #${song.ukPeak}</span>` : ''}
            ${song?.xmasNo1 ? `<span class="badge badge-cranberry">🎄 Xmas #1${song.xmasNo1Year ? ` (${esc(song.xmasNo1Year)})` : ` (${song.year})`}</span>` : ''}
            ${typeof absError === 'number' && absError > 0 ? `<span class="badge badge-muted">Off by ${absError} yr${absError === 1 ? '' : 's'}</span>` : ''}
          </div>
        </div>
        <p class="reveal-text">${esc(body)}</p>
        ${song?.altYear && song?.altYearNote ? `<p class="alt-year-note">⚠️ Release note: ${esc(song.altYearNote)}</p>` : ''}
        ${song?.memoryHook ? `<div class="memory-hook"><strong>Memory hook:</strong> ${esc(song.memoryHook)}</div>` : ''}
        ${
          peers.length
            ? `<div class="peers-row">
                <span>Also ${song.year}:</span>
                ${peers
                  .slice(0, 4)
                  .map((p) => `<span class="badge badge-muted">${esc(p.artist)} — ${esc(p.title)}</span>`)
                  .join('')}
              </div>`
            : ''
        }
      </div>
    `;
  }

  function renderQuestion() {
    const s = ui.session;
    const q = s.questions[s.index];
    const total = s.questions.length;

    $('#quiz-counter').textContent = `Question ${s.index + 1} / ${total}`;
    $('#quiz-score-live').textContent = `Exact: ${s.exact} · Streak: ${s.streak}`;
    $('#quiz-progress-fill').style.width = `${((s.index + (q.answered ? 1 : 0.25)) / total) * 100}%`;

    const container = $('#quiz-stage-container');
    const modeLabel = {
      slider: '🎚️ Pin the UK Release Year',
      choice: '🎯 Year Sprint',
      duel: '⚖️ Earlier or Later?',
      trivia: '🏆 Chart Trivia'
    }[q.type];

    const discColor = q.song ? decadeColor(q.song.year) : '#c83e4d';

    if (q.type === 'slider') {
      const pctOf = (y) => ((y - YEAR_MIN) / (YEAR_MAX - YEAR_MIN)) * 100;
      const showArt = hasCachedArt(q.song, q.answered);
      const cmpHTML = q.answered
        ? (() => {
            const left = Math.min(pctOf(q.guess), pctOf(q.song.year));
            const width = Math.max(0.8, Math.abs(pctOf(q.guess) - pctOf(q.song.year)));
            return `
              <div class="cmp-wrap-pad">
                <div class="comparison-bar">
                  <div class="cmp-span" style="left:${left}%;width:${width}%;"></div>
                  <div class="cmp-marker guess" style="left:${pctOf(q.guess)}%;">You: ${q.guess}</div>
                  <div class="cmp-marker actual" style="left:${pctOf(q.song.year)}%;">UK: ${q.song.year}</div>
                </div>
              </div>`;
          })()
        : '';

      container.innerHTML = `
        <article class="quiz-card ${q.answered ? 'revealed' : ''}" style="--disc-color:${discColor};">
          <div class="quiz-card-head">
            <span class="badge badge-gold">${modeLabel}</span>
            ${!q.answered && q.song.hint ? `<button type="button" class="btn btn-ghost btn-sm" id="btn-hint">💡 Hint <kbd>H</kbd></button>` : ''}
          </div>
          <div class="song-hero">
            <div class="vinyl-wrap">
              <div class="vinyl-sleeve ${showArt ? 'has-art' : ''}">
                ${sleeveArtHTML(q.song, q.answered)}
                <span class="sleeve-year">${q.answered ? q.song.year : '????'}</span>
                <span class="sleeve-sub">${q.answered ? decadeLabel(q.song.year) : 'UK Single'}</span>
              </div>
              <div class="vinyl-disc"></div>
            </div>
            <div class="song-info">
              <h2 class="song-title">${esc(q.song.title)}</h2>
              <p class="song-artist">${esc(q.song.artist)}</p>
            </div>
          </div>
          ${previewBarHTML(q.song)}
          ${q.hintShown && q.song.hint ? `<div class="hint-box"><span>💡</span><span>${esc(q.song.hint)}</span></div>` : ''}
          <div class="slider-stage">
            <div class="slider-readout">
              <div class="guess-year-wrap">
                <input type="number" class="year-input" id="year-number" min="${YEAR_MIN}" max="${YEAR_MAX}" value="${q.guess}" ${q.answered ? 'disabled' : ''} aria-label="Guess UK release year" />
                <div>
                  <div class="decade-tag" id="slider-decade">${decadeLabel(q.guess)}</div>
                  <div class="kbd-hint"><kbd>←</kbd><kbd>→</kbd> ±1 yr · <kbd>Shift</kbd> ±5</div>
                </div>
              </div>
              <div class="nudge-row">
                <button type="button" class="chip" data-nudge="-5" ${q.answered ? 'disabled' : ''}>−5</button>
                <button type="button" class="chip" data-nudge="-1" ${q.answered ? 'disabled' : ''}>−1</button>
                <button type="button" class="chip" data-nudge="1" ${q.answered ? 'disabled' : ''}>+1</button>
                <button type="button" class="chip" data-nudge="5" ${q.answered ? 'disabled' : ''}>+5</button>
              </div>
            </div>
            <input type="range" class="year-slider" id="year-slider" min="${YEAR_MIN}" max="${YEAR_MAX}" value="${q.guess}" ${q.answered ? 'disabled' : ''} aria-label="Year timeline slider" />
            <div class="slider-ticks">
              <span>1940</span><span>1955</span><span>1970</span><span>1985</span><span>2000</span><span>2015</span><span>2026</span>
            </div>
            ${cmpHTML}
          </div>
          <div class="quiz-actions">
            <span class="kbd-hint">${q.answered ? 'Press <kbd>Enter</kbd> for next' : 'Press <kbd>Enter</kbd> to lock in your year'}</span>
            ${
              q.answered
                ? `<button type="button" class="btn btn-primary" id="btn-next">${s.index === total - 1 ? 'See Summary →' : 'Next Question →'}</button>`
                : `<button type="button" class="btn btn-primary" id="btn-submit-slider">Lock In ${q.guess}</button>`
            }
          </div>
          ${q.answered ? renderRevealHTML(q, q.result) : ''}
        </article>
      `;

      if (!q.answered) {
        const slider = $('#year-slider');
        const num = $('#year-number');
        const lockBtn = $('#btn-submit-slider');
        const sync = (val) => {
          const clamped = Math.max(YEAR_MIN, Math.min(YEAR_MAX, parseInt(val, 10) || 1985));
          q.guess = clamped;
          slider.value = clamped;
          num.value = clamped;
          $('#slider-decade').textContent = decadeLabel(clamped);
          lockBtn.textContent = `Lock In ${clamped}`;
        };
        slider.addEventListener('input', (e) => {
          sync(e.target.value);
          playSfx('tick');
        });
        num.addEventListener('input', (e) => {
          if (e.target.value.length === 4) sync(e.target.value);
        });
        num.addEventListener('change', (e) => sync(e.target.value));
        $$('[data-nudge]').forEach((b) =>
          b.addEventListener('click', () => {
            sync(q.guess + parseInt(b.dataset.nudge, 10));
            playSfx('tick');
          })
        );
        lockBtn.addEventListener('click', submitSlider);
        const hintBtn = $('#btn-hint');
        if (hintBtn) hintBtn.addEventListener('click', revealHint);
      } else {
        $('#btn-next').addEventListener('click', nextQuestion);
      }
      attachQuizPreview(q.song, { autoPlay: !q.answered && !q.hintShown, revealArt: q.answered });
      prefetchNextQuestion();
      return;
    }

    if (q.type === 'choice') {
      const showArt = hasCachedArt(q.song, q.answered);
      container.innerHTML = `
        <article class="quiz-card ${q.answered ? 'revealed' : ''}" style="--disc-color:${discColor};">
          <div class="quiz-card-head">
            <span class="badge badge-gold">${modeLabel}</span>
            ${!q.answered && q.song.hint ? `<button type="button" class="btn btn-ghost btn-sm" id="btn-hint">💡 Hint <kbd>H</kbd></button>` : ''}
          </div>
          <div class="song-hero">
            <div class="vinyl-wrap">
              <div class="vinyl-sleeve ${showArt ? 'has-art' : ''}">
                ${sleeveArtHTML(q.song, q.answered)}
                <span class="sleeve-year">${q.answered ? q.song.year : '????'}</span>
                <span class="sleeve-sub">${q.answered ? decadeLabel(q.song.year) : 'UK Single'}</span>
              </div>
              <div class="vinyl-disc"></div>
            </div>
            <div class="song-info">
              <h2 class="song-title">${esc(q.song.title)}</h2>
              <p class="song-artist">${esc(q.song.artist)}</p>
            </div>
          </div>
          ${previewBarHTML(q.song)}
          ${q.hintShown && q.song.hint ? `<div class="hint-box"><span>💡</span><span>${esc(q.song.hint)}</span></div>` : ''}
          <div class="options-grid">
            ${q.options
              .map((yr, idx) => {
                let cls = 'option-btn year-opt';
                if (q.answered) {
                  if (yr === q.song.year) cls += ' correct';
                  else if (yr === q.picked) cls += ' wrong';
                  else cls += ' dimmed';
                }
                return `<button type="button" class="${cls}" data-opt="${yr}" ${q.answered ? 'disabled' : ''}>
                  <span class="option-key">${idx + 1}</span>
                  <span>${yr}</span>
                </button>`;
              })
              .join('')}
          </div>
          <div class="quiz-actions">
            <span class="kbd-hint">${q.answered ? 'Press <kbd>Enter</kbd> for next' : 'Keys <kbd>1</kbd>–<kbd>4</kbd> to answer'}</span>
            ${q.answered ? `<button type="button" class="btn btn-primary" id="btn-next">${s.index === total - 1 ? 'See Summary →' : 'Next Question →'}</button>` : ''}
          </div>
          ${q.answered ? renderRevealHTML(q, q.result) : ''}
        </article>
      `;
      if (!q.answered) {
        $$('[data-opt]').forEach((b) => b.addEventListener('click', () => submitChoice(parseInt(b.dataset.opt, 10))));
        const hintBtn = $('#btn-hint');
        if (hintBtn) hintBtn.addEventListener('click', revealHint);
      } else {
        $('#btn-next').addEventListener('click', nextQuestion);
      }
      attachQuizPreview(q.song, { autoPlay: !q.answered && !q.hintShown, revealArt: q.answered });
      prefetchNextQuestion();
      return;
    }

    if (q.type === 'duel') {
      const [a, b] = q.songs;
      const clsFor = (which) => {
        if (!q.answered) return 'duel-card';
        const correctPick = a.year < b.year ? 'left' : b.year < a.year ? 'right' : 'same';
        if (which === correctPick) return 'duel-card correct';
        if (which === q.picked) return 'duel-card wrong';
        return 'duel-card';
      };

      container.innerHTML = `
        <article class="quiz-card ${q.answered ? 'revealed' : ''}">
          <div class="quiz-card-head">
            <span class="badge badge-gold">${modeLabel}</span>
            <span class="badge badge-muted">UK Release Date</span>
          </div>
          <h2 class="duel-prompt">Which song was released <em>earlier</em> in the UK?</h2>
          <div class="duel-grid">
            <div class="duel-slot">
              <button type="button" class="${clsFor('left')}" data-duel="left" ${q.answered ? 'disabled' : ''}>
                <span class="option-key">1</span>
                <span class="duel-title">${esc(a.title)}</span>
                <span class="duel-artist">${esc(a.artist)}</span>
                <span class="duel-year">${q.answered ? a.year : '????'}</span>
              </button>
              <button type="button" class="duel-clip-btn" data-duel-clip="0" data-clip-id="${esc(a.id)}" disabled>▶ Clip</button>
            </div>
            <div class="duel-slot">
              <button type="button" class="${clsFor('right')}" data-duel="right" ${q.answered ? 'disabled' : ''}>
                <span class="option-key">2</span>
                <span class="duel-title">${esc(b.title)}</span>
                <span class="duel-artist">${esc(b.artist)}</span>
                <span class="duel-year">${q.answered ? b.year : '????'}</span>
              </button>
              <button type="button" class="duel-clip-btn" data-duel-clip="1" data-clip-id="${esc(b.id)}" disabled>▶ Clip</button>
            </div>
          </div>
          <div class="duel-same-row">
            <button type="button" class="btn btn-ghost btn-sm ${
              q.answered ? (a.year === b.year ? 'badge-sage' : q.picked === 'same' ? 'badge-cranberry' : '') : ''
            }" data-duel="same" ${q.answered ? 'disabled' : ''}>
              🤝 Same Year! <kbd>3</kbd>
            </button>
          </div>
          <div class="quiz-actions">
            <span class="kbd-hint">${q.answered ? 'Press <kbd>Enter</kbd> for next' : 'Keys <kbd>1</kbd> Left · <kbd>2</kbd> Right · <kbd>3</kbd> Same'}</span>
            ${q.answered ? `<button type="button" class="btn btn-primary" id="btn-next">${s.index === total - 1 ? 'See Summary →' : 'Next Question →'}</button>` : ''}
          </div>
          ${q.answered ? renderRevealHTML(q, q.result) : ''}
        </article>
      `;
      if (!q.answered) {
        $$('[data-duel]').forEach((btn) => btn.addEventListener('click', () => submitDuel(btn.dataset.duel)));
      } else {
        $('#btn-next').addEventListener('click', nextQuestion);
      }
      attachDuelPreviews(q.songs);
      prefetchNextQuestion();
      return;
    }

    if (q.type === 'trivia') {
      container.innerHTML = `
        <article class="quiz-card ${q.answered ? 'revealed' : ''}">
          <div class="quiz-card-head">
            <span class="badge badge-gold">${modeLabel}</span>
            <span class="badge badge-muted">UK Chart Knowledge</span>
          </div>
          <h2 class="song-title" style="font-size:clamp(1.3rem,2.7vw,1.75rem);margin-bottom:1.25rem;line-height:1.28;">${esc(q.prompt)}</h2>
          <div class="options-grid" style="grid-template-columns:1fr;">
            ${q.options
              .map((opt, idx) => {
                let cls = 'option-btn';
                if (q.answered) {
                  if (idx === q.correct) cls += ' correct';
                  else if (idx === q.picked) cls += ' wrong';
                  else cls += ' dimmed';
                }
                return `<button type="button" class="${cls}" data-triv="${idx}" ${q.answered ? 'disabled' : ''}>
                  <span class="option-key">${idx + 1}</span>
                  <span>${esc(opt)}</span>
                </button>`;
              })
              .join('')}
          </div>
          <div class="quiz-actions">
            <span class="kbd-hint">${q.answered ? 'Press <kbd>Enter</kbd> for next' : 'Keys <kbd>1</kbd>–<kbd>4</kbd> to answer'}</span>
            ${q.answered ? `<button type="button" class="btn btn-primary" id="btn-next">${s.index === total - 1 ? 'See Summary →' : 'Next Question →'}</button>` : ''}
          </div>
          ${q.answered && q.song ? previewBarHTML(q.song) : ''}
          ${q.answered ? renderRevealHTML(q, q.result) : ''}
        </article>
      `;
      if (!q.answered) {
        $$('[data-triv]').forEach((b) => b.addEventListener('click', () => submitTrivia(parseInt(b.dataset.triv, 10))));
      } else {
        $('#btn-next').addEventListener('click', nextQuestion);
        if (q.song) attachQuizPreview(q.song, { autoPlay: false, revealArt: false });
      }
      prefetchNextQuestion();
    }
  }

  function revealHint() {
    const q = ui.session?.questions[ui.session.index];
    if (!q || q.answered || q.hintShown) return;
    q.hintShown = true;
    playSfx('tick');
    renderQuestion();
  }

  function recordSessionOutcome({ exact, close, absError, song }) {
    const s = ui.session;
    if (typeof absError === 'number') {
      s.totalError += absError;
      s.errorCount += 1;
    }
    if (exact) {
      s.exact += 1;
      s.streak += 1;
      if (s.streak > s.bestSessionStreak) s.bestSessionStreak = s.streak;
      playSfx('exact');
    } else if (close) {
      s.close += 1;
      playSfx('close');
    } else {
      s.streak = 0;
      if (song) s.misses.push(song);
      playSfx('miss');
    }
  }

  function submitSlider() {
    const q = ui.session.questions[ui.session.index];
    if (q.answered) return;
    const diff = Math.abs(q.guess - q.song.year);
    const exact = diff === 0;
    const close = diff > 0 && diff <= 2;
    const quality = exact ? 5 : close ? 3 : 1;
    q.answered = true;
    q.result = {
      tier: exact ? 'exact' : close ? 'close' : 'miss',
      verdict: exact
        ? `Spot on! ${q.song.year} 🎯`
        : close
        ? `So close! It was ${q.song.year}`
        : `Not quite — UK release was ${q.song.year}`,
      badgeText: exact ? 'Exact Year!' : close ? 'Within 2 yrs' : 'Keep Drilling',
      body: q.song.trivia || `${q.song.title} was released in the UK in ${q.song.year}.`,
      song: q.song,
      absError: diff
    };
    recordAnswer(state, q.song.id, { quality, absError: diff, exact, close });
    recordSessionOutcome({ exact, close, absError: diff, song: q.song });
    renderQuestion();
  }

  function submitChoice(pickedYear) {
    const q = ui.session.questions[ui.session.index];
    if (q.answered) return;
    q.picked = pickedYear;
    q.answered = true;
    const diff = Math.abs(pickedYear - q.song.year);
    const exact = diff === 0;
    const close = !exact && diff <= 2;
    const quality = exact ? 5 : close ? 3 : 1;
    q.result = {
      tier: exact ? 'exact' : close ? 'close' : 'miss',
      verdict: exact ? `Nailed it! ${q.song.year} ✨` : `Good try — it was ${q.song.year}`,
      badgeText: exact ? 'Exact Match' : close ? 'Almost!' : 'Missed',
      body: q.song.trivia || `${q.song.title} was released in the UK in ${q.song.year}.`,
      song: q.song,
      absError: diff
    };
    recordAnswer(state, q.song.id, { quality, absError: diff, exact, close });
    recordSessionOutcome({ exact, close, absError: diff, song: q.song });
    renderQuestion();
  }

  function submitDuel(choice) {
    const q = ui.session.questions[ui.session.index];
    if (q.answered) return;
    const [a, b] = q.songs;
    const correctPick = a.year < b.year ? 'left' : b.year < a.year ? 'right' : 'same';
    const exact = choice === correctPick;
    q.picked = choice;
    q.answered = true;
    const gap = Math.abs(a.year - b.year);
    const summaryText =
      gap === 0
        ? `Both dropped in the exact same year: ${a.year}! ${a.title} & ${b.title} share a festive birthday.`
        : `"${a.year < b.year ? a.title : b.title}" (${Math.min(a.year, b.year)}) beat "${
            a.year < b.year ? b.title : a.title
          }" (${Math.max(a.year, b.year)}) by ${gap} year${gap === 1 ? '' : 's'}.`;
    q.result = {
      tier: exact ? 'exact' : 'miss',
      verdict: exact ? 'Timeline nailed! ⚖️' : gap === 0 ? `Trick question — both ${a.year}!` : 'Swapped in time!',
      badgeText: exact ? 'Correct' : 'Plot Twist',
      body: `${summaryText} ${q.song.trivia || ''}`.trim(),
      song: q.song
    };
    recordAnswer(state, a.id, { quality: exact ? 5 : 1, absError: exact ? 0 : Math.min(gap, 5), exact, close: false });
    recordAnswer(state, b.id, { quality: exact ? 5 : 1, absError: exact ? 0 : Math.min(gap, 5), exact, close: false });
    recordSessionOutcome({ exact, close: false, song: exact ? null : a });
    renderQuestion();
  }

  function submitTrivia(idx) {
    const q = ui.session.questions[ui.session.index];
    if (q.answered) return;
    q.picked = idx;
    q.answered = true;
    const exact = idx === q.correct;
    q.result = {
      tier: exact ? 'exact' : 'miss',
      verdict: exact ? 'Proper UK chart buff! 🏆' : 'One for the memory bank!',
      badgeText: exact ? 'Correct' : 'Missed',
      body: q.explanation,
      song: q.song || null
    };
    if (q.song) {
      recordAnswer(state, q.song.id, { quality: exact ? 5 : 1, absError: 0, exact, close: false });
    }
    recordSessionOutcome({ exact, close: false, song: q.song || null });
    renderQuestion();
  }

  function nextQuestion() {
    Preview.stop();
    const s = ui.session;
    if (s.index < s.questions.length - 1) {
      s.index += 1;
      renderQuestion();
    } else {
      state.stats.sessionsCompleted += 1;
      saveState(state);
      playSfx('finish');
      renderSummary();
    }
  }

  function renderSummary() {
    const s = ui.session;
    const total = s.questions.length;
    const acc = total ? Math.round((s.exact / total) * 100) : 0;
    const avgErr = s.errorCount ? (s.totalError / s.errorCount).toFixed(1) : '—';
    const uniqueMisses = Array.from(new Map(s.misses.filter(Boolean).map((m) => [m.id, m])).values());

    const headline =
      acc >= 85
        ? 'Chart-Topping Memory! 🎄'
        : acc >= 60
        ? 'Solid Festive Spin! ✨'
        : 'Great Warm-Up — Years Stick Fast!';

    $('#view-summary').innerHTML = `
      <div class="summary-card">
        <span class="eyebrow">Session Complete</span>
        <h2 class="hero-title" style="font-size:clamp(1.85rem,4vw,2.6rem);">${headline}</h2>
        <div class="summary-stats">
          <div class="summary-stat">
            <div class="num">${s.exact}/${total}</div>
            <div class="lbl">Exact hits (${acc}%)</div>
          </div>
          <div class="summary-stat">
            <div class="num">${s.close}</div>
            <div class="lbl">Close (±2 yrs)</div>
          </div>
          <div class="summary-stat">
            <div class="num">${avgErr}</div>
            <div class="lbl">Avg years off</div>
          </div>
          <div class="summary-stat">
            <div class="num">${s.bestSessionStreak}</div>
            <div class="lbl">Best streak</div>
          </div>
        </div>
        ${
          uniqueMisses.length
            ? `<div class="missed-list">
                <h3 style="margin:0 0 0.55rem;font-family:var(--font-display);font-size:1.15rem;">Songs to revisit</h3>
                ${uniqueMisses
                  .map(
                    (m) => `<div class="missed-item">
                      <span><strong>${esc(m.title)}</strong> — ${esc(m.artist)}</span>
                      <span class="missed-year">${m.year}</span>
                    </div>`
                  )
                  .join('')}
              </div>`
            : `<p style="color:var(--sage);font-weight:600;margin:1rem 0 1.6rem;">Clean sweep — zero missed songs! 🎉</p>`
        }
        <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:0.75rem;">
          ${uniqueMisses.length ? `<button type="button" class="btn btn-gold" id="btn-drill-missed">↻ Drill Missed (${uniqueMisses.length})</button>` : ''}
          <button type="button" class="btn btn-primary" id="btn-play-again">▶ Play Another Round</button>
          <button type="button" class="btn btn-ghost" id="btn-summary-home">Back to Home</button>
        </div>
      </div>
    `;
    setView('summary');

    $('#btn-play-again').addEventListener('click', () => startQuiz());
    $('#btn-summary-home').addEventListener('click', () => setView('home'));
    const drillBtn = $('#btn-drill-missed');
    if (drillBtn) {
      drillBtn.addEventListener('click', () =>
        startQuiz({ mode: 'slider', customList: uniqueMisses, length: uniqueMisses.length })
      );
    }
  }

  /* -------------------- Study Deck -------------------- */
  function renderStudy() {
    const q = ui.studySearch.trim().toLowerCase();
    const songs = allSongs()
      .filter((s) => {
        if (ui.studyFilter === 'xmas-no1' && !s.xmasNo1) return false;
        if (ui.studyFilter === 'uk-us-trap' && !s.tags?.includes('uk-us-trap') && !s.altYear) return false;
        if (ui.studyFilter === 'needs-work' && getMastery(getSongProgress(state, s.id)) === 'mastered') return false;
        if (q) {
          const hay = `${s.title} ${s.artist} ${s.year} ${s.trivia || ''} ${s.memoryHook || ''}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => a.year - b.year || a.title.localeCompare(b.title));

    const container = $('#study-timeline');
    if (!songs.length) {
      container.innerHTML = `<div class="empty-state">No songs match "${esc(ui.studySearch)}".</div>`;
      return;
    }

    const groups = new Map();
    songs.forEach((s) => {
      const dec = decadeLabel(s.year);
      if (!groups.has(dec)) groups.set(dec, []);
      groups.get(dec).push(s);
    });

    container.innerHTML = Array.from(groups.entries())
      .map(
        ([dec, list]) => `
        <section class="decade-section">
          <div class="decade-header">
            <h3>${dec}</h3>
            <span class="decade-line"></span>
            <span class="badge badge-muted">${list.length}</span>
          </div>
          <div class="study-grid">
            ${list
              .map((s) => {
                const p = getSongProgress(state, s.id);
                const mastery = getMastery(p);
                const mBadge = {
                  mastered: '<span class="badge badge-sage">Mastered</span>',
                  familiar: '<span class="badge badge-gold">Familiar</span>',
                  learning: '<span class="badge badge-amber">Learning</span>',
                  new: '<span class="badge badge-muted">New</span>'
                }[mastery];
                const expanded = ui.expandedCards.has(s.id);
                const cachedArt = expanded ? Preview.getCached(s.id)?.artworkUrl : null;
                return `
                  <article class="flip-card ${expanded ? 'expanded' : ''}" data-card="${esc(s.id)}">
                    <div class="flip-card-top">
                      <div style="display:flex;align-items:flex-start;gap:0.65rem;min-width:0;">
                        ${cachedArt ? `<img class="study-art" src="${esc(cachedArt)}" alt="" loading="lazy" />` : ''}
                        <div style="min-width:0;">
                          <h4 class="flip-title">${esc(s.title)}</h4>
                          <p class="flip-artist">${esc(s.artist)}</p>
                        </div>
                      </div>
                      <span class="flip-year ${ui.hideYears ? 'hidden-year' : ''}">${s.year}</span>
                    </div>
                    <div class="flip-details">
                      ${s.ukPeak ? `<span class="badge badge-gold" style="margin-right:0.3rem;">UK #${s.ukPeak}</span>` : ''}
                      ${s.xmasNo1 ? `<span class="badge badge-cranberry">Xmas #1${s.xmasNo1Year ? ` (${esc(s.xmasNo1Year)})` : ` (${s.year})`}</span>` : ''}
                      <p style="margin:0.55rem 0 0;">${esc(s.trivia || 'No trivia added yet.')}</p>
                      ${s.altYearNote ? `<p class="alt-year-note" style="margin-top:0.45rem;">⚠️ ${esc(s.altYearNote)}</p>` : ''}
                      ${s.memoryHook ? `<p style="margin:0.45rem 0 0;color:var(--gold);"><strong>Hook:</strong> ${esc(s.memoryHook)}</p>` : ''}
                      <div style="margin-top:0.65rem;">
                        <a class="yt-link" href="${esc(Preview.ytMusicUrl(s))}" target="_blank" rel="noopener noreferrer">Full track on YouTube Music ↗</a>
                      </div>
                    </div>
                    <div class="flip-footer">
                      <div class="study-mini-row">
                        ${mBadge}
                        <button type="button" class="duel-clip-btn" style="margin-top:0;padding:0.26rem 0.62rem;font-size:0.74rem;" data-study-clip="${esc(s.id)}" data-clip-id="${esc(s.id)}">▶ Clip</button>
                      </div>
                      <button type="button" class="btn btn-ghost btn-sm" data-toggle-master="${esc(s.id)}">
                        ${mastery === 'mastered' ? 'Unmark' : '✓ Master'}
                      </button>
                    </div>
                  </article>
                `;
              })
              .join('')}
          </div>
        </section>
      `
      )
      .join('');

    $$('[data-card]', container).forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-toggle-master]') || e.target.closest('[data-study-clip]') || e.target.closest('a')) return;
        const id = card.dataset.card;
        if (ui.expandedCards.has(id)) {
          ui.expandedCards.delete(id);
          card.classList.remove('expanded');
        } else {
          ui.expandedCards.add(id);
          card.classList.add('expanded');
          const song = allSongs().find((s) => s.id === id);
          if (song && !Preview.getCached(id)?.artworkUrl) {
            Preview.fetchPreview(song).then((data) => {
              if (data.artworkUrl && ui.expandedCards.has(id) && ui.view === 'study') renderStudy();
            });
          }
        }
      });
    });

    $$('[data-study-clip]', container).forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const id = btn.dataset.studyClip;
        const song = allSongs().find((s) => s.id === id);
        if (!song) return;
        btn.textContent = '…';
        const data = await Preview.fetchPreview(song);
        if (!data.found || !data.previewUrl) {
          btn.textContent = 'YT ↗';
          window.open(Preview.ytMusicUrl(song), '_blank', 'noopener,noreferrer');
          return;
        }
        await Preview.playUrl(song.id, data.previewUrl);
      });
    });

    $$('[data-toggle-master]', container).forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.dataset.toggleMaster;
        const isCurrently = getMastery(getSongProgress(state, id)) === 'mastered';
        markMastered(state, id, !isCurrently);
        playSfx('tick');
        renderStudy();
      });
    });
  }

  /* -------------------- Packs View -------------------- */
  function renderPacks() {
    $('#pack-grid').innerHTML = window.CHART_PACKS.map((p) => {
      const count = p.available ? allSongs().length : 0;
      const isSelected = p.id === ui.activePackId;
      return `
        <article class="pack-card ${isSelected ? 'active-pack' : ''} ${p.available ? '' : 'locked'}">
          <div class="pack-top">
            <span class="pack-emoji">${p.icon}</span>
            <span class="badge ${p.available ? 'badge-gold' : 'badge-muted'}">${esc(p.badge)}</span>
          </div>
          <h3>${esc(p.name)}</h3>
          <p>${esc(p.description)}</p>
          <div class="pack-meta">
            <span>${p.yearRange[0]}–${p.yearRange[1]}</span>
            <span>${p.available ? `${count} songs` : 'Ready to add'}</span>
          </div>
        </article>
      `;
    }).join('');
  }

  /* -------------------- Modal: Add Song -------------------- */
  function openAddSongModal() {
    $('#modal-add-song').classList.add('open');
    $('#song-in-title').focus();
  }
  function closeAddSongModal() {
    $('#modal-add-song').classList.remove('open');
  }

  /* -------------------- Ambient Snow Canvas -------------------- */
  function initSnow() {
    const canvas = $('#snow-canvas');
    const ctx = canvas.getContext('2d');
    let flakes = [];
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const count = Math.min(75, Math.floor(window.innerWidth / 22));
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2.1 + 0.6,
        vy: Math.random() * 0.45 + 0.2,
        vx: (Math.random() - 0.5) * 0.3,
        o: Math.random() * 0.45 + 0.18
      }));
    };
    resize();
    window.addEventListener('resize', resize);

    function tick() {
      if (state.settings.snow && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const isLight = state.settings.theme === 'light';
        ctx.fillStyle = isLight ? '#a56e1f' : '#f5eee0';
        for (const f of flakes) {
          f.y += f.vy;
          f.x += f.vx + Math.sin(f.y * 0.01) * 0.15;
          if (f.y > canvas.height + 4) {
            f.y = -4;
            f.x = Math.random() * canvas.width;
          }
          ctx.globalAlpha = isLight ? f.o * 0.45 : f.o;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* -------------------- Event Wiring -------------------- */
  function bindEvents() {
    $('#brand-home').addEventListener('click', () => setView('home'));
    $$('.nav-tab').forEach((t) => t.addEventListener('click', () => setView(t.dataset.view)));

    $('#toggle-theme').addEventListener('click', () => {
      state.settings.theme = state.settings.theme === 'dark' ? 'light' : 'dark';
      saveState(state);
      applySettings();
    });
    $('#toggle-sound').addEventListener('click', () => {
      state.settings.sound = !state.settings.sound;
      saveState(state);
      applySettings();
      if (state.settings.sound) playSfx('tick');
    });
    $('#toggle-autoplay').addEventListener('click', () => {
      state.settings.autoPlay = state.settings.autoPlay === false ? true : false;
      saveState(state);
      applySettings();
      showToast(state.settings.autoPlay ? 'Auto-play previews ON' : 'Auto-play previews OFF');
    });
    $('#toggle-snow').addEventListener('click', () => {
      state.settings.snow = !state.settings.snow;
      saveState(state);
      applySettings();
    });

    // Home actions
    $('#btn-start-quiz').addEventListener('click', () => startQuiz());
    $('#btn-review-due').addEventListener('click', () => {
      const dueList = allSongs().filter((s) => isDue(getSongProgress(state, s.id)));
      startQuiz({ mode: 'mixed', customList: dueList, length: Math.min(ui.sessionLength, dueList.length) });
    });
    $('#btn-go-study').addEventListener('click', () => setView('study'));
    $('#btn-quit-quiz').addEventListener('click', () => setView('home'));

    // Mode selection
    $$('.mode-card').forEach((card) => {
      card.addEventListener('click', () => {
        $$('.mode-card').forEach((c) => c.classList.remove('selected'));
        card.classList.add('selected');
        ui.mode = card.dataset.mode;
        renderHome();
      });
    });

    // Filter chips
    $$('#decade-filters .chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        $$('#decade-filters .chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        ui.decade = chip.dataset.decade;
        renderHome();
      });
    });
    $$('#focus-filters .chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        $$('#focus-filters .chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        ui.focus = chip.dataset.focus;
        renderHome();
      });
    });
    $$('#length-filters .chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        $$('#length-filters .chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        ui.sessionLength = parseInt(chip.dataset.length, 10);
        state.settings.sessionLength = ui.sessionLength;
        saveState(state);
      });
    });

    // Study Deck controls
    $('#study-search').addEventListener('input', (e) => {
      ui.studySearch = e.target.value;
      renderStudy();
    });
    $$('[data-smode]').forEach((chip) => {
      chip.addEventListener('click', () => {
        $$('[data-smode]').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        ui.studyFilter = chip.dataset.smode;
        renderStudy();
      });
    });
    $('#btn-hide-years').addEventListener('click', (e) => {
      ui.hideYears = !ui.hideYears;
      e.currentTarget.textContent = ui.hideYears ? '👁 Show Years' : '👁 Hide Years';
      renderStudy();
    });

    // Modals & Data Management
    $('#btn-open-add-song').addEventListener('click', openAddSongModal);
    $('#btn-packs-add-song').addEventListener('click', openAddSongModal);
    $('#btn-close-modal').addEventListener('click', closeAddSongModal);
    $('#btn-cancel-modal').addEventListener('click', closeAddSongModal);
    $('#modal-add-song').addEventListener('click', (e) => {
      if (e.target.id === 'modal-add-song') closeAddSongModal();
    });

    $('#form-add-song').addEventListener('submit', (e) => {
      e.preventDefault();
      const title = $('#song-in-title').value.trim();
      const artist = $('#song-in-artist').value.trim();
      const year = parseInt($('#song-in-year').value, 10);
      const peakVal = parseInt($('#song-in-peak').value, 10);
      const altVal = parseInt($('#song-in-alt').value, 10);
      const xmasNo1 = $('#song-in-no1').checked;
      const trivia = $('#song-in-trivia').value.trim();
      const memoryHook = $('#song-in-hook').value.trim();
      if (!title || !artist || !year) return;

      const tags = [decadeBucket(year)];
      if (xmasNo1) tags.push('xmas-no1');
      if (altVal && altVal !== year) tags.push('uk-us-trap');

      state.customSongs.push({
        id: `custom-${Date.now()}`,
        packId: ui.activePackId,
        title,
        artist,
        year,
        ukPeak: Number.isFinite(peakVal) ? peakVal : null,
        altYear: Number.isFinite(altVal) ? altVal : null,
        altYearNote: Number.isFinite(altVal) && altVal !== year ? `Alternate/original year: ${altVal}.` : null,
        xmasNo1,
        tags,
        trivia: trivia || `Added to your custom collection (UK release: ${year}).`,
        memoryHook: memoryHook || ''
      });
      saveState(state);
      e.target.reset();
      closeAddSongModal();
      showToast(`Added "${title}" (${year})!`);
      if (ui.view === 'study') renderStudy();
      if (ui.view === 'packs') renderPacks();
      renderHome();
    });

    $('#btn-export-json').addEventListener('click', () => {
      const data = {
        pack: activePack().name,
        exportedAt: new Date().toISOString(),
        songs: allSongs()
      };
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${ui.activePackId}-pack.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Pack exported as JSON!');
    });

    $('#input-import-json').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          const list = Array.isArray(parsed) ? parsed : parsed.songs;
          if (!Array.isArray(list)) throw new Error('Invalid format');
          let added = 0;
          list.forEach((item) => {
            if (item && item.title && item.artist && Number.isFinite(Number(item.year))) {
              const id = item.id || `imp-${Date.now()}-${added}`;
              if (!allSongs().some((s) => s.title === item.title && s.artist === item.artist)) {
                state.customSongs.push({ ...item, id, year: Number(item.year), packId: ui.activePackId });
                added++;
              }
            }
          });
          saveState(state);
          renderPacks();
          renderHome();
          showToast(`Imported ${added} new song${added === 1 ? '' : 's'}!`);
        } catch {
          showToast('Could not parse that JSON file.');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    $('#btn-reset-progress').addEventListener('click', () => {
      if (confirm('Reset all mastery progress, streaks, and quiz stats? Your custom songs will be kept.')) {
        resetProgress(state);
        renderHome();
        showToast('Progress reset.');
      }
    });

    // Global keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAddSongModal();
        return;
      }
      if (ui.view !== 'quiz' || !ui.session) return;
      if (e.target.tagName === 'TEXTAREA') return;

      const q = ui.session.questions[ui.session.index];
      if (!q) return;

      if (e.key === 'Enter' && e.target.id !== 'year-number' && e.target.tagName !== 'BUTTON') {
        e.preventDefault();
        if (q.answered) nextQuestion();
        else if (q.type === 'slider') submitSlider();
        return;
      }
      if (e.key === 'Enter' && e.target.id === 'year-number') {
        e.preventDefault();
        if (!q.answered) submitSlider();
        else nextQuestion();
        return;
      }
      if ((e.key === 'p' || e.key === 'P') && e.target.tagName !== 'INPUT') {
        const playBtn = $('#preview-play-btn');
        if (playBtn && !playBtn.disabled) {
          e.preventDefault();
          playBtn.click();
        }
        return;
      }
      if ((e.key === 'h' || e.key === 'H') && !q.answered && (q.type === 'slider' || q.type === 'choice')) {
        revealHint();
        return;
      }
      if (q.type === 'slider' && !q.answered && e.target.id !== 'year-slider' && e.target.id !== 'year-number') {
        const step = e.shiftKey ? 5 : 1;
        if (e.key === 'ArrowLeft') {
          q.guess = Math.max(YEAR_MIN, q.guess - step);
          renderQuestion();
        } else if (e.key === 'ArrowRight') {
          q.guess = Math.min(YEAR_MAX, q.guess + step);
          renderQuestion();
        }
      }
      if (!q.answered && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = parseInt(e.key, 10) - 1;
        if (q.type === 'choice' && q.options[idx] !== undefined) submitChoice(q.options[idx]);
        if (q.type === 'trivia' && q.options[idx] !== undefined) submitTrivia(idx);
        if (q.type === 'duel') {
          if (idx === 0) submitDuel('left');
          if (idx === 1) submitDuel('right');
          if (idx === 2) submitDuel('same');
        }
      }
    });
  }

  /* -------------------- Boot -------------------- */
  // Restore length chip active state
  $$('#length-filters .chip').forEach((c) => c.classList.toggle('active', parseInt(c.dataset.length, 10) === ui.sessionLength));
  applySettings();
  bindEvents();
  renderHome();
  initSnow();
})();
