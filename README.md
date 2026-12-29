# Prosiak — przeróbka efektu ptoszek.pl

Projekt zachowuje efekt osobnych okien przeglądarki, które poruszają się po ekranie i odbijają od jego krawędzi. W oknach pojawiają się zdjęcia i filmy z katalogu `media/`.

## Zmiany
- użyte są multimedia z dostarczonego archiwum `arseni(2).zip`;
- zdjęcie zastępuje ptaka w ekranie startowym;
- usunięto tekst „(albo kliknij w ptoszka)”;
- filmy odtwarzają oryginalną ścieżkę audio;
- usunięto mechanizmy wylogowywania, drukowania, automatycznego pobierania, przechwytywania kursora, blokowania zamykania i żądania dostępu do urządzeń.

## Publikacja na GitHub Pages
Wgraj zawartość tego katalogu do głównego katalogu repozytorium `faworek2113/prosiak.pl` (obok `index.html`), zatwierdź zmiany i upewnij się, że GitHub Pages publikuje gałąź `main` z katalogu `/`.

Przeglądarki mogą blokować wyskakujące okna lub ruch okien. Zezwól na wyskakujące okna dla strony. Niektóre przeglądarki ograniczają `window.moveBy`, więc identyczne zachowanie systemowe nie jest gwarantowane.

## Test lokalny
Uruchom w tym katalogu:
```bash
python -m http.server 8000
```
Następnie otwórz `http://localhost:8000`.
