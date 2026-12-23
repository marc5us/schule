# marc5us-schule

Web-App für Schüler: Schulausfall-Prognose, Stundenplan, Push-Erinnerungen, KI-Chat und ein Admin-Bereich für den Betreiber.

## Funktionen

- **Startseite (`index.html`)**: Übersicht der Schule, Ferien-Darstellung nach Bundesland, Weihnachtsmodus mit Schnee und Deko, Wartungs- und Hinweis-Popups.
- **Schulausfall-Prognose (`ausfall.html`)**: Prognose für die nächsten Schultage mit Status pro Tag. Zeigt das aktuelle Wetter als Animation: Regen, Schnee und Gewitter mit Blitzen.
- **Gemeinsames Modul (`ausfall-core.js`, `ausfall-core.css`)**: Prognose-Logik und Design, die beide Seiten verwenden. Änderungen an der Prognose gehören hierher.
- **Push-Erinnerungen**: Gerät anmelden, Erinnerungstage und Uhrzeit festlegen, Test-Push senden. Die Anmeldung läuft über Firebase Cloud Messaging und den Service Worker `sw.js`. Der Dienst für Schul-Updates liegt in `schule.js`.
- **Admin-Bereich (`admin.html`)**: Stundenpläne und Hinweise für Kunden eintragen. Schreibzugriff auf fremde Konten nur mit einem gültigen Support-Zugriffscode des Kunden.
- **KI-Chat**: Anbindung über Groq für Chat-Antworten (`groq.js`).
- **Übungsaufgaben**: Erzeugung mit Google Gemini (`lib/`, Endpunkt `api/generate-exercises` über einen Vercel-Adapter).
- **Wartungsseite (`wartungsarbeiten.html`)**: Statische Seite für Abschaltungen.
- **Fehlerseite (`404.html`)**: eigene Seite für unbekannte Adressen.

## Projektstruktur

```
index.html              Startseite
ausfall.html            Schulausfall-Prognose
admin.html              Admin-Bereich
ausfall-core.js/.css    gemeinsame Prognose-Logik und Design
schule.js               Push-Dienst für Schul-Updates
sw.js                   Service Worker für Firebase Messaging und Benachrichtigungen
groq.js                 KI-Chat über Groq
lib/                    Übungsgenerierung mit Google Gemini
api/                    Serverfunktionen (Vercel)
icons/                  App-Icons und Logo
manifest.json           Web-App-Konfiguration
wartungsarbeiten.html   Wartungsseite
404.html                Fehlerseite
database.rules          Firebase-Sicherheitsregeln für die Realtime Database
firebase.json           Firebase-Hosting (saubere URLs, Rewrites)
vercel.json             Vercel-Konfiguration
package.json            Projektdaten und Abhängigkeiten
.github/workflows/      CI-Workflows für GitHub
.gitignore              Ausschlüsse für das Repo
```

## Technik

- Frontend in HTML, CSS und JavaScript
- Firebase Authentication für die Anmeldung
- Firebase Realtime Database für Konten, Stundenpläne, Schulausfall-Daten und Push-Tokens
- Firebase Cloud Messaging für Push über `sw.js`
- Wetterdaten vom DWD über [Bright Sky](https://brightsky.dev/)
- KI: Groq (Chat) und Google Gemini (Übungen)
- Hosting: Firebase Hosting ist vorbereitet (`firebase.json`), Vercel für die Serverfunktionen (`vercel.json`, `api/`)

## Einrichtung

1. Firebase-Projekt anlegen, Authentication und Realtime Database aktivieren.
2. Firebase-Konfiguration in `index.html`, `ausfall.html` und `admin.html` eintragen.
3. VAPID-Schlüssel für Web-Push erzeugen und in `index.html` eintragen. Solange der Platzhalter `DEIN…` steht, gibt es keine Push-Tokens.
4. Admin-UID festlegen. Sie steht an mehreren Stellen im Code und in `database.rules`, und muss überall gleich sein.
5. `database.rules` in der Firebase-Konsole übernehmen. Ohne passende Regeln schlagen Schreibzugriffe mit `PERMISSION_DENIED` fehl.
6. API-Schlüssel für Groq und Gemini als Umgebungsvariablen im Hosting hinterlegen, nicht im Code.
7. Lokal über einen Webserver testen, nicht über `file://`, weil Service Worker und Firebase das brauchen.

## Hinweise für den Betrieb

- **Push auf dem iPhone** funktioniert nur, wenn die App vom Home-Bildschirm geöffnet wird (iOS 16.4 oder neuer).
- **Wartungs-Popup** auf der Startseite wird über das Objekt `WARTUNG` am Anfang des Skripts in `index.html` gesteuert. Die Modi sind `wartung`, `online` und `null`.
- **Weihnachtsmodus** wird über `marc5us_xmas` im `localStorage` gespeichert und gilt für Startseite und Prognose gemeinsam.
- **Support-Zugriff**: Der Admin darf Kundendaten nur ändern, solange der Kunde einen gültigen Zugriffscode freigegeben hat. Dieser Schutz ist beabsichtigt.

## Lizenz

Alle Rechte vorbehalten, © 2026 marc5us Schule.
