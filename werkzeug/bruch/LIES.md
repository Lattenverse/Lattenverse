# Filme und Bilder zum Steinbruch neu rechnen

Braucht Python 3.13 mit `bpy` 5.3, `numpy`, `scipy`, `numba`, `opencv`, `OpenEXR`, `pillow`, `pybullet` und `ffmpeg`. Auf zwei Kernen dauert alles rund vier Stunden. Nie zwei Blender-Läufe gleichzeitig, 8 GB Speicher reichen sonst nicht.

Alles Sichtbare ist mit Cycles (Path Tracing) gerechnet, Fels, Bonsai, Handschuhe und Spital sind selbst erzeugte Geometrie. Der Körper kommt aus MakeHuman (CC0), der Gang aus der CMU-Bewegungsdatenbank, die Kleider aus `werkzeug/dreh/`.

1. Fels: `fels.py` rechnet die Wand (`wand.npz`), `zerlegen.py` schneidet die Bruchstücke heraus (`teile.npz`, `narbe.npz`).
2. Bergsturz: `sturz.py` (Starrkörper mit Bullet, `sturz.npz`), `staub.py` (Strömung auf einem Gitter, `staub/`), `ruhtiefe.py`, dann `fall.py "range(155)" 576 1024 6 fall` und `fallkomp.py "range(155)" fall fk` (Staub mit Selbstschatten dazu).
3. Minispiel: `ziehen.py "range(60)" 576 1024 8 zieh`.
4. Weg: `weg.py mann 10`, `weg.py orte 8`, `held.py`.
5. Spital: `spital.py` (ein Panorama, danach nur noch Drehung in `pano.py`), `ausgang.py ort 720 1280 16`, `mannaus.py "range(108)" 8`, dazu `schwester_film.py "range(100,218,2)" 8` (Lattenschwester am Bettende, gleiches Kostüm wie in der Stadt). `dem.npz` kommt aus `werkzeug/silvester/hoehen.py`.
6. Ton: `klangschnitt.py bogen film_a film_b`. Alles ist gerechnet, die Einschläge kommen aus der Physik.
7. Schnitt: `schnitt.py zugbilder`, dann `weg`, `held`, `heben`, `sturz`, `dunkel`, `spital`, `aus`, am Schluss `zusammen`. Ergebnis in `fertig/`: `a.mp4`, `b.mp4`, `zug.bin`, dazu `klang.m4a` aus `ton/bogen.wav`.

Fahrten mit bewegter Kamera entstehen aus wenigen Stützbildern mit Tiefe (`warp.py`), das spart neun von zehn Bildern. Wer Längen ändert, passt die Zeiten in `klangschnitt.py` und die Untertitel in `bruch/bruch.js` an.
