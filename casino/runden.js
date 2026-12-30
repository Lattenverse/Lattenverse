// Geschicklichkeitsspiele der Määs: Eintritt zahlen, Punkte machen, je nach Punkten kommt etwas zurück.
// Mit Gewinn wird nur in den ersten zehn Runden des Tages ausbezahlt, danach gibt es höchstens den Eintritt zurück. So lohnt sich Können, aber nicht endlos.
const RUNDE={max:10,tag:()=>{const d=new Date();return d.getFullYear()*372+d.getMonth()*31+d.getDate()},rest(){const r=M.r;return r&&r[0]===this.tag()?max(0,this.max-r[1]):this.max},
 zaehl(){const n=this.max-this.rest()+1;M.r=[this.tag(),n]},preise(){return WAHL().filter(e=>e<=100)},
 // stufen: [[ab Punkten, Vielfaches]…] aufsteigend
 fach(stufen,p,rest=this.rest()){let f=0;for(const [a,b] of stufen)if(p>=a)f=b;return rest>0?f:min(1,f)},
 tafel:stufen=>stufen.map(([a,b])=>['ab '+fmt(a),b===1?'Eintritt zurück':'× '+fmt(b)]),hinweis(){const r=this.rest();return ['Mit Gewinn heute noch',r+' '+(r===1?'Runde':'Runden')]}};
