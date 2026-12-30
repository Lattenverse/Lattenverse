(()=>{var Zu=0,Xc=1,Ju=2;var kr=1,Ku=2,ws=3,Gi=0,zn=1,Tn=2,Vr=0,Ts=1,xi=2,Yc=3,Zc=4,$u=5;var Gr=100,ju=101,Qu=102,ef=103,tf=104,nf=200,rf=201,sf=202,af=203,Jc=204,Kc=205,of=206,lf=207,cf=208,hf=209,uf=210,ff=211,df=212,pf=213,mf=214,xo=0,_o=1,yo=2,ps=3,Mo=4,bo=5,So=6,wo=7,$c=0,gf=1,vf=2,_i=0,jc=1,Qc=2,eh=3,th=4,nh=5,ih=6,rh=7,zc="attached",xf="detached",sh=300,fr=301,Ar=302,xa=303,_a=304,ms=1e3,zi=1001,To=1002,tn=1003,Jo=1004;var ah=1005;var rn=1006,_f=1007;var li=1008;var Qn=1009,oh=1010,lh=1011,As=1012,Ko=1013,ci=1014,Nn=1015,Bn=1016,$o=1017,jo=1018,Hr=1020,ch=35902,hh=35899,uh=1021,fh=1022,ei=1023,Bi=1026,Hi=1027,Qo=1028,el=1029,Er=1030,tl=1031;var nl=1033,ya=33776,Ma=33777,ba=33778,Sa=33779,il=35840,rl=35841,sl=35842,al=35843,ol=36196,ll=37492,cl=37496,hl=37488,ul=37489,wa=37490,fl=37491,dl=37808,pl=37809,ml=37810,gl=37811,vl=37812,xl=37813,_l=37814,yl=37815,Ml=37816,bl=37817,Sl=37818,wl=37819,Tl=37820,Al=37821,El=36492,Rl=36494,Cl=36495,Il=36283,Pl=36284,Ta=36285,Ll=36286;var $s=2300,Ao=2301,mo=2302,Bc=2303,kc=2400,Vc=2401,Gc=2402;var yf=3200;var Dl=0,Mf=1,dr="",Dn="srgb",yr="srgb-linear",js="linear",Yt="srgb";var go=7680;var bf=519,Sf=512,wf=513,Tf=514,dh=515,Af=516,Ef=517,ph=518,mh=519,Rf=35044;var gh="300 es",gi=2e3,gs=2001;function ap(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var op={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(op.Float16Array=Float16Array);function lp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function vs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cf(){let i=vs("canvas");return i.style.display="block",i}var fu={},xs=null;function vh(...i){let e="THREE."+i.shift();xs?xs("log",e,...i):console.log(e,...i)}function If(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function rt(...i){i=If(i);let e="THREE."+i.shift();if(xs)xs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ht(...i){i=If(i);let e="THREE."+i.shift();if(xs)xs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function vi(...i){let e=i.join(" ");e in fu||(fu[e]=!0,rt(...i))}function Pf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Lf={[xo]:xo,[yo]:So,[Mo]:Mo,[ps]:bo,[_o]:_o,[So]:yo,[wo]:wo,[bo]:ps},ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var cc=Math.PI/180,Qs=180/Math.PI;function Es(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[t&63|128]+kn[t>>8&255]+"-"+kn[t>>16&255]+kn[t>>24&255]+kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]).toLowerCase()}function Ct(i,e,t){return Math.max(e,Math.min(t,i))}function cp(i,e){return(i%e+e)%e}function hc(i,e,t){return(1-t)*i+t*e}function Nl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function xh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=xh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function up(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=xh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var wh=class wh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wh.prototype.isVector2=!0;var Qe=wh,sn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3],h=s[a+0],d=s[a+1],v=s[a+2],b=s[a+3];if(f!==b||l!==h||c!==d||u!==v){let m=l*h+c*d+u*v+f*b;m<0&&(h=-h,d=-d,v=-v,b=-b,m=-m);let g=1-o;if(m<.9995){let S=Math.acos(m),C=Math.sin(S);g=Math.sin(g*S)/C,o=Math.sin(o*S)/C,l=l*g+h*o,c=c*g+d*o,u=u*g+v*o,f=f*g+b*o}else{l=l*g+h*o,c=c*g+d*o,u=u*g+v*o,f=f*g+b*o;let S=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=S,c*=S,u*=S,f*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[a],h=s[a+1],d=s[a+2],v=s[a+3];return e[t]=o*v+u*f+l*d-c*h,e[t+1]=l*v+u*h+c*f-o*d,e[t+2]=c*v+u*d+o*h-l*f,e[t+3]=u*v-o*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),f=o(s/2),h=l(n/2),d=l(r/2),v=l(s/2);switch(a){case"XYZ":this._x=h*u*f+c*d*v,this._y=c*d*f-h*u*v,this._z=c*u*v+h*d*f,this._w=c*u*f-h*d*v;break;case"YXZ":this._x=h*u*f+c*d*v,this._y=c*d*f-h*u*v,this._z=c*u*v-h*d*f,this._w=c*u*f+h*d*v;break;case"ZXY":this._x=h*u*f-c*d*v,this._y=c*d*f+h*u*v,this._z=c*u*v+h*d*f,this._w=c*u*f-h*d*v;break;case"ZYX":this._x=h*u*f-c*d*v,this._y=c*d*f+h*u*v,this._z=c*u*v-h*d*f,this._w=c*u*f+h*d*v;break;case"YZX":this._x=h*u*f+c*d*v,this._y=c*d*f+h*u*v,this._z=c*u*v-h*d*f,this._w=c*u*f-h*d*v;break;case"XZY":this._x=h*u*f-c*d*v,this._y=c*d*f-h*u*v,this._z=c*u*v+h*d*f,this._w=c*u*f+h*d*v;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Th=class Th{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(du.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(du.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),u=2*(o*t-s*r),f=2*(s*n-a*t);return this.x=t+l*c+a*f-o*u,this.y=n+l*u+o*c-s*f,this.z=r+l*f+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return uc.copy(this).projectOnVector(e),this.sub(uc)}reflect(e){return this.sub(uc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Th.prototype.isVector3=!0;var U=Th,uc=new U,du=new sn,Ah=class Ah{constructor(e,t,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],v=n[8],b=r[0],m=r[3],g=r[6],S=r[1],C=r[4],E=r[7],R=r[2],T=r[5],p=r[8];return s[0]=a*b+o*S+l*R,s[3]=a*m+o*C+l*T,s[6]=a*g+o*E+l*p,s[1]=c*b+u*S+f*R,s[4]=c*m+u*C+f*T,s[7]=c*g+u*E+f*p,s[2]=h*b+d*S+v*R,s[5]=h*m+d*C+v*T,s[8]=h*g+d*E+v*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,h=o*l-u*s,d=c*s-a*l,v=t*f+n*h+r*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/v;return e[0]=f*b,e[1]=(r*c-u*n)*b,e[2]=(o*n-r*a)*b,e[3]=h*b,e[4]=(u*t-r*l)*b,e[5]=(r*s-o*t)*b,e[6]=d*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*s)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fc.makeScale(e,t)),this}rotate(e){return vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fc.makeRotation(-e)),this}translate(e,t){return vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ah.prototype.isMatrix3=!0;var mt=Ah,fc=new mt,pu=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mu=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fp(){let i={enabled:!0,workingColorSpace:yr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Yt&&(r.r=lr(r.r),r.g=lr(r.g),r.b=lr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Yt&&(r.r=ds(r.r),r.g=ds(r.g),r.b=ds(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===dr?js:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yr]:{primaries:e,whitePoint:n,transfer:js,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dn},outputColorSpaceConfig:{drawingBufferColorSpace:Dn}},[Dn]:{primaries:e,whitePoint:n,transfer:Yt,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dn}}}),i}var Ft=fp();function lr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var jr,Eo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{jr===void 0&&(jr=vs("canvas")),jr.width=e.width,jr.height=e.height;let r=jr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=jr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=lr(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(lr(t[n]/255)*255):t[n]=lr(t[n]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},dp=0,_s=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(dc(r[a].image)):s.push(dc(r[a]))}else s=dc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function dc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Eo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}var pp=0,pc=new U,Gn=class i extends ki{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=zi,r=zi,s=rn,a=li,o=ei,l=Qn,c=i.DEFAULT_ANISOTROPY,u=dr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Es(),this.name="",this.source=new _s(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pc).x}get height(){return this.source.getSize(pc).y}get depth(){return this.source.getSize(pc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ms:e.x=e.x-Math.floor(e.x);break;case zi:e.x=e.x<0?0:1;break;case To:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ms:e.y=e.y-Math.floor(e.y);break;case zi:e.y=e.y<0?0:1;break;case To:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=sh;Gn.DEFAULT_ANISOTROPY=1;var Eh=class Eh{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ct(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],v=l[9],b=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-b)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+b)<.1&&Math.abs(v+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,E=(d+1)/2,R=(g+1)/2,T=(u+h)/4,p=(f+b)/4,w=(v+m)/4;return C>E&&C>R?C<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(C),r=T/n,s=p/n):E>R?E<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),n=T/r,s=w/r):R<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),n=p/s,r=w/s),this.set(n,r,s,t),this}let S=Math.sqrt((m-v)*(m-v)+(f-b)*(f-b)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(m-v)/S,this.y=(f-b)/S,this.z=(h-u)/S,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Eh.prototype.isVector4=!0;var vt=Eh,Ro=class extends ki{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Gn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new _s(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends Ro{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ea=class extends Gn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=tn,this.minFilter=tn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Co=class extends Gn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=tn,this.minFilter=tn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Zo=class Zo{constructor(e,t,n,r,s,a,o,l,c,u,f,h,d,v,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,u,f,h,d,v,b,m)}set(e,t,n,r,s,a,o,l,c,u,f,h,d,v,b,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=v,g[11]=b,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zo().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Qr.setFromMatrixColumn(e,0).length(),s=1/Qr.setFromMatrixColumn(e,1).length(),a=1/Qr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=a*u,d=a*f,v=o*u,b=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+v*c,t[5]=h-b*c,t[9]=-o*l,t[2]=b-h*c,t[6]=v+d*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,v=c*u,b=c*f;t[0]=h+b*o,t[4]=v*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-v,t[6]=b+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,v=c*u,b=c*f;t[0]=h-b*o,t[4]=-a*f,t[8]=v+d*o,t[1]=d+v*o,t[5]=a*u,t[9]=b-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,d=a*f,v=o*u,b=o*f;t[0]=l*u,t[4]=v*c-d,t[8]=h*c+b,t[1]=l*f,t[5]=b*c+h,t[9]=d*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,d=a*c,v=o*l,b=o*c;t[0]=l*u,t[4]=b-h*f,t[8]=v*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*f+v,t[10]=h-b*f}else if(e.order==="XZY"){let h=a*l,d=a*c,v=o*l,b=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+b,t[5]=a*u,t[9]=d*f-v,t[2]=v*f-d,t[6]=o*u,t[10]=b*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mp,e,gp)}lookAt(e,t,n){let r=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),gr.crossVectors(n,ni),gr.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),gr.crossVectors(n,ni)),gr.normalize(),Va.crossVectors(ni,gr),r[0]=gr.x,r[4]=Va.x,r[8]=ni.x,r[1]=gr.y,r[5]=Va.y,r[9]=ni.y,r[2]=gr.z,r[6]=Va.z,r[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],v=n[2],b=n[6],m=n[10],g=n[14],S=n[3],C=n[7],E=n[11],R=n[15],T=r[0],p=r[4],w=r[8],N=r[12],D=r[1],H=r[5],X=r[9],B=r[13],q=r[2],K=r[6],ie=r[10],W=r[14],se=r[3],J=r[7],te=r[11],_e=r[15];return s[0]=a*T+o*D+l*q+c*se,s[4]=a*p+o*H+l*K+c*J,s[8]=a*w+o*X+l*ie+c*te,s[12]=a*N+o*B+l*W+c*_e,s[1]=u*T+f*D+h*q+d*se,s[5]=u*p+f*H+h*K+d*J,s[9]=u*w+f*X+h*ie+d*te,s[13]=u*N+f*B+h*W+d*_e,s[2]=v*T+b*D+m*q+g*se,s[6]=v*p+b*H+m*K+g*J,s[10]=v*w+b*X+m*ie+g*te,s[14]=v*N+b*B+m*W+g*_e,s[3]=S*T+C*D+E*q+R*se,s[7]=S*p+C*H+E*K+R*J,s[11]=S*w+C*X+E*ie+R*te,s[15]=S*N+C*B+E*W+R*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],v=e[3],b=e[7],m=e[11],g=e[15],S=l*d-c*h,C=o*d-c*f,E=o*h-l*f,R=a*d-c*u,T=a*h-l*u,p=a*f-o*u;return t*(b*S-m*C+g*E)-n*(v*S-m*R+g*T)+r*(v*C-b*R+g*p)-s*(v*E-b*T+m*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(s*u-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],v=e[12],b=e[13],m=e[14],g=e[15],S=t*o-n*a,C=t*l-r*a,E=t*c-s*a,R=n*l-r*o,T=n*c-s*o,p=r*c-s*l,w=u*b-f*v,N=u*m-h*v,D=u*g-d*v,H=f*m-h*b,X=f*g-d*b,B=h*g-d*m,q=S*B-C*X+E*H+R*D-T*N+p*w;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/q;return e[0]=(o*B-l*X+c*H)*K,e[1]=(r*X-n*B-s*H)*K,e[2]=(b*p-m*T+g*R)*K,e[3]=(h*T-f*p-d*R)*K,e[4]=(l*D-a*B-c*N)*K,e[5]=(t*B-r*D+s*N)*K,e[6]=(m*E-v*p-g*C)*K,e[7]=(u*p-h*E+d*C)*K,e[8]=(a*X-o*D+c*w)*K,e[9]=(n*D-t*X-s*w)*K,e[10]=(v*T-b*E+g*S)*K,e[11]=(f*E-u*T-d*S)*K,e[12]=(o*N-a*H-l*w)*K,e[13]=(t*H-n*N+r*w)*K,e[14]=(b*C-v*R-m*S)*K,e[15]=(u*R-f*C+h*S)*K,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,f=o+o,h=s*c,d=s*u,v=s*f,b=a*u,m=a*f,g=o*f,S=l*c,C=l*u,E=l*f,R=n.x,T=n.y,p=n.z;return r[0]=(1-(b+g))*R,r[1]=(d+E)*R,r[2]=(v-C)*R,r[3]=0,r[4]=(d-E)*T,r[5]=(1-(h+g))*T,r[6]=(m+S)*T,r[7]=0,r[8]=(v+C)*p,r[9]=(m-S)*p,r[10]=(1-(h+b))*p,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Qr.set(r[0],r[1],r[2]).length(),o=Qr.set(r[4],r[5],r[6]).length(),l=Qr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Si.copy(this);let c=1/a,u=1/o,f=1/l;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=u,Si.elements[5]*=u,Si.elements[6]*=u,Si.elements[8]*=f,Si.elements[9]*=f,Si.elements[10]*=f,t.setFromRotationMatrix(Si),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=gi,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(n-r),h=(t+e)/(t-e),d=(n+r)/(n-r),v,b;if(l)v=s/(a-s),b=a*s/(a-s);else if(o===gi)v=-(a+s)/(a-s),b=-2*a*s/(a-s);else if(o===gs)v=-a/(a-s),b=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=gi,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-r),h=-(t+e)/(t-e),d=-(n+r)/(n-r),v,b;if(l)v=1/(a-s),b=a/(a-s);else if(o===gi)v=-2/(a-s),b=-(a+s)/(a-s);else if(o===gs)v=-1/(a-s),b=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=v,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Zo.prototype.isMatrix4=!0;var ft=Zo,Qr=new U,Si=new ft,mp=new U(0,0,0),gp=new U(1,1,1),gr=new U,Va=new U,ni=new U,gu=new ft,vu=new sn,On=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vu.setFromEuler(this),this.setFromQuaternion(vu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var ta=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vp=0,xu=new U,es=new sn,ir=new ft,Ga=new U,Hs=new U,xp=new U,_p=new sn,_u=new U(1,0,0),yu=new U(0,1,0),Mu=new U(0,0,1),bu={type:"added"},yp={type:"removed"},ts={type:"childadded",child:null},mc={type:"childremoved",child:null},gc=!0,vc=!0,hn=class i extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new On,n=new sn,r=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ft},normalMatrix:{value:new mt}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=gc,this.matrixWorldAutoUpdate=vc,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return es.setFromAxisAngle(e,t),this.quaternion.multiply(es),this}rotateOnWorldAxis(e,t){return es.setFromAxisAngle(e,t),this.quaternion.premultiply(es),this}rotateX(e){return this.rotateOnAxis(_u,e)}rotateY(e){return this.rotateOnAxis(yu,e)}rotateZ(e){return this.rotateOnAxis(Mu,e)}translateOnAxis(e,t){return xu.copy(e).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_u,e)}translateY(e){return this.translateOnAxis(yu,e)}translateZ(e){return this.translateOnAxis(Mu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ir.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ga.copy(e):Ga.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ir.lookAt(Hs,Ga,this.up):ir.lookAt(Ga,Hs,this.up),this.quaternion.setFromRotationMatrix(ir),r&&(ir.extractRotation(r.matrixWorld),es.setFromRotationMatrix(ir),this.quaternion.premultiply(es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bu),ts.child=e,this.dispatchEvent(ts),ts.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yp),mc.child=e,this.dispatchEvent(mc),mc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ir.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ir.multiply(e.parent.matrixWorld)),e.applyMatrix4(ir),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bu),ts.child=e,this.dispatchEvent(ts),ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,e,xp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,_p,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=r,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vc=e}};hn.DEFAULT_UP=new U(0,1,0);var Ei=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mp={type:"move"},ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),g=this._getHandJoint(c,b);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,v=.005;c.inputState.pinching&&h>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mp)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ei;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function xc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ft.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ft.workingColorSpace){if(e=cp(e,1),t=Ct(t,0,1),n=Ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=xc(a,s,e+1/3),this.g=xc(a,s,e),this.b=xc(a,s,e-1/3)}return Ft.colorSpaceToWorking(this,r),this}setStyle(e,t=Dn){function n(s){s!==void 0&&parseFloat(s)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dn){let n=Df[e.toLowerCase()];return n!==void 0?this.setHex(n,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}copyLinearToSRGB(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dn){return Ft.workingToColorSpace(Vn.copy(this),e),Math.round(Ct(Vn.r*255,0,255))*65536+Math.round(Ct(Vn.g*255,0,255))*256+Math.round(Ct(Vn.b*255,0,255))}getHexString(e=Dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.workingToColorSpace(Vn.copy(this),t);let n=Vn.r,r=Vn.g,s=Vn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ft.workingColorSpace){return Ft.workingToColorSpace(Vn.copy(this),t),e.r=Vn.r,e.g=Vn.g,e.b=Vn.b,e}getStyle(e=Dn){Ft.workingToColorSpace(Vn.copy(this),e);let t=Vn.r,n=Vn.g,r=Vn.b;return e!==Dn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(Dr),wi.s===0&&(wi.h=Dr.h),Dr.s===0&&(Dr.h=wi.h);let n=hc(wi.h,Dr.h,t),r=hc(wi.s,Dr.s,t),s=hc(wi.l,Dr.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new ke;ke.NAMES=Df;var zr=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ti=new U,rr=new U,_c=new U,sr=new U,ns=new U,is=new U,Su=new U,yc=new U,Mc=new U,bc=new U,Sc=new vt,wc=new vt,Tc=new vt,na=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ti.subVectors(e,t),r.cross(Ti);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Ti.subVectors(r,t),rr.subVectors(n,t),_c.subVectors(e,t);let a=Ti.dot(Ti),o=Ti.dot(rr),l=Ti.dot(_c),c=rr.dot(rr),u=rr.dot(_c),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,v=(a*u-o*l)*h;return s.set(1-d-v,v,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,sr)===null?!1:sr.x>=0&&sr.y>=0&&sr.x+sr.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,sr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,sr.x),l.addScaledVector(a,sr.y),l.addScaledVector(o,sr.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Sc.setScalar(0),wc.setScalar(0),Tc.setScalar(0),Sc.fromBufferAttribute(e,t),wc.fromBufferAttribute(e,n),Tc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Sc,s.x),a.addScaledVector(wc,s.y),a.addScaledVector(Tc,s.z),a}static isFrontFacing(e,t,n,r){return Ti.subVectors(n,t),rr.subVectors(e,t),Ti.cross(rr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),rr.subVectors(this.a,this.b),Ti.cross(rr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;ns.subVectors(r,n),is.subVectors(s,n),yc.subVectors(e,n);let l=ns.dot(yc),c=is.dot(yc);if(l<=0&&c<=0)return t.copy(n);Mc.subVectors(e,r);let u=ns.dot(Mc),f=is.dot(Mc);if(u>=0&&f<=u)return t.copy(r);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(ns,a);bc.subVectors(e,s);let d=ns.dot(bc),v=is.dot(bc);if(v>=0&&d<=v)return t.copy(s);let b=d*c-l*v;if(b<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(is,o);let m=u*v-d*f;if(m<=0&&f-u>=0&&d-v>=0)return Su.subVectors(s,r),o=(f-u)/(f-u+(d-v)),t.copy(r).addScaledVector(Su,o);let g=1/(m+b+h);return a=b*g,o=h*g,t.copy(n).addScaledVector(ns,a).addScaledVector(is,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ri=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ai):Ai.fromBufferAttribute(s,a),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ha.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ha.copy(n.boundingBox)),Ha.applyMatrix4(e.matrixWorld),this.union(Ha)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ws),Wa.subVectors(this.max,Ws),rs.subVectors(e.a,Ws),ss.subVectors(e.b,Ws),as.subVectors(e.c,Ws),!Ac(bp,rs,ss,as,Wa)))return!1;vr.subVectors(ss,rs),xr.subVectors(as,ss),Nr.subVectors(rs,as);let t=[0,-vr.z,vr.y,0,-xr.z,xr.y,0,-Nr.z,Nr.y,vr.z,0,-vr.x,xr.z,0,-xr.x,Nr.z,0,-Nr.x,-vr.y,vr.x,0,-xr.y,xr.x,0,-Nr.y,Nr.x,0];return Ac(t,rs,ss,as,Wa)?(qa.crossVectors(vr,xr),t=[qa.x,qa.y,qa.z],Ac(t,rs,ss,as,Wa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ar[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ar[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ar[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ar[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ar[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ar[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ar[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ar[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ar),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ar=[new U,new U,new U,new U,new U,new U,new U,new U],Ai=new U,Ha=new Ri,rs=new U,ss=new U,as=new U,vr=new U,xr=new U,Nr=new U,Ws=new U,Wa=new U,qa=new U,Fr=new U,bp=[1,0,0,0,1,0,0,0,1];function Ac(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Fr.fromArray(i,s);let o=r.x*Math.abs(Fr.x)+r.y*Math.abs(Fr.y)+r.z*Math.abs(Fr.z),l=e.dot(Fr),c=t.dot(Fr),u=n.dot(Fr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Mn=new U,Xa=new Qe,Sp=0,It=class extends ki{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Rf,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=e!==void 0?xh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xa.fromBufferAttribute(this,t),Xa.applyMatrix3(e),this.setXY(t,Xa.x,Xa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix3(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):up(e,this.array)}};var ia=class extends It{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ra=class extends It{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var mn=class extends It{constructor(e,t,n){super(new Float32Array(e),t,n)}},wp=new Ri,qs=new U,Ec=new U,Kn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):wp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qs.subVectors(e,this.center);let t=qs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(qs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ec.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qs.copy(e.center).add(Ec)),this.expandByPoint(qs.copy(e.center).sub(Ec))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Tp=0,mi=new ft,Rc=new hn,os=new U,ii=new Ri,Xs=new Ri,Ui=new U,Ya=new U,Za=new U,wn=class i extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ap(e)?ra:ia)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new mt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mi.makeRotationFromQuaternion(e),this.applyMatrix4(mi),this}rotateX(e){return mi.makeRotationX(e),this.applyMatrix4(mi),this}rotateY(e){return mi.makeRotationY(e),this.applyMatrix4(mi),this}rotateZ(e){return mi.makeRotationZ(e),this.applyMatrix4(mi),this}translate(e,t,n){return mi.makeTranslation(e,t,n),this.applyMatrix4(mi),this}scale(e,t,n){return mi.makeScale(e,t,n),this.applyMatrix4(mi),this}lookAt(e){return Rc.lookAt(e),Rc.updateMatrix(),this.applyMatrix4(Rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new mn(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];ii.setFromBufferAttribute(s),this.morphTargetsRelative?(Ya.addVectors(this.boundingBox.min,ii.min),Za.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(Ya),this.boundingBox.expandByPoint(Za)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Xs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ya.addVectors(ii.min,Xs.min),Za.addVectors(ii.max,Xs.max),ii.expandByPoint(Ya),ii.expandByPoint(Za)):(ii.expandByPoint(Xs.min),ii.expandByPoint(Xs.max))}ii.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Ui.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Ui));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ui.fromBufferAttribute(o,c),l&&(os.fromBufferAttribute(e,c),Ui.add(os)),r=Math.max(r,n.distanceToSquared(Ui))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new It(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new U,l[N]=new U;let u=new U,f=new U,h=new U,d=new Qe,v=new Qe,b=new Qe,m=new U,g=new U;function S(N,D,H){c[N]=c[D]=c[H]=1,u.fromBufferAttribute(n,N),f.fromBufferAttribute(n,D),h.fromBufferAttribute(n,H),d.fromBufferAttribute(s,N),v.fromBufferAttribute(s,D),b.fromBufferAttribute(s,H),f.sub(u),h.sub(u),v.sub(d),b.sub(d);let X=1/(v.x*b.y-b.x*v.y);isFinite(X)&&(m.copy(f).multiplyScalar(b.y).addScaledVector(h,-v.y).multiplyScalar(X),g.copy(h).multiplyScalar(v.x).addScaledVector(f,-b.x).multiplyScalar(X),o[N].add(m),o[D].add(m),o[H].add(m),l[N].add(g),l[D].add(g),l[H].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let N=0,D=C.length;N<D;++N){let H=C[N],X=H.start,B=H.count;for(let q=X,K=Math.min(e.count,X+B);q<K;q+=3)S(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let E=new U,R=new U,T=new U,p=new U;function w(N){T.fromBufferAttribute(r,N),p.copy(T);let D=o[N];E.copy(D),E.sub(T.multiplyScalar(T.dot(D))).normalize(),E.lengthSq()===0&&(Math.abs(p.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(p,E).normalize()),R.crossVectors(p,D);let X=R.dot(l[N])<0?-1:1;a.setXYZW(N,E.x,E.y,E.z,X)}for(let N=0,D=n.count;N<D;++N)c[N]&&w(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let r=new U,s=new U,a=new U,o=new U,l=new U,c=new U,u=new U,f=new U;if(e)for(let h=0,d=e.count;h<d;h+=3){let v=e.getX(h+0),b=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ui.fromBufferAttribute(e,t),Ui.normalize(),e.setXYZ(t,Ui.x,Ui.y,Ui.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,v=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?d=l[b]*o.data.stride+o.offset:d=l[b]*u;for(let g=0;g<u;g++)h[v++]=c[d++]}return new It(h,u,f)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Cc=new U,Ap=new U,Ep=new mt,ri=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Cc.subVectors(n,t).cross(Ap.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Cc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ep.getNormalMatrix(e),r=this.coplanarPoint(Cc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Rp=0,Mr=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=Ts,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jc,this.blendDst=Kc,this.blendEquation=Gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=go,this.stencilZFail=go,this.stencilZPass=go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ri().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Qe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var or=new U,Ic=new U,Ja=new U,Ka=new U,sa=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,or)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=or.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(or.copy(this.origin).addScaledVector(this.direction,t),or.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ic.copy(e).add(t).multiplyScalar(.5),Ja.copy(t).sub(e).normalize(),Ka.copy(this.origin).sub(Ic);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Ja),o=Ka.dot(this.direction),l=-Ka.dot(Ja),c=Ka.lengthSq(),u=Math.abs(1-a*a),f,h,d,v;if(u>0)if(f=a*l-o,h=a*o-l,v=s*u,f>=0)if(h>=-v)if(h<=v){let b=1/u;f*=b,h*=b,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-v?(f=Math.max(0,-(-a*s+o)),h=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c):h<=v?(f=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+c):(f=Math.max(0,-(a*s+o)),h=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c);else h=a>0?-s:s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Ic).addScaledVector(Ja,h),d}intersectSphere(e,t){if(e.radius<0)return null;or.subVectors(e.center,this.origin);let n=or.dot(this.direction),r=or.dot(or)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,or)!==null}intersectTriangle(e,t,n,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,d=e.z-a.z,v=t.x-a.x,b=t.y-a.y,m=t.z-a.z,g=n.x-a.x,S=n.y-a.y,C=n.z-a.z,E=Math.abs(l),R=Math.abs(c),T=Math.abs(u),p,w,N,D,H,X,B,q,K,ie,W,se;if(E>=R&&E>=T?(N=l,X=f,K=v,se=g,l>=0?(p=c,w=u,D=h,H=d,B=b,q=m,ie=S,W=C):(p=u,w=c,D=d,H=h,B=m,q=b,ie=C,W=S)):R>=T?(N=c,X=h,K=b,se=S,c>=0?(p=u,w=l,D=d,H=f,B=m,q=v,ie=C,W=g):(p=l,w=u,D=f,H=d,B=v,q=m,ie=g,W=C)):(N=u,X=d,K=m,se=C,u>=0?(p=l,w=c,D=f,H=h,B=v,q=b,ie=g,W=S):(p=c,w=l,D=h,H=f,B=b,q=v,ie=S,W=g)),N===0)return null;let J=p/N,te=w/N,_e=1/N,xe=D-J*X,$e=H-te*X,le=B-J*K,z=q-te*K,Pe=ie-J*se,Ie=W-te*se,Ae=Pe*z-Ie*le,Ye=xe*Ie-$e*Pe,qt=le*$e-z*xe;if(r){if(Ae<0||Ye<0||qt<0)return null}else if((Ae<0||Ye<0||qt<0)&&(Ae>0||Ye>0||qt>0))return null;let Ve=Ae+Ye+qt;if(Ve===0)return null;let Ue=_e*(Ae*X+Ye*K+qt*se);return(Ve>0?Ue<0:Ue>0)?null:this.at(Ue/Ve,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Br=class extends Mr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=$c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wu=new ft,Ur=new sa,$a=new Kn,Tu=new U,ja=new U,Qa=new U,eo=new U,Au=new U,Eu=new U,Ru=new U,to=new Qe,no=new Qe,io=new Qe,Pc=new vt,ro=new vt,Cu=new U,so=new U,Bt=class extends hn{constructor(e=new wn,t=new Br){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(a&&l){ro.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(Pc.fromBufferAttribute(a[c],t),o?ro.addScaledVector(Pc,f):ro.addScaledVector(Pc.sub(n),f))}n.add(ro)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(s),Ur.copy(e.ray).recast(e.near),!($a.containsPoint(Ur.origin)===!1&&(Ur.intersectSphere($a,Tu)===null||Ur.origin.distanceToSquared(Tu)>(e.far-e.near)**2))&&(wu.copy(s).invert(),Ur.copy(e.ray).applyMatrix4(wu),!(n.boundingBox!==null&&Ur.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ur)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,b=h.length;v<b;v++){let m=h[v],g=a[m.materialIndex],S=Math.max(m.start,d.start),C=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let E=S,R=C;E<R;E+=3){let T=o.getX(E),p=o.getX(E+1),w=o.getX(E+2);r=ao(this,g,e,n,c,u,f,T,p,w),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let v=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let m=v,g=b;m<g;m+=3){let S=o.getX(m),C=o.getX(m+1),E=o.getX(m+2);r=ao(this,a,e,n,c,u,f,S,C,E),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,b=h.length;v<b;v++){let m=h[v],g=a[m.materialIndex],S=Math.max(m.start,d.start),C=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let E=S,R=C;E<R;E+=3){let T=E,p=E+1,w=E+2;r=ao(this,g,e,n,c,u,f,T,p,w),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let v=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let m=v,g=b;m<g;m+=3){let S=m,C=m+1,E=m+2;r=ao(this,a,e,n,c,u,f,S,C,E),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Cp(i,e,t,n,r,s,a,o){let l;if(e.side===zn?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===Gi,o),l===null)return null;so.copy(o),so.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(so);return c<t.near||c>t.far?null:{distance:c,point:so.clone(),object:i}}function ao(i,e,t,n,r,s,a,o,l,c){i.getVertexAttribute("position",o,ja),i.getVertexAttribute("position",l,Qa),i.getVertexAttribute("position",c,eo);let u=Cp(i,e,t,n,ja,Qa,eo,Cu);if(u){let f=new U;na.getBarycoord(Cu,ja,Qa,eo,f),r&&(i.getVertexAttribute("uv",o,to),i.getVertexAttribute("uv",l,no),i.getVertexAttribute("uv",c,io),u.uv=new Qe().addScaledVector(to,f.x).addScaledVector(no,f.y).addScaledVector(io,f.z)),s&&(i.getVertexAttribute("uv1",o,to),i.getVertexAttribute("uv1",l,no),i.getVertexAttribute("uv1",c,io),u.uv1=new Qe().addScaledVector(to,f.x).addScaledVector(no,f.y).addScaledVector(io,f.z)),a&&(i.getVertexAttribute("normal",o,Au),i.getVertexAttribute("normal",l,Eu),i.getVertexAttribute("normal",c,Ru),u.normal=new U().addScaledVector(Au,f.x).addScaledVector(Eu,f.y).addScaledVector(Ru,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new U,materialIndex:0};na.getNormal(ja,Qa,eo,h.normal),u.face=h,u.barycoord=f}return u}var Ys=new vt,Iu=new vt,Pu=new vt,Lu=new vt,Zs=new vt,oo=new U,Lc=new Kn,Du=new ft,Dc=new sa,aa=class extends Bt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zc,this.bindMatrix=new ft,this.bindMatrixInverse=new ft,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ri),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,oo),this.boundingBox.expandByPoint(oo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Kn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,oo),this.boundingSphere.expandByPoint(oo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lc.copy(this.boundingSphere),Lc.applyMatrix4(r),e.ray.intersectsSphere(Lc)!==!1&&(Du.copy(r).invert(),Dc.copy(e.ray).applyMatrix4(Du),!(this.boundingBox!==null&&Dc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Dc)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Zs.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Zs),n.x=Zs.x,n.y=Zs.y,n.z=Zs.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new vt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===zc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===xf?this.bindMatrixInverse.copy(this.bindMatrix).invert():rt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Iu.fromBufferAttribute(r.attributes.skinIndex,e),Pu.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Ys.copy(t),t.set(0,0,0,0)):(Ys.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ys.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=Pu.getComponent(s);if(a!==0){let o=Iu.getComponent(s);Lu.copy(Ys).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Lu,a)}}return t.isVector4&&(t.w=Ys.w),t.applyMatrix4(this.bindMatrixInverse)}},Ms=class extends hn{constructor(){super(),this.isBone=!0,this.type="Bone"}},si=class extends Gn{constructor(e=null,t=1,n=1,r,s,a,o,l,c=tn,u=tn,f,h){super(null,a,o,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Nu=new ft,Ip=new ft,oa=class i{constructor(e=[],t=[]){this.uuid=Es(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){rt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new ft)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ft;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Ip;Nu.multiplyMatrices(o,t[s]),Nu.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new si(t,e,e,ei,Nn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(rt("Skeleton: No bone found with UUID:",s),a=new Ms),this.bones.push(a),this.boneInverses.push(new ft().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},$n=class extends It{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ls=new ft,Fu=new ft,lo=[],Uu=new Ri,Pp=new ft,Js=new Bt,Ks=new Kn,jn=class extends Bt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $n(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Pp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ls),Uu.copy(e.boundingBox).applyMatrix4(ls),this.boundingBox.union(Uu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ls),Ks.copy(e.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(Ks)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Js.geometry=this.geometry,Js.material=this.material,Js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(n),e.ray.intersectsSphere(Ks)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ls),Fu.multiplyMatrices(n,ls),Js.matrixWorld=Fu,Js.raycast(e,lo);for(let a=0,o=lo.length;a<o;a++){let l=lo[a];l.instanceId=s,l.object=this,t.push(l)}lo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new $n(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new si(new Float32Array(r*this.count),r,this.count,Qo,Nn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Or=new Kn,Lp=new Qe(.5,.5),co=new U,br=class{constructor(e=new ri,t=new ri,n=new ri,r=new ri,s=new ri,a=new ri){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gi,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],f=s[5],h=s[6],d=s[7],v=s[8],b=s[9],m=s[10],g=s[11],S=s[12],C=s[13],E=s[14],R=s[15];if(r[0].setComponents(c-a,d-u,g-v,R-S).normalize(),r[1].setComponents(c+a,d+u,g+v,R+S).normalize(),r[2].setComponents(c+o,d+f,g+b,R+C).normalize(),r[3].setComponents(c-o,d-f,g-b,R-C).normalize(),n)r[4].setComponents(l,h,m,E).normalize(),r[5].setComponents(c-l,d-h,g-m,R-E).normalize();else if(r[4].setComponents(c-l,d-h,g-m,R-E).normalize(),t===gi)r[5].setComponents(c+l,d+h,g+m,R+E).normalize();else if(t===gs)r[5].setComponents(l,h,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Or.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Or)}intersectsSprite(e){Or.center.set(0,0,0);let t=Lp.distanceTo(e.center);return Or.radius=.7071067811865476+t,Or.applyMatrix4(e.matrixWorld),this.intersectsSphere(Or)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(co.x=r.normal.x>0?e.max.x:e.min.x,co.y=r.normal.y>0?e.max.y:e.min.y,co.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(co)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ou=new ft,Io=class i{constructor(){this.coordinateSystem=gi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];Ou.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new br),n[r].setFromProjectionMatrix(Ou,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new br),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var la=class extends Gn{constructor(e=[],t=fr,n,r,s,a,o,l,c,u){super(e,t,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cr=class extends Gn{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ci=class extends Gn{constructor(e,t,n=ci,r,s,a,o=tn,l=tn,c,u=Bi,f=1){if(u!==Bi&&u!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _s(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ca=class extends Ci{constructor(e,t=ci,n=fr,r,s,a=tn,o=tn,l,c=Bi){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,r,s,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ha=class extends Gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Vi=class i extends wn{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;v("z","y","x",-1,-1,n,t,e,a,s,0),v("z","y","x",1,-1,n,t,-e,a,s,1),v("x","z","y",1,1,e,n,t,r,a,2),v("x","z","y",1,-1,e,n,-t,r,a,3),v("x","y","z",1,-1,e,t,n,r,s,4),v("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new mn(c,3)),this.setAttribute("normal",new mn(u,3)),this.setAttribute("uv",new mn(f,2));function v(b,m,g,S,C,E,R,T,p,w,N){let D=E/p,H=R/w,X=E/2,B=R/2,q=T/2,K=p+1,ie=w+1,W=0,se=0,J=new U;for(let te=0;te<ie;te++){let _e=te*H-B;for(let xe=0;xe<K;xe++){let $e=xe*D-X;J[b]=$e*S,J[m]=_e*C,J[g]=q,c.push(J.x,J.y,J.z),J[b]=0,J[m]=0,J[g]=T>0?1:-1,u.push(J.x,J.y,J.z),f.push(xe/p),f.push(1-te/w),W+=1}}for(let te=0;te<w;te++)for(let _e=0;_e<p;_e++){let xe=h+_e+K*te,$e=h+_e+K*(te+1),le=h+(_e+1)+K*(te+1),z=h+(_e+1)+K*te;l.push(xe,$e,z),l.push($e,le,z),se+=6}o.addGroup(d,se,N),d+=se,h+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var hr=class i extends wn{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],h=[],d=[],v=0,b=[],m=n/2,g=0;S(),a===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(u),this.setAttribute("position",new mn(f,3)),this.setAttribute("normal",new mn(h,3)),this.setAttribute("uv",new mn(d,2));function S(){let E=new U,R=new U,T=0,p=(t-e)/n;for(let w=0;w<=s;w++){let N=[],D=w/s,H=D*(t-e)+e;for(let X=0;X<=r;X++){let B=X/r,q=B*l+o,K=Math.sin(q),ie=Math.cos(q);R.x=H*K,R.y=-D*n+m,R.z=H*ie,f.push(R.x,R.y,R.z),E.set(K,p,ie).normalize(),h.push(E.x,E.y,E.z),d.push(B,1-D),N.push(v++)}b.push(N)}for(let w=0;w<r;w++)for(let N=0;N<s;N++){let D=b[N][w],H=b[N+1][w],X=b[N+1][w+1],B=b[N][w+1];(e>0||N!==0)&&(u.push(D,H,B),T+=3),(t>0||N!==s-1)&&(u.push(H,X,B),T+=3)}c.addGroup(g,T,0),g+=T}function C(E){let R=v,T=new Qe,p=new U,w=0,N=E===!0?e:t,D=E===!0?1:-1;for(let X=1;X<=r;X++)f.push(0,m*D,0),h.push(0,D,0),d.push(.5,.5),v++;let H=v;for(let X=0;X<=r;X++){let q=X/r*l+o,K=Math.cos(q),ie=Math.sin(q);p.x=N*ie,p.y=m*D,p.z=N*K,f.push(p.x,p.y,p.z),h.push(0,D,0),T.x=K*.5+.5,T.y=ie*.5*D+.5,d.push(T.x,T.y),v++}for(let X=0;X<r;X++){let B=R+X,q=H+X;E===!0?u.push(q,q+1,B):u.push(q+1,q,B),w+=3}c.addGroup(g,w,E===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Po=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){rt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let u=n[r],h=n[r+1]-u,d=(a-u)/h;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new Qe:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],s=[],a=[],o=new U,l=new ft;for(let d=0;d<=e;d++){let v=d/e;r[d]=this.getTangentAt(v,new U)}s[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(Ct(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,v))}a[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(Ct(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let v=1;v<=e;v++)s[v].applyMatrix4(l.makeRotationAxis(r[v],d*v)),a[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function _h(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,f){let h=(a-s)/c-(o-s)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,d*=u,r(a,o,h,d)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var zu=new U,Bu=new U,Nc=new _h,Fc=new _h,Uc=new _h,ua=class extends Po{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(Bu.subVectors(r[0],r[1]).add(r[0]),c=Bu);let f=r[o%s],h=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(zu.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=zu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(f),d),b=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);b<1e-4&&(b=1),v<1e-4&&(v=b),m<1e-4&&(m=b),Nc.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,v,b,m),Fc.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,v,b,m),Uc.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,v,b,m)}else this.curveType==="catmullrom"&&(Nc.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Fc.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Uc.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(Nc.calc(l),Fc.calc(l),Uc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var gn=class i extends wn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,f=e/o,h=t/l,d=[],v=[],b=[],m=[];for(let g=0;g<u;g++){let S=g*h-a;for(let C=0;C<c;C++){let E=C*f-s;v.push(E,-S,0),b.push(0,0,1),m.push(C/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<o;S++){let C=S+c*g,E=S+c*(g+1),R=S+1+c*(g+1),T=S+1+c*g;d.push(C,E,T),d.push(E,R,T)}this.setIndex(d),this.setAttribute("position",new mn(v,3)),this.setAttribute("normal",new mn(b,3)),this.setAttribute("uv",new mn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var fa=class i extends wn{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new U,h=new U,d=[],v=[],b=[],m=[];for(let g=0;g<=n;g++){let S=[],C=g/n,E=a+C*o,R=e*Math.cos(E),T=Math.sqrt(e*e-R*R),p=0;g===0&&a===0?p=.5/t:g===n&&l===Math.PI&&(p=-.5/t);for(let w=0;w<=t;w++){let N=w/t,D=r+N*s;f.x=-T*Math.cos(D),f.y=R,f.z=T*Math.sin(D),v.push(f.x,f.y,f.z),h.copy(f).normalize(),b.push(h.x,h.y,h.z),m.push(N+p,1-C),S.push(c++)}u.push(S)}for(let g=0;g<n;g++)for(let S=0;S<t;S++){let C=u[g][S+1],E=u[g][S],R=u[g+1][S],T=u[g+1][S+1];(g!==0||a>0)&&d.push(C,E,T),(g!==n-1||l<Math.PI)&&d.push(E,R,T)}this.setIndex(d),this.setAttribute("position",new mn(v,3)),this.setAttribute("normal",new mn(b,3)),this.setAttribute("uv",new mn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Wr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(ku(r))r.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(ku(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Hn(i){let e={};for(let t=0;t<i.length;t++){let n=Wr(i[t]);for(let r in n)e[r]=n[r]}return e}function ku(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Dp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ft.workingColorSpace}var Nf={clone:Wr,merge:Hn},Np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jt=class extends Mr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Np,this.fragmentShader=Fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wr(e.uniforms),this.uniformsGroups=Dp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new ke().setHex(r.value);break;case"v2":this.uniforms[n].value=new Qe().fromArray(r.value);break;case"v3":this.uniforms[n].value=new U().fromArray(r.value);break;case"v4":this.uniforms[n].value=new vt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new mt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new ft().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Lo=class extends jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ai=class extends Mr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dl,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ii=class extends ai{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Qe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Ct(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return vi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){vi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Do=class extends Mr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},No=class extends Mr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ho(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Sr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fo=class extends Sr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kc,endingEnd:kc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vc:s=e,o=2*t-n;break;case Gc:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vc:a=e,l=2*n-t;break;case Gc:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,v=(n-t)/(r-t),b=v*v,m=b*v,g=-h*m+2*h*b-h*v,S=(1+h)*m+(-1.5-2*h)*b+(-.5+h)*v+1,C=(-1-d)*m+(1.5+d)*b+.5*v,E=d*m-d*b;for(let R=0;R!==o;++R)s[R]=g*a[u+R]+S*a[c+R]+C*a[l+R]+E*a[f+R];return s}},Uo=class extends Sr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(r-t),f=1-u;for(let h=0;h!==o;++h)s[h]=a[c+h]*f+a[l+h]*u;return s}},Oo=class extends Sr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},zo=class extends Sr{interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let v=(n-t)/(r-t),b=1-v;for(let m=0;m!==o;++m)s[m]=a[c+m]*b+a[l+m]*v;return s}let h=o*2,d=e-1;for(let v=0;v!==o;++v){let b=a[c+v],m=a[l+v],g=d*h+v*2,S=f[g],C=f[g+1],E=e*h+v*2,R=u[E],T=u[E+1],p=Op(n,t,S,R,r);s[v]=Ff(p,b,C,T,m)}return s}};function Ff(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function Up(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function Op(i,e,t,n,r){let s=(i-e)/(r-e);for(let a=0;a<8;a++){let o=Ff(s,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let l=Up(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var oi=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cs(t,this.TimeBufferType),this.values=cs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cs(e.times,Array),values:cs(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),ho(e.settings)&&(n.settings={inTangents:cs(e.settings.inTangents,Array),outTangents:cs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new zo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $s:t=this.InterpolantFactoryMethodDiscrete;break;case Ao:t=this.InterpolantFactoryMethodLinear;break;case mo:t=this.InterpolantFactoryMethodSmooth;break;case Bc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return rt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return Ao;case this.InterpolantFactoryMethodSmooth:return mo;case this.InterpolantFactoryMethodBezier:return Bc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ho(this.settings)&&(Vu(this.settings.inTangents,e),Vu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ho(this.settings)&&(Gu(this.settings.inTangents,e),Gu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ht("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(ht("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ht("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ht("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&lp(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){ht("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===mo,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let f=o*n,h=f-n,d=f+n;for(let v=0;v!==n;++v){let b=t[f+v];if(b!==t[h+v]||b!==t[d+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,h=a*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,ho(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Vu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Gu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=Ao;var wr=class extends oi{constructor(e,t,n){super(e,t,n)}};wr.prototype.ValueTypeName="bool";wr.prototype.ValueBufferType=Array;wr.prototype.DefaultInterpolation=$s;wr.prototype.InterpolantFactoryMethodLinear=void 0;wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends oi{constructor(e,t,n,r){super(e,t,n,r)}};Bo.prototype.ValueTypeName="color";var ko=class extends oi{constructor(e,t,n,r){super(e,t,n,r)}};ko.prototype.ValueTypeName="number";var Vo=class extends Sr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)sn.slerpFlat(s,0,a,c-o,a,c,l);return s}},da=class extends oi{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Vo(this.times,this.values,this.getValueSize(),e)}};da.prototype.ValueTypeName="quaternion";da.prototype.InterpolantFactoryMethodSmooth=void 0;var Tr=class extends oi{constructor(e,t,n){super(e,t,n)}};Tr.prototype.ValueTypeName="string";Tr.prototype.ValueBufferType=Array;Tr.prototype.DefaultInterpolation=$s;Tr.prototype.InterpolantFactoryMethodLinear=void 0;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends oi{constructor(e,t,n,r){super(e,t,n,r)}};Go.prototype.ValueTypeName="vector";var vo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Hu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Hu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Hu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ho=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],v=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Uf=new Ho,bs=class{constructor(e){this.manager=e!==void 0?e:Uf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};bs.DEFAULT_MATERIAL_NAME="__DEFAULT";var hs=new WeakMap,Wo=class extends bs{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=vo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let f=hs.get(a);f===void 0&&(f=[],hs.set(a,f)),f.push({onLoad:t,onError:r})}return a}let o=vs("img");function l(){u(),t&&t(this);let f=hs.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}hs.delete(this),s.manager.itemEnd(e)}function c(f){u(),r&&r(f),vo.remove(`image:${e}`);let h=hs.get(this)||[];for(let d=0;d<h.length;d++){let v=h[d];v.onError&&v.onError(f)}hs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),vo.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var pa=class extends bs{constructor(e){super(e)}load(e,t,n,r){let s=new Gn,a=new Wo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},qo=class extends hn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Oc=new ft,Wu=new U,qu=new U,Xo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qe(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new br,this._frameExtents=new Qe(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Wu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wu),qu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Oc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Oc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===gs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Oc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},uo=new U,fo=new sn,Oi=new U,ma=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(uo,fo,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,Oi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(uo,fo,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,Oi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},_r=new U,Xu=new Qe,Yu=new Qe,Un=class extends ma{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(cc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qs*2*Math.atan(Math.tan(cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_r.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_r.x,_r.y).multiplyScalar(-e/_r.z),_r.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_r.x,_r.y).multiplyScalar(-e/_r.z)}getViewSize(e,t){return this.getViewBounds(e,Xu,Yu),t.subVectors(Yu,Xu)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(cc*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hc=class extends Xo{constructor(){super(new Un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Qs*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ga=class extends qo{constructor(e,t,n=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Hc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}};var Ss=class extends ma{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var va=class extends wn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var us=-90,fs=1,ur=class extends hn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Un(us,fs,e,t);r.layers=this.layers,this.add(r);let s=new Un(us,fs,e,t);s.layers=this.layers,this.add(s);let a=new Un(us,fs,e,t);a.layers=this.layers,this.add(a);let o=new Un(us,fs,e,t);o.layers=this.layers,this.add(o);let l=new Un(us,fs,e,t);l.layers=this.layers,this.add(l);let c=new Un(us,fs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===gi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Yo=class extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Mh="\\[\\]\\.:\\/",zp=new RegExp("["+Mh+"]","g"),bh="[^"+Mh+"]",Bp="[^"+Mh.replace("\\.","")+"]",kp=/((?:WC+[\/:])*)/.source.replace("WC",bh),Vp=/(WCOD+)?/.source.replace("WCOD",Bp),Gp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bh),Hp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bh),Wp=new RegExp("^"+kp+Vp+Gp+Hp+"$"),qp=["material","materials","bones","map"],po=["__proto__","constructor","prototype"],Wc=class{constructor(e,t,n){let r=n||en.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},en=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zp,"")}static parseTrackName(e){let t=Wp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);qp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(po.includes(n)||po.includes(t.objectIndex)||po.includes(r)||po.includes(s)){ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;ht("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=Wc;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var L_=new Float32Array(1);var Rh=class Rh{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};Rh.prototype.isMatrix2=!0;var qc=Rh;function Sh(i,e,t,n){let r=Xp(n);switch(t){case uh:return i*e;case Qo:return i*e/r.components*r.byteLength;case el:return i*e/r.components*r.byteLength;case Er:return i*e*2/r.components*r.byteLength;case tl:return i*e*2/r.components*r.byteLength;case fh:return i*e*3/r.components*r.byteLength;case ei:return i*e*4/r.components*r.byteLength;case nl:return i*e*4/r.components*r.byteLength;case ya:case Ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ba:case Sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rl:case al:return Math.max(i,16)*Math.max(e,8)/4;case il:case sl:return Math.max(i,8)*Math.max(e,8)/2;case ol:case ll:case hl:case ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case cl:case wa:case fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ml:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case gl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case _l:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case yl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case wl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case El:case Rl:case Cl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Il:case Pl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ta:case Ll:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xp(i){switch(i){case Qn:case oh:return{byteLength:1,components:1};case As:case lh:case Bn:return{byteLength:2,components:1};case $o:case jo:return{byteLength:2,components:4};case ci:case Ko:case Nn:return{byteLength:4,components:1};case ch:case hh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function rd(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Zp(i){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,f),l.onUploadCallback();let v;if(u instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=i.HALF_FLOAT;else if(u instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=i.SHORT;else if(u instanceof Uint32Array)v=i.UNSIGNED_INT;else if(u instanceof Int32Array)v=i.INT;else if(u instanceof Int8Array)v=i.BYTE;else if(u instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(r);let d=0;for(let v=1;v<h.length;v++){let b=h[d],m=h[v];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++d,h[d]=m)}h.length=d+1;for(let v=0,b=h.length;v<b;v++){let m=h[v];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:s,remove:a,update:o}}var Jp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,$p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,im=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,om=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,lm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,cm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,xm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,_m=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Am=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Em=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Cm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Im=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Pm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Um=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,km=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Xm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Ym=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Zm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Jm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Km=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,$m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ng=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,rg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,dg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,wg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ag=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Dg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Og=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Hg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$g=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,t0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,n0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,i0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,o0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,l0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,c0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,h0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,u0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,f0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,d0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,p0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,m0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,g0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,v0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,x0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,_0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,y0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,M0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,b0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,S0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,w0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,T0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,A0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,E0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,wt={alphahash_fragment:Jp,alphahash_pars_fragment:Kp,alphamap_fragment:$p,alphamap_pars_fragment:jp,alphatest_fragment:Qp,alphatest_pars_fragment:em,aomap_fragment:tm,aomap_pars_fragment:nm,batching_pars_vertex:im,batching_vertex:rm,begin_vertex:sm,beginnormal_vertex:am,bsdfs:om,iridescence_fragment:lm,bumpmap_pars_fragment:cm,clipping_planes_fragment:hm,clipping_planes_pars_fragment:um,clipping_planes_pars_vertex:fm,clipping_planes_vertex:dm,color_fragment:pm,color_pars_fragment:mm,color_pars_vertex:gm,color_vertex:vm,common:xm,defaultnormal_vertex:_m,displacementmap_pars_vertex:ym,displacementmap_vertex:Mm,emissivemap_fragment:bm,emissivemap_pars_fragment:Sm,colorspace_fragment:wm,colorspace_pars_fragment:Tm,envmap_fragment:Am,envmap_common_pars_fragment:Em,envmap_pars_fragment:Rm,envmap_pars_vertex:Cm,envmap_physical_pars_fragment:km,envmap_vertex:Im,fog_vertex:Pm,fog_pars_vertex:Lm,fog_fragment:Dm,fog_pars_fragment:Nm,gradientmap_pars_fragment:Fm,lightmap_pars_fragment:Um,lights_lambert_fragment:Om,lights_lambert_pars_fragment:zm,lights_pars_begin:Bm,lights_toon_fragment:Vm,lights_toon_pars_fragment:Gm,lights_phong_fragment:Hm,lights_phong_pars_fragment:Wm,lights_physical_fragment:qm,lights_physical_pars_fragment:Xm,lights_fragment_begin:Ym,lights_fragment_maps:Zm,lights_fragment_end:Jm,lightprobes_pars_fragment:Km,logdepthbuf_fragment:$m,logdepthbuf_pars_fragment:jm,logdepthbuf_pars_vertex:Qm,logdepthbuf_vertex:eg,map_fragment:tg,map_pars_fragment:ng,map_particle_fragment:ig,map_particle_pars_fragment:rg,metalnessmap_fragment:sg,metalnessmap_pars_fragment:ag,morphinstance_vertex:og,morphcolor_vertex:lg,morphnormal_vertex:cg,morphtarget_pars_vertex:hg,morphtarget_vertex:ug,normal_fragment_begin:fg,normal_fragment_maps:dg,normal_pars_fragment:pg,normal_pars_vertex:mg,normal_vertex:gg,normalmap_pars_fragment:vg,clearcoat_normal_fragment_begin:xg,clearcoat_normal_fragment_maps:_g,clearcoat_pars_fragment:yg,iridescence_pars_fragment:Mg,opaque_fragment:bg,packing:Sg,premultiplied_alpha_fragment:wg,project_vertex:Tg,dithering_fragment:Ag,dithering_pars_fragment:Eg,roughnessmap_fragment:Rg,roughnessmap_pars_fragment:Cg,shadowmap_pars_fragment:Ig,shadowmap_pars_vertex:Pg,shadowmap_vertex:Lg,shadowmask_pars_fragment:Dg,skinbase_vertex:Ng,skinning_pars_vertex:Fg,skinning_vertex:Ug,skinnormal_vertex:Og,specularmap_fragment:zg,specularmap_pars_fragment:Bg,tonemapping_fragment:kg,tonemapping_pars_fragment:Vg,transmission_fragment:Gg,transmission_pars_fragment:Hg,uv_pars_fragment:Wg,uv_pars_vertex:qg,uv_vertex:Xg,worldpos_vertex:Yg,background_vert:Zg,background_frag:Jg,backgroundCube_vert:Kg,backgroundCube_frag:$g,cube_vert:jg,cube_frag:Qg,depth_vert:e0,depth_frag:t0,distance_vert:n0,distance_frag:i0,equirect_vert:r0,equirect_frag:s0,linedashed_vert:a0,linedashed_frag:o0,meshbasic_vert:l0,meshbasic_frag:c0,meshlambert_vert:h0,meshlambert_frag:u0,meshmatcap_vert:f0,meshmatcap_frag:d0,meshnormal_vert:p0,meshnormal_frag:m0,meshphong_vert:g0,meshphong_frag:v0,meshphysical_vert:x0,meshphysical_frag:_0,meshtoon_vert:y0,meshtoon_frag:M0,points_vert:b0,points_frag:S0,shadow_vert:w0,shadow_frag:T0,sprite_vert:A0,sprite_frag:E0},Rr=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new la(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Vi(5,5,5),s=new jt({name:"CubemapFromEquirect",uniforms:Wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zn,blending:Vr});s.uniforms.tEquirect.value=t;let a=new Bt(r,s),o=t.minFilter;return t.minFilter===li&&(t.minFilter=rn),new ur(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Ol=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ur(1,10,null),this._boxMesh=new Bt(new Vi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===fr||e.mapping===Ar?(this._cubemapMaterial===null&&(this._cubemapMaterial=zf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Of(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Of(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function zl(i,e,t){return new Rr(i,{minFilter:li,generateMipmaps:e,type:Bn,colorSpace:yr,depthBuffer:t})}function Is(i,e,t){return new jt({name:i,uniforms:e,vertexShader:wt.cube_vert,fragmentShader:t,side:zn,blending:Vr,depthTest:!1,depthWrite:!1})}function Of(i){return Is(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function zf(i){return Is(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var R0=256,Bf=256,C0=512,Ph=class{constructor(e){this._cubeMapGenerator=new Ol(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Nl(6/s),16),R0),o=Math.min(2*a,Bf),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=zl(a,!1,!1),n.texture.minFilter=rn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=I0());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===fr||e.mapping===Ar?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Nl(r),Bf),C0);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=zl(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function I0(){return Is("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Fe={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},qi={basic:{uniforms:Hn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:Hn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:Hn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:Hn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:Hn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new ke(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:Hn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:Hn([Fe.points,Fe.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:Hn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:Hn([Fe.common,Fe.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:Hn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:Hn([Fe.sprite,Fe.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distance:{uniforms:Hn([Fe.common,Fe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distance_vert,fragmentShader:wt.distance_frag},shadow:{uniforms:Hn([Fe.lights,Fe.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};qi.physical={uniforms:Hn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};var Fl={r:0,b:0,g:0},P0=new ft,sd=new mt;sd.set(-1,0,0,0,1,0,0,0,1);function L0(i,e,t,n,r,s){let a=new ke(0),o=r===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,v=null;function b(R){let T=R.isScene===!0?R.background:null;if(T&&T.isTexture){let p=T.mapping;(p===fr||p===Ar||p===xa||p===_a)&&R.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(R):T=e.get(T)}return T}function m(R){let T=R.background,p=d.get(R);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(R,p));let w=R.backgroundBlurriness;if(p.texture!==T||p.version!==T.pmremVersion||p.blurriness!==w){let N=T.image;if(!(N&&(T.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;v===null&&(v=new Ph(i)),p.renderTarget=v.fromTexture(T,w,p.renderTarget),p.texture!==T&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),T.addEventListener("dispose",p.onTextureDispose),p.texture=T),p.version=T.pmremVersion,p.blurriness=w}return p.renderTarget.texture}function g(R){let T=!1,p=b(R);p===null?C(a,o):p&&p.isColor&&(C(p,1),T=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(R,T){let p=b(T);p&&p.isCubeTexture?(c===void 0&&(c=new Bt(new Vi(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:Wr(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,N,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(P0.makeRotationFromEuler(T.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sd),c.material.toneMapped=Ft.getTransfer(p.colorSpace)!==Yt,(u!==p||f!==p.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=p,f=p.version,h=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Bt(new gn(2,2),new jt({name:"BackgroundMaterial",uniforms:Wr(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Ft.getTransfer(p.colorSpace)!==Yt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||f!==p.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=p,f=p.version,h=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function C(R,T){R.getRGB(Fl,yh(i)),t.buffers.color.setClear(Fl.r,Fl.g,Fl.b,T,s)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(R,T=1){a.set(R),o=T,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,C(a,o)},render:g,addToRenderList:S,dispose:E}}function D0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,a=!1;function o(H,X,B,q,K){let ie=!1,W=f(H,q,B,X);s!==W&&(s=W,c(s.object)),ie=d(H,q,B,K),ie&&v(H,q,B,K),K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),(ie||a)&&(a=!1,E(H,X,B,q),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return i.createVertexArray()}function c(H){return i.bindVertexArray(H)}function u(H){return i.deleteVertexArray(H)}function f(H,X,B,q){let K=q.wireframe===!0,ie=n[X.id];ie===void 0&&(ie={},n[X.id]=ie);let W=H.isInstancedMesh===!0?H.id:0,se=ie[W];se===void 0&&(se={},ie[W]=se);let J=se[B.id];J===void 0&&(J={},se[B.id]=J);let te=J[K];return te===void 0&&(te=h(l()),J[K]=te),te}function h(H){let X=[],B=[],q=[];for(let K=0;K<t;K++)X[K]=0,B[K]=0,q[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:B,attributeDivisors:q,object:H,attributes:{},index:null}}function d(H,X,B,q){let K=s.attributes,ie=X.attributes,W=0,se=B.getAttributes();for(let J in se)if(se[J].location>=0){let _e=K[J],xe=ie[J];if(xe===void 0&&(J==="instanceMatrix"&&H.instanceMatrix&&(xe=H.instanceMatrix),J==="instanceColor"&&H.instanceColor&&(xe=H.instanceColor)),_e===void 0||_e.attribute!==xe||xe&&_e.data!==xe.data)return!0;W++}return s.attributesNum!==W||s.index!==q}function v(H,X,B,q){let K={},ie=X.attributes,W=0,se=B.getAttributes();for(let J in se)if(se[J].location>=0){let _e=ie[J];_e===void 0&&(J==="instanceMatrix"&&H.instanceMatrix&&(_e=H.instanceMatrix),J==="instanceColor"&&H.instanceColor&&(_e=H.instanceColor));let xe={};xe.attribute=_e,_e&&_e.data&&(xe.data=_e.data),K[J]=xe,W++}s.attributes=K,s.attributesNum=W,s.index=q}function b(){let H=s.newAttributes;for(let X=0,B=H.length;X<B;X++)H[X]=0}function m(H){g(H,0)}function g(H,X){let B=s.newAttributes,q=s.enabledAttributes,K=s.attributeDivisors;B[H]=1,q[H]===0&&(i.enableVertexAttribArray(H),q[H]=1),K[H]!==X&&(i.vertexAttribDivisor(H,X),K[H]=X)}function S(){let H=s.newAttributes,X=s.enabledAttributes;for(let B=0,q=X.length;B<q;B++)X[B]!==H[B]&&(i.disableVertexAttribArray(B),X[B]=0)}function C(H,X,B,q,K,ie,W){W===!0?i.vertexAttribIPointer(H,X,B,K,ie):i.vertexAttribPointer(H,X,B,q,K,ie)}function E(H,X,B,q){b();let K=q.attributes,ie=B.getAttributes(),W=X.defaultAttributeValues;for(let se in ie){let J=ie[se];if(J.location>=0){let te=K[se];if(te===void 0&&(se==="instanceMatrix"&&H.instanceMatrix&&(te=H.instanceMatrix),se==="instanceColor"&&H.instanceColor&&(te=H.instanceColor)),te!==void 0){let _e=te.normalized,xe=te.itemSize,$e=e.get(te);if($e===void 0)continue;let le=$e.buffer,z=$e.type,Pe=$e.bytesPerElement,Ie=z===i.INT||z===i.UNSIGNED_INT||te.gpuType===Ko;if(te.isInterleavedBufferAttribute){let Ae=te.data,Ye=Ae.isInterleavedBuffer===!0?Ae.stride:Ae.itemSize,qt=te.offset;if(Ae.isInstancedInterleavedBuffer||Ae.isInstancedBufferAttribute){for(let Ve=0;Ve<J.locationSize;Ve++)g(J.location+Ve,Ae.meshPerAttribute);H.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let Ve=0;Ve<J.locationSize;Ve++)m(J.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,le);for(let Ve=0;Ve<J.locationSize;Ve++)C(J.location+Ve,xe/J.locationSize,z,_e,Ye*Pe,(qt+xe/J.locationSize*Ve)*Pe,Ie)}else{if(te.isInstancedBufferAttribute){for(let Ae=0;Ae<J.locationSize;Ae++)g(J.location+Ae,te.meshPerAttribute);H.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Ae=0;Ae<J.locationSize;Ae++)m(J.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,le);for(let Ae=0;Ae<J.locationSize;Ae++)C(J.location+Ae,xe/J.locationSize,z,_e,xe*Pe,xe/J.locationSize*Ae*Pe,Ie)}}else if(W!==void 0){let _e=W[se];if(_e!==void 0)switch(_e.length){case 2:i.vertexAttrib2fv(J.location,_e);break;case 3:i.vertexAttrib3fv(J.location,_e);break;case 4:i.vertexAttrib4fv(J.location,_e);break;default:i.vertexAttrib1fv(J.location,_e)}}}}S()}function R(){N();for(let H in n){let X=n[H];for(let B in X){let q=X[B];for(let K in q){let ie=q[K];for(let W in ie)u(ie[W].object),delete ie[W];delete q[K]}}delete n[H]}}function T(H){if(n[H.id]===void 0)return;let X=n[H.id];for(let B in X){let q=X[B];for(let K in q){let ie=q[K];for(let W in ie)u(ie[W].object),delete ie[W];delete q[K]}}delete n[H.id]}function p(H){for(let X in n){let B=n[X];for(let q in B){let K=B[q];if(K[H.id]===void 0)continue;let ie=K[H.id];for(let W in ie)u(ie[W].object),delete ie[W];delete K[H.id]}}}function w(H){for(let X in n){let B=n[X],q=H.isInstancedMesh===!0?H.id:0,K=B[q];if(K!==void 0){for(let ie in K){let W=K[ie];for(let se in W)u(W[se].object),delete W[se];delete K[ie]}delete B[q],Object.keys(B).length===0&&delete n[X]}}}function N(){D(),a=!0,s!==r&&(s=r,c(s.object))}function D(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:N,resetDefaultState:D,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:p,initAttributes:b,enableAttribute:m,disableUnusedAttributes:S}}function N0(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function F0(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(p){return!(p!==ei&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let w=p===Bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Qn&&p!==Nn&&!w&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(rt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:v,maxTextureSize:b,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:C,maxFragmentUniforms:E,maxSamples:R,samples:T}}function U0(i){let e=this,t=null,n=0,r=!1,s=!1,a=new ri,o=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||r;return r=h,n=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let v=f.clippingPlanes,b=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!r||v===null||v.length===0||s&&!m)s?u(null):c();else{let S=s?0:n,C=S*4,E=g.clippingState||null;l.value=E,E=u(v,h,C,d);for(let R=0;R!==C;++R)E[R]=t[R];g.clippingState=E,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,v){let b=f!==null?f.length:0,m=null;if(b!==0){if(m=l.value,v!==!0||m===null){let g=d+b*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let C=0,E=d;C!==b;++C,E+=4)a.copy(f[C]).applyMatrix4(S,o),a.normal.toArray(m,E),m[E+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var kf=256,O0=3,z0=20,ad=256,od=16,B0=3,k0=new U,V0=new ke,Cs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ol(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=k0}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,v=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(V0));let m=new ur(n,r,u);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=v,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(kf,Nl(e))}_fromTexture(e,t){e.mapping===fr||e.mapping===Ar?this._setSize(e.image.length===0?kf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=zl(e,!1,!1),n=Math.log2(e)-O0;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=G0(),this._integrationMaterial=H0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/od);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-B0)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(ad*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=W0());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function G0(){return Is("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ad}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function H0(){return Is("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:od}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function W0(){return Is("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${z0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function q0(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,d=!1){return h==null?null:d?a(h):s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===xa||d===_a)if(e.has(h)){let v=e.get(h).texture;return o(v,h.mapping)}else{let v=h.image;if(v&&v.height>0){let b=new Rr(v.height);return b.fromEquirectangularTexture(i,h),e.set(h,b),h.addEventListener("dispose",c),o(b.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,v=d===xa||d===_a,b=d===fr||d===Ar;if(v||b){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Cs(i)),m=v?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let S=h.image;return v&&S&&S.height>0||b&&S&&l(S)?(n===null&&(n=new Cs(i)),m=v?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,d){return d===xa?h.mapping=fr:d===_a&&(h.mapping=Ar),h}function l(h){let d=0,v=6;for(let b=0;b<v;b++)h[b]!==void 0&&d++;return d===v}function c(h){let d=h.target;d.removeEventListener("dispose",c);let v=e.get(d);v!==void 0&&(e.delete(d),v.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let v=t.get(d);v!==void 0&&(t.delete(d),v.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function X0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&vi("WebGLRenderer: "+n+" extension not supported."),r}}}function Y0(i,e,t,n){let r={},s=new WeakMap,a=new FinalizationRegistry(v=>delete r[v]);function o(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(let m in v.attributes)e.remove(v.attributes[m]);v.removeEventListener("dispose",o),delete r[v.id],a.unregister(v);let b=s.get(v);b&&(e.remove(b),s.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,b){return r[b.id]!==void 0||(b.addEventListener("dispose",o),r[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function u(v){let b=v.attributes;for(let m in b)e.update(b[m],i.ARRAY_BUFFER)}function f(v){let b=v.index,m=v.attributes.position,g=0;if(m===void 0)return;let S=b!==null?b.count:m.count-1,C=m.count>=65535?ra:ia,E=new C(Math.ceil(S/3)*6,1),R=E.array;if(b!==null){let p=b.array;g=b.version;for(let w=0,N=0;w<S;w+=3){let D=p[w+0],H=p[w+1],X=p[w+2];R[N++]=D,R[N++]=H,R[N++]=H,R[N++]=X,R[N++]=X,R[N++]=D}}else{g=m.version;for(let p=0,w=0;p<S;p+=3){let N=p+0,D=p+1,H=p+2;R[w++]=N,R[w++]=D,R[w++]=D,R[w++]=H,R[w++]=H,R[w++]=N}}E.version=g;let T=s.get(v);T&&e.remove(T),s.set(v,E)}function h(v){let b=s.get(v);if(b){let m=v.index;m!==null&&b.version<m.version&&f(v)}else f(v);return s.get(v)}function d(){for(let v in r){let b=r[v].deref();b!==void 0&&l(b)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function Z0(i,e,t){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,h){i.drawElements(n,h,s,f*a),t.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,s,f*a,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,f,0,d);let b=0;for(let m=0;m<d;m++)b+=h[m];t.update(b,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function J0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:ht("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function K0(i,e,t){let n=new WeakMap,r=new vt;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let N=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",N)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],C=0;d===!0&&(C=1),v===!0&&(C=2),b===!0&&(C=3);let E=o.attributes.position.count*C,R=1;E>e.maxTextureSize&&(R=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let T=new Float32Array(E*R*4*f),p=new ea(T,E,R,f);p.type=Nn,p.needsUpdate=!0;let w=C*4;for(let D=0;D<f;D++){let H=m[D],X=g[D],B=S[D],q=E*R*4*D;for(let K=0;K<H.count;K++){let ie=K*w;d===!0&&(r.fromBufferAttribute(H,K),T[q+ie+0]=r.x,T[q+ie+1]=r.y,T[q+ie+2]=r.z,T[q+ie+3]=0),v===!0&&(r.fromBufferAttribute(X,K),T[q+ie+4]=r.x,T[q+ie+5]=r.y,T[q+ie+6]=r.z,T[q+ie+7]=0),b===!0&&(r.fromBufferAttribute(B,K),T[q+ie+8]=r.x,T[q+ie+9]=r.y,T[q+ie+10]=r.z,T[q+ie+11]=B.itemSize===4?r.w:1)}}h={count:f,texture:p,size:new Qe(E,R)},n.set(o,h),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let b=0;b<c.length;b++)d+=c[b];let v=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function $0(i,e,t,n,r){let s=new WeakMap;function a(c){let u=r.render.frame,f=c.geometry,h=e.get(c,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return h}function o(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var j0={[jc]:"LINEAR_TONE_MAPPING",[Qc]:"REINHARD_TONE_MAPPING",[eh]:"CINEON_TONE_MAPPING",[th]:"ACES_FILMIC_TONE_MAPPING",[ih]:"AGX_TONE_MAPPING",[rh]:"NEUTRAL_TONE_MAPPING",[nh]:"CUSTOM_TONE_MAPPING"};function Q0(i,e,t,n,r,s){let a=new pn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new wn;u.setAttribute("position",new mn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new mn([0,2,0,0,2,0],2));let f=new Lo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Bt(u,f),d=new Ss(-1,1,1,-1,0,1),v=null,b=null,m=!1,g,S=null,C=[],E=!1,R=performance.now();this.setSize=function(T,p){a.setSize(T,p),o!==null&&o.setSize(T,p),l!==null&&l.setSize(T,p);for(let w=0;w<C.length;w++){let N=C[w];N.setSize&&N.setSize(T,p)}},this.setEffects=function(T){C=T,E=C.length>0&&C[0].isRenderPass===!0;let p=a.width,w=a.height;C.length>0&&o===null&&(o=new pn(p,w,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),l=new pn(p,w,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));let N=r===!0&&C.some(D=>D.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new Ci(p,w),s===!0&&(c.format=Hi,c.type=Hr)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let D=0;D<C.length;D++){let H=C[D];H.setSize&&H.setSize(p,w),N&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(c)}},this.begin=function(T,p){if(m||T.toneMapping===_i&&C.length===0)return!1;if(S=p,p!==null){let w=p.width,N=p.height;(a.width!==w||a.height!==N)&&this.setSize(w,N)}return E===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=_i,!0},this.hasRenderPass=function(){return E},this.end=function(T){T.toneMapping=g,m=!0;let p=performance.now(),w=(p-R)/1e3;R=p;let N=a,D=o;for(let H=0;H<C.length;H++){let X=C[H];X.enabled!==!1&&(X.render(T,D,N,w),X.needsSwap!==!1&&(N=D,D=D===o?l:o))}if(v!==T.outputColorSpace||b!==T.toneMapping){v=T.outputColorSpace,b=T.toneMapping,f.defines={},Ft.getTransfer(v)===Yt&&(f.defines.SRGB_TRANSFER="");let H=j0[b];H&&(f.defines[H]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=N.texture,T.setRenderTarget(S),T.render(h,d),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var ld=new Gn,cd=new Ci(1,1),hd=new ca(1),ud=new ea,fd=new Co,dd=new la,Vf=[],Gf=[],Hf=new Float32Array(16),Wf=new Float32Array(9),qf=new Float32Array(4);function Ps(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Vf[r];if(s===void 0&&(s=new Float32Array(r),Vf[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function An(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function En(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function kl(i,e){let t=Gf[e];t===void 0&&(t=new Int32Array(e),Gf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ev(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;i.uniform2fv(this.addr,e),En(t,e)}}function nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(An(t,e))return;i.uniform3fv(this.addr,e),En(t,e)}}function iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;i.uniform4fv(this.addr,e),En(t,e)}}function rv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(An(t,n))return;qf.set(n),i.uniformMatrix2fv(this.addr,!1,qf),En(t,n)}}function sv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(An(t,n))return;Wf.set(n),i.uniformMatrix3fv(this.addr,!1,Wf),En(t,n)}}function av(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(An(t,n))return;Hf.set(n),i.uniformMatrix4fv(this.addr,!1,Hf),En(t,n)}}function ov(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;i.uniform2iv(this.addr,e),En(t,e)}}function cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;i.uniform3iv(this.addr,e),En(t,e)}}function hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;i.uniform4iv(this.addr,e),En(t,e)}}function uv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;i.uniform2uiv(this.addr,e),En(t,e)}}function dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;i.uniform3uiv(this.addr,e),En(t,e)}}function pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;i.uniform4uiv(this.addr,e),En(t,e)}}function Vl(i){return i.version===0&&(i.compareFunction=mh,i.needsUpdate=!0),i}function mv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Vl(cd):s=ld,t.setTexture2D(e||s,r)}function gv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||fd,r)}function vv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Vl(hd):s=dd,t.setTextureCube(e||s,r)}function xv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||ud,r)}function _v(i){switch(i){case 5126:return ev;case 35664:return tv;case 35665:return nv;case 35666:return iv;case 35674:return rv;case 35675:return sv;case 35676:return av;case 5124:case 35670:return ov;case 35667:case 35671:return lv;case 35668:case 35672:return cv;case 35669:case 35673:return hv;case 5125:return uv;case 36294:return fv;case 36295:return dv;case 36296:return pv;case 35678:case 36198:case 36298:case 36306:case 35682:return mv;case 35679:case 36299:case 36307:return gv;case 35680:case 36300:case 36308:case 36293:return vv;case 36289:case 36303:case 36311:case 36292:return xv}}function yv(i,e){i.uniform1fv(this.addr,e)}function Mv(i,e){let t=Ps(e,this.size,2);i.uniform2fv(this.addr,t)}function bv(i,e){let t=Ps(e,this.size,3);i.uniform3fv(this.addr,t)}function Sv(i,e){let t=Ps(e,this.size,4);i.uniform4fv(this.addr,t)}function wv(i,e){let t=Ps(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Tv(i,e){let t=Ps(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Av(i,e){let t=Ps(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ev(i,e){i.uniform1iv(this.addr,e)}function Rv(i,e){i.uniform2iv(this.addr,e)}function Cv(i,e){i.uniform3iv(this.addr,e)}function Iv(i,e){i.uniform4iv(this.addr,e)}function Pv(i,e){i.uniform1uiv(this.addr,e)}function Lv(i,e){i.uniform2uiv(this.addr,e)}function Dv(i,e){i.uniform3uiv(this.addr,e)}function Nv(i,e){i.uniform4uiv(this.addr,e)}function Fv(i,e,t){let n=this.cache,r=e.length,s=kl(t,r);An(n,s)||(i.uniform1iv(this.addr,s),En(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=Vl(cd):a=ld;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function Uv(i,e,t){let n=this.cache,r=e.length,s=kl(t,r);An(n,s)||(i.uniform1iv(this.addr,s),En(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||fd,s[a])}function Ov(i,e,t){let n=this.cache,r=e.length,s=kl(t,r);An(n,s)||(i.uniform1iv(this.addr,s),En(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Vl(hd):a=dd;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function zv(i,e,t){let n=this.cache,r=e.length,s=kl(t,r);An(n,s)||(i.uniform1iv(this.addr,s),En(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||ud,s[a])}function Bv(i){switch(i){case 5126:return yv;case 35664:return Mv;case 35665:return bv;case 35666:return Sv;case 35674:return wv;case 35675:return Tv;case 35676:return Av;case 5124:case 35670:return Ev;case 35667:case 35671:return Rv;case 35668:case 35672:return Cv;case 35669:case 35673:return Iv;case 5125:return Pv;case 36294:return Lv;case 36295:return Dv;case 36296:return Nv;case 35678:case 36198:case 36298:case 36306:case 35682:return Fv;case 35679:case 36299:case 36307:return Uv;case 35680:case 36300:case 36308:case 36293:return Ov;case 36289:case 36303:case 36311:case 36292:return zv}}var Lh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_v(t.type)}},Dh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bv(t.type)}},Nh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Ch=/(\w+)(\])?(\[|\.)?/g;function Xf(i,e){i.seq.push(e),i.map[e.id]=e}function kv(i,e,t){let n=i.name,r=n.length;for(Ch.lastIndex=0;;){let s=Ch.exec(n),a=Ch.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Xf(t,c===void 0?new Lh(o,i,e):new Dh(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Nh(o),Xf(t,f)),t=f}}}var Rs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);kv(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Yf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Vv=37297,Gv=0;function Hv(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Zf=new mt;function Wv(i){Ft._getMatrix(Zf,Ft.workingColorSpace,i);let e=`mat3( ${Zf.elements.map(t=>t.toFixed(4))} )`;switch(Ft.getTransfer(i)){case js:return[e,"LinearTransferOETF"];case Yt:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Hv(i.getShaderSource(e),o)}else return s}function qv(i,e){let t=Wv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Xv={[jc]:"Linear",[Qc]:"Reinhard",[eh]:"Cineon",[th]:"ACESFilmic",[ih]:"AgX",[rh]:"Neutral",[nh]:"Custom"};function Yv(i,e){let t=Xv[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ul=new U;function Zv(){Ft.getLuminanceCoefficients(Ul);let i=Ul.x.toFixed(4),e=Ul.y.toFixed(4),t=Ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function Kv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $v(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ea(i){return i!==""}function Kf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $f(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var jv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fh(i){return i.replace(jv,Qv)}function Qv(i,e){let t=wt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Fh(t)}var ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jf(i){return i.replace(ex,tx)}function tx(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Qf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var nx={[kr]:"SHADOWMAP_TYPE_PCF",[ws]:"SHADOWMAP_TYPE_VSM"};function ix(i){return nx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rx={[Ar]:"ENVMAP_MODE_REFRACTION"};function sx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":rx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ax={[$c]:"ENVMAP_BLENDING_MULTIPLY",[gf]:"ENVMAP_BLENDING_MIX",[vf]:"ENVMAP_BLENDING_ADD"};function ox(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ax[i.combine]||"ENVMAP_BLENDING_NONE"}function lx(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=ix(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=sx(t),f=ox(t),h=Jv(t),d=Kv(s),v=r.createProgram(),b,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ea).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ea).join(`
`),m.length>0&&(m+=`
`)):(b=[Qf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),m=[Qf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?wt.tonemapping_pars_fragment:"",t.toneMapping!==_i?Yv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,qv("linearToOutputTexel",t.outputColorSpace),Zv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ea).join(`
`)),a=Fh(a),a=Kf(a,t),a=$f(a,t),o=Fh(o),o=Kf(o,t),o=$f(o,t),a=jf(a),o=jf(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=g+b+a,C=g+m+o,E=Yf(r,r.VERTEX_SHADER,S),R=Yf(r,r.FRAGMENT_SHADER,C);r.attachShader(v,E),r.attachShader(v,R),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function T(D){if(i.debug.checkShaderErrors){let H=r.getProgramInfoLog(v)||"",X=r.getShaderInfoLog(E)||"",B=r.getShaderInfoLog(R)||"",q=H.trim(),K=X.trim(),ie=B.trim(),W=!0,se=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,E,R);else{let J=Jf(r,E,"vertex"),te=Jf(r,R,"fragment");ht("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+q+`
`+J+`
`+te)}else q!==""?rt("WebGLProgram: Program Info Log:",q):(K===""||ie==="")&&(se=!1);se&&(D.diagnostics={runnable:W,programLog:q,vertexShader:{log:K,prefix:b},fragmentShader:{log:ie,prefix:m}})}r.deleteShader(E),r.deleteShader(R),p=new Rs(r,v),w=$v(r,v)}let p;this.getUniforms=function(){return p===void 0&&T(this),p};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=r.getProgramParameter(v,Vv)),N},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=R,this}var cx=0,Uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Oh(e),t.set(e,n)),n}},Oh=class{constructor(e){this.id=cx++,this.code=e,this.usedTimes=0}};function hx(i){return i===Er||i===wa||i===Ta}function ux(i,e,t,n,r,s){let a=new ta,o=new Uh,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function v(p,w,N,D,H,X){let B=D.fog,q=H.geometry,K=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?D.environment:null,ie=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,W=e.get(p.envMap||K,ie),se=h[p.type],J=n.precision;p.precision!==null&&(J=n.getMaxPrecision(p.precision),J!==p.precision&&rt("WebGLProgram.getParameters:",p.precision,"not supported, using",J,"instead."));let te=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,_e=te!==void 0?te.length:0,xe=0;q.morphAttributes.position!==void 0&&(xe=1),q.morphAttributes.normal!==void 0&&(xe=2),q.morphAttributes.color!==void 0&&(xe=3);let $e,le,z,Pe;if(se){let Ne=qi[se];$e=Ne.vertexShader,le=Ne.fragmentShader}else{$e=p.vertexShader,le=p.fragmentShader;let Ne=o.getVertexShaderStage(p),xt=o.getFragmentShaderStage(p);o.update(p,Ne,xt),z=Ne.id,Pe=xt.id}let Ie=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),Ye=H.isInstancedMesh===!0,qt=H.isBatchedMesh===!0,Ve=!!p.map,Ue=!!p.matcap,bt=!!W,at=bt&&W.isPMREMTexture===!0,Ke=!!p.aoMap,Ze=!!p.lightMap,Xt=!!p.bumpMap&&p.wireframe===!1,qe=!!p.normalMap,St=!!p.displacementMap,Lt=!!p.emissiveMap,Ut=!!p.metalnessMap,Qt=!!p.roughnessMap,on=p.anisotropy>0,V=p.clearcoat>0,ln=p.diffuseRoughness>0,At=p.dispersion>0,kt=p.retroreflectivity>0,Re=p.iridescence>0,G=p.sheen>0,Y=p.transmission>0,ge=on&&!!p.anisotropyMap,M=V&&!!p.clearcoatMap,x=V&&!!p.clearcoatNormalMap,L=V&&!!p.clearcoatRoughnessMap,ee=ln&&!!p.diffuseRoughnessMap,j=Re&&!!p.iridescenceMap,ue=Re&&!!p.iridescenceThicknessMap,fe=G&&!!p.sheenColorMap,Q=G&&!!p.sheenRoughnessMap,re=!!p.specularMap,ye=!!p.specularColorMap,Le=!!p.specularIntensityMap,P=Y&&!!p.transmissionMap,I=Y&&!!p.thicknessMap,de=!!p.gradientMap,Me=!!p.alphaMap,ve=p.alphaTest>0,Ce=!!p.alphaHash,Xe=!!p.extensions,he=_i;p.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(he=i.toneMapping);let ct=at?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,We={shaderID:se,shaderType:p.type,shaderName:p.name,vertexShader:$e,fragmentShader:le,defines:p.defines,customVertexShaderID:z,customFragmentShaderID:Pe,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:J,batching:qt,batchingColor:qt&&H._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&H.instanceColor!==null,instancingMorph:Ye&&H.morphTexture!==null,outputColorSpace:Ie===null?i.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:Ft.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ve,matcap:Ue,envMap:bt,envMapMode:bt&&W.mapping,envMapPMREM:at,envMapMaxLod:at?ct.length-1:null,envMapSize:at?ct[0].width:null,aoMap:Ke,lightMap:Ze,bumpMap:Xt,normalMap:qe,displacementMap:St,emissiveMap:Lt,normalMapObjectSpace:qe&&p.normalMapType===Mf,normalMapTangentSpace:qe&&p.normalMapType===Dl,packedNormalMap:qe&&p.normalMapType===Dl&&hx(p.normalMap.format),metalnessMap:Ut,roughnessMap:Qt,anisotropy:on,anisotropyMap:ge,clearcoat:V,clearcoatMap:M,clearcoatNormalMap:x,clearcoatRoughnessMap:L,diffuseRoughness:ln,diffuseRoughnessMap:ee,dispersion:At,retroreflection:kt,iridescence:Re,iridescenceMap:j,iridescenceThicknessMap:ue,sheen:G,sheenColorMap:fe,sheenRoughnessMap:Q,specularMap:re,specularColorMap:ye,specularIntensityMap:Le,transmission:Y,transmissionMap:P,thicknessMap:I,gradientMap:de,opaque:p.transparent===!1&&p.blending===Ts&&p.alphaToCoverage===!1,alphaMap:Me,alphaTest:ve,alphaHash:Ce,combine:p.combine,mapUv:Ve&&d(p.map.channel),aoMapUv:Ke&&d(p.aoMap.channel),lightMapUv:Ze&&d(p.lightMap.channel),bumpMapUv:Xt&&d(p.bumpMap.channel),normalMapUv:qe&&d(p.normalMap.channel),displacementMapUv:St&&d(p.displacementMap.channel),emissiveMapUv:Lt&&d(p.emissiveMap.channel),metalnessMapUv:Ut&&d(p.metalnessMap.channel),roughnessMapUv:Qt&&d(p.roughnessMap.channel),anisotropyMapUv:ge&&d(p.anisotropyMap.channel),clearcoatMapUv:M&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:x&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:L&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(p.sheenRoughnessMap.channel),specularMapUv:re&&d(p.specularMap.channel),specularColorMapUv:ye&&d(p.specularColorMap.channel),specularIntensityMapUv:Le&&d(p.specularIntensityMap.channel),transmissionMapUv:P&&d(p.transmissionMap.channel),thicknessMapUv:I&&d(p.thicknessMap.channel),alphaMapUv:Me&&d(p.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(qe||on),vertexNormals:!!q.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!q.attributes.uv&&(Ve||Me),fog:!!B,useFog:p.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||q.attributes.normal===void 0&&qe===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ae,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:xe,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:Ve&&p.map.isVideoTexture===!0&&Ft.getTransfer(p.map.colorSpace)===Yt,decodeVideoTextureEmissive:Lt&&p.emissiveMap.isVideoTexture===!0&&Ft.getTransfer(p.emissiveMap.colorSpace)===Yt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Tn,flipSided:p.side===zn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Xe&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&p.extensions.multiDraw===!0||qt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function b(p){let w=[];if(p.shaderID?w.push(p.shaderID):(w.push(p.customVertexShaderID),w.push(p.customFragmentShaderID)),p.defines!==void 0)for(let N in p.defines)w.push(N),w.push(p.defines[N]);return p.isRawShaderMaterial===!1&&(m(w,p),g(w,p)),w.push(p.customProgramCacheKey),w.join()}function m(p,w){p.push(w.precision),p.push(w.outputColorSpace),p.push(w.envMapMode),p.push(w.envMapPMREM),p.push(w.envMapMaxLod),p.push(w.envMapSize),p.push(w.mapUv),p.push(w.alphaMapUv),p.push(w.lightMapUv),p.push(w.aoMapUv),p.push(w.bumpMapUv),p.push(w.normalMapUv),p.push(w.displacementMapUv),p.push(w.emissiveMapUv),p.push(w.metalnessMapUv),p.push(w.roughnessMapUv),p.push(w.anisotropyMapUv),p.push(w.clearcoatMapUv),p.push(w.clearcoatNormalMapUv),p.push(w.clearcoatRoughnessMapUv),p.push(w.diffuseRoughnessMapUv),p.push(w.iridescenceMapUv),p.push(w.iridescenceThicknessMapUv),p.push(w.sheenColorMapUv),p.push(w.sheenRoughnessMapUv),p.push(w.specularMapUv),p.push(w.specularColorMapUv),p.push(w.specularIntensityMapUv),p.push(w.transmissionMapUv),p.push(w.thicknessMapUv),p.push(w.combine),p.push(w.fogExp2),p.push(w.sizeAttenuation),p.push(w.morphTargetsCount),p.push(w.numSunLights),p.push(w.numDirLights),p.push(w.numPointLights),p.push(w.numSpotLights),p.push(w.numSpotLightMaps),p.push(w.numHemiLights),p.push(w.numRectAreaLights),p.push(w.numSunLightShadows),p.push(w.numDirLightShadows),p.push(w.numPointLightShadows),p.push(w.numSpotLightShadows),p.push(w.numSpotLightShadowsWithMaps),p.push(w.numLightProbeGrids),p.push(w.shadowMapType),p.push(w.toneMapping),p.push(w.numClippingPlanes),p.push(w.numClipIntersection),p.push(w.depthPacking)}function g(p,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function S(p){let w=h[p.type],N;if(w){let D=qi[w];N=Nf.clone(D.uniforms)}else N=p.uniforms;return N}function C(p,w){let N=u.get(w);return N!==void 0?++N.usedTimes:(N=new lx(i,w,p,r),c.push(N),u.set(w,N)),N}function E(p){if(--p.usedTimes===0){let w=c.indexOf(p);c[w]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function R(p){o.remove(p)}function T(){o.dispose()}return{getParameters:v,getProgramCacheKey:b,getUniforms:S,acquireProgram:C,releaseProgram:E,releaseShaderCache:R,programs:c,dispose:T}}function fx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function dx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ed(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function td(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,v,b,m,g){let S=i[e];return S===void 0?(S={id:h.id,object:h,geometry:d,material:v,materialVariant:a(h),groupOrder:b,renderOrder:h.renderOrder,z:m,group:g},i[e]=S):(S.id=h.id,S.object=h,S.geometry=d,S.material=v,S.materialVariant=a(h),S.groupOrder=b,S.renderOrder=h.renderOrder,S.z=m,S.group=g),e++,S}function l(h,d,v,b,m,g,S){S.reversedDepth===!0&&(m=-m);let C=o(h,d,v,b,m,g);v.transmission>0?n.push(C):v.transparent===!0?r.push(C):t.push(C)}function c(h,d,v,b,m,g){let S=o(h,d,v,b,m,g);v.transmission>0?n.unshift(S):v.transparent===!0?r.unshift(S):t.unshift(S)}function u(h,d){t.length>1&&t.sort(h||dx),n.length>1&&n.sort(d||ed),r.length>1&&r.sort(d||ed)}function f(){for(let h=e,d=i.length;h<d;h++){let v=i[h];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function px(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new td,i.set(n,[a])):r>=s.length?(a=new td,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function mx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new ke};break;case"SpotLight":t={position:new U,direction:new U,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function gx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var vx=0;function xx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function _x(i){let e=new mx,t=gx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new U,s=new ft,a=new ft;function o(c){let u=0,f=0,h=0,d=0,v=0,b=0,m=0,g=0,S=0,C=0,E=0,R=0,T=0,p=0,w=0,N=0;c.sort(xx);for(let H=0,X=c.length;H<X;H++){let B=c[H],q=B.color,K=B.intensity,ie=B.distance,W=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===Er?W=B.shadow.map.texture:W=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)u+=q.r*K,f+=q.g*K,h+=q.b*K;else if(B.isSunLight){let se=e.get(B);if(se.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let J=B.shadow,te=t.get(B);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[v]=te,n.sunShadowMap[v]=W;let _e=J.getViewportCount();for(let xe=0;xe<_e;xe++)n.sunShadowMatrix[b+xe]=J.getMatrix(xe),n.sunShadowCascade[b+xe]=J._cascadeData[xe];b+=_e,v++}n.sun[d]=se,d++}else if(B.isDirectionalLight){let se=e.get(B);if(se.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let J=B.shadow,te=t.get(B);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,n.directionalShadow[m]=te,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=B.shadow.matrix,R++}n.directional[m]=se,m++}else if(B.isSpotLight){let se=e.get(B);se.position.setFromMatrixPosition(B.matrixWorld),se.color.copy(q).multiplyScalar(K),se.distance=ie,se.coneCos=Math.cos(B.angle),se.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),se.decay=B.decay,n.spot[S]=se;let J=B.shadow;if(B.map&&(n.spotLightMap[w]=B.map,w++,J.updateMatrices(B),B.castShadow&&N++),n.spotLightMatrix[S]=J.matrix,B.castShadow){let te=t.get(B);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,n.spotShadow[S]=te,n.spotShadowMap[S]=W,p++}S++}else if(B.isRectAreaLight){let se=e.get(B);se.color.copy(q).multiplyScalar(K),se.halfWidth.set(B.width*.5,0,0),se.halfHeight.set(0,B.height*.5,0),n.rectArea[C]=se,C++}else if(B.isPointLight){let se=e.get(B);if(se.color.copy(B.color).multiplyScalar(B.intensity),se.distance=B.distance,se.decay=B.decay,B.castShadow){let J=B.shadow,te=t.get(B);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,te.shadowCameraNear=J.camera.near,te.shadowCameraFar=J.camera.far,n.pointShadow[g]=te,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=B.shadow.matrix,T++}n.point[g]=se,g++}else if(B.isHemisphereLight){let se=e.get(B);se.skyColor.copy(B.color).multiplyScalar(K),se.groundColor.copy(B.groundColor).multiplyScalar(K),n.hemi[E]=se,E++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Fe.LTC_FLOAT_1,n.rectAreaLTC2=Fe.LTC_FLOAT_2):(n.rectAreaLTC1=Fe.LTC_HALF_1,n.rectAreaLTC2=Fe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let D=n.hash;(D.sunLength!==d||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==S||D.rectAreaLength!==C||D.hemiLength!==E||D.numSunShadows!==v||D.numDirectionalShadows!==R||D.numPointShadows!==T||D.numSpotShadows!==p||D.numSpotMaps!==w)&&(n.sun.length=d,n.directional.length=m,n.spot.length=S,n.rectArea.length=C,n.point.length=g,n.hemi.length=E,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+w-N,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=N,D.sunLength=d,D.directionalLength=m,D.pointLength=g,D.spotLength=S,D.rectAreaLength=C,D.hemiLength=E,D.numSunShadows=v,D.numDirectionalShadows=R,D.numPointShadows=T,D.numSpotShadows=p,D.numSpotMaps=w,n.version=vx++)}function l(c,u){let f=0,h=0,d=0,v=0,b=0,m=0,g=u.matrixWorldInverse;for(let S=0,C=c.length;S<C;S++){let E=c[S];if(E.isSunLight){let R=n.sun[f];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(g),f++}else if(E.isDirectionalLight){let R=n.directional[h];R.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(g),h++}else if(E.isSpotLight){let R=n.spot[v];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(g),v++}else if(E.isRectAreaLight){let R=n.rectArea[b];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(g),a.identity(),s.copy(E.matrixWorld),s.premultiply(g),a.extractRotation(s),R.halfWidth.set(E.width*.5,0,0),R.halfHeight.set(0,E.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),b++}else if(E.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(g),d++}else if(E.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function nd(i){let e=new _x(i),t=[],n=[],r=[];function s(f){u.camera=f,t.length=0,n.length=0,r.length=0}function a(f){f.isLightProbeGrid?r.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function yx(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new nd(i),e.set(r,[o])):s>=a.length?(o=new nd(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Mx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Sx=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],wx=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],id=new ft,Aa=new U,Ih=new U;function Tx(i,e,t){let n=new br,r=new Qe,s=new Qe,a=new vt,o=new Do,l=new No,c={},u=t.maxTextureSize,f={[Gi]:zn,[zn]:Gi,[Tn]:Tn},h=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:Mx,fragmentShader:bx}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let v=new wn;v.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Bt(v,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kr;let g=this.type;this.render=function(T,p,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Ku&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=kr);let N=i.getRenderTarget(),D=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Vr),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let B=g!==this.type;B&&p.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(K=>K.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,K=T.length;q<K;q++){let ie=T[q],W=ie.shadow;if(W===void 0){rt("WebGLShadowMap:",ie,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);let se=W.getFrameExtents();r.multiply(se),s.copy(W.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/se.x),r.x=s.x*se.x,W.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/se.y),r.y=s.y*se.y,W.mapSize.y=s.y));let J=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=J,W.map===null||B===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===ws){if(ie.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new pn(r.x,r.y,{format:Er,type:Bn,minFilter:rn,magFilter:rn,generateMipmaps:!1}),W.map.texture.name=ie.name+".shadowMap",W.map.depthTexture=new Ci(r.x,r.y,Nn),W.map.depthTexture.name=ie.name+".shadowMapDepth",W.map.depthTexture.format=Bi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=tn,W.map.depthTexture.magFilter=tn}else ie.isPointLight?(W.map=new Rr(r.x),W.map.depthTexture=new ca(r.x,ci)):(W.map=new pn(r.x,r.y),W.map.depthTexture=new Ci(r.x,r.y,ci)),W.map.depthTexture.name=ie.name+".shadowMap",W.map.depthTexture.format=Bi,this.type===kr?(W.map.depthTexture.compareFunction=J?ph:dh,W.map.depthTexture.minFilter=rn,W.map.depthTexture.magFilter=rn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=tn,W.map.depthTexture.magFilter=tn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==r.x||W.map.height!==r.y)&&W.map.setSize(r.x,r.y);let te=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();ie.isPointLight!==!0&&W.updateMatrices(ie,w);let _e=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:w.layers;for(let xe=0;xe<te;xe++){let $e=W.getCamera(xe);if(ie.isPointLight){let le=W.camera,z=W.matrix,Pe=ie.distance||le.far;Pe!==le.far&&(le.far=Pe,le.updateProjectionMatrix()),Aa.setFromMatrixPosition(ie.matrixWorld),le.position.copy(Aa),Ih.copy(le.position),Ih.add(Sx[xe]),le.up.copy(wx[xe]),le.lookAt(Ih),le.updateMatrixWorld(),z.makeTranslation(-Aa.x,-Aa.y,-Aa.z),id.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),W._frustum.setFromProjectionMatrix(id,le.coordinateSystem,le.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,xe),i.clear();else{xe===0&&(i.setRenderTarget(W.map),i.clear());let le=W.getViewport(xe);a.set(s.x*le.x,s.y*le.y,s.x*le.z,s.y*le.w),X.viewport(a)}n=W.getFrustum(xe),E(p,w,$e,ie,_e,this.type)}W.isPointLightShadow!==!0&&this.type===ws&&S(W,w),W.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(N,D,H)};function S(T,p){let w=e.update(b);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new pn(r.x,r.y,{format:Er,type:Bn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(p,null,w,h,b,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(p,null,w,d,b,null)}function C(T,p,w,N){let D=null,H=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(H!==void 0)D=H;else if(D=w.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let X=D.uuid,B=p.uuid,q=c[X];q===void 0&&(q={},c[X]=q);let K=q[B];K===void 0&&(K=D.clone(),q[B]=K,p.addEventListener("dispose",R)),D=K}if(D.visible=p.visible,D.wireframe=p.wireframe,N===ws?D.side=p.shadowSide!==null?p.shadowSide:p.side:D.side=p.shadowSide!==null?p.shadowSide:f[p.side],D.alphaMap=p.alphaMap,D.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,D.map=p.map,D.clipShadows=p.clipShadows,D.clippingPlanes=p.clippingPlanes,D.clipIntersection=p.clipIntersection,D.displacementMap=p.displacementMap,D.displacementScale=p.displacementScale,D.displacementBias=p.displacementBias,D.wireframeLinewidth=p.wireframeLinewidth,D.linewidth=p.linewidth,w.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let X=i.properties.get(D);X.light=w}return D}function E(T,p,w,N,D,H){if(T.visible===!1)return;if(T.layers.test(D)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&H===ws)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let q=e.update(T),K=T.material;if(Array.isArray(K)){let ie=q.groups;for(let W=0,se=ie.length;W<se;W++){let J=ie[W],te=K[J.materialIndex];if(te&&te.visible){let _e=C(T,te,N,H);T.onBeforeShadow(i,T,p,w,q,_e,J),i.renderBufferDirect(w,null,q,_e,T,J),T.onAfterShadow(i,T,p,w,q,_e,J)}}}else if(K.visible){let ie=C(T,K,N,H);T.onBeforeShadow(i,T,p,w,q,ie,null),i.renderBufferDirect(w,null,q,ie,T,null),T.onAfterShadow(i,T,p,w,q,ie,null)}}let B=T.children;for(let q=0,K=B.length;q<K;q++)E(B[q],p,w,N,D,H)}function R(T){T.target.removeEventListener("dispose",R);for(let w in c){let N=c[w],D=T.target.uuid;D in N&&(N[D].dispose(),delete N[D])}}}function Ax(i,e){function t(){let P=!1,I=new vt,de=null,Me=new vt(0,0,0,0);return{setMask:function(ve){de!==ve&&!P&&(i.colorMask(ve,ve,ve,ve),de=ve)},setLocked:function(ve){P=ve},setClear:function(ve,Ce,Xe,he,ct){ct===!0&&(ve*=he,Ce*=he,Xe*=he),I.set(ve,Ce,Xe,he),Me.equals(I)===!1&&(i.clearColor(ve,Ce,Xe,he),Me.copy(I))},reset:function(){P=!1,de=null,Me.set(-1,0,0,0)}}}function n(){let P=!1,I=!1,de=null,Me=null,ve=null;return{setReversed:function(Ce){if(I!==Ce){let Xe=e.get("EXT_clip_control");Ce?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),I=Ce;let he=ve;ve=null,this.setClear(he)}},getReversed:function(){return I},setTest:function(Ce){Ce?Ae(i.DEPTH_TEST):Ye(i.DEPTH_TEST)},setMask:function(Ce){de!==Ce&&!P&&(i.depthMask(Ce),de=Ce)},setFunc:function(Ce){if(I&&(Ce=Lf[Ce]),Me!==Ce){switch(Ce){case xo:i.depthFunc(i.NEVER);break;case _o:i.depthFunc(i.ALWAYS);break;case yo:i.depthFunc(i.LESS);break;case ps:i.depthFunc(i.LEQUAL);break;case Mo:i.depthFunc(i.EQUAL);break;case bo:i.depthFunc(i.GEQUAL);break;case So:i.depthFunc(i.GREATER);break;case wo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=Ce}},setLocked:function(Ce){P=Ce},setClear:function(Ce){ve!==Ce&&(ve=Ce,I&&(Ce=1-Ce),i.clearDepth(Ce))},reset:function(){P=!1,de=null,Me=null,ve=null,I=!1}}}function r(){let P=!1,I=null,de=null,Me=null,ve=null,Ce=null,Xe=null,he=null,ct=null;return{setTest:function(We){P||(We?Ae(i.STENCIL_TEST):Ye(i.STENCIL_TEST))},setMask:function(We){I!==We&&!P&&(i.stencilMask(We),I=We)},setFunc:function(We,Ne,xt){(de!==We||Me!==Ne||ve!==xt)&&(i.stencilFunc(We,Ne,xt),de=We,Me=Ne,ve=xt)},setOp:function(We,Ne,xt){(Ce!==We||Xe!==Ne||he!==xt)&&(i.stencilOp(We,Ne,xt),Ce=We,Xe=Ne,he=xt)},setLocked:function(We){P=We},setClear:function(We){ct!==We&&(i.clearStencil(We),ct=We)},reset:function(){P=!1,I=null,de=null,Me=null,ve=null,Ce=null,Xe=null,he=null,ct=null}}}let s=new t,a=new n,o=new r,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,v=[],b=null,m=!1,g=null,S=null,C=null,E=null,R=null,T=null,p=null,w=new ke(0,0,0),N=0,D=!1,H=null,X=null,B=null,q=null,K=null,ie=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,se=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(J)[1]),W=se>=1):J.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),W=se>=2);let te=null,_e={},xe=i.getParameter(i.SCISSOR_BOX),$e=i.getParameter(i.VIEWPORT),le=new vt().fromArray(xe),z=new vt().fromArray($e);function Pe(P,I,de,Me){let ve=new Uint8Array(4),Ce=i.createTexture();i.bindTexture(P,Ce),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<de;Xe++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(I,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(I+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return Ce}let Ie={};Ie[i.TEXTURE_2D]=Pe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ie[i.TEXTURE_CUBE_MAP]=Pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[i.TEXTURE_2D_ARRAY]=Pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ie[i.TEXTURE_3D]=Pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ae(i.DEPTH_TEST),a.setFunc(ps),qe(!1),St(Xc),Ae(i.CULL_FACE),Ze(Vr);function Ae(P){u[P]!==!0&&(i.enable(P),u[P]=!0)}function Ye(P){u[P]!==!1&&(i.disable(P),u[P]=!1)}function qt(P,I){return P===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===I&&h[i.READ_FRAMEBUFFER]===I?!1:(i.bindFramebuffer(i.FRAMEBUFFER,I),h[i.DRAW_FRAMEBUFFER]=I,h[i.READ_FRAMEBUFFER]=I,!0):h[P]===I?!1:(i.bindFramebuffer(P,I),h[P]=I,!0)}function Ve(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),h[P]||null}function Ue(P,I){let de=v,Me=!1;if(P){de=d.get(I),de===void 0&&(de=[],d.set(I,de));let ve=P.textures;if(de.length!==ve.length||de[0]!==i.COLOR_ATTACHMENT0){for(let Ce=0,Xe=ve.length;Ce<Xe;Ce++)de[Ce]=i.COLOR_ATTACHMENT0+Ce;de.length=ve.length,Me=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,Me=!0);Me&&i.drawBuffers(de)}function bt(P){return b!==P?(i.useProgram(P),b=P,!0):!1}let at={[Gr]:i.FUNC_ADD,[ju]:i.FUNC_SUBTRACT,[Qu]:i.FUNC_REVERSE_SUBTRACT};at[ef]=i.MIN,at[tf]=i.MAX;let Ke={[nf]:i.ZERO,[rf]:i.ONE,[sf]:i.SRC_COLOR,[Jc]:i.SRC_ALPHA,[uf]:i.SRC_ALPHA_SATURATE,[cf]:i.DST_COLOR,[of]:i.DST_ALPHA,[af]:i.ONE_MINUS_SRC_COLOR,[Kc]:i.ONE_MINUS_SRC_ALPHA,[hf]:i.ONE_MINUS_DST_COLOR,[lf]:i.ONE_MINUS_DST_ALPHA,[ff]:i.CONSTANT_COLOR,[df]:i.ONE_MINUS_CONSTANT_COLOR,[pf]:i.CONSTANT_ALPHA,[mf]:i.ONE_MINUS_CONSTANT_ALPHA};function Ze(P,I,de,Me,ve,Ce,Xe,he,ct,We){if(P===Vr){m===!0&&(Ye(i.BLEND),m=!1);return}if(m===!1&&(Ae(i.BLEND),m=!0),P!==$u){if(P!==g||We!==D){if((S!==Gr||R!==Gr)&&(i.blendEquation(i.FUNC_ADD),S=Gr,R=Gr),We)switch(P){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xi:i.blendFunc(i.ONE,i.ONE);break;case Yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ht("WebGLState: Invalid blending: ",P);break}else switch(P){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yc:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zc:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",P);break}C=null,E=null,T=null,p=null,w.set(0,0,0),N=0,g=P,D=We}return}ve=ve||I,Ce=Ce||de,Xe=Xe||Me,(I!==S||ve!==R)&&(i.blendEquationSeparate(at[I],at[ve]),S=I,R=ve),(de!==C||Me!==E||Ce!==T||Xe!==p)&&(i.blendFuncSeparate(Ke[de],Ke[Me],Ke[Ce],Ke[Xe]),C=de,E=Me,T=Ce,p=Xe),(he.equals(w)===!1||ct!==N)&&(i.blendColor(he.r,he.g,he.b,ct),w.copy(he),N=ct),g=P,D=!1}function Xt(P,I){P.side===Tn?Ye(i.CULL_FACE):Ae(i.CULL_FACE);let de=P.side===zn;I&&(de=!de),qe(de),P.blending===Ts&&P.transparent===!1?Ze(Vr):Ze(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),s.setMask(P.colorWrite);let Me=P.stencilWrite;o.setTest(Me),Me&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ut(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Ae(i.SAMPLE_ALPHA_TO_COVERAGE):Ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function qe(P){H!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),H=P)}function St(P){P!==Zu?(Ae(i.CULL_FACE),P!==X&&(P===Xc?i.cullFace(i.BACK):P===Ju?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ye(i.CULL_FACE),X=P}function Lt(P){P!==B&&(W&&i.lineWidth(P),B=P)}function Ut(P,I,de){P?(Ae(i.POLYGON_OFFSET_FILL),(q!==I||K!==de)&&(q=I,K=de,a.getReversed()&&(I=-I,de=-de),i.polygonOffset(I,de))):Ye(i.POLYGON_OFFSET_FILL)}function Qt(P){P?Ae(i.SCISSOR_TEST):Ye(i.SCISSOR_TEST)}function on(P){P===void 0&&(P=i.TEXTURE0+ie-1),te!==P&&(i.activeTexture(P),te=P)}function V(P,I,de){de===void 0&&(te===null?de=i.TEXTURE0+ie-1:de=te);let Me=_e[de];Me===void 0&&(Me={type:void 0,texture:void 0},_e[de]=Me),(Me.type!==P||Me.texture!==I)&&(te!==de&&(i.activeTexture(de),te=de),i.bindTexture(P,I||Ie[P]),Me.type=P,Me.texture=I)}function ln(){let P=_e[te];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function At(){try{i.compressedTexImage2D(...arguments)}catch(P){ht("WebGLState:",P)}}function kt(){try{i.compressedTexImage3D(...arguments)}catch(P){ht("WebGLState:",P)}}function Re(){try{i.texSubImage2D(...arguments)}catch(P){ht("WebGLState:",P)}}function G(){try{i.texSubImage3D(...arguments)}catch(P){ht("WebGLState:",P)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(P){ht("WebGLState:",P)}}function ge(){try{i.compressedTexSubImage3D(...arguments)}catch(P){ht("WebGLState:",P)}}function M(){try{i.texStorage2D(...arguments)}catch(P){ht("WebGLState:",P)}}function x(){try{i.texStorage3D(...arguments)}catch(P){ht("WebGLState:",P)}}function L(){try{i.texImage2D(...arguments)}catch(P){ht("WebGLState:",P)}}function ee(){try{i.texImage3D(...arguments)}catch(P){ht("WebGLState:",P)}}function j(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function ue(P,I){f[P]!==I&&(i.pixelStorei(P,I),f[P]=I)}function fe(P){le.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),le.copy(P))}function Q(P){z.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),z.copy(P))}function re(P,I){let de=c.get(I);de===void 0&&(de=new WeakMap,c.set(I,de));let Me=de.get(P);Me===void 0&&(Me=i.getUniformBlockIndex(I,P.name),i.uniformBlockBinding(I,Me,Me),de.set(P,Me))}function ye(P,I,de){let ve=c.get(I).get(P);l[ve]!==de&&(i.bindBufferBase(i.UNIFORM_BUFFER,ve,de),l[ve]=de)}function Le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},te=null,_e={},h={},l={},d=new WeakMap,v=[],b=null,m=!1,g=null,S=null,C=null,E=null,R=null,T=null,p=null,w=new ke(0,0,0),N=0,D=!1,H=null,X=null,B=null,q=null,K=null,le.set(0,0,i.canvas.width,i.canvas.height),z.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Ae,disable:Ye,bindFramebuffer:qt,getBoundFramebuffer:Ve,drawBuffers:Ue,useProgram:bt,setBlending:Ze,setMaterial:Xt,setFlipSided:qe,setCullFace:St,setLineWidth:Lt,setPolygonOffset:Ut,setScissorTest:Qt,activeTexture:on,bindTexture:V,unbindTexture:ln,compressedTexImage2D:At,compressedTexImage3D:kt,texImage2D:L,texImage3D:ee,pixelStorei:ue,getParameter:j,updateUBOMapping:re,uniformBlockBinding:ye,texStorage2D:M,texStorage3D:x,texSubImage2D:Re,texSubImage3D:G,compressedTexSubImage2D:Y,compressedTexSubImage3D:ge,scissor:fe,viewport:Q,reset:Le}}function Ex(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qe,u=new WeakMap,f=new Set,h,d=new WeakMap,v=new Set,b=new FinalizationRegistry(M=>v.delete(M)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(M,x){return m?new OffscreenCanvas(M,x):vs("canvas")}function S(M,x,L){let ee=1,j=ge(M);if((j.width>L||j.height>L)&&(ee=L/Math.max(j.width,j.height)),ee<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let ue=Math.floor(ee*j.width),fe=Math.floor(ee*j.height);h===void 0&&(h=g(ue,fe));let Q=x?g(ue,fe):h;return Q.width=ue,Q.height=fe,Q.getContext("2d").drawImage(M,0,0,ue,fe),rt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ue+"x"+fe+")."),Q}else return"data"in M&&rt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),M;return M}function C(M){return M.type===Nn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:M.generateMipmaps}function E(M){i.generateMipmap(M)}function R(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(M,x,L,ee,j,ue=!1){if(M!==null){if(i[M]!==void 0)return i[M];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let fe;ee&&(fe=e.get("EXT_texture_norm16"),fe||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=x;if(x===i.RED&&(L===i.FLOAT&&(Q=i.R32F),L===i.HALF_FLOAT&&(Q=i.R16F),L===i.UNSIGNED_BYTE&&(Q=i.R8),L===i.UNSIGNED_SHORT&&fe&&(Q=fe.R16_EXT),L===i.SHORT&&fe&&(Q=fe.R16_SNORM_EXT)),x===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(Q=i.R8UI),L===i.UNSIGNED_SHORT&&(Q=i.R16UI),L===i.UNSIGNED_INT&&(Q=i.R32UI),L===i.BYTE&&(Q=i.R8I),L===i.SHORT&&(Q=i.R16I),L===i.INT&&(Q=i.R32I)),x===i.RG&&(L===i.FLOAT&&(Q=i.RG32F),L===i.HALF_FLOAT&&(Q=i.RG16F),L===i.UNSIGNED_BYTE&&(Q=i.RG8),L===i.UNSIGNED_SHORT&&fe&&(Q=fe.RG16_EXT),L===i.SHORT&&fe&&(Q=fe.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(Q=i.RG8UI),L===i.UNSIGNED_SHORT&&(Q=i.RG16UI),L===i.UNSIGNED_INT&&(Q=i.RG32UI),L===i.BYTE&&(Q=i.RG8I),L===i.SHORT&&(Q=i.RG16I),L===i.INT&&(Q=i.RG32I)),x===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),L===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),L===i.UNSIGNED_INT&&(Q=i.RGB32UI),L===i.BYTE&&(Q=i.RGB8I),L===i.SHORT&&(Q=i.RGB16I),L===i.INT&&(Q=i.RGB32I)),x===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),L===i.UNSIGNED_INT&&(Q=i.RGBA32UI),L===i.BYTE&&(Q=i.RGBA8I),L===i.SHORT&&(Q=i.RGBA16I),L===i.INT&&(Q=i.RGBA32I)),x===i.RGB&&(L===i.UNSIGNED_SHORT&&fe&&(Q=fe.RGB16_EXT),L===i.SHORT&&fe&&(Q=fe.RGB16_SNORM_EXT),L===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),L===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),x===i.RGBA){let re=ue?js:Ft.getTransfer(j);L===i.FLOAT&&(Q=i.RGBA32F),L===i.HALF_FLOAT&&(Q=i.RGBA16F),L===i.UNSIGNED_BYTE&&(Q=re===Yt?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT&&fe&&(Q=fe.RGBA16_EXT),L===i.SHORT&&fe&&(Q=fe.RGBA16_SNORM_EXT),L===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function p(M,x){let L;return M?x===null||x===ci||x===Hr?L=i.DEPTH24_STENCIL8:x===Nn?L=i.DEPTH32F_STENCIL8:x===As&&(L=i.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ci||x===Hr?L=i.DEPTH_COMPONENT24:x===Nn?L=i.DEPTH_COMPONENT32F:x===As&&(L=i.DEPTH_COMPONENT16),L}function w(M,x){return C(M)===!0||M.isFramebufferTexture&&M.minFilter!==tn&&M.minFilter!==rn?Math.log2(Math.max(x.width,x.height))+1:M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?x.mipmaps.length:1}function N(M){let x=new WeakRef(M);n.get(M).__ref=x,v.add(x),b.register(M,x,x)}function D(M){let x=n.get(M).__ref;x!==void 0&&(v.delete(x),b.unregister(x))}function H(M){B(M.target)}function X(M){q(M.target)}function B(M){M.removeEventListener("dispose",H),D(M),ie(M),M.isVideoTexture&&u.delete(M),M.isHTMLTexture&&f.delete(M)}function q(M){M.removeEventListener("dispose",X),D(M),se(M)}function K(){for(let M of v){let x=M.deref();x!==void 0&&(x.isRenderTarget===!0?q(x):B(x))}v.clear(),f.clear()}function ie(M){let x=n.get(M);if(x.__webglInit===void 0)return;let L=M.source,ee=d.get(L);if(ee){let j=ee[x.__cacheKey];j.usedTimes--,j.usedTimes===0&&W(M),Object.keys(ee).length===0&&d.delete(L)}n.remove(M)}function W(M){let x=n.get(M);i.deleteTexture(x.__webglTexture);let L=M.source,ee=d.get(L);delete ee[x.__cacheKey],a.memory.textures--}function se(M){let x=n.get(M);x.__depthDisposeCallback&&x.__depthDisposeCallback();let L=M.depthTexture;if(L&&L.renderTarget===M&&B(L),M.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(x.__webglFramebuffer[j]))for(let ue=0;ue<x.__webglFramebuffer[j].length;ue++)i.deleteFramebuffer(x.__webglFramebuffer[j][ue]);else i.deleteFramebuffer(x.__webglFramebuffer[j]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[j])}else{if(Array.isArray(x.__webglFramebuffer))for(let j=0;j<x.__webglFramebuffer.length;j++)i.deleteFramebuffer(x.__webglFramebuffer[j]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let j=0;j<x.__webglColorRenderbuffer.length;j++)x.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[j]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let ee=M.textures;for(let j=0,ue=ee.length;j<ue;j++){let fe=n.get(ee[j]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),a.memory.textures--),n.remove(ee[j])}n.remove(M)}let J=0;function te(){J=0}function _e(){return J}function xe(M){J=M}function $e(){let M=J;return M>=r.maxTextures&&rt("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+r.maxTextures),J+=1,M}function le(M){let x=[];return x.push(M.wrapS),x.push(M.wrapT),x.push(M.wrapR||0),x.push(M.magFilter),x.push(M.minFilter),x.push(M.anisotropy),x.push(M.internalFormat),x.push(M.format),x.push(M.type),x.push(M.generateMipmaps),x.push(M.mipmapsAutoUpdate),x.push(M.premultiplyAlpha),x.push(M.flipY),x.push(M.unpackAlignment),x.push(M.colorSpace),x.join()}function z(M,x){let L=n.get(M);if(M.isVideoTexture&&G(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&L.__version!==M.version){let ee=M.image;if(ee===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ze(L,M,x);return}}else M.isExternalTexture&&(L.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+x)}function Pe(M,x){let L=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&L.__version!==M.version){Ze(L,M,x);return}else M.isExternalTexture&&(L.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+x)}function Ie(M,x){let L=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&L.__version!==M.version){Ze(L,M,x);return}t.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+x)}function Ae(M,x){let L=n.get(M);if(M.version>0&&L.__version!==M.version){Xt(L,M,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+x)}let Ye={[ms]:i.REPEAT,[zi]:i.CLAMP_TO_EDGE,[To]:i.MIRRORED_REPEAT},qt={[tn]:i.NEAREST,[Jo]:i.NEAREST_MIPMAP_NEAREST,[ah]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[_f]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},Ve={[Sf]:i.NEVER,[mh]:i.ALWAYS,[wf]:i.LESS,[dh]:i.LEQUAL,[Tf]:i.EQUAL,[ph]:i.GEQUAL,[Af]:i.GREATER,[Ef]:i.NOTEQUAL};function Ue(M,x){let L=x.magFilter,ee=x.minFilter;if(x.type===Nn&&x.format!==Bi&&x.format!==Hi&&e.has("OES_texture_float_linear")===!1&&((L!==tn||ee!==tn&&ee!==Jo)&&vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),L=tn,ee=ee!==tn&&ee!==rn&&x.mipmaps.length>0?Jo:tn),i.texParameteri(M,i.TEXTURE_WRAP_S,Ye[x.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,Ye[x.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,Ye[x.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,qt[L]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,qt[ee]),x.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,Ve[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===tn||x.minFilter!==ah&&x.minFilter!==li||x.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(M,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function bt(M,x){let L=!1;M.__webglInit===void 0&&(M.__webglInit=!0,x.addEventListener("dispose",H),N(x));let ee=x.source,j=d.get(ee);j===void 0&&(j={},d.set(ee,j));let ue=le(x);if(ue!==M.__cacheKey){j[ue]===void 0&&(j[ue]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,L=!0),j[ue].usedTimes++;let fe=j[M.__cacheKey];fe!==void 0&&(j[M.__cacheKey].usedTimes--,fe.usedTimes===0&&W(x)),M.__cacheKey=ue,M.__webglTexture=j[ue].texture}return L}function at(M,x,L){return Math.floor(Math.floor(M/L)/x)}function Ke(M,x,L,ee){let ue=M.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,L,ee,x.data);else{ue.sort((Le,P)=>Le.start-P.start);let fe=0;for(let Le=1;Le<ue.length;Le++){let P=ue[fe],I=ue[Le],de=P.start+P.count,Me=at(I.start,x.width,4),ve=at(P.start,x.width,4);I.start<=de+1&&Me===ve&&at(I.start+I.count-1,x.width,4)===Me?P.count=Math.max(P.count,I.start+I.count-P.start):(++fe,ue[fe]=I)}ue.length=fe+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),re=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Le=0,P=ue.length;Le<P;Le++){let I=ue[Le],de=Math.floor(I.start/4),Me=Math.ceil(I.count/4),ve=de%x.width,Ce=Math.floor(de/x.width),Xe=Me,he=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(i.TEXTURE_2D,0,ve,Ce,Xe,he,L,ee,x.data)}M.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function Ze(M,x,L){let ee=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ee=i.TEXTURE_3D);let j=bt(M,x),ue=x.source;t.bindTexture(ee,M.__webglTexture,i.TEXTURE0+L);let fe=n.get(ue);if(ue.version!==fe.__version||j===!0){if(t.activeTexture(i.TEXTURE0+L),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let he=Ft.getPrimaries(Ft.workingColorSpace),ct=x.colorSpace===dr?null:Ft.getPrimaries(x.colorSpace),We=x.colorSpace===dr||he===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let re=S(x.image,!1,r.maxTextureSize);re=Y(x,re);let ye=s.convert(x.format,x.colorSpace),Le=s.convert(x.type),P=T(x.internalFormat,ye,Le,x.normalized,x.colorSpace,x.isVideoTexture);Ue(ee,x);let I,de=x.mipmaps,Me=x.isVideoTexture!==!0,ve=fe.__version===void 0||j===!0,Ce=ue.dataReady,Xe=w(x,re);if(x.isDepthTexture)P=p(x.format===Hi,x.type),ve&&(Me?t.texStorage2D(i.TEXTURE_2D,1,P,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,P,re.width,re.height,0,ye,Le,null));else if(x.isDataTexture)if(de.length>0){Me&&ve&&t.texStorage2D(i.TEXTURE_2D,Xe,P,de[0].width,de[0].height);for(let he=0,ct=de.length;he<ct;he++)I=de[he],Me?Ce&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,I.width,I.height,ye,Le,I.data):t.texImage2D(i.TEXTURE_2D,he,P,I.width,I.height,0,ye,Le,I.data);x.generateMipmaps=!1}else Me?(ve&&t.texStorage2D(i.TEXTURE_2D,Xe,P,re.width,re.height),Ce&&Ke(x,re,ye,Le)):t.texImage2D(i.TEXTURE_2D,0,P,re.width,re.height,0,ye,Le,re.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Me&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,P,de[0].width,de[0].height,re.depth);for(let he=0,ct=de.length;he<ct;he++)if(I=de[he],x.format!==ei)if(ye!==null)if(Me){if(Ce)if(x.layerUpdates.size>0){let We=Sh(I.width,I.height,x.format,x.type);for(let Ne of x.layerUpdates){let xt=I.data.subarray(Ne*We/I.data.BYTES_PER_ELEMENT,(Ne+1)*We/I.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,Ne,I.width,I.height,1,ye,xt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,I.width,I.height,re.depth,ye,I.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,P,I.width,I.height,re.depth,0,I.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,I.width,I.height,re.depth,ye,Le,I.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,P,I.width,I.height,re.depth,0,ye,Le,I.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{Me&&ve&&t.texStorage2D(i.TEXTURE_2D,Xe,P,de[0].width,de[0].height);for(let he=0,ct=de.length;he<ct;he++)I=de[he],x.format!==ei?ye!==null?Me?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,I.width,I.height,ye,I.data):t.compressedTexImage2D(i.TEXTURE_2D,he,P,I.width,I.height,0,I.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?Ce&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,I.width,I.height,ye,Le,I.data):t.texImage2D(i.TEXTURE_2D,he,P,I.width,I.height,0,ye,Le,I.data)}else if(x.isDataArrayTexture)if(Me){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,P,re.width,re.height,re.depth),Ce)if(x.layerUpdates.size>0){let he=Sh(re.width,re.height,x.format,x.type);for(let ct of x.layerUpdates){let We=re.data.subarray(ct*he/re.data.BYTES_PER_ELEMENT,(ct+1)*he/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,re.width,re.height,1,ye,Le,We)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ye,Le,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,P,re.width,re.height,re.depth,0,ye,Le,re.data);else if(x.isData3DTexture)Me?(ve&&t.texStorage3D(i.TEXTURE_3D,Xe,P,re.width,re.height,re.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ye,Le,re.data)):t.texImage3D(i.TEXTURE_3D,0,P,re.width,re.height,re.depth,0,ye,Le,re.data);else if(x.isFramebufferTexture){if(ve)if(Me)t.texStorage2D(i.TEXTURE_2D,Xe,P,re.width,re.height);else{let he=re.width,ct=re.height;for(let We=0;We<Xe;We++)t.texImage2D(i.TEXTURE_2D,We,P,he,ct,0,ye,Le,null),he>>=1,ct>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let he=i.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),re.hasAttribute("drawable")||re.setAttribute("drawable",""),re.parentNode!==he){he.appendChild(re),f.add(x),he.onpaint=xt=>{let Ot=xt.changedElements;for(let Yn of f)Ot.includes(Yn.image)&&(Yn.needsUpdate=!0)},he.requestPaint();return}let ct;try{ct=he.getElementImageDefaultSize(re)}catch(xt){if(xt.name!=="InvalidStateError")throw xt;he.requestPaint();return}let We=Math.ceil(ct.width),Ne=Math.ceil(ct.height);if(We===0||Ne===0)return;(ve||M.__width!==We||M.__height!==Ne)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,We,Ne,0,i.RGBA,i.UNSIGNED_BYTE,null),M.__width=We,M.__height=Ne),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,re,{width:We,height:Ne}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(de.length>0){if(Me&&ve){let he=ge(de[0]);t.texStorage2D(i.TEXTURE_2D,Xe,P,he.width,he.height)}for(let he=0,ct=de.length;he<ct;he++)I=de[he],Me?Ce&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,ye,Le,I):t.texImage2D(i.TEXTURE_2D,he,P,ye,Le,I);x.generateMipmaps=!1}else if(Me){if(ve){let he=ge(re);t.texStorage2D(i.TEXTURE_2D,Xe,P,he.width,he.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Le,re)}else t.texImage2D(i.TEXTURE_2D,0,P,ye,Le,re);C(x)&&x.mipmapsAutoUpdate===!0&&E(ee),fe.__version=ue.version,x.onUpdate&&x.onUpdate(x)}M.__version=x.version}function Xt(M,x,L){if(x.image.length!==6)return;let ee=bt(M,x),j=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+L);let ue=n.get(j);if(j.version!==ue.__version||ee===!0){t.activeTexture(i.TEXTURE0+L);let fe=Ft.getPrimaries(Ft.workingColorSpace),Q=x.colorSpace===dr?null:Ft.getPrimaries(x.colorSpace),re=x.colorSpace===dr||fe===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let ye=x.isCompressedTexture||x.image[0].isCompressedTexture,Le=x.image[0]&&x.image[0].isDataTexture,P=[];for(let Ne=0;Ne<6;Ne++)!ye&&!Le?P[Ne]=S(x.image[Ne],!0,r.maxCubemapSize):P[Ne]=Le?x.image[Ne].image:x.image[Ne],P[Ne]=Y(x,P[Ne]);let I=P[0],de=s.convert(x.format,x.colorSpace),Me=s.convert(x.type),ve=T(x.internalFormat,de,Me,x.normalized,x.colorSpace),Ce=x.isVideoTexture!==!0,Xe=ue.__version===void 0||ee===!0,he=j.dataReady,ct=w(x,I);Ue(i.TEXTURE_CUBE_MAP,x);let We;if(x.isDepthTexture){if(ve=p(x.format===Hi,x.type),Xe)if(Ce)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ve,I.width,I.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,ve,I.width,I.height,0,de,Me,null)}else if(ye){Ce&&Xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,ve,I.width,I.height);for(let Ne=0;Ne<6;Ne++){We=P[Ne].mipmaps;for(let xt=0;xt<We.length;xt++){let Ot=We[xt];x.format!==ei?de!==null?Ce?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,xt,0,0,Ot.width,Ot.height,de,Ot.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,xt,ve,Ot.width,Ot.height,0,Ot.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,xt,0,0,Ot.width,Ot.height,de,Me,Ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,xt,ve,Ot.width,Ot.height,0,de,Me,Ot.data)}}}else{if(We=x.mipmaps,Ce&&Xe){We.length>0&&ct++;let Ne=ge(P[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,ve,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(Le){Ce?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,P[Ne].width,P[Ne].height,de,Me,P[Ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,ve,P[Ne].width,P[Ne].height,0,de,Me,P[Ne].data);for(let xt=0;xt<We.length;xt++){let Yn=We[xt].image[Ne].image;Ce?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,xt+1,0,0,Yn.width,Yn.height,de,Me,Yn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,xt+1,ve,Yn.width,Yn.height,0,de,Me,Yn.data)}}else{Ce?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,de,Me,P[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,ve,de,Me,P[Ne]);for(let xt=0;xt<We.length;xt++){let Ot=We[xt];Ce?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,xt+1,0,0,de,Me,Ot.image[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,xt+1,ve,de,Me,Ot.image[Ne])}}}C(x)&&x.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),ue.__version=j.version,x.onUpdate&&x.onUpdate(x)}M.__version=x.version}function qe(M,x,L,ee,j,ue){let fe=s.convert(L.format,L.colorSpace),Q=s.convert(L.type),re=T(L.internalFormat,fe,Q,L.normalized,L.colorSpace),ye=n.get(x),Le=n.get(L);if(Le.__renderTarget=x,!ye.__hasExternalTextures){let P=Math.max(1,x.width>>ue),I=Math.max(1,x.height>>ue);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,ue,re,P,I,x.depth,0,fe,Q,null):t.texImage2D(j,ue,re,P,I,0,fe,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,M),Re(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,j,Le.__webglTexture,0,kt(x)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,j,Le.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function St(M,x,L){if(i.bindRenderbuffer(i.RENDERBUFFER,M),x.depthBuffer){let ee=x.depthTexture,j=ee&&ee.isDepthTexture?ee.type:null,ue=p(x.stencilBuffer,j),fe=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Re(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt(x),ue,x.width,x.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt(x),ue,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ue,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,M)}else{let ee=x.textures;for(let j=0;j<ee.length;j++){let ue=ee[j],fe=s.convert(ue.format,ue.colorSpace),Q=s.convert(ue.type),re=T(ue.internalFormat,fe,Q,ue.normalized,ue.colorSpace);Re(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt(x),re,x.width,x.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt(x),re,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,re,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(M,x,L){let ee=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,M),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(x.depthTexture);j.__renderTarget=x;let ue=ee?x.depthTexture.image[0]:x.depthTexture.image;(!j.__webglTexture||ue.width!==x.width||ue.height!==x.height)&&(ue.width=x.width,ue.height=x.height,x.depthTexture.needsUpdate=!0),ee?Ae(x.depthTexture,0):z(x.depthTexture,0);let fe=j.__webglTexture,Q=kt(x),re=ee?i.TEXTURE_CUBE_MAP_POSITIVE_X+L:i.TEXTURE_2D,ye=x.depthTexture.format===Hi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Bi)Re(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,re,fe,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ye,re,fe,0);else if(x.depthTexture.format===Hi)Re(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,re,fe,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ye,re,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ut(M){let x=n.get(M),L=M.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==M.depthTexture){let ee=M.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ee){let j=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ee.removeEventListener("dispose",j)};ee.addEventListener("dispose",j),x.__depthDisposeCallback=j}x.__boundDepthTexture=ee}if(M.depthTexture&&!x.__autoAllocateDepthBuffer)if(L)for(let ee=0;ee<6;ee++)Lt(x.__webglFramebuffer[ee],M,ee);else M.texture.mipmaps.length>0?Lt(x.__webglFramebuffer[0],M,0):Lt(x.__webglFramebuffer,M,0);else if(L){x.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[ee]),x.__webglDepthbuffer[ee]===void 0)x.__webglDepthbuffer[ee]=i.createRenderbuffer(),St(x.__webglDepthbuffer[ee],M,!1);else{let j=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=x.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ue)}}else if(M.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),St(x.__webglDepthbuffer,M,!1);else{let j=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(M,x,L){let ee=n.get(M);x!==void 0&&qe(ee.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&Ut(M)}function on(M){let x=M.texture,L=n.get(M),ee=n.get(x);M.addEventListener("dispose",X),N(M);let j=M.textures,ue=M.isWebGLCubeRenderTarget===!0,fe=j.length>1;if(fe||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=x.version,a.memory.textures++),ue){L.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(x.mipmaps.length>0){L.__webglFramebuffer[Q]=[];for(let re=0;re<x.mipmaps.length;re++)L.__webglFramebuffer[Q][re]=i.createFramebuffer()}else L.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(x.mipmaps.length>0){L.__webglFramebuffer=[];for(let Q=0;Q<x.mipmaps.length;Q++)L.__webglFramebuffer[Q]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(fe)for(let Q=0,re=j.length;Q<re;Q++){let ye=n.get(j[Q]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),a.memory.textures++)}if(M.samples>0&&Re(M)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let Q=0;Q<j.length;Q++){let re=j[Q];L.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[Q]);let ye=s.convert(re.format,re.colorSpace),Le=s.convert(re.type),P=T(re.internalFormat,ye,Le,re.normalized,re.colorSpace,M.isXRRenderTarget===!0),I=kt(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,I,P,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,L.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),St(L.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),Ue(i.TEXTURE_CUBE_MAP,x);for(let Q=0;Q<6;Q++)if(x.mipmaps.length>0)for(let re=0;re<x.mipmaps.length;re++)qe(L.__webglFramebuffer[Q][re],M,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,re);else qe(L.__webglFramebuffer[Q],M,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);C(x)?E(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let Q=0,re=j.length;Q<re;Q++){let ye=j[Q],Le=n.get(ye),P=i.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(P=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,Le.__webglTexture),Ue(P,ye),qe(L.__webglFramebuffer,M,ye,i.COLOR_ATTACHMENT0+Q,P,0),C(ye)&&E(P)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(Q=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,ee.__webglTexture),Ue(Q,x),x.mipmaps.length>0)for(let re=0;re<x.mipmaps.length;re++)qe(L.__webglFramebuffer[re],M,x,i.COLOR_ATTACHMENT0,Q,re);else qe(L.__webglFramebuffer,M,x,i.COLOR_ATTACHMENT0,Q,0);C(x)?E(Q):x.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}M.depthBuffer&&Ut(M)}function V(M){let x=M.textures;for(let L=0,ee=x.length;L<ee;L++){let j=x[L];if(C(j)&&j.mipmapsAutoUpdate===!0){let ue=R(M),fe=n.get(j).__webglTexture;t.bindTexture(ue,fe),E(ue),t.unbindTexture()}}}let ln=[];function At(M){if(M.samples>0){if(Re(M)===!1){let x=M.textures,L=M.width,ee=M.height,j=i.COLOR_BUFFER_BIT,ue=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(M),Q=x.length>1;if(Q)for(let ye=0;ye<x.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),M.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let ye=0;ye<x.length;ye++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ye]);let Le=n.get(x[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Le,0)}i.blitFramebuffer(0,0,L,ee,0,0,L,ee,j,i.NEAREST),l===!0&&(ln.length=0,ln.push(i.COLOR_ATTACHMENT0+ye),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&ln.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ln))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let ye=0;ye<x.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ye]);let Le=n.get(x[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,Le,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&l){let x=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function kt(M){return Math.min(r.maxSamples,M.samples)}function Re(M){let x=n.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function G(M){let x=a.render.frame;u.get(M)!==x&&(u.set(M,x),M.update())}function Y(M,x){let L=M.colorSpace,ee=M.format,j=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||L!==yr&&L!==dr&&(Ft.getTransfer(L)===Yt?(ee!==ei||j!==Qn)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",L)),x}function ge(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=$e,this.resetTextureUnits=te,this.getTextureUnits=_e,this.setTextureUnits=xe,this.setTexture2D=z,this.setTexture2DArray=Pe,this.setTexture3D=Ie,this.setTextureCube=Ae,this.rebindTextures=Qt,this.setupRenderTarget=on,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=qe,this.useMultisampledRTT=Re,this.dispose=K}function Rx(i,e){function t(n,r=dr){let s,a=Ft.getTransfer(r);if(n===Qn)return i.UNSIGNED_BYTE;if(n===$o)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ch)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===oh)return i.BYTE;if(n===lh)return i.SHORT;if(n===As)return i.UNSIGNED_SHORT;if(n===Ko)return i.INT;if(n===ci)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===uh)return i.ALPHA;if(n===fh)return i.RGB;if(n===ei)return i.RGBA;if(n===Bi)return i.DEPTH_COMPONENT;if(n===Hi)return i.DEPTH_STENCIL;if(n===Qo)return i.RED;if(n===el)return i.RED_INTEGER;if(n===Er)return i.RG;if(n===tl)return i.RG_INTEGER;if(n===nl)return i.RGBA_INTEGER;if(n===ya||n===Ma||n===ba||n===Sa)if(a===Yt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ya)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ya)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ba)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===il||n===rl||n===sl||n===al)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===il)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===al)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ol||n===ll||n===cl||n===hl||n===ul||n===wa||n===fl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ol||n===ll)return a===Yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===cl)return a===Yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===hl)return s.COMPRESSED_R11_EAC;if(n===ul)return s.COMPRESSED_SIGNED_R11_EAC;if(n===wa)return s.COMPRESSED_RG11_EAC;if(n===fl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===dl||n===pl||n===ml||n===gl||n===vl||n===xl||n===_l||n===yl||n===Ml||n===bl||n===Sl||n===wl||n===Tl||n===Al)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===dl)return a===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pl)return a===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ml)return a===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gl)return a===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vl)return a===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xl)return a===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_l)return a===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yl)return a===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ml)return a===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bl)return a===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sl)return a===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wl)return a===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tl)return a===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Al)return a===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===El||n===Rl||n===Cl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===El)return a===Yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Il||n===Pl||n===Ta||n===Ll)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Il)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Pl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ta)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ll)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Cx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ix=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ha(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jt({vertexShader:Cx,fragmentShader:Ix,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bt(new gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bh=class extends ki{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,v=null,b=typeof XRWebGLBinding<"u",m=new zh,g={},S=t.getContextAttributes(),C=null,E=null,R=[],T=[],p=new Qe,w=null,N=null,D=new Un;D.viewport=new vt;let H=new Un;H.viewport=new vt;let X=[D,H],B=new Yo,q=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(le){let z=R[le];return z===void 0&&(z=new ys,R[le]=z),z.getTargetRaySpace()},this.getControllerGrip=function(le){let z=R[le];return z===void 0&&(z=new ys,R[le]=z),z.getGripSpace()},this.getHand=function(le){let z=R[le];return z===void 0&&(z=new ys,R[le]=z),z.getHandSpace()};function ie(le){let z=T.indexOf(le.inputSource);if(z===-1)return;let Pe=R[z];Pe!==void 0&&(Pe.update(le.inputSource,le.frame,c||a),Pe.dispatchEvent({type:le.type,data:le.inputSource}))}function W(){r.removeEventListener("select",ie),r.removeEventListener("selectstart",ie),r.removeEventListener("selectend",ie),r.removeEventListener("squeeze",ie),r.removeEventListener("squeezestart",ie),r.removeEventListener("squeezeend",ie),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",se);for(let le=0;le<R.length;le++){let z=T[le];z!==null&&(T[le]=null,R[le].disconnect(z))}q=null,K=null,m.reset();for(let le in g)delete g[le];if(e.setRenderTarget(C),d=null,h=null,f=null,r=null,E=null,$e.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(p.width,p.height,!1),N!==null){let le=N.camera;le.fov=N.fov,le.zoom=N.zoom,le.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){s=le,n.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){o=le,n.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(le){c=le},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(le){if(r=le,r!==null){if(C=e.getRenderTarget(),r.addEventListener("select",ie),r.addEventListener("selectstart",ie),r.addEventListener("selectend",ie),r.addEventListener("squeeze",ie),r.addEventListener("squeezestart",ie),r.addEventListener("squeezeend",ie),r.addEventListener("end",W),r.addEventListener("inputsourceschange",se),S.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(p),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,Ie=null,Ae=null;S.depth&&(Ae=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=S.stencil?Hi:Bi,Ie=S.stencil?Hr:ci);let Ye={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(Ye),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),E=new pn(h.textureWidth,h.textureHeight,{format:ei,type:Qn,depthTexture:new Ci(h.textureWidth,h.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Pe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Pe),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new pn(d.framebufferWidth,d.framebufferHeight,{format:ei,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),$e.setContext(r),$e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(le){for(let z=0;z<le.removed.length;z++){let Pe=le.removed[z],Ie=T.indexOf(Pe);Ie>=0&&(T[Ie]=null,R[Ie].disconnect(Pe))}for(let z=0;z<le.added.length;z++){let Pe=le.added[z],Ie=T.indexOf(Pe);if(Ie===-1){for(let Ye=0;Ye<R.length;Ye++)if(Ye>=T.length){T.push(Pe),Ie=Ye;break}else if(T[Ye]===null){T[Ye]=Pe,Ie=Ye;break}if(Ie===-1)break}let Ae=R[Ie];Ae&&Ae.connect(Pe)}}function J(le,z){z===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(z.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(r===null)return;let z=le.near,Pe=le.far;m.texture!==null&&(m.depthNear>0&&(z=m.depthNear),m.depthFar>0&&(Pe=m.depthFar)),B.near=H.near=D.near=z,B.far=H.far=D.far=Pe,(q!==B.near||K!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),q=B.near,K=B.far),B.layers.mask=le.layers.mask|6,D.layers.mask=B.layers.mask&-5,H.layers.mask=B.layers.mask&-3;let Ie=le.parent,Ae=B.cameras;J(B,Ie);for(let Ye=0;Ye<Ae.length;Ye++)J(Ae[Ye],Ie);B.projectionMatrix.copy(D.projectionMatrix),B.projectionMatrixInverse.copy(D.projectionMatrixInverse),N===null&&le.isPerspectiveCamera&&(N={camera:le,fov:le.fov,zoom:le.zoom}),te(le,B,Ie)};function te(le,z,Pe){Pe===null?le.matrix.copy(z.matrixWorld):(le.matrix.copy(Pe.matrixWorld),le.matrix.invert(),le.matrix.multiply(z.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(z.projectionMatrix),le.projectionMatrixInverse.copy(z.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=Qs*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(le){l=le,h!==null&&(h.fixedFoveation=le),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=le)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(le){return g[le]};let _e=null;function xe(le,z){if(u=z.getViewerPose(c||a),v=z,u!==null){let Pe=u.views;d!==null&&(e.setRenderTargetFramebuffer(E,d.framebuffer),e.setRenderTarget(E));let Ie=!1;Pe.length!==B.cameras.length&&(B.cameras.length=0,Ie=!0);for(let Ve=0;Ve<Pe.length;Ve++){let Ue=Pe[Ve],bt=null;if(d!==null)bt=d.getViewport(Ue);else{let Ke=f.getViewSubImage(h,Ue);bt=Ke.viewport,Ve===0&&(e.setRenderTargetTextures(E,Ke.colorTexture,Ke.depthStencilTexture),e.setRenderTarget(E))}let at=X[Ve];at===void 0&&(at=new Un,at.layers.enable(Ve),at.viewport=new vt,X[Ve]=at),at.matrix.fromArray(Ue.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(Ue.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(bt.x,bt.y,bt.width,bt.height),Ve===0&&(B.matrix.copy(at.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Ie===!0&&B.cameras.push(at)}let Ae=r.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){f=n.getBinding();let Ve=f.getDepthInformation(Pe[0]);Ve&&Ve.isValid&&Ve.texture&&m.init(Ve,r.renderState)}if(Ae&&Ae.includes("camera-access")&&b){e.state.unbindTexture(),f=n.getBinding();for(let Ve=0;Ve<Pe.length;Ve++){let Ue=Pe[Ve].camera;if(Ue){let bt=g[Ue];bt||(bt=new ha,g[Ue]=bt);let at=f.getCameraImage(Ue);bt.sourceTexture=at}}}}for(let Pe=0;Pe<R.length;Pe++){let Ie=T[Pe],Ae=R[Pe];Ie!==null&&Ae!==void 0&&Ae.update(Ie,z,c||a)}_e&&_e(le,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),v=null}let $e=new rd;$e.setAnimationLoop(xe),this.setAnimationLoop=function(le){_e=le},this.dispose=function(){}}},Px=new ft,pd=new mt;pd.set(-1,0,0,0,1,0,0,0,1);function Lx(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,yh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,S,C,E){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),f(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,E)):g.isMeshMatcapMaterial?(s(m,g),v(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),b(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,S,C):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===zn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===zn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let S=e.get(g),C=S.envMap,E=S.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(Px.makeRotationFromEuler(E)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(pd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,S,C){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=C*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,S){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===zn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,g){g.matcap&&(m.matcap.value=g.matcap)}function b(m,g){let S=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Dx(i,e,t,n){let r={},s={};function a(S,C){let E=C.program;n.uniformBlockBinding(S,E,r[S.id])}function o(S,C){let E=r[S.id];E===void 0&&(v(S),E=l(S),r[S.id]=E,S.addEventListener("dispose",m));let R=C.program;n.updateUBOMapping(S,R);let T=e.render.frame;s[S.id]!==T&&(c(S),s[S.id]=T)}function l(S){let C=i.createBuffer(),E=S.__size,R=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,E,R),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(S){let C=r[S.id],E=S.uniforms,R=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let T=0,p=E.length;T<p;T++){let w=E[T];if(Array.isArray(w))for(let N=0,D=w.length;N<D;N++)u(w[N],T,N,R);else u(w,T,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,C,E,R){if(h(S,C,E,R)===!0){let T=S.__offset,p=S.value;if(Array.isArray(p)){let w=0;for(let N=0;N<p.length;N++){let D=p[N],H=b(D,!0);f(D,S.__data,w),w+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,S.__data)}}function f(S,C,E){typeof S=="number"||typeof S=="boolean"?C[E]=S:S.isMatrix3?(C[E]=S.elements[0],C[E+1]=S.elements[1],C[E+2]=S.elements[2],C[E+3]=0,C[E+4]=S.elements[3],C[E+5]=S.elements[4],C[E+6]=S.elements[5],C[E+7]=0,C[E+8]=S.elements[6],C[E+9]=S.elements[7],C[E+10]=S.elements[8],C[E+11]=0):ArrayBuffer.isView(S)?C.set(S.subarray(0,C.length-E),E):S.toArray(C,E)}function h(S,C,E,R){let T=S.value,p=C+"_"+E;if(Array.isArray(T)){R[p]===void 0&&(R[p]=[]);let w=R[p],N=!1;for(let D=0;D<T.length;D++)d(T[D],w,D)===!0&&(N=!0);return N}return d(T,R,p)}function d(S,C,E){if(C[E]===void 0)return typeof S=="number"||typeof S=="boolean"?C[E]=S:ArrayBuffer.isView(S)?C[E]=S.slice():C[E]=S.clone(),!0;{let R=C[E];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return C[E]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(R.equals(S)===!1)return R.copy(S),!0}}return!1}function v(S){let C=S.uniforms,E=0,R=16;for(let p=0,w=C.length;p<w;p++){let N=Array.isArray(C[p])?C[p]:[C[p]];for(let D=0,H=N.length;D<H;D++){let X=N[D],B=Array.isArray(X.value)?X.value:[X.value],q=Array.isArray(C[p])||Array.isArray(X.value),K=E;for(let W=0,se=B.length;W<se;W++){let J=B[W],te=b(J,q),_e=E%R,xe=_e%te.boundary,$e=_e+xe;E+=xe,$e!==0&&R-$e<te.storage&&(E+=R-$e),W===0&&(K=E),E+=te.storage}let ie=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new ie((E-K)/Float32Array.BYTES_PER_ELEMENT),X.__offset=K}}let T=E%R;return T>0&&(E+=R-T),S.__size=E,S.__cache={},this}function b(S,C){let E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=16,E.storage=48):S.isMatrix4?(E.boundary=16,E.storage=64):S.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(E.boundary=16,E.storage=S.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",S),C===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(S){let C=S.target;C.removeEventListener("dispose",m),i.deleteBuffer(r[C.id]),delete r[C.id],delete s[C.id]}function g(){for(let S in r)i.deleteBuffer(r[S]);r={},s={}}return{bind:a,update:o,dispose:g}}var Nx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wi=null;function Fx(){return Wi===null&&(Wi=new si(Nx,16,16,Er,Bn),Wi.name="DFG_LUT",Wi.minFilter=rn,Wi.magFilter=rn,Wi.wrapS=zi,Wi.wrapT=zi,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}var Bl=class{constructor(e={}){let{canvas:t=Cf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Qn}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let b=d,m=new Set([nl,tl,el]),g=new Set([Qn,ci,As,Hr,$o,jo]),S=new Uint32Array(4),C=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,T=null,p=[],w=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,H=!1,X=null,B=null,q=null,K=null;this._outputColorSpace=Dn;let ie=0,W=0,se=null,J=-1,te=null,_e=new vt,xe=new vt,$e=null,le=new ke(0),z=0,Pe=t.width,Ie=t.height,Ae=1,Ye=null,qt=null,Ve=new vt(0,0,Pe,Ie),Ue=new vt(0,0,Pe,Ie),bt=!1,at=new br,Ke=new Io,Ze=!1,Xt=!1,qe=new ft,St=new U,Lt=new vt,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function on(){return se===null?Ae:1}let V=n;function ln(y,F){return t.getContext(y,F)}let At,kt,Re,G,Y,ge,M,x,L,ee,j,ue,fe,Q,re,ye,Le,P,I,de,Me,ve,Ce;try{let y={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),V===null){let F="webgl2";if(V=ln(F,y),V===null)throw ln(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(y){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),ht("WebGLRenderer: "+y.message),y}function Xe(){At=new X0(V),At.init(),Me=new Rx(V,At),kt=new F0(V,At,e,Me),Re=new Ax(V,At),kt.reversedDepthBuffer&&h&&Re.buffers.depth.setReversed(!0),B=V.createFramebuffer(),q=V.createFramebuffer(),K=V.createFramebuffer(),G=new J0(V),Y=new fx,ge=new Ex(V,At,Re,Y,kt,Me,G),M=new q0(D),x=new Zp(V),ve=new D0(V,x),L=new Y0(V,x,G,ve),ee=new $0(V,L,x,ve,G),P=new K0(V,kt,ge),re=new U0(Y),j=new ux(D,M,At,kt,ve,re),ue=new Lx(D,Y),fe=new px,Q=new yx(At),Le=new L0(D,M,Re,ee,v,l),ye=new Tx(D,ee,kt),Ce=new Dx(V,G,kt,Re),I=new N0(V,At,G),de=new Z0(V,At,G),G.programs=j.programs,D.capabilities=kt,D.extensions=At,D.properties=Y,D.renderLists=fe,D.shadowMap=ye,D.state=Re,D.info=G}b!==Qn&&(N=new Q0(b,t.width,t.height,o,r,s));let he=new Bh(D,V);this.xr=he,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let y=At.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=At.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(y){y===void 0||y===Ae||(Ae=y,this.setSize(Pe,Ie,!1))},this.getSize=function(y){return y.set(Pe,Ie)},this.setSize=function(y,F,$=!0){if(he.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}Pe=y,Ie=F,t.width=Math.floor(y*Ae),t.height=Math.floor(F*Ae),$===!0&&(t.style.width=y+"px",t.style.height=F+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,y,F)},this.getDrawingBufferSize=function(y){return y.set(Pe*Ae,Ie*Ae).floor()},this.setDrawingBufferSize=function(y,F,$){Pe=y,Ie=F,Ae=$,t.width=Math.floor(y*$),t.height=Math.floor(F*$),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,y,F)},this.setEffects=function(y){if(b===Qn){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let F=0;F<y.length;F++)if(y[F].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(_e)},this.getViewport=function(y){return y.copy(Ve)},this.setViewport=function(y,F,$,k){y.isVector4?Ve.set(y.x,y.y,y.z,y.w):Ve.set(y,F,$,k),Re.viewport(_e.copy(Ve).multiplyScalar(on()).round())},this.getScissor=function(y){return y.copy(Ue)},this.setScissor=function(y,F,$,k){y.isVector4?Ue.set(y.x,y.y,y.z,y.w):Ue.set(y,F,$,k),Re.scissor(xe.copy(Ue).multiplyScalar(on()).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(y){Re.setScissorTest(bt=y)},this.setOpaqueSort=function(y){Ye=y},this.setTransparentSort=function(y){qt=y},this.getClearColor=function(y){return y.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(y=!0,F=!0,$=!0){let k=0;if(y){let Z=!1;if(se!==null){let we=se.texture.format;Z=m.has(we)}if(Z){let we=se.texture.type,Oe=g.has(we),Te=Le.getClearColor(),De=Le.getClearAlpha(),je=Te.r,ot=Te.g,Et=Te.b;Oe?(S[0]=je,S[1]=ot,S[2]=Et,S[3]=De,V.clearBufferuiv(V.COLOR,0,S)):(C[0]=je,C[1]=ot,C[2]=Et,C[3]=De,V.clearBufferiv(V.COLOR,0,C))}else k|=V.COLOR_BUFFER_BIT}F&&(k|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(k|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&V.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),X=y},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),N!==null&&N.dispose(),Le.dispose(),fe.dispose(),Q.dispose(),ge.dispose(),Y.dispose(),M.dispose(),ee.dispose(),L.dispose(),ve.dispose(),Ce.dispose(),j.dispose(),he.dispose(),he.removeEventListener("sessionstart",Jr),he.removeEventListener("sessionend",Kr),Zn.stop()};function ct(y){y.preventDefault(),vh("WebGLRenderer: Context Lost."),H=!0}function We(){vh("WebGLRenderer: Context Restored."),H=!1;let y=G.autoReset,F=ye.enabled,$=ye.autoUpdate,k=ye.needsUpdate,Z=ye.type;Xe(),G.autoReset=y,ye.enabled=F,ye.autoUpdate=$,ye.needsUpdate=k,ye.type=Z}function Ne(y){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function xt(y){let F=y.target;F.removeEventListener("dispose",xt),Ot(F)}function Ot(y){Yn(y),Y.remove(y)}function Yn(y){let F=Y.get(y).programs;F!==void 0&&(F.forEach(function($){j.releaseProgram($)}),(y.isShaderMaterial||y.isNodeMaterial)&&j.releaseShaderCache(y))}this.renderBufferDirect=function(y,F,$,k,Z,we){F===null&&(F=Ut);let Oe=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Te=ks(y,F,$,k,Z);Re.setMaterial(k,Oe);let De=$.index,je=1;if(k.wireframe===!0){if(De=L.getWireframeAttribute($),De===void 0)return;je=2}let ot=$.drawRange,Et=$.attributes.position,pe=ot.start*je,gt=(ot.start+ot.count)*je;we!==null&&(pe=Math.max(pe,we.start*je),gt=Math.min(gt,(we.start+we.count)*je)),De!==null?(pe=Math.max(pe,0),gt=Math.min(gt,De.count)):Et!=null&&(pe=Math.max(pe,0),gt=Math.min(gt,Et.count));let yt=gt-pe;if(yt<0||yt===1/0)return;ve.setup(Z,k,Te,$,De);let Dt,zt=I;if(De!==null&&(Dt=x.get(De),zt=de,zt.setIndex(Dt)),Z.isMesh)k.wireframe===!0?(Re.setLineWidth(k.wireframeLinewidth*on()),zt.setMode(V.LINES)):zt.setMode(V.TRIANGLES);else if(Z.isLine){let Pn=k.linewidth;Pn===void 0&&(Pn=1),Re.setLineWidth(Pn*on()),Z.isLineSegments?zt.setMode(V.LINES):Z.isLineLoop?zt.setMode(V.LINE_LOOP):zt.setMode(V.LINE_STRIP)}else Z.isPoints?zt.setMode(V.POINTS):Z.isSprite&&zt.setMode(V.TRIANGLES);if(Z.isBatchedMesh)if(At.get("WEBGL_multi_draw"))zt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Pn=Z._multiDrawStarts,Se=Z._multiDrawCounts,Ln=Z._multiDrawCount,Nt=De?x.get(De).bytesPerElement:1,Qi=Y.get(k).currentProgram.getUniforms();for(let xn=0;xn<Ln;xn++)Qi.setValue(V,"_gl_DrawID",xn),zt.render(Pn[xn]/Nt,Se[xn])}else if(Z.isInstancedMesh)zt.renderInstances(pe,yt,Z.count);else if($.isInstancedBufferGeometry){let Pn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Se=Math.min($.instanceCount,Pn);zt.renderInstances(pe,yt,Se)}else zt.render(pe,yt)};function Ua(y,F,$,k){X!==null&&y.isNodeMaterial&&X.setObject(k,y),Ze===!0&&re.setState(y,$,!1),y.transparent===!0&&y.side===Tn&&y.forceSinglePass===!1?(y.side=zn,y.needsUpdate=!0,$i(y,F,k),y.side=Gi,y.needsUpdate=!0,$i(y,F,k),y.side=Tn):$i(y,F,k)}this.compile=function(y,F,$=null){$===null&&($=y),X!==null&&X.renderStart(y,F,$),T=Q.get($),T.init(F),w.push(T),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(F.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),y!==$&&y.traverseVisible(function(Z){Z.isLight&&Z.layers.test(F.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),T.setupLights(),X!==null&&X.updateLights(T.state.lightsArray),Xt=this.localClippingEnabled,Ze=re.init(this.clippingPlanes,Xt),Ze===!0&&re.setGlobalState(this.clippingPlanes,F),X!==null&&ye.render(T.state.shadowsArray,$,F);let k=new Set;return y.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let we=Z.material;if(we)if(Array.isArray(we))for(let Oe=0;Oe<we.length;Oe++){let Te=we[Oe];Ua(Te,$,F,Z),k.add(Te)}else Ua(we,$,F,Z),k.add(we)}),T=w.pop(),X!==null&&X.renderEnd(),k},this.compileAsync=function(y,F,$=null){let k=this.compile(y,F,$);return new Promise(Z=>{function we(){if(k.forEach(function(Oe){let De=Y.get(Oe).currentProgram;(De===void 0||De.isReady())&&k.delete(Oe)}),k.size===0){Z(y);return}setTimeout(we,10)}At.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Oa=null;function fi(y){Oa&&Oa(y)}function Jr(){Zn.stop()}function Kr(){Zn.start()}let Zn=new rd;Zn.setAnimationLoop(fi),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(y){Oa=y,he.setAnimationLoop(y),y===null?Zn.stop():Zn.start()},he.addEventListener("sessionstart",Jr),he.addEventListener("sessionend",Kr),this.render=function(y,F){if(F!==void 0&&F.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;X!==null&&X.renderStart(y,F);let $=he.enabled===!0&&he.isPresenting===!0,k=N!==null&&(se===null||$)&&N.begin(D,se);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(F),F=he.getCamera()),y.isScene===!0&&y.onBeforeRender(D,y,F,se),T=Q.get(y,w.length),T.init(F),T.state.textureUnits=ge.getTextureUnits(),w.push(T),qe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Ke.setFromArrayCamera(F):at.setFromProjectionMatrix(qe,gi,F.reversedDepth),Xt=this.localClippingEnabled,Ze=re.init(this.clippingPlanes,Xt),R=fe.get(y,p.length),R.init(),p.push(R),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let Oe=D.xr.getDepthSensingMesh();Oe!==null&&fn(Oe,F,-1/0,D.sortObjects)}fn(y,F,0,D.sortObjects),R.finish(),X!==null&&X.updateLights(T.state.lightsArray),D.sortObjects===!0&&R.sort(Ye,qt),Qt=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Qt&&Le.addToRenderList(R,y),this.info.autoReset===!0&&this.info.reset(),Ze===!0&&re.beginShadows();let Z=T.state.shadowsArray;if(ye.render(Z,y,F),Ze===!0&&re.endShadows(),(k&&N.hasRenderPass())===!1){let Oe=R.opaque,Te=R.transmissive;if(T.setupLights(),F.isArrayCamera){let De=F.cameras;if(Te.length>0)for(let je=0,ot=De.length;je<ot;je++){let Et=De[je];Di(Oe,Te,y,Et)}Qt&&Le.render(y);for(let je=0,ot=De.length;je<ot;je++){let Et=De[je];rc(R,y,Et,Et.viewport)}}else Te.length>0&&Di(Oe,Te,y,F),Qt&&Le.render(y),rc(R,y,F)}se!==null&&W===0&&(ge.updateMultisampleRenderTarget(se),ge.updateRenderTargetMipmap(se)),k&&N.end(D),y.isScene===!0&&y.onAfterRender(D,y,F),ve.resetDefaultState(),J=-1,te=null,w.pop(),w.length>0?(T=w[w.length-1],ge.setTextureUnits(T.state.textureUnits),Ze===!0&&re.setGlobalState(D.clippingPlanes,T.state.camera)):T=null,p.pop(),p.length>0?R=p[p.length-1]:R=null,X!==null&&X.renderEnd()};function fn(y,F,$,k){if(y.visible===!1)return;if(y.layers.test(F.layers)){if(y.isGroup)$=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(F);else if(y.isLight)T.pushLight(y),y.castShadow&&T.pushShadow(y);else if(y.isSprite){let Oe=F.isArrayCamera?Ke:at;if(!y.frustumCulled||y.intersectsFrustum(Oe)){k&&Lt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(qe);let Te=ee.update(y),De=y.material;De.visible&&R.push(y,Te,De,$,Lt.z,null,F)}}else if(y.isMesh||y.isLine||y.isPoints){let Oe=F.isArrayCamera?Ke:at;if(!y.frustumCulled||y.intersectsFrustum(Oe)){let Te=ee.update(y),De=y.material;if(k&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Lt.copy(y.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Lt.copy(Te.boundingSphere.center)),Lt.applyMatrix4(y.matrixWorld).applyMatrix4(qe)),Array.isArray(De)){let je=Te.groups;for(let ot=0,Et=je.length;ot<Et;ot++){let pe=je[ot],gt=De[pe.materialIndex];gt&&gt.visible&&R.push(y,Te,gt,$,Lt.z,pe,F)}}else De.visible&&R.push(y,Te,De,$,Lt.z,null,F)}}}let we=y.children;for(let Oe=0,Te=we.length;Oe<Te;Oe++)fn(we[Oe],F,$,k)}function rc(y,F,$,k){let{opaque:Z,transmissive:we,transparent:Oe}=y;T.setupLightsView($),Ze===!0&&re.setGlobalState(D.clippingPlanes,$),k&&Re.viewport(_e.copy(k)),Z.length>0&&qn(Z,F,$),we.length>0&&qn(we,F,$),Oe.length>0&&qn(Oe,F,$),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function Di(y,F,$,k){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[k.id]===void 0){let pe=At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[k.id]=new pn(1,1,{generateMipmaps:!0,type:pe?Bn:Qn,minFilter:li,samples:Math.max(4,kt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ft.workingColorSpace})}let we=T.state.transmissionRenderTarget[k.id],Oe=k.viewport||_e;we.setSize(Oe.z*D.transmissionResolutionScale,Oe.w*D.transmissionResolutionScale);let Te=D.getRenderTarget(),De=D.getActiveCubeFace(),je=D.getActiveMipmapLevel();D.setRenderTarget(we),D.getClearColor(le),z=D.getClearAlpha(),z<1&&D.setClearColor(16777215,.5),D.clear(),Qt&&Le.render($);let ot=D.toneMapping;D.toneMapping=_i;let Et=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),T.setupLightsView(k),Ze===!0&&re.setGlobalState(D.clippingPlanes,k),qn(y,$,k),ge.updateMultisampleRenderTarget(we),ge.updateRenderTargetMipmap(we),At.has("WEBGL_multisampled_render_to_texture")===!1){let pe=!1;for(let gt=0,yt=F.length;gt<yt;gt++){let Dt=F[gt],{object:zt,geometry:Pn,material:Se,group:Ln}=Dt;if(Se.side===Tn&&zt.layers.test(k.layers)){let Nt=Se.side;Se.side=zn,Se.needsUpdate=!0,zs(zt,$,k,Pn,Se,Ln),Se.side=Nt,Se.needsUpdate=!0,pe=!0}}pe===!0&&(ge.updateMultisampleRenderTarget(we),ge.updateRenderTargetMipmap(we))}D.setRenderTarget(Te,De,je),D.setClearColor(le,z),Et!==void 0&&(k.viewport=Et),D.toneMapping=ot}function qn(y,F,$){let k=F.isScene===!0?F.overrideMaterial:null;for(let Z=0,we=y.length;Z<we;Z++){let Oe=y[Z],{object:Te,geometry:De,group:je}=Oe,ot=Oe.material;ot.allowOverride===!0&&k!==null&&(ot=k),Te.layers.test($.layers)&&zs(Te,F,$,De,ot,je)}}function zs(y,F,$,k,Z,we){X!==null&&Z.isNodeMaterial&&X.setObject(y,Z),y.onBeforeRender(D,F,$,k,Z,we),y.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),Z.onBeforeRender(D,F,$,k,y,we),Z.transparent===!0&&Z.side===Tn&&Z.forceSinglePass===!1?(Z.side=zn,Z.needsUpdate=!0,D.renderBufferDirect($,F,k,Z,y,we),Z.side=Gi,Z.needsUpdate=!0,D.renderBufferDirect($,F,k,Z,y,we),Z.side=Tn):D.renderBufferDirect($,F,k,Z,y,we),y.onAfterRender(D,F,$,k,Z,we)}function Bs(y){let F=0;for(let $ of y)$.texture!==null&&F++;return F}function $i(y,F,$){F.isScene!==!0&&(F=Ut);let k=Y.get(y),Z=T.state.lights,we=T.state.shadowsArray,Oe=Z.state.version,Te=j.getParameters(y,Z.state,we,F,$,T.state.lightProbeGridArray),De=j.getProgramCacheKey(Te),je=k.programs;k.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?F.environment:null,k.fog=F.fog;let ot=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;k.envMap=M.get(y.envMap||k.environment,ot),k.envMapRotation=k.environment!==null&&y.envMap===null?F.environmentRotation:y.envMapRotation,je===void 0&&(y.addEventListener("dispose",xt),je=new Map,k.programs=je,k.programVariants=new Map);let Et=je.get(De);if(Et!==void 0){if(k.currentProgram===Et&&k.lightsStateVersion===Oe)return oe(y,Te),Et}else Te.uniforms=j.getUniforms(y),X!==null&&y.isNodeMaterial&&X.build(y,$,Te),y.onBeforeCompile(Te,D),Et=j.acquireProgram(Te,De),je.set(De,Et),k.uniforms=Te.uniforms;let pe=k.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(pe.clippingPlanes=re.uniform),oe(y,Te),k.needsLights=nt(y),k.lightsStateVersion=Oe,k.needsLights&&(pe.ambientLightColor.value=Z.state.ambient,pe.sunLights.value=Z.state.sun,pe.sunLightShadows.value=Z.state.sunShadow,pe.directionalLights.value=Z.state.directional,pe.directionalLightShadows.value=Z.state.directionalShadow,pe.spotLights.value=Z.state.spot,pe.spotLightShadows.value=Z.state.spotShadow,pe.rectAreaLights.value=Z.state.rectArea,pe.ltc_1.value=Z.state.rectAreaLTC1,pe.ltc_2.value=Z.state.rectAreaLTC2,pe.pointLights.value=Z.state.point,pe.pointLightShadows.value=Z.state.pointShadow,pe.hemisphereLights.value=Z.state.hemi,pe.sunShadowMatrix.value=Z.state.sunShadowMatrix,pe.sunShadowCascade.value=Z.state.sunShadowCascade,pe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,pe.spotLightMatrix.value=Z.state.spotLightMatrix,pe.spotLightMap.value=Z.state.spotLightMap,pe.pointShadowMatrix.value=Z.state.pointShadowMatrix),k.numLightProbeGrids=Bs(T.state.lightProbeGridArray),k.currentProgram=Et,k.uniformsList=null,Et}function ou(y,F,$,k,Z){let we=Y.get(y),Oe=we.currentProgram.id+","+k+","+Z,Te=we.programVariants.get(Oe);return Te===void 0?(Te=$i(y,F,$),we.programVariants.set(Oe,Te)):(we.currentProgram=Te,we.uniformsList=null,we.outputColorSpace=k,we.toneMapping=Z),Te}function ji(y){if(y.uniformsList===null){let F=y.currentProgram.getUniforms();y.uniformsList=Rs.seqWithValue(F.seq,y.uniforms)}return y.uniformsList}function oe(y,F){let $=Y.get(y);$.outputColorSpace=F.outputColorSpace,$.batching=F.batching,$.batchingColor=F.batchingColor,$.instancing=F.instancing,$.instancingColor=F.instancingColor,$.instancingMorph=F.instancingMorph,$.skinning=F.skinning,$.morphTargets=F.morphTargets,$.morphNormals=F.morphNormals,$.morphColors=F.morphColors,$.morphTargetsCount=F.morphTargetsCount,$.numClippingPlanes=F.numClippingPlanes,$.numIntersection=F.numClipIntersection,$.vertexAlphas=F.vertexAlphas,$.vertexTangents=F.vertexTangents,$.toneMapping=F.toneMapping}function ks(y,F,$,k,Z){F.isScene!==!0&&(F=Ut),ge.resetTextureUnits();let we=F.fog,Oe=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?F.environment:null,Te=se===null?D.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Ft.workingColorSpace,De=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,je=M.get(k.envMap||Oe,De),ot=k.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Et=!!$.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),pe=!!$.morphAttributes.position,gt=!!$.morphAttributes.normal,yt=!!$.morphAttributes.color,Dt=_i;k.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Dt=D.toneMapping);let zt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Pn=zt!==void 0?zt.length:0,Se=Y.get(k),Ln=T.state.lights;if(Ze===!0&&(Xt===!0||y!==te)){let Kt=y===te&&k.id===J;re.setState(k,y,Kt)}let Nt=!1,Qi=!1;k.version===Se.__version?Se.needsLights&&Se.lightsStateVersion!==Ln.state.version||Z.isBatchedMesh&&Se.batching===!1||!Z.isBatchedMesh&&Se.batching===!0||Z.isBatchedMesh&&Se.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Se.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Se.instancing===!1||!Z.isInstancedMesh&&Se.instancing===!0||Z.isSkinnedMesh&&Se.skinning===!1||!Z.isSkinnedMesh&&Se.skinning===!0||Z.isInstancedMesh&&Se.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Se.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Se.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Se.instancingMorph===!1&&Z.morphTexture!==null||Se.envMap!==je||k.fog===!0&&Se.fog!==we||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==re.numPlanes||Se.numIntersection!==re.numIntersection)||Se.vertexAlphas!==ot||Se.vertexTangents!==Et||Se.morphTargets!==pe||Se.morphNormals!==gt||Se.morphColors!==yt||Se.morphTargetsCount!==Pn||Se.numLightProbeGrids!==Bs(T.state.lightProbeGridArray)?Nt=!0:(Se.outputColorSpace!==Te||Se.toneMapping!==Dt)&&(Qi=!0):(Nt=!0,Se.__version=k.version);let xn=Se.currentProgram;(Nt===!0||Qi===!0)&&(xn=Qi===!0?ou(k,F,Z,Te,Dt):$i(k,F,Z),X&&k.isNodeMaterial&&X.onUpdateProgram(k,xn,Se));let er=!1,Ni=!1,yi=!1,dt=xn.getUniforms(),_n=Se.uniforms;if(Re.useProgram(xn.program)&&(er=!0,Ni=!0,yi=!0),k.id!==J&&(J=k.id,Ni=!0),er||te!==y){Re.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),dt.setValue(V,"projectionMatrix",y.projectionMatrix),dt.setValue(V,"viewMatrix",y.matrixWorldInverse);let dn=dt.map.cameraPosition;dn!==void 0&&dn.setValue(V,St.setFromMatrixPosition(y.matrixWorld)),kt.logarithmicDepthBuffer&&dt.setValue(V,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&dt.setValue(V,"isOrthographic",y.isOrthographicCamera===!0),te!==y&&(te=y,Ni=!0,yi=!0)}if(Se.needsLights&&(Ln.state.sunShadowMap.length>0&&dt.setValue(V,"sunShadowMap",Ln.state.sunShadowMap,ge),Ln.state.directionalShadowMap.length>0&&dt.setValue(V,"directionalShadowMap",Ln.state.directionalShadowMap,ge),Ln.state.spotShadowMap.length>0&&dt.setValue(V,"spotShadowMap",Ln.state.spotShadowMap,ge),Ln.state.pointShadowMap.length>0&&dt.setValue(V,"pointShadowMap",Ln.state.pointShadowMap,ge)),Z.isSkinnedMesh){dt.setOptional(V,Z,"bindMatrix"),dt.setOptional(V,Z,"bindMatrixInverse");let Kt=Z.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),dt.setValue(V,"boneTexture",Kt.boneTexture,ge))}Z.isBatchedMesh&&(dt.setOptional(V,Z,"batchingTexture"),dt.setValue(V,"batchingTexture",Z._matricesTexture,ge),dt.setOptional(V,Z,"batchingIdTexture"),dt.setValue(V,"batchingIdTexture",Z._indirectTexture,ge),dt.setOptional(V,Z,"batchingColorTexture"),Z._colorsTexture!==null&&dt.setValue(V,"batchingColorTexture",Z._colorsTexture,ge));let Xn=$.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&P.update(Z,$,xn),(Ni||Se.receiveShadow!==Z.receiveShadow)&&(Se.receiveShadow=Z.receiveShadow,dt.setValue(V,"receiveShadow",Z.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&F.environment!==null&&(_n.envMapIntensity.value=F.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=Fx()),Ni){if(dt.setValue(V,"toneMappingExposure",D.toneMappingExposure),Se.needsLights&&_t(_n,yi),we&&k.fog===!0&&ue.refreshFogUniforms(_n,we),ue.refreshMaterialUniforms(_n,k,Ae,Ie,T.state.transmissionRenderTarget[y.id]),Se.needsLights&&Se.numLightProbeGrids>0){let Kt=E,dn=0;for(let ti of T.state.lightProbeGridArray)ti.texture!==null&&(Kt.textures[dn]=ti.texture,Kt.min[dn]=ti.boundingBox.min,Kt.max[dn]=ti.boundingBox.max,Kt.resolution[dn]=ti.resolution,Kt.intensity[dn]=ti.intensity,dn++);for(let ti in Kt)Kt[ti].length=dn;_n.probesSH.value=Kt.textures,_n.probesMin.value=Kt.min,_n.probesMax.value=Kt.max,_n.probesResolution.value=Kt.resolution,_n.probesIntensity.value=Kt.intensity}Rs.upload(V,ji(Se),_n,ge)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Rs.upload(V,ji(Se),_n,ge),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&dt.setValue(V,"center",Z.center),dt.setValue(V,"modelViewMatrix",Z.modelViewMatrix),dt.setValue(V,"normalMatrix",Z.normalMatrix),dt.setValue(V,"modelMatrix",Z.matrixWorld),k.uniformsGroups!==void 0){let Kt=k.uniformsGroups;for(let dn=0,ti=Kt.length;dn<ti;dn++){let Vs=Kt[dn];Ce.update(Vs,xn),Ce.bind(Vs,xn)}}return xn}function _t(y,F){y.ambientLightColor.needsUpdate=F,y.sunLights.needsUpdate=F,y.sunLightShadows.needsUpdate=F,y.directionalLights.needsUpdate=F,y.directionalLightShadows.needsUpdate=F,y.pointLights.needsUpdate=F,y.pointLightShadows.needsUpdate=F,y.spotLights.needsUpdate=F,y.spotLightShadows.needsUpdate=F,y.rectAreaLights.needsUpdate=F,y.hemisphereLights.needsUpdate=F}function nt(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(y,F,$){let k=Y.get(y);k.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Y.get(y.texture).__webglTexture=F,Y.get(y.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:$,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,F){let $=Y.get(y);$.__webglFramebuffer=F,$.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(y,F=0,$=0){se=y,ie=F,W=$;let k=null,Z=!1,we=!1;if(y){let Te=Y.get(y);if(Te.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(V.FRAMEBUFFER,Te.__webglFramebuffer),_e.copy(y.viewport),xe.copy(y.scissor),$e=y.scissorTest,Re.viewport(_e),Re.scissor(xe),Re.setScissorTest($e),J=-1;return}else if(Te.__webglFramebuffer===void 0)ge.setupRenderTarget(y);else if(Te.__hasExternalTextures)ge.rebindTextures(y,Y.get(y.texture).__webglTexture,Y.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let ot=y.depthTexture;if(Te.__boundDepthTexture!==ot){if(ot!==null&&Y.has(ot)&&(y.width!==ot.image.width||y.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(y)}}let De=y.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(we=!0);let je=Y.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(je[F])?k=je[F][$]:k=je[F],Z=!0):y.samples>0&&ge.useMultisampledRTT(y)===!1?k=Y.get(y).__webglMultisampledFramebuffer:Array.isArray(je)?k=je[$]:k=je,_e.copy(y.viewport),xe.copy(y.scissor),$e=y.scissorTest}else _e.copy(Ve).multiplyScalar(Ae).round(),xe.copy(Ue).multiplyScalar(Ae).round(),$e=bt;if($!==0&&(k=B),Re.bindFramebuffer(V.FRAMEBUFFER,k)&&Re.drawBuffers(y,k),Re.viewport(_e),Re.scissor(xe),Re.setScissorTest($e),Z){let Te=Y.get(y.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+F,Te.__webglTexture,$)}else if(we){let Te=F;for(let De=0;De<y.textures.length;De++){let je=Y.get(y.textures[De]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+De,je.__webglTexture,$,Te)}}else if(y!==null&&$!==0){let Te=Y.get(y.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Te.__webglTexture,$)}J=-1};function et(y){let F=Y.get(y);return(F.__readFormat!==y.format||F.__readType!==y.type)&&(F.__readFormat=y.format,F.__readType=y.type,F.__formatReadable=kt.textureFormatReadable(y.format),F.__typeReadable=kt.textureTypeReadable(y.type)),F}this.readRenderTargetPixels=function(y,F,$,k,Z,we,Oe,Te=0){if(!(y&&y.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Y.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Oe!==void 0&&(De=De[Oe]),Array.isArray(De)&&(De=De[0]),De){let je=Re.getBoundFramebuffer(V.READ_FRAMEBUFFER);Re.bindFramebuffer(V.READ_FRAMEBUFFER,De);try{let ot=y.textures[Te],Et=ot.format,pe=ot.type;y.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Te);let gt=et(ot);if(gt.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(gt.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=y.width-k&&$>=0&&$<=y.height-Z&&V.readPixels(F,$,k,Z,Me.convert(Et),Me.convert(pe),we)}finally{Re.bindFramebuffer(V.READ_FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(y,F,$,k,Z,we,Oe,Te=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Y.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Oe!==void 0&&(De=De[Oe]),Array.isArray(De)&&(De=De[0]),De)if(F>=0&&F<=y.width-k&&$>=0&&$<=y.height-Z){let je=Re.getBoundFramebuffer(V.READ_FRAMEBUFFER);Re.bindFramebuffer(V.READ_FRAMEBUFFER,De);let ot=y.textures[Te],Et=ot.format,pe=ot.type;y.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Te);let gt=et(ot);if(gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let yt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,yt),V.bufferData(V.PIXEL_PACK_BUFFER,we.byteLength,V.STREAM_READ),V.readPixels(F,$,k,Z,Me.convert(Et),Me.convert(pe),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),Re.bindFramebuffer(V.READ_FRAMEBUFFER,je);let Dt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Pf(V,Dt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,yt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,we),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(yt),V.deleteSync(Dt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,F=null,$=0){let k=Math.pow(2,-$),Z=Math.floor(y.image.width*k),we=Math.floor(y.image.height*k),Oe=F!==null?F.x:0,Te=F!==null?F.y:0;ge.setTexture2D(y,0),Re.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,$,0,0,Oe,Te,Z,we),Re.unbindTexture()},this.copyTextureToTexture=function(y,F,$=null,k=null,Z=0,we=0){let Oe,Te,De,je,ot,Et,pe,gt,yt,Dt=y.isCompressedTexture?y.mipmaps[we]:y.image;if($!==null)Oe=$.max.x-$.min.x,Te=$.max.y-$.min.y,De=$.isBox3?$.max.z-$.min.z:1,je=$.min.x,ot=$.min.y,Et=$.isBox3?$.min.z:0;else{let dt=Math.pow(2,-Z);Oe=Math.floor(y.width*dt),Te=Math.floor(y.height*dt),y.isDataArrayTexture?De=Dt.depth:y.isData3DTexture?De=Math.floor(Dt.depth*dt):De=1,je=0,ot=0,Et=0}k!==null?(pe=k.x,gt=k.y,yt=k.z):(pe=0,gt=0,yt=0);let zt=Me.convert(F.format),Pn=Me.convert(F.type),Se;F.isData3DTexture?(ge.setTexture3D(F,0),Se=V.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ge.setTexture2DArray(F,0),Se=V.TEXTURE_2D_ARRAY):(ge.setTexture2D(F,0),Se=V.TEXTURE_2D),Re.activeTexture(V.TEXTURE0),Re.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,F.flipY),Re.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),Re.pixelStorei(V.UNPACK_ALIGNMENT,F.unpackAlignment);let Ln=Re.getParameter(V.UNPACK_ROW_LENGTH),Nt=Re.getParameter(V.UNPACK_IMAGE_HEIGHT),Qi=Re.getParameter(V.UNPACK_SKIP_PIXELS),xn=Re.getParameter(V.UNPACK_SKIP_ROWS),er=Re.getParameter(V.UNPACK_SKIP_IMAGES);Re.pixelStorei(V.UNPACK_ROW_LENGTH,Dt.width),Re.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Dt.height),Re.pixelStorei(V.UNPACK_SKIP_PIXELS,je),Re.pixelStorei(V.UNPACK_SKIP_ROWS,ot),Re.pixelStorei(V.UNPACK_SKIP_IMAGES,Et);let Ni=y.isDataArrayTexture||y.isData3DTexture,yi=F.isDataArrayTexture||F.isData3DTexture;if(y.isDepthTexture){let dt=Y.get(y),_n=Y.get(F),Xn=Y.get(dt.__renderTarget),Kt=Y.get(_n.__renderTarget);Re.bindFramebuffer(V.READ_FRAMEBUFFER,Xn.__webglFramebuffer),Re.bindFramebuffer(V.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let dn=0;dn<De;dn++)Ni&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Y.get(y).__webglTexture,Z,Et+dn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Y.get(F).__webglTexture,we,yt+dn)),V.blitFramebuffer(je,ot,je+Oe,ot+Te,pe,gt,pe+Oe,gt+Te,V.DEPTH_BUFFER_BIT,V.NEAREST);Re.bindFramebuffer(V.READ_FRAMEBUFFER,null),Re.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Z!==0||y.isRenderTargetTexture||Y.has(y)){let dt=Y.get(y),_n=Y.get(F);Re.bindFramebuffer(V.READ_FRAMEBUFFER,q),Re.bindFramebuffer(V.DRAW_FRAMEBUFFER,K);for(let Xn=0;Xn<De;Xn++)Ni?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,dt.__webglTexture,Z,Et+Xn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,dt.__webglTexture,Z),yi?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,_n.__webglTexture,we,yt+Xn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,_n.__webglTexture,we),Z!==0?V.blitFramebuffer(je,ot,je+Oe,ot+Te,pe,gt,pe+Oe,gt+Te,V.COLOR_BUFFER_BIT,V.NEAREST):yi?V.copyTexSubImage3D(Se,we,pe,gt,yt+Xn,je,ot,Oe,Te):V.copyTexSubImage2D(Se,we,pe,gt,je,ot,Oe,Te);Re.bindFramebuffer(V.READ_FRAMEBUFFER,null),Re.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else yi?y.isDataTexture||y.isData3DTexture?V.texSubImage3D(Se,we,pe,gt,yt,Oe,Te,De,zt,Pn,Dt.data):F.isCompressedArrayTexture?V.compressedTexSubImage3D(Se,we,pe,gt,yt,Dt.width,Dt.height,De,zt,Dt.data):V.texSubImage3D(Se,we,pe,gt,yt,Oe,Te,De,zt,Pn,Dt):y.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,we,pe,gt,Oe,Te,zt,Pn,Dt.data):y.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,we,pe,gt,Dt.width,Dt.height,zt,Dt.data):V.texSubImage2D(V.TEXTURE_2D,we,pe,gt,Oe,Te,zt,Pn,Dt);Re.pixelStorei(V.UNPACK_ROW_LENGTH,Ln),Re.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Nt),Re.pixelStorei(V.UNPACK_SKIP_PIXELS,Qi),Re.pixelStorei(V.UNPACK_SKIP_ROWS,xn),Re.pixelStorei(V.UNPACK_SKIP_IMAGES,er),we===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&V.generateMipmap(Se),Re.unbindTexture()},this.initRenderTarget=function(y){Y.get(y).__webglFramebuffer===void 0&&ge.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?ge.setTextureCube(y,0):y.isData3DTexture?ge.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?ge.setTexture2DArray(y,0):ge.setTexture2D(y,0),Re.unbindTexture()},this.resetState=function(){ie=0,W=0,se=null,Re.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ft._getUnpackColorSpace()}};var hi=Uint8Array,Ds=Uint16Array,Ux=Int32Array,md=new hi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),gd=new hi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Ox=new hi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),vd=function(i,e){for(var t=new Ds(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new Ux(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},xd=vd(md,2),_d=xd.b,zx=xd.r;_d[28]=258,zx[258]=28;var yd=vd(gd,0),Bx=yd.b,tb=yd.r,Gh=new Ds(32768);for(Ht=0;Ht<32768;++Ht)pr=(Ht&43690)>>1|(Ht&21845)<<1,pr=(pr&52428)>>2|(pr&13107)<<2,pr=(pr&61680)>>4|(pr&3855)<<4,Gh[Ht]=((pr&65280)>>8|(pr&255)<<8)>>1;var pr,Ht,Ra=(function(i,e,t){for(var n=i.length,r=0,s=new Ds(e);r<n;++r)i[r]&&++s[i[r]-1];var a=new Ds(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new Ds(1<<e);var l=15-e;for(r=0;r<n;++r)if(i[r])for(var c=r<<4|i[r],u=e-i[r],f=a[i[r]-1]++<<u,h=f|(1<<u)-1;f<=h;++f)o[Gh[f]>>l]=c}else for(o=new Ds(n),r=0;r<n;++r)i[r]&&(o[r]=Gh[a[i[r]-1]++]>>15-i[r]);return o}),Ca=new hi(288);for(Ht=0;Ht<144;++Ht)Ca[Ht]=8;var Ht;for(Ht=144;Ht<256;++Ht)Ca[Ht]=9;var Ht;for(Ht=256;Ht<280;++Ht)Ca[Ht]=7;var Ht;for(Ht=280;Ht<288;++Ht)Ca[Ht]=8;var Ht,Md=new hi(32);for(Ht=0;Ht<32;++Ht)Md[Ht]=5;var Ht;var kx=Ra(Ca,9,1);var Vx=Ra(Md,5,1),kh=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},Pi=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Vh=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},Gx=function(i){return(i+7)/8|0},Hx=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new hi(i.subarray(e,t))};var Wx=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Li=function(i,e,t){var n=new Error(e||Wx[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Li),!t)throw n;return n},qx=function(i,e,t,n){var r=i.length,s=n?n.length:0,a=r*8,o=!t,l=e.i,c=o||l!=2,u=e.f||0,f=e.p||0,h=e.b||0,d=e.l,v=e.d,b=e.m,m=e.n;if(!r||u&&!d)return o?new hi(0):t.subarray(0,e.b||0);o&&(t=new hi(r*3));var g=function(Ve){var Ue=t.length;if(Ve>Ue){var bt=new hi(Math.max(Ue*2,Ve));bt.set(t),t=bt}};do{if(!d){u=Pi(i,f,1);var S=Pi(i,f+1,3);if(f+=3,S)if(S==1)d=kx,v=Vx,b=9,m=5;else if(S==2){var T=Pi(i,f,31)+257,p=Pi(i,f+10,15)+4,w=T+Pi(i,f+5,31)+1;f+=14;for(var N=new hi(w),D=new hi(19),H=0;H<p;++H)D[Ox[H]]=Pi(i,f+H*3,7);f+=p*3;for(var X=kh(D),B=(1<<X)-1,q=Ra(D,X,1),H=0;H<w;){var K=q[Pi(i,f,B)];f+=K&15;var C=K>>4;if(C<16)N[H++]=C;else{var ie=0,W=0;for(C==16?(W=3+Pi(i,f,3),f+=2,ie=N[H-1]):C==17?(W=3+Pi(i,f,7),f+=3):C==18&&(W=11+Pi(i,f,127),f+=7);W--;)N[H++]=ie}}var se=N.subarray(0,T),J=N.subarray(T);b=kh(se),m=kh(J),d=Ra(se,b,1),v=Ra(J,m,1)}else Li(1);else{var C=Gx(f)+4,E=i[C-4]|i[C-3]<<8,R=C+E;if(R>r){l&&Li(0);break}c&&g(h+E),t.set(i.subarray(C,Math.min(R,C+t.length-h)),h),e.b=h+=E,e.p=f=R*8,e.f=u;continue}if(f>a){l&&Li(0);break}}c&&g(h+131072);for(var te=(1<<b)-1,_e=(1<<m)-1,xe=f;;xe=f){var ie=d[Vh(i,f)&te],$e=ie>>4;if(f+=ie&15,f>a){l&&Li(0);break}if(ie||Li(2),$e<256)t[h++]=$e;else if($e==256){xe=f,d=null;break}else{var le=$e-254;if($e>264){var H=$e-257,z=md[H];le=Pi(i,f,(1<<z)-1)+_d[H],f+=z}var Pe=v[Vh(i,f)&_e],Ie=Pe>>4;Pe||Li(3),f+=Pe&15;var J=Bx[Ie];if(Ie>3){var z=gd[Ie];J+=Vh(i,f)&(1<<z)-1,f+=z}if(f>a){l&&Li(0);break}c&&g(h+131072);var Ae=h+le;if(h<J){var Ye=s-J,qt=Math.min(J,Ae);for(Ye+h<0&&Li(3);h<qt;++h)t[h]=n[Ye+h]}for(;h<Ae;++h)t[h]=t[h-J]}}e.l=d,e.p=xe,e.b=h,e.f=u,d&&(u=1,e.m=b,e.d=v,e.n=m)}while(!u&&(c||h<t.length));return h!=t.length&&o?Hx(t,0,h):t.subarray(0,h)};var Xx=new hi(0);var Yx=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&Li(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},Zx=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function Ia(i,e){var t=Yx(i),n=i.length-t-8,r=Zx(i);return(n<0||r>n*1032)&&Li(6,"invalid gzip data"),qx(i.subarray(t,-8),{i:2},e&&e.out||new hi(r),e&&e.dictionary)}var Jx=typeof TextDecoder<"u"&&new TextDecoder,Kx=0;try{Jx.decode(Xx,{stream:!0}),Kx=1}catch{}var $x=1/4096,an=null,Sd=null,Xr=null,Hh=null,Wt={};async function wd(i,e,t){let n=async(r,s)=>{let a=await fetch(i+r);if(!a.ok)throw new Error(r);let o=s?await a.arrayBuffer():await a.json();if(s&&r.endsWith(".gz")){let l=t(new Uint8Array(o));o=l.buffer.slice(l.byteOffset,l.byteOffset+l.byteLength)}return e?.(r),o};[an,Sd,Xr,Hh]=await Promise.all([n("teile.json"),n(t?"teile.bin.gz":"teile.bin",1),n("clips.json"),n(t?"clips.bin.gz":"clips.bin",1)]),an.knochen.forEach((r,s)=>Wt[r]=s);{let[r,s]=await Promise.all([n("frau.json"),n(t?"frau.bin.gz":"frau.bin",1)]);for(let c in r.teile)an.teile[c]={...r.teile[c],D:s};let a=(c,u,f)=>Math.hypot(...[0,1,2].map(h=>c[Wt[u]][h]-c[Wt[f]][h])),o=c=>a(c,"LeftUpLeg","LeftLeg")+a(c,"LeftLeg","LeftFoot"),l=o(r.gelenk)/o(an.gelenk);an.frau={gelenk:r.gelenk,ende:r.ende,schritt:l,hub:r.gelenk[Wt.LeftToeBase][1]-an.gelenk[Wt.LeftToeBase][1]*l}}for(let r of Object.values(Xr.c))r.Q=new Int16Array(Hh,r.q,r.n*Xr.k.length*4),r.X=new Int16Array(Hh,r.x,r.n*3),r.d=(r.n-1)/Xr.fps}var bd=i=>(e,t,n)=>new e(i.D||Sd,t,n),Xi={sh:{value:Array.from({length:9},()=>new U)},spiegel:{value:1},nass:{value:0},zeit:{value:0}},jx=`attribute vec4 fa;attribute vec4 pa;attribute vec2 uw;varying vec3 vR;varying vec4 vFa;flat varying vec4 vPa;varying vec2 vUw;varying float vAo;varying vec3 vNr;
#ifdef PELZ
attribute vec4 pz;attribute vec4 pd;varying vec2 vPz;
#endif
`,Qx=`varying vec3 vR;varying vec4 vFa;flat varying vec4 vPa;varying vec2 vUw;varying float vAo;varying vec3 vNr;uniform vec3 pal[8];uniform sampler2D hautT;uniform sampler2D druckT;uniform vec2 druck;uniform vec3 auge;uniform float zeit;uniform vec3 sh[9];uniform float hautD;uniform vec3 iris;uniform float gold;uniform vec3 lampe;uniform vec3 lampF;uniform float eis;vec3 gId=vec3(0.);float gNah=0.;float gSt=0.;float gBu=0.;
#ifdef PELZ
varying vec2 vPz;
#endif
float h1(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float rau(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return rau(p)*.55+rau(p*2.13)*.28+rau(p*4.31)*.17;}
// H\xF6he des Materials in Metern
float hoehe(float t,vec3 p){
  if(t<.5)return 0.;
  if(t<1.5)return (rau(p*900.)*.6+rau(p*330.)*.8)*.00022;
  if(t<2.5){float a=abs(p.x)>.31?atan(p.z-.1,p.y-.32)*9.:atan(p.x,p.z)*26.;return (sin(a*6.2831)*.5+.5)*.0011;}
  if(t<3.5)return (sin((p.x+p.y*.6+p.z)*4200.)*.00006+rau(p*420.)*.00016+rau(p*70.)*.0005);
  if(t<4.5)return fbm(p*vec3(130.,95.,130.))*.0011;
  if(t<5.5)return rau(p*520.)*.00012+rau(p*60.)*.0003;
  if(t<6.5){vec2 q=vUw*vec2(17.,34.);float s=fract(q.x)-.5,r=fract(q.y+abs(s)*1.1);return ((1.-abs(s)*1.7)*.0010+sin(r*3.1416)*.0007);}
  if(t>25.5)return rau(p*620.)*.00010+fbm(p*vec3(40.,26.,40.))*.0035;
  if(t<7.5)return rau(p*1300.)*.00007+rau(p*560.)*.00007;
  return 0.;}
`;function e_(i,e,t){Object.assign(i.uniforms,e),i.vertexShader=(t?`#define PELZ
`:"")+jx+i.vertexShader.replace("#include <begin_vertex>",`vR=position;vec3 transformed=vec3(position);
#ifdef PELZ
transformed+=pz.xyz;vPz=pd.xy;
#endif
`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vNr=normal;`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
vFa=fa;vPa=pa;vUw=uw*`+$x.toFixed(9)+";vAo=pa.z/255.;"),i.fragmentShader=(t?`#define PELZ
`:"")+Qx+i.fragmentShader.replace("#include <color_fragment>",`
  float typ=vPa.x;int zone=int(vPa.y+.5);vec3 gr=zone==0?vec3(1.):pal[zone];vec3 tf=vFa.rgb*gr;float feucht=0.;float haarA=1.;float aoF=vAo;float px=length(fwidth(vR));
#ifdef PELZ
  {float d=vPz.x;float ko=h1(floor(vR*2400.));float al=smoothstep(.04,.8,d);al*=mix(mix(smoothstep(-.1,.25,d-ko*.8),1.,smoothstep(.5,.9,d)),.35+.65*d,clamp(px*2400.*.6-.3,0.,1.));haarA=al*vPz.y;tf=gr*(.16+.12*ko);aoF=.45*vAo;}
#else
  if(typ>6.5&&typ<7.5){vec3 h=texture2D(hautT,vUw).rgb;h*=h;tf=h*mix(vec3(1.),gr,1.);float fl=rau(vR*210.)*.5+rau(vR*38.)*.5;tf*=mix(vec3(.93,.88,.86),vec3(1.05,1.03,1.02),fl);}
  else if(typ>7.5&&typ<8.5){vec3 m=auge*vec3(sign(vR.x),1.,1.);vec3 d=normalize(vR-m);float r=length(d.xy-vec2(-.03*sign(vR.x),-.02));float a=atan(d.y,d.x);float str=.75+.5*rau(vec3(a*9.,r*7.,1.));tf=vec3(.80,.77,.74)-vec3(.0,.14,.14)*smoothstep(.55,.95,r)*(.6+.6*rau(vec3(a*7.,r*9.,3.)));float ir=smoothstep(.46,.43,r);vec3 iq=iris*str*(.55+.9*smoothstep(.2,.42,r))*smoothstep(.47,.40,r);tf=mix(tf,iq,ir);tf*=1.-smoothstep(.19,.165,r)*.98;tf*=smoothstep(1.25,.35,abs(vR.y-m.y-.001)/.0115+.0);}
  else if(typ>8.5&&typ<9.5){tf=mix(tf,vec3(1.,.70,.22),gold*step(.0,vR.z));if(gold>.5){vec3 q=vR*760.;gId=vec3(h1(floor(q)),h1(floor(q)+3.7),h1(floor(q)+9.1))-.5;gNah=.9;gSt=step(.35,h1(floor(q)+1.3));tf=mix(tf,vec3(.92,.95,1.),gSt*.55);}}
  if(typ<1.5||typ>3.5&&typ<4.5||typ>25.5&&typ<26.5){if(druck.x>=0.&&abs(vUw.x)<.24&&vUw.y>.1&&vUw.y<.70&&zone==1){vec2 q=vec2(vUw.x/.48+.5,(vUw.y-.08)/.62);if(vFa.a<.5)q.x=1.-q.x;q=clamp(q,.004,.996);vec4 b=texture2D(druckT,vec2((druck.x+q.x)/9.,(1.-step(.5,vFa.a)+q.y)/2.));tf=mix(tf,b.rgb*b.rgb,b.a);}tf*=.9+.2*rau(vR*300.);}
  else if(typ>2.5&&typ<3.5){float n=fbm(vR*vec3(30.,14.,30.));float tw=sin((vR.x+vR.y*.6+vR.z)*4200.)*.5+.5;tw=mix(.5,tw,clamp(1.6-px*9000.,0.,1.));tf*=mix(.62,1.32,n)*(.88+.24*tw);float na=smoothstep(.006,.0,abs(abs(vR.x)-.0)-.002)*step(vR.y,.2);tf*=1.-.3*na;tf=mix(tf,tf*1.5+.02,smoothstep(.5,.75,n)*smoothstep(-.6,-.1,vR.y)*.5);}
  else if(typ>5.5&&typ<6.5){vec2 q=vUw*vec2(17.,34.);float s=abs(fract(q.x)-.5);tf*=mix(.75,1.12-s*.9,clamp(1.5-px*900.,0.,1.));}
  if(typ>20.5&&typ<21.5){vec3 q=vR*300.;q.y*=1.15;vec3 ci=floor(q+vec3(.5*mod(floor(q.y),2.),0.,0.));gId=vec3(h1(ci),h1(ci+3.7),h1(ci+9.1))-.5;gNah=clamp(1.7-px*300.*.9,0.,1.);tf*=mix(1.,.45+1.1*(gId.x+.5),.8*gNah);}
  else if(typ>21.5&&typ<22.5){vec3 q=vR*430.;vec3 ci=floor(q);vec3 cf=fract(q)-.5;gId=vec3(h1(ci),h1(ci+3.7),h1(ci+9.1))-.5;gNah=clamp(1.8-px*430.*.8,0.,1.);float st=smoothstep(.62,.50,length(cf))*eis;gSt=st;vec3 di=mix(vec3(.93,.96,1.),.6+.45*cos(6.2831*(gId.y*2.+vec3(0.,.33,.67))),.30);tf=mix(tf,di,mix(.40*eis,st*.80,gNah));}
  else if(typ>22.5&&typ<23.5){float n=fbm(vR*vec3(46.,60.,46.));tf*=.90+.22*n;}
  else if(typ>23.5&&typ<24.5){float a=atan(vR.x,vR.z),ho=vR.y;float n=fbm(vec3(a*2.4,ho*3.2,1.))*.75+.35*sin(ho*11.+a*1.3+sin(a*3.)*.8)*.5+.12;float fr=lampe.x;gBu=smoothstep(.0,.05,fr*1.25-n-.12*(1.-smoothstep(.15,1.0,ho)))*step(.105,ho);tf=mix(tf,vec3(.94,.70,.22)*(.86+.3*n),gBu*.96);}
#endif
  diffuseColor.rgb=tf;
#ifdef PELZ
diffuseColor.a=haarA;if(haarA<.01)discard;
#endif
`).replace("#include <roughnessmap_fragment>",`float roughnessFactor=typ<.5?.55:typ<1.5?.92:typ<2.5?.9:typ<3.5?.86:typ<4.5?.46:typ<5.5?.42:typ<6.5?.95:typ<7.5?.50+.10*rau(vR*160.):typ<8.5?.06:typ<9.5?mix(.2,.16,gold):typ<10.5?.17:typ<11.5?.05:typ<12.5?.25:typ<13.5?.6:typ<20.5?.22:typ<21.5?mix(.42,.20,gNah):typ<22.5?mix(.24,mix(.16,.06,gSt),gNah):typ<23.5?.30:typ<24.5?mix(.40,.20,gBu):typ<25.5?.10:.24+.10*rau(vR*90.);
#ifdef PELZ
  roughnessFactor=.62;
#endif
`).replace("#include <metalnessmap_fragment>","float metalnessFactor=typ>9.5&&typ<10.5?1.:typ>8.5&&typ<9.5?gold*.95:typ>20.5&&typ<21.5?.88:typ>21.5&&typ<22.5?.96:0.;if(typ>17.5&&typ<18.5){roughnessFactor=.24;metalnessFactor=.55;}").replace("#include <emissivemap_fragment>","if(typ>15.5&&typ<16.5)totalEmissiveRadiance+=tf*lampe.z*2.5;else if(typ>16.5&&typ<17.5)totalEmissiveRadiance+=lampF;else if(typ>18.5&&typ<19.5)totalEmissiveRadiance+=tf*lampe.x;else if(typ>19.5&&typ<20.5)totalEmissiveRadiance+=tf*lampe.y;else if(typ>24.5&&typ<25.5)totalEmissiveRadiance+=tf*.10;").replace("#include <normal_fragment_maps>",`
#ifndef PELZ
  {float hh=hoehe(typ,vR);float nah=clamp(2.2-px*(typ>1.5&&typ<2.5?400.:typ>3.5&&typ<4.5?260.:typ>5.5&&typ<6.5?500.:1500.),0.,1.);vec3 vp=-vViewPosition;vec3 sx=dFdx(vp),sy=dFdy(vp);vec2 dh=vec2(dFdx(hh),dFdy(hh))*nah;vec3 r1=cross(sy,normal),r2=cross(normal,sx);float de=dot(sx,r1)*faceDirection;vec3 g=sign(de)*(dh.x*r1+dh.y*r2);vec3 nn=abs(de)*normal-g;normal=dot(nn,nn)>1e-20?normalize(nn):normal;}
#endif
`).replace("#include <lights_fragment_begin>",`
#ifndef PELZ
  if(typ>20.5&&typ<22.5||typ>8.5&&typ<9.5&&gold>.5){vec3 ti=(typ<21.5&&typ>20.5?.42:1.15)*gId*(typ>21.5?max(gSt,.12):1.);normal=normalize(normal+mat3(viewMatrix)*ti*max(gNah,.35));}
  if(typ>22.5&&typ<24.5){float k=typ<23.5?1.:gBu;vec3 b=vec3(fbm(vR*38.),fbm(vR*38.+7.),fbm(vR*38.+13.))-.5;normal=normalize(normal+mat3(viewMatrix)*b*.55*k);}
#endif
#include <lights_fragment_begin>`).replace("#include <aomap_fragment>",`
  {vec3 wn=inverseTransformDirection(normal,viewMatrix);vec3 e=max(vec3(0.),sh[0]*.886227+2.*.511664*(sh[1]*wn.y+sh[2]*wn.z+sh[3]*wn.x)+2.*.429043*(sh[4]*wn.x*wn.y+sh[5]*wn.y*wn.z+sh[7]*wn.x*wn.z)+sh[6]*(.743125*wn.z*wn.z-.247708)+.429043*sh[8]*(wn.x*wn.x-wn.y*wn.y));float ao=aoF;reflectedLight.indirectDiffuse+=e*material.diffuseColor*.31831*ao;reflectedLight.indirectSpecular*=mix(ao,1.,.25)*smoothstep(.0,.5,aoF);reflectedLight.directSpecular*=smoothstep(.0,.45,aoF);
  float rand=pow(1.-saturate(dot(normal,geometryViewDir)),3.5);
  if(typ>6.5&&typ<7.5){reflectedLight.indirectDiffuse+=e*vec3(.055,.016,.010)*ao;reflectedLight.directDiffuse=mix(reflectedLight.directDiffuse,reflectedLight.directDiffuse*vec3(1.12,.98,.94)+dot(reflectedLight.directDiffuse,vec3(.3))*vec3(.10,.02,.01),.8);}
  else if(typ>.5&&typ<3.5||typ>5.5&&typ<6.5){reflectedLight.indirectDiffuse+=e*rand*.10*ao*(.3+tf);}
#ifndef PELZ
  else if(typ>20.5&&typ<22.5){float fl=dot(geometryViewDir,normalize(gId+1e-3))*9.+gId.x*31.+zeit*.55;float bl=pow(max(0.,sin(fl*6.2831)),typ<21.5?70.:46.)*step(.35,gId.z+.5);reflectedLight.directSpecular+=(typ<21.5?tf*3.+1.2:vec3(5.))*bl*(typ<21.5?1.:max(gSt,1.-gNah))*(e*.8+vec3(.18));reflectedLight.indirectDiffuse+=e*tf*.35*ao;}
  else if(typ>22.5&&typ<24.5){float k=typ<23.5?1.:gBu;reflectedLight.indirectDiffuse+=e*tf*.16*k;reflectedLight.directDiffuse+=reflectedLight.directDiffuse*vec3(.12,.05,.0)*k;}
#endif
}
`)}var t_=new Set;function Zh(i,e){let t=new Ii({roughness:.8,metalness:0,envMapIntensity:1,side:Gi,specularIntensity:.8});e&&(t.transparent=!0,t.depthWrite=!1,t.polygonOffset=!0,t.polygonOffsetFactor=-1,t.polygonOffsetUnits=-2);let n={pal:{value:i.pal},hautT:{value:i.haut},druckT:{value:i.druckT},druck:{value:new Qe(i.druck??-1,0)},auge:{value:i.auge||new U(.029,.8225,.13)},zeit:Xi.zeit,sh:Xi.sh,hautD:{value:0},iris:{value:i.iris||new ke(.12,.055,.02)},gold:{value:i.gold||0},eis:{value:i.eis??1},lampe:{value:i.lampe||new U(6,3,1)},lampF:{value:i.lampF||new ke(8,7.6,7)}};return t.onBeforeCompile=r=>e_(r,n,e),t.customProgramCacheKey=()=>e?"pelz":"stoff",t.userData.u=n,t_.add(t),t}function n_(i,e={}){let t=0,n=0;for(let g of i)t+=an.teile[g].n,n+=an.teile[g].f;let r=new Float32Array(t*3),s=new Int8Array(t*4),a=new Uint8Array(t*4),o=new Uint8Array(t*4),l=new Uint8Array(t*4),c=new Uint8Array(t*4),u=new Int16Array(t*2),f=t>65535?new Uint32Array(n*3):new Uint16Array(n*3),h=0,d=0,v=e.pelz&&new Int16Array(t*4),b=e.pelz&&new Uint8Array(t*4);for(let g of i){let S=an.teile[g],C=bd(S);{let R=C(Int16Array,S.p,S.n*4);for(let T=0;T<S.n;T++)for(let p=0;p<3;p++)r[(h+T)*3+p]=R[T*4+p]*S.s}s.set(C(Int8Array,S.nr,S.n*4),h*4),a.set(C(Uint8Array,S.bi,S.n*4),h*4),o.set(C(Uint8Array,S.bg,S.n*4),h*4),l.set(C(Uint8Array,S.fa,S.n*4),h*4),c.set(C(Uint8Array,S.pa,S.n*4),h*4),u.set(C(Int16Array,S.uv,S.n*2),h*2),v&&(v.set(C(Int16Array,S.pz,S.n*4),h*4),b.set(C(Uint8Array,S.pd,S.n*4),h*4));let E=S.n<65536?C(Uint16Array,S.i,S.f*3):C(Uint32Array,S.i,S.f*3);for(let R=0;R<E.length;R++)f[d+R]=E[R]+h;h+=S.n,d+=E.length}let m=new wn;if(m.setAttribute("position",new It(r,3)),m.setAttribute("normal",new It(s,4,!0)),m.setAttribute("skinIndex",new It(a,4)),m.setAttribute("skinWeight",new It(o,4,!0)),m.setAttribute("fa",new It(l,4,!0)),m.setAttribute("pa",new It(c,4)),m.setAttribute("uw",new It(u,2)),m.setIndex(new It(f,1)),v){let g=new Float32Array(t*4);for(let S=0;S<t*4;S++)g[S]=S%4===3?v[S]/32767:v[S]/32767*.06;m.setAttribute("pz",new It(g,4)),m.setAttribute("pd",new It(b,4,!0))}if(e.morph){let g=[],S=[];for(let C=0;C<6;C++){let E=new Float32Array(t*3),R=new Float32Array(t*3),T=0;for(let p of i){let w=an.teile[p],N=bd(w);if(w.mo){let[D,H]=Object.values(w.mo)[C],X=N(Int16Array,D,w.n*4),B=N(Int8Array,H,w.n*4);for(let q=0;q<w.n;q++)for(let K=0;K<3;K++)E[(T+q)*3+K]=X[q*4+K]/32767*.06,R[(T+q)*3+K]=B[q*4+K]/127}T+=w.n}g.push(new It(E,3)),S.push(new It(R,3))}m.morphAttributes.position=g,m.morphAttributes.normal=S,m.morphTargetsRelative=!0}return m.boundingSphere=new Kn(new U(0,.05,0),1.3),m}var Wh=new Map,Pa=(i,e)=>{let t=i.join()+JSON.stringify(e||0);return Wh.has(t)||Wh.set(t,n_(i,e)),Wh.get(t)};function i_(i=an.gelenk){let e=an.knochen.map((t,n)=>{let r=new Ms;r.name=t;let s=an.eltern[n],a=i[n],o=s<0?[0,0,0]:i[s];return r.position.set(a[0]-o[0],a[1]-o[1],a[2]-o[2]),r});return e.forEach((t,n)=>{let r=an.eltern[n];r>=0&&e[r].add(t)}),e}var qh=new Map;function Zr(i){let e=new Ei,t=i.frau?an.frau.gelenk:an.gelenk,n=i_(t);e.add(n[0]),n[0].updateMatrixWorld(!0),qh.has(t)||qh.set(t,n.map(d=>d.matrixWorld.clone().invert()));let r=qh.get(t),s=new oa(n,r),a=Zh(i),o=[],l=(d,v,b=!0)=>{let m=new aa(d,v);return m.bindMode="attached",m.bind(s,new ft),m.frustumCulled=!1,m.castShadow=b,m.receiveShadow=!0,e.add(m),o.push(m),m},c=null,u=[],f=d=>an.teile[d+"_g"]?d+"_g":d;i.morph&&(c=l(Pa(["kopf_"+i.kopf],{morph:1}),a,!1),c.morphTargetInfluences=[0,0,0,0,0,0],u=[c,l(Pa(i.teile),a,!1)]);let h=l(Pa([f("kopf_"+i.kopf),...i.teile.map(f)]),a);if(i.pelze?.length){let d=Zh(i,1),v=l(Pa(i.pelze,{pelz:1,morph:i.morph}),d,!1);c&&(v.morphTargetInfluences=c.morphTargetInfluences)}return e.scale.setScalar(i.groesse||1),{g:e,b:n,INV:r,nah:u,fern:h,schritt:i.frau?an.frau.schritt:1,hub:i.frau?an.frau.hub:0,kopf:c,sk:s,netze:o,mat:a,o:i,KI:Wt,basis:n.map(d=>d.position.clone())}}function Td(i,e={}){let t=e.mat||Zh({pal:e.pal||Array.from({length:8},()=>new ke(1,1,1)),haut:e.haut,druckT:e.druckT,druck:-1,...e});e.lack&&(t.clearcoat=1,t.clearcoatRoughness=.03);let n=new Bt(Pa([i]),t);return n.castShadow=n.receiveShadow=!0,n}var Yr=new sn,Gl=new sn,qr=new U;function Ad(i,e,t,n=1,r=!0){let s=Xr.c[e],a=Xr.k.length,o=t*Xr.fps;o=(o%(s.n-1)+(s.n-1))%(s.n-1);let l=Math.floor(o),c=o-l;for(let d=0;d<a;d++){let v=(l*a+d)*4,b=((l+1)*a+d)*4;Yr.set(s.Q[v],s.Q[v+1],s.Q[v+2],s.Q[v+3]).normalize(),Gl.set(s.Q[b],s.Q[b+1],s.Q[b+2],s.Q[b+3]).normalize(),Yr.slerp(Gl,c);let m=i.b[d].quaternion;n>=1?m.copy(Yr):m.slerp(Yr,n)}let u=s.X,f=8/32767;qr.set((u[l*3]*(1-c)+u[l*3+3]*c)*f,(u[l*3+1]*(1-c)+u[l*3+4]*c)*f,(u[l*3+2]*(1-c)+u[l*3+5]*c)*f),r||(qr.x=qr.z=0),qr.multiplyScalar(i.schritt),qr.y+=i.hub;let h=i.b[0].position;return n>=1?h.copy(qr):h.lerp(qr,n),s.d}var Ed={faust:[.75,1,1,1,1],offen:[.05,.06,.06,.08,.1],locker:[.3,.35,.42,.5,.55],zeig:[.7,.02,1,1,1],hoernli:[.8,.03,1,1,.03],drei:[.9,.03,.03,.03,1],peace:[.9,.03,.03,1,1],griff:[.55,.72,.75,.78,.8],shaka:[0,1,1,1,.02],daumen:[-.15,1,1,1,1],latte:[.35,.55,.58,.6,.65]},ib=Object.keys(Ed),Xh={};function r_(i){if(Xh[i])return Xh[i];let e=l=>new U(...an.gelenk[Wt[l]]),t=l=>new U(...an.ende[Wt[l]]),n=e(i==="L"?"LeftHand":"RightHand"),r=e("finger2-1."+i).sub(n),s=e("finger5-1."+i).sub(n),a=new U().crossVectors(r,s).normalize();i==="L"&&a.negate();let o={};for(let l=1;l<6;l++)for(let c=1;c<4;c++){let u="finger"+l+"-"+c+"."+i,f=t(u).sub(e(u)).normalize(),h=new U().crossVectors(f,a).normalize();if(l===1){let d=r.clone().add(s).normalize();h.crossVectors(f,d.clone().addScaledVector(a,-.35)).normalize().negate()}o[l+"-"+c]=h}return Xh[i]=o}function Rn(i,e,t,n=1){let r=typeof t=="string"?Ed[t]:t,s=r_(e);for(let a=1;a<6;a++)for(let o=1;o<4;o++){let l=i.b[Wt["finger"+a+"-"+o+"."+e]],c=r[a-1]*(a===1?[.5,.7,.8][o-1]:[1.35,1.75,1.15][o-1]);Yr.setFromAxisAngle(s[a+"-"+o],-c),a>1&&o===1&&(t==="peace"||t==="offen"||t==="drei")&&(Gl.setFromAxisAngle(new U(0,e==="L"?1:-1,0),(3-a)*.08),Yr.premultiply(Gl)),l.quaternion.slerp(Yr,n)}}var Yh={},rb=new U;function Cr(i,e,t=new U){if(!Yh[e]){let r=c=>new U(...an.gelenk[Wt[c]]),s=r(e==="L"?"LeftHand":"RightHand"),a=r("finger2-1."+e).sub(s),o=r("finger5-1."+e).sub(s),l=new U().crossVectors(a,o).normalize();e==="L"&&l.negate(),Yh[e]=a.add(o).multiplyScalar(.5*.92).addScaledVector(l,-.03)}let n=i.b[Wt[e==="L"?"LeftHand":"RightHand"]];return n.updateWorldMatrix(!0,!1),t.copy(Yh[e]).applyMatrix4(n.matrixWorld)}var Jh={value:[new ke,new ke,new ke]},Yi={bild:{value:null},an:{value:0},groesse:{value:new Qe(1,1)}},Hl={value:Array.from({length:14},()=>new vt(0,0,0,0))},Kh={value:new vt(.02,.025,.04,.018)},Wl={value:0},La={value:1};function Cd(i=512){let e=a=>{let o=new Float32Array(a*a);for(let l=0;l<a*a;l++)o[l]=Math.random();return(l,c)=>{l*=a,c*=a;let u=Math.floor(l),f=Math.floor(c),h=l-u,d=c-f;h=h*h*(3-2*h),d=d*d*(3-2*d);let v=(b,m)=>o[(b%a+a)%a+(m%a+a)%a*a];return(v(u,f)*(1-h)+v(u+1,f)*h)*(1-d)+(v(u,f+1)*(1-h)+v(u+1,f+1)*h)*d}},t=[4,8,16,32,64,128,256].map(e),n=new Uint8Array(i*i*4),r=(a,o,l,c)=>{let u=0,f=0;for(let h=l;h<c;h++){let d=.55**(h-l);u+=t[h](a,o)*d,f+=d}return u/f};for(let a=0;a<i;a++)for(let o=0;o<i;o++){let l=o/i,c=a/i,u=(a*i+o)*4;n[u]=255*r(l,c,4,7),n[u+1]=255*r(l,c,2,6);let f=Math.abs(r(l+.02*t[4](l,c),c,1,5)-.5)*2;n[u+2]=255*Math.min(1,f*7),n[u+3]=255*r(l,c,0,3)}let s=new si(n,i,i);return s.wrapS=s.wrapT=ms,s.magFilter=rn,s.minFilter=li,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s}async function s_(i,e,t){let n=document.createElement("canvas");n.width=n.height=t;let r=n.getContext("2d",{willReadFrequently:!0}),s=new Uint8Array(t*t*4);for(let o=0;o<3;o++){let l=await createImageBitmap(await(await fetch(i+"licht_"+e+o+".webp")).blob());r.drawImage(l,0,0,t,t),l.close();let c=r.getImageData(0,0,t,t).data;for(let u=0;u<t;u++){let f=(t-1-u)*t*4,h=u*t*4;for(let d=0;d<t;d++)s[h+d*4+o]=c[f+d*4]}}let a=new si(s,t,t);return a.magFilter=rn,a.minFilter=li,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a}var a_="attribute vec2 au;attribute vec2 al;attribute vec4 ac;attribute vec2 am;varying vec2 vAu;varying vec2 vAl;varying vec4 vAc;flat varying vec2 vAm;varying vec3 vW;varying vec3 vWn;",o_=`varying vec2 vAu;varying vec2 vAl;varying vec4 vAc;flat varying vec2 vAm;varying vec3 vW;varying vec3 vWn;uniform sampler2D lk;uniform vec3 lkM;uniform vec3 gr[3];uniform sampler2D ra;uniform sampler2D at;uniform sampler2D sp;uniform float spAn;uniform vec2 spG;uniform vec4 fuss[14];uniform vec4 dunst;uniform float zeit;uniform float led;uniform float naess;
vec4 R(vec2 p){return texture2D(ra,p);}
vec2 wuv(){vec3 a=abs(vWn);return a.y>.6?vW.xz:a.x>a.z?vec2(vW.z,vW.y):vW.xy;}
`;async function Id(i,e,t,n){let{gunzipSync:r}=n,s=r(new Uint8Array(await(await fetch(i+"satz_"+e+".bin.gz")).arrayBuffer())).buffer,a=t[e],o=a.n,l=new wn,c=new Int16Array(s,a.p,o*4),u=new Float32Array(o*3);for(let v=0;v<o;v++)for(let b=0;b<3;b++)u[v*3+b]=c[v*4+b]*a.s;l.setAttribute("position",new It(u,3)),l.setAttribute("normal",new It(new Int8Array(s,a.nr,o*4),4,!0)),l.setAttribute("au",new It(new Float32Array(s,a.u,o*2),2)),l.setAttribute("al",new It(new Uint16Array(s,a.l,o*2),2,!0)),l.setAttribute("ac",new It(new Uint8Array(s,a.c,o*4),4,!0)),l.setAttribute("am",new It(new Uint8Array(s,a.m,o*2),2)),l.setIndex(new It(new Uint32Array(s,a.i,a.f*3),1));let f=new ai({roughness:.8,metalness:0,envMapIntensity:.8}),h={lk:{value:await s_(i,e,n.N)},lkM:{value:new U(...a.M)},gr:Jh,ra:{value:n.ra},at:{value:n.at},sp:Yi.bild,spAn:Yi.an,spG:Yi.groesse,fuss:Hl,dunst:Kh,zeit:Wl,led:La,naess:{value:n.naess??1}};f.onBeforeCompile=v=>{Object.assign(v.uniforms,h),v.vertexShader=a_+`
`+v.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vAu=au;vAl=al;vAc=ac;vAm=am;vW=(modelMatrix*vec4(transformed,1.)).xyz;vWn=normal;`),v.fragmentShader=o_+`
`+v.fragmentShader.replace("#include <color_fragment>",`
  int M=int(vAm.x+.5),G=int(vAm.y+.5);vec2 w=wuv();vec3 f=vAc.rgb;float hell=1.+vAc.a*3.;float ro=.8,me=0.,ho=0.;vec3 em=vec3(0.);float nass=0.,spi=0.;vec4 r1=R(w*.37),r2=R(w*.071+.31),r3=R(w*1.9);
  if(M==1){float k=r3.r*.6+r1.r*.4;f=vec3(.050,.050,.054)*(.55+.95*k)*(.7+.6*r2.g);f=mix(f,f*.45,smoothstep(.18,.04,r1.b)*.7);nass=smoothstep(.40,.60,r2.a*.65+r1.a*.35)*naess;ho=(k-.5)*.006*(1.-nass);ro=mix(.78,.06,nass);f*=mix(1.,.45,nass);spi=mix(.12,1.,nass);}
  else if(M==2){f*=vec3(.46,.455,.45)*(.62+.5*r1.g+.22*(r3.r-.5));f*=1.-.35*smoothstep(.2,.0,r2.b);float s=smoothstep(.55,.8,R(vec2(w.x*.5,w.y*.05)).g)*step(.3,abs(1.-abs(vWn.y)));f*=1.-.4*s;ho=(r3.r-.5)*.002;ro=.86;}
  else if(M==3){f*=.62*(.86+.22*r1.g);f=mix(f,vec3(.16,.08,.04),smoothstep(.74,.86,r1.g*.6+r2.g*.4)*.6);ro=.36+.2*r1.g;me=.15;}
  else if(M==4){vec2 q=w/vec2(.30,.15);float ze=floor(q.y);q.x+=.5*mod(ze,2.);vec2 c=fract(q),id=floor(q);float fu=smoothstep(.0,.035,min(c.x*2.,c.y)*.5)*smoothstep(.0,.035,min((1.-c.x)*2.,1.-c.y)*.5);float z=fract(sin(dot(id,vec2(12.98,78.23)))*43758.5);f*=.74*mix(.32,.88+.16*z,fu)*(.75+.35*r1.g);f*=1.-.5*smoothstep(1.1,.1,vW.y)*r2.g;float ab=step(.988,z)*fu;f=mix(f,vec3(.22,.2,.18),ab);ho=fu*.003+z*.0009;ro=mix(.8,.12+.10*r1.r,fu*(1.-ab));}
  else if(M==5){f=vec3(.012,.014,.018);ro=.05;}
  else if(M==6){vec2 q=vAu/vec2(1.05,.52);float ze=floor(q.y);q.x+=.5*mod(ze,2.);vec2 c=fract(q);float fu=smoothstep(0.,.03,min(min(c.x*2.,(1.-c.x)*2.),min(c.y,1.-c.y)));float z=fract(sin(dot(floor(q),vec2(12.98,78.23)))*43758.5);f*=vec3(.52,.44,.34)*(.62+.45*r1.g+.2*(r3.r-.5))*(.86+.2*z)*mix(.5,1.,fu);f*=1.-.45*smoothstep(.45,.75,R(vec2(w.x*.35,w.y*.04)).g);ho=fu*.006+(r3.r-.5)*.004;ro=.88;}
  else if(M==7){f*=.55*(.85+.25*r1.g);ro=.28+.2*r1.r;me=.85;}
  else if(M==8){vec4 a=texture2D(at,vAu);if(vAu.x>.9985)a=vec4(vec3(.92),1.-.55*smoothstep(.45,.75,r1.g));if(a.a<.02)discard;f=a.rgb*a.rgb*f;diffuseColor.a=a.a;f*=.75+.35*r1.g;ro=.5;em=a.rgb*a.rgb*(hell-1.)*1.3*led;}
  else if(M==9){vec2 q=w/vec2(.8,.8),c=fract(q);float fu=smoothstep(.0,.014,min(min(c.x,1.-c.x),min(c.y,1.-c.y)));float z=fract(sin(dot(floor(q),vec2(12.98,78.23)))*43758.5);f*=vec3(.30,.30,.31)*mix(.35,.84+.2*z,fu)*(.62+.5*r1.g+.3*(r3.r-.5));f=mix(f,vec3(.42,.32,.02)*(.6+.5*r1.g),0.);nass=smoothstep(.42,.62,r2.a*.6+r1.a*.4)*naess;ho=(r3.r*.0025+fu*.003)*(1.-nass);ro=mix(.62,.05,nass);f*=mix(1.,.5,nass);spi=mix(.22,1.,nass);}
  else if(M==10){f=vec3(.018);ro=.35;}
  else if(M==11){vec3 V=normalize(vW-cameraPosition);vec2 q=w*vec2(.9,.55)+V.xy*.35;float in_=.35+.65*R(q*.22).g;float vor=smoothstep(.45,.5,R(q*vec2(.31,.02)+.4).g);em=vAc.rgb*in_*mix(1.,.45,vor)*1.15*led;f=vec3(.01);ro=.06;}
  else if(M==12){float k=R(w*1.3).r;f=vec3(.17,.155,.14)*(.25+1.2*k)*(.7+.5*r2.g);ho=k*.05;ro=.95;}
  else if(M==13){float k=R(vec2(w.x*.2,w.y*3.)).g;f*=vec3(.34,.20,.10)*(.6+.7*k);ro=.55;}
  else if(M==0){em=vec3(7.);f=vec3(.8);}
  diffuseColor.rgb=f;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=ro;").replace("#include <metalnessmap_fragment>","float metalnessFactor=me;").replace("#include <normal_fragment_maps>","{vec3 vp=-vViewPosition;vec3 sx=dFdx(vp),sy=dFdy(vp);float na=clamp(1.4-length(sx)*60.,0.,1.);vec2 dh=vec2(dFdx(ho),dFdy(ho))*na;vec3 r1_=cross(sy,normal),r2_=cross(normal,sx);float de=dot(sx,r1_)*faceDirection;vec3 g_=sign(de)*(dh.x*r1_+dh.y*r2_);vec3 nn=abs(de)*normal-g_;normal=dot(nn,nn)>1e-20?normalize(nn):normal;}").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=M==8?em:em*(G==0?gr[0]:G==1?gr[1]:gr[2]);").replace("#include <aomap_fragment>",`{vec3 l=texture2D(lk,vAl).rgb;l=l*l*lkM;vec3 E=l.r*gr[0]+l.g*gr[1]+l.b*gr[2];float sch=1.;if(vWn.y>.5)for(int i=0;i<14;i++){vec4 b=fuss[i];if(b.w>0.){vec2 dd=vW.xz-b.xy;sch*=1.-b.w*exp(-dot(dd,dd)/(b.z*b.z));}}
  reflectedLight.indirectDiffuse+=E*material.diffuseColor*sch;reflectedLight.indirectSpecular*=min(1.,dot(E,vec3(.5))+.05)*sch;
  if(spi>0.&&spAn>.5){vec2 s=gl_FragCoord.xy/spG;s.x=1.-s.x;vec2 vz=(vec2(r1.g,r1.r)-.5)*.018+(vec2(R(w*.9).g,R(w*.9+.5).g)-.5)*.012;float ra_=ro*5.5;vec3 sb=textureLod(sp,s+vz*vec2(.6,1.6),ra_).rgb*.6+textureLod(sp,s+vz*vec2(.6,1.6)+vec2(0.,.012),ra_+1.).rgb*.4;float co=saturate(dot(geometryNormal,geometryViewDir));float fr=.035+.965*pow(1.-co,4.2);reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,vec3(0.),spi);totalEmissiveRadiance+=sb*fr*spi*mix(.75,1.15,nass);}}`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
  {float de=length(vW-cameraPosition);float a=1.-exp(-de*dunst.w*(.7+.6*R(vW.xz*.03+zeit*.01).a));gl_FragColor.rgb=mix(gl_FragColor.rgb,dunst.rgb,a);}`)},f.customProgramCacheKey=()=>"satz",f.transparent=!1,f.polygonOffset=!1;let d=new Bt(l,f);return d.receiveShadow=!0,d.matrixAutoUpdate=!1,d.name=e,d}var c_="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",$h=new Bt(new gn(2,2)),Pd=new zr,h_=new Ss(-1,1,1,-1,0,1);Pd.add($h);$h.frustumCulled=!1;var Ns=(i,e,t={})=>new jt({vertexShader:c_,fragmentShader:"varying vec2 u;"+i,uniforms:e,depthTest:!1,depthWrite:!1,defines:t}),ql=class{constructor(e,t){this.r=e,this.o=t,this.w=this.h=0;let n={type:Bn,minFilter:rn,magFilter:rn,depthBuffer:!1};this.haupt=new pn(4,4,{type:Bn,samples:t.msaa,depthBuffer:!0,depthTexture:new Ci(4,4,ci)}),this.halb=new pn(4,4,n),this.halb2=new pn(4,4,n),this.mips=Array.from({length:6},()=>new pn(4,4,n)),this.hoch=Array.from({length:5},()=>new pn(4,4,n)),this.st=[0,1].map(()=>new pn(4,4,n)),this.mRunter=Ns("uniform sampler2D t;uniform vec2 p;uniform float s;void main(){vec3 c=vec3(0.);float g=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){float w=(i==0?2.:1.)*(j==0?2.:1.);vec3 q=min(texture2D(t,u+vec2(i,j)*p*1.2).rgb,vec3(60.));if(!(q.r+q.g+q.b>=0.))q=vec3(0.);if(s>0.){float l=max(q.r,max(q.g,q.b));q*=smoothstep(s,s*2.6,l);w/=1.+l*.25;}c+=q*w;g+=w;}gl_FragColor=vec4(c/g,1.);}",{t:{value:null},p:{value:new Qe},s:{value:0}}),this.mHoch=Ns("uniform sampler2D a;uniform sampler2D b;uniform vec2 p;void main(){vec3 c=vec3(0.);c+=texture2D(b,u+vec2(-1.,-1.)*p).rgb+texture2D(b,u+vec2(1.,-1.)*p).rgb+texture2D(b,u+vec2(-1.,1.)*p).rgb+texture2D(b,u+vec2(1.,1.)*p).rgb;c+=2.*(texture2D(b,u+vec2(0.,-1.)*p).rgb+texture2D(b,u+vec2(0.,1.)*p).rgb+texture2D(b,u+vec2(-1.,0.)*p).rgb+texture2D(b,u+vec2(1.,0.)*p).rgb)+4.*texture2D(b,u).rgb;gl_FragColor=vec4(texture2D(a,u).rgb*.55+c/16.,1.);}",{a:{value:null},b:{value:null},p:{value:new Qe}}),this.mStreif=Ns("uniform sampler2D t;uniform vec2 p;void main(){vec3 c=vec3(0.);float g=0.;for(int i=-9;i<=9;i++){float w=exp(-abs(float(i))*.22);vec3 q=texture2D(t,u+float(i)*p).rgb;c+=max(q-.6,0.)*w;g+=w;}gl_FragColor=vec4(c/g,1.);}",{t:{value:null},p:{value:new Qe}}),this.mCoc=Ns("uniform sampler2D t;uniform sampler2D d;uniform vec2 kam;uniform vec4 f;uniform vec2 p;float L(float z){float n=z*2.-1.;return 2.*kam.x*kam.y/(kam.y+kam.x-n*(kam.y-kam.x));}void main(){float z=L(texture2D(d,u).r);float dz=z-f.x;dz=sign(dz)*max(0.,abs(dz)-.10-.02*f.x);float c=dz/z*f.y;c=clamp(c,-f.w,f.z);vec3 q=vec3(0.);float g=0.;for(int i=0;i<4;i++){vec3 k=min(texture2D(t,u+(vec2(i&1,i>>1)-.5)*p).rgb,vec3(7.));if(!(k.r+k.g+k.b>=0.))k=vec3(0.);float w=1./(1.+max(k.r,max(k.g,k.b)));q+=k*w;g+=w;}gl_FragColor=vec4(q/g,c);}",{t:{value:null},d:{value:null},kam:{value:new Qe},f:{value:new vt},p:{value:new Qe}}),this.mDof=Ns("uniform sampler2D t;uniform vec2 a;uniform float zufall;void main(){vec4 m=texture2D(t,u);vec3 c=m.rgb;float g=1.;float r0=abs(m.a);float an=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5)*6.283*zufall;float mr=max(r0,.0);for(int i=0;i<4;i++){float q=1.5708*float(i);mr=max(mr,-texture2D(t,u+vec2(cos(q),sin(q))*a*5.).a);}for(int i=0;i<N;i++){float k=sqrt((float(i)+.5)/float(N))*mr;float q=float(i)*2.39996+an;vec4 s=texture2D(t,u+vec2(cos(q),sin(q))*a*k);float sr=s.a>m.a?min(abs(s.a),r0*1.6+.4):abs(s.a);float w=smoothstep(k-1.,k+.6,sr);c+=mix(c/g,s.rgb,w);g+=1.;}gl_FragColor=vec4(c/g,max(r0,mr*.0+r0));}",{t:{value:null},a:{value:new Qe},zufall:{value:1}},{N:t.dof||16}),this.mEnd=Ns(`uniform sampler2D t;uniform sampler2D bl;uniform sampler2D st;uniform sampler2D un;uniform sampler2D coc;uniform float dofAn;uniform float zeit;uniform float belich;uniform vec4 stil;uniform vec3 schatten;uniform vec3 lichter;uniform float balken;uniform float schwarz;uniform vec2 gr;uniform float weiss;uniform float ab;
float z(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 agx(vec3 v){const mat3 a=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);v=a*v;v=clamp(log2(max(v,vec3(1e-6))),-12.47393,4.026069);v=(v+12.47393)/16.5;vec3 x2=v*v,x4=x2*x2;v=15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232;float l=dot(v,vec3(.2126,.7152,.0722));v=pow(max(v,vec3(0.)),vec3(1.22));v=l+1.32*(v-l);const mat3 b=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);v=b*v;return pow(max(v,vec3(0.)),vec3(2.2));}
vec3 hol(vec2 q){vec3 c=texture2D(t,q).rgb;if(!(c.r+c.g+c.b>=0.))c=vec3(0.);if(dofAn>.5){vec4 b=texture2D(un,q);float k=smoothstep(.35,1.6,max(abs(texture2D(coc,q).a),b.a));c=mix(c,b.rgb,k);}return c;}
void main(){vec2 q=u;vec2 m=q-.5;vec2 mq=gr.x>gr.y?m*vec2(1.,gr.y/gr.x):m*vec2(.72,.66);float r2=dot(mq,mq);vec2 v=m*r2*ab*.02;vec3 c=hol(q);if(ab>0.){c.r=mix(c.r,hol(q+v).r,1.);c.b=hol(q-v).b;}
c+=texture2D(bl,q).rgb*stil.x;c+=texture2D(st,q).rgb*vec3(.35,.6,1.25)*stil.y;c*=belich;c*=1.-smoothstep(.10,.75,r2*1.9)*stil.z;c=agx(c);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,stil.w);c+=schatten*(1.-smoothstep(0.,.42,l))*.10*smoothstep(-.02,.10,l);c*=mix(vec3(1.),lichter,smoothstep(.25,.9,l));c=mix(c,vec3(1.),weiss);c=pow(max(c,0.),vec3(1./2.2));float k=z(floor(gl_FragCoord.xy)+fract(zeit*7.13)*91.7)-.5;c+=k*.032*(1.-l*.6);float b=step(abs(q.y-.5),.5-balken);c*=b*(1.-schwarz);gl_FragColor=vec4(c,1.);}`,{t:{value:null},bl:{value:null},st:{value:null},un:{value:null},coc:{value:null},dofAn:{value:0},zeit:{value:0},belich:{value:1},stil:{value:new vt(.1,.5,.8,1.1)},schatten:{value:new ke(0,0,0)},lichter:{value:new ke(1,1,1)},balken:{value:0},schwarz:{value:0},gr:{value:new Qe(1,1)},weiss:{value:0},ab:{value:1}})}groesse(e,t){if(e===this.w&&t===this.h)return;this.w=e,this.h=t,this.haupt.setSize(e,t);let n=e>>1,r=t>>1;this.halb.setSize(n,r),this.halb2.setSize(n,r);let s=n,a=r;this.mips.forEach((o,l)=>{o.setSize(Math.max(2,s),Math.max(2,a)),l<5&&this.hoch[l].setSize(Math.max(2,s),Math.max(2,a)),s>>=1,a>>=1}),this.st.forEach(o=>o.setSize(Math.max(2,n>>1),Math.max(2,r>>2))),this.mEnd.uniforms.gr.value.set(e,t)}zieh(e,t){$h.material=e,this.r.setRenderTarget(t),this.r.render(Pd,h_)}male(e,t,n){let r=this.r,s=this.mEnd.uniforms;r.setRenderTarget(this.haupt),r.clear(),r.render(e,t);let a=this.mRunter.uniforms,o=this.haupt.texture,l=this.w,c=this.h;this.mips.forEach((d,v)=>{a.t.value=o,a.p.value.set(1/l,1/c),a.s.value=v?0:.9,this.zieh(this.mRunter,d),o=d.texture,l=d.width,c=d.height});let u=this.mips[5].texture,f=this.mHoch.uniforms;for(let d=4;d>=0;d--)f.a.value=this.mips[d].texture,f.b.value=u,f.p.value.set(1/this.mips[d+1].width,1/this.mips[d+1].height),this.zieh(this.mHoch,this.hoch[d]),u=this.hoch[d].texture;let h=this.mStreif.uniforms;if(h.t.value=this.mips[1].texture,h.p.value.set(2.2/this.st[0].width,0),this.zieh(this.mStreif,this.st[0]),h.t.value=this.st[0].texture,h.p.value.set(7/this.st[0].width,0),this.zieh(this.mStreif,this.st[1]),s.dofAn.value=0,this.o.dof&&n.dof>0){let d=this.mCoc.uniforms;d.t.value=this.haupt.texture,d.d.value=this.haupt.depthTexture,d.kam.value.set(t.near,t.far);let v=this.h/2/420;d.f.value.set(n.fokus,n.dof*v*22,Math.min(11,9*v+2),Math.min(13,11*v+2)),d.p.value.set(1/this.w,1/this.h),this.zieh(this.mCoc,this.halb);let b=this.mDof.uniforms;b.t.value=this.halb.texture,b.a.value.set(1/this.halb.width,1/this.halb.height),this.zieh(this.mDof,this.halb2),s.un.value=this.halb2.texture,s.coc.value=this.halb.texture,s.dofAn.value=1}s.t.value=this.haupt.texture,s.bl.value=this.hoch[0].texture,s.st.value=this.st[1].texture,s.zeit.value=n.zeit,s.belich.value=n.belich,s.balken.value=n.balken||0,s.schwarz.value=n.schwarz||0,s.weiss.value=n.weiss||0,s.ab.value=n.ab??1,s.schatten.value.copy(n.schatten),s.lichter.value.copy(n.lichter),s.stil.value.set(n.bloom??.1,n.streif??.4,n.rand??.75,n.satt??1.1),this.zieh(this.mEnd,null)}};var Xl=null;async function Qh(i,e,t,n="haare"){let[r,s]=await Promise.all([fetch(i+n+".json").then(o=>o.json()),fetch(i+n+(t?".bin.gz":".bin")).then(o=>o.arrayBuffer())]),a=s;if(t){let o=t(new Uint8Array(s));a=o.buffer.slice(o.byteOffset,o.byteOffset+o.byteLength)}Xl??(Xl={});for(let o in r)Xl[o]={...r[o],D:a};e?.(n)}var u_=i=>()=>(i=i*1664525+1013904223>>>0,i/4294967296),jh=new Map;function f_(i,e){let t=i+e;if(jh.has(t))return jh.get(t);let n=Xl[i],r=n.D,s=n.K,a=Math.floor(n.n*e),o=u_(i.length*977+n.n),l=n.m,c=new Int16Array(r,n.p,n.n*3),u=new Uint8Array(r,n.l,n.n),f=new Int16Array(r,n.q,n.g*3),h=new Int16Array(r,n.o,n.g*(s-1)*3),d=n.j!==void 0?new Uint8Array(r,n.j,n.n):null,v=n.mo!==void 0?new Int8Array(r,n.mo,n.n*18):null,b=2048,m=(W,se=Nn)=>{let J=Math.ceil(W/b),te=new Float32Array(b*J*4),_e=new si(te,b,J,ei,se);return _e.needsUpdate=!0,_e.magFilter=_e.minFilter=tn,[te,_e]},[g,S]=m(a*s),[C,E]=v?m(a*6):[null,null],R=.25/32767,T=.6/32767,p=.016,w=new Map,N=new Float32Array(n.g*3);for(let W=0;W<n.g;W++){for(let J=0;J<3;J++)N[W*3+J]=f[W*3+J]*R+l[J];let se=`${Math.floor(N[W*3]/p)},${Math.floor(N[W*3+1]/p)},${Math.floor(N[W*3+2]/p)}`;(w.get(se)||w.set(se,[]).get(se)).push(W)}let D=1-n.b,H=new Float32Array(3);for(let W=0;W<a;W++){let se=c[W*3]*R+l[0],J=c[W*3+1]*R+l[1],te=c[W*3+2]*R+l[2],_e=u[W]/255,xe=[[-1,9],[-1,9],[-1,9]],$e=Math.floor(se/p),le=Math.floor(J/p),z=Math.floor(te/p);for(let Ke=-1;Ke<2;Ke++)for(let Ze=-1;Ze<2;Ze++)for(let Xt=-1;Xt<2;Xt++){let qe=w.get(`${$e+Ke},${le+Ze},${z+Xt}`);if(qe)for(let St of qe){let Lt=(N[St*3]-se)**2+(N[St*3+1]-J)**2+(N[St*3+2]-te)**2;Lt<xe[0][1]?xe=[[St,Lt],xe[0],xe[1]]:Lt<xe[1][1]?xe=[xe[0],[St,Lt],xe[1]]:Lt<xe[2][1]&&(xe[2]=[St,Lt])}}xe[0][0]<0&&(xe[0][0]=0),xe=xe.filter(Ke=>Ke[0]>=0);let Pe=0,Ie=xe.map(Ke=>{let Ze=1/(Ke[1]+4e-6);return Pe+=Ze,Ze}),Ae=xe[0][0],Ye=Ae*7919%997/997,qt=o(),Ve=o()-.5,Ue=o()-.5,bt=o()-.5,at=o()<(n.f??.05);for(let Ke=0;Ke<s;Ke++){let Ze=(W*s+Ke)*4,Xt=Ke/(s-1),qe=0,St=0,Lt=0;if(Ke){for(let kt=0;kt<xe.length;kt++){let Re=(xe[kt][0]*(s-1)+Ke-1)*3,G=Ie[kt]/Pe*T;qe+=h[Re]*G,St+=h[Re+1]*G,Lt+=h[Re+2]*G}let Ut=(Ae*(s-1)+Ke-1)*3,Qt=Math.hypot(qe,St,Lt),on=Math.min(1,Xt/.4),V=at?0:D*on*on*(3-2*on),ln=(at?.5:.3*n.b+.03)*Qt*Xt,At=n.r??.28;qe=qe*_e+Ve*ln,St=St*_e+Ue*ln,Lt=Lt*_e+bt*ln,qe+=(N[Ae*3]+h[Ut]*T*_e+(se-N[Ae*3])*At-se-qe)*V,St+=(N[Ae*3+1]+h[Ut+1]*T*_e+(J-N[Ae*3+1])*At-J-St)*V,Lt+=(N[Ae*3+2]+h[Ut+2]*T*_e+(te-N[Ae*3+2])*At-te-Lt)*V}g[Ze]=se+qe,g[Ze+1]=J+St,g[Ze+2]=te+Lt,g[Ze+3]=Ke===0?qt:Ke===1?d?d[W]/255:0:Ke===2?Ye:_e}if(C)for(let Ke=0;Ke<6;Ke++)for(let Ze=0;Ze<3;Ze++)C[(W*6+Ke)*4+Ze]=v[(Ke*n.n+W)*3+Ze]/127*.03}let X=Math.max(4,Math.min(14,Math.round((s-1)*2+(n.locke[1]||0)*3))),B=new va,q=new Float32Array((X+1)*2*3),K=[];for(let W=0;W<=X;W++)q.set([W/X,-1,0,W/X,1,0],W*6),W<X&&K.push(W*2,W*2+1,W*2+2,W*2+1,W*2+3,W*2+2);B.setAttribute("position",new It(q,3)),B.setAttribute("normal",new It(new Float32Array(q.length).fill(.577),3)),B.setIndex(K),B.instanceCount=a,B.boundingSphere=new Kn(new U,1e4);let ie={g:B,tp:S,tm:E,n:a,e:n};return jh.set(t,ie),ie}var d_=`uniform highp sampler2D tP;uniform highp sampler2D tM;uniform float mo[6];uniform int K_;uniform mat4 HK;uniform mat4 HJ;uniform mat4 HB;uniform vec4 stil;uniform vec2 pxh;uniform vec4 sway;uniform float lang;uniform vec3 mit;varying vec3 vT;varying vec4 vH;varying vec3 vAus;varying float vW;
vec4 pk(int i,int k){int j=i*K_+k;return texelFetch(tP,ivec2(j%2048,j/2048),0);}
vec3 kurve(int i,float t,out vec3 ta){float u=t*float(K_-1);int k=min(int(u),K_-2);float f=u-float(k);vec3 b=pk(i,k).xyz,c=pk(i,k+1).xyz,a=k>0?pk(i,k-1).xyz:b*2.-c,d=k<K_-2?pk(i,k+2).xyz:c*2.-b;ta=.5*((c-a)+2.*(2.*a-5.*b+4.*c-d)*f+3.*(3.*b-3.*c+d-a)*f*f);return .5*(2.*b+(c-a)*f+(2.*a-5.*b+4.*c-d)*f*f+(3.*b-3.*c+d-a)*f*f*f);}
`,p_=`varying vec3 vT;varying vec4 vH;varying vec3 vAus;varying float vW;uniform vec3 farbe;uniform float dunkel;uniform float dichte;uniform vec3 sh[9];
float gau(float b,float x){return exp(-.5*x*x/(b*b))/(sqrt(6.2831853)*b);}
vec3 hF;float hAo;
vec3 haarS(vec3 L,vec3 V,vec3 T,vec3 C,float schat){float tl=clamp(dot(T,L),-1.,1.),tv=clamp(dot(T,V),-1.,1.),lv=dot(L,V);float cd=cos(.5*abs(asin(tv)-asin(tl)));vec3 Lp=L-tl*T,Vp=V-tv*T;float cp=dot(Lp,Vp)*inversesqrt(dot(Lp,Lp)*dot(Vp,Vp)+1e-4),ch=sqrt(clamp(.5+.5*cp,0.,1.)),su=tl+tv;vec3 S=vec3(0.);float b=.20;
 S+=gau(b*1.0,su+.07)*.25*ch*(.046+.954*pow(1.-sqrt(clamp(.5+.5*lv,0.,1.)),5.))*1.6;
 float n_=1.19/cd+.36*cd;float a=1./n_;float h=ch*(1.+a*(.6-.8*cp));float f=.046+.954*pow(1.-cd*sqrt(clamp(1.-h*h,0.,1.)),5.);vec3 Tp=pow(C,vec3(.5*sqrt(max(1.-(h*a)*(h*a),0.))/cd));S+=gau(b*.5,su-.035)*exp(-3.65*cp-3.98)*(1.-f)*(1.-f)*Tp*schat;
 f=.046+.954*pow(1.-cd*.5,5.);Tp=pow(C,vec3(.8/cd));S+=gau(b*2.,su-.14)*exp(17.*cp-16.78)*(1.-f)*(1.-f)*f*Tp*2.2;
 vec3 n=normalize(V-T*tv);float w=(dot(normalize(mix(n,vAus,.55)),L)+1.)/(4.*3.14159);w*=w*6.;float lu=dot(C,vec3(.3,.59,.11));S+=sqrt(C)*w*pow(C/max(lu,1e-3),vec3(1.-schat*.5))*.40;return S;}
`;function Dd(i,e,t,n={}){let r=f_(i,n.teil??1),s=r.e,a=new Ii({side:Tn,roughness:.5,metalness:0,envMapIntensity:0}),o={tP:{value:r.tp},tM:{value:r.tm||r.tp},mo:{value:[0,0,0,0,0,0]},K_:{value:s.K},HK:{value:new ft},HJ:{value:new ft},HB:{value:new ft},stil:{value:new vt(s.w/1e3,s.locke[0],s.locke[1],s.b)},pxh:{value:new Qe(1,1)},sway:{value:new vt},lang:{value:s.brust||0},mit:{value:new U(s.m[0],s.m[1]-.02,s.m[2]-.02)},farbe:{value:t},dunkel:{value:s.d},dichte:{value:s.s??1.5},sh:Xi.sh};a.onBeforeCompile=c=>{Object.assign(c.uniforms,o);let u=r.tm?"for(int k=0;k<6;k++)if(abs(mo[k])>.003){int j=i_*6+k;p0+=mo[k]*texelFetch(tM,ivec2(j%2048,j/2048),0).xyz;}":"";c.vertexShader=d_+c.vertexShader.replace("#include <beginnormal_vertex>",`int i_=gl_InstanceID;float t_=position.x;vec3 ta;vec3 wu=pk(i_,0).xyz;vec3 p0=kurve(i_,t_,ta);float rn=pk(i_,0).w,ki=pk(i_,1).w,hs=pk(i_,2).w;
 if(stil.y>0.){vec3 ac=normalize(pk(i_,K_-1).xyz-wu+vec3(1e-5)),qa=normalize(cross(ac,vec3(.31,.2,.93))),qb=cross(ac,qa);float ph=6.2831*(hs*7.+rn*.035+t_*stil.z*(.8+.4*fract(hs*13.)))*(fract(hs*31.)>.5?1.:-1.),am=stil.y*smoothstep(0.,.30,t_)*(.7+.6*fract(hs*17.))*(.86+.28*rn);p0+=am*(cos(ph)*qa+sin(ph)*qb);ta+=am*6.2831*stil.z*(-sin(ph)*qa+cos(ph)*qb);}
 ${u}
 mat4 M=HK*(1.-ki)+HJ*ki;if(lang>0.){float w=smoothstep(.12,.62,t_)*lang;M=M*(1.-w)+HB*w;}vec4 wp=M*vec4(p0,1.);vec3 wt=mat3(M)*ta;if(lang>0.){float s=t_*t_;wp.xyz+=sway.xyz*s;wt+=2.*t_*sway.xyz;}vec3 aus=normalize(mat3(HK)*(wu-mit));vec3 ob=wp.xyz;vec4 vp=viewMatrix*wp;vec3 vt=normalize(mat3(viewMatrix)*wt+vec3(1e-6));vec3 se=cross(vt,normalize(vp.xyz));se=normalize(se+vec3(1e-6));float pp=-vp.z*pxh.x,wb=stil.x*(1.-.65*t_*t_)*(.8+.4*rn),br=max(wb,pp*pxh.y);vW=wb/br;vT=vt;vH=vec4(t_,rn,hs,1.);vAus=mat3(viewMatrix)*aus;vec3 objectNormal=aus;`).replace("#include <begin_vertex>","vec3 transformed=ob;").replace("#include <project_vertex>","vec4 mvPosition=vp;mvPosition.xyz+=se*position.y*br*.5;gl_Position=projectionMatrix*mvPosition;"),c.fragmentShader=p_+c.fragmentShader.replace("#include <color_fragment>","hF=farbe*(.72+.45*vH.y+.40*(vH.z-.5))*dunkel;hF=clamp(mix(hF,hF*vec3(1.28,1.02,.84),vH.x*vH.x*.5),vec3(.0016),vec3(.93));hAo=mix(.16,1.,smoothstep(.0,.85,vH.x));diffuseColor.rgb=hF;").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vAus);vec3 nonPerturbedNormal=normal;float faceDirection=1.;").replace("#include <normal_fragment_maps>","").replace("#include <lights_physical_pars_fragment>",`#include <lights_physical_pars_fragment>
void RE_Direct_Haar(const in IncidentLight directLight,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in PhysicalMaterial material,inout ReflectedLight reflectedLight){vec3 L=directLight.direction;float no=dot(normalize(vAus),L),vor=smoothstep(-.6,.30,no),tief=exp(-(1.-vH.x)*dichte/max(.30,no*.8+.25))*vor;reflectedLight.directDiffuse+=directLight.color*haarS(L,geometryViewDir,normalize(vT),hF,tief)*tief;}
#undef RE_Direct
#define RE_Direct RE_Direct_Haar
`).replace("#include <aomap_fragment>","{vec3 wn=inverseTransformDirection(normalize(vAus),viewMatrix);vec3 e=max(vec3(0.),sh[0]*.886227+2.*.511664*(sh[1]*wn.y+sh[2]*wn.z+sh[3]*wn.x)+2.*.429043*(sh[4]*wn.x*wn.y+sh[5]*wn.y*wn.z+sh[7]*wn.x*wn.z)+sh[6]*(.743125*wn.z*wn.z-.247708)+.429043*sh[8]*(wn.x*wn.x-wn.y*wn.y));vec3 vd=normalize(vViewPosition);float gl=sqrt(max(0.,1.-pow(dot(normalize(vT),vd),2.)));reflectedLight.indirectDiffuse=e*(sqrt(hF)*hF*.55+hF*.25+.010*gl)*hAo;reflectedLight.indirectSpecular=vec3(0.);}")},a.customProgramCacheKey=()=>"haar"+(r.tm?1:0);let l=new Bt(r.g.clone(),a);return l.geometry.instanceCount=r.n,l.frustumCulled=!1,l.receiveShadow=!0,l.castShadow=!1,l.matrixAutoUpdate=!1,l.renderOrder=1,l.userData={u:o,q:r},l}var Ld=new U,lb=new Qe;function Nd(i,e,t,n=1){for(let r of i.haare||[]){if(r.visible=i.g.visible,!r.visible)continue;let{u:s,q:a}=r.userData,o=i.b,l=(h,d)=>{o[d].updateWorldMatrix(!0,!1),h.multiplyMatrices(o[d].matrixWorld,i.INV[d])};if(l(s.HK.value,Wt.Head),l(s.HJ.value,Wt.jaw),s.lang.value&&l(s.HB.value,Wt.Spine1),i.kopf)for(let h=0;h<6;h++)s.mo.value[h]=i.kopf.morphTargetInfluences[h];Ld.setFromMatrixPosition(o[Wt.Head].matrixWorld);let c=Math.max(.15,Ld.distanceTo(e.position)),u=2*Math.tan(e.fov*Math.PI/360)/t;s.pxh.value.set(u,.72);let f=s.stil.value.x/(u*c);r.geometry.instanceCount=Math.max(60,Math.floor(a.n*Math.min(1,Math.max(.035,f*3.6*n))))}}var{sin:vn,cos:eu,PI:Wn,abs:g_,min:hb,max:ub,floor:Ud}=Math,Od=(i,e=0,t=1)=>i<e?e:i>t?t:i,Fd=(i,e,t)=>i+(e-i)*t,Yl=(i,e,t)=>(t=Od((t-i)/(e-i)),t*t*(3-2*t)),Cn=i=>{let e=vn(i*127.1+311.7)*43758.5453;return e-Ud(e)},tu=new U(0,1,0);function zd(i){let{sz:e,D:t,ding:n,cam:r,Z:s,G:a,puls:o,puls2:l,welt:c,armIK:u,stell:f,X:h,M:d,MI:v,FL:b,stufe:m,rauchT:g,schwenk:S,requ:C,lin:E,W:R,P:T,hell:p,druckT:w,auto:N,AU:D}=i,H=(()=>{let G=document.createElement("canvas");G.width=512,G.height=232;let Y=G.getContext("2d"),ge=Y.createLinearGradient(0,0,512,232);ge.addColorStop(0,"#cfe6d2"),ge.addColorStop(.5,"#e9efd8"),ge.addColorStop(1,"#bfdcc6"),Y.fillStyle=ge,Y.fillRect(0,0,512,232),Y.strokeStyle="#3f8a5c",Y.lineWidth=1;for(let j=0;j<26;j++){Y.globalAlpha=.35,Y.beginPath();for(let ue=0;ue<=512;ue+=8){let fe=116+vn(ue*.03+j*.24)*(20+j*3.4);ue?Y.lineTo(ue,fe):Y.moveTo(ue,fe)}Y.stroke()}Y.globalAlpha=1,Y.lineWidth=8,Y.strokeStyle="#22603c",Y.strokeRect(12,12,488,208),Y.lineWidth=2,Y.strokeRect(22,22,468,188),Y.fillStyle="#f3f6e8",Y.beginPath(),Y.ellipse(256,116,74,84,0,0,7),Y.fill(),Y.stroke(),Y.fillStyle="#22603c";let M=256,x=118,L=78;Y.beginPath(),Y.moveTo(M-L*.42,x-L*.5),Y.lineTo(M+L*.42,x-L*.5),Y.lineTo(M+L*.3,x+L*.62),Y.lineTo(M-L*.3,x+L*.62),Y.fill(),Y.beginPath(),Y.roundRect(M-L*.5,x-L*.7,L,L*.2,4),Y.fill(),Y.fillStyle="#e9efd8",Y.fillRect(M-L*.38,x-L*.12,L*.76,L*.34),Y.fillStyle="#22603c",Y.font='900 60px "Dela Gothic One",Impact,sans-serif',Y.textAlign="center";for(let j of[88,424])Y.fillText("100",j,92);Y.font='900 26px "Dela Gothic One",Impact,sans-serif';for(let j of[88,424])Y.fillText("LATTE",j,186);let ee=new cr(G);return ee.colorSpace=Dn,ee.anisotropy=8,ee})(),X=(G,Y="bild")=>(G.onBeforeCompile=ge=>{ge.uniforms.sh=Xi.sh,ge.fragmentShader=`uniform vec3 sh[9];
`+ge.fragmentShader.replace("#include <aomap_fragment>","{vec3 wn=inverseTransformDirection(normal,viewMatrix);reflectedLight.indirectDiffuse+=max(vec3(0.),sh[0]*.886+1.023*(sh[1]*wn.y+sh[2]*wn.z+sh[3]*wn.x))*material.diffuseColor*.32;}")},G.customProgramCacheKey=()=>Y,G),B=(G,Y,ge,M)=>{let x=new jn(ge,Y,G);return x.geometry.setAttribute("s",new $n(new Float32Array(Array.from({length:G*4},(L,ee)=>Cn(ee*1.37+G))),4)),x.frustumCulled=!1,x.renderOrder=M,x.visible=!1,e.add(x),x},q=B(m?300:130,new jt({side:Tn,uniforms:{ze:{value:0},t:{value:H},li:{value:new ke},m:{value:new U},an:{value:1}},vertexShader:"attribute vec4 s;uniform float ze;uniform float an;uniform vec3 m;varying vec2 u;varying float n;varying float sh;void main(){u=uv;float l=ze*(.62+s.y*.36);vec3 p=m+vec3((s.x-.5)*11.+sin(ze*1.5+s.w*20.)*.32,5.2-mod(l+s.z*5.4,5.4),(s.w-.5)*9.+cos(ze*1.2+s.x*20.)*.32);float a=ze*(1.6+s.x*3.4)+s.y*9.,b=ze*(1.+s.w*2.4)+s.z*9.;vec3 q=vec3(position.xy*vec2(.235,.107),0.);q.z=.016*cos(position.x*3.1416*1.4+ze*6.*(s.y-.3)+s.x*6.);q=mat3(cos(b),0.,-sin(b),0.,1.,0.,sin(b),0.,cos(b))*(mat3(1.,0.,0.,0.,cos(a),sin(a),0.,-sin(a),cos(a))*q);n=abs(cos(a)*cos(b));sh=.6+.4*sin(position.x*5.+a);gl_Position=projectionMatrix*viewMatrix*vec4(p+q*step(s.z*.999,an),1.);}",fragmentShader:"varying vec2 u;varying float n;varying float sh;uniform sampler2D t;uniform vec3 li;void main(){vec3 c=texture2D(t,u).rgb;gl_FragColor=vec4(c*li*(.55+1.25*pow(max(n,0.),1.6))*sh,1.);}"}),new gn(1,1,5,1),2),K=(()=>{let G=[],Y=[],ge=[];for(let L=0;L<9;L++){let ee=(L/8-.5)*1.75,j=(L-9/2)*.0016;for(let ue=0;ue<=6;ue++)for(let fe of[-1,1]){let Q=.012+ue/6*.15,re=fe*.0345,ye=.01*vn(ue/6*Wn),Le=G.length/3;G.push(re*eu(ee)+Q*vn(ee),Q*eu(ee)-re*vn(ee),j+ye),Y.push(ue/6,fe*.5+.5),ue<6&&fe===-1&&ge.push(Le,Le+1,Le+2,Le+1,Le+3,Le+2)}}let x=new wn;return x.setAttribute("position",new mn(G,3)),x.setAttribute("uv",new mn(Y,2)),x.setIndex(ge),x.computeVertexNormals(),x})(),ie=X(new ai({map:H,side:Tn,roughness:.8})),W=[0,1,2,3].map(()=>{let G=new Bt(K,ie);return G.castShadow=!0,G.visible=!1,e.add(G),G}),se=new Vi(.165,.028,.075),J=[1,1,0,0,1,1].map(G=>G?X(new ai({color:E(.42,.5,.4),roughness:.9})):ie),te=new jn(se,J,70);te.castShadow=te.receiveShadow=!0,te.frustumCulled=!1,te.visible=!1,e.add(te);{let G=new ft,Y=new sn,ge=new On,M=0;for(let x=0;x<5&&M<70;x++){let L=4-x;for(let ee=-L;ee<=L;ee++)for(let j=-1;j<=1;j++)M>=70||g_(j)>1-(x>3)||(Y.setFromEuler(ge.set(0,(Cn(M)-.5)*.35,0)),G.compose(new U(ee*.172+(Cn(M+5)-.5)*.02,.014+x*.0285,j*.082+(Cn(M+9)-.5)*.012),Y,new U(1,1,1)),te.setMatrixAt(M++,G))}te.count=M}let _e=n("butterscheibe"),xe=new jn(_e.geometry,_e.material,48);xe.castShadow=!0,xe.frustumCulled=!1,xe.visible=!1,e.add(xe);let $e=B(m?320:140,new jt({transparent:!0,depthWrite:!1,blending:xi,uniforms:{ze:{value:0},x:{value:[new U(0,-9,0),new U(0,-9,0),new U(0,-9,0)]}},vertexShader:"attribute vec4 s;uniform float ze;uniform vec3 x[3];varying float a;varying vec2 u;vec3 ort(float l){int k=int(s.z*2.999);vec3 v=vec3((s.x-.5)*.9,1.9+s.y*1.5,(s.w-.5)*.9);float t=l*.42;return x[k]+v*t-vec3(0.,3.4*t*t,0.);}void main(){u=uv;float l=fract(s.w*7.3+s.x+ze*2.3);vec4 c=viewMatrix*vec4(ort(l),1.),d=viewMatrix*vec4(ort(l+.03),1.);vec2 r=normalize(d.xy-c.xy+1e-5);float L=length(d.xy-c.xy)+.004;c.xy+=r*position.y*L*1.3+vec2(-r.y,r.x)*position.x*.0055;a=(1.-l*l);gl_Position=projectionMatrix*c;}",fragmentShader:"varying float a;varying vec2 u;void main(){gl_FragColor=vec4(vec3(9.,6.2,3.)*a*(1.-abs(u.x*2.-1.)),1.);}"}),new gn(1,1),9),le=22,z=new jn(new gn(1,1),new jt({transparent:!0,depthWrite:!1,blending:xi,vertexShader:"varying vec2 u;varying vec3 f;void main(){u=uv*2.-1.;f=instanceColor;vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);float s=length(instanceMatrix[0].xyz);c.xy+=position.xy*s;c.z+=.035;gl_Position=projectionMatrix*c;}",fragmentShader:"varying vec2 u;varying vec3 f;void main(){float d=length(u);vec2 q=abs(u);float a=exp(-d*11.)*1.3+.55*exp(-q.x*46.)*exp(-q.y*4.5)+.55*exp(-q.y*46.)*exp(-q.x*4.5);a*=1.-smoothstep(.75,1.,d);gl_FragColor=vec4(f*a,1.);}"}),le);z.instanceColor=new $n(new Float32Array(le*3),3),z.frustumCulled=!1,z.renderOrder=10,e.add(z);let Pe=m?22:10,Ie=new jn(new gn(1,1),new jt({transparent:!0,depthWrite:!1,uniforms:{t:{value:g},f:{value:new ke}},vertexShader:"attribute vec4 d;varying vec2 u;varying float a;void main(){vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);float q=cos(d.x),s=sin(d.x);c.xy+=mat2(q,s,-s,q)*position.xy*d.y;u=uv;a=d.z*smoothstep(.15,.9,-c.z);gl_Position=projectionMatrix*c;}",fragmentShader:"varying vec2 u;varying float a;uniform sampler2D t;uniform vec3 f;void main(){float k=texture2D(t,u).a*a;gl_FragColor=vec4(f*(.55+.7*u.y),k);}"}),Pe);Ie.geometry.setAttribute("d",new $n(new Float32Array(Pe*4),4)),Ie.frustumCulled=!1,Ie.renderOrder=6,Ie.visible=!1,e.add(Ie);let Ae={lampe:new U(1,1,1)};for(let G=0;G<5;G++)n("lila","lila"+G);for(let G=0;G<3;G++)n("champ","champ"+G);for(let G of["flasche","pumpe","pumpe_v","butter","butterstapel","butterfaecher","teller"])n(G);n("riese","riese",{lampe:new U(0,1,1)});for(let G=3;G<=10;G++)n("stange","stange"+G);let Ye=new Bt(new hr(.0042,.003,1,12,14,!0),new Ii({color:E(.3,.03,.62),roughness:.06,emissive:E(.05,.004,.11)}));Ye.geometry.translate(0,-.5,0),Ye.visible=!1,Ye.frustumCulled=!1,e.add(Ye);let qt=(()=>{let G=document.createElement("canvas");G.width=512,G.height=256;let Y=G.getContext("2d");Y.clearRect(0,0,512,256),Y.fillStyle="#f6c012",Y.font="400 210px Dreh,Impact,sans-serif",Y.textAlign="center",Y.textBaseline="middle",Y.fillText("DEA",256,136);let ge=new cr(G);return ge.colorSpace=Dn,ge.anisotropy=8,ge})(),Ve=null;if(v){Ve=new Bt(new hr(.0925,.0965,.044,20,1,!0,-.42,.84),X(new ai({map:qt,transparent:!0,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2})));let G=an.frau.gelenk[Wt.Head];Ve.position.set(0-G[0],.728-G[1],.0135-G[2]),Ve.rotation.x=-.2,v.b[Wt.Head].add(Ve),Ve.frustumCulled=!1}let Ue=(G,Y,ge)=>new U(G,Y,ge),bt=G=>G.g.rotation.y,at=(G,Y)=>Ue(0,0,0).setFromMatrixPosition(c(G,Y).matrixWorld),Ke=(G,Y)=>Y.applyAxisAngle(tu,bt(G)),Ze=(G,Y,ge=-1)=>Ke(G,Ue(Y==="Left"?.7:-.7,ge,-.15)),Xt=0,qe=0,St=0,Lt=0,Ut=0,Qt=0,on=new ft,V=new sn,ln=new ft().makeScale(0,0,0),At={lila(G,Y="Left",ge={}){if(!G.g.visible||Xt>4)return;let M=Y==="Left"?1:-1,x=ge.hoch?.2:0,L=at(G,"Neck").add(Ke(G,Ue(M*(ge.x??.23),-.17+x+.035*vn(s.s*Wn)+(ge.y||0),ge.z??.3)));u(G,Y,L,Ze(G,Y),ge.w??.96),Rn(G,Y[0],"latte"),G.g.updateMatrixWorld(!0);let ee=t["lila"+Xt++],j=Cr(G,Y[0],Ue(0,0,0));ee.visible=!0,ee.position.copy(j).add(Ue(0,.012,0)),ee.rotation.set(.1*vn(s.s*Wn/2),bt(G),.1*vn(s.s*Wn)*M)},champ(G,Y="Right",ge={}){if(!G.g.visible||qe>2)return;let M=Y==="Left"?1:-1,x=at(G,"Neck").add(Ke(G,Ue(M*.27,.3+.05*vn(s.s*Wn),.2)));u(G,Y,x,Ze(G,Y,-.3),.97),Rn(G,Y[0],"griff"),G.g.updateMatrixWorld(!0);let L=t["champ"+qe],ee=Cr(G,Y[0],Ue(0,0,0));L.visible=!0,L.rotation.set(.1,bt(G),-M*.12+.1*vn(s.s*Wn/2),"YXZ"),L.position.copy(ee).add(Ue(0,-.215,0).applyEuler(L.rotation)),$e.visible=!0,$e.material.uniforms.x.value[qe++].set(.004,.4,0).applyEuler(L.rotation).add(L.position)},faecher(G,Y="Right",ge={}){if(!G.g.visible||St>3)return;let M=Y==="Left"?1:-1,x=vn(s.s*Wn),L=at(G,"Neck").add(Ke(G,Ue(M*(.2+.05*x),-.02+.03*x,.3)));u(G,Y,L,Ze(G,Y),.96),Rn(G,Y[0],"griff"),G.g.updateMatrixWorld(!0);let ee=W[St++];ee.visible=!0,ee.position.copy(Cr(G,Y[0],Ue(0,0,0))),ee.rotation.set(-.15,bt(G)-M*.15,-M*.1+.28*x,"YXZ")},pumpe(G,Y={}){if(!G.g.visible)return;let ge=Yl(0,.12,s.s%2)*(1-Yl(.12,.34,s.s%2)),M=Ke(G,Ue(.42+.05*vn(s.s*Wn/2),1,.28)).normalize(),x=at(G,"Neck").add(Ke(G,Ue(-.17,-.3,.27)));u(G,"Right",x,Ze(G,"Right",-.4),1),Rn(G,"R","griff"),G.g.updateMatrixWorld(!0);let L=Cr(G,"R",Ue(0,0,0)),ee=t.pumpe,j=t.pumpe_v;V.setFromUnitVectors(Ue(0,0,1),M),ee.visible=j.visible=!0,ee.quaternion.copy(V),j.quaternion.copy(V);let ue=Ue(0,-.03,-.075).applyQuaternion(V);ee.position.copy(L).sub(ue),j.position.copy(ee.position).addScaledVector(M,-.075*ge),u(G,"Left",Ue(0,0,.325).applyQuaternion(V).add(j.position),Ze(G,"Left"),1),Rn(G,"L","griff");let fe=Y.schuss&&s.s%4<.35?1-s.s%4/.35:0;fe>0&&Ut<le&&At.funkel(Ue(0,.052,.72).applyQuaternion(V).add(ee.position),1.1*fe,E(26*fe,15*fe,6*fe))},butterTelefon(G){let Y=vn(s.s*Wn),ge=at(G,"Head"),M=ge.clone().add(Ke(G,Ue(-.165,0+.006*Y,.05)));u(G,"Right",M,Ze(G,"Right",-.55),1),Rn(G,"R","latte"),G.g.updateMatrixWorld(!0);let x=t.butterstapel;x.visible=!0,x.scale.setScalar(1.22),x.position.copy(ge).add(Ke(G,Ue(-.15,.035+.006*Y,.06))),x.rotation.set(0,bt(G)+.55,Wn/2+.28+.04*Y,"YXZ")},butterFaecher(G,Y="Left"){let ge=Y==="Left"?1:-1,M=vn(s.s*Wn),x=at(G,"Neck").add(Ke(G,Ue(ge*(.21+.05*M),-.08+.04*M,.33)));u(G,Y,x,Ze(G,Y),1),Rn(G,Y[0],"griff"),G.g.updateMatrixWorld(!0);let L=t.butterfaecher;L.visible=!0,L.position.copy(Cr(G,Y[0],Ue(0,0,0))),L.rotation.set(-.12,bt(G)-ge*.15,-ge*.1+.25*M,"YXZ")},butterRegen(G){let Y=s.s*2%1,ge=Yl(0,.5,Y)*(1-Yl(.55,1,Y)),M=at(G,"Neck"),x=M.clone().add(Ke(G,Ue(.05,-.3,.38))),L=t.butterstapel;u(G,"Left",x.clone().add(Ke(G,Ue(.055,-.045,-.02))),Ze(G,"Left"),1),Rn(G,"L","offen"),L.visible=!0,L.scale.setScalar(1.22),L.position.copy(x),L.rotation.set(.12,bt(G)+.15,0,"YXZ");let ee=x.clone().add(Ke(G,Ue(-.06+.03*ge,.125+.05*ge,-.02+.17*ge)));u(G,"Right",ee,Ze(G,"Right",-.5),1),Rn(G,"R","offen"),xe.visible=!0;let j=xe.count,ue=s.s*4;for(let fe=0;fe<j;fe++){let Q=Ud(ue)-fe,re=(ue-Q)*.25*60/95;if(Q<0||re<0){xe.setMatrixAt(fe,ln);continue}let ye=Ue((Cn(Q)-.5)*2,2+Cn(Q+3)*1.7,.25+Cn(Q+7)*1).applyAxisAngle(tu,bt(G)),Le=x.clone().add(Ue(0,.08,0)).addScaledVector(ye,re);Le.y-=4.9*re*re,Le.y<.01&&(Le.y=.008),V.setFromEuler(new On(Le.y<.012?0:re*(7+Cn(Q+1)*6),Cn(Q+2)*6,Le.y<.012?0:re*(4+Cn(Q+5)*5))),on.compose(Le,V,Ue(1,1,1)),xe.setMatrixAt(fe,on)}xe.instanceMatrix.needsUpdate=!0},geld(G=1,Y=-3.4){q.visible=!0,q.material.uniforms.m.value.set(0,0,Y),q.material.uniforms.an.value=G},berg(G,Y,ge=0){te.visible=!0,te.position.set(G,0,Y),te.rotation.y=ge},qualm(G=1){if(!D.visible)return;Ie.visible=!0;let Y=Ie.geometry.attributes.d,ge=Ue(0,0,0);for(let M=0;M<Pe;M++){let x=(Cn(M+.5)+s.t*(.55+.3*Cn(M+2)))%1,L=M%2?1:-1;ge.set(L*(.86+x*.5*Cn(M+4)),.18+x*(.55+Cn(M+6)*.7),-1.42-x*(1.4+Cn(M+8)*1.6)).applyAxisAngle(tu,D.rotation.y).add(D.position),Ie.setMatrixAt(M,on.makeTranslation(ge.x,ge.y,ge.z)),Y.setXYZW(M,Cn(M+3)*6+s.t*(Cn(M)-.5),.5+x*2.3,vn(Wn*Math.pow(x,.6))*.55*G,0)}Y.needsUpdate=Ie.instanceMatrix.needsUpdate=!0,Ie.material.uniforms.f.value.copy(a[1]).multiplyScalar(.1).add(new ke().copy(a[2]).multiplyScalar(.08)).add(new ke().copy(a[0]).multiplyScalar(.1))},wald(G){for(let[Y,ge,M,x]of G){if(Qt>=b.length-6)break;let L=t["stange"+(3+Qt)],ee=b[6+Qt++];if(!L||!ee)break;let j=Y*Fd(1,s.breit,.75);L.visible=ee.visible=!0,L.position.set(j,(x||0)+.54,ge),L.scale.set(1.1,1.55,1.1),L.rotation.set(-.08,.12*vn(j*3),.1*vn(s.s*Wn/4+Y*2),"YXZ"),ee.quaternion.copy(L.quaternion),ee.position.set(0,.78,0).applyQuaternion(L.quaternion).add(L.position),ee.scale.set(Y>0?-1.12:1.12,1.12,1),ee.userData.u.ze.value=s.t+Y,ee.userData.u.wu.value=1,ee.material.map.offset.set(M%3/3,M<3?.5:0)}},funkel(G,Y,ge){Ut>=le||(z.setMatrixAt(Ut,on.makeScale(Y,Y,Y).setPosition(G)),z.setColorAt(Ut++,ge))},eis(){for(let[G,Y]of[...d,v].entries()){if(!Y||!Y.g.visible)continue;let ge=Y.g.position.distanceTo(r.position),M=Od(ge*.036,.022,.22)*(r.fov/38);(Y===v?[["Head",.075,-.045,.03],["Hips",.02,.07,.13],["LeftForeArm",0,-0,0,"LeftHand"]]:[["Spine1",.004,G===1?-.02:.03,.215],["Spine1",.055,.09,.17],["Spine1",-.05,.05,.19],["LeftHand",0,.02,0],["RightHand",0,.02,0]]).forEach(([L,ee,j,ue],fe)=>{let Q=(s.t*(1.1+.5*Cn(fe+G*7))+Cn(fe*3+G))%1,re=Q<.22?vn(Q/.22*Wn):0;if(re<.05)return;let ye=Ue(ee,j,ue).applyMatrix4(c(Y,L).matrixWorld);At.funkel(ye,M*(.6+.6*re),E(5*re,5*re,5.6*re))})}},michelle(G,Y,ge,M="sal1",x=0,L={}){if(v)return f(v,{x:G,z:Y,r:ge,c:M,ab:x,h:[["offen","locker","zeig"],["offen","hoernli","locker"]],froh:.45,wi:1.1,bl:.55,hoch:.3,...L})},becher(G,Y,ge,M,x=-1.35){let L=t.riese,ee=t.teller;L.visible=ee.visible=!0;let j=s.t*.35;for(let P of[L,ee])P.position.set(G,0,Y),P.rotation.y=j;L.material.userData.u.lampe.value.x=Fd(ge,M,s.k),ee.material.userData.u.lampe.value.z=3+3*o(0,3);let ue=s.s*Wn,fe=.88+.13*vn(ue*.5),Q=.335+(fe-.1)*.127+.03,re=x+Wn+.42*vn(ue)+.05,ye=.86,Le=At.michelle(G-vn(x)*-ye*-1,Y+eu(x)*-ye*-1,x,"steh",2,{eng:1,wi:1.5,bl:.35,froh:.6});return{ho:fe,ra:Q,w:ue}}};return{A:At,vorher:()=>{Xt=qe=St=Lt=Ut=Qt=0;for(let G of W)G.visible=!1;q.visible=te.visible=xe.visible=$e.visible=Ie.visible=Ye.visible=!1,$e.material.uniforms.x.value.forEach(G=>G.set(0,-9,0))},nachher:()=>{At.eis();for(let G=Ut;G<le;G++)z.setMatrixAt(G,ln);if(z.instanceMatrix.needsUpdate=z.instanceColor.needsUpdate=!0,z.count=le,q.visible){let G=q.material.uniforms;G.ze.value=s.t,G.li.value.copy(a[1]).add(a[2]).multiplyScalar(.1).add(new ke(.62,.58,.52))}$e.material.uniforms.ze.value=s.t},strahl:Ye,v:Ue,or:at,dr:Ke,pol:Ze,D:t}}var Bd=60/95,Zl=Bd*4,nu=.15,iu=68,lt=Math.sin,In=Math.cos,Mt=Math.PI,Ir=Math.abs,ui=Math.min,bn=Math.max,Ji=Math.floor,Ki=(i,e=0,t=1)=>i<e?e:i>t?t:i,O=(i,e,t)=>i+(e-i)*t,Zt=(i,e,t)=>(t=Ki((t-i)/(e-i)),t*t*(3-2*t)),Zi=i=>{let e=lt(i*127.1+311.7)*43758.5453;return e-Ji(e)},Da=(i,e=0)=>lt(i*1.7+e)*.5+lt(i*2.9+e*2.3)*.3+lt(i*5.3+e*4.1)*.2,st=(i,e,t)=>new ke().setRGB(i,e,t,yr),Fs=i=>new ke(i),v_=["#f8d6b4","#efc096","#d89e6e","#a86e46","#7c4c2e"],x_=["#1a1a24","#2a1c18","#4a2c1a","#7a4a22","#c88a3a","#f0cc6a","#b84a1e","#9a9aa8","#ff7ab8","#4ab4f0"],Jl=["#f4f6fc","#1f2433","#8a94ac","#e0143c","#ff8a2a","#ffd24a","#3ab86a","#0f5a4a","#22b8b0","#3a8af0","#2c4482","#7a4af0","#ff7ab8","#8a5a30"];async function kd(i){let e=i.weg||"./",t=i.stufe??2,n=new Bl({canvas:i.leinwand,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!i.fest});n.shadowMap.enabled=!0,n.shadowMap.type=kr,n.toneMapping=_i,n.outputColorSpace=yr,n.info.autoReset=!1;let r=new ql(n,{msaa:t>1?4:t?2:0,dof:t>1?22:t?12:0}),s=new zr;s.background=new ke(0,0,0);let a=new Un(35,1,.06,140),o=0,l=()=>i.fort?.(ui(1,++o/21)),c=(_,A={})=>new Promise((ae,ce)=>new pa().load(e+_,ne=>{ne.anisotropy=8,Object.assign(ne,A),l(),ae(ne)},null,ce));await Promise.all([wd(e,l,Ia),Qh(e,l,Ia),Qh(e,l,Ia,"haare_f")]);let u=await(await fetch(e+"saetze.json")).json(),[f,h,d,v,b,m]=await Promise.all([c("haut_f.webp"),c("haut_h.webp"),c("haut_d.webp"),c("druck.webp"),c("graffiti.webp"),fetch(e+"lippen.bin").then(_=>_.arrayBuffer())]),g=new Uint8Array(m),S=Cd(t?512:256),C={};for(let[_,A,ae]of[["p","perron",.75],["u","unterfuehrung",.9],["v","vorplatz",1]])C[_]=await Id(e,A,u,{gunzipSync:Ia,ra:S,at:b,N:t?2048:1024,naess:ae}),C[_].visible=!1,s.add(C[_]),l();let E=await Promise.all([c("../fest/nacht.webp"),c("../fest/stadt.webp")]).then(([_,A])=>{let ae=new hr(72,72,43,48,1,!0,-2,4),ce=new Bt(ae,new jt({side:zn,depthWrite:!1,uniforms:{a:{value:_},b:{value:A},h:{value:s.background}},vertexShader:"varying vec2 u;void main(){u=vec2(1.-uv.x,uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D a;uniform sampler2D b;uniform vec3 h;void main(){vec3 c=texture2D(a,u).rgb,d=texture2D(b,u).rgb;float r=smoothstep(0.,.05,u.x)*smoothstep(1.,.95,u.x);gl_FragColor=vec4(h+(c*c*1.5+d*d*1.6)*r,1.);}"}));return ce.position.set(0,19.5,-4),ce.renderOrder=-5,ce.visible=!1,s.add(ce),ce}).catch(()=>null),R=_=>{let A=new ga(16777215,0,26,.55,.75,2);return s.add(A,A.target),_&&(A.castShadow=!0,A.shadow.mapSize.set(t>1?2048:1024,t>1?2048:1024),A.shadow.camera.near=.8,A.shadow.camera.far=18,A.shadow.bias=-6e-4,A.shadow.normalBias=.012,A.shadow.radius=3),A},T=R(1),p=R(),w=R(),N=Jh.value,D={},H,X,B=(_,A=1.35,ae=0)=>{H??(H=new Rr(24,{type:Nn})),X??(X=new ur(.1,120,H));let ce=[];for(let ne=0;ne<3;ne++){N.forEach((it,tt)=>it.setScalar(tt===ne?1:0)),La.value=ne?0:.4,X.position.set(0,A,ae),X.update(n,s);let be=24,Ee=Array.from({length:9},()=>[0,0,0]),me=new Float32Array(be*be*4),ze=0;for(let it=0;it<6;it++){n.readRenderTargetPixels(H,0,0,be,be,me,it);for(let tt=0;tt<be;tt++)for(let Be=0;Be<be;Be++){let Je=(Be+.5)/be*2-1,Ge=(tt+.5)/be*2-1,ut=[[-1,-Ge,Je],[1,-Ge,-Je],[-Je,1,Ge],[-Je,-1,-Ge],[-Je,-Ge,1],[Je,-Ge,-1]][it],pt=Math.hypot(...ut),[Rt,Vt,Pt]=ut.map(Gt=>Gt/pt),Jt=4/(pt*pt*pt*be*be);ze+=Jt;let Sn=[.282095,.488603*Vt,.488603*Pt,.488603*Rt,1.092548*Rt*Vt,1.092548*Vt*Pt,.315392*(3*Pt*Pt-1),1.092548*Rt*Pt,.546274*(Rt*Rt-Vt*Vt)],cn=(tt*be+Be)*4;for(let Gt=0;Gt<9;Gt++)for(let $t=0;$t<3;$t++)Ee[Gt][$t]+=ui(me[cn+$t],40)*Sn[Gt]*Jt}}ce.push(Ee)}return ce},q=_=>{for(let A in C)C[A].visible=A===_;E&&(E.visible=_==="v")},K=st(1,1,1),ie=(_,A,ae,ce,ne,be)=>[K,_,A,ae,ce,ne,be,K],W={haut:h,druckT:v},se=[Zr({...W,kopf:"mamba",morph:1,pal:ie(st(.014,.014,.016),st(.011,.012,.015),st(.75,.75,.73),st(.02,.024,.032),st(.018,.013,.01),st(.7,.52,.41)),gold:1,druck:-1,teile:["haende","dekollete","hoodie","kapuze","kordel","tasche","trainer","streifen","schuh","senkel","muetze_m","bommel","brille_m","kette_m","panzer_m","schmuck"],pelze:["bart_m","braue_m"]}),Zr({...W,kopf:"jeko",morph:1,druck:1,pal:ie(st(.13,.045,.42),st(.1,.105,.12),st(.75,.18,.02),st(.55,.012,.03),st(.055,.028,.013),st(.86,.72,.64)),teile:["haende","dekollete","hoodie","kapuze","kordel","tasche","shorts","beine","schuh","senkel","hoerer_j","kette_m","panzer_m","schmuck"],gold:1,pelze:["haar_j","bart_sj","braue_j"],groesse:1.05}),Zr({...W,kopf:"maho",morph:1,druck:0,pal:ie(st(.42,.012,.022),st(.035,.065,.17),st(.75,.75,.73),st(.48,.012,.022),st(.02,.012,.008),st(.66,.48,.36)),teile:["haende","arme","dekollete","trikot","kragen_t","jeans","schuh","senkel","kappe_m","kette_t","kette_h","panzer_t","schmuck"],gold:1,pelze:["haar_h","bart_sh","bart_z","braue_h"],groesse:.98})],J=(_,A,ae,ce=-1,ne=1,be)=>Zr({...W,haut:_==="afro"?d:h,kopf:_+(t>1,"_g"),druck:ce,pal:ae,teile:["haende_g","schuh_g",...A],pelze:be,groesse:ne}),te=st(.03,.03,.034),_e=st(.72,.72,.7),xe=st(.78,.62,.52),$e=st(1,1,1),le=st(.55,.38,.27),z=[J("afro",["puffer_g","kragen_p","trainer_g","muetze_a","kette_p"],ie(st(.55,.17,.01),te,_e,te,te,$e)),J("neutral",["hoodie_g","kapuze","jeans_g","muetze_n","brille_n"],ie(st(.02,.09,.055),st(.04,.06,.13),_e,st(.02,.09,.055),te,le),3),J("afro",["trikot_g","arme_g","shorts_g","beine_g","kappe_a"],ie(_e,te,st(.5,.01,.02),te,te,$e),6,1.03),J("neutral",["puffer_g","kragen_p","jeans_g","kappe_n"],ie(st(.02,.05,.28),te,_e,_e,te,xe),-1,.96),J("neutral",["hoodie_g","kapuze","trainer_g","hoerer_n","brille_n"],ie(st(.35,.33,.3),te,st(.4,.02,.02),st(.02,.02,.02),st(.05,.03,.01),xe),4,1.01,["haar_n"]),J("neutral",["trikot_g","arme_g","jeans_g","kappe_n","bart_n".slice(0,0)||"brille_n"],ie(te,te,te,te,te,le),5,1.02),J("neutral",["puffer_g","kragen_p","trainer_g","brille_n","hoerer_n"],ie(st(.05,.05,.055),st(.06,.055,.05),_e,te,st(.25,.24,.22),xe),7,.99,["haar_n"]),J("afro",["trikot_g","arme_g","jeans_g","hoerer_n".replace("_n","_n")],ie(te,st(.05,.05,.06),_e,te,te,$e),5,1)],Pe=Zr({frau:1,haut:f,druckT:v,druck:8,kopf:"michelle",morph:1,iris:st(.05,.13,.05),pal:ie(st(.012,.045,.26),K,st(.012,.012,.016),st(.014,.03,.13),st(.115,.03,.01),st(.96,.9,.86)),teile:["haende_f","dekollete_f","anzug_f","zip_f","stiefel_f","sohle_f","creolen_f","reifen_f","guertel_f","kappe_f","brille_f"],pelze:["braue_f","haar_f"],groesse:1.02}),Ie=i.figur||[1,3,2,0,0,2,3,1,5,1,10,0,0,0],Ae=Ie[0],Ye=Ae>2,qt=Fs(v_[Ae]),Ve=Ye?st(.105,.045,.022):st(.66,.42,.3),Ue=Ie[5],bt=Ue===2?["muetze_n"]:Ue===6?["hoerer_n"]:Ue?["kappe_n"]:[],at=[["hoodie","kapuze","kordel","tasche"],["trikot","kragen_t","arme","dekollete"],["puffer","kragen_p"]][Ie[7]%3],Ke=[["jeans"],["trainer"],["shorts","beine"]][Ie[9]%3],Ze=Zr({...W,haut:Ye?d:h,kopf:"neutral",morph:1,druck:Ie[7]%3===2?-1:2,pal:ie(Fs(Jl[Ie[8]%14]),Fs(Jl[Ie[10]%14]),Fs(Jl[Ie[11]%14]),Fs(Jl[Ie[6]%14]),Fs(x_[Ie[2]%10]),st(Ki(qt.r/Ve.r,.2,1.5),Ki(qt.g/Ve.g,.2,1.5),Ki(qt.b/Ve.b,.2,1.6))),teile:["haende","schuh","senkel",...at,...Ke,...bt,...Ie[3]?["brille_n"]:[],...Ie[16]===3?["kette_t"]:[]],pelze:["braue_n",...Ie[1]&&Ue!==2&&(!Ue||Ue===6)?["haar_n"]:Ie[1]?["haar_u"]:[],...Ie[4]?["bart_n"]:[]]});Ze.o.pelze.length;let Xt=[...se,...z,Ze,Pe];t<2&&z.forEach(_=>_.fern.castShadow=!1),Xt.forEach(_=>{_.g.visible=!1,_.boden=(_.o.frau?.856:.8347)*(_.o.groesse||1),s.add(_.g),_.pelz=_.netze.find(A=>A!==_.fern&&!_.nah.includes(A)),_.haare=[..._.o.pelze||[],..._===Pe?["wimper_f"]:[]].map(A=>Dd(A,_,_.o.pal[5],{teil:(_===Ze||_===Pe||se.includes(_)?1:.4)*(t>1?1:t?.6:.3)})),_.haare.forEach(A=>s.add(A))});let qe={},St=(_,A=_,ae={})=>{let ce=Td(_,{haut:h,druckT:v,...ae});return ce.visible=!1,s.add(ce),qe[A]=ce,ce},Lt=ie(st(.1,.01,.22),K,K,K,K,K),Ut=new Ei;s.add(Ut),Ut.visible=!1;let Qt=St("auto","auto",{pal:Lt,lack:1});Ut.add(Qt),Qt.visible=!0;let on=Qt.material.userData.u.lampe.value,V=[[.86,1.52],[-.86,1.52],[.86,-1.42],[-.86,-1.42]].map(([_,A],ae)=>{let ce=St("rad","rad"+ae);return ce.visible=!0,ce.position.set(_,.34,A),Ut.add(ce),ce});{let _=document.createElement("canvas");_.width=600,_.height=400;let A=_.getContext("2d");A.fillStyle="#e8e8e4",A.font="400 74px Dreh,Impact,sans-serif",A.textAlign="center",A.fillText("ULTIMATES",300,96),A.font="700 40px Inter,sans-serif",A.fillText("SZENE 7   TAKE 99",300,196),A.fillText("REGIE  M. FUCHS",300,276),A.fillText("BAHNHOF LUZERN",300,352);for(let ne of[126,222,300])A.fillRect(24,ne,552,4);let ae=new cr(_),ce=new Bt(new gn(.29,.193),new ai({map:ae,transparent:!0,roughness:.9}));ce.visible=!1,ce.position.set(.0204,1.42,.4668),ce.rotation.y=.06,s.add(ce),qe.schrift=ce}let ln={value:new ke(9,8.6,8)};for(let _ of["kamera","megafon","klappe","klappe_arm","blaster","stuhl","stange"])St(_);St("kamera","kamera2"),St("stange","stange2");for(let _=0;_<3;_++)St("softbox","sb"+_,{lampF:ln.value});for(let _=0;_<4;_++)St("fresnel","fr"+_,{lampF:ln.value});for(let _=0;_<6;_++)St("taube","ta"+_);let At=new Bt(new gn(3.6,6.6),new jt({transparent:!0,depthWrite:!1,blending:xi,uniforms:{f:{value:new ke}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform vec3 f;void main(){vec2 q=abs(u)-vec2(.42,.62);float d=length(max(q,0.))+min(max(q.x,q.y),0.);float a=exp(-abs(d)*7.);gl_FragColor=vec4(f*a*(1.-smoothstep(.75,1.,max(abs(u.x),abs(u.y)))),1.);}"}));At.rotation.x=-Mt/2,At.position.y=.015,Ut.add(At);let kt=(()=>{let _=document.createElement("canvas");_.width=1536,_.height=512;let A=_.getContext("2d"),ae=(Ee,me)=>{A.save(),A.translate(Ee%3*512,Ji(Ee/3)*256),A.beginPath(),A.rect(0,0,512,256),A.clip(),me(),A.restore()};ae(0,()=>{A.fillStyle="#d5121e",A.fillRect(0,0,512,256),A.fillStyle="#fff",A.fillRect(226,48,60,160),A.fillRect(176,98,160,60)}),ae(1,()=>{A.fillStyle="#1f6fd0",A.fillRect(0,0,256,256),A.fillStyle="#f6f7fa",A.fillRect(256,0,256,256)});let ce=(Ee,me,ze)=>{A.fillStyle="#fff",A.beginPath(),A.moveTo(Ee-ze*.42,me-ze*.5),A.lineTo(Ee+ze*.42,me-ze*.5),A.lineTo(Ee+ze*.3,me+ze*.6),A.lineTo(Ee-ze*.3,me+ze*.6),A.fill(),A.beginPath(),A.roundRect(Ee-ze*.5,me-ze*.68,ze,ze*.2,ze*.05),A.fill(),A.fillStyle="#b4141e",A.fillRect(Ee-ze*.38,me-ze*.12,ze*.76,ze*.34)};ae(2,()=>{A.fillStyle="#b4141e",A.fillRect(0,0,512,256),ce(256,130,150)});let ne=(Ee,me,ze,it)=>{A.fillStyle=it;for(let[tt,Be]of[[-90,1],[-50,.9],[-130,.9],[-12,.7],[-168,.7],[22,.42],[158,.42]]){let Je=tt*Mt/180,Ge=[],ut=[];for(let pt=0;pt<13;pt++){let Rt=pt/12,Vt=lt(Mt*Rt**.8)*.13*Be*ze*(1+.25*(pt%2)),Pt=Ee+In(Je)*Rt*Be*ze,Jt=me+lt(Je)*Rt*Be*ze;Ge.push([Pt-lt(Je)*Vt,Jt+In(Je)*Vt]),ut.push([Pt+lt(Je)*Vt,Jt-In(Je)*Vt])}A.beginPath(),[...Ge,...ut.reverse()].forEach((pt,Rt)=>Rt?A.lineTo(...pt):A.moveTo(...pt)),A.fill()}A.fillRect(Ee-4,me,8,ze*.42)};ae(3,()=>{let Ee=A.createLinearGradient(0,0,512,0);Ee.addColorStop(0,"#0d8a3c"),Ee.addColorStop(.5,"#f2c410"),Ee.addColorStop(1,"#d0141e"),A.fillStyle=Ee,A.fillRect(0,0,512,256),ne(256,160,120,"#0a2814")}),ae(4,()=>{A.fillStyle="#0d0d10",A.fillRect(0,0,512,256),A.fillStyle="#f4f2ea",A.beginPath(),A.arc(256,104,70,0,7),A.fill(),A.beginPath(),A.roundRect(214,140,84,62,12),A.fill(),A.fillStyle="#0d0d10";for(let Ee of[-1,1])A.beginPath(),A.ellipse(256+Ee*28,108,19,22,Ee*.2,0,7),A.fill();A.beginPath(),A.moveTo(256,128),A.lineTo(246,148),A.lineTo(266,148),A.fill();for(let Ee=0;Ee<5;Ee++)A.fillRect(224+Ee*15,168,4,34)}),ae(5,()=>{A.fillStyle="#3a12a0",A.fillRect(0,0,512,256),A.fillStyle="#ffd24a",A.font='900 92px "Dela Gothic One",Impact,sans-serif',A.textAlign="center",A.textBaseline="middle",A.fillText("ULTIS",256,134)});let be=new cr(_);return be.anisotropy=8,be.colorSpace=Dn,be})(),Re=_=>{let A=new gn(1.35,.82,26,12);A.translate(.675+.012,1.3,0);let ae={ze:{value:0},wu:{value:1}},ce=new ai({map:kt.clone(),side:Tn,roughness:.75});ce.map.repeat.set(1/3,1/2),ce.map.offset.set(_%3/3,_<3?.5:0),ce.map.needsUpdate=!0,ce.emissive=new ke(.1,.1,.1),ce.emissiveMap=ce.map,ce.onBeforeCompile=be=>{Object.assign(be.uniforms,ae,{sh:Xi.sh}),be.vertexShader=`uniform float ze;uniform float wu;
`+be.vertexShader.replace("#include <beginnormal_vertex>","float fx=position.x/1.35;float ph=position.x*5.2-ze*7.5;float am=.115*fx*wu;vec3 objectNormal=normalize(vec3(-am*5.2*cos(ph+position.y*1.6),-am*1.6*cos(ph+position.y*1.6),1.));").replace("#include <begin_vertex>","vec3 transformed=position+vec3(-.06*fx*fx*wu*(1.+.5*sin(ze*3.)),-.10*fx*fx+.03*fx*sin(ph*.7),am*sin(ph+position.y*1.6)+am*.4*sin(ph*2.1+position.y*4.));"),be.fragmentShader=`uniform vec3 sh[9];
`+be.fragmentShader.replace("#include <aomap_fragment>","{vec3 wn=inverseTransformDirection(normal,viewMatrix);reflectedLight.indirectDiffuse+=max(vec3(0.),sh[0]*.886+1.023*(sh[1]*wn.y+sh[2]*wn.z+sh[3]*wn.x))*material.diffuseColor*.55;}")},ce.customProgramCacheKey=()=>"fahne";let ne=new Bt(A,ce);return ne.castShadow=!0,ne.frustumCulled=!1,ne.visible=!1,ne.userData.u=ae,s.add(ne),ne},G=[0,1,2,3,4,5,0,1,2,5,1,3,4,2].map(Re),Y=Re(1),ge=(()=>{let ae=new wn,ce=new Float32Array(560*3),ne=new Float32Array(560*3),be=new Float32Array(560*2),Ee=[];for(let Be=0;Be<55;Be++)for(let Je=0;Je<10;Je++){let Ge=Be*10+Je,ut=Be*10+(Je+1)%10;Ee.push(Ge,ut,Ge+10,ut,ut+10,Ge+10)}for(let Be=0;Be<56;Be++)for(let Je=0;Je<10;Je++)be.set([Be/56,Je/10],(Be*10+Je)*2);ae.setAttribute("position",new It(ce,3)),ae.setAttribute("normal",new It(ne,3)),ae.setAttribute("uv",new It(be,2)),ae.setIndex(Ee);let me=new Ii({color:st(.012,.013,.016),roughness:.28,clearcoat:.6,clearcoatRoughness:.25});me.onBeforeCompile=Be=>{Object.assign(Be.uniforms,{sh:Xi.sh}),Be.fragmentShader=`uniform vec3 sh[9];varying vec2 sU;
`+Be.fragmentShader.replace("#include <normal_fragment_maps>","{vec2 q=sU*vec2(230.,14.);q.x+=.5*mod(floor(q.y),2.);vec2 c=fract(q)-.5;normal=normalize(normal+.35*vec3(c.x,c.y,0.)*smoothstep(.1,.5,length(c)));diffuseColor.rgb*=.6+.8*(1.-smoothstep(.2,.55,length(c)));}").replace("#include <aomap_fragment>","{vec3 wn=inverseTransformDirection(normal,viewMatrix);reflectedLight.indirectDiffuse+=max(vec3(0.),sh[0]*.886+1.023*(sh[1]*wn.y+sh[2]*wn.z+sh[3]*wn.x))*material.diffuseColor*.32;}"),Be.vertexShader=`varying vec2 sU;
`+Be.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sU=uv;`)},me.customProgramCacheKey=()=>"schlange";let ze=new Bt(ae,me);ze.castShadow=!0,ze.frustumCulled=!1,ze.visible=!1,s.add(ze);let it=[0,1].map(()=>{let Be=new Bt(new fa(.0034,8,6),new Br({color:st(.9,.5,.02)}));return ze.add(Be),Be}),tt=new Bt(new Vi(.004,.0015,.05),new Br({color:st(1.2,.02,.03)}));return ze.add(tt),{s:ze,neu(Be,Je){let Ge=Be.b,ut=($t,nn,Mi,di)=>new U(nn,Mi,di).applyMatrix4(Ge[Wt[$t]].matrixWorld),pt=lt(Je*1.3),Rt=[ut("LeftArm",.1,-.16+.02*pt,.04),ut("LeftArm",.05,-.02,.085),ut("LeftShoulder",.13,.085,.045),ut("Neck",.085,.03,-.045),ut("Neck",-.015,.035,-.125),ut("Neck",-.115,.02,-.05),ut("RightShoulder",-.13,.095,.075),ut("RightShoulder",-.15,0,.17),ut("RightShoulder",-.14+.02*pt,-.1,.19),ut("RightShoulder",-.09+.03*pt,-.15+.02*lt(Je*2),.225),ut("RightShoulder",-.05+.05*pt,-.1+.02*lt(Je*2),.29),ut("RightShoulder",-.04+.08*pt,-.05+.03*lt(Je*2),.36)],Vt=new ua(Rt,!1,"centripetal"),Pt=new U(0,1,0),Jt=new U,Sn=new U,cn=new U,Gt=new U;for(let $t=0;$t<56;$t++){let nn=$t/55;Vt.getPointAt(nn,Jt),Vt.getTangentAt(nn,Sn),cn.crossVectors(Sn,Pt).normalize(),Gt.crossVectors(cn,Sn).normalize(),Pt.copy(Gt);let Mi=(.021*Zt(0,.35,nn)+.004)*(nn>.9?O(1,1.32,lt((nn-.9)*10*Mt)):1)*(nn>.985?.45:1)*(nn>.86&&nn<.92?.86:1),di=nn>.9?.72:1;for(let bi=0;bi<10;bi++){let Jn=bi/10*2*Mt,tr=In(Jn),Pr=lt(Jn),Lr=($t*10+bi)*3;for(let[$r,Ba,ka]of[[0,cn.x,Gt.x],[1,cn.y,Gt.y],[2,cn.z,Gt.z]])ce[Lr+$r]=Jt.getComponent($r)+(Ba*tr+ka*Pr*di)*Mi,ne[Lr+$r]=Ba*tr+ka*Pr}$t===53&&(it[0].position.copy(Jt).addScaledVector(cn,.021).addScaledVector(Gt,.01),it[1].position.copy(Jt).addScaledVector(cn,-.021).addScaledVector(Gt,.01)),$t===55&&(tt.position.copy(Jt).addScaledVector(Sn,.02),tt.lookAt(Jt.clone().add(Sn)),tt.visible=Je*1.6%1<.28)}ae.attributes.position.needsUpdate=ae.attributes.normal.needsUpdate=!0}}})(),M=(()=>{let A=new Uint8Array(65536),ae=[...Array(4)].map((ne,be)=>{let Ee=4<<be,me=Array.from({length:Ee*Ee},Math.random);return(ze,it)=>{ze*=Ee,it*=Ee;let tt=Ji(ze),Be=Ji(it),Je=ze-tt,Ge=it-Be;Je=Je*Je*(3-2*Je),Ge=Ge*Ge*(3-2*Ge);let ut=(pt,Rt)=>me[pt%Ee+Rt%Ee*Ee];return O(O(ut(tt,Be),ut(tt+1,Be),Je),O(ut(tt,Be+1),ut(tt+1,Be+1),Je),Ge)}});for(let ne=0;ne<128;ne++)for(let be=0;be<128;be++){let Ee=be/128,me=ne/128,ze=1-ui(1,Math.hypot(Ee-.5,me-.5)*2),it=ae[0](Ee,me)*.5+ae[1](Ee,me)*.25+ae[2](Ee,me)*.15+ae[3](Ee,me)*.1,tt=(ne*128+be)*4;A[tt]=A[tt+1]=A[tt+2]=255,A[tt+3]=255*Ki(Zt(0,.7,ze)*(it*1.9-.45))}let ce=new si(A,128,128);return ce.magFilter=rn,ce.minFilter=li,ce.generateMipmaps=!0,ce.needsUpdate=!0,ce})(),x=t?26:12,L=new jn(new gn(1,1),new jt({transparent:!0,depthWrite:!1,uniforms:{t:{value:M},f1:{value:new ke},f2:{value:new ke},f3:{value:new ke},st:{value:1}},vertexShader:"attribute vec4 d;varying vec2 u;varying float a;varying float m;varying vec3 w;void main(){vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);float q=cos(d.x),s=sin(d.x);vec2 p=mat2(q,s,-s,q)*position.xy*d.y;u=uv;a=d.z*smoothstep(.25,1.6,-c.z);m=d.w;c.xy+=p;w=vec3(uv-.5,0.);gl_Position=projectionMatrix*c;}",fragmentShader:"varying vec2 u;varying float a;varying float m;uniform sampler2D t;uniform vec3 f1;uniform vec3 f2;uniform vec3 f3;uniform float st;void main(){float k=texture2D(t,u).a*a*st;vec3 c=mix(f1,f2,m)*(.6+.8*u.y)+f3*.5;gl_FragColor=vec4(c,k);}"}),x);L.geometry.setAttribute("d",new $n(new Float32Array(x*4),4)),L.frustumCulled=!1,L.renderOrder=5,s.add(L);let ee=new jt({transparent:!0,depthWrite:!1,blending:xi,side:Tn,uniforms:{ra:{value:S},ze:Wl},vertexShader:"attribute vec3 f;varying vec3 vF;varying vec2 u;varying float k;varying vec3 vp;void main(){u=uv;vF=instanceColor;vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vec3 n=normalize(mat3(instanceMatrix)*normal);k=abs(dot(n,normalize(cameraPosition-w.xyz)));vp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"varying vec3 vF;varying vec2 u;varying float k;varying vec3 vp;uniform sampler2D ra;uniform float ze;void main(){float n=texture2D(ra,vec2(vp.x+vp.z,vp.y)*.09+vec2(ze*.02,-ze*.012)).a*.7+.55*texture2D(ra,vec2(vp.x-vp.z,vp.y)*.21+ze*.03).g;gl_FragColor=vec4(vF*pow(max(k,0.),2.2)*pow(max(u.y,0.),1.6)*n*.55,1.);}"}),j=new hr(.06,1,1,28,1,!0);j.translate(0,-.5,0);let ue=10,fe=new jn(j,ee,ue);fe.instanceColor=new $n(new Float32Array(ue*3),3),fe.frustumCulled=!1,fe.renderOrder=6,s.add(fe);let Q=new jn(new gn(1,1),new jt({transparent:!0,depthWrite:!1,blending:xi,uniforms:{},vertexShader:"varying vec2 u;varying vec3 f;void main(){u=uv*2.-1.;f=instanceColor;vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);float s=length(instanceMatrix[0].xyz);c.xy+=position.xy*s;c.z+=.12;gl_Position=projectionMatrix*c;}",fragmentShader:"varying vec2 u;varying vec3 f;void main(){float d=length(u);float a=exp(-d*7.)*1.2+exp(-d*2.6)*.10*(1.-smoothstep(.7,1.,d));gl_FragColor=vec4(f*a,1.);}"}),ue);Q.instanceColor=new $n(new Float32Array(ue*3),3),Q.frustumCulled=!1,Q.renderOrder=7,s.add(Q);let re=(_,A,ae,ce)=>{let ne=new jn(ae,A,_);return ne.geometry.setAttribute("s",new $n(new Float32Array(Array.from({length:_*4},Math.random)),4)),ne.frustumCulled=!1,ne.renderOrder=ce,ne.visible=!1,s.add(ne),ne},ye=re(150,new jt({transparent:!0,depthWrite:!1,blending:xi,uniforms:{t:{value:M},ze:{value:0},an:{value:0},x:{value:[new U,new U,new U,new U]}},vertexShader:"attribute vec4 s;uniform float ze;uniform float an;uniform vec3 x[4];varying vec2 u;varying float l;varying float a;void main(){u=uv;l=fract(s.x+ze*(1.5+s.y*.6));int k=int(s.z*3.999);vec3 p=x[k];float h=l*4.4*an;p.y+=h;p.x+=(s.w-.5)*(.12+l*.9)*an;p.z+=(s.y-.5)*(.12+l*.7)*an;vec4 c=viewMatrix*vec4(p,1.);float q=s.w*6.28+ze*3.*(s.y-.5);c.xy+=mat2(cos(q),sin(q),-sin(q),cos(q))*position.xy*(.35+l*1.7)*an;a=smoothstep(0.,.08,l)*(1.-l)*an;gl_Position=projectionMatrix*c;}",fragmentShader:"uniform sampler2D t;varying vec2 u;varying float l;varying float a;void main(){float k=texture2D(t,u).a;k=k*k*a;vec3 f=mix(vec3(9.,4.6,1.3),vec3(3.4,.55,.05),smoothstep(.1,.7,l));gl_FragColor=vec4(f*k,1.);}"}),new gn(1,1),8),Le=re(420,new jt({transparent:!0,depthWrite:!1,blending:xi,uniforms:{ze:{value:0},an:{value:0},x:{value:[new U,new U]}},vertexShader:"attribute vec4 s;uniform float ze;uniform float an;uniform vec3 x[2];varying float a;varying vec2 u;vec3 ort(float l){vec3 p=x[s.z>.5?1:0];vec3 v=vec3((s.x-.5)*3.4,4.6+s.y*3.6,(s.w-.5)*3.4);float t=l*1.35;return p+v*t-vec3(0.,4.9*t*t,0.);}void main(){u=uv;float l=fract(s.w*7.3+s.x+ze*.75);vec4 c=viewMatrix*vec4(ort(l),1.),d=viewMatrix*vec4(ort(l+.018),1.);vec2 r=normalize(d.xy-c.xy+1e-5);float L=length(d.xy-c.xy)+.012;c.xy+=r*position.y*L*1.4+vec2(-r.y,r.x)*position.x*.012;a=(1.-l*l)*an*step(s.y,an);gl_Position=projectionMatrix*c;}",fragmentShader:"varying float a;varying vec2 u;void main(){gl_FragColor=vec4(vec3(9.,5.2,2.)*a*(1.-abs(u.x*2.-1.)),1.);}"}),new gn(1,1),9),P=re(520,new jt({side:Tn,uniforms:{ze:{value:0},an:{value:0},li:{value:new ke(1,1,1)},m:{value:new U}},vertexShader:"attribute vec4 s;uniform float ze;uniform vec3 m;varying vec3 f;varying float n;void main(){float l=ze*(.55+s.y*.35);vec3 p=m+vec3((s.x-.5)*13.+sin(ze*1.3+s.w*20.)*.35,8.5-mod(l+s.z*8.5,8.5),(s.w-.5)*11.+cos(ze*1.1+s.x*20.)*.35);float a=ze*(3.+s.x*5.)+s.y*9.,b=ze*(2.+s.w*4.)+s.z*9.;vec3 q=vec3(position.xy*vec2(.045,.028),0.);q=mat3(cos(b),0.,-sin(b),0.,1.,0.,sin(b),0.,cos(b))*(mat3(1.,0.,0.,0.,cos(a),sin(a),0.,-sin(a),cos(a))*q);n=abs(cos(a)*cos(b));f=s.z<.3?vec3(1.,.72,.12):s.z<.5?vec3(.9,.03,.08):s.z<.7?vec3(.1,.75,.25):s.z<.85?vec3(.1,.35,1.):vec3(.95);gl_Position=projectionMatrix*viewMatrix*vec4(p+q,1.);}",fragmentShader:"varying vec3 f;varying float n;uniform vec3 li;void main(){gl_FragColor=vec4(f*li*(.25+1.1*pow(max(n,0.),3.)),1.);}"}),new gn(1,1),2),I={t:0,b:0,s:0,sp:0,k:0,breit:1},de=(_=0,A=5)=>{let ae=((I.s+_)%1+1)%1;return Math.exp(-ae*A)},Me=(_=0,A=4)=>{let ae=((I.s+_)/2%1+1)%1;return Math.exp(-ae*2*A)},ve=new U,Ce=new U,Xe=new U,he=new sn,ct=new sn,We=new sn,Ne=new sn,xt=new U(0,0,1),Ot=(_,A)=>{let ae=_.b[Wt[A]];return ae.updateWorldMatrix(!0,!1),ae};function Yn(_,A){_.parent.getWorldQuaternion(We),Ne.copy(We).invert(),_.quaternion.premultiply(Ne.multiply(A).multiply(We))}function Ua(_,A,ae=.8){let ce=Ot(_,"Head");ce.getWorldPosition(ve),ce.getWorldQuaternion(he),Ce.copy(xt).applyQuaternion(he),Xe.copy(A).sub(ve).normalize();let ne=Ce.angleTo(Xe);ct.setFromUnitVectors(Ce,Xe),ne>1.15&&(ae*=bn(0,1-(ne-1.15)/.8)),ae*=ui(1,.95/bn(ne,.01));let be=new sn;Yn(_.b[Wt.Neck],be.clone().slerp(ct,ae*.42)),Ot(_,"Head").getWorldQuaternion(he),Ce.copy(xt).applyQuaternion(he),ct.setFromUnitVectors(Ce,Xe),Yn(_.b[Wt.Head],be.clone().slerp(ct,ae*.75))}let Oa={};function fi(_,A,ae,ce,ne=1,be){let Ee=Ot(_,A+"Arm"),me=_.b[Wt[A+"ForeArm"]],ze=_.b[Wt[A+"Hand"]],it=_.o.groesse||1,tt=me.position,Be=ze.position,Je=tt.length()*it,Ge=Be.length()*it,ut=new U().setFromMatrixPosition(Ee.matrixWorld),pt=ae.clone().sub(ut),Rt=ui(pt.length(),(Je+Ge)*.995);pt.normalize();let Vt=Ki((Je*Je+Rt*Rt-Ge*Ge)/(2*Je*Rt),-1,1),Pt=ce.clone().addScaledVector(pt,-ce.dot(pt)).normalize(),Jt=ut.clone().addScaledVector(pt,Je*Vt).addScaledVector(Pt,Je*Math.sqrt(bn(0,1-Vt*Vt))),Sn=ut.clone().addScaledVector(pt,Rt),cn=(Gt,$t,nn)=>{Gt.parent.updateWorldMatrix(!0,!1),Gt.parent.getWorldQuaternion(he);let Mi=$t.clone().normalize().applyQuaternion(he);ct.setFromUnitVectors(Mi,nn);let di=he.clone().invert().multiply(ct).multiply(he);Gt.quaternion.slerp(di,ne),Gt.updateMatrixWorld(!0)};cn(_.b[Wt[A+"Arm"]],tt,Jt.clone().sub(ut).normalize()),cn(me,Be,Sn.clone().sub(Jt).normalize()),be?(me.getWorldQuaternion(he),ze.quaternion.slerp(he.invert().multiply(be),ne)):ze.quaternion.slerp(new sn,ne*.7),ze.updateMatrixWorld(!0)}let Jr=(_,A)=>g[Ki(_,0,g.length/2-1)*2+A]/255,Kr=0;function Zn(_,A){if(!A){_.g.visible=!1;return}A.rap&&!I.star&&(I.star=_);let ae=_.g;ae.visible=!0;let ce=A.eng?1:I.breit;ae.position.set((A.x||0)*ce,_.boden+(A.y||0),A.z||0),ae.rotation.set(0,A.r||0,0);let ne=(I.s+(A.ab||0))*Bd*(A.te||1);Ad(_,A.c||"steh",ne,1,!!A.weg);let be=_.b,Ee=Wt,me=A.wi??1,ze=de(A.n0||0,4.2),it=new On;be[Ee.Spine].quaternion.multiply(he.setFromEuler(it.set(.05*me*ze,.06*me*lt(I.s*Mt/2+(A.ab||0)),.03*me*lt(I.s*Mt)))),be[Ee.Head].quaternion.multiply(he.setFromEuler(it.set(.16*me*ze-.03,0,.04*me*lt(I.s*Mt/2)))),A.arm&&A.arm(_);let tt=A.h||["locker","locker"],Be=Ji(I.s/2+(A.ab||0)),Je=Ge=>Array.isArray(Ge)?Ge[(Be%Ge.length+Ge.length)%Ge.length]:Ge;if(Rn(_,"L",Je(tt[0])),Rn(_,"R",Je(tt[1])),ae.updateMatrixWorld(!0),A.ik&&A.ik(_),A.bl!==0&&Ua(_,A.ziel||a.position,A.bl??.8),_.kopf){let Ge=_.kopf.morphTargetInfluences,ut=Ji(I.sp*30),pt=A.rap?O(Jr(ut,0),Jr(ut+1,0),I.sp*30%1):0,Rt=Jr(ut,1),Vt=(I.t*.37+Zi(se.indexOf(_)+3)*7)%1,Pt=Vt<.035?lt(Vt/.035*Mt):0;Ge[0]=pt*(.95-.35*Rt),Ge[1]=pt*(1-Rt)*.75,Ge[2]=pt*Rt*.7+(A.froh||0),Ge[3]=Pt,Ge[4]=A.boese??(A.rap?.55:.2),Ge[5]=A.hoch??(A.rap?.35*de(0,3):0),A.mund&&A.mund(Ge)}_.pelz&&(_.pelz.visible=!A.fern);for(let Ge of["Left","Right"])Kr<14&&(ve.setFromMatrixPosition(Ot(_,Ge+"Foot").matrixWorld),Hl.value[Kr++].set(ve.x,ve.z+.04,.17,.62*Ki(1.2-(ve.y-.08)*4)));return _===se[0]&&A.schlange!==0&&(ge.s.visible=!0,ge.neu(_,I.t)),_}let fn=(_,A,ae,ce,ne=0,be=0,Ee=0)=>{let me=qe[_];return me.visible=!0,me.position.set(A,ae,ce),me.rotation.set(be,ne,Ee,"YXZ"),me},rc=(_,A,ae,ce=[0,0,0],ne=[0,0,0])=>{let be=qe[_],Ee=Ot(A,ae+"Hand");Ee.getWorldQuaternion(he),Ee.getWorldPosition(ve);let me=Ce.set(...ce).applyQuaternion(he);return be.visible=!0,be.position.copy(ve).add(me),be.quaternion.copy(he).multiply(ct.setFromEuler(new On(...ne,"YXZ"))),be},Di=(_,A,ae,ce=1,ne=1)=>{Ut.visible=!0,Ut.position.set(_*O(1,I.breit,.6),0,A),Ut.rotation.y=ae;let be=ne*.1*Ir(lt(I.s*Mt)),Ee=ne*.045*lt(I.s*Mt/2);Qt.position.y=be,Qt.rotation.set(Ee,0,ne*.05*lt(I.s*Mt)),on.set(ce*26,2.4+ce*2.5*de(0,3),1),At.material.uniforms.f.value.copy(N[1]).multiplyScalar(.55*(.45+.8*de(0,3)))},qn=(_,A,ae="stange",ce=0,ne=.75)=>{_.g.updateMatrixWorld(!0);let be=lt(I.s*Mt/2+ce),Ee=_.g.rotation.y,me=Xe.setFromMatrixPosition(Ot(_,"Neck").matrixWorld).clone(),ze=new U(-.26+be*.2,.1+.1*In(I.s*Mt+ce),.26).applyAxisAngle(hn.DEFAULT_UP,Ee).add(me);fi(_,"Right",ze,new U(-.8,-.6,-.1).applyAxisAngle(hn.DEFAULT_UP,Ee)),Rn(_,"R","griff");let it=Cr(_,"R",ve),tt=qe[ae];tt.visible=!0,tt.position.copy(it),tt.rotation.set(-.12,Ee,-be*ne,"YXZ"),A.visible=!0,A.position.copy(tt.position),A.quaternion.copy(tt.quaternion),A.scale.x=1,A.userData.u.ze.value=I.t,A.userData.u.wu.value=1},zs=(_,A,ae,ce)=>{let ne=z[5];Zn(ne,{x:_,z:A,r:ae,c:"steh",ab:3,wi:.2,bl:0,eng:1});let be=ae,Ee=new U().setFromMatrixPosition(Ot(ne,"Head").matrixWorld),me=qe.kamera;me.visible=!0,me.position.copy(Ee).add(ve.set(-.17,-.02,.2).applyAxisAngle(hn.DEFAULT_UP,be)),me.rotation.set(0,be,0),ce&&me.lookAt(ce);let ze=ve.set(.15,-.12,.16).applyQuaternion(me.quaternion).add(me.position).clone(),it=ve.set(-.15,-.12,.16).applyQuaternion(me.quaternion).add(me.position).clone();fi(ne,"Left",ze,new U(.5,-1,0).applyAxisAngle(hn.DEFAULT_UP,be)),fi(ne,"Right",it,new U(-.5,-1,0).applyAxisAngle(hn.DEFAULT_UP,be)),Rn(ne,"L","griff"),Rn(ne,"R","griff")},Bs=(_,A,ae,ce=1)=>{let ne=z[6];Zn(ne,{x:_,z:A,r:ae,c:"rap3",ab:9,wi:.6,bl:0,eng:1});let be=ae,Ee=new U().setFromMatrixPosition(Ot(ne,"Head").matrixWorld),me=qe.megafon,ze=ve.set(.02,-.06,.24).applyAxisAngle(hn.DEFAULT_UP,be).add(Ee).clone();ce&&(fi(ne,"Right",ze,new U(-.8,-.8,0).applyAxisAngle(hn.DEFAULT_UP,be)),Rn(ne,"R","griff"),me.visible=!0,me.position.copy(ze).add(ve.set(0,-.02,0)),me.rotation.set(0,be,0))},$i=_=>_.forEach(([A,ae,ce],ne)=>{let be=fn("ta"+ne,A,0,ae,ce+.4*lt(I.t*.7+ne*2),Zt(.55,.8,lt(I.t*2.3+ne*1.7)*.5+.5)*.55);be.position.y=0}),ou=()=>{fn("sb0",-3.6,0,1.2,2.2),fn("sb1",3.8,0,.6,-2.3)},ji=zd({sz:s,D:qe,ding:St,cam:a,Z:I,G:N,puls:de,puls2:Me,welt:Ot,armIK:fi,stell:Zn,X:z,M:se,MI:Pe,FL:G,stufe:t,rauchT:M,schwenk:qn,requ:fn,lin:st,W:K,P:ie,hell:h,druckT:v,auto:Di,AU:Ut}),oe=ji.A,ks=i.parts||[2,0,1],_t=se[ks[0]],nt=se[ks[1]],et=se[ks[2]],y=_=>se.filter(A=>A!==_),F=["zeig","hoernli","peace","offen"],$=["shaka","zeig","drei","hoernli"],k=["locker","offen","faust"],Z=(_={})=>({c:"rap1",h:[F,$],rap:1,..._}),we=(_={})=>({c:"rap2",h:[$,F],rap:1,..._}),Oe=(_={})=>({c:"rap3",h:[F,["offen","zeig"]],rap:1,..._}),Te=(_={})=>({c:"rap4",h:[["zeig","offen"],F],rap:1,..._}),De=(_={})=>({c:"steh",wi:2.1,rap:1,bl:1,h:[F,$],arm:A=>{let ae=de(0,5),ce=new On;A.b[Wt.LeftShoulder].quaternion.multiply(he.setFromEuler(ce.set(0,0,.1*ae))),A.b[Wt.RightShoulder].quaternion.multiply(he.setFromEuler(ce.set(0,0,-.1*ae)))},..._}),je={blau:[[1.1,.75,.42],[.25,.75,3.6],[3.4,.22,1.5]],pink:[[.9,.55,.4],[3.6,.28,1.7],[.35,.55,3.6]],gruen:[[.5,.75,.4],[.35,2.9,.75],[.25,.9,2.8]],rot:[[1,.45,.25],[3.8,.24,.12],[.9,.24,3]],gold:[[1.5,.95,.45],[3.4,1.7,.45],[.7,.9,2.6]],kalt:[[.55,.75,1.1],[.6,1.5,3],[1.1,1.7,2.6]],violett:[[.8,.5,.6],[1.5,.28,3.8],[.2,1.6,2.9]]},ot=()=>{let _=ji.v,A=qe.lila0,ae=.143+.0525;oe.berg(0,-2,.35),A.visible=!0,A.position.set(0,ae,-2),A.rotation.set(0,.4,0);let ce=qe.lila1;ce.visible=!0,ce.position.set(-.2,ae-.0285,-2.12),ce.rotation.set(0,1.4,.03);let ne=_(-.012,ae+.235,-2),be=qe.flasche;be.visible=!0,be.rotation.set(0,.25,-2.02-.05*lt(I.s*Mt/2),"YXZ"),be.position.copy(ne).sub(_(0,.222,0).applyEuler(be.rotation));let Ee=ji.strahl;Ee.visible=!0,Ee.position.copy(ne);let me=.5+.5*lt(I.t*31);Ee.scale.set(1+.18*me,.19,1+.18*(1-me)),Ee.rotation.set(.012*lt(I.t*17),I.t*3,.02+.012*In(I.t*13))},Et=(_,A)=>{let ae=ji.v,ce=-.12,ne=-4.6,be=qe.riese,Ee=qe.teller,me=I.t*.4;for(let Pt of[be,Ee])Pt.visible=!0,Pt.position.set(ce,0,ne),Pt.rotation.y=me;be.material.userData.u.lampe.value.x=O(_,A,I.k),Ee.material.userData.u.lampe.value.z=3+3*de(0,3);let ze=Pe;oe.michelle(ce+.98,ne+.1,-1.12,"steh",2,{eng:1,wi:1.5,bl:.32,froh:.7,arm:Pt=>{let Jt=new On;Pt.b[Wt.LowerBack].quaternion.multiply(he.setFromEuler(Jt.set(.13,0,.05*lt(I.s*Mt/2))))}});let Be=I.s*Mt,Je=1.02+.12*lt(Be*.5),Ge=.335+(Je-.1)*.127,ut=.95+.34*lt(Be),pt=(Pt,Jt,Sn)=>ae(ce+lt(Pt)*(Ge+Sn),Jt,ne+In(Pt)*(Ge+Sn));fi(ze,"Left",pt(ut+.02,Je-.005,.105),ae(.4,-1,.6),1),Rn(ze,"L","latte");let Rt=.335+(1.09-.1)*.127;fi(ze,"Right",ae(ce+lt(1.95)*(Rt+.05),1.12,ne+In(1.95)*(Rt+.05)),ae(1,-.8,-.5),1),Rn(ze,"R","offen");let Vt=qe.butter;Vt.visible=!0,Vt.position.copy(pt(ut,Je,.026)),Vt.rotation.set(0,ut,.1*lt(Be*.5),"YXZ")},pe=_=>_.forEach(([A,ae])=>Zn(A,ae)),gt=[{b:0,s:"u",l:"kalt",h:_=>[3.2,Zt(1.3,1.35,I.k*2)*(lt(I.t*37)>-.2?1:.2)*1,Zt(1.6,1.7,I.k*2)*(lt(I.t*31)>-.3?1:.15)*1],key:.12,rim:.6,nebel:2.4,sp:[-1.9,-17.5,0],c:_=>[O(.5,.1,_),O(.34,.62,_),O(-3.2,-5.6,_),0,1.1,-14,30],fo:9,f:()=>pe([[_t,{x:0,z:O(-15.5,-10.6,I.k),c:"gang1",h:k,bl:.2}],[nt,{x:-1.05,z:O(-16.6,-11.9,I.k),c:"gang2",ab:3,h:k,bl:.2}],[et,{x:1.05,z:O(-16.4,-11.6,I.k),c:"gang3",ab:1,h:k,bl:.2}],[z[0],{x:-2.1,z:O(-19,-14.6,I.k),c:"gang3",ab:3,bl:0}],[z[1],{x:2.1,z:O(-19.2,-14.4,I.k),c:"gang1",ab:7,bl:0}]])},{b:2,s:"u",l:"blau",h:()=>[1.6,.9,.9],key:.5,rim:.9,nebel:1.5,sp:[1.6,-9.5,0],c:_=>[O(-.36,.3,_),.13,O(-6.75,-4.25,_),0,.26,O(-8.3,-5.8,_),30],fo:1.5,dof:1.1,f:()=>pe([[_t,{x:0,z:O(-8.2,-5.7,I.k),c:"gang3",bl:0}],[nt,{x:-.95,z:O(-9.4,-7,I.k),c:"gang1",ab:2,bl:0}],[et,{x:.95,z:O(-9.2,-6.8,I.k),c:"gang2",ab:2,bl:0}]])},{b:3,s:"u",l:"pink",h:()=>[1.2,1.05,1.05],key:.9,rim:1,nebel:1,sp:[-2.5,-6.6,1.2],c:_=>[2.75,1.35,O(-7.4,-4.4,_),-.6,1.18,O(-8.2,-5.2,_),40],fo:0,dof:.6,f:()=>pe([[_t,{x:.35,z:O(-8,-5.1,I.k),c:"gang2",h:k,eng:1,bl:.3}],[nt,{x:-.7,z:O(-9,-6.1,I.k),c:"gang1",ab:2,h:k,eng:1,bl:.3}],[et,{x:-.3,z:O(-7.1,-4.1,I.k),c:"gang3",ab:1,h:k,eng:1,bl:.3}]])},{b:4,s:"p",l:"blau",h:()=>[1.9,1.15,1.15],key:.8,rim:1,nebel:1.2,sp:[-1.5,-1.8,.4],c:_=>[O(-2.4,-1.5,_),O(3.3,1.5,_),O(7.2,5.4,_),O(1.2,.4,_),1.2,-6,46],fo:7,f:()=>{pe([[et,{x:.9,z:.6,c:"rap3",ab:2,h:k,r:.1}],[_t,{x:1.9,z:-1.2,c:"gang3",te:0,ab:1,h:["locker","griff"],r:-.2}],[nt,{x:-.4,z:-2.2,c:"froh",h:k}],[z[0],{x:2.4,z:-3.4,c:"huhn",bl:.3}],[z[2],{x:-2.2,z:-4.6,c:"ta2",bl:.3}],[z[1],{x:1.2,z:-5.2,c:"rap4",ab:5,bl:.3}]]),fn("blaster",2.3,0,.9,-.5)}},{b:5,s:"p",l:"violett",h:()=>[1.9,1.1,1.1],key:1,rim:1.2,nebel:.8,sp:[-1.4,-3.6,.4],c:_=>[O(-.35,.25,_),1.62,O(1.55,1.25,_),.95,1.6,-.35,31],fo:0,dof:1.2,f:()=>pe([[et,{x:.95,z:-.3,c:"steh",ab:2,wi:2.2,h:k,eng:1,bl:.55,froh:.2}],[z[3],{x:2.1,z:-2.6,c:"rap3",ab:6,bl:0}],[z[4],{x:-.6,z:-4,c:"maus1",bl:0}]])},{b:6,s:"v",l:"gold",h:()=>[1.2,.65,.65],key:.5,rim:1,nebel:1.6,sp:[2.3,-7.8,-.2],c:_=>[O(1.8,.7,_),O(.36,.55,_),O(1.2,.6,_),-.5,.75,-4.2,I.breit<1?50:34],fo:4.4,dof:.8,f:()=>{Di(-.7,-5,.32,Zt(.2,.24,I.k)*(I.k>.3&&I.k<.36?0:1),Zt(.4,.6,I.k)*1.3),pe([[nt,{x:1.35,z:-3.7,c:"rap2",ab:4,h:k,eng:1}],[z[2],{x:-2.6,z:-7,c:"rap4",ab:2,eng:1}]])}},{b:7,s:"p",l:"rot",h:()=>[1.9,1.2,1.2],key:.9,rim:1,nebel:.6,sp:[.2,-3.4,.2],c:_=>[O(1.1,1.5,_),O(.34,.3,_),O(1.75,1.55,_),1.75,.17,.8,30],fo:()=>1.02,dof:1.1,f:()=>{fn("blaster",1.75,.012*de(0,8),.8,-.12).scale.setScalar(1+.03*de(0,7)),pe([[et,{x:2.55,z:-.2,c:"rap3",bl:0,eng:1}],[z[4],{x:.7,z:-1.6,c:"br2",ab:20,bl:0,eng:1}]])}},{b:7.5,s:"v",l:"kalt",h:()=>[1.1,.55*(1-I.k*.8),.55*(1-I.k*.8)],key:1.1,rim:.8,nebel:.8,sp:[-1.2,-6.4,0],c:_=>[0,1.5,1.4,0,1.48,-1,34],fo:_=>_<.72?.9:O(.9,3.2,Zt(.72,.95,_)),dof:1.2,kz:[0,0,.5],f:()=>{let _=I.k<.62?.62:bn(0,.62-(I.k-.62)*9);fn("klappe",.02,1.42,.46,.06),qe.schrift.visible=!0,fn("klappe_arm",.02-.145,1.555,.46,.06).rotation.set(0,.06,_,"YXZ"),pe([[_t,{x:.1,z:-1.9,c:"steh",wi:.4,h:["faust","locker"],bl:1}],[z[7],{x:.52,z:.35,r:-2.6,c:"steh",ab:3,bl:0,eng:1,ik:ae=>fi(ae,"Right",new U(.2,1.36,.47),new U(.5,-1,.2)),h:["locker","griff"]}]])}},{b:8,s:"v",l:"blau",schlag:1,feuer:[[-5.6,-9],[5.6,-9],[-4,-11.5],[4,-11.5]],h:()=>[1.05,1,1],key:1.15,rim:1.3,nebel:1.3,sp:[2.6,-6.2,-.25],c:_=>[O(2.8,.4,Zt(0,1,_)),O(3.6,1.15,Zt(0,.8,_)),O(3.4,1.6,_),O(-.3,0,_),O(2.6,1.35,Zt(0,.8,_)),-4,O(52,38,_)],fo:0,f:()=>{Di(-3.1,-6.6,.75),pe([[_t,Z({x:.1,z:-2.6})],[nt,{x:1.9,z:-4.6,c:"rap4",ab:6,h:[F,k]}],[et,{x:-1.3,z:-4.4,c:"rap3",ab:3,h:[k,F]}],[z[0],{x:3.6,z:-7.6,c:"huhn"}],[z[1],{x:-.3,z:-7.8,c:"froh",ab:1}],[z[2],{x:1.3,z:-8.6,c:"maus3"}],[z[3],{x:-5.6,z:-6.8,c:"rap4",ab:12}]])}},{b:10,s:"v",l:"blau",h:()=>[1,1,1],key:1.25,rim:1.3,nebel:.9,sp:[-1.9,-6,.3],c:_=>[O(-.75,.5,_),O(.72,.85,_),O(-.4,-.7,_),.05,1.42,-2.9,36],fo:0,dof:1,f:()=>pe([[_t,Z({x:.1,z:-2.8,ab:8})],[z[2],{x:1.7,z:-6.2,c:"rap3",ab:2}],[z[0],{x:3.1,z:-7,c:"froh"}]])},{b:11,s:"v",l:"pink",h:()=>[1,1.05,1.05],key:1.15,rim:1.2,nebel:1.1,sp:[3.3,-6.9,-.6],c:_=>{let A=O(-.9,.55,_);return[-.9+lt(A)*6.2,O(.62,1.05,_),-5.2+In(A)*6.2,-.75,.95,-5.2,40]},fo:0,f:()=>{Di(-1.9,-5.8,.9,1,1.7),pe([[_t,we({x:.35,z:-4.2,ab:4,eng:1,r:.2})],[z[1],{x:-4.2,z:-5,c:"rap3",ab:9,eng:1}],[z[3],{x:-1.2,z:-8.6,c:"maus2",eng:1}]])}},{b:12,s:"v",l:"gold",h:()=>[1.15,.95,.95],key:1.1,rim:1.4,nebel:2,sp:[2.6,-10.6,-.2],c:_=>[O(.5,-.3,_),1.02,O(-4.2,-1.9,_),0,1.45,O(-9.4,-6.2,_),38],fo:0,f:()=>pe([[_t,{x:0,z:O(-10.2,-5.1,I.k),c:"gang1",h:[F,$],rap:1}],[nt,{x:1.35,z:O(-11.6,-6.6,I.k),c:"gang3",ab:1,h:k}],[et,{x:-1.35,z:O(-11.5,-6.5,I.k),c:"gang2",ab:2,h:k}],[z[0],{x:-2.5,z:O(-13,-8,I.k),c:"gang3",ab:3}],[z[2],{x:2.4,z:O(-13.2,-8.4,I.k),c:"gang1",ab:5}]])},{b:13,s:"v",l:"pink",h:()=>[1.05,1.15,1.15],key:1.2,rim:1.6,nebel:1.1,kz:[.1,0,-4.2],sp:[-1.9,-5.8,.4],c:_=>{let A=O(.5,-.35,_);return[.1+lt(A)*3.5,O(.5,.95,_),-4.2+In(A)*3.5,.1,1,-4.2,38]},fo:0,f:()=>{oe.wald(yt),oe.michelle(.1,-4.2,.5-I.k*.9,"sal3",1,{eng:1,bl:.7,froh:.6}),pe([[z[2],{x:-1.5,z:-6.6,c:"huhn"}],[z[4],{x:2.2,z:-6.9,c:"maus1",ab:4}]]),oe.lila(z[2]),I.star=Pe}},{b:14,s:"v",l:"rot",h:()=>[.8,.95,.95],key:1.2,rim:1.5,nebel:.5,sp:[1.35,-5.2,-.2],c:_=>[O(-.28,.22,_),1.63,O(-1.55,-1.75,_),0,1.62,-2.9,30],fo:0,dof:1.5,f:()=>pe([[_t,De({x:0,z:-2.9})],[z[1],{x:-1.6,z:-6,c:"huhn"}]])},{b:15,s:"v",l:"violett",h:()=>[1,1,1],key:1,rim:1.2,nebel:1.2,sp:[1.6,-2.2,-.2],c:_=>[O(-1.6,-.6,_),O(1.5,1.7,_),O(2.6,2.2,_),.3,1.3,-4,46],fo:0,f:()=>{pe([[_t,Te({x:-.4,z:-2.7})],[nt,{x:-1.9,z:-4.1,c:"rap3",ab:7,h:[$,k]}],[et,{x:.9,z:-4.5,c:"ta1",h:[k,F]}],[z[0],{x:2.9,z:-5.4,c:"froh"}],[z[4],{x:-3.2,z:-5.6,c:"maus1"}]]),qn(z[0],G[0],"stange",1)}},{b:16,s:"v",l:"blau",schlag:1,h:()=>[1,1,1],key:1.15,rim:1.4,nebel:1.2,sp:[-2.2,-6.5,.6],c:_=>{let A=_*4.4-.6;return[lt(A)*2.5,O(1.25,1.6,_),-5+In(A)*2.5,0,1.36,-5,42]},fo:0,f:()=>{pe([[_t,Z({x:0,z:-5,r:I.k*4.4-.6+.5,ab:12})],[nt,{x:-2.6,z:-3.4,r:2.1,c:"rap3",ab:3,h:[F,k],eng:1}],[et,{x:2.7,z:-3.6,r:-2.2,c:"rap4",h:[F,k],eng:1}],[z[0],{x:2.9,z:-6.6,r:-1,c:"huhn",eng:1}],[z[1],{x:.4,z:-8,r:0,c:"froh",eng:1}],[z[3],{x:-3.2,z:-7.4,r:.8,c:"maus3",eng:1}]])}},{b:18,s:"v",l:"pink",h:()=>[1,1,1],key:1.1,rim:1.3,nebel:.7,sp:[2.5,-6.3,-.4],c:_=>[O(-2.9,-1.7,_),O(.34,.5,_),O(-1,-.8,_),O(-1.1,-.2,_),O(.62,.95,_),-4.4,40],fo:0,dof:1,f:()=>{Di(-2.5,-5,.42,.06,1.5),pe([[_t,we({x:.75,z:-3.9,eng:1,ab:9})],[z[2],{x:1.9,z:-6.8,c:"rap4",ab:3,eng:1}]])}},{b:19,s:"v",l:"rot",h:()=>[.8,1.1,1.1],key:1.1,rim:1.5,nebel:.7,sp:[-1.25,-4.8,.2],c:_=>[O(.35,.05,_),O(1.5,1.62,_),O(-1.2,-1.75,_),.05,1.6,-2.9,33],fo:0,dof:1.4,f:()=>pe([[_t,De({x:.05,z:-2.9,ab:7})],[z[0],{x:1.5,z:-5.4,c:"froh"}]])},{b:20,s:"u",l:"violett",schlag:1,h:()=>[.55,1.25,1.25],key:1,rim:1.2,nebel:1,sp:[2.3,-4.4,-.3],c:_=>[0,O(1.75,1,_),O(3.6,.6,_),0,1.2,-5,O(66,54,_)],fo:0,f:()=>pe([[_t,Z({x:0,z:-2.3,ab:2})],[nt,Te({x:-1.35,z:-2.9,ab:6})],[et,Oe({x:1.35,z:-2.9,ab:4})],[z[0],{x:-2.3,z:-4.6,c:"maus3"}],[z[2],{x:.7,z:-5.2,c:"huhn"}],[z[3],{x:-.8,z:-5.4,c:"froh"}]])},{b:21,s:"u",l:"violett",h:()=>[.22,.55,.55],key:.62,rim:1.2,nebel:.5,kz:[0,0,-2],sp:[1.3,-4.6,-.2],c:_=>[O(.24,.06,_),O(.72,.64,_),O(-1.4,-1.5,_),0,.25,-2,O(29,25,_)],fo:_=>O(.74,.62,_),dof:1.3,f:()=>{pe([[et,{x:.05,z:-3.5,c:"rap3",h:k,eng:1}],[_t,{x:-.85,z:-3.8,c:"rap4",ab:3,h:k,eng:1}],[nt,{x:.95,z:-3.8,c:"rap2",ab:5,h:k,eng:1}]]),ot()}},{b:22,s:"p",l:"gruen",h:()=>[1.9,1.2,1.2],key:1.1,rim:1.3,nebel:.9,sp:[-1.9,-3.2,.7],c:_=>{let A=O(-.7,.5,_);return[1+lt(A)*4,O(.55,1.1,_),-2.4+In(A)*4,1,.75,-2.4,42]},fo:0,f:()=>pe([[z[4],{x:1,z:-2.4,c:"br1",ab:14,bl:0,eng:1}],[_t,{x:-.4,z:-3.9,r:.4,c:"rap4",ab:3,h:[F,k],eng:1,ziel:ve.set(1,.8,-2.4).clone()}],[et,{x:2.6,z:-3.4,r:-.7,c:"rap3",h:[k,$],eng:1}],[nt,{x:.9,z:-4.6,c:"froh",h:k,eng:1}],[z[0],{x:-1.4,z:-2,r:1,c:"huhn",eng:1}],[z[1],{x:2.7,z:-1.5,r:-1.3,c:"rap4",ab:8,eng:1}]])},{b:23,s:"u",l:"kalt",h:()=>[1.2,.12,.12],key:.5,rim:1.8,nebel:1.4,sp:[-1.1,-6.4,0],c:_=>[O(.22,.05,_),1.6,O(-1.35,-1.62,_),0,1.6,-2.8,28],fo:0,dof:1.7,f:()=>pe([[_t,{x:0,z:-2.8,c:"steh",wi:.6,rap:1,bl:1,h:k}]])},{b:24,s:"p",l:"pink",schlag:1,h:()=>[1.9,1.25,1.25],key:1.1,rim:1.3,nebel:1.1,sp:[2.1,-3,-.1],c:_=>[O(.75,1.9,_),O(1.7,1.2,_),O(3.6,3,_),O(1.5,1.7,_),1.25,-3,48],fo:0,f:()=>{pe([[_t,we({x:1.65,z:-.8,ab:2,eng:1})],[nt,Z({x:2.55,z:-1.5,ab:6,eng:1})],[et,Te({x:.75,z:-1.6,eng:1})],[z[0],{x:-1.2,z:-3,c:"froh",eng:1}],[z[1],{x:2.6,z:-3.4,c:"rap3",eng:1}],[z[2],{x:1.5,z:-3.6,c:"huhn",eng:1}],[z[3],{x:.7,z:-5,c:"maus1",eng:1}]]),qn(z[0],G[1],"stange"),qn(z[1],G[5],"stange2",2)}},{b:26,s:"v",l:"gold",h:()=>[1.1,1.1,1.1],key:1,rim:1.2,nebel:.8,sp:[1.6,-3.2,-2.6],funken:[[-3.4,-7.4],[3.4,-7.4]],c:_=>{let A=_*.9;return[lt(A)*1.2,O(7.6,6.2,_),-4.6+In(A)*2.4,0,.4,-5,50]},fo:0,f:()=>{Di(0,-5.6,I.k*.3+.3,1,1.6),pe([[_t,{x:-2,z:-4,r:2.1,c:"rap1",h:[F,$],eng:1,bl:.9}],[nt,{x:2.2,z:-4.6,r:-1.9,c:"rap4",h:[F,$],eng:1,bl:.9}],[et,{x:0,z:-2.2,r:3.1,c:"rap3",h:[F,$],eng:1,bl:.9}],[z[0],{x:-2.3,z:-6.8,r:1,c:"huhn",eng:1}],[z[1],{x:2.3,z:-7.4,r:-1,c:"froh",eng:1}],[z[2],{x:.3,z:-9.2,c:"maus2",eng:1}],[z[3],{x:-1.4,z:-8.9,r:.4,c:"rap4",eng:1}]])}},{b:27,s:"v",l:"rot",h:()=>[1,1.1,1.1],key:1.2,rim:1.4,nebel:.9,sp:[1.5,-4.2,-.2],c:_=>[O(-.5,.4,_),.55,O(-.2,-.5,_),0,1.55,-3,46],fo:0,f:()=>pe([[nt,Z({x:0,z:-2.8,ab:8})],[_t,{x:-1.4,z:-4,c:"froh",h:[F,$]}],[et,{x:1.2,z:-4.8,c:"hampel",ab:8,h:[F,$]}]])},{b:28,s:"p",l:"blau",schlag:1,h:()=>[2,1.1,1.1],key:1.15,rim:1.3,nebel:1.2,sp:[-1.8,-7.6,.3],c:_=>[O(.8,1.2,_),1.25,O(-2.1,1.3,_),O(1.8,1.8,_),1.35,O(-6,-3,_),42],fo:0,f:()=>pe([[nt,{x:1.9,z:O(-6.4,-1.6,I.k),c:"gang2",ab:0,h:[F,$],rap:1,eng:1}],[z[0],{x:2.3,z:-7.4,c:"rap3",ab:5}],[z[4],{x:-.9,z:-9.2,c:"rap4",ab:11}],[_t,{x:2.65,z:O(-8.6,-4.4,I.k),c:"gang1",ab:2,h:k,eng:1}]])},{b:30,s:"p",l:"blau",h:()=>[1.9,1,1],key:1.2,rim:1.4,nebel:.6,sp:[-1.3,-4.3,.3],c:_=>[O(.35,.75,_),1.57,O(.35,.1,_),1.2,1.55,-1.1,31],fo:0,dof:1.4,f:()=>pe([[nt,De({x:1.2,z:-1.1,eng:1})],[z[2],{x:2.3,z:-4.2,c:"huhn",bl:0}]])},{b:31,s:"p",l:"violett",h:()=>[1.9,1.15,1.15],key:1.15,rim:1.2,nebel:.8,sp:[2.4,-5.4,-1.1],c:_=>[O(-1.6,-1,_),1.05,O(-1.5,-3.6,_),2.4,1.32,O(-2.6,-3.4,_),42],fo:0,f:()=>pe([[nt,we({x:1.95,z:-2.7,r:-1.2,eng:1,ab:4})],[et,{x:2.5,z:-4.1,r:-1.2,c:"rap3",h:[k,F],eng:1}]])},{b:32,s:"p",l:"gold",schlag:1,h:()=>[2,1.15,1.15],key:1.15,rim:1.3,nebel:1,sp:[-.9,-2.2,.3],c:_=>[O(1.9,-.6,_),O(.75,1.2,_),O(3.4,2.6,_),O(1.4,.6,_),1.3,-1.4,44],fo:0,f:()=>pe([[nt,Z({x:.8,z:-.7,ab:4})],[_t,{x:2.1,z:-1.8,c:"rap3",ab:8,h:[$,k]}],[z[1],{x:-1.9,z:-3.4,c:"ta2"}],[z[3],{x:2.4,z:-4,c:"maus3"}],[z[0],{x:.8,z:-4.6,c:"froh"}]])},{b:34,s:"p",l:"gold",h:()=>[2,1.15,1.15],key:1.25,rim:1.4,nebel:.7,sp:[-1.5,-4.4,.4],c:_=>[O(0,.42,_),1.6,O(.55,.25,_),.95,1.6,-1.2,31],fo:0,dof:1.3,f:()=>{pe([[nt,{x:.95,z:-1.2,c:"steh",wi:1.6,rap:1,bl:1,h:["zeig","latte"],eng:1}]]),oe.butterTelefon(nt),oe.michelle(2.15,-3.6,-.35,"sal3",5,{eng:1})}},{b:35,s:"p",l:"rot",h:()=>[1.9,1.2,1.2],key:1.2,rim:1.4,nebel:.8,sp:[-1.35,-2.9,.3],c:_=>[O(.2,.7,_),O(.45,.6,_),O(.9,.5,_),1,1.5,-1.2,46],fo:0,f:()=>pe([[nt,we({x:1,z:-1.2,ab:12,eng:1})],[z[2],{x:2.5,z:-3,c:"rap4"}]])},{b:36,s:"u",l:"gruen",schlag:1,h:()=>[.6,1.3,1.3],key:1.1,rim:1.3,nebel:1.3,sp:[-2.2,-5.4,.4],c:_=>{let A=O(2.2,5.2,_);return[.15,1.35,-3+A,0,1.32,-3,2*Math.atan(1.35/A)*180/Mt]},fo:0,f:()=>pe([[nt,Te({x:0,z:-3,ab:12})],[z[0],{x:1.7,z:-6,c:"maus1"}],[z[1],{x:-1.1,z:-7,c:"rap3"}],[z[4],{x:.8,z:-8,c:"huhn"}]])},{b:37,s:"v",l:"gold",h:()=>[1.15,1.05,1.05],key:1.15,rim:1.5,nebel:1,kz:[.45,0,-4.5],sp:[-2,-5.4,.4],c:_=>{let A=O(-.55,.35,_);return[lt(A)*3.4,O(.75,1.25,_),-4.6+In(A)*3.4,.18,.98,-4.6,40]},fo:0,f:()=>{oe.wald(yt),Et(0,.62)}},{b:38,s:"p",l:"pink",h:()=>[2.1,1.1,1.1],key:1.1,rim:1.2,nebel:.7,sp:[.7,-8.6,-.2],c:_=>[O(.9,.2,_),1.35,O(-3.4,-4.1,_),-.6,1.3,-6.9,42],fo:0,f:()=>pe([[nt,Oe({x:-1.45,z:-6.2,r:.4,ab:16,eng:1})]])},{b:39,s:"v",l:"blau",h:()=>[.9,1,1],key:1.2,rim:1.4,nebel:.8,sp:[-1.4,-5,.2],c:_=>[O(.4,-.1,_),1.5,O(-1.1,-1.4,_),0,1.55,-2.9,32],fo:0,dof:1.4,f:()=>pe([[nt,De({x:0,z:-2.9,ab:5})],[z[3],{x:1.6,z:-6,c:"froh"}]])},{b:40,s:"p",l:"violett",schlag:1,h:()=>[2,1.2,1.2],key:1.1,rim:1.4,nebel:1.2,sp:[-.6,-3.6,.4],c:_=>{let A=O(.9,-.7,_);return[1+lt(A)*2.9,O(1.1,1.5,_),-1.6+In(A)*2.9,1,1.35,-1.6,44]},fo:0,f:()=>pe([[nt,we({x:1,z:-1.6,eng:1,ab:16})],[et,{x:2.4,z:-3.2,c:"rap4",ab:2,h:k,eng:1}],[z[0],{x:-.6,z:-5,c:"ta1",eng:1}],[z[2],{x:1.2,z:-5.6,c:"huhn",eng:1}]])},{b:41,s:"p",l:"gold",h:()=>[2,1.2,1.2],key:1.25,rim:1.5,nebel:.9,sp:[-.5,-3.4,.3],c:_=>[O(.45,.85,_),O(1.18,1.32,_),O(1.35,1.1,_),1,O(1.38,1.48,_),-1.2,42],fo:0,f:()=>{pe([[nt,{x:1,z:-1.2,c:"steh",wi:1.8,rap:1,bl:.8,h:["offen","offen"],eng:1}],[et,{x:2.3,z:-2.9,c:"rap4",ab:3,h:k,eng:1}]]),oe.butterRegen(nt),oe.wald(Dt),oe.michelle(-.2,-3.6,.2,"sal1",9,{eng:1})}},{b:42,s:"p",l:"pink",h:()=>[2,1.25,1.25],key:1.1,rim:1.4,nebel:1.2,sp:[2.1,-2.8,-.2],c:_=>[O(1,1.75,_),O(1.9,1.2,_),O(4.4,2.5,_),1.6,1.25,-2.4,O(50,44,_)],fo:0,f:()=>{pe([[nt,Z({x:1.65,z:-.7,eng:1})],[_t,Te({x:.75,z:-1.5,rap:0,eng:1})],[et,Oe({x:2.55,z:-1.4,rap:0,eng:1})],[z[0],{x:-1.1,z:-2.9,c:"froh",eng:1}],[z[1],{x:1.2,z:-3.8,c:"maus3",eng:1}],[z[2],{x:-.6,z:-4.6,c:"huhn",eng:1}],[z[4],{x:2.4,z:-4.4,c:"rap4",eng:1}]]),qn(z[0],G[2],"stange")}},{b:44,s:"u",l:"violett",schlag:1,h:()=>[.5,1.3,1.3],key:1.1,rim:1.4,nebel:1.2,sp:[-2,-4.8,.3],c:_=>[O(-.6,.2,_),O(.8,1.25,_),O(1.8,.2,_),0,1.4,-2.8,46,O(-.16,.06,_)],fo:0,f:()=>pe([[et,we({x:0,z:-2.7})],[_t,{x:-1.5,z:-4.2,c:"rap3",h:k}],[nt,{x:1.4,z:-4.1,c:"rap4",ab:9,h:k}],[z[3],{x:.5,z:-6.4,c:"maus2"}]])},{b:45,s:"v",l:"pink",h:()=>[1.1,1.1,1.1],key:1.15,rim:1.5,nebel:.8,kz:[.7,0,-4.4],sp:[-1.9,-6.4,.3],c:_=>[O(-1.05,-.45,_),O(1.3,1.42,_),O(-2.65,-2.9,_),O(.3,.48,_),O(1.12,1.22,_),-4.6,36],fo:()=>1.95,dof:.8,f:()=>{oe.wald(yt),Et(.5,1.05)}},{b:46,s:"u",l:"gruen",h:()=>[.5,1.1,1.1],key:1.2,rim:1.5,nebel:.7,sp:[1.2,-5.2,-.1],c:_=>[O(-.3,.2,_),1.66,O(-1.35,-1.55,_),0,1.66,-2.8,31],fo:0,dof:1.5,f:()=>pe([[et,De({x:0,z:-2.8,ab:3})]])},{b:47,s:"u",l:"rot",h:()=>[.35,.1,.1],key:.42,rim:1.6,nebel:1.2,sp:[-1.3,-5.8,.2],c:_=>[O(.35,.12,_),1.62,O(-1.6,-1.95,_),0,1.68,-2.8,28],fo:0,dof:1.7,f:()=>pe([[et,{x:0,z:-2.8,c:"steh",wi:.5,rap:1,bl:1,h:k}]])},{b:48,s:"u",l:"pink",schlag:1,h:()=>[1,1.2,1.2],key:1.1,rim:1.3,nebel:1.4,sp:[2.2,-9.6,-.2],c:_=>[O(.3,-.2,_),1.15,O(-5.6,-1,_),0,1.35,O(-10,-5.4,_),42],fo:0,f:()=>pe([[et,{x:0,z:O(-9.2,-4.3,I.k),c:"gang1",h:[F,$],rap:1}],[_t,{x:-1.3,z:O(-10.6,-5.7,I.k),c:"gang2",ab:1,h:k}],[nt,{x:1.3,z:O(-10.5,-5.6,I.k),c:"gang3",ab:3,h:k}],[z[0],{x:-2.2,z:O(-12.4,-7.6,I.k),c:"gang1",ab:6}],[z[2],{x:.5,z:O(-12.6,-7.9,I.k),c:"gang3",ab:5}]])},{b:50,s:"u",l:"gold",h:()=>[.8,1.2,1.2],key:1.15,rim:1.3,nebel:.8,sp:[-1.9,-4.2,.4],c:_=>[O(.9,.2,_),.42,O(-.4,-.7,_),0,1.5,-3,48],fo:0,f:()=>pe([[et,Te({x:.1,z:-3,ab:4})],[z[4],{x:1.7,z:-5,c:"br2",ab:12,bl:0}]])},{b:51,s:"u",l:"blau",h:()=>[.7,1.2,1.2],key:1.1,rim:1.1,nebel:.6,sp:[-2.5,-6.3,1],c:_=>[2.5,1.4,O(-1.4,-2.8,_),-1.7,1.35,O(-3.8,-4.4,_),42],fo:0,f:()=>pe([[et,Oe({x:-1.2,z:-3.9,r:1.1,eng:1,ab:8})],[nt,{x:-2.2,z:-5,r:1.2,c:"rap4",h:k,eng:1}]])},{b:52,s:"v",l:"rot",schlag:1,feuer:[[-5.6,-9],[5.6,-9],[-4,-11.5],[4,-11.5]],h:()=>[1,1.1,1.1],key:1.15,rim:1.4,nebel:1.2,sp:[3.2,-5.6,-.5],c:_=>{let A=O(-.55,.6,_);return[lt(A)*5,O(.75,1.5,_),-4.6+In(A)*5,0,1.15,-4.6,42]},fo:0,f:()=>{Di(0,-6.8,.05,1,1.6),pe([[et,Z({x:0,z:-3.4,ab:2,eng:1})],[_t,{x:-1.9,z:-5,c:"rap4",h:[F,k],eng:1}],[nt,{x:1.9,z:-5.1,c:"rap3",h:[k,F],eng:1}],[z[1],{x:-3.4,z:-7,c:"froh",eng:1}]])}},{b:53,s:"v",l:"gold",h:()=>[1.05,1.15,1.15],key:1.2,rim:1.6,nebel:1.1,kz:[0,0,-4.2],sp:[-1.9,-5.8,.4],c:_=>{let A=O(-.5,.45,_);return[lt(A)*2.7,O(1.55,1.42,_),-4.2+In(A)*2.7,0,1.3,-4.2,34]},fo:0,f:()=>{oe.wald(yt),oe.michelle(0,-4.2,-.3+I.k*.8,"sal1",5,{eng:1,bl:.7,froh:.6}),pe([[z[2],{x:-1.5,z:-6.6,c:"huhn"}],[z[4],{x:2.2,z:-6.9,c:"maus1",ab:4}]]),oe.lila(z[2]),I.star=Pe}},{b:54,s:"v",l:"violett",h:()=>[.9,1.1,1.1],key:1.2,rim:1.5,nebel:.6,sp:[1.2,-4.7,-.1],c:_=>[O(.25,-.15,_),O(1.6,1.68,_),O(-1.35,-1.5,_),0,1.68,-2.8,31],fo:0,dof:1.5,f:()=>pe([[et,De({x:0,z:-2.8,ab:9})],[z[0],{x:-1.7,z:-6,c:"huhn"}]])},{b:55,s:"v",l:"blau",stat:1,h:()=>[1,1.05,1.05],key:1.1,rim:1.3,nebel:.8,sp:[.95,-5,-.1],c:_=>[O(-.7,.1,_),1.5,O(-.9,-1.6,_),O(-.3,.95,Zt(.2,.8,_)),1.45,-4.6,32],fo:_=>O(1.9,3.5,Zt(.35,.65,_)),dof:1.6,f:()=>pe([[et,Te({x:-.55,z:-2.7,eng:1})],[z[3],{x:2.4,z:-7,c:"rap3",eng:1}]])},{b:56,s:"v",l:"pink",schlag:1,funken:[[-3.6,-6.8],[3.6,-6.8]],h:()=>[1.1,1.15,1.15],key:1.05,rim:1.3,nebel:1,sp:[1.5,-3.9,-.2],c:_=>[O(-2.2,1.4,_),O(.8,4.4,Zt(.2,1,_)),O(1.2,4.2,_),0,O(1.3,2.4,_),-6,O(46,52,_)],fo:0,f:()=>{pe([[et,Oe({x:0,z:-2.6})],[_t,we({x:-1.5,z:-3.2,rap:0})],[nt,Te({x:1.4,z:-3.1,rap:0})],[z[0],{x:-3,z:-4.6,c:"froh"}],[z[1],{x:3,z:-4.8,c:"rap4"}],[z[2],{x:-.8,z:-5.2,c:"huhn"}],[z[3],{x:.6,z:-6,c:"maus1"}],[z[4],{x:-2.2,z:-6.4,c:"maus3"}]]),qn(z[0],G[3],"stange"),qn(z[1],G[0],"stange2",2)}},...[[_t,"rot",1.62],[nt,"blau",1.56],[et,"violett",1.7],[Ze,"gold",1.6]].map(([_,A,ae],ce)=>({b:58+ce*.5,s:ce%2?"u":"v",l:A,h:()=>ce%2?[.6,1.2,1.2]:[1,1.1,1.1],key:1,rim:1.5,nebel:.5,sp:ce===3?null:[1.3,-5,-.1],nah:ce===3,c:ne=>[O(.3,-.1,ne)*(ce%2?-1:1),ae,O(-1.3,-1.6,ne),0,ae,-2.8,31],fo:0,dof:1.5,f:()=>pe([[_,{x:0,z:-2.8,c:"steh",wi:2,ab:3,h:[F,$],rap:ce<3,bl:1,froh:ce===3?.9:0,eng:1}]])})),{b:60,s:"v",l:"gold",schlag:1,konf:1,feuer:[[-5,-7.4],[5,-7.4],[-3.8,-10.5],[3.8,-10.5]],h:()=>[1.2,1.25,1.25],key:1.1,rim:1.4,nebel:.9,sp:[.75,-3.4,-.1],c:_=>[O(-1.6,1.2,_),O(.5,.9,_),O(1.4,1,_),0,1.5,-4,48],fo:0,f:()=>{pe([[_t,{x:-.4,z:-2.7,c:"hampel",ab:2,h:[F,$],rap:1}],[nt,{x:1.75,z:-3,c:"froh",h:[F,$],rap:1}],[et,{x:-1.8,z:-3.1,c:"rap1",h:[$,F],rap:1}],[z[0],{x:-3,z:-4.7,c:"froh",ab:1}],[z[1],{x:3,z:-4.9,c:"huhn"}],[z[2],{x:-.6,z:-5.2,c:"maus2"}],[z[3],{x:1.6,z:-5.8,c:"rap4"}]]),qn(z[0],G[2],"stange"),qn(z[1],G[4],"stange2",2)}},{b:62,s:"v",l:"gold",konf:1,h:()=>[1.3,1.1,1.1],key:1,rim:1.2,nebel:.8,sp:[-.2,-4.4,0],c:_=>{let A=Zt(0,1,_);return[O(.4,3.4,A),O(1.5,3.2,A),O(.6,9,A),O(0,.2,A),O(1.35,1.2,A),-3.4,O(44,52,A)]},fo:0,f:()=>{pe([[_t,we({x:-.6,z:-2.6,eng:1,rap:0})],[nt,Te({x:.7,z:-2.7,eng:1,rap:0})],[et,Oe({x:-1.7,z:-3.3,eng:1,rap:0})],[z[0],{x:-2.7,z:-4.6,c:"froh",eng:1}],[z[1],{x:2.3,z:-4.2,c:"huhn",eng:1}],[z[2],{x:1.2,z:-5.2,c:"maus3",eng:1}]]),zs(.9,2.2,Mt+.25,ve.set(0,1.3,-3).clone()),Bs(2.6,3.6,Mt+.5),fn("stuhl",3.5,0,3.4,Mt+.6),fn("sb0",-2.9,0,1.8,2.5),fn("sb1",3.7,0,.4,-2.2),fn("fr0",-4.4,0,-1.4,1.9),fn("fr1",4.6,0,-2.6,-1.8),fn("fr2",-3.9,0,4,2.6),$i([[1.6,4.6,.5],[-1,5,2],[2.3,5.4,-1],[-.4,3.9,1]])}},{b:64,s:"v",l:"kalt",h:()=>[1.3,1,1],key:1,rim:1.1,nebel:.6,sp:[-.9,-3.4,.2],c:_=>[O(.3,1.5,_),O(1.35,1.65,_),O(4.6,4.2,_),O(1.9,.4,_),1.4,0,40],fo:3.2,dof:.7,f:()=>{pe([[_t,{x:-.8,z:-2.9,c:"rap3",eng:1}],[nt,{x:.5,z:-3,c:"froh",eng:1}],[et,{x:-1.9,z:-3.4,c:"rap4",eng:1}]]),zs(I.breit<1?.75:.2,1.6,Mt+.1,ve.set(-.2,1.3,-3).clone()),Bs(I.breit<1?1.55:1.9,I.breit<1?1.2:1.7,Mt-.15),fn("stuhl",2.9,0,1.2,Mt+.4),fn("sb0",-2.7,0,.6,2.5),fn("sb1",3.5,0,-.8,-2.1),fn("fr0",-3.4,0,-2.6,1.7),$i([[.9,2.6,.5],[1.4,2.9,2]])}},{b:66,s:"v",l:"blau",h:_=>[1.2*(1-Zt(.75,.95,_)),.9*(1-Zt(.35,.5,_)),.9*(1-Zt(.5,.65,_))],key:.5,rim:1,nebel:1.8,nachher:1,sp:[0,-2.2,0],c:_=>[O(0,.12,_),O(1.1,.75,_),O(1.9,1.4,_),0,O(1.5,1.3,_),-9,40],fo:_=>O(4.2,3.6,_),f:()=>{pe([[_t,{x:0,z:O(-4.6,-10,I.k),r:Mt,c:"gang1",bl:0,h:k}],[nt,{x:1.2,z:O(-4.8,-10.2,I.k),r:Mt,c:"gang3",ab:1,bl:0,h:k}],[et,{x:-1.2,z:O(-4.9,-10.1,I.k),r:Mt,c:"gang2",ab:2,bl:0,h:k}]]),$i([[.9,-1.6,.6],[-.8,-1.2,-.5],[1.3,-.8,2]])}}],yt=[[-4.6,-9.4,5],[-3.1,-10,1],[3.2,-10,0],[4.7,-9.4,2],[-6.1,-8.4,3],[6.2,-8.4,1]],Dt=[[-1.9,-6.4,1],[-1.4,-8.4,5],[2.6,-7.4,2],[-2.1,-4.6,0]],zt=[[-2.2,-8.2,5],[2.2,-8.4,1],[-1.5,-9.6,2],[1.5,-9.8,0]],Pn={1:0,4(){oe.wald(Dt),oe.lila(et)},5(){oe.lila(et,"Right",{x:.2,z:.3,y:-.06})},6(){oe.qualm(Zt(.5,.8,I.k))},7(){oe.lila(et,"Left")},8(){oe.wald(yt),oe.michelle(3.15,-3.7,-.35,"sal1",2),oe.lila(et),oe.qualm(.8)},10(){oe.wald(yt),oe.michelle(-1.35,-5.4,.2,"sal3",4)},11(){oe.wald(yt),oe.qualm(1),oe.faecher(z[1])},12(){oe.wald(yt),oe.michelle(2.55,O(-10.4,-5.4,I.k),-.1,"sal2",0),oe.lila(et),oe.faecher(nt)},14(){oe.wald(yt),oe.geld(.5)},15(){oe.wald(yt),oe.michelle(3,-4.3,-.35,"sal3",10),oe.lila(et,"Left"),oe.pumpe(z[4])},16(){oe.wald(yt),oe.michelle(-3.6,-6.4,1.1,"sal1",6,{eng:1}),oe.faecher(et,"Left"),oe.pumpe(z[3])},18(){oe.wald(yt),oe.qualm(1.2),oe.geld(.6)},19(){oe.wald(yt),oe.lila(_t,"Left",{x:.21,z:.28,y:-.05})},20(){oe.wald(zt),oe.michelle(2.3,-2.8,-.45,"sal1",0),oe.lila(et),oe.faecher(nt),oe.geld(1),oe.champ(z[3]),oe.pumpe(z[0],{schuss:1})},22(){oe.wald(Dt),oe.faecher(z[1])},24(){oe.wald(Dt),oe.geld(1,-2.6),oe.lila(et),oe.michelle(-.15,-1.75,.3,"sal3",8,{eng:1}),oe.champ(z[2]),oe.pumpe(z[3],{schuss:1})},26(){oe.geld(1,-4.5),oe.berg(-2.6,-2.9,.5),oe.qualm(1)},27(){oe.wald(yt),oe.michelle(2.5,-4.2,-.3,"sal1",4)},28(){oe.wald(Dt),oe.lila(z[0]),oe.michelle(-1.35,O(-7.4,-5.2,I.k),.3,"sal2",4)},30(){oe.butterTelefon(nt)},31(){oe.lila(et)},32(){oe.wald(Dt),oe.michelle(-.55,-3.1,.25,"sal1",8),oe.lila(_t),oe.pumpe(z[1])},35(){oe.wald(Dt),oe.butterFaecher(nt)},36(){oe.wald(zt),oe.pumpe(z[1])},38(){oe.butterTelefon(nt)},39(){oe.wald(yt),oe.geld(.5)},40(){oe.wald(Dt),oe.michelle(2.55,-1.9,-.6,"sal3",0,{eng:1}),oe.lila(et,"Right")},42(){oe.wald(Dt),oe.geld(1,-2.6),oe.michelle(-.1,-1.6,.3,"sal1",2,{eng:1}),oe.champ(z[2]),oe.lila(et),oe.pumpe(z[4],{schuss:1})},44(){oe.wald(zt),oe.lila(_t),oe.michelle(1.95,-5,-.3,"sal3",6)},46(){oe.wald(zt),oe.lila(et,"Left",{x:.22,z:.27,y:-.05})},48(){oe.wald(zt),oe.michelle(-2.3,O(-10.2,-5.4,I.k),0,"sal2",8),oe.lila(_t),oe.pumpe(z[0])},50(){oe.geld(.8),oe.faecher(et)},51(){oe.lila(nt)},52(){oe.wald(yt),oe.michelle(3.1,-4.6,-.5,"sal1",10,{eng:1}),oe.lila(_t),oe.faecher(nt),oe.qualm(1),oe.berg(-1.5,-3.2,.3)},54(){oe.wald(yt),oe.geld(.6)},55(){oe.wald(yt)},56(){oe.wald(yt),oe.geld(1),oe.michelle(-3.1,-3.5,.4,"sal3",12),oe.lila(nt),oe.champ(z[2]),oe.champ(z[4]),oe.pumpe(z[3],{schuss:1})},60(){oe.wald(yt),oe.geld(1),oe.michelle(-3.1,-3.3,.4,"sal1",0),oe.champ(z[2]),oe.champ(z[3]),oe.pumpe(nt,{schuss:1}),oe.lila(et),oe.berg(.6,-1.9,-.3)},62(){oe.michelle(1.75,-3.3,-.3,"sal3",2,{eng:1}),oe.lila(_t),oe.wald([[-4.6,-9.4,5],[-3.1,-10,1],[3.2,-10,0],[4.7,-9.4,2]]),oe.berg(.6,-1.6,-.3)},64(){oe.michelle(1.35,-3.2,-.25,"steh",0,{eng:1,h:["locker","latte"]}),oe.lila(Pe,"Left")}};gt.forEach((_,A)=>_.e=gt[A+1]?.b??iu);let Se={art:"",seit:-99,flg:0,zei:0,nah:0,pkt:0,tr:0,n:0,log:[]},Ln=["huhn","maus1","hippo","hampel","maus3","robo","maus2","br2"],Nt=["hoernli","peace","shaka","drei","daumen","zeig"],Qi=_=>{let A=I.s,ae=Ir(A-Math.round(A)),ce=ae<.13?2:ae<.24?1:0;return Se.n++,Se.tr+=ce?1:0,Se.pkt+=[2,6,10][ce]*(_===Se.art&&I.s-Se.seit<3?.4:1),(_==="flagge"&&Se.art==="flagge"||_==="flagge")&&(Se.flg=(Se.flg+(Se.art==="flagge"?1:0))%6),_==="zeichen"&&(Se.zei=(Se.zei+1)%Nt.length),_==="tanz"&&(Se.tz=((Se.tz??-1)+1)%Ln.length),_==="nah"&&(Se.nahT=I.s),Se.art=_,Se.seit=I.s,ce},xn=0,er=1;function Ni(_){let A=Ze;if(xn=0,_.nah)return;if(!_.sp){Zn(A,null);return}let[ae,ce,ne]=_.sp,be=I.s-Se.seit,Ee=be<8?Se.art:"",me={x:ae,z:ce,r:ne,c:"rap4",ab:5,h:k,froh:.35,wi:1};if(Ee==="tanz"&&(me={...me,c:Ln[Se.tz||0],ab:0,h:k,froh:.9,bl:.5}),Ee==="zeichen"&&(me={...me,c:["rap3","rap1","rap4"][Se.zei%3],h:[Nt[Se.zei],Nt[Se.zei]],boese:.8,froh:0}),Ee==="flagge"&&(me={...me,c:"froh",froh:.9}),!_.nachher){let tt=I.breit,Be=_.c(.5),Je=Be[0]*(tt<1&&Ir(Be[0])>1.6?O(1,tt,.5):1),Ge=Be[3]*O(1,tt,.6)-Je,ut=Be[5]-Be[2],pt=bn(.001,Math.hypot(Ge,ut)),Rt=-ut/pt,Vt=Ge/pt,Pt=ae*tt-Je,Jt=ce-Be[2],Sn=(Pt*Ge+Jt*ut)/pt,cn=Pt*Rt+Jt*Vt,Gt=Sn*Math.tan(Be[6]*Mt/360)*a.aspect,$t=cn;if(Gt>.35){let Jn=bn(.12,Gt-.32);$t=Ki(cn,-Jn,Jn),Ir($t)<ui(.55,Jn*.65)&&($t=(cn<0?-1:1)*ui(.7,Jn*.7))}me.x=ae*tt+($t-cn)*Rt,me.z=ce+($t-cn)*Vt,me.eng=1;let nn=ve.set(me.x,1.4,me.z).applyMatrix4(a.matrixWorldInverse),Mi=bn(.1,-nn.z*Math.tan(a.fov*Mt/360)*a.aspect-.23),di=bn(0,Ir(nn.x)-Mi),bi=-Math.sign(nn.x)*di*Zt(0,.28,di)*Zt(.45,1.1,-nn.z);Xe.set(1,0,0).transformDirection(a.matrixWorld),me.x+=Xe.x*bi,me.z+=Xe.z*bi}let ze=Se.nahT!==void 0?I.s-Se.nahT:99,it=ze<7?Zt(0,.8,ze)*(1-Zt(5.6,6.6,ze)):0;if(it>0){a.updateMatrixWorld();let tt=Math.tan(a.fov*Mt/360),Be=.92/tt*.36+.36;xn=it,er=Be;let Je=0,Ge=ve.set(Je,-.06,-Be).applyMatrix4(a.matrixWorld),ut=bn(-.75,ui(.55,Ge.y-1.62*(A.o.groesse||1))),pt=Ge.x,Rt=Ge.z;me.x=O(me.eng?me.x:me.x*I.breit,pt,it),me.z=O(me.z,Rt,it),me.y=ut*it,me.eng=1,me.r=O(me.r,Math.atan2(a.position.x-pt,a.position.z-Rt),it),me.bl=1,me.froh=.45,me.c="steh",me.wi=1.6,me.te=1.4;let Vt=Se.art==="zeichen"?Nt[Se.zei]:"peace";me.h=[Vt,Vt],me.mund=Pt=>{Pt[0]=.35*it*(.5+.5*lt(I.s*Mt)),Pt[5]=.8*it},me.ik=Pt=>{let Jt=new sn;a.getWorldQuaternion(Jt);let Sn=Gt=>ve.set(Je+Gt*(ui(.29,tt*a.aspect*Be*.64)+.012*lt(I.s*Mt)),-.13+.03*In(I.s*Mt*2),-Be+.13).applyMatrix4(a.matrixWorld).clone(),cn=Gt=>Ce.set(Gt*.7,-1,0).applyQuaternion(Jt).clone();fi(Pt,"Left",Sn(1),cn(1),it),fi(Pt,"Right",Sn(-1),cn(-1),it)}}if(Zn(A,me),it>0){let tt=Ot(A,"Head").getWorldPosition(ve),Be=Ce.set(0,.11*er*Math.tan(a.fov*Mt/360),-er).applyMatrix4(a.matrixWorld);A.g.position.addScaledVector(Be.sub(tt),it),A.g.updateMatrixWorld(!0)}if(Ee==="flagge"){let tt=G[Se.flg];qn(A,tt,"stange2",0,it>0?.35:.8)}}let yi=new pn(4,4,{type:Bn,generateMipmaps:!0,minFilter:li,magFilter:rn}),dt=new Un;function _n(){dt.fov=a.fov,dt.aspect=a.aspect,dt.near=a.near,dt.far=60;let _=a.matrixWorld,A=ve.setFromMatrixPosition(_),ae=Ce.set(0,0,-1).transformDirection(_),ce=Xe.set(0,1,0).transformDirection(_);dt.position.set(A.x,-A.y,A.z);let ne=new U(A.x+ae.x,-(A.y+ae.y),A.z+ae.z);dt.up.set(ce.x,-ce.y,ce.z),dt.lookAt(ne),dt.updateProjectionMatrix(),dt.updateMatrixWorld();let be=new ri(new U(0,1,0),-.004).applyMatrix4(dt.matrixWorldInverse),Ee=new vt(be.normal.x,be.normal.y,be.normal.z,be.constant),me=dt.projectionMatrix,ze=new vt((Math.sign(Ee.x)+me.elements[8])/me.elements[0],(Math.sign(Ee.y)+me.elements[9])/me.elements[5],-1,(1+me.elements[10])/me.elements[14]);Ee.multiplyScalar(2/Ee.dot(ze)),me.elements[2]=Ee.x,me.elements[6]=Ee.y,me.elements[10]=Ee.z+1,me.elements[14]=Ee.w,dt.projectionMatrixInverse.copy(me).invert(),Yi.an.value=0,Yi.bild.value=null;let it=Xt.flatMap(Be=>[Be.pelz,...Be.haare]).filter(Be=>Be?.visible);it.forEach(Be=>Be.visible=!1),Xn(0);let tt=L.visible;L.visible=!1,n.shadowMap.autoUpdate=!0,n.setRenderTarget(yi),n.clear(),n.render(s,dt),n.shadowMap.autoUpdate=!1,L.visible=tt,it.forEach(Be=>Be.visible=!0),Xn(1),Yi.an.value=1,Yi.bild.value=yi.texture}let Xn=_=>{for(let A of Xt)if(A.nah.length){let ae=A.g.position.distanceTo(a.position)*Math.tan(a.fov*Mt/360),ce=_&&(ae<(t>1?1.75:t?1.05:.75)||A===I.star&&ae<(t>1?2.2:1.5));A.nah.forEach(ne=>ne.visible=ce),A.fern.visible=!ce}},Kt=new Cs(n),dn=new Rr(t>1?128:64,{type:Bn}),ti=new ur(.1,120,dn),Vs=null,lu=_=>{let A=[];s.traverse(ae=>{ae.isMesh&&ae.visible&&!Object.values(C).includes(ae)&&ae.parent&&(A.push(ae),ae.visible=!1)}),_(),A.forEach(ae=>ae.visible=!0)};function ep(){lu(()=>{Yi.an.value=0,ti.position.set(0,1.3,-3),ti.update(n,s);let _=Kt.fromCubemap(dn.texture);Vs?.dispose(),Vs=_,s.environment=_.texture})}lu(()=>{for(let _ in C)q(_),D[_]=u.sh?.[_]||B(_,1.35,_==="v"?-3.5:-3)}),l(),La.value=1;let cu=[0,0],Gs=1;function hu(_,A,ae){cu=[_,A,ae],n.setPixelRatio(1);let ce=bn(2,Ji(_*ae*Gs)&-2),ne=bn(2,Ji(A*ae*Gs)&-2);n.setSize(ce,ne,!1),r.groesse(ce,ne),a.aspect=_/A;let be=t>1?2:3;yi.setSize(bn(2,Ji(ce/be)),bn(2,Ji(ne/be))),Yi.groesse.value.set(ce,ne),I.breit=_/A<1?.62:_/A<1.4?.82:1}let uu=-1,P_=!0,tp=0,za=new ke,sc=new ke,ac=new ke;function np(_,A=_){let ae=Ki((_-nu)/Zl,0,iu-1e-4);I.sp=_,I.t=A,I.b=ae,I.s=ae*4,Wl.value=A;let ce=gt.length-1;for(;ce>0&&gt[ce].b>ae;)ce--;let ne=gt[ce];I.k=(ae-ne.b)/(ne.e-ne.b);let be=I.k,Ee=ce!==uu;uu=ce,Kr=0,I.star=null,Ee&&q(ne.s);let me=je[ne.l],ze=ne.h(be),it=ae>=8&&ae<60&&ae!==23||ae>=60&&ae<66?1:.25,tt=(ne.h===void 0,1);N[0].setRGB(...me[0]).multiplyScalar(ze[0]*(1+.08*it*de(0,3))),N[1].setRGB(...me[1]).multiplyScalar(ze[1]*O(1,.42+1.15*Me(0,2.4),it*.85)),N[2].setRGB(...me[2]).multiplyScalar(ze[2]*O(1,.42+1.15*Me(1,2.4),it*.85)),La.value=ne.nachher?1-Zt(.7,.95,be):1;let Be=Xi.sh.value,Je=D[ne.s];for(let He=0;He<9;He++){let yn=0,pi=0,nr=0;for(let Fi=0;Fi<3;Fi++){let lc=Je[Fi][He];yn+=lc[0]*N[Fi].r,pi+=lc[1]*N[Fi].g,nr+=lc[2]*N[Fi].b}Be[He].set(yn,pi,nr)}Xt.forEach(He=>{He.g.visible=!1});for(let He in qe)qe[He].parent===s&&(qe[He].visible=!1);G.forEach(He=>He.visible=!1),Y.visible=!1,Ut.visible=!1,ge.s.visible=!1,Hl.value.forEach(He=>He.w=0),ji.vorher();let Ge=ne.c(be),ut=ne.schlag?1:.6,pt=.011*(ne.dof?.55:1),Rt=A*1.1,Vt=Ge[0]*(I.breit<1&&Ir(Ge[0])>1.6?O(1,I.breit,.5):1);a.position.set(Vt+Da(Rt,1)*pt,Ge[1]+Da(Rt,2)*pt*.8,Ge[2]+Da(Rt,3)*pt),a.up.set(lt(Ge[7]||0),In(Ge[7]||0),0),ve.set(Ge[3]*O(1,I.breit,.6)+Da(Rt*.9,4)*pt*1.6,Ge[4]+Da(Rt*.9,5)*pt*1.4,Ge[5]),a.lookAt(ve);let Pt=Math.tan(Ge[6]*Mt/360),Jt=a.aspect,Sn=Jt>=1.5?Pt:Jt<.8?Pt*(ne.dof>1.1?1.26:1.1):Pt*1.06;if(a.fov=ui(88,2*Math.atan(Sn)*180/Mt*(1-.022*ut*it*de(0,6))),a.updateProjectionMatrix(),a.updateMatrixWorld(!0),ne.f(be),Pn[ne.b]?.(be),a.aspect<1&&I.star&&!ne.stat&&!ne.nachher){let He=ve.setFromMatrixPosition(Ot(I.star,"Head").matrixWorld).applyMatrix4(a.matrixWorldInverse),yn=He.x/bn(.2,-He.z),pi=Math.tan(a.fov*Mt/360)*a.aspect*(ne.dof?.14:.5);He.z<-.3&&Ir(yn)>pi&&(a.rotateY(-(Math.atan(yn)-Math.atan(Math.sign(yn)*pi))),a.updateMatrixWorld(!0))}Ni(ne),ji.nachher(),Xt.forEach(He=>Nd(He,a,r.h,t>1?1:.7));let cn=[...se,Pe,Ze].filter(He=>He.g.visible)[0],Gt=ne.nah?Ze:I.star||[_t,nt,et].find(He=>He.g.visible)||cn,$t=ne.kz?ve.set(...ne.kz):Gt?Gt.g.position:ve.set(0,.8,-3),nn=Ce.copy(a.position).sub($t).setY(0).normalize(),Mi=Xe.set(nn.z,0,-nn.x),di=ce%2?1:-1;if(T.target.position.set($t.x,1.15,$t.z),T.position.copy(T.target.position).addScaledVector(nn,2.7).addScaledVector(Mi,1.9*di).setY(2.75),T.intensity=74*(ne.key??1),T.color.setRGB(1,.86,.72),T.angle=.62,p.target.position.set($t.x,1.3,$t.z),p.position.copy(p.target.position).addScaledVector(nn,-2.9).addScaledVector(Mi,2.5*di).setY(2.7),p.color.copy(N[1]).multiplyScalar(1/bn(.001,bn(N[1].r,N[1].g,N[1].b))),p.intensity=105*(ne.rim??1)*O(.75,1.25,Me(0,2.4)*it)*ui(1,ze[1]+.15),w.target.position.copy(p.target.position),w.position.copy(w.target.position).addScaledVector(nn,-2.7).addScaledVector(Mi,-2.6*di).setY(2.4),w.color.copy(N[2]).multiplyScalar(1/bn(.001,bn(N[2].r,N[2].g,N[2].b))),w.intensity=105*(ne.rim??1)*O(.75,1.25,Me(1,2.4)*it)*ui(1,ze[2]+.15),ne.nachher){let He=1-Zt(.7,.95,be);T.intensity*=He,p.intensity*=He,w.intensity*=He}s.environmentIntensity=.75;let bi=ne.nebel??1,Jn=za.copy(N[0]).multiplyScalar(.3).add(sc.copy(N[1]).multiplyScalar(.13)).add(ac.copy(N[2]).multiplyScalar(.13)),tr=ne.s==="v"?.045:ne.s==="p"?.055:.075;Kh.value.set(Jn.r*tr*1.4,Jn.g*tr*1.4,Jn.b*tr*1.5,.012+.01*bi),s.background.setRGB(Jn.r*tr*.55+6e-4,Jn.g*tr*.55+8e-4,Jn.b*tr*.6+.0018);let Pr=L.material.uniforms;Pr.f1.value.copy(N[1]).multiplyScalar(.055),Pr.f2.value.copy(N[2]).multiplyScalar(.055),Pr.f3.value.copy(N[0]).multiplyScalar(.018),Pr.st.value=ui(1,.34*bi);let Lr=new ft,$r=L.geometry.attributes.d,Ba=ne.s==="v"?9:3;for(let He=0;He<x;He++){let yn=(Zi(He+1)+A*.011*(1+Zi(He+9)))%1;Lr.makeTranslation((yn-.5)*Ba*2.2,Zi(He+5)*(ne.s==="v"?1.5:1.1)+.15,-1.5-Zi(He+3)*(ne.s==="v"?12:11)),L.setMatrixAt(He,Lr),$r.setXYZW(He,Zi(He+7)*6+A*.05*(Zi(He+2)-.5),2.4+Zi(He+4)*2.6,lt(yn*Mt)*(.5+.5*Zi(He+6)),Zi(He+8))}$r.needsUpdate=L.instanceMatrix.needsUpdate=!0;let ka=ne.s==="v"?[[-7,9,-13,0],[7,9,-13,1],[-3.5,10.4,-13.2,1],[3.5,10.4,-13.2,0],[-11,7,-9,0],[11,7,-9,1]]:ne.s==="p"?[[-1.9,4.2,-3,0],[1.9,4.2,-3,1],[-1.9,4.2,-8.6,1],[1.9,4.2,-8.6,0]]:[[-1.35,2.85,-2.8,0],[1.35,2.85,-2.8,1],[-1.35,2.85,-6.5,1],[1.35,2.85,-6.5,0]],mr=new hn;for(let He=0;He<ue;He++){let yn=ka[He];if(!yn){fe.setMatrixAt(He,Lr.makeScale(0,0,0)),Q.setMatrixAt(He,Lr);continue}let pi=N[1+yn[3]],nr=ne.s==="v"?1:.35;mr.position.set(yn[0],yn[1],yn[2]),mr.rotation.set((ne.s==="v"?-.75:-.12)+.28*nr*lt(I.s*Mt/4+He),0,.45*nr*lt(I.s*Mt/4*1.5+He*1.9)-(yn[0]>0?.25:-.25)*(ne.s==="v"?1:.2));let Fi=ne.s==="v"?13:3.6;mr.scale.set(Fi*.16,Fi,Fi*.16),mr.updateMatrix(),fe.setMatrixAt(He,mr.matrix),fe.setColorAt(He,za.copy(pi).multiplyScalar((ne.s==="v"?.28:.1)*bi)),mr.scale.setScalar(ne.s==="v"?1.5:.001),mr.updateMatrix(),Q.setMatrixAt(He,mr.matrix),Q.setColorAt(He,za.copy(pi).multiplyScalar(2.6))}for(let He of[fe,Q])He.instanceMatrix.needsUpdate=!0,He.instanceColor.needsUpdate=!0;let oc=ne.feuer?bn(Math.exp(-((ae-ne.b)*4)%4*1.1),0)*(ae-ne.b<4?1:0):0;if(ye.visible=oc>.02,ye.visible){let He=ye.material.uniforms;He.ze.value=A,He.an.value=oc,ne.feuer.forEach(([yn,pi],nr)=>He.x.value[nr].set(yn*O(1,I.breit,.5),0,pi)),p.intensity+=oc*60}if(Le.visible=!!ne.funken||ne.b===62,Le.visible){let He=Le.material.uniforms;He.ze.value=A,He.an.value=ne.b===62?1-Zt(.1,.3,be):1,(ne.funken||[[-4,-7],[4,-7]]).forEach(([yn,pi],nr)=>He.x.value[nr].set(yn*O(1,I.breit,.5),0,pi))}P.visible=!!ne.konf,P.visible&&(P.material.uniforms.ze.value=(ae-60)*Zl,P.material.uniforms.li.value.copy(N[1]).add(N[2]).multiplyScalar(.1).add(za.setRGB(.5,.45,.4)),P.material.uniforms.m.value.set(0,0,-3.2)),ln.value.setRGB(9,8.4,7.6),Ee&&ep(),t>1||Ee||!(tp++&1)?_n():Xn(1);let ip=ae<.6?1-Zt(.02,.5,ae):ae>67.2?Zt(67.25,67.95,ae):0,rp=typeof ne.fo=="function"?ne.fo(be):ne.fo||(Gt?bn(.4,ve.setFromMatrixPosition(Ot(Gt,"Head").matrixWorld).sub(a.position).dot(Ce.set(0,0,-1).transformDirection(a.matrixWorld))-.07):4);sc.setRGB(...me[2]).multiplyScalar(.1),ac.setRGB(1.03,1,.955);let sp=O(rp,er-.05,Zt(.35,.8,xn));return r.male(s,a,{zeit:A,fokus:sp,dof:ne.dof??.26,belich:1.32,schatten:sc,lichter:ac,schwarz:ip,weiss:0,bloom:.085,streif:.3,rand:.85,satt:1.12,ab:.65,balken:i.balken?i.balken():0}),ce}return{SH:D,male:np,groesse:hu,setzSkala(_){Ir(_-Gs)>.01&&(Gs=_,hu(...cu))},skala:()=>Gs,druck:Qi,SP:Se,Z:I,SZ:gt,ENDE:nu+iu*Zl,TAKT:Zl,V0:nu,r:n,cam:a,sz:s,teile:_=>{_t=se[_[0]],nt=se[_[1]],et=se[_[2]]},ALLE:Xt,D:qe}}var un=i=>document.getElementById(i),Fa=(i,e)=>{try{return e===void 0?localStorage.getItem(i):localStorage.setItem(i,e)}catch{return null}},tc=i=>{try{return JSON.parse(Fa(i)||"null")}catch{return null}},au=new URLSearchParams(location.search),Kl=tc("stadt")||{},__=String(tc("latte-name")||"").slice(0,14)||"Du",Vd={michelle:[1,9,2,0,0,0,10,9,10,4,10,1,0,0,0,0,0],latte:[0,8,1,0,4,1,4,1,4,3,4,0,2,1,0,0,0],jade:[0,1,0,3,0,0,0,3,7,3,1,0,1,0,0,0,0],gaggi:[0,0,3,1,3,0,0,0,3,1,10,3,7,0,0,0,0],anwalt:[1,3,0,0,0,0,0,2,10,0,10,1,1,0,0,0,0],samshel:[0,4,6,0,0,2,5,1,9,0,1,3,6,1,0,0,0],sevderus:[1,4,3,0,0,4,0,4,0,2,0,13,3,0,0,0,0],becher:[0,13,0,2,0,9,3,0,3,1,1,0,2,0,0,0,0],benno:[0,2,5,0,0,6,3,5,1,0,1,0,0,1,0,0,0]},y_=Array.isArray(Kl.ich)&&Kl.ich.length>=14?Kl.ich:Vd[Kl.figur]||Vd.latte,nc=matchMedia("(pointer:coarse)").matches,M_=navigator.deviceMemory&&navigator.deviceMemory<4||navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4&&nc,jl=au.has("q")?+au.get("q"):M_?0:nc?1:2,Tt=null,Fn=null,Na=null,Us=null,Xd=0,Os=!1;var ic=!1,Yd=null,Ql=()=>Fa("lattesound")!=="off",b_=un("film"),S_=()=>Math.min(devicePixelRatio||1,jl>1||jl?1.5:1.1),Zd=()=>{Tt&&Tt.groesse(innerWidth,innerHeight,S_())},Gd=i=>{un("los").textContent=i},ru=i=>new Promise(e=>setTimeout(e,i));async function w_(){let i=fetch("../lied.mp3").then(a=>{if(!a.ok)throw new Error("lied "+a.status);return a.arrayBuffer()}).then(async a=>{let o=window.OfflineAudioContext||window.webkitOfflineAudioContext;try{Na=await new o(2,44100,44100).decodeAudioData(a.slice(0))}catch{}return a}).catch(()=>null);Tt=await kd({leinwand:b_,weg:"./",stufe:jl,figur:y_,fort:a=>{un("bal").style.width=Math.round(a*70)+"%"}}),Zd();let e=[.5,4.5,8.6,21.5,26.5,34.5,37.5,60.5,62.8,56.7];Gd("Licht wird eingerichtet"),await ru(40);for(let[a,o]of e.entries())Tt.male(Tt.V0+o*Tt.TAKT,0),Tt.r.info.reset(),un("bal").style.width=70+Math.round((a+1)/e.length*26)+"%",await ru(30);let t=Tt.r.getContext(),n=new Uint8Array(4),r=()=>{let a=performance.now();for(let o=0;o<2;o++)Tt.male(Tt.V0+56.72*Tt.TAKT,0);return t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,n),Tt.r.info.reset(),(performance.now()-a)/2};r();let s=r();nc&&s>26&&Tt.setzSkala(s>70?.5:s>42?.66:.8),window.__lied=await Promise.race([i,ru(9e3)]),Tt.male(Tt.V0+(jl>1?20.4:56.75)*Tt.TAKT,0),Tt.r.info.reset(),un("bal").style.width="100%",document.body.classList.add("bereit"),un("los").disabled=!1,Gd("Action!")}var ec=0,T_=()=>{if(!Os)return 0;let i=(performance.now()-ec)/1e3;if(Fn&&Us&&Fn.state==="running"){let e=Math.max(0,Fn.currentTime-Xd-(Fn.outputLatency||0));return Math.abs(e-i)>.05&&(ec=performance.now()-e*1e3),e}return i};function A_(i){if(!Na||!Fn)return;try{Us?.stop()}catch{}Us=Fn.createBufferSource(),Us.buffer=Na;let e=Fn.createGain();e.gain.value=Ql()?.9:0,Us.connect(e).connect(Fn.destination),Tt.klang=e,Xd=Fn.currentTime+.06-i,Us.start(Fn.currentTime+.06,i)}function Jd(i=0){if(Tt){ec=performance.now()-i*1e3,Os=!0,ic=!1,Object.assign(Tt.SP,{art:"",seit:-99,pkt:0,tr:0,n:0,nahT:void 0}),document.body.className="bereit spielt",Kd(0);try{Fn??(Fn=new(window.AudioContext||window.webkitAudioContext));let e=()=>A_((performance.now()-ec)/1e3),t=Fn.resume();Na?Fn.state==="running"?e():(t||Promise.resolve()).then(e,()=>{}):window.__lied&&Fn.decodeAudioData(window.__lied.slice(0)).then(n=>{Na=n,e()},()=>{})}catch{}try{navigator.wakeLock?.request("screen").then(e=>Yd=e,()=>{})}catch{}}}var E_=0,Kd=i=>{E_=i,un("fame").textContent=Math.round(i)},$d=(i,e)=>{if(e?.preventDefault(),!Os||ic)return;let t=Tt.druck(i),n=document.querySelector('[data-a="'+i+'"]');Kd(Tt.SP.pkt),n.classList.remove("gut","spitze"),n.offsetWidth,t&&n.classList.add(t>1?"spitze":"gut"),navigator.vibrate?.(t>1?18:8);let r=document.createElement("i");r.className="plus"+(t>1?" top":""),r.textContent=t>1?"Im Takt!":t?"+6":"+2",n.append(r),setTimeout(()=>r.remove(),700)};document.querySelectorAll("[data-a]").forEach(i=>i.addEventListener("pointerdown",e=>$d(i.dataset.a,e)));addEventListener("keydown",i=>{let e={1:"tanz",2:"flagge",3:"zeichen",4:"nah"}[i.key];e&&!i.repeat&&$d(e),i.key==="Escape"&&(location.href="../")});un("los").onclick=()=>Jd(+(au.get("b")||0)*2.526);un("zu").onclick=()=>location.href="../";un("ton").onclick=()=>{Fa("lattesound",Ql()?"off":"on"),jd(),Tt?.klang&&(Tt.klang.gain.value=Ql()?.9:0)};var jd=()=>un("ton").classList.toggle("aus",!Ql());jd();un("nochmal").onclick=()=>Jd(0);un("heim").onclick=()=>location.href="../";var R_=[[0,"Statist"],[250,"Komparse"],[600,"Nebenrolle"],[1100,"Publikumsliebling"],[1800,"Hauptrolle"],[2600,"Superstar"]];function C_(){ic=!0,Os=!1;try{Yd?.release()}catch{}let i=Math.round(Tt.SP.pkt),e=R_.findLast(r=>i>=r[0])[1],t=tc("dreh")||{},n=Math.max(t.b||0,i);if(Fa("dreh",JSON.stringify({n:(t.n||0)+1,b:n})),document.body.className="bereit ende",un("rolle").textContent=e,un("wer").textContent=__,un("pkt").textContent=i,un("neu").hidden=!(i>(t.b||0)&&i>0),window.BOARD&&i>(t.b||0))try{BOARD.result(document.createElement("div"),"dreh","fame",i)}catch{}}var Hd=0,su=0,$l=0,Wd=0;function Qd(i){if(requestAnimationFrame(Qd),!Tt)return;let e=i-Hd;if(Hd=i,!document.hidden){if(Os){let t=T_();if(t>=Tt.ENDE-.05)return C_();Tt.male(t,t),Tt.r.info.reset();let n=(Tt.Z.s%1+1)%1;document.documentElement.style.setProperty("--t",n.toFixed(3));let r=Math.floor(t*25);if(r!==Wd){Wd=r;let s=a=>String(Math.floor(a)).padStart(2,"0");un("tc").textContent="00:"+s(t/60)+":"+s(t%60)+":"+s(r%25)}if(un("titel").classList.toggle("an",Tt.Z.b>.7&&Tt.Z.b<2),e<200&&(su+=e,$l++),$l>=30){let s=su/$l;$l=su=0;let a=Tt.skala();s>30&&a>.5?Tt.setzSkala(Math.max(.5,a*(s>45?.78:.88))):s<18.5&&a<1&&Tt.setzSkala(Math.min(1,a*1.08))}}else if(!nc&&!ic&&document.body.classList.contains("bereit")){let t=Tt.V0+(20.4+i*12e-5%1.4)*Tt.TAKT;Tt.male(t,i/1e3),Tt.r.info.reset()}}}addEventListener("resize",Zd);document.addEventListener("visibilitychange",()=>{!Fn||!Os||(document.hidden?Fn.suspend():Fn.resume())});var I_=(()=>{try{let i=document.createElement("canvas").getContext("webgl2");return!!i&&!!i.getExtension("EXT_color_buffer_float")||!!i&&!!i.getExtension("EXT_color_buffer_half_float")}catch{return!1}})();I_?w_().then(()=>requestAnimationFrame(Qd)).catch(i=>{console.error(i),qd(i)}):qd("WebGL2 fehlt");function qd(i){let e=document.createElement("p");e.style.cssText="margin:0;opacity:.6;font-size:12px;text-align:center;max-width:300px;overflow-wrap:anywhere",e.textContent=String(i?.message||i||"").slice(0,160),un("vorn").append(e),un("los").textContent="Geht auf diesem Ger\xE4t nicht";let t=tc("dreh")||{};Fa("dreh",JSON.stringify({n:(t.n||0)+1,b:t.b||0})),un("los").disabled=!1,un("los").onclick=()=>location.href="../"}window.DF=()=>Tt;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.4
  *)
*/
