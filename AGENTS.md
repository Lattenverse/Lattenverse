# Lattenverse – Regeln für alle, die hier mitbauen

- **Keine persönlichen Daten.** Keine echten Namen, privaten Mailadressen oder lokalen Pfade in Dateien, Commits und Commit-Nachrichten.
- **Vor dem ersten Commit** immer setzen:
  `git config user.name "Lattenverse" && git config user.email "352077268+Lattenverse@users.noreply.github.com"`
- Vor jeder Arbeit den neusten Stand holen. Kein Force-Push.
- Die Stadt steht komplett in `index.html`, jedes Spiel in seinem Ordner. Es gibt keinen Build-Schritt.
- Interne Links sind relativ (`../`). Öffentliche Adresse: https://lattenverse.github.io/Lattenverse/
- `gesperrt.json` nicht überschreiben, sie blendet Einträge in den Ranglisten aus.
- Spielstände liegen im `localStorage`. Bestehende Schlüssel nicht umbenennen.
- Texte auf Deutsch, «ss» statt Eszett, im Spiel so wenig Text wie möglich.
- Figuren sind Zahlenreihen nach `TEIL` in `index.html`. Neue Merkmale und Werte nur hinten anhängen, `voll()` ergänzt alte Figuren.
- Keine geschützten Figuren oder Markenlogos zeichnen, auch nicht als Verkleidung.
- Häuser: Stufe 1 bis 6 (Wohnhaus bis 8) in den einzelnen Bauplänen, darüber in `zukunft()` und `zukunftLicht()`. Kosten, Waren und Boni stehen in `LH`.
- Grundstücke: Jeder Spieler hat eine feste Nummer `S.p` (auch im Profil als `p`), sieben Plätze je Viertel, auf jedem Gerät gleich. Das eigene Haus nie fest auf `PLATZ[0]` setzen, sondern `ortVon('haus')` verwenden.
