# Videodreh: so entsteht der Film

Alles in diesem Ordner erzeugt die Daten in `dreh/`. Das Spiel selbst braucht die Skripte nicht.

Quellen: Körper, Gelenke, Köpfe und Gewichte von MakeHuman/MPFB (Daten CC0), Haut aus dem öffentlichen MakeHuman-Datensatz (Public Domain), Bewegungen aus der CMU Motion Capture Database (mocap.cs.cmu.edu, frei verwendbar), Schriften von Google Fonts (OFL), three.js (MIT). Sie liegen nicht hier, erwartet werden sie unter `quellen/` und `fonts/`.

Reihenfolge (Python 3 mit `bpy`, `numpy`, `scipy`, `pillow`, `gpytoolbox`, dazu Node mit `three` und `esbuild`):

1. `kleider.py trainer jeans shorts`, danach `kleider.py hoodie trikot puffer`: schneidet Kleider aus dem Körper und lässt sie in Blender fallen.
2. `teile2.py` (nutzt `teile.py`, `requisiten.py`): baut Köpfe, Hände, Kleider, Schmuck, Haare, Auto und Kamera, schreibt `web/teile.json` und `web/teile.bin.gz`.
3. `clips.py` (nutzt `mocap.py`): überträgt die Bewegungen auf das Skelett und zieht jeden Akzent auf die Achtel von 95 BPM.
4. `druck.py`, `hauttex.py`, `graffiti.py`: Aufdrucke, Haut und Graffiti.
5. `saetze.py 40 perron unterfuehrung vorplatz` (nutzt `kulisse.py`): baut die drei Kulissen und backt das Licht in drei Gruppen, rund 45 Minuten. `satzex.py` schreibt daraus `licht_*.webp` und `satz_*.bin.gz`.
6. `lippen.py`: Lautstärke und Klang der Stimme, 30 Werte je Sekunde, für die Lippen. Kein Text.
7. `esbuild src/seite.js --bundle --minify --format=iife --target=es2020` ergibt `dreh/film.js`.

`src/film.js` ist die Regie: `SZ` enthält alle Einstellungen mit Takt, Kulisse, Farben, Kamera, Figuren und Platz des Spielers. `R0` legt fest, wer die drei Parts rappt.

Haare: `haare1.py` (Rapper, Spieler) und `haare2.py` (Michelle) setzen Wurzeln und Leitsträhnen, `src/haare.js` macht daraus jede Strähne einzeln und beleuchtet sie. Vorher müssen `teile2.py` und `teile3.py` gelaufen sein, sie schreiben die Kopfdaten. `teile3.py` baut Michelle mit eigenem Skelett. Alles, was zum Rapvideo-Klischee gehört (lila Becher, Butter, Geldregen, Fahnen, Pumpgun, Glitzern), steht in `src/extra.js`, was wann kommt in `ZU` in `src/film.js`.
