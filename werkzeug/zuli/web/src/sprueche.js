// Was Gaggimann sagt. Er hilft nie, warnt nie rechtzeitig und wiederholt sich nie. Neue Sätze einfach anhängen, kurz und trocken.
export const SPRUCH={
 // Parkplatz: laut, darauf dreht sich der Besitzer um
 laut:['Das ist ein Auto!','Meins ist es nicht!','Hat vier Räder! Hab gezählt!','Schleichst du?','Rot ist es!','Wieso gehst du so komisch?','Der Mann hört uns nicht!','Soll ich hupen?','Schöner See!','Ich bin ganz leise!','Ist das deins?','Der hat einen Anzug an!','Ich steh hier nur!','Da ist noch ein Auto! Weisses!','Hast du Hunger?'],
 ertappt:['Er hat dich gesehen.','Jetzt schaut er.','Das warst du.','Ich hab nichts gesagt.','Du musst leiser sein.'],
 tuer:['Ich sitz hinten. Hinten ist besser.'],
 schluessel:['Schlüssel wär jetzt gut.'],kaputt:['Klingt kaputt.'],rennt:['Er rennt.'],laeuft:['Jetzt brummt es.'],
 // Autobahn
 leer:['Das Lenkrad ist eckig.','Das ist eine Autobahn.','Riecht nach fremdem Auto.','Ich fahr sonst Bus.','Rechts wär auch noch Strasse.','Da war eine Kuh.','Im Handschuhfach sind keine Handschuhe.','Ich müsste mal.','Der Berg ist immer noch da.','Der Sitz ist warm. War schon warm.','Hast du überhaupt einen Ausweis?','Ich hab meinen Znüni vergessen.'],
 laster:['Laster. Gross.','Der ist lang.','Latten. Viele.'],mobil:['Da wohnt einer drin.','Zwei Velos. Und fahren nicht.'],car:['Rentner. Ein ganzer Bus.'],liefer:['Revision und Sanitär. Beides unangenehm.'],
 bruecke:['Brücke.','Noch eine Brücke. Andere.'],tafel:['Da steht Zuli.','Zweitausend Meter. Zu Fuss wär das weit.','Tausend. Vorhin waren es mehr.','Grün ist das Schild.'],
 spur:['Andere Spur.','Links war es auch schön.','Du blinkst nicht.'],
 auffahren:['Der war vor uns.','Der hupt.','Hinten bremst es auch.','Mein Kopf war im Sitz.'],
 radar:['Cheese.'],nachfilm:['Kennst du die?'],
 jagd:['Die blinken schön.','Drei gleiche Autos. Zufall.','Vielleicht haben die es eilig.','DEA. Kenn ich nicht, die Marke.','Die wollen auch in den Zuli.','Fahren die uns nach?','Der hinterste winkt.','Blau steht denen.'],
 schneidet:['Der hat Bremslichter.','Jetzt ist der vorne.','Der ist aber nah.','Du hättest links gekonnt. Vorhin.'],
 draengt:['Der kommt rüber.','Der will auch auf die Spur.','Schau, Schnurrbart.'],
 schubs:['Der hat geschoben.','Hinten sitz ich.','Gratis Anschub.'],
 stoss:['Das hat gescheppert.','Ist ja nicht unseres.','Spiegel ist ab. Oder war das seiner.','Nochmals.'],
 tunnel:['Im Tunnel ist es dunkel.','Orange. Alles orange.','Hier sieht man den See nicht.'],hell:['Jetzt ist es wieder hell.','Tunnel war kurz.'],
 sperre:['Die haben parkiert.','Quer parkiert man nicht.','Die machen zu. Heute ist doch Werktag.'],durch:['Da war eine Lücke.','Das ging noch.','Wieso stehen die da?'],
 michelle:['Töff.','Die hat kein Dach.'],
 verpasst:['Das war der Zuli.','Das war er auch.','Wieder einer.'],raus:['Zuli.'],
 erwischt:['Ich kenn den nicht.','Er ist gefahren.','Ich war nie hier.','Ich hab ihm gesagt, nimm den Bus.','Fragt ihn. Ich sitz hinten.','Guten Tag.']};
/** Verteiler: wähl(lage) gibt einen noch nie gebrauchten Satz oder null. Gemerkt bis der Reiter zugeht */
export function sprecher(sprich){let da;try{da=new Set(JSON.parse(sessionStorage.getItem('zuli-spruch')||'[]'))}catch{da=new Set()}
 let frei=0,wichtig=0;return{
  // rang: 2 sofort, 1 bald, 0 nur in eine Pause hinein
  sag(l,zeit,rang=0){if(rang<2&&zeit<frei+(rang?0:2.2))return null;if(rang===2&&zeit<wichtig)return null;const s=(SPRUCH[l]||[]).find(q=>!da.has(q));if(!s)return null;da.add(s);try{sessionStorage.setItem('zuli-spruch',JSON.stringify([...da]))}catch{}const d=1.25+s.length*.047;frei=zeit+d+.5;wichtig=zeit+.9;sprich(s,d);return s},
  neu(){da.clear();try{sessionStorage.removeItem('zuli-spruch')}catch{}},setz(){frei=wichtig=0}}}
