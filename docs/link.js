// ===================================================================
//  Kodowanie i odczyt treści kartki z adresu URL.
//
//  Cała personalizacja mieszka w części adresu po znaku #, np.:
//    card2.html#eyJ0IjoiV2Vzb8WCeWNoIMWad2nEhXQifQ
//
//  Dzięki temu nie potrzeba ani bazy danych, ani działającego serwera —
//  wystarczy hosting plików statycznych (GitHub Pages).
//
//  Klucze (krótkie, żeby link był możliwie zwięzły):
//    t = tytuł   m = wiadomość   o = od kogo   n = imię odbiorcy   c = kolęda
// ===================================================================

// --- bezpieczne dla polskich znaków base64url ---
function encodeCard(obj) {
  const bytes = new TextEncoder().encode(JSON.stringify(obj));
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeCard(str) {
  try {
    let s = str.replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    const bin = atob(s);
    const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
    const obj = JSON.parse(new TextDecoder().decode(bytes));
    return obj && typeof obj === 'object' ? obj : null;
  } catch {
    return null;   // uszkodzony lub obcięty link
  }
}

// Dane kartki z bieżącego adresu (null = tryb edycji)
function cardFromUrl() {
  const h = location.hash.replace(/^#/, '');
  return h ? decodeCard(h) : null;
}

// Budowa pełnego linku. base = publiczny adres strony (GitHub Pages).
function buildCardLink(base, file, data) {
  const clean = String(base || '').trim().replace(/\/+$/, '');
  return `${clean}/${file}#${encodeCard(data)}`;
}

// Adres, pod którym aktualnie działa strona — domyślna propozycja bazy
function currentBase() {
  return location.origin + location.pathname.replace(/\/[^/]*$/, '');
}

const isLocalBase = b => /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\]|0\.0\.0\.0)(:|\/|$)/i.test(b || '');
