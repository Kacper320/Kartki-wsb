# 🎄 Świąteczna Poczta WSB

Interaktywne kartki świąteczne — 6 szablonów, edytowalna treść, kolędy
i wysyłka przez link. **Bez kont, bez haseł, bez bazy danych.**

## Podgląd lokalny

```bash
npm start
```

Otwórz **http://localhost:3000**. Wymagany tylko Node.js, nic nie trzeba instalować.

---

## Jak to działa

Nie ma tu żadnej automatycznej wysyłki maili. Zamiast tego aplikacja **generuje
link**, w którym zaszyta jest treść Twojej kartki. Wysyłasz go tak, jak wysyłasz
każdą inną wiadomość — ze swojej skrzynki, Messengera albo WhatsAppa.

1. Wybierz szablon i napisz życzenia
2. Zaznacz odbiorców, kliknij **„Generuj linki"**
3. Przy każdej osobie masz **Kopiuj** i **Napisz mail**

„Napisz mail" otwiera Twój program pocztowy z już wypełnionym adresem, tematem
i treścią. Zostaje tylko kliknąć wyślij. Nigdzie nie podajesz hasła.

Odbiorca klika link i widzi **pełną animowaną kartkę** — śnieg, lampki, przycisk
do włączenia kolędy. Każdy dostaje osobny link, więc kartka wita go po imieniu.

---

## Publikacja w internecie (GitHub Pages)

Dopóki projekt działa tylko na Twoim komputerze, linki zadziałają wyłącznie u Ciebie.
Żeby otworzyli je inni, wystaw stronę za darmo na GitHub Pages:

1. Załóż publiczne repozytorium na GitHubie i wrzuć do niego ten projekt
2. W repozytorium: **Settings → Pages**
3. W „Build and deployment" wybierz **Deploy from a branch**
4. Branch: `main`, folder: **`/docs`**, kliknij **Save**
5. Po chwili strona pojawi się pod adresem
   `https://twoj-login.github.io/nazwa-repo/`

Folder `docs/` jest już przygotowany dokładnie pod to — nic nie trzeba przenosić.

Na koniec w oknie „Generuj linki" wpisz ten adres w polu **Adres strony**.
Aplikacja zapamięta go i od tej pory będzie budować poprawne linki.
Dopóki widnieje tam `localhost`, pokazuje żółte ostrzeżenie.

GitHub Pages jest darmowy dla repozytoriów publicznych i nigdy nie zasypia,
więc linki działają latami.

---

## Struktura

```
server.js          serwer tylko do podglądu lokalnego
docs/              ← to publikuje GitHub Pages
  index.html       strona główna z galerią szablonów
  card1..6.html    szablony kartek
  shared.css       style
  shared.js        edytor, lista odbiorców, generowanie linków
  link.js          kodowanie i odczyt treści z adresu URL
  music.js         kolędy (Web Audio) + wgrywanie plików
  muzyka/          tutaj wrzuć własne .mp3
```

## Funkcje

- **Edycja na żywo** — nagłówek, życzenia i podpis zmieniają się na kartce od razu
- **Odbiorcy** — wyszukiwarka, dodawanie i usuwanie osób (zapis w przeglądarce)
- **Wołacz** — kartka mówi „Cześć, Aniu!", a nie „Cześć, Ania!"
- **Muzyka** — 6 tradycyjnych kolęd z domeny publicznej granych syntezatorem
  w przeglądarce; wybrana kolęda przenosi się linkiem do odbiorcy
- **Własne pliki** — wrzuć .mp3 do `docs/muzyka` albo użyj przycisku wgrywania

## Dobre rzeczy do wiedzenia

**Linki są długie** (ok. 250–300 znaków), bo niosą w sobie całą treść kartki.
W mailu i na czacie nie ma to znaczenia — klikasz w tekst, nie przepisujesz adresu.

**Treść jest zamrożona w linku.** Po wysłaniu nie poprawisz już literówki —
trzeba wygenerować i wysłać nowy link.

**Muzyka nie ruszy sama.** Przeglądarki blokują dźwięk, dopóki użytkownik czegoś
nie kliknie, dlatego na kartce jest przycisk „Włącz kolędę".

**Własne pliki .mp3 nie przeniosą się linkiem** — działają tylko w podglądzie
u Ciebie. Odbiorca dostaje jedną z wbudowanych kolęd.
