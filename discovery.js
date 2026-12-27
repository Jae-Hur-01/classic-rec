'use strict';

// The first nine indices are the identifiers saved by the original prototype.
// Append new tracks so that older favorites keep pointing to the same work.
function unpack(catalog) {
  return catalog.tracks.map(([composer, ko, en, video, start, highlight, end, tags], id) => ({
    id, composer, ko, en, video, start, highlight, end, tags
  }));
}

function localDay(date = new Date()) {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000;
}

function recommend(tracks, mood, theme, day, round, previous, recent, unavailable) {
  const candidates = tracks.filter(t => t.tags.includes(theme) && !unavailable.has(t.video));
  const seen = new Set(previous);
  const rank = track => {
    // Keep a stable order within each local day, including after a reload.
    const wave = Math.sin((day * 31 + mood * 89 + round * 103 + track.id * 7) * 12.9898) * 43758.5453;
    return wave - Math.floor(wave) + (recent[track.id] >= day - 6 ? 2 : 0);
  };
  candidates.sort((a,b) => rank(a) - rank(b));
  const result = [];
  // At the end of a cycle, exhaust unseen picks before reusing old ones.
  for (const pool of [candidates.filter(t => !seen.has(t.id)), candidates.filter(t => !previous.slice(-3).includes(t.id)), candidates]) {
    for (const unique of [true, false]) {
      for (const track of pool) {
        if (result.includes(track)) continue;
        if (unique && result.some(t => t.composer === track.composer || t.video === track.video)) continue;
        result.push(track);
        if (result.length === 3) return result.map(t => t.id);
      }
    }
  }
  return result.map(t => t.id);
}
