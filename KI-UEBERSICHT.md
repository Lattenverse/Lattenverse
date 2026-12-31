# Lattenverse: Übersicht für KI-Modelle

Zuerst `AGENTS.md` lesen, dort stehen die verbindlichen Regeln. Diese Datei erklärt nur den Aufbau.

- Live: https://lattenverse.github.io/Lattenverse/ (GitHub Pages, Zweig `main`)
- Technik: HTML5-Canvas und JavaScript, kein Build, keine Abhängigkeiten. Spielstand in `localStorage`.
- Hauptziel: Handy im Hoch- und Querformat, dazu Desktop.

## Aufbau
- `index.html`: die Stadt mit Karte, Gebäuden (15 Stufen), Figuren, Wirtschaft (`LH`), Konto und Rangliste (`BOARD`).
- Währung: THC-Blüten, reines Spielgeld. Dazu Latten und Edelsteine.
- `casino/`: begehbarer Saal, Slots, `tisch.js` als Unterbau für `roulette/`, `blackjack/`, `poker/`, `plinko/`, `drache/`, dazu Rausch und Schlägerei.
- `keller/`: Anbau mit DEA, Razzia und Zelle. `crew/`: Rap-Crew in der Stadt.
- `hafen/`: Schiffstation, Segelhafen, Boote fahren. `lido/`: Strandbad und Rutschen. `bahnhof/`: Bahnhof und Züge. `globus/`: Fasnachtsglobus, begehbarer Laden mit Kostümen, Chef und Cyborg-Stubenfliege.
- `maes/`: Lozärner Määs zum Herumlaufen mit Riesenrad, dazu `muenz/` (Münzschieber), `kran/` (Greifautomat), `western/`, `box/`, `putsch/`.
- `guetsch/`: Hotel Château Gütsch. `fauna/`: Nachtklub Fauna zum Reingehen, mit Tanzspiel im Takt.
- `fest/`: Feste nach Datum. Silvesterfeuerwerk als WebGL-Kino mit Musik vor einem gerechneten 3D-Panorama von Luzern, gestartet von drei Dampfschiffen, Bilder als `.webp`, Blender-Skripte dazu in `werkzeug/silvester/` (`?probe=silvester`) und Dreikönigskuchen (`?probe=koenig`).
- `dreh/`: Videodreh am Bahnhof. `jagd.js` ist die Schnitzeljagd in der Stadt (nach gewonnenem Rap-Battle acht Leute anwerben, mit kleinen Aufgaben), `index.html` mit `film.js` der Musikfilm in Echtzeit-3D (three.js) über den ganzen Song, in dem man im Hintergrund mitspielt. Quellen und Blender-Skripte in `werkzeug/dreh/`.
- `spital/`: Spital mit der Lattenschwester, Visite als kleines Fragespiel.
- `app/`, `app.webmanifest`: Symbole und Beschreibung, damit man die Stadt als App auf den Startbildschirm legen kann.
- `wohnen/`: Häuser von innen. `moebel.js` Katalog und Zeichnungen, `wohnen.js` Raum mit Blick auf Luzern, Einrichten, Besuch bei Nachbarn. Einrichtung im Profil als kurzer Text (`wo`).
- `bruch/`: Steinbruch mit dem Kräutermann, der durch die Stadt spaziert und beim ersten Mal von selbst fragt. Zwei mit Path Tracing gerechnete Filme und dazwischen ein Minispiel, in dem man einen Bonsai aus dem Fels reisst. Danach Bergsturz und Spital. Blender-, Physik-, Staub- und Tonskripte in `werkzeug/bruch/`.
- `zuli/`: Gartencenter ausserhalb der Karte, mit Gaggimann. `stadt.js` (Frage, Einkauf buchen, Bonsi im Garten), `arten.js` (25 Bonsi mit Preisen), `klein.webp` (Bilder für den Garten). Die Halle ist ein Panorama zum Umsehen mit Drehtellern.
- `zuli/`: mit Gaggimann in den Zuli. `index.html` mit `seite.js` ist die Fahrt: Anschleichen auf dem Parkplatz, Motor starten, Autobahn in Echtzeit-3D (three.js) mit Innenspiegel, Tunnel, Radar, Verfolgung durch die DEA, Strassensperre und Ausfahrt, danach die Halle. Regeln ohne Grafik in `werkzeug/zuli/web/src/jagd.js` (in Node testbar), gerechnetes Licht und Fahrzeuge aus Blender, Skripte in `werkzeug/zuli/`.
- `live/`: wer online ist, gemeinsam im Casino, im Shop, im Fauna und an der Määs, feste Grüsse. `stimme/`: Murmelstimmen.
- `freistoss/`: Freistoss in der Lattenarena. `doener/`: Taube Döner. `show/`: Latte or No Latte im Fernsehstudio.
- Weitere Spiele: `longboard`, `ausbruch`, `angry`, `jump`, `ninja`, `jade`, `jadefall`, `gaggi`, `rohr`, `kanzlei`, `anwalt`, `knast`, `spray`, `sevderus`, `wirzqueerli`, `michelle`, `alp`.
- `musik.js`: gemeinsame Musik, `ruhig.mp3` als Hintergrund, `lied.mp3` nur im Rapduell und an wenigen Stellen. `spielwahl.js`: Spielhalle.
- `regeln.js` in mehreren Ordnern: Spielregeln ohne Grafik, mit Node prüfbar.

## Neues Gebäude oder Spiel
In `index.html` eintragen: `GEB`, `RANG`, `ORT`, `GROSS`, `GASSEN`, `JOB`, `hoch`, `ZF`, `ZHOCH`, `ware`, `wareName`, `GID`, `EIGEN`. Spiele zusätzlich in `spielwahl.js`, Vorschaubild `<spiel>.jpg` (780×1170) und Ranglisten-Namen in `index.html` und `casino/board.js` (beide gleich halten).

## Offen
- Auf echten Handys und mit echtem Ton ungeprüft: Häuser von innen, Keller, Rap-Crew, Freistoss, Show, Boote, Rutschen, Bahnhof, Fasnachtsglobus, Schnitzeljagd zum Videodreh, Steinbruch, Määs mit allen Spielen, Nachtklub Fauna, Ultimates auf der Bühne, Live-Grüsse, Stimmen.
- Auf echten Handys und mit echtem Ton ungeprüft: Keller, Rap-Crew, Freistoss, Show, Boote, Rutschen, Bahnhof, Fasnachtsglobus, Schnitzeljagd zum Videodreh, Steinbruch, Fahrt zum Zuli, Määs mit allen Spielen, Nachtklub Fauna, Ultimates auf der Bühne, Live-Grüsse, Stimmen.
- Gesamtrangliste nur mit erfundenen Einträgen geprüft, nicht gegen die echten Server.
- Optik: Häuserzeilen wiederholen sich, Autos überdecken sich in Kurven, Namensschild von Haus und Figur steht manchmal doppelt, einfache Flachdächer (KKL, Revision, Bahnhof) wirken leerer als das Casino.
