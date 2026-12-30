# Bilder fürs Silvester-Kino neu rechnen

Braucht Python 3.13 mit `bpy` 5.3, `numpy`, `scipy`, `numba`, `pillow`, `OpenEXR`, `pyreadr`. Auf zwei Kernen dauert alles rund eine Stunde. Die Szene braucht 5 GB Speicher, darum das Ufer in vier Stücken rechnen.

1. Höhendaten (SRTM, eine Bogensekunde, gemeinfrei, NASA) der Schweiz holen, zum Beispiel aus dem R-Paket `sdc` von RS-eco: `srtm3_che_1arc.rda`. `hoehen.py` macht daraus `dem.npz`, `gelnetz.py` das Geländenetz `netz.npz`.
2. `render.py 5100 8 z fin` rechnet den Abstand, danach `render.py 5100 24 <ebene> fp<i> <x0,x1,y0,y1>` je Stück 0 bis 3 mit den Grenzen -1.12,-0.55 / -0.57,0.01 / -0.01,0.57 / 0.55,1.12 und immer -.034,.300. Ebenen: `stadt`, `amb`, `L`, `C`, `R`.
3. `mische.py fin 4096` setzt zusammen (Dunst, Dörfer, Lichthöfe), `aus.py fin` schreibt nach `fest/`.
4. `schiff.py "STADT LUZERN" 1`, `schiff.py "URI" 0`, `schiff.py "GALLIA" 2`, danach `schiffpack.py`. Nummer = Zeile im Bild, 1 ist das mittlere Schiff.
5. `leute.py`, danach `leutepack.py`.

Stadt, Häuser und Wahrzeichen stehen in `stadt.py`, das Schiff ist nach Fotos der «Stadt Luzern» gebaut (63,65 m lang, 15,2 m breit). Die Winkel in `render.py` (`TX`, `T0`, `T1`) müssen zu `fest/feuer.js` passen.
