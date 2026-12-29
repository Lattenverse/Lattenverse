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
- Grundstücke: Alle wohnen in derselben Stadt, keine weiteren Viertel, genau acht Plätze. Jeder Spieler hat eine feste Nummer `S.p` (im Profil `g`), auf jedem Gerät gleich. Neue Plätze nur hinten an `PLATZ` anhängen. Das eigene Haus nie fest auf `PLATZ[0]` setzen, sondern `ortVon('haus')` verwenden.
- Zutritt: Neue Leute brauchen einen Zugangscode. Im Projekt steht nur die Prüfsumme `SCHLOSS`, den Code selbst nie in Dateien oder Commits schreiben. Jedes Spiel prüft den Zutritt über `spielwahl.js` (die Alp selbst im Kopf).
- Rundenlohn: Spiele melden Runden über `stadt-post`, `r:1` heisst Rekord. Meldet ein Spiel am Rundenende mehrere Werte, zählt das als eine Runde, ein Rekord in irgendeinem Wert muss aber erhalten bleiben.
- Oberfläche: aufgeräumt halten. Keine Erklärsätze, keine doppelten Knöpfe (das Kreuz genügt), Schilder erst aus der Nähe. Wohnhäuser in vollen Farben, nicht ausgrauen. Waren schweben immer über den Gebäuden und werden dort eingesammelt. Alle Gebäude und Figuren gleich behandeln, keine Sonderkacheln.
- Neue Gebäude: in `GEB` hinten anhängen, dazu `ORT`, `GROSS`, `JOB`, `ZF`, `ZHOCH`, `hoch()`, `ware()` und die Nachtfarbe. Die Museggmauer hat keine Zukunftsplattform und baut ihre Türme selbst um.
- Graffitis: `S.graf.l` merkt sich die Nummer der Wand in `WAND`. Neue Wände nur hinten anhängen.
- Alp: `alp/trieb.js` enthält die Regeln des Alpabzugs ohne Grafik (in Node testbar), `alp/zug.js` Bild, Steuerung und Ton, `alp/spiel.js` Ausbau und Aufträge. Neue Level so prüfen, dass sie schaffbar bleiben.
- Sozialarbeiter: Texte in `SOZ_START`, `SOZ_THEMA`, `SOZ_LOS` und `SOZ_BILANZ`. Jede Antwort hat ihre eigene Reaktion, die genau auf sie eingeht. Gemerkte Antworten kommen in der Bilanz wieder vor.
- Wege: Alles steht in `GASSEN`, `ZEBRA` und `PLAETZE`. Daraus entstehen Zeichnung, Kreuzungen und das Laufnetz von selbst, keine Knotennummern von Hand. Gassen gerade führen, im Süden in den zwei Richtungen der Grundstücke, Enden unter Strasse oder Quai laufen lassen, nichts quer durch ein Grundstück. Über die Fahrbahn geht es nur auf Streifen. Bäume weichen über `imWeg()` von selbst aus.
- Casino, Saal: `casino/saal.js` ist der begehbare Saal. Er läuft als eigener `mode='casino'` in der Stadt-Engine (`index.html` lädt ihn am Schluss, `frame()` ruft `SAAL.bild(dt)`) und nutzt deren Zeichner und Figuren. Möbel stehen in `M`, Sitzplätze und Stammgäste in `SITZ`, Laufziele in `ZIELE`, die Bühnennummern in `NR`/`nummer()`. Neue Möbel mit `stelle()` eintragen (`blk` = Hindernis für die Laufwege, `tipp` = was beim Antippen passiert), neue Spiele in `SPIEL` und `PLATZ_AM`. `?ort=casino&tisch=…` führt direkt an den Tisch, `casino/` leitet dorthin um.
- Casino, Spiele: `buch/` (Slots), `roulette/`, `blackjack/`, `poker/`, `plinko/`, `drache/`. Gemeinsames liegt in `casino/`: `buch.js` und `regeln.js` enthalten alle Regeln und Auszahlungen ohne Grafik (in Node testbar, Auszahlquote rund 97 %, Blackjack 99 %, bei Änderungen über Millionen Runden nachrechnen), `tisch.js` Kasse, Ton und Rahmen, `karten.js` das Kartendeck, `board.js` die Ranglisten (`mal`, `flug`, `serie`, gleich wie in `index.html`). Gespielt wird nur mit CBD-Blüten: `casino.d` ist die Differenz, die Stadt verbucht sie in `kasse()`. Der Ausgang wird immer verbucht, bevor sich etwas dreht. Nie echtes Geld.
- Mehrere Geräte: `sichern()` lädt erst hoch, wenn `abgleich()` geprüft hat, ob ein anderes Gerät Neueres gesichert hat (`S.wolke`, `S.rein`). Unverändert → übernehmen, auf beiden weitergespielt → `zusammen()`. Automatisches Speichern ohne Zutun immer mit `save(1)`, sonst gilt der Stand als verändert. Neue Felder in `S`, die nur wachsen, in `zusammen()` eintragen.
