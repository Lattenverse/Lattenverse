// Lage des Cockpits je Bildformat. Das Cockpitbild ist quadratisch, der Schirm zeigt einen Ausschnitt davon.
// oben: ab welchem Anteil der Schirm beginnt; teil [a,b,y1,y2]: Bild oberhalb y1 um a nach unten geschoben (Spiegel), unterhalb y2 um b (Armaturen)
const lin=(a,b,k)=>a+(b-a)*k;
export function SICHT(w,h){const q=w/h;if(q<.8)return{fov:75,nick:-.115,hoch:1.27,oben:0,teil:[.082,.115,.27,.45]};
 const v=h/w,k=Math.min(1,Math.max(0,(v-.46)/.17));           // 0 flaches Handy quer, 1 Bildschirm 16:10
 return{fov:75,nick:-.115,hoch:1.27,oben:lin(.205,.150,k),teil:[lin(.170,.130,k),lin(-.005,.03,k),.27,.44]}}
