# Media Windows

Statyczna strona otwierająca lokalne zdjęcia i filmy w osobnych oknach przeglądarki. Okna próbują poruszać się po ekranie przez `window.moveTo`; obsługa zależy od przeglądarki i jej ustawień.

## Uruchomienie

Najlepiej uruchomić przez lokalny serwer HTTP, np. w katalogu projektu:

```bash
python -m http.server 8000
```

Następnie otworzyć `http://localhost:8000` i zezwolić na wyskakujące okna.

Nie ma funkcji wylogowywania, drukowania, pobierania plików, przejmowania innych kart ani dostępu do kamery, mikrofonu, USB, Bluetooth czy drukarki.
