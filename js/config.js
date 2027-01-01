// Where the data lives (observatory-work/notes/open-data-scheme.md, host "D").
// Every fetch of layers.json, nav/areas.json, legends and legend pictures goes
// through dataUrl(), so the viewer works from any host (GitHub Pages at /maps/,
// a local python http.server, an iframe on the main site).
//
// For local testing the base can be overridden, in this order:
//   ?data=<url or path>      e.g. ?data=check/fixture/  (relative to the page)
//   window.DATA_BASE = '…'   set in a <script> before js/main.js runs
// ?data= works only when the page is opened on this computer. On the live site it is ignored, so a shared
// link cannot make the viewer show someone else's catalogue under our name.
export const DEFAULT_DATA_BASE = 'https://hyderabad.urbanobservatory.in/data/';
const LOCAL = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);

function pickBase() {
  let b = (LOCAL && new URLSearchParams(location.search).get('data')) || window.DATA_BASE || DEFAULT_DATA_BASE;
  try { b = new URL(b, location.href).href; } catch { b = DEFAULT_DATA_BASE; }
  return b.endsWith('/') ? b : b + '/';
}
export const DATA_BASE = pickBase();

// Absolute URL for a catalogue path. Already-absolute URLs (layers.json carries
// absolute legend / legend_image / pmtiles_url / tile_url) pass through unchanged.
export const dataUrl = (p) => new URL(String(p), DATA_BASE).href;

// Download links (GeoParquet / PMTiles) in a layer's Details. Off for now; the catalogue
// still carries the `download` fields, so switching this on brings them back.
export const SHOW_DOWNLOADS = false;

// The Download / Request button on a layer: it opens the data site's form (data/request/?layer=<id>), which
// emails a link. Which of the two a layer gets is in the data site's sources.json ("acts").
export const SHOW_REQUESTS = true;
