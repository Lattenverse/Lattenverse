# Fahrt zum Zuli neu bauen

Das Spiel braucht diesen Ordner nicht. Er enthält die Quellen der Seite `zuli/index.html` und die Skripte, die ihre Bilder und Töne rechnen.

Quellen: Cockpit aus «Car Concept» von Eric Chadwick (Darmstadt Graphics Group, CC BY 4.0, nach einem CC0-Modell von Unity Fan, Logos entfernt), Körper aus MakeHuman (CC0), Gang aus der CMU-Bewegungsdatenbank, three.js (MIT). Alles andere ist selbst gebaut oder gerechnet. Sie liegen nicht hier, das Auto wird unter `q/car.glb` erwartet. Einige Blender-Skripte nutzen Teile aus `werkzeug/bruch/` und `werkzeug/dreh/`.

1. Bilder (Python 3.13 mit `bpy`, `numpy`, `opencv`, `OpenEXR`, `pillow`), nie zwei Läufe gleichzeitig:
   - `strecke3d.py fahrbahn,wiese,baeume` und `strecke3d.py rundum 4096 16` → `fz/strasse.exr`, `wiese.exr`, `baum0..5.exr`, `rundum.exr`
   - `wagen3d.py dea,laster,liefer,mobil,car 1024 48` → je Fahrzeug `fz/<name>.npy` (gebackenes Licht), `.npz` (Netz), `s_<name>.png` (Schatten)
   - `cockpit.py r 1280 64` → `ck/innen_*.exr`, `ck/rad_*.exr`
   - `park_film.py weg|herr|gaggi|start` → `pk/`
2. `packen_fahrt.py` (oder nur Teile: `welt`, `fz`, `ck`, `park`) macht daraus WebP und `fz.bin.gz` in `web/aus/`. `platzhalter.py` füllt vorläufig, was auf dem Parkplatz noch fehlt. Farben sind als `sqrt(c/4)` abgelegt, Achsen: Blender vorwärts +y ist im Spiel −z.
   - Halle und Bonsi: `arten.py` und `bonsi3d.py` bauen die 25 Bäume, `halle.py p 4800 16 aus/halle.exr` das Rundbild, `dreh3d.py "range(25)" "range(36)" 8` → `dr/NN_FF.exr`, `klein3d.py` → `kl/NN.exr`. `packen_halle.py halle,alle,klein` macht daraus `halle.webp`, `b00..24.bin` (36 Bilder je Baum) und `klein.webp`.
   - Michelle: `michelle4.py` (Figur im Lederanzug), `motorrad.py` (eigener Entwurf), `film.sh` rechnet mit `mi_film.py` die vier Einstellungen der Filmszene nach `mf/`, `ton_film.py` den Ton, `schnitt_film.py` schneidet alles zu `web/aus/michelle.mp4` (24 Bilder je Sekunde, Standbild mit Name von 3,9 bis 5,4 s, siehe `NAME` in `seite.js`). `moto3d.py 1024 32` macht daraus das Fahrzeug `michelle` für die Autobahn.
3. `ton_fahrt.py` rechnet Geräusche und Musik (`klang.m4a`, `musik.m4a`) und schreibt ihre Lage nach `web/src/bogen.js`.
4. `bau_fahrt.sh <Ordner des Projekts>` bündelt `web/src/` mit esbuild und kopiert alles nach `zuli/`. Vorher in `web/` `npm install`. Bei neuen Dateien `V` in `src/seite.js` und `?v=` in `seite.html` hochzählen.

`web/src/`: `jagd.js` Regeln ohne Grafik (Probe: `probe_jagd.mjs`), `fahrt.js` Bild der Autobahn mit Spiegel, Unschärfe und Filmkurve, `sicht.js` Lage des Cockpits je Bildformat, `park.js` Anschleichen, `auto.js` Motor starten, `klang.js` Ton, `sprueche.js` was Gaggimann sagt, `laden.js` Dateien lesen, `seite.js` Ablauf und Steuerung.

Neue Fahrzeuge: im gleichen Format nach `fz/` legen und packen, die Regeln nehmen `kombi` und `klein` von selbst in den Verkehr auf, `michelle` überholt im letzten Abschnitt auf dem Motorrad und fährt links voraus. Lampen und Umlackierungen je Fahrzeug stehen in `LAMPEN` und `LACK` in `fahrt.js`.
