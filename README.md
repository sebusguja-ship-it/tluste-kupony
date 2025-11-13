# Tłuste Kupony - Package (demo)

Pliki w paczce:
- `index.html` - strona frontowa (ostatnia wersja)
- `server.js` - prosty backend Node.js (Express) do zarządzania kuponami i wysyłania powiadomień na Discord webhook
- `package.json` - zależności
- `config.json` - wpisz swój Discord webhook
- `coupons.json` - przykładowe kupony
- `assets/` - logo i baner

## Uruchomienie lokalne (szybkie)
1. Zainstaluj Node.js (v16+ zalecane).
2. W terminalu wejdź do katalogu i wykonaj:
   ```bash
   npm install
   npm start
   ```
3. Backend domyślnie działa na `http://localhost:3000`.
   - GET `/coupons` - pobierz listę kuponów
   - POST `/add-coupon` - dodaj kupon, body JSON `{ "title":"KOD", "tag":"public|vip", "expires":"YYYY-MM-DD" }`

## Konfiguracja webhooka Discord
1. W Discord -> Ustawienia serwera -> Integracje -> Webhooki -> Stwórz webhook i wybierz kanał `#ogolny`.
2. Skopiuj URL webhooka i wklej do `config.json` jako `webhookUrl`.

## Deploy online (opcjonalne)
Możesz wypchnąć aplikację na darmowy hosting (Render, Vercel, Heroku). Jeśli chcesz, przygotuję kroki i pomogę z deploymentem.

## Uwaga
To demo ma prostą implementację plikową (coupons.json). Jeśli chcesz produkcyjnej wersji, mogę dodać bazę (SQLite / Postgres) i panel admina.
