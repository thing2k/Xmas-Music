/**
 * ChartSpin — iTunes Search API 30-second audio preview loader & player.
 * Uses free public Apple iTunes Search API (country=GB, no API key, CORS enabled)
 * with automatic JSONP fallback for strict file:// origins and localStorage caching.
 */
(function () {
  const CACHE_KEY = 'chartspin_preview_cache_v1';
  const MISS_TTL_MS = 7 * 24 * 60 * 60 * 1000;

  let cache = {};
  try {
    cache = JSON.parse(localStorage.getItem(CACHE_KEY) || '{}') || {};
  } catch {
    cache = {};
  }

  function saveCache() {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
    } catch {
      // ignore storage quota errors
    }
  }

  function norm(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/['’‘"`]/g, '')
      .replace(/\(.*?\)/g, ' ')
      .replace(/\b(feat|featuring|ft|with)\b\.?/g, ' ')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  function primaryArtist(artist) {
    return String(artist || '')
      .split(/\s+(?:feat\.?|featuring|ft\.?|&|and|with)\s+/i)[0]
      .trim();
  }

  const BAD_WORDS = [
    'karaoke',
    'tribute',
    'lullaby',
    'instrumental',
    '8-bit',
    '8 bit',
    'ringtone',
    'glee',
    'kidz bop',
    'made famous',
    'in the style of',
    'music box',
    'backing track',
    'piano version',
    'originally performed'
  ];

  function scoreResult(item, song) {
    if (!item || !item.previewUrl) return -999;
    const rawTitle = String(item.trackName || '').toLowerCase();
    const rawArtist = String(item.artistName || '').toLowerCase();
    const rawAlbum = String(item.collectionName || '').toLowerCase();
    const targetTitle = norm(song.title);
    const targetArtist = norm(song.artist);
    const mainArtist = norm(primaryArtist(song.artist));
    const itemTitle = norm(item.trackName);
    const itemArtist = norm(item.artistName);

    let score = 0;

    // Title scoring
    if (itemTitle === targetTitle) score += 60;
    else if (itemTitle.includes(targetTitle) || targetTitle.includes(itemTitle)) score += 38;
    else {
      const tWords = targetTitle.split(' ').filter((w) => w.length > 2);
      const hits = tWords.filter((w) => itemTitle.includes(w)).length;
      if (tWords.length) score += (hits / tWords.length) * 32;
    }

    // Artist scoring
    if (itemArtist === targetArtist || (mainArtist && itemArtist === mainArtist)) score += 55;
    else if (mainArtist && itemArtist.includes(mainArtist)) score += 36;
    else if (targetArtist && itemArtist.includes(targetArtist.split(' ')[0])) score += 18;
    else score -= 35;

    // Avoid karaoke / tribute / covers unless the target song itself mentions them
    const targetAll = `${song.title} ${song.artist}`.toLowerCase();
    for (const bad of BAD_WORDS) {
      if ((rawTitle.includes(bad) || rawArtist.includes(bad) || rawAlbum.includes(bad)) && !targetAll.includes(bad)) {
        score -= 90;
      }
    }
    if (rawTitle.includes('live') && !targetAll.includes('live')) score -= 18;
    if (rawTitle.includes('acoustic') && !targetAll.includes('acoustic')) score -= 16;
    if (rawTitle.includes('remix') && !targetAll.includes('remix')) score -= 18;
    if (rawTitle.includes('radio edit') && !targetAll.includes('radio edit')) score -= 4;

    // Gentle nudge toward releases close to the song's UK year (preferring original over later rerecordings)
    if (item.releaseDate) {
      const rYear = parseInt(String(item.releaseDate).slice(0, 4), 10);
      if (Number.isFinite(rYear)) {
        const gap = Math.abs(rYear - song.year);
        if (gap <= 1) score += 10;
        else if (gap <= 5) score += 5;
      }
    }

    return score;
  }

  function jsonpSearch(url, timeoutMs = 7000) {
    return new Promise((resolve, reject) => {
      const cbName = `__chartspin_itunes_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
      const script = document.createElement('script');
      let done = false;

      const cleanup = () => {
        if (done) return;
        done = true;
        delete window[cbName];
        if (script.parentNode) script.parentNode.removeChild(script);
      };

      const timer = setTimeout(() => {
        cleanup();
        reject(new Error('JSONP timeout'));
      }, timeoutMs);

      window[cbName] = (data) => {
        clearTimeout(timer);
        cleanup();
        resolve(data);
      };

      script.onerror = () => {
        clearTimeout(timer);
        cleanup();
        reject(new Error('JSONP script error'));
      };

      script.src = `${url}&callback=${cbName}`;
      document.head.appendChild(script);
    });
  }

  async function queryItunes(term) {
    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&entity=song&media=music&country=GB&limit=8`;
    try {
      const res = await fetch(url, { mode: 'cors' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch {
      return await jsonpSearch(url);
    }
  }

  function ytMusicUrl(song) {
    const q = `${song.artist} ${song.title}`;
    return `https://music.youtube.com/search?q=${encodeURIComponent(q)}`;
  }

  const inflight = new Map();

  async function fetchPreview(song) {
    if (!song || !song.id) return { found: false, previewUrl: null, artworkUrl: null };
    const cached = cache[song.id];
    if (cached) {
      if (cached.found && cached.previewUrl) return cached;
      if (!cached.found && Date.now() - (cached.ts || 0) < MISS_TTL_MS) return cached;
    }

    if (inflight.has(song.id)) return inflight.get(song.id);

    const task = (async () => {
      try {
        const cleanTitle = String(song.title).replace(/\(.*?\)/g, '').trim();
        const artistMain = primaryArtist(song.artist);
        let data = await queryItunes(`${artistMain} ${cleanTitle}`);
        let results = Array.isArray(data?.results) ? data.results : [];

        // Fallback broader query if first came back empty
        if (!results.length) {
          data = await queryItunes(`${cleanTitle} ${song.year}`);
          results = Array.isArray(data?.results) ? data.results : [];
        }

        let best = null;
        let bestScore = 24;
        for (const item of results) {
          const s = scoreResult(item, song);
          if (s > bestScore) {
            bestScore = s;
            best = item;
          }
        }

        const record = best
          ? {
              found: true,
              previewUrl: best.previewUrl,
              artworkUrl: best.artworkUrl100 ? best.artworkUrl100.replace('100x100bb', '300x300bb') : null,
              trackName: best.trackName || song.title,
              artistName: best.artistName || song.artist,
              ts: Date.now()
            }
          : {
              found: false,
              previewUrl: null,
              artworkUrl: null,
              ts: Date.now()
            };

        cache[song.id] = record;
        saveCache();
        return record;
      } catch {
        return { found: false, previewUrl: null, artworkUrl: null, transient: true };
      } finally {
        inflight.delete(song.id);
      }
    })();

    inflight.set(song.id, task);
    return task;
  }

  /* -------------------- Shared Audio Controller -------------------- */
  const audio = new Audio();
  audio.preload = 'none';
  audio.volume = 0.72;

  let activeId = null;
  let activeUrl = null;
  let listeners = new Set();

  function emit() {
    const snap = {
      activeId,
      playing: !audio.paused && !audio.ended,
      currentTime: audio.currentTime || 0,
      duration: Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 30
    };
    listeners.forEach((fn) => fn(snap));
  }

  audio.addEventListener('play', emit);
  audio.addEventListener('pause', emit);
  audio.addEventListener('ended', emit);
  audio.addEventListener('timeupdate', emit);
  audio.addEventListener('loadedmetadata', emit);
  audio.addEventListener('error', emit);

  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  function stop() {
    audio.pause();
    audio.currentTime = 0;
    activeId = null;
    activeUrl = null;
    emit();
  }

  async function playUrl(songId, url) {
    if (!url) return 'missing';
    if (activeId === songId && activeUrl === url) {
      if (audio.paused) {
        try {
          await audio.play();
          return 'playing';
        } catch {
          return 'blocked';
        }
      } else {
        audio.pause();
        return 'paused';
      }
    }

    audio.pause();
    activeId = songId;
    activeUrl = url;
    audio.src = url;
    audio.currentTime = 0;
    emit();

    try {
      await audio.play();
      return 'playing';
    } catch {
      emit();
      return 'blocked';
    }
  }

  function seek(fraction) {
    const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 30;
    audio.currentTime = Math.max(0, Math.min(dur, fraction * dur));
    emit();
  }

  function setMuted(muted) {
    audio.muted = Boolean(muted);
  }

  function getCached(songId) {
    return cache[songId] || null;
  }

  function invalidate(songId) {
    if (cache[songId]) {
      delete cache[songId];
      saveCache();
    }
  }

  window.ChartPreview = {
    fetchPreview,
    getCached,
    invalidate,
    ytMusicUrl,
    playUrl,
    stop,
    seek,
    setMuted,
    subscribe,
    getState: () => ({
      activeId,
      playing: !audio.paused && !audio.ended,
      currentTime: audio.currentTime || 0,
      duration: Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 30
    })
  };
})();
