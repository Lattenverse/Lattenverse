(()=>{var $u=0,Xc=1,ju=2;var Wr=1,Qu=2,Es=3,Ki=0,Bn=1,Tn=2,qr=0,Rs=1,Mi=2,Yc=3,Zc=4,ef=5;var Xr=100,tf=101,nf=102,rf=103,sf=104,af=200,of=201,lf=202,cf=203,Jc=204,Kc=205,hf=206,uf=207,ff=208,df=209,pf=210,mf=211,gf=212,vf=213,xf=214,bo=0,Mo=1,So=2,vs=3,wo=4,To=5,Ao=6,Eo=7,$c=0,_f=1,yf=2,Si=0,jc=1,Qc=2,eh=3,th=4,nh=5,ih=6,rh=7,Oc="attached",bf="detached",sh=300,vr=301,Ir=302,Ma=303,Sa=304,xs=1e3,Xi=1001,Ro=1002,rn=1003,jo=1004;var ah=1005;var sn=1006,Mf=1007;var fi=1008;var ei=1009,oh=1010,lh=1011,Cs=1012,Qo=1013,di=1014,Fn=1015,kn=1016,el=1017,tl=1018,Yr=1020,ch=35902,hh=35899,uh=1021,fh=1022,ti=1023,Yi=1026,$i=1027,nl=1028,il=1029,Pr=1030,rl=1031;var sl=1033,wa=33776,Ta=33777,Aa=33778,Ea=33779,al=35840,ol=35841,ll=35842,cl=35843,hl=36196,ul=37492,fl=37496,dl=37488,pl=37489,Ra=37490,ml=37491,gl=37808,vl=37809,xl=37810,_l=37811,yl=37812,bl=37813,Ml=37814,Sl=37815,wl=37816,Tl=37817,Al=37818,El=37819,Rl=37820,Cl=37821,Il=36492,Pl=36494,Ll=36495,Dl=36283,Nl=36284,Ca=36285,Fl=36286;var na=2300,Co=2301,xo=2302,Bc=2303,kc=2400,Vc=2401,Gc=2402;var Sf=3200;var Ul=0,wf=1,xr="",Nn="srgb",wr="srgb-linear",ia="linear",Jt="srgb";var _o=7680;var Tf=519,Af=512,Ef=513,Rf=514,dh=515,Cf=516,If=517,ph=518,mh=519,Pf=35044;var gh="300 es",yi=2e3,_s=2001;function up(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var fp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(fp.Float16Array=Float16Array);function dp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lf(){let i=ys("canvas");return i.style.display="block",i}var pu={},bs=null;function vh(...i){let e="THREE."+i.shift();bs?bs("log",e,...i):console.log(e,...i)}function Df(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=Df(i);let e="THREE."+i.shift();if(bs)bs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ht(...i){i=Df(i);let e="THREE."+i.shift();if(bs)bs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function bi(...i){let e=i.join(" ");e in pu||(pu[e]=!0,nt(...i))}function Nf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Ff={[bo]:bo,[So]:Ao,[wo]:wo,[vs]:To,[Mo]:Mo,[Ao]:So,[Eo]:Eo,[To]:vs},Zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mu=1234567,ea=Math.PI/180,Vr=180/Math.PI;function Zr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vn[i&255]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[t&63|128]+Vn[t>>8&255]+"-"+Vn[t>>16&255]+Vn[t>>24&255]+Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]).toLowerCase()}function St(i,e,t){return Math.max(e,Math.min(t,i))}function xh(i,e){return(i%e+e)%e}function pp(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function mp(i,e,t){return i!==e?(t-i)/(e-i):0}function ta(i,e,t){return(1-t)*i+t*e}function gp(i,e,t,n){return ta(i,e,1-Math.exp(-t*n))}function vp(i,e=1){return e-Math.abs(xh(i,e*2)-e)}function xp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function _p(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function yp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function bp(i,e){return i+Math.random()*(e-i)}function Mp(i){return i*(.5-Math.random())}function Sp(i){i!==void 0&&(mu=i);let e=mu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wp(i){return i*ea}function Tp(i){return i*Vr}function Ap(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ep(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ia(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Rp(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),u=a((e+n)/2),f=s((e-n)/2),h=a((e-n)/2),d=s((n-e)/2),v=a((n-e)/2);switch(r){case"XYX":i.set(o*u,l*f,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*f,o*c);break;case"ZXZ":i.set(l*f,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*v,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*v,o*c);break;case"ZYZ":i.set(l*v,l*d,o*u,o*c);break;default:nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function _h(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Uf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=_h(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function zf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=_h(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var yh={DEG2RAD:ea,RAD2DEG:Vr,generateUUID:Zr,clamp:St,euclideanModulo:xh,mapLinear:pp,inverseLerp:mp,lerp:ta,damp:gp,pingpong:vp,smoothstep:xp,smootherstep:_p,randInt:yp,randFloat:bp,randFloatSpread:Mp,seededRandom:Sp,degToRad:wp,radToDeg:Tp,isPowerOfTwo:Ap,ceilPowerOfTwo:Ep,floorPowerOfTwo:Ia,setQuaternionFromProperEuler:Rp,normalize:zf,denormalize:Uf},Ah=class Ah{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ah.prototype.isVector2=!0;var $e=Ah,an=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3],h=s[a+0],d=s[a+1],v=s[a+2],M=s[a+3];if(f!==M||l!==h||c!==d||u!==v){let m=l*h+c*d+u*v+f*M;m<0&&(h=-h,d=-d,v=-v,M=-M,m=-m);let g=1-o;if(m<.9995){let S=Math.acos(m),C=Math.sin(S);g=Math.sin(g*S)/C,o=Math.sin(o*S)/C,l=l*g+h*o,c=c*g+d*o,u=u*g+v*o,f=f*g+M*o}else{l=l*g+h*o,c=c*g+d*o,u=u*g+v*o,f=f*g+M*o;let S=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=S,c*=S,u*=S,f*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[a],h=s[a+1],d=s[a+2],v=s[a+3];return e[t]=o*v+u*f+l*d-c*h,e[t+1]=l*v+u*h+c*f-o*d,e[t+2]=c*v+u*d+o*h-l*f,e[t+3]=u*v-o*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),f=o(s/2),h=l(n/2),d=l(r/2),v=l(s/2);switch(a){case"XYZ":this._x=h*u*f+c*d*v,this._y=c*d*f-h*u*v,this._z=c*u*v+h*d*f,this._w=c*u*f-h*d*v;break;case"YXZ":this._x=h*u*f+c*d*v,this._y=c*d*f-h*u*v,this._z=c*u*v-h*d*f,this._w=c*u*f+h*d*v;break;case"ZXY":this._x=h*u*f-c*d*v,this._y=c*d*f+h*u*v,this._z=c*u*v+h*d*f,this._w=c*u*f-h*d*v;break;case"ZYX":this._x=h*u*f-c*d*v,this._y=c*d*f+h*u*v,this._z=c*u*v-h*d*f,this._w=c*u*f+h*d*v;break;case"YZX":this._x=h*u*f+c*d*v,this._y=c*d*f+h*u*v,this._z=c*u*v-h*d*f,this._w=c*u*f-h*d*v;break;case"XZY":this._x=h*u*f-c*d*v,this._y=c*d*f-h*u*v,this._z=c*u*v+h*d*f,this._w=c*u*f+h*d*v;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Eh=class Eh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),u=2*(o*t-s*r),f=2*(s*n-a*t);return this.x=t+l*c+a*f-o*u,this.y=n+l*u+o*c-s*f,this.z=r+l*f+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return uc.copy(this).projectOnVector(e),this.sub(uc)}reflect(e){return this.sub(uc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Eh.prototype.isVector3=!0;var U=Eh,uc=new U,gu=new an,Rh=class Rh{constructor(e,t,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],v=n[8],M=r[0],m=r[3],g=r[6],S=r[1],C=r[4],E=r[7],R=r[2],T=r[5],p=r[8];return s[0]=a*M+o*S+l*R,s[3]=a*m+o*C+l*T,s[6]=a*g+o*E+l*p,s[1]=c*M+u*S+f*R,s[4]=c*m+u*C+f*T,s[7]=c*g+u*E+f*p,s[2]=h*M+d*S+v*R,s[5]=h*m+d*C+v*T,s[8]=h*g+d*E+v*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,h=o*l-u*s,d=c*s-a*l,v=t*f+n*h+r*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/v;return e[0]=f*M,e[1]=(r*c-u*n)*M,e[2]=(o*n-r*a)*M,e[3]=h*M,e[4]=(u*t-r*l)*M,e[5]=(r*s-o*t)*M,e[6]=d*M,e[7]=(n*l-c*t)*M,e[8]=(a*t-n*s)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return bi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fc.makeScale(e,t)),this}rotate(e){return bi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fc.makeRotation(-e)),this}translate(e,t){return bi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Rh.prototype.isMatrix3=!0;var mt=Rh,fc=new mt,vu=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xu=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cp(){let i={enabled:!0,workingColorSpace:wr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Jt&&(r.r=dr(r.r),r.g=dr(r.g),r.b=dr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Jt&&(r.r=gs(r.r),r.g=gs(r.g),r.b=gs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===xr?ia:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[wr]:{primaries:e,whitePoint:n,transfer:ia,toXYZ:vu,fromXYZ:xu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:e,whitePoint:n,transfer:Jt,toXYZ:vu,fromXYZ:xu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),i}var zt=Cp();function dr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ts,Io=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ts===void 0&&(ts=ys("canvas")),ts.width=e.width,ts.height=e.height;let r=ts.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ys("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=dr(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(dr(t[n]/255)*255):t[n]=dr(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ip=0,Ms=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Zr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(dc(r[a].image)):s.push(dc(r[a]))}else s=dc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function dc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Io.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var Pp=0,pc=new U,Hn=class i extends Zi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Xi,r=Xi,s=sn,a=fi,o=ti,l=ei,c=i.DEFAULT_ANISOTROPY,u=xr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Zr(),this.name="",this.source=new Ms(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pc).x}get height(){return this.source.getSize(pc).y}get depth(){return this.source.getSize(pc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xs:e.x=e.x-Math.floor(e.x);break;case Xi:e.x=e.x<0?0:1;break;case Ro:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xs:e.y=e.y-Math.floor(e.y);break;case Xi:e.y=e.y<0?0:1;break;case Ro:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=sh;Hn.DEFAULT_ANISOTROPY=1;var Ch=class Ch{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=St(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],v=l[9],M=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-M)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+M)<.1&&Math.abs(v+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,E=(d+1)/2,R=(g+1)/2,T=(u+h)/4,p=(f+M)/4,w=(v+m)/4;return C>E&&C>R?C<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(C),r=T/n,s=p/n):E>R?E<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),n=T/r,s=w/r):R<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),n=p/s,r=w/s),this.set(n,r,s,t),this}let S=Math.sqrt((m-v)*(m-v)+(f-M)*(f-M)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(m-v)/S,this.y=(f-M)/S,this.z=(h-u)/S,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ch.prototype.isVector4=!0;var vt=Ch,Po=class extends Zi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Hn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ms(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends Po{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ra=class extends Hn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lo=class extends Hn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var $o=class $o{constructor(e,t,n,r,s,a,o,l,c,u,f,h,d,v,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,u,f,h,d,v,M,m)}set(e,t,n,r,s,a,o,l,c,u,f,h,d,v,M,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=v,g[11]=M,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $o().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ns.setFromMatrixColumn(e,0).length(),s=1/ns.setFromMatrixColumn(e,1).length(),a=1/ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=a*u,d=a*f,v=o*u,M=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+v*c,t[5]=h-M*c,t[9]=-o*l,t[2]=M-h*c,t[6]=v+d*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,v=c*u,M=c*f;t[0]=h+M*o,t[4]=v*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-v,t[6]=M+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,v=c*u,M=c*f;t[0]=h-M*o,t[4]=-a*f,t[8]=v+d*o,t[1]=d+v*o,t[5]=a*u,t[9]=M-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,d=a*f,v=o*u,M=o*f;t[0]=l*u,t[4]=v*c-d,t[8]=h*c+M,t[1]=l*f,t[5]=M*c+h,t[9]=d*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,d=a*c,v=o*l,M=o*c;t[0]=l*u,t[4]=M-h*f,t[8]=v*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*f+v,t[10]=h-M*f}else if(e.order==="XZY"){let h=a*l,d=a*c,v=o*l,M=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+M,t[5]=a*u,t[9]=d*f-v,t[2]=v*f-d,t[6]=o*u,t[10]=M*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lp,e,Dp)}lookAt(e,t,n){let r=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),yr.crossVectors(n,ai),yr.lengthSq()===0&&(Math.abs(n.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),yr.crossVectors(n,ai)),yr.normalize(),Wa.crossVectors(ai,yr),r[0]=yr.x,r[4]=Wa.x,r[8]=ai.x,r[1]=yr.y,r[5]=Wa.y,r[9]=ai.y,r[2]=yr.z,r[6]=Wa.z,r[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],v=n[2],M=n[6],m=n[10],g=n[14],S=n[3],C=n[7],E=n[11],R=n[15],T=r[0],p=r[4],w=r[8],N=r[12],D=r[1],H=r[5],X=r[9],B=r[13],q=r[2],K=r[6],ie=r[10],W=r[14],se=r[3],J=r[7],ne=r[11],_e=r[15];return s[0]=a*T+o*D+l*q+c*se,s[4]=a*p+o*H+l*K+c*J,s[8]=a*w+o*X+l*ie+c*ne,s[12]=a*N+o*B+l*W+c*_e,s[1]=u*T+f*D+h*q+d*se,s[5]=u*p+f*H+h*K+d*J,s[9]=u*w+f*X+h*ie+d*ne,s[13]=u*N+f*B+h*W+d*_e,s[2]=v*T+M*D+m*q+g*se,s[6]=v*p+M*H+m*K+g*J,s[10]=v*w+M*X+m*ie+g*ne,s[14]=v*N+M*B+m*W+g*_e,s[3]=S*T+C*D+E*q+R*se,s[7]=S*p+C*H+E*K+R*J,s[11]=S*w+C*X+E*ie+R*ne,s[15]=S*N+C*B+E*W+R*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],v=e[3],M=e[7],m=e[11],g=e[15],S=l*d-c*h,C=o*d-c*f,E=o*h-l*f,R=a*d-c*u,T=a*h-l*u,p=a*f-o*u;return t*(M*S-m*C+g*E)-n*(v*S-m*R+g*T)+r*(v*C-M*R+g*p)-s*(v*E-M*T+m*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(s*u-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],v=e[12],M=e[13],m=e[14],g=e[15],S=t*o-n*a,C=t*l-r*a,E=t*c-s*a,R=n*l-r*o,T=n*c-s*o,p=r*c-s*l,w=u*M-f*v,N=u*m-h*v,D=u*g-d*v,H=f*m-h*M,X=f*g-d*M,B=h*g-d*m,q=S*B-C*X+E*H+R*D-T*N+p*w;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/q;return e[0]=(o*B-l*X+c*H)*K,e[1]=(r*X-n*B-s*H)*K,e[2]=(M*p-m*T+g*R)*K,e[3]=(h*T-f*p-d*R)*K,e[4]=(l*D-a*B-c*N)*K,e[5]=(t*B-r*D+s*N)*K,e[6]=(m*E-v*p-g*C)*K,e[7]=(u*p-h*E+d*C)*K,e[8]=(a*X-o*D+c*w)*K,e[9]=(n*D-t*X-s*w)*K,e[10]=(v*T-M*E+g*S)*K,e[11]=(f*E-u*T-d*S)*K,e[12]=(o*N-a*H-l*w)*K,e[13]=(t*H-n*N+r*w)*K,e[14]=(M*C-v*R-m*S)*K,e[15]=(u*R-f*C+h*S)*K,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,f=o+o,h=s*c,d=s*u,v=s*f,M=a*u,m=a*f,g=o*f,S=l*c,C=l*u,E=l*f,R=n.x,T=n.y,p=n.z;return r[0]=(1-(M+g))*R,r[1]=(d+E)*R,r[2]=(v-C)*R,r[3]=0,r[4]=(d-E)*T,r[5]=(1-(h+g))*T,r[6]=(m+S)*T,r[7]=0,r[8]=(v+C)*p,r[9]=(m-S)*p,r[10]=(1-(h+M))*p,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=ns.set(r[0],r[1],r[2]).length(),o=ns.set(r[4],r[5],r[6]).length(),l=ns.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Ri.copy(this);let c=1/a,u=1/o,f=1/l;return Ri.elements[0]*=c,Ri.elements[1]*=c,Ri.elements[2]*=c,Ri.elements[4]*=u,Ri.elements[5]*=u,Ri.elements[6]*=u,Ri.elements[8]*=f,Ri.elements[9]*=f,Ri.elements[10]*=f,t.setFromRotationMatrix(Ri),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=yi,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(n-r),h=(t+e)/(t-e),d=(n+r)/(n-r),v,M;if(l)v=s/(a-s),M=a*s/(a-s);else if(o===yi)v=-(a+s)/(a-s),M=-2*a*s/(a-s);else if(o===_s)v=-a/(a-s),M=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=yi,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-r),h=-(t+e)/(t-e),d=-(n+r)/(n-r),v,M;if(l)v=1/(a-s),M=a/(a-s);else if(o===yi)v=-2/(a-s),M=-(a+s)/(a-s);else if(o===_s)v=-1/(a-s),M=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=v,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};$o.prototype.isMatrix4=!0;var ut=$o,ns=new U,Ri=new ut,Lp=new U(0,0,0),Dp=new U(1,1,1),yr=new U,Wa=new U,ai=new U,_u=new ut,yu=new an,On=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-St(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(St(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-St(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _u.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_u,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yu.setFromEuler(this),this.setFromQuaternion(yu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var sa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Np=0,bu=new U,is=new an,lr=new ut,qa=new U,Xs=new U,Fp=new U,Up=new an,Mu=new U(1,0,0),Su=new U(0,1,0),wu=new U(0,0,1),Tu={type:"added"},zp={type:"removed"},rs={type:"childadded",child:null},mc={type:"childremoved",child:null},gc=!0,vc=!0,un=class i extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new On,n=new an,r=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ut},normalMatrix:{value:new mt}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=gc,this.matrixWorldAutoUpdate=vc,this.matrixWorldNeedsUpdate=!1,this.layers=new sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(Mu,e)}rotateY(e){return this.rotateOnAxis(Su,e)}rotateZ(e){return this.rotateOnAxis(wu,e)}translateOnAxis(e,t){return bu.copy(e).applyQuaternion(this.quaternion),this.position.add(bu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mu,e)}translateY(e){return this.translateOnAxis(Su,e)}translateZ(e){return this.translateOnAxis(wu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(lr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qa.copy(e):qa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?lr.lookAt(Xs,qa,this.up):lr.lookAt(qa,Xs,this.up),this.quaternion.setFromRotationMatrix(lr),r&&(lr.extractRotation(r.matrixWorld),is.setFromRotationMatrix(lr),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tu),rs.child=e,this.dispatchEvent(rs),rs.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zp),mc.child=e,this.dispatchEvent(mc),mc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),lr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),lr.multiply(e.parent.matrixWorld)),e.applyMatrix4(lr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tu),rs.child=e,this.dispatchEvent(rs),rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,e,Fp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,Up,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=r,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vc=e}};un.DEFAULT_UP=new U(0,1,0);var Li=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},Op={type:"move"},Ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let M of e.hand.values()){let m=t.getJointPose(M,n),g=this._getHandJoint(c,M);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,v=.005;c.inputState.pinching&&h>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Op)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Li;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},Ur={h:0,s:0,l:0};function xc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,zt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=zt.workingColorSpace){return this.r=e,this.g=t,this.b=n,zt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=zt.workingColorSpace){if(e=xh(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=xc(a,s,e+1/3),this.g=xc(a,s,e),this.b=xc(a,s,e-1/3)}return zt.colorSpaceToWorking(this,r),this}setStyle(e,t=Nn){function n(s){s!==void 0&&parseFloat(s)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nn){let n=Of[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}copyLinearToSRGB(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nn){return zt.workingToColorSpace(Gn.copy(this),e),Math.round(St(Gn.r*255,0,255))*65536+Math.round(St(Gn.g*255,0,255))*256+Math.round(St(Gn.b*255,0,255))}getHexString(e=Nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=zt.workingColorSpace){zt.workingToColorSpace(Gn.copy(this),t);let n=Gn.r,r=Gn.g,s=Gn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=zt.workingColorSpace){return zt.workingToColorSpace(Gn.copy(this),t),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=Nn){zt.workingToColorSpace(Gn.copy(this),e);let t=Gn.r,n=Gn.g,r=Gn.b;return e!==Nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(Ur),Ci.s===0&&(Ci.h=Ur.h),Ur.s===0&&(Ur.h=Ci.h);let n=ta(Ci.h,Ur.h,t),r=ta(Ci.s,Ur.s,t),s=ta(Ci.l,Ur.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new ke;ke.NAMES=Of;var Gr=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ii=new U,cr=new U,_c=new U,hr=new U,ss=new U,as=new U,Au=new U,yc=new U,bc=new U,Mc=new U,Sc=new vt,wc=new vt,Tc=new vt,aa=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ii.subVectors(e,t),r.cross(Ii);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Ii.subVectors(r,t),cr.subVectors(n,t),_c.subVectors(e,t);let a=Ii.dot(Ii),o=Ii.dot(cr),l=Ii.dot(_c),c=cr.dot(cr),u=cr.dot(_c),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,v=(a*u-o*l)*h;return s.set(1-d-v,v,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,hr)===null?!1:hr.x>=0&&hr.y>=0&&hr.x+hr.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,hr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,hr.x),l.addScaledVector(a,hr.y),l.addScaledVector(o,hr.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Sc.setScalar(0),wc.setScalar(0),Tc.setScalar(0),Sc.fromBufferAttribute(e,t),wc.fromBufferAttribute(e,n),Tc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Sc,s.x),a.addScaledVector(wc,s.y),a.addScaledVector(Tc,s.z),a}static isFrontFacing(e,t,n,r){return Ii.subVectors(n,t),cr.subVectors(e,t),Ii.cross(cr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ii.subVectors(this.c,this.b),cr.subVectors(this.a,this.b),Ii.cross(cr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;ss.subVectors(r,n),as.subVectors(s,n),yc.subVectors(e,n);let l=ss.dot(yc),c=as.dot(yc);if(l<=0&&c<=0)return t.copy(n);bc.subVectors(e,r);let u=ss.dot(bc),f=as.dot(bc);if(u>=0&&f<=u)return t.copy(r);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(ss,a);Mc.subVectors(e,s);let d=ss.dot(Mc),v=as.dot(Mc);if(v>=0&&d<=v)return t.copy(s);let M=d*c-l*v;if(M<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(as,o);let m=u*v-d*f;if(m<=0&&f-u>=0&&d-v>=0)return Au.subVectors(s,r),o=(f-u)/(f-u+(d-v)),t.copy(r).addScaledVector(Au,o);let g=1/(m+M+h);return a=M*g,o=h*g,t.copy(n).addScaledVector(ss,a).addScaledVector(as,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Di=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Pi):Pi.fromBufferAttribute(s,a),Pi.applyMatrix4(e.matrixWorld),this.expandByPoint(Pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xa.copy(n.boundingBox)),Xa.applyMatrix4(e.matrixWorld),this.union(Xa)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Pi),Pi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ys),Ya.subVectors(this.max,Ys),os.subVectors(e.a,Ys),ls.subVectors(e.b,Ys),cs.subVectors(e.c,Ys),!Ac(Bp,os,ls,cs,Ya)))return!1;br.subVectors(ls,os),Mr.subVectors(cs,ls),zr.subVectors(os,cs);let t=[0,-br.z,br.y,0,-Mr.z,Mr.y,0,-zr.z,zr.y,br.z,0,-br.x,Mr.z,0,-Mr.x,zr.z,0,-zr.x,-br.y,br.x,0,-Mr.y,Mr.x,0,-zr.y,zr.x,0];return Ac(t,os,ls,cs,Ya)?(Za.crossVectors(br,Mr),t=[Za.x,Za.y,Za.z],Ac(t,os,ls,cs,Ya)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ur),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ur=[new U,new U,new U,new U,new U,new U,new U,new U],Pi=new U,Xa=new Di,os=new U,ls=new U,cs=new U,br=new U,Mr=new U,zr=new U,Ys=new U,Ya=new U,Za=new U,Or=new U,Bp=[1,0,0,0,1,0,0,0,1];function Ac(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Or.fromArray(i,s);let o=r.x*Math.abs(Or.x)+r.y*Math.abs(Or.y)+r.z*Math.abs(Or.z),l=e.dot(Or),c=t.dot(Or),u=n.dot(Or);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Mn=new U,Ja=new $e,kp=0,Ct=class extends Zi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Pf,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=e!==void 0?_h(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ja.fromBufferAttribute(this,t),Ja.applyMatrix3(e),this.setXY(t,Ja.x,Ja.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix3(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Uf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):zf(e,this.array)}};var oa=class extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var la=class extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gn=class extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},Vp=new Di,Zs=new U,Ec=new U,$n=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Vp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zs.subVectors(e,this.center);let t=Zs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Zs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ec.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zs.copy(e.center).add(Ec)),this.expandByPoint(Zs.copy(e.center).sub(Ec))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gp=0,_i=new ut,Rc=new un,hs=new U,oi=new Di,Js=new Di,Wi=new U,Ka=new U,$a=new U,wn=class i extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(up(e)?la:oa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new mt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,t,n){return _i.makeTranslation(e,t,n),this.applyMatrix4(_i),this}scale(e,t,n){return _i.makeScale(e,t,n),this.applyMatrix4(_i),this}lookAt(e){return Rc.lookAt(e),Rc.updateMatrix(),this.applyMatrix4(Rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new gn(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];oi.setFromBufferAttribute(s),this.morphTargetsRelative?(Ka.addVectors(this.boundingBox.min,oi.min),$a.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(Ka),this.boundingBox.expandByPoint($a)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Js.setFromBufferAttribute(o),this.morphTargetsRelative?(Ka.addVectors(oi.min,Js.min),$a.addVectors(oi.max,Js.max),oi.expandByPoint(Ka),oi.expandByPoint($a)):(oi.expandByPoint(Js.min),oi.expandByPoint(Js.max))}oi.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Wi.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Wi));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Wi.fromBufferAttribute(o,c),l&&(hs.fromBufferAttribute(e,c),Wi.add(hs)),r=Math.max(r,n.distanceToSquared(Wi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ct(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new U,l[N]=new U;let u=new U,f=new U,h=new U,d=new $e,v=new $e,M=new $e,m=new U,g=new U;function S(N,D,H){c[N]=c[D]=c[H]=1,u.fromBufferAttribute(n,N),f.fromBufferAttribute(n,D),h.fromBufferAttribute(n,H),d.fromBufferAttribute(s,N),v.fromBufferAttribute(s,D),M.fromBufferAttribute(s,H),f.sub(u),h.sub(u),v.sub(d),M.sub(d);let X=1/(v.x*M.y-M.x*v.y);isFinite(X)&&(m.copy(f).multiplyScalar(M.y).addScaledVector(h,-v.y).multiplyScalar(X),g.copy(h).multiplyScalar(v.x).addScaledVector(f,-M.x).multiplyScalar(X),o[N].add(m),o[D].add(m),o[H].add(m),l[N].add(g),l[D].add(g),l[H].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let N=0,D=C.length;N<D;++N){let H=C[N],X=H.start,B=H.count;for(let q=X,K=Math.min(e.count,X+B);q<K;q+=3)S(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let E=new U,R=new U,T=new U,p=new U;function w(N){T.fromBufferAttribute(r,N),p.copy(T);let D=o[N];E.copy(D),E.sub(T.multiplyScalar(T.dot(D))).normalize(),E.lengthSq()===0&&(Math.abs(p.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(p,E).normalize()),R.crossVectors(p,D);let X=R.dot(l[N])<0?-1:1;a.setXYZW(N,E.x,E.y,E.z,X)}for(let N=0,D=n.count;N<D;++N)c[N]&&w(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let r=new U,s=new U,a=new U,o=new U,l=new U,c=new U,u=new U,f=new U;if(e)for(let h=0,d=e.count;h<d;h+=3){let v=e.getX(h+0),M=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,M),a.fromBufferAttribute(t,m),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wi.fromBufferAttribute(e,t),Wi.normalize(),e.setXYZ(t,Wi.x,Wi.y,Wi.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,v=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?d=l[M]*o.data.stride+o.offset:d=l[M]*u;for(let g=0;g<u;g++)h[v++]=c[d++]}return new Ct(h,u,f)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Cc=new U,Hp=new U,Wp=new mt,li=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Cc.subVectors(n,t).cross(Hp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Cc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wp.getNormalMatrix(e),r=this.coplanarPoint(Cc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},qp=0,Tr=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Zr(),this.name="",this.type="Material",this.blending=Rs,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jc,this.blendDst=Kc,this.blendEquation=Xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_o,this.stencilZFail=_o,this.stencilZPass=_o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new li().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new $e().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var fr=new U,Ic=new U,ja=new U,Qa=new U,ca=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fr.copy(this.origin).addScaledVector(this.direction,t),fr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ic.copy(e).add(t).multiplyScalar(.5),ja.copy(t).sub(e).normalize(),Qa.copy(this.origin).sub(Ic);let s=e.distanceTo(t)*.5,a=-this.direction.dot(ja),o=Qa.dot(this.direction),l=-Qa.dot(ja),c=Qa.lengthSq(),u=Math.abs(1-a*a),f,h,d,v;if(u>0)if(f=a*l-o,h=a*o-l,v=s*u,f>=0)if(h>=-v)if(h<=v){let M=1/u;f*=M,h*=M,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-v?(f=Math.max(0,-(-a*s+o)),h=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c):h<=v?(f=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+c):(f=Math.max(0,-(a*s+o)),h=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c);else h=a>0?-s:s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Ic).addScaledVector(ja,h),d}intersectSphere(e,t){if(e.radius<0)return null;fr.subVectors(e.center,this.origin);let n=fr.dot(this.direction),r=fr.dot(fr)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,fr)!==null}intersectTriangle(e,t,n,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,d=e.z-a.z,v=t.x-a.x,M=t.y-a.y,m=t.z-a.z,g=n.x-a.x,S=n.y-a.y,C=n.z-a.z,E=Math.abs(l),R=Math.abs(c),T=Math.abs(u),p,w,N,D,H,X,B,q,K,ie,W,se;if(E>=R&&E>=T?(N=l,X=f,K=v,se=g,l>=0?(p=c,w=u,D=h,H=d,B=M,q=m,ie=S,W=C):(p=u,w=c,D=d,H=h,B=m,q=M,ie=C,W=S)):R>=T?(N=c,X=h,K=M,se=S,c>=0?(p=u,w=l,D=d,H=f,B=m,q=v,ie=C,W=g):(p=l,w=u,D=f,H=d,B=v,q=m,ie=g,W=C)):(N=u,X=d,K=m,se=C,u>=0?(p=l,w=c,D=f,H=h,B=v,q=M,ie=g,W=S):(p=c,w=l,D=h,H=f,B=M,q=v,ie=S,W=g)),N===0)return null;let J=p/N,ne=w/N,_e=1/N,xe=D-J*X,je=H-ne*X,le=B-J*K,O=q-ne*K,Pe=ie-J*se,Ie=W-ne*se,Ae=Pe*O-Ie*le,Ye=xe*Ie-je*Pe,Zt=le*je-O*xe;if(r){if(Ae<0||Ye<0||Zt<0)return null}else if((Ae<0||Ye<0||Zt<0)&&(Ae>0||Ye>0||Zt>0))return null;let Ve=Ae+Ye+Zt;if(Ve===0)return null;let Ue=_e*(Ae*X+Ye*K+Zt*se);return(Ve>0?Ue<0:Ue>0)?null:this.at(Ue/Ve,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hr=class extends Tr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=$c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Eu=new ut,Br=new ca,eo=new $n,Ru=new U,to=new U,no=new U,io=new U,Cu=new U,Iu=new U,Pu=new U,ro=new $e,so=new $e,ao=new $e,Pc=new vt,oo=new vt,Lu=new U,lo=new U,Gt=class extends un{constructor(e=new wn,t=new Hr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(a&&l){oo.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(Pc.fromBufferAttribute(a[c],t),o?oo.addScaledVector(Pc,f):oo.addScaledVector(Pc.sub(n),f))}n.add(oo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(s),Br.copy(e.ray).recast(e.near),!(eo.containsPoint(Br.origin)===!1&&(Br.intersectSphere(eo,Ru)===null||Br.origin.distanceToSquared(Ru)>(e.far-e.near)**2))&&(Eu.copy(s).invert(),Br.copy(e.ray).applyMatrix4(Eu),!(n.boundingBox!==null&&Br.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Br)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,M=h.length;v<M;v++){let m=h[v],g=a[m.materialIndex],S=Math.max(m.start,d.start),C=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let E=S,R=C;E<R;E+=3){let T=o.getX(E),p=o.getX(E+1),w=o.getX(E+2);r=co(this,g,e,n,c,u,f,T,p,w),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let v=Math.max(0,d.start),M=Math.min(o.count,d.start+d.count);for(let m=v,g=M;m<g;m+=3){let S=o.getX(m),C=o.getX(m+1),E=o.getX(m+2);r=co(this,a,e,n,c,u,f,S,C,E),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,M=h.length;v<M;v++){let m=h[v],g=a[m.materialIndex],S=Math.max(m.start,d.start),C=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let E=S,R=C;E<R;E+=3){let T=E,p=E+1,w=E+2;r=co(this,g,e,n,c,u,f,T,p,w),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let v=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let m=v,g=M;m<g;m+=3){let S=m,C=m+1,E=m+2;r=co(this,a,e,n,c,u,f,S,C,E),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Xp(i,e,t,n,r,s,a,o){let l;if(e.side===Bn?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===Ki,o),l===null)return null;lo.copy(o),lo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(lo);return c<t.near||c>t.far?null:{distance:c,point:lo.clone(),object:i}}function co(i,e,t,n,r,s,a,o,l,c){i.getVertexAttribute("position",o,to),i.getVertexAttribute("position",l,no),i.getVertexAttribute("position",c,io);let u=Xp(i,e,t,n,to,no,io,Lu);if(u){let f=new U;aa.getBarycoord(Lu,to,no,io,f),r&&(i.getVertexAttribute("uv",o,ro),i.getVertexAttribute("uv",l,so),i.getVertexAttribute("uv",c,ao),u.uv=new $e().addScaledVector(ro,f.x).addScaledVector(so,f.y).addScaledVector(ao,f.z)),s&&(i.getVertexAttribute("uv1",o,ro),i.getVertexAttribute("uv1",l,so),i.getVertexAttribute("uv1",c,ao),u.uv1=new $e().addScaledVector(ro,f.x).addScaledVector(so,f.y).addScaledVector(ao,f.z)),a&&(i.getVertexAttribute("normal",o,Cu),i.getVertexAttribute("normal",l,Iu),i.getVertexAttribute("normal",c,Pu),u.normal=new U().addScaledVector(Cu,f.x).addScaledVector(Iu,f.y).addScaledVector(Pu,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new U,materialIndex:0};aa.getNormal(to,no,io,h.normal),u.face=h,u.barycoord=f}return u}var Ks=new vt,Du=new vt,Nu=new vt,Fu=new vt,$s=new vt,ho=new U,Lc=new $n,Uu=new ut,Dc=new ca,ha=class extends Gt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Oc,this.bindMatrix=new ut,this.bindMatrixInverse=new ut,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Di),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ho),this.boundingBox.expandByPoint(ho)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new $n),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ho),this.boundingSphere.expandByPoint(ho)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lc.copy(this.boundingSphere),Lc.applyMatrix4(r),e.ray.intersectsSphere(Lc)!==!1&&(Uu.copy(r).invert(),Dc.copy(e.ray).applyMatrix4(Uu),!(this.boundingBox!==null&&Dc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Dc)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&($s.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,$s),n.x=$s.x,n.y=$s.y,n.z=$s.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new vt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Oc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===bf?this.bindMatrixInverse.copy(this.bindMatrix).invert():nt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Du.fromBufferAttribute(r.attributes.skinIndex,e),Nu.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Ks.copy(t),t.set(0,0,0,0)):(Ks.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ks.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=Nu.getComponent(s);if(a!==0){let o=Du.getComponent(s);Fu.copy(Ks).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Fu,a)}}return t.isVector4&&(t.w=Ks.w),t.applyMatrix4(this.bindMatrixInverse)}},ws=class extends un{constructor(){super(),this.isBone=!0,this.type="Bone"}},ci=class extends Hn{constructor(e=null,t=1,n=1,r,s,a,o,l,c=rn,u=rn,f,h){super(null,a,o,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},zu=new ut,Yp=new ut,ua=class i{constructor(e=[],t=[]){this.uuid=Zr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){nt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new ut)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ut;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Yp;zu.multiplyMatrices(o,t[s]),zu.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ci(t,e,e,ti,Fn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(nt("Skeleton: No bone found with UUID:",s),a=new ws),this.bones.push(a),this.boneInverses.push(new ut().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},jn=class extends Ct{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},us=new ut,Ou=new ut,uo=[],Bu=new Di,Zp=new ut,js=new Gt,Qs=new $n,Qn=class extends Gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new jn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Zp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,us),Bu.copy(e.boundingBox).applyMatrix4(us),this.boundingBox.union(Bu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $n),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,us),Qs.copy(e.boundingSphere).applyMatrix4(us),this.boundingSphere.union(Qs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(js.geometry=this.geometry,js.material=this.material,js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qs.copy(this.boundingSphere),Qs.applyMatrix4(n),e.ray.intersectsSphere(Qs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,us),Ou.multiplyMatrices(n,us),js.matrixWorld=Ou,js.raycast(e,uo);for(let a=0,o=uo.length;a<o;a++){let l=uo[a];l.instanceId=s,l.object=this,t.push(l)}uo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new jn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ci(new Float32Array(r*this.count),r,this.count,nl,Fn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},kr=new $n,Jp=new $e(.5,.5),fo=new U,Ar=class{constructor(e=new li,t=new li,n=new li,r=new li,s=new li,a=new li){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yi,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],f=s[5],h=s[6],d=s[7],v=s[8],M=s[9],m=s[10],g=s[11],S=s[12],C=s[13],E=s[14],R=s[15];if(r[0].setComponents(c-a,d-u,g-v,R-S).normalize(),r[1].setComponents(c+a,d+u,g+v,R+S).normalize(),r[2].setComponents(c+o,d+f,g+M,R+C).normalize(),r[3].setComponents(c-o,d-f,g-M,R-C).normalize(),n)r[4].setComponents(l,h,m,E).normalize(),r[5].setComponents(c-l,d-h,g-m,R-E).normalize();else if(r[4].setComponents(c-l,d-h,g-m,R-E).normalize(),t===yi)r[5].setComponents(c+l,d+h,g+m,R+E).normalize();else if(t===_s)r[5].setComponents(l,h,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),kr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),kr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(kr)}intersectsSprite(e){kr.center.set(0,0,0);let t=Jp.distanceTo(e.center);return kr.radius=.7071067811865476+t,kr.applyMatrix4(e.matrixWorld),this.intersectsSphere(kr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(fo.x=r.normal.x>0?e.max.x:e.min.x,fo.y=r.normal.y>0?e.max.y:e.min.y,fo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(fo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ku=new ut,Do=class i{constructor(){this.coordinateSystem=yi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];ku.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Ar),n[r].setFromProjectionMatrix(ku,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ar),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var fa=class extends Hn{constructor(e=[],t=vr,n,r,s,a,o,l,c,u){super(e,t,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pr=class extends Hn{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ni=class extends Hn{constructor(e,t,n=di,r,s,a,o=rn,l=rn,c,u=Yi,f=1){if(u!==Yi&&u!==$i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ms(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},da=class extends Ni{constructor(e,t=di,n=vr,r,s,a=rn,o=rn,l,c=Yi){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,r,s,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pa=class extends Hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ji=class i extends wn{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;v("z","y","x",-1,-1,n,t,e,a,s,0),v("z","y","x",1,-1,n,t,-e,a,s,1),v("x","z","y",1,1,e,n,t,r,a,2),v("x","z","y",1,-1,e,n,-t,r,a,3),v("x","y","z",1,-1,e,t,n,r,s,4),v("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new gn(c,3)),this.setAttribute("normal",new gn(u,3)),this.setAttribute("uv",new gn(f,2));function v(M,m,g,S,C,E,R,T,p,w,N){let D=E/p,H=R/w,X=E/2,B=R/2,q=T/2,K=p+1,ie=w+1,W=0,se=0,J=new U;for(let ne=0;ne<ie;ne++){let _e=ne*H-B;for(let xe=0;xe<K;xe++){let je=xe*D-X;J[M]=je*S,J[m]=_e*C,J[g]=q,c.push(J.x,J.y,J.z),J[M]=0,J[m]=0,J[g]=T>0?1:-1,u.push(J.x,J.y,J.z),f.push(xe/p),f.push(1-ne/w),W+=1}}for(let ne=0;ne<w;ne++)for(let _e=0;_e<p;_e++){let xe=h+_e+K*ne,je=h+_e+K*(ne+1),le=h+(_e+1)+K*(ne+1),O=h+(_e+1)+K*ne;l.push(xe,je,O),l.push(je,le,O),se+=6}o.addGroup(d,se,N),d+=se,h+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var mr=class i extends wn{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],h=[],d=[],v=0,M=[],m=n/2,g=0;S(),a===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(u),this.setAttribute("position",new gn(f,3)),this.setAttribute("normal",new gn(h,3)),this.setAttribute("uv",new gn(d,2));function S(){let E=new U,R=new U,T=0,p=(t-e)/n;for(let w=0;w<=s;w++){let N=[],D=w/s,H=D*(t-e)+e;for(let X=0;X<=r;X++){let B=X/r,q=B*l+o,K=Math.sin(q),ie=Math.cos(q);R.x=H*K,R.y=-D*n+m,R.z=H*ie,f.push(R.x,R.y,R.z),E.set(K,p,ie).normalize(),h.push(E.x,E.y,E.z),d.push(B,1-D),N.push(v++)}M.push(N)}for(let w=0;w<r;w++)for(let N=0;N<s;N++){let D=M[N][w],H=M[N+1][w],X=M[N+1][w+1],B=M[N][w+1];(e>0||N!==0)&&(u.push(D,H,B),T+=3),(t>0||N!==s-1)&&(u.push(H,X,B),T+=3)}c.addGroup(g,T,0),g+=T}function C(E){let R=v,T=new $e,p=new U,w=0,N=E===!0?e:t,D=E===!0?1:-1;for(let X=1;X<=r;X++)f.push(0,m*D,0),h.push(0,D,0),d.push(.5,.5),v++;let H=v;for(let X=0;X<=r;X++){let q=X/r*l+o,K=Math.cos(q),ie=Math.sin(q);p.x=N*ie,p.y=m*D,p.z=N*K,f.push(p.x,p.y,p.z),h.push(0,D,0),T.x=K*.5+.5,T.y=ie*.5*D+.5,d.push(T.x,T.y),v++}for(let X=0;X<r;X++){let B=R+X,q=H+X;E===!0?u.push(q,q+1,B):u.push(q+1,q,B),w+=3}c.addGroup(g,w,E===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var No=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let u=n[r],h=n[r+1]-u,d=(a-u)/h;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new $e:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],s=[],a=[],o=new U,l=new ut;for(let d=0;d<=e;d++){let v=d/e;r[d]=this.getTangentAt(v,new U)}s[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(St(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,v))}a[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(St(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let v=1;v<=e;v++)s[v].applyMatrix4(l.makeRotationAxis(r[v],d*v)),a[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function bh(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,f){let h=(a-s)/c-(o-s)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,d*=u,r(a,o,h,d)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var Vu=new U,Gu=new U,Nc=new bh,Fc=new bh,Uc=new bh,ma=class extends No{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(Gu.subVectors(r[0],r[1]).add(r[0]),c=Gu);let f=r[o%s],h=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(Vu.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Vu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(f),d),M=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);M<1e-4&&(M=1),v<1e-4&&(v=M),m<1e-4&&(m=M),Nc.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,v,M,m),Fc.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,v,M,m),Uc.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,v,M,m)}else this.curveType==="catmullrom"&&(Nc.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Fc.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Uc.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(Nc.calc(l),Fc.calc(l),Uc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var vn=class i extends wn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,f=e/o,h=t/l,d=[],v=[],M=[],m=[];for(let g=0;g<u;g++){let S=g*h-a;for(let C=0;C<c;C++){let E=C*f-s;v.push(E,-S,0),M.push(0,0,1),m.push(C/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<o;S++){let C=S+c*g,E=S+c*(g+1),R=S+1+c*(g+1),T=S+1+c*g;d.push(C,E,T),d.push(E,R,T)}this.setIndex(d),this.setAttribute("position",new gn(v,3)),this.setAttribute("normal",new gn(M,3)),this.setAttribute("uv",new gn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ga=class i extends wn{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new U,h=new U,d=[],v=[],M=[],m=[];for(let g=0;g<=n;g++){let S=[],C=g/n,E=a+C*o,R=e*Math.cos(E),T=Math.sqrt(e*e-R*R),p=0;g===0&&a===0?p=.5/t:g===n&&l===Math.PI&&(p=-.5/t);for(let w=0;w<=t;w++){let N=w/t,D=r+N*s;f.x=-T*Math.cos(D),f.y=R,f.z=T*Math.sin(D),v.push(f.x,f.y,f.z),h.copy(f).normalize(),M.push(h.x,h.y,h.z),m.push(N+p,1-C),S.push(c++)}u.push(S)}for(let g=0;g<n;g++)for(let S=0;S<t;S++){let C=u[g][S+1],E=u[g][S],R=u[g+1][S],T=u[g+1][S+1];(g!==0||a>0)&&d.push(C,E,T),(g!==n-1||l<Math.PI)&&d.push(E,R,T)}this.setIndex(d),this.setAttribute("position",new gn(v,3)),this.setAttribute("normal",new gn(M,3)),this.setAttribute("uv",new gn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Jr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Hu(r))r.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Hu(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Wn(i){let e={};for(let t=0;t<i.length;t++){let n=Jr(i[t]);for(let r in n)e[r]=n[r]}return e}function Hu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Kp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Mh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:zt.workingColorSpace}var Bf={clone:Jr,merge:Wn},$p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends Tr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$p,this.fragmentShader=jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Jr(e.uniforms),this.uniformsGroups=Kp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new ke().setHex(r.value);break;case"v2":this.uniforms[n].value=new $e().fromArray(r.value);break;case"v3":this.uniforms[n].value=new U().fromArray(r.value);break;case"v4":this.uniforms[n].value=new vt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new mt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new ut().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Fo=class extends en{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},hi=class extends Tr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ul,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Fi=class extends hi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new $e(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return St(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return bi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){bi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Uo=class extends Tr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zo=class extends Tr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function po(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Er=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Oo=class extends Er{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kc,endingEnd:kc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vc:s=e,o=2*t-n;break;case Gc:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vc:a=e,l=2*n-t;break;case Gc:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,v=(n-t)/(r-t),M=v*v,m=M*v,g=-h*m+2*h*M-h*v,S=(1+h)*m+(-1.5-2*h)*M+(-.5+h)*v+1,C=(-1-d)*m+(1.5+d)*M+.5*v,E=d*m-d*M;for(let R=0;R!==o;++R)s[R]=g*a[u+R]+S*a[c+R]+C*a[l+R]+E*a[f+R];return s}},Bo=class extends Er{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(r-t),f=1-u;for(let h=0;h!==o;++h)s[h]=a[c+h]*f+a[l+h]*u;return s}},ko=class extends Er{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Vo=class extends Er{interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let v=(n-t)/(r-t),M=1-v;for(let m=0;m!==o;++m)s[m]=a[c+m]*M+a[l+m]*v;return s}let h=o*2,d=e-1;for(let v=0;v!==o;++v){let M=a[c+v],m=a[l+v],g=d*h+v*2,S=f[g],C=f[g+1],E=e*h+v*2,R=u[E],T=u[E+1],p=em(n,t,S,R,r);s[v]=kf(p,M,C,T,m)}return s}};function kf(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function Qp(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function em(i,e,t,n,r){let s=(i-e)/(r-e);for(let a=0;a<8;a++){let o=kf(s,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let l=Qp(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var ui=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fs(t,this.TimeBufferType),this.values=fs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fs(e.times,Array),values:fs(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),po(e.settings)&&(n.settings={inTangents:fs(e.settings.inTangents,Array),outTangents:fs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Vo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case na:t=this.InterpolantFactoryMethodDiscrete;break;case Co:t=this.InterpolantFactoryMethodLinear;break;case xo:t=this.InterpolantFactoryMethodSmooth;break;case Bc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return na;case this.InterpolantFactoryMethodLinear:return Co;case this.InterpolantFactoryMethodSmooth:return xo;case this.InterpolantFactoryMethodBezier:return Bc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;po(this.settings)&&(Wu(this.settings.inTangents,e),Wu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;po(this.settings)&&(qu(this.settings.inTangents,e),qu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ht("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(ht("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ht("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ht("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&dp(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){ht("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===xo,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let f=o*n,h=f-n,d=f+n;for(let v=0;v!==n;++v){let M=t[f+v];if(M!==t[h+v]||M!==t[d+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,h=a*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,po(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Wu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function qu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=Co;var Rr=class extends ui{constructor(e,t,n){super(e,t,n)}};Rr.prototype.ValueTypeName="bool";Rr.prototype.ValueBufferType=Array;Rr.prototype.DefaultInterpolation=na;Rr.prototype.InterpolantFactoryMethodLinear=void 0;Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends ui{constructor(e,t,n,r){super(e,t,n,r)}};Go.prototype.ValueTypeName="color";var Ho=class extends ui{constructor(e,t,n,r){super(e,t,n,r)}};Ho.prototype.ValueTypeName="number";var Wo=class extends Er{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)an.slerpFlat(s,0,a,c-o,a,c,l);return s}},va=class extends ui{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Wo(this.times,this.values,this.getValueSize(),e)}};va.prototype.ValueTypeName="quaternion";va.prototype.InterpolantFactoryMethodSmooth=void 0;var Cr=class extends ui{constructor(e,t,n){super(e,t,n)}};Cr.prototype.ValueTypeName="string";Cr.prototype.ValueBufferType=Array;Cr.prototype.DefaultInterpolation=na;Cr.prototype.InterpolantFactoryMethodLinear=void 0;Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends ui{constructor(e,t,n,r){super(e,t,n,r)}};qo.prototype.ValueTypeName="vector";var yo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Xu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Xu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Xu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Xo=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],v=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vf=new Xo,Ts=class{constructor(e){this.manager=e!==void 0?e:Vf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ts.DEFAULT_MATERIAL_NAME="__DEFAULT";var ds=new WeakMap,Yo=class extends Ts{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=yo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let f=ds.get(a);f===void 0&&(f=[],ds.set(a,f)),f.push({onLoad:t,onError:r})}return a}let o=ys("img");function l(){u(),t&&t(this);let f=ds.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}ds.delete(this),s.manager.itemEnd(e)}function c(f){u(),r&&r(f),yo.remove(`image:${e}`);let h=ds.get(this)||[];for(let d=0;d<h.length;d++){let v=h[d];v.onError&&v.onError(f)}ds.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),yo.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var xa=class extends Ts{constructor(e){super(e)}load(e,t,n,r){let s=new Hn,a=new Yo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Zo=class extends un{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var zc=new ut,Yu=new U,Zu=new U,Jo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $e(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ar,this._frameExtents=new $e(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Yu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yu),Zu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){zc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(zc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===_s||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(zc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},mo=new U,go=new an,qi=new U,_a=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(mo,go,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mo,go,qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(mo,go,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mo,go,qi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Sr=new U,Ju=new $e,Ku=new $e,zn=class extends _a{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ea*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z),Sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z)}getViewSize(e,t){return this.getViewBounds(e,Ju,Ku),t.subVectors(Ku,Ju)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ea*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hc=class extends Jo{constructor(){super(new zn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Vr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ya=class extends Zo{constructor(e,t,n=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Hc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}};var As=class extends _a{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ba=class extends wn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ps=-90,ms=1,gr=class extends un{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new zn(ps,ms,e,t);r.layers=this.layers,this.add(r);let s=new zn(ps,ms,e,t);s.layers=this.layers,this.add(s);let a=new zn(ps,ms,e,t);a.layers=this.layers,this.add(a);let o=new zn(ps,ms,e,t);o.layers=this.layers,this.add(o);let l=new zn(ps,ms,e,t);l.layers=this.layers,this.add(l);let c=new zn(ps,ms,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===yi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_s)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Ko=class extends zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Sh="\\[\\]\\.:\\/",tm=new RegExp("["+Sh+"]","g"),wh="[^"+Sh+"]",nm="[^"+Sh.replace("\\.","")+"]",im=/((?:WC+[\/:])*)/.source.replace("WC",wh),rm=/(WCOD+)?/.source.replace("WCOD",nm),sm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wh),am=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wh),om=new RegExp("^"+im+rm+sm+am+"$"),lm=["material","materials","bones","map"],vo=["__proto__","constructor","prototype"],Wc=class{constructor(e,t,n){let r=n||nn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},nn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tm,"")}static parseTrackName(e){let t=om.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);lm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(vo.includes(n)||vo.includes(t.objectIndex)||vo.includes(r)||vo.includes(s)){ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;ht("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nn.Composite=Wc;nn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nn.prototype.GetterByBindingType=[nn.prototype._getValue_direct,nn.prototype._getValue_array,nn.prototype._getValue_arrayElement,nn.prototype._getValue_toArray];nn.prototype.SetterByBindingTypeAndVersioning=[[nn.prototype._setValue_direct,nn.prototype._setValue_direct_setNeedsUpdate,nn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_array,nn.prototype._setValue_array_setNeedsUpdate,nn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_arrayElement,nn.prototype._setValue_arrayElement_setNeedsUpdate,nn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_fromArray,nn.prototype._setValue_fromArray_setNeedsUpdate,nn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J1=new Float32Array(1);var Ih=class Ih{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};Ih.prototype.isMatrix2=!0;var qc=Ih;function Th(i,e,t,n){let r=cm(n);switch(t){case uh:return i*e;case nl:return i*e/r.components*r.byteLength;case il:return i*e/r.components*r.byteLength;case Pr:return i*e*2/r.components*r.byteLength;case rl:return i*e*2/r.components*r.byteLength;case fh:return i*e*3/r.components*r.byteLength;case ti:return i*e*4/r.components*r.byteLength;case sl:return i*e*4/r.components*r.byteLength;case wa:case Ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Aa:case Ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ol:case cl:return Math.max(i,16)*Math.max(e,8)/4;case al:case ll:return Math.max(i,8)*Math.max(e,8)/2;case hl:case ul:case dl:case pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fl:case Ra:case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case wl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Al:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Il:case Pl:case Ll:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Dl:case Nl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ca:case Fl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cm(i){switch(i){case ei:case oh:return{byteLength:1,components:1};case Cs:case lh:case kn:return{byteLength:2,components:1};case el:case tl:return{byteLength:2,components:4};case di:case Qo:case Fn:return{byteLength:4,components:1};case ch:case hh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function cd(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function um(i){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,f),l.onUploadCallback();let v;if(u instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=i.HALF_FLOAT;else if(u instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=i.SHORT;else if(u instanceof Uint32Array)v=i.UNSIGNED_INT;else if(u instanceof Int32Array)v=i.INT;else if(u instanceof Int8Array)v=i.BYTE;else if(u instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(r);let d=0;for(let v=1;v<h.length;v++){let M=h[d],m=h[v];m.start<=M.start+M.count+1?M.count=Math.max(M.count,m.start+m.count-M.start):(++d,h[d]=m)}h.length=d+1;for(let v=0,M=h.length;v<M;v++){let m=h[v];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:s,remove:a,update:o}}var fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dm=`#ifdef USE_ALPHAHASH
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
#endif`,pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xm=`#ifdef USE_AOMAP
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
#endif`,_m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ym=`#ifdef USE_BATCHING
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
#endif`,bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tm=`#ifdef USE_IRIDESCENCE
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
#endif`,Am=`#ifdef USE_BUMPMAP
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
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fm=`#define PI 3.141592653589793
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
} // validated`,Um=`vec3 transformedNormal = objectNormal;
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
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jm=`#ifdef USE_GRADIENTMAP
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
}`,Qm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,i0=`#ifdef USE_ANISOTROPY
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
#endif`,r0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l0=`PhysicalMaterial material;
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
#endif`,c0=`uniform sampler2D dfgLUT;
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
}`,h0=`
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
#endif`,u0=`#if defined( RE_IndirectDiffuse )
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,p0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b0=`#if defined( USE_POINTS_UV )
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
#endif`,M0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T0=`#if defined( USE_MORPHCOLORS )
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
#endif`,A0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`#ifdef USE_MORPHTARGETS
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
#endif`,R0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,N0=`#ifdef USE_NORMALMAP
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
#endif`,F0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K0=`float getShadowMask() {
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
}`,$0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,Q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,tg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ng=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ig=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sg=`#ifdef USE_TRANSMISSION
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
#endif`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ug=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fg=`uniform sampler2D t2D;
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pg=`uniform float backgroundBlurriness;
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`#include <common>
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
}`,xg=`#if DEPTH_PACKING == 3200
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
}`,_g=`#define DISTANCE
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
}`,yg=`#define DISTANCE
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`uniform float scale;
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
}`,wg=`uniform vec3 diffuse;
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
}`,Tg=`#include <common>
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Eg=`#define LAMBERT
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
}`,Rg=`#define LAMBERT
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
}`,Cg=`#define MATCAP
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
}`,Ig=`#define MATCAP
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
}`,Pg=`#define NORMAL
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
}`,Lg=`#define NORMAL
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
}`,Dg=`#define PHONG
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
}`,Ng=`#define PHONG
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
}`,Fg=`#define STANDARD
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
}`,Ug=`#define STANDARD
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
}`,zg=`#define TOON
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
}`,Og=`#define TOON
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
}`,Bg=`uniform float size;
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
}`,kg=`uniform vec3 diffuse;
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
}`,Vg=`#include <common>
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
}`,Gg=`uniform vec3 color;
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
}`,Hg=`uniform float rotation;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,wt={alphahash_fragment:fm,alphahash_pars_fragment:dm,alphamap_fragment:pm,alphamap_pars_fragment:mm,alphatest_fragment:gm,alphatest_pars_fragment:vm,aomap_fragment:xm,aomap_pars_fragment:_m,batching_pars_vertex:ym,batching_vertex:bm,begin_vertex:Mm,beginnormal_vertex:Sm,bsdfs:wm,iridescence_fragment:Tm,bumpmap_pars_fragment:Am,clipping_planes_fragment:Em,clipping_planes_pars_fragment:Rm,clipping_planes_pars_vertex:Cm,clipping_planes_vertex:Im,color_fragment:Pm,color_pars_fragment:Lm,color_pars_vertex:Dm,color_vertex:Nm,common:Fm,defaultnormal_vertex:Um,displacementmap_pars_vertex:zm,displacementmap_vertex:Om,emissivemap_fragment:Bm,emissivemap_pars_fragment:km,colorspace_fragment:Vm,colorspace_pars_fragment:Gm,envmap_fragment:Hm,envmap_common_pars_fragment:Wm,envmap_pars_fragment:qm,envmap_pars_vertex:Xm,envmap_physical_pars_fragment:i0,envmap_vertex:Ym,fog_vertex:Zm,fog_pars_vertex:Jm,fog_fragment:Km,fog_pars_fragment:$m,gradientmap_pars_fragment:jm,lightmap_pars_fragment:Qm,lights_lambert_fragment:e0,lights_lambert_pars_fragment:t0,lights_pars_begin:n0,lights_toon_fragment:r0,lights_toon_pars_fragment:s0,lights_phong_fragment:a0,lights_phong_pars_fragment:o0,lights_physical_fragment:l0,lights_physical_pars_fragment:c0,lights_fragment_begin:h0,lights_fragment_maps:u0,lights_fragment_end:f0,lightprobes_pars_fragment:d0,logdepthbuf_fragment:p0,logdepthbuf_pars_fragment:m0,logdepthbuf_pars_vertex:g0,logdepthbuf_vertex:v0,map_fragment:x0,map_pars_fragment:_0,map_particle_fragment:y0,map_particle_pars_fragment:b0,metalnessmap_fragment:M0,metalnessmap_pars_fragment:S0,morphinstance_vertex:w0,morphcolor_vertex:T0,morphnormal_vertex:A0,morphtarget_pars_vertex:E0,morphtarget_vertex:R0,normal_fragment_begin:C0,normal_fragment_maps:I0,normal_pars_fragment:P0,normal_pars_vertex:L0,normal_vertex:D0,normalmap_pars_fragment:N0,clearcoat_normal_fragment_begin:F0,clearcoat_normal_fragment_maps:U0,clearcoat_pars_fragment:z0,iridescence_pars_fragment:O0,opaque_fragment:B0,packing:k0,premultiplied_alpha_fragment:V0,project_vertex:G0,dithering_fragment:H0,dithering_pars_fragment:W0,roughnessmap_fragment:q0,roughnessmap_pars_fragment:X0,shadowmap_pars_fragment:Y0,shadowmap_pars_vertex:Z0,shadowmap_vertex:J0,shadowmask_pars_fragment:K0,skinbase_vertex:$0,skinning_pars_vertex:j0,skinning_vertex:Q0,skinnormal_vertex:eg,specularmap_fragment:tg,specularmap_pars_fragment:ng,tonemapping_fragment:ig,tonemapping_pars_fragment:rg,transmission_fragment:sg,transmission_pars_fragment:ag,uv_pars_fragment:og,uv_pars_vertex:lg,uv_vertex:cg,worldpos_vertex:hg,background_vert:ug,background_frag:fg,backgroundCube_vert:dg,backgroundCube_frag:pg,cube_vert:mg,cube_frag:gg,depth_vert:vg,depth_frag:xg,distance_vert:_g,distance_frag:yg,equirect_vert:bg,equirect_frag:Mg,linedashed_vert:Sg,linedashed_frag:wg,meshbasic_vert:Tg,meshbasic_frag:Ag,meshlambert_vert:Eg,meshlambert_frag:Rg,meshmatcap_vert:Cg,meshmatcap_frag:Ig,meshnormal_vert:Pg,meshnormal_frag:Lg,meshphong_vert:Dg,meshphong_frag:Ng,meshphysical_vert:Fg,meshphysical_frag:Ug,meshtoon_vert:zg,meshtoon_frag:Og,points_vert:Bg,points_frag:kg,shadow_vert:Vg,shadow_frag:Gg,sprite_vert:Hg,sprite_frag:Wg},Lr=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new fa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ji(5,5,5),s=new en({name:"CubemapFromEquirect",uniforms:Jr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:qr});s.uniforms.tEquirect.value=t;let a=new Gt(r,s),o=t.minFilter;return t.minFilter===fi&&(t.minFilter=sn),new gr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Bl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new gr(1,10,null),this._boxMesh=new Gt(new Ji(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===vr||e.mapping===Ir?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function kl(i,e,t){return new Lr(i,{minFilter:fi,generateMipmaps:e,type:kn,colorSpace:wr,depthBuffer:t})}function Ls(i,e,t){return new en({name:i,uniforms:e,vertexShader:wt.cube_vert,fragmentShader:t,side:Bn,blending:qr,depthTest:!1,depthWrite:!1})}function Gf(i){return Ls(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hf(i){return Ls(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var qg=256,Wf=256,Xg=512,Dh=class{constructor(e){this._cubeMapGenerator=new Bl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Ia(6/s),16),qg),o=Math.min(2*a,Wf),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=kl(a,!1,!1),n.texture.minFilter=sn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Yg());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===vr||e.mapping===Ir?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Ia(r),Wf),Xg);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=kl(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Yg(){return Ls("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Fe={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Qi={basic:{uniforms:Wn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:Wn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:Wn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:Wn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:Wn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new ke(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:Wn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:Wn([Fe.points,Fe.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:Wn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:Wn([Fe.common,Fe.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:Wn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:Wn([Fe.sprite,Fe.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distance:{uniforms:Wn([Fe.common,Fe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distance_vert,fragmentShader:wt.distance_frag},shadow:{uniforms:Wn([Fe.lights,Fe.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};Qi.physical={uniforms:Wn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};var zl={r:0,b:0,g:0},Zg=new ut,hd=new mt;hd.set(-1,0,0,0,1,0,0,0,1);function Jg(i,e,t,n,r,s){let a=new ke(0),o=r===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,v=null;function M(R){let T=R.isScene===!0?R.background:null;if(T&&T.isTexture){let p=T.mapping;(p===vr||p===Ir||p===Ma||p===Sa)&&R.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(R):T=e.get(T)}return T}function m(R){let T=R.background,p=d.get(R);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(R,p));let w=R.backgroundBlurriness;if(p.texture!==T||p.version!==T.pmremVersion||p.blurriness!==w){let N=T.image;if(!(N&&(T.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;v===null&&(v=new Dh(i)),p.renderTarget=v.fromTexture(T,w,p.renderTarget),p.texture!==T&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),T.addEventListener("dispose",p.onTextureDispose),p.texture=T),p.version=T.pmremVersion,p.blurriness=w}return p.renderTarget.texture}function g(R){let T=!1,p=M(R);p===null?C(a,o):p&&p.isColor&&(C(p,1),T=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(R,T){let p=M(T);p&&p.isCubeTexture?(c===void 0&&(c=new Gt(new Ji(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:Jr(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,N,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(T.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hd),c.material.toneMapped=zt.getTransfer(p.colorSpace)!==Jt,(u!==p||f!==p.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=p,f=p.version,h=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Gt(new vn(2,2),new en({name:"BackgroundMaterial",uniforms:Jr(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=zt.getTransfer(p.colorSpace)!==Jt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||f!==p.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=p,f=p.version,h=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function C(R,T){R.getRGB(zl,Mh(i)),t.buffers.color.setClear(zl.r,zl.g,zl.b,T,s)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(R,T=1){a.set(R),o=T,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,C(a,o)},render:g,addToRenderList:S,dispose:E}}function Kg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,a=!1;function o(H,X,B,q,K){let ie=!1,W=f(H,q,B,X);s!==W&&(s=W,c(s.object)),ie=d(H,q,B,K),ie&&v(H,q,B,K),K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),(ie||a)&&(a=!1,E(H,X,B,q),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return i.createVertexArray()}function c(H){return i.bindVertexArray(H)}function u(H){return i.deleteVertexArray(H)}function f(H,X,B,q){let K=q.wireframe===!0,ie=n[X.id];ie===void 0&&(ie={},n[X.id]=ie);let W=H.isInstancedMesh===!0?H.id:0,se=ie[W];se===void 0&&(se={},ie[W]=se);let J=se[B.id];J===void 0&&(J={},se[B.id]=J);let ne=J[K];return ne===void 0&&(ne=h(l()),J[K]=ne),ne}function h(H){let X=[],B=[],q=[];for(let K=0;K<t;K++)X[K]=0,B[K]=0,q[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:B,attributeDivisors:q,object:H,attributes:{},index:null}}function d(H,X,B,q){let K=s.attributes,ie=X.attributes,W=0,se=B.getAttributes();for(let J in se)if(se[J].location>=0){let _e=K[J],xe=ie[J];if(xe===void 0&&(J==="instanceMatrix"&&H.instanceMatrix&&(xe=H.instanceMatrix),J==="instanceColor"&&H.instanceColor&&(xe=H.instanceColor)),_e===void 0||_e.attribute!==xe||xe&&_e.data!==xe.data)return!0;W++}return s.attributesNum!==W||s.index!==q}function v(H,X,B,q){let K={},ie=X.attributes,W=0,se=B.getAttributes();for(let J in se)if(se[J].location>=0){let _e=ie[J];_e===void 0&&(J==="instanceMatrix"&&H.instanceMatrix&&(_e=H.instanceMatrix),J==="instanceColor"&&H.instanceColor&&(_e=H.instanceColor));let xe={};xe.attribute=_e,_e&&_e.data&&(xe.data=_e.data),K[J]=xe,W++}s.attributes=K,s.attributesNum=W,s.index=q}function M(){let H=s.newAttributes;for(let X=0,B=H.length;X<B;X++)H[X]=0}function m(H){g(H,0)}function g(H,X){let B=s.newAttributes,q=s.enabledAttributes,K=s.attributeDivisors;B[H]=1,q[H]===0&&(i.enableVertexAttribArray(H),q[H]=1),K[H]!==X&&(i.vertexAttribDivisor(H,X),K[H]=X)}function S(){let H=s.newAttributes,X=s.enabledAttributes;for(let B=0,q=X.length;B<q;B++)X[B]!==H[B]&&(i.disableVertexAttribArray(B),X[B]=0)}function C(H,X,B,q,K,ie,W){W===!0?i.vertexAttribIPointer(H,X,B,K,ie):i.vertexAttribPointer(H,X,B,q,K,ie)}function E(H,X,B,q){M();let K=q.attributes,ie=B.getAttributes(),W=X.defaultAttributeValues;for(let se in ie){let J=ie[se];if(J.location>=0){let ne=K[se];if(ne===void 0&&(se==="instanceMatrix"&&H.instanceMatrix&&(ne=H.instanceMatrix),se==="instanceColor"&&H.instanceColor&&(ne=H.instanceColor)),ne!==void 0){let _e=ne.normalized,xe=ne.itemSize,je=e.get(ne);if(je===void 0)continue;let le=je.buffer,O=je.type,Pe=je.bytesPerElement,Ie=O===i.INT||O===i.UNSIGNED_INT||ne.gpuType===Qo;if(ne.isInterleavedBufferAttribute){let Ae=ne.data,Ye=Ae.isInterleavedBuffer===!0?Ae.stride:Ae.itemSize,Zt=ne.offset;if(Ae.isInstancedInterleavedBuffer||Ae.isInstancedBufferAttribute){for(let Ve=0;Ve<J.locationSize;Ve++)g(J.location+Ve,Ae.meshPerAttribute);H.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let Ve=0;Ve<J.locationSize;Ve++)m(J.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,le);for(let Ve=0;Ve<J.locationSize;Ve++)C(J.location+Ve,xe/J.locationSize,O,_e,Ye*Pe,(Zt+xe/J.locationSize*Ve)*Pe,Ie)}else{if(ne.isInstancedBufferAttribute){for(let Ae=0;Ae<J.locationSize;Ae++)g(J.location+Ae,ne.meshPerAttribute);H.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Ae=0;Ae<J.locationSize;Ae++)m(J.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,le);for(let Ae=0;Ae<J.locationSize;Ae++)C(J.location+Ae,xe/J.locationSize,O,_e,xe*Pe,xe/J.locationSize*Ae*Pe,Ie)}}else if(W!==void 0){let _e=W[se];if(_e!==void 0)switch(_e.length){case 2:i.vertexAttrib2fv(J.location,_e);break;case 3:i.vertexAttrib3fv(J.location,_e);break;case 4:i.vertexAttrib4fv(J.location,_e);break;default:i.vertexAttrib1fv(J.location,_e)}}}}S()}function R(){N();for(let H in n){let X=n[H];for(let B in X){let q=X[B];for(let K in q){let ie=q[K];for(let W in ie)u(ie[W].object),delete ie[W];delete q[K]}}delete n[H]}}function T(H){if(n[H.id]===void 0)return;let X=n[H.id];for(let B in X){let q=X[B];for(let K in q){let ie=q[K];for(let W in ie)u(ie[W].object),delete ie[W];delete q[K]}}delete n[H.id]}function p(H){for(let X in n){let B=n[X];for(let q in B){let K=B[q];if(K[H.id]===void 0)continue;let ie=K[H.id];for(let W in ie)u(ie[W].object),delete ie[W];delete K[H.id]}}}function w(H){for(let X in n){let B=n[X],q=H.isInstancedMesh===!0?H.id:0,K=B[q];if(K!==void 0){for(let ie in K){let W=K[ie];for(let se in W)u(W[se].object),delete W[se];delete K[ie]}delete B[q],Object.keys(B).length===0&&delete n[X]}}}function N(){D(),a=!0,s!==r&&(s=r,c(s.object))}function D(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:N,resetDefaultState:D,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:p,initAttributes:M,enableAttribute:m,disableUnusedAttributes:S}}function $g(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function jg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(p){return!(p!==ti&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let w=p===kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==ei&&p!==Fn&&!w&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(nt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:v,maxTextureSize:M,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:C,maxFragmentUniforms:E,maxSamples:R,samples:T}}function Qg(i){let e=this,t=null,n=0,r=!1,s=!1,a=new li,o=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||r;return r=h,n=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let v=f.clippingPlanes,M=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!r||v===null||v.length===0||s&&!m)s?u(null):c();else{let S=s?0:n,C=S*4,E=g.clippingState||null;l.value=E,E=u(v,h,C,d);for(let R=0;R!==C;++R)E[R]=t[R];g.clippingState=E,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,v){let M=f!==null?f.length:0,m=null;if(M!==0){if(m=l.value,v!==!0||m===null){let g=d+M*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let C=0,E=d;C!==M;++C,E+=4)a.copy(f[C]).applyMatrix4(S,o),a.normal.toArray(m,E),m[E+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}var qf=256,ev=3,tv=20,ud=256,fd=16,nv=3,iv=new U,rv=new ke,Ps=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Bl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=iv}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,v=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(rv));let m=new gr(n,r,u);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=v,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(qf,Ia(e))}_fromTexture(e,t){e.mapping===vr||e.mapping===Ir?this._setSize(e.image.length===0?qf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=kl(e,!1,!1),n=Math.log2(e)-ev;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=kl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=sv(),this._integrationMaterial=av());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/fd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-nv)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(ud*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ov());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function sv(){return Ls("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ud}u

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
	`)}function av(){return Ls("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fd}},`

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
	`)}function ov(){return Ls("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tv}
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
	`)}function lv(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,d=!1){return h==null?null:d?a(h):s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===Ma||d===Sa)if(e.has(h)){let v=e.get(h).texture;return o(v,h.mapping)}else{let v=h.image;if(v&&v.height>0){let M=new Lr(v.height);return M.fromEquirectangularTexture(i,h),e.set(h,M),h.addEventListener("dispose",c),o(M.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,v=d===Ma||d===Sa,M=d===vr||d===Ir;if(v||M){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Ps(i)),m=v?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let S=h.image;return v&&S&&S.height>0||M&&S&&l(S)?(n===null&&(n=new Ps(i)),m=v?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,d){return d===Ma?h.mapping=vr:d===Sa&&(h.mapping=Ir),h}function l(h){let d=0,v=6;for(let M=0;M<v;M++)h[M]!==void 0&&d++;return d===v}function c(h){let d=h.target;d.removeEventListener("dispose",c);let v=e.get(d);v!==void 0&&(e.delete(d),v.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let v=t.get(d);v!==void 0&&(t.delete(d),v.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function cv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&bi("WebGLRenderer: "+n+" extension not supported."),r}}}function hv(i,e,t,n){let r={},s=new WeakMap,a=new FinalizationRegistry(v=>delete r[v]);function o(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(let m in v.attributes)e.remove(v.attributes[m]);v.removeEventListener("dispose",o),delete r[v.id],a.unregister(v);let M=s.get(v);M&&(e.remove(M),s.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,M){return r[M.id]!==void 0||(M.addEventListener("dispose",o),r[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function u(v){let M=v.attributes;for(let m in M)e.update(M[m],i.ARRAY_BUFFER)}function f(v){let M=v.index,m=v.attributes.position,g=0;if(m===void 0)return;let S=M!==null?M.count:m.count-1,C=m.count>=65535?la:oa,E=new C(Math.ceil(S/3)*6,1),R=E.array;if(M!==null){let p=M.array;g=M.version;for(let w=0,N=0;w<S;w+=3){let D=p[w+0],H=p[w+1],X=p[w+2];R[N++]=D,R[N++]=H,R[N++]=H,R[N++]=X,R[N++]=X,R[N++]=D}}else{g=m.version;for(let p=0,w=0;p<S;p+=3){let N=p+0,D=p+1,H=p+2;R[w++]=N,R[w++]=D,R[w++]=D,R[w++]=H,R[w++]=H,R[w++]=N}}E.version=g;let T=s.get(v);T&&e.remove(T),s.set(v,E)}function h(v){let M=s.get(v);if(M){let m=v.index;m!==null&&M.version<m.version&&f(v)}else f(v);return s.get(v)}function d(){for(let v in r){let M=r[v].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function uv(i,e,t){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,h){i.drawElements(n,h,s,f*a),t.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,s,f*a,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,f,0,d);let M=0;for(let m=0;m<d;m++)M+=h[m];t.update(M,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function fv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:ht("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function dv(i,e,t){let n=new WeakMap,r=new vt;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let N=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",N)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],C=0;d===!0&&(C=1),v===!0&&(C=2),M===!0&&(C=3);let E=o.attributes.position.count*C,R=1;E>e.maxTextureSize&&(R=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let T=new Float32Array(E*R*4*f),p=new ra(T,E,R,f);p.type=Fn,p.needsUpdate=!0;let w=C*4;for(let D=0;D<f;D++){let H=m[D],X=g[D],B=S[D],q=E*R*4*D;for(let K=0;K<H.count;K++){let ie=K*w;d===!0&&(r.fromBufferAttribute(H,K),T[q+ie+0]=r.x,T[q+ie+1]=r.y,T[q+ie+2]=r.z,T[q+ie+3]=0),v===!0&&(r.fromBufferAttribute(X,K),T[q+ie+4]=r.x,T[q+ie+5]=r.y,T[q+ie+6]=r.z,T[q+ie+7]=0),M===!0&&(r.fromBufferAttribute(B,K),T[q+ie+8]=r.x,T[q+ie+9]=r.y,T[q+ie+10]=r.z,T[q+ie+11]=B.itemSize===4?r.w:1)}}h={count:f,texture:p,size:new $e(E,R)},n.set(o,h),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let M=0;M<c.length;M++)d+=c[M];let v=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function pv(i,e,t,n,r){let s=new WeakMap;function a(c){let u=r.render.frame,f=c.geometry,h=e.get(c,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return h}function o(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var mv={[jc]:"LINEAR_TONE_MAPPING",[Qc]:"REINHARD_TONE_MAPPING",[eh]:"CINEON_TONE_MAPPING",[th]:"ACES_FILMIC_TONE_MAPPING",[ih]:"AGX_TONE_MAPPING",[rh]:"NEUTRAL_TONE_MAPPING",[nh]:"CUSTOM_TONE_MAPPING"};function gv(i,e,t,n,r,s){let a=new mn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new wn;u.setAttribute("position",new gn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new gn([0,2,0,0,2,0],2));let f=new Fo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Gt(u,f),d=new As(-1,1,1,-1,0,1),v=null,M=null,m=!1,g,S=null,C=[],E=!1,R=performance.now();this.setSize=function(T,p){a.setSize(T,p),o!==null&&o.setSize(T,p),l!==null&&l.setSize(T,p);for(let w=0;w<C.length;w++){let N=C[w];N.setSize&&N.setSize(T,p)}},this.setEffects=function(T){C=T,E=C.length>0&&C[0].isRenderPass===!0;let p=a.width,w=a.height;C.length>0&&o===null&&(o=new mn(p,w,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new mn(p,w,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let N=r===!0&&C.some(D=>D.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new Ni(p,w),s===!0&&(c.format=$i,c.type=Yr)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let D=0;D<C.length;D++){let H=C[D];H.setSize&&H.setSize(p,w),N&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(c)}},this.begin=function(T,p){if(m||T.toneMapping===Si&&C.length===0)return!1;if(S=p,p!==null){let w=p.width,N=p.height;(a.width!==w||a.height!==N)&&this.setSize(w,N)}return E===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=Si,!0},this.hasRenderPass=function(){return E},this.end=function(T){T.toneMapping=g,m=!0;let p=performance.now(),w=(p-R)/1e3;R=p;let N=a,D=o;for(let H=0;H<C.length;H++){let X=C[H];X.enabled!==!1&&(X.render(T,D,N,w),X.needsSwap!==!1&&(N=D,D=D===o?l:o))}if(v!==T.outputColorSpace||M!==T.toneMapping){v=T.outputColorSpace,M=T.toneMapping,f.defines={},zt.getTransfer(v)===Jt&&(f.defines.SRGB_TRANSFER="");let H=mv[M];H&&(f.defines[H]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=N.texture,T.setRenderTarget(S),T.render(h,d),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var dd=new Hn,pd=new Ni(1,1),md=new da(1),gd=new ra,vd=new Lo,xd=new fa,Xf=[],Yf=[],Zf=new Float32Array(16),Jf=new Float32Array(9),Kf=new Float32Array(4);function Ds(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Xf[r];if(s===void 0&&(s=new Float32Array(r),Xf[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function An(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function En(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Gl(i,e){let t=Yf[e];t===void 0&&(t=new Int32Array(e),Yf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function vv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;i.uniform2fv(this.addr,e),En(t,e)}}function _v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(An(t,e))return;i.uniform3fv(this.addr,e),En(t,e)}}function yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;i.uniform4fv(this.addr,e),En(t,e)}}function bv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(An(t,n))return;Kf.set(n),i.uniformMatrix2fv(this.addr,!1,Kf),En(t,n)}}function Mv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(An(t,n))return;Jf.set(n),i.uniformMatrix3fv(this.addr,!1,Jf),En(t,n)}}function Sv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(An(t,n))return;Zf.set(n),i.uniformMatrix4fv(this.addr,!1,Zf),En(t,n)}}function wv(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;i.uniform2iv(this.addr,e),En(t,e)}}function Av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;i.uniform3iv(this.addr,e),En(t,e)}}function Ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;i.uniform4iv(this.addr,e),En(t,e)}}function Rv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;i.uniform2uiv(this.addr,e),En(t,e)}}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;i.uniform3uiv(this.addr,e),En(t,e)}}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;i.uniform4uiv(this.addr,e),En(t,e)}}function Hl(i){return i.version===0&&(i.compareFunction=mh,i.needsUpdate=!0),i}function Lv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Hl(pd):s=dd,t.setTexture2D(e||s,r)}function Dv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||vd,r)}function Nv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Hl(md):s=xd,t.setTextureCube(e||s,r)}function Fv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||gd,r)}function Uv(i){switch(i){case 5126:return vv;case 35664:return xv;case 35665:return _v;case 35666:return yv;case 35674:return bv;case 35675:return Mv;case 35676:return Sv;case 5124:case 35670:return wv;case 35667:case 35671:return Tv;case 35668:case 35672:return Av;case 35669:case 35673:return Ev;case 5125:return Rv;case 36294:return Cv;case 36295:return Iv;case 36296:return Pv;case 35678:case 36198:case 36298:case 36306:case 35682:return Lv;case 35679:case 36299:case 36307:return Dv;case 35680:case 36300:case 36308:case 36293:return Nv;case 36289:case 36303:case 36311:case 36292:return Fv}}function zv(i,e){i.uniform1fv(this.addr,e)}function Ov(i,e){let t=Ds(e,this.size,2);i.uniform2fv(this.addr,t)}function Bv(i,e){let t=Ds(e,this.size,3);i.uniform3fv(this.addr,t)}function kv(i,e){let t=Ds(e,this.size,4);i.uniform4fv(this.addr,t)}function Vv(i,e){let t=Ds(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Gv(i,e){let t=Ds(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Hv(i,e){let t=Ds(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Wv(i,e){i.uniform1iv(this.addr,e)}function qv(i,e){i.uniform2iv(this.addr,e)}function Xv(i,e){i.uniform3iv(this.addr,e)}function Yv(i,e){i.uniform4iv(this.addr,e)}function Zv(i,e){i.uniform1uiv(this.addr,e)}function Jv(i,e){i.uniform2uiv(this.addr,e)}function Kv(i,e){i.uniform3uiv(this.addr,e)}function $v(i,e){i.uniform4uiv(this.addr,e)}function jv(i,e,t){let n=this.cache,r=e.length,s=Gl(t,r);An(n,s)||(i.uniform1iv(this.addr,s),En(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=Hl(pd):a=dd;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function Qv(i,e,t){let n=this.cache,r=e.length,s=Gl(t,r);An(n,s)||(i.uniform1iv(this.addr,s),En(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||vd,s[a])}function ex(i,e,t){let n=this.cache,r=e.length,s=Gl(t,r);An(n,s)||(i.uniform1iv(this.addr,s),En(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Hl(md):a=xd;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function tx(i,e,t){let n=this.cache,r=e.length,s=Gl(t,r);An(n,s)||(i.uniform1iv(this.addr,s),En(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||gd,s[a])}function nx(i){switch(i){case 5126:return zv;case 35664:return Ov;case 35665:return Bv;case 35666:return kv;case 35674:return Vv;case 35675:return Gv;case 35676:return Hv;case 5124:case 35670:return Wv;case 35667:case 35671:return qv;case 35668:case 35672:return Xv;case 35669:case 35673:return Yv;case 5125:return Zv;case 36294:return Jv;case 36295:return Kv;case 36296:return $v;case 35678:case 36198:case 36298:case 36306:case 35682:return jv;case 35679:case 36299:case 36307:return Qv;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return tx}}var Nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Uv(t.type)}},Fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nx(t.type)}},Uh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Ph=/(\w+)(\])?(\[|\.)?/g;function $f(i,e){i.seq.push(e),i.map[e.id]=e}function ix(i,e,t){let n=i.name,r=n.length;for(Ph.lastIndex=0;;){let s=Ph.exec(n),a=Ph.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){$f(t,c===void 0?new Nh(o,i,e):new Fh(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Uh(o),$f(t,f)),t=f}}}var Is=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);ix(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function jf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var rx=37297,sx=0;function ax(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Qf=new mt;function ox(i){zt._getMatrix(Qf,zt.workingColorSpace,i);let e=`mat3( ${Qf.elements.map(t=>t.toFixed(4))} )`;switch(zt.getTransfer(i)){case ia:return[e,"LinearTransferOETF"];case Jt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ed(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+ax(i.getShaderSource(e),o)}else return s}function lx(i,e){let t=ox(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cx={[jc]:"Linear",[Qc]:"Reinhard",[eh]:"Cineon",[th]:"ACESFilmic",[ih]:"AgX",[rh]:"Neutral",[nh]:"Custom"};function hx(i,e){let t=cx[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ol=new U;function ux(){zt.getLuminanceCoefficients(Ol);let i=Ol.x.toFixed(4),e=Ol.y.toFixed(4),t=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function dx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function px(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function La(i){return i!==""}function td(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function nd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(i){return i.replace(mx,gx)}function gx(i,e){let t=wt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return zh(t)}var vx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function id(i){return i.replace(vx,xx)}function xx(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function rd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var _x={[Wr]:"SHADOWMAP_TYPE_PCF",[Es]:"SHADOWMAP_TYPE_VSM"};function yx(i){return _x[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bx={[Ir]:"ENVMAP_MODE_REFRACTION"};function Mx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":bx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Sx={[$c]:"ENVMAP_BLENDING_MULTIPLY",[_f]:"ENVMAP_BLENDING_MIX",[yf]:"ENVMAP_BLENDING_ADD"};function wx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Sx[i.combine]||"ENVMAP_BLENDING_NONE"}function Tx(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=yx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Mx(t),f=wx(t),h=fx(t),d=dx(s),v=r.createProgram(),M,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(La).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(La).join(`
`),m.length>0&&(m+=`
`)):(M=[rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),m=[rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?wt.tonemapping_pars_fragment:"",t.toneMapping!==Si?hx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,lx("linearToOutputTexel",t.outputColorSpace),ux(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(La).join(`
`)),a=zh(a),a=td(a,t),a=nd(a,t),o=zh(o),o=td(o,t),o=nd(o,t),a=id(a),o=id(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",t.glslVersion===gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=g+M+a,C=g+m+o,E=jf(r,r.VERTEX_SHADER,S),R=jf(r,r.FRAGMENT_SHADER,C);r.attachShader(v,E),r.attachShader(v,R),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function T(D){if(i.debug.checkShaderErrors){let H=r.getProgramInfoLog(v)||"",X=r.getShaderInfoLog(E)||"",B=r.getShaderInfoLog(R)||"",q=H.trim(),K=X.trim(),ie=B.trim(),W=!0,se=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,E,R);else{let J=ed(r,E,"vertex"),ne=ed(r,R,"fragment");ht("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+q+`
`+J+`
`+ne)}else q!==""?nt("WebGLProgram: Program Info Log:",q):(K===""||ie==="")&&(se=!1);se&&(D.diagnostics={runnable:W,programLog:q,vertexShader:{log:K,prefix:M},fragmentShader:{log:ie,prefix:m}})}r.deleteShader(E),r.deleteShader(R),p=new Is(r,v),w=px(r,v)}let p;this.getUniforms=function(){return p===void 0&&T(this),p};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=r.getProgramParameter(v,rx)),N},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=R,this}var Ax=0,Oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Bh(e),t.set(e,n)),n}},Bh=class{constructor(e){this.id=Ax++,this.code=e,this.usedTimes=0}};function Ex(i){return i===Pr||i===Ra||i===Ca}function Rx(i,e,t,n,r,s){let a=new sa,o=new Oh,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function v(p,w,N,D,H,X){let B=D.fog,q=H.geometry,K=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?D.environment:null,ie=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,W=e.get(p.envMap||K,ie),se=h[p.type],J=n.precision;p.precision!==null&&(J=n.getMaxPrecision(p.precision),J!==p.precision&&nt("WebGLProgram.getParameters:",p.precision,"not supported, using",J,"instead."));let ne=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,_e=ne!==void 0?ne.length:0,xe=0;q.morphAttributes.position!==void 0&&(xe=1),q.morphAttributes.normal!==void 0&&(xe=2),q.morphAttributes.color!==void 0&&(xe=3);let je,le,O,Pe;if(se){let Ne=Qi[se];je=Ne.vertexShader,le=Ne.fragmentShader}else{je=p.vertexShader,le=p.fragmentShader;let Ne=o.getVertexShaderStage(p),xt=o.getFragmentShaderStage(p);o.update(p,Ne,xt),O=Ne.id,Pe=xt.id}let Ie=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),Ye=H.isInstancedMesh===!0,Zt=H.isBatchedMesh===!0,Ve=!!p.map,Ue=!!p.matcap,bt=!!W,ot=bt&&W.isPMREMTexture===!0,Ke=!!p.aoMap,Ze=!!p.lightMap,qt=!!p.bumpMap&&p.wireframe===!1,Xe=!!p.normalMap,Mt=!!p.displacementMap,Lt=!!p.emissiveMap,Ot=!!p.metalnessMap,tn=!!p.roughnessMap,ln=p.anisotropy>0,V=p.clearcoat>0,cn=p.diffuseRoughness>0,Et=p.dispersion>0,Wt=p.retroreflectivity>0,Re=p.iridescence>0,G=p.sheen>0,Y=p.transmission>0,ge=ln&&!!p.anisotropyMap,b=V&&!!p.clearcoatMap,x=V&&!!p.clearcoatNormalMap,L=V&&!!p.clearcoatRoughnessMap,ee=cn&&!!p.diffuseRoughnessMap,j=Re&&!!p.iridescenceMap,ue=Re&&!!p.iridescenceThicknessMap,fe=G&&!!p.sheenColorMap,Q=G&&!!p.sheenRoughnessMap,re=!!p.specularMap,ye=!!p.specularColorMap,Le=!!p.specularIntensityMap,P=Y&&!!p.transmissionMap,I=Y&&!!p.thicknessMap,de=!!p.gradientMap,be=!!p.alphaMap,ve=p.alphaTest>0,Ce=!!p.alphaHash,qe=!!p.extensions,he=Si;p.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(he=i.toneMapping);let ct=ot?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,We={shaderID:se,shaderType:p.type,shaderName:p.name,vertexShader:je,fragmentShader:le,defines:p.defines,customVertexShaderID:O,customFragmentShaderID:Pe,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:J,batching:Zt,batchingColor:Zt&&H._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&H.instanceColor!==null,instancingMorph:Ye&&H.morphTexture!==null,outputColorSpace:Ie===null?i.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:zt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ve,matcap:Ue,envMap:bt,envMapMode:bt&&W.mapping,envMapPMREM:ot,envMapMaxLod:ot?ct.length-1:null,envMapSize:ot?ct[0].width:null,aoMap:Ke,lightMap:Ze,bumpMap:qt,normalMap:Xe,displacementMap:Mt,emissiveMap:Lt,normalMapObjectSpace:Xe&&p.normalMapType===wf,normalMapTangentSpace:Xe&&p.normalMapType===Ul,packedNormalMap:Xe&&p.normalMapType===Ul&&Ex(p.normalMap.format),metalnessMap:Ot,roughnessMap:tn,anisotropy:ln,anisotropyMap:ge,clearcoat:V,clearcoatMap:b,clearcoatNormalMap:x,clearcoatRoughnessMap:L,diffuseRoughness:cn,diffuseRoughnessMap:ee,dispersion:Et,retroreflection:Wt,iridescence:Re,iridescenceMap:j,iridescenceThicknessMap:ue,sheen:G,sheenColorMap:fe,sheenRoughnessMap:Q,specularMap:re,specularColorMap:ye,specularIntensityMap:Le,transmission:Y,transmissionMap:P,thicknessMap:I,gradientMap:de,opaque:p.transparent===!1&&p.blending===Rs&&p.alphaToCoverage===!1,alphaMap:be,alphaTest:ve,alphaHash:Ce,combine:p.combine,mapUv:Ve&&d(p.map.channel),aoMapUv:Ke&&d(p.aoMap.channel),lightMapUv:Ze&&d(p.lightMap.channel),bumpMapUv:qt&&d(p.bumpMap.channel),normalMapUv:Xe&&d(p.normalMap.channel),displacementMapUv:Mt&&d(p.displacementMap.channel),emissiveMapUv:Lt&&d(p.emissiveMap.channel),metalnessMapUv:Ot&&d(p.metalnessMap.channel),roughnessMapUv:tn&&d(p.roughnessMap.channel),anisotropyMapUv:ge&&d(p.anisotropyMap.channel),clearcoatMapUv:b&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:x&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:L&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(p.sheenRoughnessMap.channel),specularMapUv:re&&d(p.specularMap.channel),specularColorMapUv:ye&&d(p.specularColorMap.channel),specularIntensityMapUv:Le&&d(p.specularIntensityMap.channel),transmissionMapUv:P&&d(p.transmissionMap.channel),thicknessMapUv:I&&d(p.thicknessMap.channel),alphaMapUv:be&&d(p.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Xe||ln),vertexNormals:!!q.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!q.attributes.uv&&(Ve||be),fog:!!B,useFog:p.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||q.attributes.normal===void 0&&Xe===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ae,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:xe,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:Ve&&p.map.isVideoTexture===!0&&zt.getTransfer(p.map.colorSpace)===Jt,decodeVideoTextureEmissive:Lt&&p.emissiveMap.isVideoTexture===!0&&zt.getTransfer(p.emissiveMap.colorSpace)===Jt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Tn,flipSided:p.side===Bn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:qe&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&p.extensions.multiDraw===!0||Zt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function M(p){let w=[];if(p.shaderID?w.push(p.shaderID):(w.push(p.customVertexShaderID),w.push(p.customFragmentShaderID)),p.defines!==void 0)for(let N in p.defines)w.push(N),w.push(p.defines[N]);return p.isRawShaderMaterial===!1&&(m(w,p),g(w,p)),w.push(p.customProgramCacheKey),w.join()}function m(p,w){p.push(w.precision),p.push(w.outputColorSpace),p.push(w.envMapMode),p.push(w.envMapPMREM),p.push(w.envMapMaxLod),p.push(w.envMapSize),p.push(w.mapUv),p.push(w.alphaMapUv),p.push(w.lightMapUv),p.push(w.aoMapUv),p.push(w.bumpMapUv),p.push(w.normalMapUv),p.push(w.displacementMapUv),p.push(w.emissiveMapUv),p.push(w.metalnessMapUv),p.push(w.roughnessMapUv),p.push(w.anisotropyMapUv),p.push(w.clearcoatMapUv),p.push(w.clearcoatNormalMapUv),p.push(w.clearcoatRoughnessMapUv),p.push(w.diffuseRoughnessMapUv),p.push(w.iridescenceMapUv),p.push(w.iridescenceThicknessMapUv),p.push(w.sheenColorMapUv),p.push(w.sheenRoughnessMapUv),p.push(w.specularMapUv),p.push(w.specularColorMapUv),p.push(w.specularIntensityMapUv),p.push(w.transmissionMapUv),p.push(w.thicknessMapUv),p.push(w.combine),p.push(w.fogExp2),p.push(w.sizeAttenuation),p.push(w.morphTargetsCount),p.push(w.numSunLights),p.push(w.numDirLights),p.push(w.numPointLights),p.push(w.numSpotLights),p.push(w.numSpotLightMaps),p.push(w.numHemiLights),p.push(w.numRectAreaLights),p.push(w.numSunLightShadows),p.push(w.numDirLightShadows),p.push(w.numPointLightShadows),p.push(w.numSpotLightShadows),p.push(w.numSpotLightShadowsWithMaps),p.push(w.numLightProbeGrids),p.push(w.shadowMapType),p.push(w.toneMapping),p.push(w.numClippingPlanes),p.push(w.numClipIntersection),p.push(w.depthPacking)}function g(p,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function S(p){let w=h[p.type],N;if(w){let D=Qi[w];N=Bf.clone(D.uniforms)}else N=p.uniforms;return N}function C(p,w){let N=u.get(w);return N!==void 0?++N.usedTimes:(N=new Tx(i,w,p,r),c.push(N),u.set(w,N)),N}function E(p){if(--p.usedTimes===0){let w=c.indexOf(p);c[w]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function R(p){o.remove(p)}function T(){o.dispose()}return{getParameters:v,getProgramCacheKey:M,getUniforms:S,acquireProgram:C,releaseProgram:E,releaseShaderCache:R,programs:c,dispose:T}}function Cx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Ix(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function sd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ad(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,v,M,m,g){let S=i[e];return S===void 0?(S={id:h.id,object:h,geometry:d,material:v,materialVariant:a(h),groupOrder:M,renderOrder:h.renderOrder,z:m,group:g},i[e]=S):(S.id=h.id,S.object=h,S.geometry=d,S.material=v,S.materialVariant=a(h),S.groupOrder=M,S.renderOrder=h.renderOrder,S.z=m,S.group=g),e++,S}function l(h,d,v,M,m,g,S){S.reversedDepth===!0&&(m=-m);let C=o(h,d,v,M,m,g);v.transmission>0?n.push(C):v.transparent===!0?r.push(C):t.push(C)}function c(h,d,v,M,m,g){let S=o(h,d,v,M,m,g);v.transmission>0?n.unshift(S):v.transparent===!0?r.unshift(S):t.unshift(S)}function u(h,d){t.length>1&&t.sort(h||Ix),n.length>1&&n.sort(d||sd),r.length>1&&r.sort(d||sd)}function f(){for(let h=e,d=i.length;h<d;h++){let v=i[h];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function Px(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new ad,i.set(n,[a])):r>=s.length?(a=new ad,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Lx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new ke};break;case"SpotLight":t={position:new U,direction:new U,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Dx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Nx=0;function Fx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ux(i){let e=new Lx,t=Dx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new U,s=new ut,a=new ut;function o(c){let u=0,f=0,h=0,d=0,v=0,M=0,m=0,g=0,S=0,C=0,E=0,R=0,T=0,p=0,w=0,N=0;c.sort(Fx);for(let H=0,X=c.length;H<X;H++){let B=c[H],q=B.color,K=B.intensity,ie=B.distance,W=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===Pr?W=B.shadow.map.texture:W=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)u+=q.r*K,f+=q.g*K,h+=q.b*K;else if(B.isSunLight){let se=e.get(B);if(se.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let J=B.shadow,ne=t.get(B);ne.shadowIntensity=J.intensity,ne.shadowBias=J.bias,ne.shadowNormalBias=J.normalBias,ne.shadowRadius=J.radius,ne.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[v]=ne,n.sunShadowMap[v]=W;let _e=J.getViewportCount();for(let xe=0;xe<_e;xe++)n.sunShadowMatrix[M+xe]=J.getMatrix(xe),n.sunShadowCascade[M+xe]=J._cascadeData[xe];M+=_e,v++}n.sun[d]=se,d++}else if(B.isDirectionalLight){let se=e.get(B);if(se.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let J=B.shadow,ne=t.get(B);ne.shadowIntensity=J.intensity,ne.shadowBias=J.bias,ne.shadowNormalBias=J.normalBias,ne.shadowRadius=J.radius,ne.shadowMapSize=J.mapSize,n.directionalShadow[m]=ne,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=B.shadow.matrix,R++}n.directional[m]=se,m++}else if(B.isSpotLight){let se=e.get(B);se.position.setFromMatrixPosition(B.matrixWorld),se.color.copy(q).multiplyScalar(K),se.distance=ie,se.coneCos=Math.cos(B.angle),se.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),se.decay=B.decay,n.spot[S]=se;let J=B.shadow;if(B.map&&(n.spotLightMap[w]=B.map,w++,J.updateMatrices(B),B.castShadow&&N++),n.spotLightMatrix[S]=J.matrix,B.castShadow){let ne=t.get(B);ne.shadowIntensity=J.intensity,ne.shadowBias=J.bias,ne.shadowNormalBias=J.normalBias,ne.shadowRadius=J.radius,ne.shadowMapSize=J.mapSize,n.spotShadow[S]=ne,n.spotShadowMap[S]=W,p++}S++}else if(B.isRectAreaLight){let se=e.get(B);se.color.copy(q).multiplyScalar(K),se.halfWidth.set(B.width*.5,0,0),se.halfHeight.set(0,B.height*.5,0),n.rectArea[C]=se,C++}else if(B.isPointLight){let se=e.get(B);if(se.color.copy(B.color).multiplyScalar(B.intensity),se.distance=B.distance,se.decay=B.decay,B.castShadow){let J=B.shadow,ne=t.get(B);ne.shadowIntensity=J.intensity,ne.shadowBias=J.bias,ne.shadowNormalBias=J.normalBias,ne.shadowRadius=J.radius,ne.shadowMapSize=J.mapSize,ne.shadowCameraNear=J.camera.near,ne.shadowCameraFar=J.camera.far,n.pointShadow[g]=ne,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=B.shadow.matrix,T++}n.point[g]=se,g++}else if(B.isHemisphereLight){let se=e.get(B);se.skyColor.copy(B.color).multiplyScalar(K),se.groundColor.copy(B.groundColor).multiplyScalar(K),n.hemi[E]=se,E++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Fe.LTC_FLOAT_1,n.rectAreaLTC2=Fe.LTC_FLOAT_2):(n.rectAreaLTC1=Fe.LTC_HALF_1,n.rectAreaLTC2=Fe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let D=n.hash;(D.sunLength!==d||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==S||D.rectAreaLength!==C||D.hemiLength!==E||D.numSunShadows!==v||D.numDirectionalShadows!==R||D.numPointShadows!==T||D.numSpotShadows!==p||D.numSpotMaps!==w)&&(n.sun.length=d,n.directional.length=m,n.spot.length=S,n.rectArea.length=C,n.point.length=g,n.hemi.length=E,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+w-N,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=N,D.sunLength=d,D.directionalLength=m,D.pointLength=g,D.spotLength=S,D.rectAreaLength=C,D.hemiLength=E,D.numSunShadows=v,D.numDirectionalShadows=R,D.numPointShadows=T,D.numSpotShadows=p,D.numSpotMaps=w,n.version=Nx++)}function l(c,u){let f=0,h=0,d=0,v=0,M=0,m=0,g=u.matrixWorldInverse;for(let S=0,C=c.length;S<C;S++){let E=c[S];if(E.isSunLight){let R=n.sun[f];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(g),f++}else if(E.isDirectionalLight){let R=n.directional[h];R.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(g),h++}else if(E.isSpotLight){let R=n.spot[v];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(g),v++}else if(E.isRectAreaLight){let R=n.rectArea[M];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(g),a.identity(),s.copy(E.matrixWorld),s.premultiply(g),a.extractRotation(s),R.halfWidth.set(E.width*.5,0,0),R.halfHeight.set(0,E.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),M++}else if(E.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(g),d++}else if(E.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function od(i){let e=new Ux(i),t=[],n=[],r=[];function s(f){u.camera=f,t.length=0,n.length=0,r.length=0}function a(f){f.isLightProbeGrid?r.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function zx(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new od(i),e.set(r,[o])):s>=a.length?(o=new od(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ox=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bx=`uniform sampler2D shadow_pass;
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
}`,kx=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Vx=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],ld=new ut,Pa=new U,Lh=new U;function Gx(i,e,t){let n=new Ar,r=new $e,s=new $e,a=new vt,o=new Uo,l=new zo,c={},u=t.maxTextureSize,f={[Ki]:Bn,[Bn]:Ki,[Tn]:Tn},h=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:Ox,fragmentShader:Bx}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let v=new wn;v.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Gt(v,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wr;let g=this.type;this.render=function(T,p,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Qu&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wr);let N=i.getRenderTarget(),D=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),X=i.state;X.setBlending(qr),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let B=g!==this.type;B&&p.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(K=>K.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,K=T.length;q<K;q++){let ie=T[q],W=ie.shadow;if(W===void 0){nt("WebGLShadowMap:",ie,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);let se=W.getFrameExtents();r.multiply(se),s.copy(W.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/se.x),r.x=s.x*se.x,W.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/se.y),r.y=s.y*se.y,W.mapSize.y=s.y));let J=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=J,W.map===null||B===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Es){if(ie.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new mn(r.x,r.y,{format:Pr,type:kn,minFilter:sn,magFilter:sn,generateMipmaps:!1}),W.map.texture.name=ie.name+".shadowMap",W.map.depthTexture=new Ni(r.x,r.y,Fn),W.map.depthTexture.name=ie.name+".shadowMapDepth",W.map.depthTexture.format=Yi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=rn,W.map.depthTexture.magFilter=rn}else ie.isPointLight?(W.map=new Lr(r.x),W.map.depthTexture=new da(r.x,di)):(W.map=new mn(r.x,r.y),W.map.depthTexture=new Ni(r.x,r.y,di)),W.map.depthTexture.name=ie.name+".shadowMap",W.map.depthTexture.format=Yi,this.type===Wr?(W.map.depthTexture.compareFunction=J?ph:dh,W.map.depthTexture.minFilter=sn,W.map.depthTexture.magFilter=sn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=rn,W.map.depthTexture.magFilter=rn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==r.x||W.map.height!==r.y)&&W.map.setSize(r.x,r.y);let ne=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();ie.isPointLight!==!0&&W.updateMatrices(ie,w);let _e=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:w.layers;for(let xe=0;xe<ne;xe++){let je=W.getCamera(xe);if(ie.isPointLight){let le=W.camera,O=W.matrix,Pe=ie.distance||le.far;Pe!==le.far&&(le.far=Pe,le.updateProjectionMatrix()),Pa.setFromMatrixPosition(ie.matrixWorld),le.position.copy(Pa),Lh.copy(le.position),Lh.add(kx[xe]),le.up.copy(Vx[xe]),le.lookAt(Lh),le.updateMatrixWorld(),O.makeTranslation(-Pa.x,-Pa.y,-Pa.z),ld.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),W._frustum.setFromProjectionMatrix(ld,le.coordinateSystem,le.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,xe),i.clear();else{xe===0&&(i.setRenderTarget(W.map),i.clear());let le=W.getViewport(xe);a.set(s.x*le.x,s.y*le.y,s.x*le.z,s.y*le.w),X.viewport(a)}n=W.getFrustum(xe),E(p,w,je,ie,_e,this.type)}W.isPointLightShadow!==!0&&this.type===Es&&S(W,w),W.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(N,D,H)};function S(T,p){let w=e.update(M);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new mn(r.x,r.y,{format:Pr,type:kn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(p,null,w,h,M,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(p,null,w,d,M,null)}function C(T,p,w,N){let D=null,H=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(H!==void 0)D=H;else if(D=w.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let X=D.uuid,B=p.uuid,q=c[X];q===void 0&&(q={},c[X]=q);let K=q[B];K===void 0&&(K=D.clone(),q[B]=K,p.addEventListener("dispose",R)),D=K}if(D.visible=p.visible,D.wireframe=p.wireframe,N===Es?D.side=p.shadowSide!==null?p.shadowSide:p.side:D.side=p.shadowSide!==null?p.shadowSide:f[p.side],D.alphaMap=p.alphaMap,D.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,D.map=p.map,D.clipShadows=p.clipShadows,D.clippingPlanes=p.clippingPlanes,D.clipIntersection=p.clipIntersection,D.displacementMap=p.displacementMap,D.displacementScale=p.displacementScale,D.displacementBias=p.displacementBias,D.wireframeLinewidth=p.wireframeLinewidth,D.linewidth=p.linewidth,w.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let X=i.properties.get(D);X.light=w}return D}function E(T,p,w,N,D,H){if(T.visible===!1)return;if(T.layers.test(D)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&H===Es)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let q=e.update(T),K=T.material;if(Array.isArray(K)){let ie=q.groups;for(let W=0,se=ie.length;W<se;W++){let J=ie[W],ne=K[J.materialIndex];if(ne&&ne.visible){let _e=C(T,ne,N,H);T.onBeforeShadow(i,T,p,w,q,_e,J),i.renderBufferDirect(w,null,q,_e,T,J),T.onAfterShadow(i,T,p,w,q,_e,J)}}}else if(K.visible){let ie=C(T,K,N,H);T.onBeforeShadow(i,T,p,w,q,ie,null),i.renderBufferDirect(w,null,q,ie,T,null),T.onAfterShadow(i,T,p,w,q,ie,null)}}let B=T.children;for(let q=0,K=B.length;q<K;q++)E(B[q],p,w,N,D,H)}function R(T){T.target.removeEventListener("dispose",R);for(let w in c){let N=c[w],D=T.target.uuid;D in N&&(N[D].dispose(),delete N[D])}}}function Hx(i,e){function t(){let P=!1,I=new vt,de=null,be=new vt(0,0,0,0);return{setMask:function(ve){de!==ve&&!P&&(i.colorMask(ve,ve,ve,ve),de=ve)},setLocked:function(ve){P=ve},setClear:function(ve,Ce,qe,he,ct){ct===!0&&(ve*=he,Ce*=he,qe*=he),I.set(ve,Ce,qe,he),be.equals(I)===!1&&(i.clearColor(ve,Ce,qe,he),be.copy(I))},reset:function(){P=!1,de=null,be.set(-1,0,0,0)}}}function n(){let P=!1,I=!1,de=null,be=null,ve=null;return{setReversed:function(Ce){if(I!==Ce){let qe=e.get("EXT_clip_control");Ce?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),I=Ce;let he=ve;ve=null,this.setClear(he)}},getReversed:function(){return I},setTest:function(Ce){Ce?Ae(i.DEPTH_TEST):Ye(i.DEPTH_TEST)},setMask:function(Ce){de!==Ce&&!P&&(i.depthMask(Ce),de=Ce)},setFunc:function(Ce){if(I&&(Ce=Ff[Ce]),be!==Ce){switch(Ce){case bo:i.depthFunc(i.NEVER);break;case Mo:i.depthFunc(i.ALWAYS);break;case So:i.depthFunc(i.LESS);break;case vs:i.depthFunc(i.LEQUAL);break;case wo:i.depthFunc(i.EQUAL);break;case To:i.depthFunc(i.GEQUAL);break;case Ao:i.depthFunc(i.GREATER);break;case Eo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=Ce}},setLocked:function(Ce){P=Ce},setClear:function(Ce){ve!==Ce&&(ve=Ce,I&&(Ce=1-Ce),i.clearDepth(Ce))},reset:function(){P=!1,de=null,be=null,ve=null,I=!1}}}function r(){let P=!1,I=null,de=null,be=null,ve=null,Ce=null,qe=null,he=null,ct=null;return{setTest:function(We){P||(We?Ae(i.STENCIL_TEST):Ye(i.STENCIL_TEST))},setMask:function(We){I!==We&&!P&&(i.stencilMask(We),I=We)},setFunc:function(We,Ne,xt){(de!==We||be!==Ne||ve!==xt)&&(i.stencilFunc(We,Ne,xt),de=We,be=Ne,ve=xt)},setOp:function(We,Ne,xt){(Ce!==We||qe!==Ne||he!==xt)&&(i.stencilOp(We,Ne,xt),Ce=We,qe=Ne,he=xt)},setLocked:function(We){P=We},setClear:function(We){ct!==We&&(i.clearStencil(We),ct=We)},reset:function(){P=!1,I=null,de=null,be=null,ve=null,Ce=null,qe=null,he=null,ct=null}}}let s=new t,a=new n,o=new r,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,v=[],M=null,m=!1,g=null,S=null,C=null,E=null,R=null,T=null,p=null,w=new ke(0,0,0),N=0,D=!1,H=null,X=null,B=null,q=null,K=null,ie=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,se=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(J)[1]),W=se>=1):J.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),W=se>=2);let ne=null,_e={},xe=i.getParameter(i.SCISSOR_BOX),je=i.getParameter(i.VIEWPORT),le=new vt().fromArray(xe),O=new vt().fromArray(je);function Pe(P,I,de,be){let ve=new Uint8Array(4),Ce=i.createTexture();i.bindTexture(P,Ce),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<de;qe++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(I,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(I+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return Ce}let Ie={};Ie[i.TEXTURE_2D]=Pe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ie[i.TEXTURE_CUBE_MAP]=Pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[i.TEXTURE_2D_ARRAY]=Pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ie[i.TEXTURE_3D]=Pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ae(i.DEPTH_TEST),a.setFunc(vs),Xe(!1),Mt(Xc),Ae(i.CULL_FACE),Ze(qr);function Ae(P){u[P]!==!0&&(i.enable(P),u[P]=!0)}function Ye(P){u[P]!==!1&&(i.disable(P),u[P]=!1)}function Zt(P,I){return P===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===I&&h[i.READ_FRAMEBUFFER]===I?!1:(i.bindFramebuffer(i.FRAMEBUFFER,I),h[i.DRAW_FRAMEBUFFER]=I,h[i.READ_FRAMEBUFFER]=I,!0):h[P]===I?!1:(i.bindFramebuffer(P,I),h[P]=I,!0)}function Ve(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),h[P]||null}function Ue(P,I){let de=v,be=!1;if(P){de=d.get(I),de===void 0&&(de=[],d.set(I,de));let ve=P.textures;if(de.length!==ve.length||de[0]!==i.COLOR_ATTACHMENT0){for(let Ce=0,qe=ve.length;Ce<qe;Ce++)de[Ce]=i.COLOR_ATTACHMENT0+Ce;de.length=ve.length,be=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,be=!0);be&&i.drawBuffers(de)}function bt(P){return M!==P?(i.useProgram(P),M=P,!0):!1}let ot={[Xr]:i.FUNC_ADD,[tf]:i.FUNC_SUBTRACT,[nf]:i.FUNC_REVERSE_SUBTRACT};ot[rf]=i.MIN,ot[sf]=i.MAX;let Ke={[af]:i.ZERO,[of]:i.ONE,[lf]:i.SRC_COLOR,[Jc]:i.SRC_ALPHA,[pf]:i.SRC_ALPHA_SATURATE,[ff]:i.DST_COLOR,[hf]:i.DST_ALPHA,[cf]:i.ONE_MINUS_SRC_COLOR,[Kc]:i.ONE_MINUS_SRC_ALPHA,[df]:i.ONE_MINUS_DST_COLOR,[uf]:i.ONE_MINUS_DST_ALPHA,[mf]:i.CONSTANT_COLOR,[gf]:i.ONE_MINUS_CONSTANT_COLOR,[vf]:i.CONSTANT_ALPHA,[xf]:i.ONE_MINUS_CONSTANT_ALPHA};function Ze(P,I,de,be,ve,Ce,qe,he,ct,We){if(P===qr){m===!0&&(Ye(i.BLEND),m=!1);return}if(m===!1&&(Ae(i.BLEND),m=!0),P!==ef){if(P!==g||We!==D){if((S!==Xr||R!==Xr)&&(i.blendEquation(i.FUNC_ADD),S=Xr,R=Xr),We)switch(P){case Rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mi:i.blendFunc(i.ONE,i.ONE);break;case Yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ht("WebGLState: Invalid blending: ",P);break}else switch(P){case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yc:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zc:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",P);break}C=null,E=null,T=null,p=null,w.set(0,0,0),N=0,g=P,D=We}return}ve=ve||I,Ce=Ce||de,qe=qe||be,(I!==S||ve!==R)&&(i.blendEquationSeparate(ot[I],ot[ve]),S=I,R=ve),(de!==C||be!==E||Ce!==T||qe!==p)&&(i.blendFuncSeparate(Ke[de],Ke[be],Ke[Ce],Ke[qe]),C=de,E=be,T=Ce,p=qe),(he.equals(w)===!1||ct!==N)&&(i.blendColor(he.r,he.g,he.b,ct),w.copy(he),N=ct),g=P,D=!1}function qt(P,I){P.side===Tn?Ye(i.CULL_FACE):Ae(i.CULL_FACE);let de=P.side===Bn;I&&(de=!de),Xe(de),P.blending===Rs&&P.transparent===!1?Ze(qr):Ze(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),s.setMask(P.colorWrite);let be=P.stencilWrite;o.setTest(be),be&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ot(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Ae(i.SAMPLE_ALPHA_TO_COVERAGE):Ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(P){H!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),H=P)}function Mt(P){P!==$u?(Ae(i.CULL_FACE),P!==X&&(P===Xc?i.cullFace(i.BACK):P===ju?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ye(i.CULL_FACE),X=P}function Lt(P){P!==B&&(W&&i.lineWidth(P),B=P)}function Ot(P,I,de){P?(Ae(i.POLYGON_OFFSET_FILL),(q!==I||K!==de)&&(q=I,K=de,a.getReversed()&&(I=-I,de=-de),i.polygonOffset(I,de))):Ye(i.POLYGON_OFFSET_FILL)}function tn(P){P?Ae(i.SCISSOR_TEST):Ye(i.SCISSOR_TEST)}function ln(P){P===void 0&&(P=i.TEXTURE0+ie-1),ne!==P&&(i.activeTexture(P),ne=P)}function V(P,I,de){de===void 0&&(ne===null?de=i.TEXTURE0+ie-1:de=ne);let be=_e[de];be===void 0&&(be={type:void 0,texture:void 0},_e[de]=be),(be.type!==P||be.texture!==I)&&(ne!==de&&(i.activeTexture(de),ne=de),i.bindTexture(P,I||Ie[P]),be.type=P,be.texture=I)}function cn(){let P=_e[ne];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Et(){try{i.compressedTexImage2D(...arguments)}catch(P){ht("WebGLState:",P)}}function Wt(){try{i.compressedTexImage3D(...arguments)}catch(P){ht("WebGLState:",P)}}function Re(){try{i.texSubImage2D(...arguments)}catch(P){ht("WebGLState:",P)}}function G(){try{i.texSubImage3D(...arguments)}catch(P){ht("WebGLState:",P)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(P){ht("WebGLState:",P)}}function ge(){try{i.compressedTexSubImage3D(...arguments)}catch(P){ht("WebGLState:",P)}}function b(){try{i.texStorage2D(...arguments)}catch(P){ht("WebGLState:",P)}}function x(){try{i.texStorage3D(...arguments)}catch(P){ht("WebGLState:",P)}}function L(){try{i.texImage2D(...arguments)}catch(P){ht("WebGLState:",P)}}function ee(){try{i.texImage3D(...arguments)}catch(P){ht("WebGLState:",P)}}function j(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function ue(P,I){f[P]!==I&&(i.pixelStorei(P,I),f[P]=I)}function fe(P){le.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),le.copy(P))}function Q(P){O.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),O.copy(P))}function re(P,I){let de=c.get(I);de===void 0&&(de=new WeakMap,c.set(I,de));let be=de.get(P);be===void 0&&(be=i.getUniformBlockIndex(I,P.name),i.uniformBlockBinding(I,be,be),de.set(P,be))}function ye(P,I,de){let ve=c.get(I).get(P);l[ve]!==de&&(i.bindBufferBase(i.UNIFORM_BUFFER,ve,de),l[ve]=de)}function Le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},ne=null,_e={},h={},l={},d=new WeakMap,v=[],M=null,m=!1,g=null,S=null,C=null,E=null,R=null,T=null,p=null,w=new ke(0,0,0),N=0,D=!1,H=null,X=null,B=null,q=null,K=null,le.set(0,0,i.canvas.width,i.canvas.height),O.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Ae,disable:Ye,bindFramebuffer:Zt,getBoundFramebuffer:Ve,drawBuffers:Ue,useProgram:bt,setBlending:Ze,setMaterial:qt,setFlipSided:Xe,setCullFace:Mt,setLineWidth:Lt,setPolygonOffset:Ot,setScissorTest:tn,activeTexture:ln,bindTexture:V,unbindTexture:cn,compressedTexImage2D:Et,compressedTexImage3D:Wt,texImage2D:L,texImage3D:ee,pixelStorei:ue,getParameter:j,updateUBOMapping:re,uniformBlockBinding:ye,texStorage2D:b,texStorage3D:x,texSubImage2D:Re,texSubImage3D:G,compressedTexSubImage2D:Y,compressedTexSubImage3D:ge,scissor:fe,viewport:Q,reset:Le}}function Wx(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $e,u=new WeakMap,f=new Set,h,d=new WeakMap,v=new Set,M=new FinalizationRegistry(b=>v.delete(b)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,x){return m?new OffscreenCanvas(b,x):ys("canvas")}function S(b,x,L){let ee=1,j=ge(b);if((j.width>L||j.height>L)&&(ee=L/Math.max(j.width,j.height)),ee<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let ue=Math.floor(ee*j.width),fe=Math.floor(ee*j.height);h===void 0&&(h=g(ue,fe));let Q=x?g(ue,fe):h;return Q.width=ue,Q.height=fe,Q.getContext("2d").drawImage(b,0,0,ue,fe),nt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ue+"x"+fe+")."),Q}else return"data"in b&&nt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),b;return b}function C(b){return b.type===Fn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function E(b){i.generateMipmap(b)}function R(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(b,x,L,ee,j,ue=!1){if(b!==null){if(i[b]!==void 0)return i[b];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let fe;ee&&(fe=e.get("EXT_texture_norm16"),fe||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=x;if(x===i.RED&&(L===i.FLOAT&&(Q=i.R32F),L===i.HALF_FLOAT&&(Q=i.R16F),L===i.UNSIGNED_BYTE&&(Q=i.R8),L===i.UNSIGNED_SHORT&&fe&&(Q=fe.R16_EXT),L===i.SHORT&&fe&&(Q=fe.R16_SNORM_EXT)),x===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(Q=i.R8UI),L===i.UNSIGNED_SHORT&&(Q=i.R16UI),L===i.UNSIGNED_INT&&(Q=i.R32UI),L===i.BYTE&&(Q=i.R8I),L===i.SHORT&&(Q=i.R16I),L===i.INT&&(Q=i.R32I)),x===i.RG&&(L===i.FLOAT&&(Q=i.RG32F),L===i.HALF_FLOAT&&(Q=i.RG16F),L===i.UNSIGNED_BYTE&&(Q=i.RG8),L===i.UNSIGNED_SHORT&&fe&&(Q=fe.RG16_EXT),L===i.SHORT&&fe&&(Q=fe.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(Q=i.RG8UI),L===i.UNSIGNED_SHORT&&(Q=i.RG16UI),L===i.UNSIGNED_INT&&(Q=i.RG32UI),L===i.BYTE&&(Q=i.RG8I),L===i.SHORT&&(Q=i.RG16I),L===i.INT&&(Q=i.RG32I)),x===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),L===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),L===i.UNSIGNED_INT&&(Q=i.RGB32UI),L===i.BYTE&&(Q=i.RGB8I),L===i.SHORT&&(Q=i.RGB16I),L===i.INT&&(Q=i.RGB32I)),x===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),L===i.UNSIGNED_INT&&(Q=i.RGBA32UI),L===i.BYTE&&(Q=i.RGBA8I),L===i.SHORT&&(Q=i.RGBA16I),L===i.INT&&(Q=i.RGBA32I)),x===i.RGB&&(L===i.UNSIGNED_SHORT&&fe&&(Q=fe.RGB16_EXT),L===i.SHORT&&fe&&(Q=fe.RGB16_SNORM_EXT),L===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),L===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),x===i.RGBA){let re=ue?ia:zt.getTransfer(j);L===i.FLOAT&&(Q=i.RGBA32F),L===i.HALF_FLOAT&&(Q=i.RGBA16F),L===i.UNSIGNED_BYTE&&(Q=re===Jt?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT&&fe&&(Q=fe.RGBA16_EXT),L===i.SHORT&&fe&&(Q=fe.RGBA16_SNORM_EXT),L===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function p(b,x){let L;return b?x===null||x===di||x===Yr?L=i.DEPTH24_STENCIL8:x===Fn?L=i.DEPTH32F_STENCIL8:x===Cs&&(L=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===di||x===Yr?L=i.DEPTH_COMPONENT24:x===Fn?L=i.DEPTH_COMPONENT32F:x===Cs&&(L=i.DEPTH_COMPONENT16),L}function w(b,x){return C(b)===!0||b.isFramebufferTexture&&b.minFilter!==rn&&b.minFilter!==sn?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function N(b){let x=new WeakRef(b);n.get(b).__ref=x,v.add(x),M.register(b,x,x)}function D(b){let x=n.get(b).__ref;x!==void 0&&(v.delete(x),M.unregister(x))}function H(b){B(b.target)}function X(b){q(b.target)}function B(b){b.removeEventListener("dispose",H),D(b),ie(b),b.isVideoTexture&&u.delete(b),b.isHTMLTexture&&f.delete(b)}function q(b){b.removeEventListener("dispose",X),D(b),se(b)}function K(){for(let b of v){let x=b.deref();x!==void 0&&(x.isRenderTarget===!0?q(x):B(x))}v.clear(),f.clear()}function ie(b){let x=n.get(b);if(x.__webglInit===void 0)return;let L=b.source,ee=d.get(L);if(ee){let j=ee[x.__cacheKey];j.usedTimes--,j.usedTimes===0&&W(b),Object.keys(ee).length===0&&d.delete(L)}n.remove(b)}function W(b){let x=n.get(b);i.deleteTexture(x.__webglTexture);let L=b.source,ee=d.get(L);delete ee[x.__cacheKey],a.memory.textures--}function se(b){let x=n.get(b);x.__depthDisposeCallback&&x.__depthDisposeCallback();let L=b.depthTexture;if(L&&L.renderTarget===b&&B(L),b.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(x.__webglFramebuffer[j]))for(let ue=0;ue<x.__webglFramebuffer[j].length;ue++)i.deleteFramebuffer(x.__webglFramebuffer[j][ue]);else i.deleteFramebuffer(x.__webglFramebuffer[j]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[j])}else{if(Array.isArray(x.__webglFramebuffer))for(let j=0;j<x.__webglFramebuffer.length;j++)i.deleteFramebuffer(x.__webglFramebuffer[j]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let j=0;j<x.__webglColorRenderbuffer.length;j++)x.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[j]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let ee=b.textures;for(let j=0,ue=ee.length;j<ue;j++){let fe=n.get(ee[j]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),a.memory.textures--),n.remove(ee[j])}n.remove(b)}let J=0;function ne(){J=0}function _e(){return J}function xe(b){J=b}function je(){let b=J;return b>=r.maxTextures&&nt("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+r.maxTextures),J+=1,b}function le(b){let x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.mipmapsAutoUpdate),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function O(b,x){let L=n.get(b);if(b.isVideoTexture&&G(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&L.__version!==b.version){let ee=b.image;if(ee===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ze(L,b,x);return}}else b.isExternalTexture&&(L.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+x)}function Pe(b,x){let L=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&L.__version!==b.version){Ze(L,b,x);return}else b.isExternalTexture&&(L.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+x)}function Ie(b,x){let L=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&L.__version!==b.version){Ze(L,b,x);return}t.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+x)}function Ae(b,x){let L=n.get(b);if(b.version>0&&L.__version!==b.version){qt(L,b,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+x)}let Ye={[xs]:i.REPEAT,[Xi]:i.CLAMP_TO_EDGE,[Ro]:i.MIRRORED_REPEAT},Zt={[rn]:i.NEAREST,[jo]:i.NEAREST_MIPMAP_NEAREST,[ah]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[Mf]:i.LINEAR_MIPMAP_NEAREST,[fi]:i.LINEAR_MIPMAP_LINEAR},Ve={[Af]:i.NEVER,[mh]:i.ALWAYS,[Ef]:i.LESS,[dh]:i.LEQUAL,[Rf]:i.EQUAL,[ph]:i.GEQUAL,[Cf]:i.GREATER,[If]:i.NOTEQUAL};function Ue(b,x){let L=x.magFilter,ee=x.minFilter;if(x.type===Fn&&x.format!==Yi&&x.format!==$i&&e.has("OES_texture_float_linear")===!1&&((L!==rn||ee!==rn&&ee!==jo)&&bi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),L=rn,ee=ee!==rn&&ee!==sn&&x.mipmaps.length>0?jo:rn),i.texParameteri(b,i.TEXTURE_WRAP_S,Ye[x.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,Ye[x.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,Ye[x.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,Zt[L]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,Zt[ee]),x.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,Ve[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===rn||x.minFilter!==ah&&x.minFilter!==fi||x.type===Fn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function bt(b,x){let L=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",H),N(x));let ee=x.source,j=d.get(ee);j===void 0&&(j={},d.set(ee,j));let ue=le(x);if(ue!==b.__cacheKey){j[ue]===void 0&&(j[ue]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,L=!0),j[ue].usedTimes++;let fe=j[b.__cacheKey];fe!==void 0&&(j[b.__cacheKey].usedTimes--,fe.usedTimes===0&&W(x)),b.__cacheKey=ue,b.__webglTexture=j[ue].texture}return L}function ot(b,x,L){return Math.floor(Math.floor(b/L)/x)}function Ke(b,x,L,ee){let ue=b.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,L,ee,x.data);else{ue.sort((Le,P)=>Le.start-P.start);let fe=0;for(let Le=1;Le<ue.length;Le++){let P=ue[fe],I=ue[Le],de=P.start+P.count,be=ot(I.start,x.width,4),ve=ot(P.start,x.width,4);I.start<=de+1&&be===ve&&ot(I.start+I.count-1,x.width,4)===be?P.count=Math.max(P.count,I.start+I.count-P.start):(++fe,ue[fe]=I)}ue.length=fe+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),re=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Le=0,P=ue.length;Le<P;Le++){let I=ue[Le],de=Math.floor(I.start/4),be=Math.ceil(I.count/4),ve=de%x.width,Ce=Math.floor(de/x.width),qe=be,he=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(i.TEXTURE_2D,0,ve,Ce,qe,he,L,ee,x.data)}b.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function Ze(b,x,L){let ee=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ee=i.TEXTURE_3D);let j=bt(b,x),ue=x.source;t.bindTexture(ee,b.__webglTexture,i.TEXTURE0+L);let fe=n.get(ue);if(ue.version!==fe.__version||j===!0){if(t.activeTexture(i.TEXTURE0+L),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let he=zt.getPrimaries(zt.workingColorSpace),ct=x.colorSpace===xr?null:zt.getPrimaries(x.colorSpace),We=x.colorSpace===xr||he===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let re=S(x.image,!1,r.maxTextureSize);re=Y(x,re);let ye=s.convert(x.format,x.colorSpace),Le=s.convert(x.type),P=T(x.internalFormat,ye,Le,x.normalized,x.colorSpace,x.isVideoTexture);Ue(ee,x);let I,de=x.mipmaps,be=x.isVideoTexture!==!0,ve=fe.__version===void 0||j===!0,Ce=ue.dataReady,qe=w(x,re);if(x.isDepthTexture)P=p(x.format===$i,x.type),ve&&(be?t.texStorage2D(i.TEXTURE_2D,1,P,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,P,re.width,re.height,0,ye,Le,null));else if(x.isDataTexture)if(de.length>0){be&&ve&&t.texStorage2D(i.TEXTURE_2D,qe,P,de[0].width,de[0].height);for(let he=0,ct=de.length;he<ct;he++)I=de[he],be?Ce&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,I.width,I.height,ye,Le,I.data):t.texImage2D(i.TEXTURE_2D,he,P,I.width,I.height,0,ye,Le,I.data);x.generateMipmaps=!1}else be?(ve&&t.texStorage2D(i.TEXTURE_2D,qe,P,re.width,re.height),Ce&&Ke(x,re,ye,Le)):t.texImage2D(i.TEXTURE_2D,0,P,re.width,re.height,0,ye,Le,re.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){be&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,P,de[0].width,de[0].height,re.depth);for(let he=0,ct=de.length;he<ct;he++)if(I=de[he],x.format!==ti)if(ye!==null)if(be){if(Ce)if(x.layerUpdates.size>0){let We=Th(I.width,I.height,x.format,x.type);for(let Ne of x.layerUpdates){let xt=I.data.subarray(Ne*We/I.data.BYTES_PER_ELEMENT,(Ne+1)*We/I.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,Ne,I.width,I.height,1,ye,xt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,I.width,I.height,re.depth,ye,I.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,P,I.width,I.height,re.depth,0,I.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,I.width,I.height,re.depth,ye,Le,I.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,P,I.width,I.height,re.depth,0,ye,Le,I.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{be&&ve&&t.texStorage2D(i.TEXTURE_2D,qe,P,de[0].width,de[0].height);for(let he=0,ct=de.length;he<ct;he++)I=de[he],x.format!==ti?ye!==null?be?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,I.width,I.height,ye,I.data):t.compressedTexImage2D(i.TEXTURE_2D,he,P,I.width,I.height,0,I.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Ce&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,I.width,I.height,ye,Le,I.data):t.texImage2D(i.TEXTURE_2D,he,P,I.width,I.height,0,ye,Le,I.data)}else if(x.isDataArrayTexture)if(be){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,P,re.width,re.height,re.depth),Ce)if(x.layerUpdates.size>0){let he=Th(re.width,re.height,x.format,x.type);for(let ct of x.layerUpdates){let We=re.data.subarray(ct*he/re.data.BYTES_PER_ELEMENT,(ct+1)*he/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,re.width,re.height,1,ye,Le,We)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ye,Le,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,P,re.width,re.height,re.depth,0,ye,Le,re.data);else if(x.isData3DTexture)be?(ve&&t.texStorage3D(i.TEXTURE_3D,qe,P,re.width,re.height,re.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ye,Le,re.data)):t.texImage3D(i.TEXTURE_3D,0,P,re.width,re.height,re.depth,0,ye,Le,re.data);else if(x.isFramebufferTexture){if(ve)if(be)t.texStorage2D(i.TEXTURE_2D,qe,P,re.width,re.height);else{let he=re.width,ct=re.height;for(let We=0;We<qe;We++)t.texImage2D(i.TEXTURE_2D,We,P,he,ct,0,ye,Le,null),he>>=1,ct>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let he=i.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),re.hasAttribute("drawable")||re.setAttribute("drawable",""),re.parentNode!==he){he.appendChild(re),f.add(x),he.onpaint=xt=>{let Bt=xt.changedElements;for(let Jn of f)Bt.includes(Jn.image)&&(Jn.needsUpdate=!0)},he.requestPaint();return}let ct;try{ct=he.getElementImageDefaultSize(re)}catch(xt){if(xt.name!=="InvalidStateError")throw xt;he.requestPaint();return}let We=Math.ceil(ct.width),Ne=Math.ceil(ct.height);if(We===0||Ne===0)return;(ve||b.__width!==We||b.__height!==Ne)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,We,Ne,0,i.RGBA,i.UNSIGNED_BYTE,null),b.__width=We,b.__height=Ne),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,re,{width:We,height:Ne}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(de.length>0){if(be&&ve){let he=ge(de[0]);t.texStorage2D(i.TEXTURE_2D,qe,P,he.width,he.height)}for(let he=0,ct=de.length;he<ct;he++)I=de[he],be?Ce&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,ye,Le,I):t.texImage2D(i.TEXTURE_2D,he,P,ye,Le,I);x.generateMipmaps=!1}else if(be){if(ve){let he=ge(re);t.texStorage2D(i.TEXTURE_2D,qe,P,he.width,he.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Le,re)}else t.texImage2D(i.TEXTURE_2D,0,P,ye,Le,re);C(x)&&x.mipmapsAutoUpdate===!0&&E(ee),fe.__version=ue.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function qt(b,x,L){if(x.image.length!==6)return;let ee=bt(b,x),j=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+L);let ue=n.get(j);if(j.version!==ue.__version||ee===!0){t.activeTexture(i.TEXTURE0+L);let fe=zt.getPrimaries(zt.workingColorSpace),Q=x.colorSpace===xr?null:zt.getPrimaries(x.colorSpace),re=x.colorSpace===xr||fe===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let ye=x.isCompressedTexture||x.image[0].isCompressedTexture,Le=x.image[0]&&x.image[0].isDataTexture,P=[];for(let Ne=0;Ne<6;Ne++)!ye&&!Le?P[Ne]=S(x.image[Ne],!0,r.maxCubemapSize):P[Ne]=Le?x.image[Ne].image:x.image[Ne],P[Ne]=Y(x,P[Ne]);let I=P[0],de=s.convert(x.format,x.colorSpace),be=s.convert(x.type),ve=T(x.internalFormat,de,be,x.normalized,x.colorSpace),Ce=x.isVideoTexture!==!0,qe=ue.__version===void 0||ee===!0,he=j.dataReady,ct=w(x,I);Ue(i.TEXTURE_CUBE_MAP,x);let We;if(x.isDepthTexture){if(ve=p(x.format===$i,x.type),qe)if(Ce)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ve,I.width,I.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,ve,I.width,I.height,0,de,be,null)}else if(ye){Ce&&qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,ve,I.width,I.height);for(let Ne=0;Ne<6;Ne++){We=P[Ne].mipmaps;for(let xt=0;xt<We.length;xt++){let Bt=We[xt];x.format!==ti?de!==null?Ce?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,xt,0,0,Bt.width,Bt.height,de,Bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,xt,ve,Bt.width,Bt.height,0,Bt.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,xt,0,0,Bt.width,Bt.height,de,be,Bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,xt,ve,Bt.width,Bt.height,0,de,be,Bt.data)}}}else{if(We=x.mipmaps,Ce&&qe){We.length>0&&ct++;let Ne=ge(P[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,ve,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(Le){Ce?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,P[Ne].width,P[Ne].height,de,be,P[Ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,ve,P[Ne].width,P[Ne].height,0,de,be,P[Ne].data);for(let xt=0;xt<We.length;xt++){let Jn=We[xt].image[Ne].image;Ce?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,xt+1,0,0,Jn.width,Jn.height,de,be,Jn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,xt+1,ve,Jn.width,Jn.height,0,de,be,Jn.data)}}else{Ce?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,de,be,P[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,ve,de,be,P[Ne]);for(let xt=0;xt<We.length;xt++){let Bt=We[xt];Ce?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,xt+1,0,0,de,be,Bt.image[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,xt+1,ve,de,be,Bt.image[Ne])}}}C(x)&&x.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),ue.__version=j.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function Xe(b,x,L,ee,j,ue){let fe=s.convert(L.format,L.colorSpace),Q=s.convert(L.type),re=T(L.internalFormat,fe,Q,L.normalized,L.colorSpace),ye=n.get(x),Le=n.get(L);if(Le.__renderTarget=x,!ye.__hasExternalTextures){let P=Math.max(1,x.width>>ue),I=Math.max(1,x.height>>ue);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,ue,re,P,I,x.depth,0,fe,Q,null):t.texImage2D(j,ue,re,P,I,0,fe,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),Re(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,j,Le.__webglTexture,0,Wt(x)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,j,Le.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(b,x,L){if(i.bindRenderbuffer(i.RENDERBUFFER,b),x.depthBuffer){let ee=x.depthTexture,j=ee&&ee.isDepthTexture?ee.type:null,ue=p(x.stencilBuffer,j),fe=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Re(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt(x),ue,x.width,x.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt(x),ue,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ue,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,b)}else{let ee=x.textures;for(let j=0;j<ee.length;j++){let ue=ee[j],fe=s.convert(ue.format,ue.colorSpace),Q=s.convert(ue.type),re=T(ue.internalFormat,fe,Q,ue.normalized,ue.colorSpace);Re(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt(x),re,x.width,x.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt(x),re,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,re,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(b,x,L){let ee=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(x.depthTexture);j.__renderTarget=x;let ue=ee?x.depthTexture.image[0]:x.depthTexture.image;(!j.__webglTexture||ue.width!==x.width||ue.height!==x.height)&&(ue.width=x.width,ue.height=x.height,x.depthTexture.needsUpdate=!0),ee?Ae(x.depthTexture,0):O(x.depthTexture,0);let fe=j.__webglTexture,Q=Wt(x),re=ee?i.TEXTURE_CUBE_MAP_POSITIVE_X+L:i.TEXTURE_2D,ye=x.depthTexture.format===$i?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Yi)Re(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,re,fe,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ye,re,fe,0);else if(x.depthTexture.format===$i)Re(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,re,fe,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ye,re,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ot(b){let x=n.get(b),L=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){let ee=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ee){let j=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ee.removeEventListener("dispose",j)};ee.addEventListener("dispose",j),x.__depthDisposeCallback=j}x.__boundDepthTexture=ee}if(b.depthTexture&&!x.__autoAllocateDepthBuffer)if(L)for(let ee=0;ee<6;ee++)Lt(x.__webglFramebuffer[ee],b,ee);else b.texture.mipmaps.length>0?Lt(x.__webglFramebuffer[0],b,0):Lt(x.__webglFramebuffer,b,0);else if(L){x.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[ee]),x.__webglDepthbuffer[ee]===void 0)x.__webglDepthbuffer[ee]=i.createRenderbuffer(),Mt(x.__webglDepthbuffer[ee],b,!1);else{let j=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=x.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ue)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Mt(x.__webglDepthbuffer,b,!1);else{let j=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function tn(b,x,L){let ee=n.get(b);x!==void 0&&Xe(ee.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&Ot(b)}function ln(b){let x=b.texture,L=n.get(b),ee=n.get(x);b.addEventListener("dispose",X),N(b);let j=b.textures,ue=b.isWebGLCubeRenderTarget===!0,fe=j.length>1;if(fe||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=x.version,a.memory.textures++),ue){L.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(x.mipmaps.length>0){L.__webglFramebuffer[Q]=[];for(let re=0;re<x.mipmaps.length;re++)L.__webglFramebuffer[Q][re]=i.createFramebuffer()}else L.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(x.mipmaps.length>0){L.__webglFramebuffer=[];for(let Q=0;Q<x.mipmaps.length;Q++)L.__webglFramebuffer[Q]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(fe)for(let Q=0,re=j.length;Q<re;Q++){let ye=n.get(j[Q]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&Re(b)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let Q=0;Q<j.length;Q++){let re=j[Q];L.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[Q]);let ye=s.convert(re.format,re.colorSpace),Le=s.convert(re.type),P=T(re.internalFormat,ye,Le,re.normalized,re.colorSpace,b.isXRRenderTarget===!0),I=Wt(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,I,P,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,L.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),Mt(L.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),Ue(i.TEXTURE_CUBE_MAP,x);for(let Q=0;Q<6;Q++)if(x.mipmaps.length>0)for(let re=0;re<x.mipmaps.length;re++)Xe(L.__webglFramebuffer[Q][re],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,re);else Xe(L.__webglFramebuffer[Q],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);C(x)?E(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let Q=0,re=j.length;Q<re;Q++){let ye=j[Q],Le=n.get(ye),P=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(P=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,Le.__webglTexture),Ue(P,ye),Xe(L.__webglFramebuffer,b,ye,i.COLOR_ATTACHMENT0+Q,P,0),C(ye)&&E(P)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Q=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,ee.__webglTexture),Ue(Q,x),x.mipmaps.length>0)for(let re=0;re<x.mipmaps.length;re++)Xe(L.__webglFramebuffer[re],b,x,i.COLOR_ATTACHMENT0,Q,re);else Xe(L.__webglFramebuffer,b,x,i.COLOR_ATTACHMENT0,Q,0);C(x)?E(Q):x.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&Ot(b)}function V(b){let x=b.textures;for(let L=0,ee=x.length;L<ee;L++){let j=x[L];if(C(j)&&j.mipmapsAutoUpdate===!0){let ue=R(b),fe=n.get(j).__webglTexture;t.bindTexture(ue,fe),E(ue),t.unbindTexture()}}}let cn=[];function Et(b){if(b.samples>0){if(Re(b)===!1){let x=b.textures,L=b.width,ee=b.height,j=i.COLOR_BUFFER_BIT,ue=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(b),Q=x.length>1;if(Q)for(let ye=0;ye<x.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let ye=0;ye<x.length;ye++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ye]);let Le=n.get(x[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Le,0)}i.blitFramebuffer(0,0,L,ee,0,0,L,ee,j,i.NEAREST),l===!0&&(cn.length=0,cn.push(i.COLOR_ATTACHMENT0+ye),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&cn.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,cn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let ye=0;ye<x.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ye]);let Le=n.get(x[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,Le,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){let x=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Wt(b){return Math.min(r.maxSamples,b.samples)}function Re(b){let x=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function G(b){let x=a.render.frame;u.get(b)!==x&&(u.set(b,x),b.update())}function Y(b,x){let L=b.colorSpace,ee=b.format,j=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||L!==wr&&L!==xr&&(zt.getTransfer(L)===Jt?(ee!==ti||j!==ei)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",L)),x}function ge(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=je,this.resetTextureUnits=ne,this.getTextureUnits=_e,this.setTextureUnits=xe,this.setTexture2D=O,this.setTexture2DArray=Pe,this.setTexture3D=Ie,this.setTextureCube=Ae,this.rebindTextures=tn,this.setupRenderTarget=ln,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=Xe,this.useMultisampledRTT=Re,this.dispose=K}function qx(i,e){function t(n,r=xr){let s,a=zt.getTransfer(r);if(n===ei)return i.UNSIGNED_BYTE;if(n===el)return i.UNSIGNED_SHORT_4_4_4_4;if(n===tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ch)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===oh)return i.BYTE;if(n===lh)return i.SHORT;if(n===Cs)return i.UNSIGNED_SHORT;if(n===Qo)return i.INT;if(n===di)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===kn)return i.HALF_FLOAT;if(n===uh)return i.ALPHA;if(n===fh)return i.RGB;if(n===ti)return i.RGBA;if(n===Yi)return i.DEPTH_COMPONENT;if(n===$i)return i.DEPTH_STENCIL;if(n===nl)return i.RED;if(n===il)return i.RED_INTEGER;if(n===Pr)return i.RG;if(n===rl)return i.RG_INTEGER;if(n===sl)return i.RGBA_INTEGER;if(n===wa||n===Ta||n===Aa||n===Ea)if(a===Jt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===wa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ea)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===wa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ta)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Aa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ea)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===al||n===ol||n===ll||n===cl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===al)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ol)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ll)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hl||n===ul||n===fl||n===dl||n===pl||n===Ra||n===ml)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===hl||n===ul)return a===Jt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===fl)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===dl)return s.COMPRESSED_R11_EAC;if(n===pl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Ra)return s.COMPRESSED_RG11_EAC;if(n===ml)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gl||n===vl||n===xl||n===_l||n===yl||n===bl||n===Ml||n===Sl||n===wl||n===Tl||n===Al||n===El||n===Rl||n===Cl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===gl)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vl)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xl)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_l)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yl)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bl)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ml)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sl)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wl)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tl)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Al)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===El)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rl)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cl)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Il||n===Pl||n===Ll)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Il)return a===Jt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ll)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dl||n===Nl||n===Ca||n===Fl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Dl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Nl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Xx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yx=`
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

}`,kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new en({vertexShader:Xx,fragmentShader:Yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Gt(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vh=class extends Zi{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,v=null,M=typeof XRWebGLBinding<"u",m=new kh,g={},S=t.getContextAttributes(),C=null,E=null,R=[],T=[],p=new $e,w=null,N=null,D=new zn;D.viewport=new vt;let H=new zn;H.viewport=new vt;let X=[D,H],B=new Ko,q=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(le){let O=R[le];return O===void 0&&(O=new Ss,R[le]=O),O.getTargetRaySpace()},this.getControllerGrip=function(le){let O=R[le];return O===void 0&&(O=new Ss,R[le]=O),O.getGripSpace()},this.getHand=function(le){let O=R[le];return O===void 0&&(O=new Ss,R[le]=O),O.getHandSpace()};function ie(le){let O=T.indexOf(le.inputSource);if(O===-1)return;let Pe=R[O];Pe!==void 0&&(Pe.update(le.inputSource,le.frame,c||a),Pe.dispatchEvent({type:le.type,data:le.inputSource}))}function W(){r.removeEventListener("select",ie),r.removeEventListener("selectstart",ie),r.removeEventListener("selectend",ie),r.removeEventListener("squeeze",ie),r.removeEventListener("squeezestart",ie),r.removeEventListener("squeezeend",ie),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",se);for(let le=0;le<R.length;le++){let O=T[le];O!==null&&(T[le]=null,R[le].disconnect(O))}q=null,K=null,m.reset();for(let le in g)delete g[le];if(e.setRenderTarget(C),d=null,h=null,f=null,r=null,E=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(p.width,p.height,!1),N!==null){let le=N.camera;le.fov=N.fov,le.zoom=N.zoom,le.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){s=le,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){o=le,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(le){c=le},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(le){if(r=le,r!==null){if(C=e.getRenderTarget(),r.addEventListener("select",ie),r.addEventListener("selectstart",ie),r.addEventListener("selectend",ie),r.addEventListener("squeeze",ie),r.addEventListener("squeezestart",ie),r.addEventListener("squeezeend",ie),r.addEventListener("end",W),r.addEventListener("inputsourceschange",se),S.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(p),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,Ie=null,Ae=null;S.depth&&(Ae=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=S.stencil?$i:Yi,Ie=S.stencil?Yr:di);let Ye={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(Ye),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),E=new mn(h.textureWidth,h.textureHeight,{format:ti,type:ei,depthTexture:new Ni(h.textureWidth,h.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Pe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Pe),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new mn(d.framebufferWidth,d.framebufferHeight,{format:ti,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),je.setContext(r),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(le){for(let O=0;O<le.removed.length;O++){let Pe=le.removed[O],Ie=T.indexOf(Pe);Ie>=0&&(T[Ie]=null,R[Ie].disconnect(Pe))}for(let O=0;O<le.added.length;O++){let Pe=le.added[O],Ie=T.indexOf(Pe);if(Ie===-1){for(let Ye=0;Ye<R.length;Ye++)if(Ye>=T.length){T.push(Pe),Ie=Ye;break}else if(T[Ye]===null){T[Ye]=Pe,Ie=Ye;break}if(Ie===-1)break}let Ae=R[Ie];Ae&&Ae.connect(Pe)}}function J(le,O){O===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(O.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(r===null)return;let O=le.near,Pe=le.far;m.texture!==null&&(m.depthNear>0&&(O=m.depthNear),m.depthFar>0&&(Pe=m.depthFar)),B.near=H.near=D.near=O,B.far=H.far=D.far=Pe,(q!==B.near||K!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),q=B.near,K=B.far),B.layers.mask=le.layers.mask|6,D.layers.mask=B.layers.mask&-5,H.layers.mask=B.layers.mask&-3;let Ie=le.parent,Ae=B.cameras;J(B,Ie);for(let Ye=0;Ye<Ae.length;Ye++)J(Ae[Ye],Ie);B.projectionMatrix.copy(D.projectionMatrix),B.projectionMatrixInverse.copy(D.projectionMatrixInverse),N===null&&le.isPerspectiveCamera&&(N={camera:le,fov:le.fov,zoom:le.zoom}),ne(le,B,Ie)};function ne(le,O,Pe){Pe===null?le.matrix.copy(O.matrixWorld):(le.matrix.copy(Pe.matrixWorld),le.matrix.invert(),le.matrix.multiply(O.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(O.projectionMatrix),le.projectionMatrixInverse.copy(O.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=Vr*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(le){l=le,h!==null&&(h.fixedFoveation=le),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=le)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(le){return g[le]};let _e=null;function xe(le,O){if(u=O.getViewerPose(c||a),v=O,u!==null){let Pe=u.views;d!==null&&(e.setRenderTargetFramebuffer(E,d.framebuffer),e.setRenderTarget(E));let Ie=!1;Pe.length!==B.cameras.length&&(B.cameras.length=0,Ie=!0);for(let Ve=0;Ve<Pe.length;Ve++){let Ue=Pe[Ve],bt=null;if(d!==null)bt=d.getViewport(Ue);else{let Ke=f.getViewSubImage(h,Ue);bt=Ke.viewport,Ve===0&&(e.setRenderTargetTextures(E,Ke.colorTexture,Ke.depthStencilTexture),e.setRenderTarget(E))}let ot=X[Ve];ot===void 0&&(ot=new zn,ot.layers.enable(Ve),ot.viewport=new vt,X[Ve]=ot),ot.matrix.fromArray(Ue.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(Ue.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(bt.x,bt.y,bt.width,bt.height),Ve===0&&(B.matrix.copy(ot.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Ie===!0&&B.cameras.push(ot)}let Ae=r.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let Ve=f.getDepthInformation(Pe[0]);Ve&&Ve.isValid&&Ve.texture&&m.init(Ve,r.renderState)}if(Ae&&Ae.includes("camera-access")&&M){e.state.unbindTexture(),f=n.getBinding();for(let Ve=0;Ve<Pe.length;Ve++){let Ue=Pe[Ve].camera;if(Ue){let bt=g[Ue];bt||(bt=new pa,g[Ue]=bt);let ot=f.getCameraImage(Ue);bt.sourceTexture=ot}}}}for(let Pe=0;Pe<R.length;Pe++){let Ie=T[Pe],Ae=R[Pe];Ie!==null&&Ae!==void 0&&Ae.update(Ie,O,c||a)}_e&&_e(le,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),v=null}let je=new cd;je.setAnimationLoop(xe),this.setAnimationLoop=function(le){_e=le},this.dispose=function(){}}},Zx=new ut,_d=new mt;_d.set(-1,0,0,0,1,0,0,0,1);function Jx(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Mh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,S,C,E){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),f(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,E)):g.isMeshMatcapMaterial?(s(m,g),v(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),M(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,S,C):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Bn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Bn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let S=e.get(g),C=S.envMap,E=S.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(Zx.makeRotationFromEuler(E)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(_d),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,S,C){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=C*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,S){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Bn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,g){g.matcap&&(m.matcap.value=g.matcap)}function M(m,g){let S=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Kx(i,e,t,n){let r={},s={};function a(S,C){let E=C.program;n.uniformBlockBinding(S,E,r[S.id])}function o(S,C){let E=r[S.id];E===void 0&&(v(S),E=l(S),r[S.id]=E,S.addEventListener("dispose",m));let R=C.program;n.updateUBOMapping(S,R);let T=e.render.frame;s[S.id]!==T&&(c(S),s[S.id]=T)}function l(S){let C=i.createBuffer(),E=S.__size,R=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,E,R),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(S){let C=r[S.id],E=S.uniforms,R=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let T=0,p=E.length;T<p;T++){let w=E[T];if(Array.isArray(w))for(let N=0,D=w.length;N<D;N++)u(w[N],T,N,R);else u(w,T,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,C,E,R){if(h(S,C,E,R)===!0){let T=S.__offset,p=S.value;if(Array.isArray(p)){let w=0;for(let N=0;N<p.length;N++){let D=p[N],H=M(D,!0);f(D,S.__data,w),w+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,S.__data)}}function f(S,C,E){typeof S=="number"||typeof S=="boolean"?C[E]=S:S.isMatrix3?(C[E]=S.elements[0],C[E+1]=S.elements[1],C[E+2]=S.elements[2],C[E+3]=0,C[E+4]=S.elements[3],C[E+5]=S.elements[4],C[E+6]=S.elements[5],C[E+7]=0,C[E+8]=S.elements[6],C[E+9]=S.elements[7],C[E+10]=S.elements[8],C[E+11]=0):ArrayBuffer.isView(S)?C.set(S.subarray(0,C.length-E),E):S.toArray(C,E)}function h(S,C,E,R){let T=S.value,p=C+"_"+E;if(Array.isArray(T)){R[p]===void 0&&(R[p]=[]);let w=R[p],N=!1;for(let D=0;D<T.length;D++)d(T[D],w,D)===!0&&(N=!0);return N}return d(T,R,p)}function d(S,C,E){if(C[E]===void 0)return typeof S=="number"||typeof S=="boolean"?C[E]=S:ArrayBuffer.isView(S)?C[E]=S.slice():C[E]=S.clone(),!0;{let R=C[E];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return C[E]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(R.equals(S)===!1)return R.copy(S),!0}}return!1}function v(S){let C=S.uniforms,E=0,R=16;for(let p=0,w=C.length;p<w;p++){let N=Array.isArray(C[p])?C[p]:[C[p]];for(let D=0,H=N.length;D<H;D++){let X=N[D],B=Array.isArray(X.value)?X.value:[X.value],q=Array.isArray(C[p])||Array.isArray(X.value),K=E;for(let W=0,se=B.length;W<se;W++){let J=B[W],ne=M(J,q),_e=E%R,xe=_e%ne.boundary,je=_e+xe;E+=xe,je!==0&&R-je<ne.storage&&(E+=R-je),W===0&&(K=E),E+=ne.storage}let ie=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new ie((E-K)/Float32Array.BYTES_PER_ELEMENT),X.__offset=K}}let T=E%R;return T>0&&(E+=R-T),S.__size=E,S.__cache={},this}function M(S,C){let E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=16,E.storage=48):S.isMatrix4?(E.boundary=16,E.storage=64):S.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(E.boundary=16,E.storage=S.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",S),C===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(S){let C=S.target;C.removeEventListener("dispose",m),i.deleteBuffer(r[C.id]),delete r[C.id],delete s[C.id]}function g(){for(let S in r)i.deleteBuffer(r[S]);r={},s={}}return{bind:a,update:o,dispose:g}}var $x=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ji=null;function jx(){return ji===null&&(ji=new ci($x,16,16,Pr,kn),ji.name="DFG_LUT",ji.minFilter=sn,ji.magFilter=sn,ji.wrapS=Xi,ji.wrapT=Xi,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}var Vl=class{constructor(e={}){let{canvas:t=Lf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=ei}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let M=d,m=new Set([sl,rl,il]),g=new Set([ei,di,Cs,Yr,el,tl]),S=new Uint32Array(4),C=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,T=null,p=[],w=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,H=!1,X=null,B=null,q=null,K=null;this._outputColorSpace=Nn;let ie=0,W=0,se=null,J=-1,ne=null,_e=new vt,xe=new vt,je=null,le=new ke(0),O=0,Pe=t.width,Ie=t.height,Ae=1,Ye=null,Zt=null,Ve=new vt(0,0,Pe,Ie),Ue=new vt(0,0,Pe,Ie),bt=!1,ot=new Ar,Ke=new Do,Ze=!1,qt=!1,Xe=new ut,Mt=new U,Lt=new vt,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tn=!1;function ln(){return se===null?Ae:1}let V=n;function cn(y,F){return t.getContext(y,F)}let Et,Wt,Re,G,Y,ge,b,x,L,ee,j,ue,fe,Q,re,ye,Le,P,I,de,be,ve,Ce;try{let y={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),V===null){let F="webgl2";if(V=cn(F,y),V===null)throw cn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(y){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),ht("WebGLRenderer: "+y.message),y}function qe(){Et=new cv(V),Et.init(),be=new qx(V,Et),Wt=new jg(V,Et,e,be),Re=new Hx(V,Et),Wt.reversedDepthBuffer&&h&&Re.buffers.depth.setReversed(!0),B=V.createFramebuffer(),q=V.createFramebuffer(),K=V.createFramebuffer(),G=new fv(V),Y=new Cx,ge=new Wx(V,Et,Re,Y,Wt,be,G),b=new lv(D),x=new um(V),ve=new Kg(V,x),L=new hv(V,x,G,ve),ee=new pv(V,L,x,ve,G),P=new dv(V,Wt,ge),re=new Qg(Y),j=new Rx(D,b,Et,Wt,ve,re),ue=new Jx(D,Y),fe=new Px,Q=new zx(Et),Le=new Jg(D,b,Re,ee,v,l),ye=new Gx(D,ee,Wt),Ce=new Kx(V,G,Wt,Re),I=new $g(V,Et,G),de=new uv(V,Et,G),G.programs=j.programs,D.capabilities=Wt,D.extensions=Et,D.properties=Y,D.renderLists=fe,D.shadowMap=ye,D.state=Re,D.info=G}M!==ei&&(N=new gv(M,t.width,t.height,o,r,s));let he=new Vh(D,V);this.xr=he,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let y=Et.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Et.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(y){y===void 0||y===Ae||(Ae=y,this.setSize(Pe,Ie,!1))},this.getSize=function(y){return y.set(Pe,Ie)},this.setSize=function(y,F,$=!0){if(he.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}Pe=y,Ie=F,t.width=Math.floor(y*Ae),t.height=Math.floor(F*Ae),$===!0&&(t.style.width=y+"px",t.style.height=F+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,y,F)},this.getDrawingBufferSize=function(y){return y.set(Pe*Ae,Ie*Ae).floor()},this.setDrawingBufferSize=function(y,F,$){Pe=y,Ie=F,Ae=$,t.width=Math.floor(y*$),t.height=Math.floor(F*$),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,y,F)},this.setEffects=function(y){if(M===ei){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let F=0;F<y.length;F++)if(y[F].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(_e)},this.getViewport=function(y){return y.copy(Ve)},this.setViewport=function(y,F,$,k){y.isVector4?Ve.set(y.x,y.y,y.z,y.w):Ve.set(y,F,$,k),Re.viewport(_e.copy(Ve).multiplyScalar(ln()).round())},this.getScissor=function(y){return y.copy(Ue)},this.setScissor=function(y,F,$,k){y.isVector4?Ue.set(y.x,y.y,y.z,y.w):Ue.set(y,F,$,k),Re.scissor(xe.copy(Ue).multiplyScalar(ln()).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(y){Re.setScissorTest(bt=y)},this.setOpaqueSort=function(y){Ye=y},this.setTransparentSort=function(y){Zt=y},this.getClearColor=function(y){return y.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(y=!0,F=!0,$=!0){let k=0;if(y){let Z=!1;if(se!==null){let we=se.texture.format;Z=m.has(we)}if(Z){let we=se.texture.type,ze=g.has(we),Te=Le.getClearColor(),De=Le.getClearAlpha(),Qe=Te.r,lt=Te.g,Rt=Te.b;ze?(S[0]=Qe,S[1]=lt,S[2]=Rt,S[3]=De,V.clearBufferuiv(V.COLOR,0,S)):(C[0]=Qe,C[1]=lt,C[2]=Rt,C[3]=De,V.clearBufferiv(V.COLOR,0,C))}else k|=V.COLOR_BUFFER_BIT}F&&(k|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(k|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&V.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),X=y},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),N!==null&&N.dispose(),Le.dispose(),fe.dispose(),Q.dispose(),ge.dispose(),Y.dispose(),b.dispose(),ee.dispose(),L.dispose(),ve.dispose(),Ce.dispose(),j.dispose(),he.dispose(),he.removeEventListener("sessionstart",ks),he.removeEventListener("sessionend",es),Kn.stop()};function ct(y){y.preventDefault(),vh("WebGLRenderer: Context Lost."),H=!0}function We(){vh("WebGLRenderer: Context Restored."),H=!1;let y=G.autoReset,F=ye.enabled,$=ye.autoUpdate,k=ye.needsUpdate,Z=ye.type;qe(),G.autoReset=y,ye.enabled=F,ye.autoUpdate=$,ye.needsUpdate=k,ye.type=Z}function Ne(y){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function xt(y){let F=y.target;F.removeEventListener("dispose",xt),Bt(F)}function Bt(y){Jn(y),Y.remove(y)}function Jn(y){let F=Y.get(y).programs;F!==void 0&&(F.forEach(function($){j.releaseProgram($)}),(y.isShaderMaterial||y.isNodeMaterial)&&j.releaseShaderCache(y))}this.renderBufferDirect=function(y,F,$,k,Z,we){F===null&&(F=Ot);let ze=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Te=Hs(y,F,$,k,Z);Re.setMaterial(k,ze);let De=$.index,Qe=1;if(k.wireframe===!0){if(De=L.getWireframeAttribute($),De===void 0)return;Qe=2}let lt=$.drawRange,Rt=$.attributes.position,pe=lt.start*Qe,gt=(lt.start+lt.count)*Qe;we!==null&&(pe=Math.max(pe,we.start*Qe),gt=Math.min(gt,(we.start+we.count)*Qe)),De!==null?(pe=Math.max(pe,0),gt=Math.min(gt,De.count)):Rt!=null&&(pe=Math.max(pe,0),gt=Math.min(gt,Rt.count));let yt=gt-pe;if(yt<0||yt===1/0)return;ve.setup(Z,k,Te,$,De);let Dt,Vt=I;if(De!==null&&(Dt=x.get(De),Vt=de,Vt.setIndex(Dt)),Z.isMesh)k.wireframe===!0?(Re.setLineWidth(k.wireframeLinewidth*ln()),Vt.setMode(V.LINES)):Vt.setMode(V.TRIANGLES);else if(Z.isLine){let Pn=k.linewidth;Pn===void 0&&(Pn=1),Re.setLineWidth(Pn*ln()),Z.isLineSegments?Vt.setMode(V.LINES):Z.isLineLoop?Vt.setMode(V.LINE_LOOP):Vt.setMode(V.LINE_STRIP)}else Z.isPoints?Vt.setMode(V.POINTS):Z.isSprite&&Vt.setMode(V.TRIANGLES);if(Z.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))Vt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Pn=Z._multiDrawStarts,Se=Z._multiDrawCounts,Ln=Z._multiDrawCount,Nt=De?x.get(De).bytesPerElement:1,ir=Y.get(k).currentProgram.getUniforms();for(let _n=0;_n<Ln;_n++)ir.setValue(V,"_gl_DrawID",_n),Vt.render(Pn[_n]/Nt,Se[_n])}else if(Z.isInstancedMesh)Vt.renderInstances(pe,yt,Z.count);else if($.isInstancedBufferGeometry){let Pn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Se=Math.min($.instanceCount,Pn);Vt.renderInstances(pe,yt,Se)}else Vt.render(pe,yt)};function Va(y,F,$,k){X!==null&&y.isNodeMaterial&&X.setObject(k,y),Ze===!0&&re.setState(y,$,!1),y.transparent===!0&&y.side===Tn&&y.forceSinglePass===!1?(y.side=Bn,y.needsUpdate=!0,tr(y,F,k),y.side=Ki,y.needsUpdate=!0,tr(y,F,k),y.side=Tn):tr(y,F,k)}this.compile=function(y,F,$=null){$===null&&($=y),X!==null&&X.renderStart(y,F,$),T=Q.get($),T.init(F),w.push(T),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(F.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),y!==$&&y.traverseVisible(function(Z){Z.isLight&&Z.layers.test(F.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),T.setupLights(),X!==null&&X.updateLights(T.state.lightsArray),qt=this.localClippingEnabled,Ze=re.init(this.clippingPlanes,qt),Ze===!0&&re.setGlobalState(this.clippingPlanes,F),X!==null&&ye.render(T.state.shadowsArray,$,F);let k=new Set;return y.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let we=Z.material;if(we)if(Array.isArray(we))for(let ze=0;ze<we.length;ze++){let Te=we[ze];Va(Te,$,F,Z),k.add(Te)}else Va(we,$,F,Z),k.add(we)}),T=w.pop(),X!==null&&X.renderEnd(),k},this.compileAsync=function(y,F,$=null){let k=this.compile(y,F,$);return new Promise(Z=>{function we(){if(k.forEach(function(ze){let De=Y.get(ze).currentProgram;(De===void 0||De.isReady())&&k.delete(ze)}),k.size===0){Z(y);return}setTimeout(we,10)}Et.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Ga=null;function gi(y){Ga&&Ga(y)}function ks(){Kn.stop()}function es(){Kn.start()}let Kn=new cd;Kn.setAnimationLoop(gi),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(y){Ga=y,he.setAnimationLoop(y),y===null?Kn.stop():Kn.start()},he.addEventListener("sessionstart",ks),he.addEventListener("sessionend",es),this.render=function(y,F){if(F!==void 0&&F.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;X!==null&&X.renderStart(y,F);let $=he.enabled===!0&&he.isPresenting===!0,k=N!==null&&(se===null||$)&&N.begin(D,se);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(F),F=he.getCamera()),y.isScene===!0&&y.onBeforeRender(D,y,F,se),T=Q.get(y,w.length),T.init(F),T.state.textureUnits=ge.getTextureUnits(),w.push(T),Xe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Ke.setFromArrayCamera(F):ot.setFromProjectionMatrix(Xe,yi,F.reversedDepth),qt=this.localClippingEnabled,Ze=re.init(this.clippingPlanes,qt),R=fe.get(y,p.length),R.init(),p.push(R),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let ze=D.xr.getDepthSensingMesh();ze!==null&&dn(ze,F,-1/0,D.sortObjects)}dn(y,F,0,D.sortObjects),R.finish(),X!==null&&X.updateLights(T.state.lightsArray),D.sortObjects===!0&&R.sort(Ye,Zt),tn=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,tn&&Le.addToRenderList(R,y),this.info.autoReset===!0&&this.info.reset(),Ze===!0&&re.beginShadows();let Z=T.state.shadowsArray;if(ye.render(Z,y,F),Ze===!0&&re.endShadows(),(k&&N.hasRenderPass())===!1){let ze=R.opaque,Te=R.transmissive;if(T.setupLights(),F.isArrayCamera){let De=F.cameras;if(Te.length>0)for(let Qe=0,lt=De.length;Qe<lt;Qe++){let Rt=De[Qe];ki(ze,Te,y,Rt)}tn&&Le.render(y);for(let Qe=0,lt=De.length;Qe<lt;Qe++){let Rt=De[Qe];ac(R,y,Rt,Rt.viewport)}}else Te.length>0&&ki(ze,Te,y,F),tn&&Le.render(y),ac(R,y,F)}se!==null&&W===0&&(ge.updateMultisampleRenderTarget(se),ge.updateRenderTargetMipmap(se)),k&&N.end(D),y.isScene===!0&&y.onAfterRender(D,y,F),ve.resetDefaultState(),J=-1,ne=null,w.pop(),w.length>0?(T=w[w.length-1],ge.setTextureUnits(T.state.textureUnits),Ze===!0&&re.setGlobalState(D.clippingPlanes,T.state.camera)):T=null,p.pop(),p.length>0?R=p[p.length-1]:R=null,X!==null&&X.renderEnd()};function dn(y,F,$,k){if(y.visible===!1)return;if(y.layers.test(F.layers)){if(y.isGroup)$=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(F);else if(y.isLight)T.pushLight(y),y.castShadow&&T.pushShadow(y);else if(y.isSprite){let ze=F.isArrayCamera?Ke:ot;if(!y.frustumCulled||y.intersectsFrustum(ze)){k&&Lt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Xe);let Te=ee.update(y),De=y.material;De.visible&&R.push(y,Te,De,$,Lt.z,null,F)}}else if(y.isMesh||y.isLine||y.isPoints){let ze=F.isArrayCamera?Ke:ot;if(!y.frustumCulled||y.intersectsFrustum(ze)){let Te=ee.update(y),De=y.material;if(k&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Lt.copy(y.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Lt.copy(Te.boundingSphere.center)),Lt.applyMatrix4(y.matrixWorld).applyMatrix4(Xe)),Array.isArray(De)){let Qe=Te.groups;for(let lt=0,Rt=Qe.length;lt<Rt;lt++){let pe=Qe[lt],gt=De[pe.materialIndex];gt&&gt.visible&&R.push(y,Te,gt,$,Lt.z,pe,F)}}else De.visible&&R.push(y,Te,De,$,Lt.z,null,F)}}}let we=y.children;for(let ze=0,Te=we.length;ze<Te;ze++)dn(we[ze],F,$,k)}function ac(y,F,$,k){let{opaque:Z,transmissive:we,transparent:ze}=y;T.setupLightsView($),Ze===!0&&re.setGlobalState(D.clippingPlanes,$),k&&Re.viewport(_e.copy(k)),Z.length>0&&Xn(Z,F,$),we.length>0&&Xn(we,F,$),ze.length>0&&Xn(ze,F,$),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function ki(y,F,$,k){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[k.id]===void 0){let pe=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[k.id]=new mn(1,1,{generateMipmaps:!0,type:pe?kn:ei,minFilter:fi,samples:Math.max(4,Wt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:zt.workingColorSpace})}let we=T.state.transmissionRenderTarget[k.id],ze=k.viewport||_e;we.setSize(ze.z*D.transmissionResolutionScale,ze.w*D.transmissionResolutionScale);let Te=D.getRenderTarget(),De=D.getActiveCubeFace(),Qe=D.getActiveMipmapLevel();D.setRenderTarget(we),D.getClearColor(le),O=D.getClearAlpha(),O<1&&D.setClearColor(16777215,.5),D.clear(),tn&&Le.render($);let lt=D.toneMapping;D.toneMapping=Si;let Rt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),T.setupLightsView(k),Ze===!0&&re.setGlobalState(D.clippingPlanes,k),Xn(y,$,k),ge.updateMultisampleRenderTarget(we),ge.updateRenderTargetMipmap(we),Et.has("WEBGL_multisampled_render_to_texture")===!1){let pe=!1;for(let gt=0,yt=F.length;gt<yt;gt++){let Dt=F[gt],{object:Vt,geometry:Pn,material:Se,group:Ln}=Dt;if(Se.side===Tn&&Vt.layers.test(k.layers)){let Nt=Se.side;Se.side=Bn,Se.needsUpdate=!0,Vs(Vt,$,k,Pn,Se,Ln),Se.side=Nt,Se.needsUpdate=!0,pe=!0}}pe===!0&&(ge.updateMultisampleRenderTarget(we),ge.updateRenderTargetMipmap(we))}D.setRenderTarget(Te,De,Qe),D.setClearColor(le,O),Rt!==void 0&&(k.viewport=Rt),D.toneMapping=lt}function Xn(y,F,$){let k=F.isScene===!0?F.overrideMaterial:null;for(let Z=0,we=y.length;Z<we;Z++){let ze=y[Z],{object:Te,geometry:De,group:Qe}=ze,lt=ze.material;lt.allowOverride===!0&&k!==null&&(lt=k),Te.layers.test($.layers)&&Vs(Te,F,$,De,lt,Qe)}}function Vs(y,F,$,k,Z,we){X!==null&&Z.isNodeMaterial&&X.setObject(y,Z),y.onBeforeRender(D,F,$,k,Z,we),y.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),Z.onBeforeRender(D,F,$,k,y,we),Z.transparent===!0&&Z.side===Tn&&Z.forceSinglePass===!1?(Z.side=Bn,Z.needsUpdate=!0,D.renderBufferDirect($,F,k,Z,y,we),Z.side=Ki,Z.needsUpdate=!0,D.renderBufferDirect($,F,k,Z,y,we),Z.side=Tn):D.renderBufferDirect($,F,k,Z,y,we),y.onAfterRender(D,F,$,k,Z,we)}function Gs(y){let F=0;for(let $ of y)$.texture!==null&&F++;return F}function tr(y,F,$){F.isScene!==!0&&(F=Ot);let k=Y.get(y),Z=T.state.lights,we=T.state.shadowsArray,ze=Z.state.version,Te=j.getParameters(y,Z.state,we,F,$,T.state.lightProbeGridArray),De=j.getProgramCacheKey(Te),Qe=k.programs;k.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?F.environment:null,k.fog=F.fog;let lt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;k.envMap=b.get(y.envMap||k.environment,lt),k.envMapRotation=k.environment!==null&&y.envMap===null?F.environmentRotation:y.envMapRotation,Qe===void 0&&(y.addEventListener("dispose",xt),Qe=new Map,k.programs=Qe,k.programVariants=new Map);let Rt=Qe.get(De);if(Rt!==void 0){if(k.currentProgram===Rt&&k.lightsStateVersion===ze)return oe(y,Te),Rt}else Te.uniforms=j.getUniforms(y),X!==null&&y.isNodeMaterial&&X.build(y,$,Te),y.onBeforeCompile(Te,D),Rt=j.acquireProgram(Te,De),Qe.set(De,Rt),k.uniforms=Te.uniforms;let pe=k.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(pe.clippingPlanes=re.uniform),oe(y,Te),k.needsLights=it(y),k.lightsStateVersion=ze,k.needsLights&&(pe.ambientLightColor.value=Z.state.ambient,pe.sunLights.value=Z.state.sun,pe.sunLightShadows.value=Z.state.sunShadow,pe.directionalLights.value=Z.state.directional,pe.directionalLightShadows.value=Z.state.directionalShadow,pe.spotLights.value=Z.state.spot,pe.spotLightShadows.value=Z.state.spotShadow,pe.rectAreaLights.value=Z.state.rectArea,pe.ltc_1.value=Z.state.rectAreaLTC1,pe.ltc_2.value=Z.state.rectAreaLTC2,pe.pointLights.value=Z.state.point,pe.pointLightShadows.value=Z.state.pointShadow,pe.hemisphereLights.value=Z.state.hemi,pe.sunShadowMatrix.value=Z.state.sunShadowMatrix,pe.sunShadowCascade.value=Z.state.sunShadowCascade,pe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,pe.spotLightMatrix.value=Z.state.spotLightMatrix,pe.spotLightMap.value=Z.state.spotLightMap,pe.pointShadowMatrix.value=Z.state.pointShadowMatrix),k.numLightProbeGrids=Gs(T.state.lightProbeGridArray),k.currentProgram=Rt,k.uniformsList=null,Rt}function cu(y,F,$,k,Z){let we=Y.get(y),ze=we.currentProgram.id+","+k+","+Z,Te=we.programVariants.get(ze);return Te===void 0?(Te=tr(y,F,$),we.programVariants.set(ze,Te)):(we.currentProgram=Te,we.uniformsList=null,we.outputColorSpace=k,we.toneMapping=Z),Te}function nr(y){if(y.uniformsList===null){let F=y.currentProgram.getUniforms();y.uniformsList=Is.seqWithValue(F.seq,y.uniforms)}return y.uniformsList}function oe(y,F){let $=Y.get(y);$.outputColorSpace=F.outputColorSpace,$.batching=F.batching,$.batchingColor=F.batchingColor,$.instancing=F.instancing,$.instancingColor=F.instancingColor,$.instancingMorph=F.instancingMorph,$.skinning=F.skinning,$.morphTargets=F.morphTargets,$.morphNormals=F.morphNormals,$.morphColors=F.morphColors,$.morphTargetsCount=F.morphTargetsCount,$.numClippingPlanes=F.numClippingPlanes,$.numIntersection=F.numClipIntersection,$.vertexAlphas=F.vertexAlphas,$.vertexTangents=F.vertexTangents,$.toneMapping=F.toneMapping}function Hs(y,F,$,k,Z){F.isScene!==!0&&(F=Ot),ge.resetTextureUnits();let we=F.fog,ze=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?F.environment:null,Te=se===null?D.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:zt.workingColorSpace,De=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Qe=b.get(k.envMap||ze,De),lt=k.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Rt=!!$.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),pe=!!$.morphAttributes.position,gt=!!$.morphAttributes.normal,yt=!!$.morphAttributes.color,Dt=Si;k.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Dt=D.toneMapping);let Vt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Pn=Vt!==void 0?Vt.length:0,Se=Y.get(k),Ln=T.state.lights;if(Ze===!0&&(qt===!0||y!==ne)){let $t=y===ne&&k.id===J;re.setState(k,y,$t)}let Nt=!1,ir=!1;k.version===Se.__version?Se.needsLights&&Se.lightsStateVersion!==Ln.state.version||Z.isBatchedMesh&&Se.batching===!1||!Z.isBatchedMesh&&Se.batching===!0||Z.isBatchedMesh&&Se.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Se.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Se.instancing===!1||!Z.isInstancedMesh&&Se.instancing===!0||Z.isSkinnedMesh&&Se.skinning===!1||!Z.isSkinnedMesh&&Se.skinning===!0||Z.isInstancedMesh&&Se.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Se.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Se.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Se.instancingMorph===!1&&Z.morphTexture!==null||Se.envMap!==Qe||k.fog===!0&&Se.fog!==we||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==re.numPlanes||Se.numIntersection!==re.numIntersection)||Se.vertexAlphas!==lt||Se.vertexTangents!==Rt||Se.morphTargets!==pe||Se.morphNormals!==gt||Se.morphColors!==yt||Se.morphTargetsCount!==Pn||Se.numLightProbeGrids!==Gs(T.state.lightProbeGridArray)?Nt=!0:(Se.outputColorSpace!==Te||Se.toneMapping!==Dt)&&(ir=!0):(Nt=!0,Se.__version=k.version);let _n=Se.currentProgram;(Nt===!0||ir===!0)&&(_n=ir===!0?cu(k,F,Z,Te,Dt):tr(k,F,Z),X&&k.isNodeMaterial&&X.onUpdateProgram(k,_n,Se));let rr=!1,Vi=!1,Ti=!1,ft=_n.getUniforms(),yn=Se.uniforms;if(Re.useProgram(_n.program)&&(rr=!0,Vi=!0,Ti=!0),k.id!==J&&(J=k.id,Vi=!0),rr||ne!==y){Re.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ft.setValue(V,"projectionMatrix",y.projectionMatrix),ft.setValue(V,"viewMatrix",y.matrixWorldInverse);let pn=ft.map.cameraPosition;pn!==void 0&&pn.setValue(V,Mt.setFromMatrixPosition(y.matrixWorld)),Wt.logarithmicDepthBuffer&&ft.setValue(V,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&ft.setValue(V,"isOrthographic",y.isOrthographicCamera===!0),ne!==y&&(ne=y,Vi=!0,Ti=!0)}if(Se.needsLights&&(Ln.state.sunShadowMap.length>0&&ft.setValue(V,"sunShadowMap",Ln.state.sunShadowMap,ge),Ln.state.directionalShadowMap.length>0&&ft.setValue(V,"directionalShadowMap",Ln.state.directionalShadowMap,ge),Ln.state.spotShadowMap.length>0&&ft.setValue(V,"spotShadowMap",Ln.state.spotShadowMap,ge),Ln.state.pointShadowMap.length>0&&ft.setValue(V,"pointShadowMap",Ln.state.pointShadowMap,ge)),Z.isSkinnedMesh){ft.setOptional(V,Z,"bindMatrix"),ft.setOptional(V,Z,"bindMatrixInverse");let $t=Z.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),ft.setValue(V,"boneTexture",$t.boneTexture,ge))}Z.isBatchedMesh&&(ft.setOptional(V,Z,"batchingTexture"),ft.setValue(V,"batchingTexture",Z._matricesTexture,ge),ft.setOptional(V,Z,"batchingIdTexture"),ft.setValue(V,"batchingIdTexture",Z._indirectTexture,ge),ft.setOptional(V,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ft.setValue(V,"batchingColorTexture",Z._colorsTexture,ge));let Yn=$.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&P.update(Z,$,_n),(Vi||Se.receiveShadow!==Z.receiveShadow)&&(Se.receiveShadow=Z.receiveShadow,ft.setValue(V,"receiveShadow",Z.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&F.environment!==null&&(yn.envMapIntensity.value=F.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=jx()),Vi){if(ft.setValue(V,"toneMappingExposure",D.toneMappingExposure),Se.needsLights&&_t(yn,Ti),we&&k.fog===!0&&ue.refreshFogUniforms(yn,we),ue.refreshMaterialUniforms(yn,k,Ae,Ie,T.state.transmissionRenderTarget[y.id]),Se.needsLights&&Se.numLightProbeGrids>0){let $t=E,pn=0;for(let ii of T.state.lightProbeGridArray)ii.texture!==null&&($t.textures[pn]=ii.texture,$t.min[pn]=ii.boundingBox.min,$t.max[pn]=ii.boundingBox.max,$t.resolution[pn]=ii.resolution,$t.intensity[pn]=ii.intensity,pn++);for(let ii in $t)$t[ii].length=pn;yn.probesSH.value=$t.textures,yn.probesMin.value=$t.min,yn.probesMax.value=$t.max,yn.probesResolution.value=$t.resolution,yn.probesIntensity.value=$t.intensity}Is.upload(V,nr(Se),yn,ge)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Is.upload(V,nr(Se),yn,ge),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&ft.setValue(V,"center",Z.center),ft.setValue(V,"modelViewMatrix",Z.modelViewMatrix),ft.setValue(V,"normalMatrix",Z.normalMatrix),ft.setValue(V,"modelMatrix",Z.matrixWorld),k.uniformsGroups!==void 0){let $t=k.uniformsGroups;for(let pn=0,ii=$t.length;pn<ii;pn++){let Ws=$t[pn];Ce.update(Ws,_n),Ce.bind(Ws,_n)}}return _n}function _t(y,F){y.ambientLightColor.needsUpdate=F,y.sunLights.needsUpdate=F,y.sunLightShadows.needsUpdate=F,y.directionalLights.needsUpdate=F,y.directionalLightShadows.needsUpdate=F,y.pointLights.needsUpdate=F,y.pointLightShadows.needsUpdate=F,y.spotLights.needsUpdate=F,y.spotLightShadows.needsUpdate=F,y.rectAreaLights.needsUpdate=F,y.hemisphereLights.needsUpdate=F}function it(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(y,F,$){let k=Y.get(y);k.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Y.get(y.texture).__webglTexture=F,Y.get(y.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:$,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,F){let $=Y.get(y);$.__webglFramebuffer=F,$.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(y,F=0,$=0){se=y,ie=F,W=$;let k=null,Z=!1,we=!1;if(y){let Te=Y.get(y);if(Te.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(V.FRAMEBUFFER,Te.__webglFramebuffer),_e.copy(y.viewport),xe.copy(y.scissor),je=y.scissorTest,Re.viewport(_e),Re.scissor(xe),Re.setScissorTest(je),J=-1;return}else if(Te.__webglFramebuffer===void 0)ge.setupRenderTarget(y);else if(Te.__hasExternalTextures)ge.rebindTextures(y,Y.get(y.texture).__webglTexture,Y.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let lt=y.depthTexture;if(Te.__boundDepthTexture!==lt){if(lt!==null&&Y.has(lt)&&(y.width!==lt.image.width||y.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(y)}}let De=y.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(we=!0);let Qe=Y.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Qe[F])?k=Qe[F][$]:k=Qe[F],Z=!0):y.samples>0&&ge.useMultisampledRTT(y)===!1?k=Y.get(y).__webglMultisampledFramebuffer:Array.isArray(Qe)?k=Qe[$]:k=Qe,_e.copy(y.viewport),xe.copy(y.scissor),je=y.scissorTest}else _e.copy(Ve).multiplyScalar(Ae).round(),xe.copy(Ue).multiplyScalar(Ae).round(),je=bt;if($!==0&&(k=B),Re.bindFramebuffer(V.FRAMEBUFFER,k)&&Re.drawBuffers(y,k),Re.viewport(_e),Re.scissor(xe),Re.setScissorTest(je),Z){let Te=Y.get(y.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+F,Te.__webglTexture,$)}else if(we){let Te=F;for(let De=0;De<y.textures.length;De++){let Qe=Y.get(y.textures[De]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+De,Qe.__webglTexture,$,Te)}}else if(y!==null&&$!==0){let Te=Y.get(y.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Te.__webglTexture,$)}J=-1};function et(y){let F=Y.get(y);return(F.__readFormat!==y.format||F.__readType!==y.type)&&(F.__readFormat=y.format,F.__readType=y.type,F.__formatReadable=Wt.textureFormatReadable(y.format),F.__typeReadable=Wt.textureTypeReadable(y.type)),F}this.readRenderTargetPixels=function(y,F,$,k,Z,we,ze,Te=0){if(!(y&&y.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Y.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ze!==void 0&&(De=De[ze]),Array.isArray(De)&&(De=De[0]),De){let Qe=Re.getBoundFramebuffer(V.READ_FRAMEBUFFER);Re.bindFramebuffer(V.READ_FRAMEBUFFER,De);try{let lt=y.textures[Te],Rt=lt.format,pe=lt.type;y.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Te);let gt=et(lt);if(gt.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(gt.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=y.width-k&&$>=0&&$<=y.height-Z&&V.readPixels(F,$,k,Z,be.convert(Rt),be.convert(pe),we)}finally{Re.bindFramebuffer(V.READ_FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(y,F,$,k,Z,we,ze,Te=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Y.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ze!==void 0&&(De=De[ze]),Array.isArray(De)&&(De=De[0]),De)if(F>=0&&F<=y.width-k&&$>=0&&$<=y.height-Z){let Qe=Re.getBoundFramebuffer(V.READ_FRAMEBUFFER);Re.bindFramebuffer(V.READ_FRAMEBUFFER,De);let lt=y.textures[Te],Rt=lt.format,pe=lt.type;y.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Te);let gt=et(lt);if(gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let yt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,yt),V.bufferData(V.PIXEL_PACK_BUFFER,we.byteLength,V.STREAM_READ),V.readPixels(F,$,k,Z,be.convert(Rt),be.convert(pe),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),Re.bindFramebuffer(V.READ_FRAMEBUFFER,Qe);let Dt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Nf(V,Dt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,yt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,we),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(yt),V.deleteSync(Dt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,F=null,$=0){let k=Math.pow(2,-$),Z=Math.floor(y.image.width*k),we=Math.floor(y.image.height*k),ze=F!==null?F.x:0,Te=F!==null?F.y:0;ge.setTexture2D(y,0),Re.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,$,0,0,ze,Te,Z,we),Re.unbindTexture()},this.copyTextureToTexture=function(y,F,$=null,k=null,Z=0,we=0){let ze,Te,De,Qe,lt,Rt,pe,gt,yt,Dt=y.isCompressedTexture?y.mipmaps[we]:y.image;if($!==null)ze=$.max.x-$.min.x,Te=$.max.y-$.min.y,De=$.isBox3?$.max.z-$.min.z:1,Qe=$.min.x,lt=$.min.y,Rt=$.isBox3?$.min.z:0;else{let ft=Math.pow(2,-Z);ze=Math.floor(y.width*ft),Te=Math.floor(y.height*ft),y.isDataArrayTexture?De=Dt.depth:y.isData3DTexture?De=Math.floor(Dt.depth*ft):De=1,Qe=0,lt=0,Rt=0}k!==null?(pe=k.x,gt=k.y,yt=k.z):(pe=0,gt=0,yt=0);let Vt=be.convert(F.format),Pn=be.convert(F.type),Se;F.isData3DTexture?(ge.setTexture3D(F,0),Se=V.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ge.setTexture2DArray(F,0),Se=V.TEXTURE_2D_ARRAY):(ge.setTexture2D(F,0),Se=V.TEXTURE_2D),Re.activeTexture(V.TEXTURE0),Re.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,F.flipY),Re.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),Re.pixelStorei(V.UNPACK_ALIGNMENT,F.unpackAlignment);let Ln=Re.getParameter(V.UNPACK_ROW_LENGTH),Nt=Re.getParameter(V.UNPACK_IMAGE_HEIGHT),ir=Re.getParameter(V.UNPACK_SKIP_PIXELS),_n=Re.getParameter(V.UNPACK_SKIP_ROWS),rr=Re.getParameter(V.UNPACK_SKIP_IMAGES);Re.pixelStorei(V.UNPACK_ROW_LENGTH,Dt.width),Re.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Dt.height),Re.pixelStorei(V.UNPACK_SKIP_PIXELS,Qe),Re.pixelStorei(V.UNPACK_SKIP_ROWS,lt),Re.pixelStorei(V.UNPACK_SKIP_IMAGES,Rt);let Vi=y.isDataArrayTexture||y.isData3DTexture,Ti=F.isDataArrayTexture||F.isData3DTexture;if(y.isDepthTexture){let ft=Y.get(y),yn=Y.get(F),Yn=Y.get(ft.__renderTarget),$t=Y.get(yn.__renderTarget);Re.bindFramebuffer(V.READ_FRAMEBUFFER,Yn.__webglFramebuffer),Re.bindFramebuffer(V.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let pn=0;pn<De;pn++)Vi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Y.get(y).__webglTexture,Z,Rt+pn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Y.get(F).__webglTexture,we,yt+pn)),V.blitFramebuffer(Qe,lt,Qe+ze,lt+Te,pe,gt,pe+ze,gt+Te,V.DEPTH_BUFFER_BIT,V.NEAREST);Re.bindFramebuffer(V.READ_FRAMEBUFFER,null),Re.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Z!==0||y.isRenderTargetTexture||Y.has(y)){let ft=Y.get(y),yn=Y.get(F);Re.bindFramebuffer(V.READ_FRAMEBUFFER,q),Re.bindFramebuffer(V.DRAW_FRAMEBUFFER,K);for(let Yn=0;Yn<De;Yn++)Vi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ft.__webglTexture,Z,Rt+Yn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ft.__webglTexture,Z),Ti?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,yn.__webglTexture,we,yt+Yn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,yn.__webglTexture,we),Z!==0?V.blitFramebuffer(Qe,lt,Qe+ze,lt+Te,pe,gt,pe+ze,gt+Te,V.COLOR_BUFFER_BIT,V.NEAREST):Ti?V.copyTexSubImage3D(Se,we,pe,gt,yt+Yn,Qe,lt,ze,Te):V.copyTexSubImage2D(Se,we,pe,gt,Qe,lt,ze,Te);Re.bindFramebuffer(V.READ_FRAMEBUFFER,null),Re.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Ti?y.isDataTexture||y.isData3DTexture?V.texSubImage3D(Se,we,pe,gt,yt,ze,Te,De,Vt,Pn,Dt.data):F.isCompressedArrayTexture?V.compressedTexSubImage3D(Se,we,pe,gt,yt,Dt.width,Dt.height,De,Vt,Dt.data):V.texSubImage3D(Se,we,pe,gt,yt,ze,Te,De,Vt,Pn,Dt):y.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,we,pe,gt,ze,Te,Vt,Pn,Dt.data):y.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,we,pe,gt,Dt.width,Dt.height,Vt,Dt.data):V.texSubImage2D(V.TEXTURE_2D,we,pe,gt,ze,Te,Vt,Pn,Dt);Re.pixelStorei(V.UNPACK_ROW_LENGTH,Ln),Re.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Nt),Re.pixelStorei(V.UNPACK_SKIP_PIXELS,ir),Re.pixelStorei(V.UNPACK_SKIP_ROWS,_n),Re.pixelStorei(V.UNPACK_SKIP_IMAGES,rr),we===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&V.generateMipmap(Se),Re.unbindTexture()},this.initRenderTarget=function(y){Y.get(y).__webglFramebuffer===void 0&&ge.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?ge.setTextureCube(y,0):y.isData3DTexture?ge.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?ge.setTexture2DArray(y,0):ge.setTexture2D(y,0),Re.unbindTexture()},this.resetState=function(){ie=0,W=0,se=null,Re.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=zt._getUnpackColorSpace()}};var pi=Uint8Array,Fs=Uint16Array,Qx=Int32Array,yd=new pi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),bd=new pi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),e1=new pi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Md=function(i,e){for(var t=new Fs(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new Qx(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},Sd=Md(yd,2),wd=Sd.b,t1=Sd.r;wd[28]=258,t1[258]=28;var Td=Md(bd,0),n1=Td.b,vM=Td.r,Wh=new Fs(32768);for(Xt=0;Xt<32768;++Xt)_r=(Xt&43690)>>1|(Xt&21845)<<1,_r=(_r&52428)>>2|(_r&13107)<<2,_r=(_r&61680)>>4|(_r&3855)<<4,Wh[Xt]=((_r&65280)>>8|(_r&255)<<8)>>1;var _r,Xt,Da=(function(i,e,t){for(var n=i.length,r=0,s=new Fs(e);r<n;++r)i[r]&&++s[i[r]-1];var a=new Fs(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new Fs(1<<e);var l=15-e;for(r=0;r<n;++r)if(i[r])for(var c=r<<4|i[r],u=e-i[r],f=a[i[r]-1]++<<u,h=f|(1<<u)-1;f<=h;++f)o[Wh[f]>>l]=c}else for(o=new Fs(n),r=0;r<n;++r)i[r]&&(o[r]=Wh[a[i[r]-1]++]>>15-i[r]);return o}),Na=new pi(288);for(Xt=0;Xt<144;++Xt)Na[Xt]=8;var Xt;for(Xt=144;Xt<256;++Xt)Na[Xt]=9;var Xt;for(Xt=256;Xt<280;++Xt)Na[Xt]=7;var Xt;for(Xt=280;Xt<288;++Xt)Na[Xt]=8;var Xt,Ad=new pi(32);for(Xt=0;Xt<32;++Xt)Ad[Xt]=5;var Xt;var i1=Da(Na,9,1);var r1=Da(Ad,5,1),Gh=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},Ui=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Hh=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},s1=function(i){return(i+7)/8|0},a1=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new pi(i.subarray(e,t))};var o1=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],zi=function(i,e,t){var n=new Error(e||o1[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,zi),!t)throw n;return n},l1=function(i,e,t,n){var r=i.length,s=n?n.length:0,a=r*8,o=!t,l=e.i,c=o||l!=2,u=e.f||0,f=e.p||0,h=e.b||0,d=e.l,v=e.d,M=e.m,m=e.n;if(!r||u&&!d)return o?new pi(0):t.subarray(0,e.b||0);o&&(t=new pi(r*3));var g=function(Ve){var Ue=t.length;if(Ve>Ue){var bt=new pi(Math.max(Ue*2,Ve));bt.set(t),t=bt}};do{if(!d){u=Ui(i,f,1);var S=Ui(i,f+1,3);if(f+=3,S)if(S==1)d=i1,v=r1,M=9,m=5;else if(S==2){var T=Ui(i,f,31)+257,p=Ui(i,f+10,15)+4,w=T+Ui(i,f+5,31)+1;f+=14;for(var N=new pi(w),D=new pi(19),H=0;H<p;++H)D[e1[H]]=Ui(i,f+H*3,7);f+=p*3;for(var X=Gh(D),B=(1<<X)-1,q=Da(D,X,1),H=0;H<w;){var K=q[Ui(i,f,B)];f+=K&15;var C=K>>4;if(C<16)N[H++]=C;else{var ie=0,W=0;for(C==16?(W=3+Ui(i,f,3),f+=2,ie=N[H-1]):C==17?(W=3+Ui(i,f,7),f+=3):C==18&&(W=11+Ui(i,f,127),f+=7);W--;)N[H++]=ie}}var se=N.subarray(0,T),J=N.subarray(T);M=Gh(se),m=Gh(J),d=Da(se,M,1),v=Da(J,m,1)}else zi(1);else{var C=s1(f)+4,E=i[C-4]|i[C-3]<<8,R=C+E;if(R>r){l&&zi(0);break}c&&g(h+E),t.set(i.subarray(C,Math.min(R,C+t.length-h)),h),e.b=h+=E,e.p=f=R*8,e.f=u;continue}if(f>a){l&&zi(0);break}}c&&g(h+131072);for(var ne=(1<<M)-1,_e=(1<<m)-1,xe=f;;xe=f){var ie=d[Hh(i,f)&ne],je=ie>>4;if(f+=ie&15,f>a){l&&zi(0);break}if(ie||zi(2),je<256)t[h++]=je;else if(je==256){xe=f,d=null;break}else{var le=je-254;if(je>264){var H=je-257,O=yd[H];le=Ui(i,f,(1<<O)-1)+wd[H],f+=O}var Pe=v[Hh(i,f)&_e],Ie=Pe>>4;Pe||zi(3),f+=Pe&15;var J=n1[Ie];if(Ie>3){var O=bd[Ie];J+=Hh(i,f)&(1<<O)-1,f+=O}if(f>a){l&&zi(0);break}c&&g(h+131072);var Ae=h+le;if(h<J){var Ye=s-J,Zt=Math.min(J,Ae);for(Ye+h<0&&zi(3);h<Zt;++h)t[h]=n[Ye+h]}for(;h<Ae;++h)t[h]=t[h-J]}}e.l=d,e.p=xe,e.b=h,e.f=u,d&&(u=1,e.m=M,e.d=v,e.n=m)}while(!u&&(c||h<t.length));return h!=t.length&&o?a1(t,0,h):t.subarray(0,h)};var c1=new pi(0);var h1=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&zi(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},u1=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function Fa(i,e){var t=h1(i),n=i.length-t-8,r=u1(i);return(n<0||r>n*1032)&&zi(6,"invalid gzip data"),l1(i.subarray(t,-8),{i:2},e&&e.out||new pi(r),e&&e.dictionary)}var f1=typeof TextDecoder<"u"&&new TextDecoder,d1=0;try{f1.decode(c1,{stream:!0}),d1=1}catch{}var p1=1/4096,on=null,Rd=null,$r=null,qh=null,Yt={};async function Cd(i,e,t){let n=async(r,s)=>{let a=await fetch(i+r);if(!a.ok)throw new Error(r);let o=s?await a.arrayBuffer():await a.json();if(s&&r.endsWith(".gz")){let l=t(new Uint8Array(o));o=l.buffer.slice(l.byteOffset,l.byteOffset+l.byteLength)}return e?.(r),o};[on,Rd,$r,qh]=await Promise.all([n("teile.json"),n(t?"teile.bin.gz":"teile.bin",1),n("clips.json"),n(t?"clips.bin.gz":"clips.bin",1)]),on.knochen.forEach((r,s)=>Yt[r]=s);{let[r,s]=await Promise.all([n("frau.json"),n(t?"frau.bin.gz":"frau.bin",1)]);for(let c in r.teile)on.teile[c]={...r.teile[c],D:s};let a=(c,u,f)=>Math.hypot(...[0,1,2].map(h=>c[Yt[u]][h]-c[Yt[f]][h])),o=c=>a(c,"LeftUpLeg","LeftLeg")+a(c,"LeftLeg","LeftFoot"),l=o(r.gelenk)/o(on.gelenk);on.frau={gelenk:r.gelenk,ende:r.ende,schritt:l,hub:r.gelenk[Yt.LeftToeBase][1]-on.gelenk[Yt.LeftToeBase][1]*l}}for(let r of Object.values($r.c))r.Q=new Int16Array(qh,r.q,r.n*$r.k.length*4),r.X=new Int16Array(qh,r.x,r.n*3),r.d=(r.n-1)/$r.fps}var Ed=i=>(e,t,n)=>new e(i.D||Rd,t,n),Oi={sh:{value:Array.from({length:9},()=>new U)},spiegel:{value:1},nass:{value:0},zeit:{value:0}},m1=`uniform float zeit;attribute vec4 fa;attribute vec4 pa;attribute vec2 uw;varying vec3 vR;varying vec4 vFa;flat varying vec4 vPa;varying vec2 vUw;varying float vAo;varying vec3 vNr;
#ifdef PELZ
attribute vec4 pz;attribute vec4 pd;varying vec2 vPz;
#endif
`,g1=`varying vec3 vR;varying vec4 vFa;flat varying vec4 vPa;varying vec2 vUw;varying float vAo;varying vec3 vNr;uniform vec3 pal[8];uniform sampler2D hautT;uniform sampler2D druckT;uniform vec2 druck;uniform vec3 auge;uniform vec2 blick;uniform float zeit;uniform vec3 sh[9];uniform float hautD;uniform vec3 iris;uniform float gold;uniform vec3 lampe;uniform vec3 lampF;uniform float eis;vec3 gId=vec3(0.);float gNah=0.;float gSt=0.;float gBu=0.;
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
`;function v1(i,e,t){Object.assign(i.uniforms,e),i.vertexShader=(t?`#define PELZ
`:"")+m1+i.vertexShader.replace("#include <begin_vertex>",`vR=position;vec3 transformed=vec3(position);
#ifndef PELZ
if(pa.x==22.&&position.z>.025&&position.y>.32&&abs(position.x)<.115){
  float frei=1.-smoothstep(.37,.68,position.y);
  transformed.x+=.007*frei*sin(zeit*4.974+position.y*3.);
  transformed.z+=.004*frei*(1.+sin(zeit*9.948-3.*position.y));
}
if(pa.y==1.&&(pa.x==1.||pa.x==4.)&&abs(position.x)<.24){
  float saum=1.-smoothstep(-.09,.16,position.y);
  transformed.z+=saum*.005*sin(position.x*17.+zeit*4.974+sin(zeit*1.3));
}
#endif
#ifdef PELZ
transformed+=pz.xyz;vPz=pd.xy;
#endif
`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vNr=normal;`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
vFa=fa;vPa=pa;vUw=uw*`+p1.toFixed(9)+";vAo=pa.z/255.;"),i.fragmentShader=(t?`#define PELZ
`:"")+g1+i.fragmentShader.replace("#include <color_fragment>",`
  float typ=vPa.x;int zone=int(vPa.y+.5);vec3 gr=zone==0?vec3(1.):pal[zone];vec3 tf=vFa.rgb*gr;float feucht=0.;float haarA=1.;float aoF=vAo;float px=length(fwidth(vR));
#ifdef PELZ
  {float d=vPz.x;float ko=h1(floor(vR*2400.));float al=smoothstep(.04,.8,d);al*=mix(mix(smoothstep(-.1,.25,d-ko*.8),1.,smoothstep(.5,.9,d)),.35+.65*d,clamp(px*2400.*.6-.3,0.,1.));haarA=al*vPz.y;tf=gr*(.16+.12*ko);aoF=.45*vAo;}
#else
  if(typ>6.5&&typ<7.5){
    vec3 h=texture2D(hautT,vUw).rgb;
    vec3 v=vec3(abs(vR.x),vR.yz);
    vec2 orbit=(v.xy-auge.xy)/vec2(.022,.014);
    vec2 lip=(v.xy-vec2(.002,.744))/vec2(.034,.010);
    float front=smoothstep(.086,.126,v.z);
    float lid=exp(-dot(orbit,orbit)) * front;
    float lippe=exp(-dot(lip,lip))*front;
    float fleck=rau(vR*122.)-.5;
    float pore=(rau(vR*620.)-.5)*(1.-smoothstep(.0007,.0025,px));
    tf=h*h*gr*vec3(.95,.94,.945)*(1.+.14*fleck+.10*pore);
    tf*=mix(vec3(1.),vec3(.66,.56,.55),lid);
    tf*=mix(vec3(1.),vec3(1.04,.65,.66),lippe);
    feucht=lippe*.8+.24*front*(1.-smoothstep(.0,.024,v.x));
  }
  else if(typ>7.5&&typ<8.5){
    vec3 m=auge*vec3(sign(vR.x),1.,1.);
    vec3 d=normalize(vR-m);
    vec2 q=d.xy-blick+vec2(.036*sign(vR.x),.025);
    float r=length(q),a=atan(q.y,q.x);
    float w=clamp(px*19.,.012,.085);
    float str=.68+.6*rau(vec3(a*12.,r*8.,1.));
    vec3 iq=iris*str*(.75+.65*smoothstep(.14,.32,r));
    iq*=1.-.75*smoothstep(.315,.42,r);
    iq=mix(vec3(.003),iq,smoothstep(.155-w,.155+w,r));
    tf=mix(iq,vec3(.65,.63,.615),smoothstep(.43-w,.43+w,r));
    tf*=1.-.72*smoothstep(.08,.56,d.y);
    tf*=1.-.48*smoothstep(.4,.97,abs(d.x));
    float glanz=length(q-vec2(-.14,.16));
    gSt=(1.-smoothstep(.033,.082+w,glanz))*(1.-smoothstep(.002,.007,px));
  }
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
`).replace("#include <roughnessmap_fragment>",`float roughnessFactor=typ<.5?.55:typ<1.5?.92:typ<2.5?.9:typ<3.5?.86:typ<4.5?.46:typ<5.5?.42:typ<6.5?.95:typ<7.5?.47+.14*rau(vR*160.)-.15*feucht:typ<8.5?.06:typ<9.5?mix(.2,.16,gold):typ<10.5?.17:typ<11.5?.05:typ<12.5?.25:typ<13.5?.6:typ<20.5?.22:typ<21.5?mix(.42,.20,gNah):typ<22.5?mix(.24,mix(.16,.06,gSt),gNah):typ<23.5?.30:typ<24.5?mix(.40,.20,gBu):typ<25.5?.10:.24+.10*rau(vR*90.);
#ifdef PELZ
  roughnessFactor=.62;
#endif
`).replace("#include <metalnessmap_fragment>","float metalnessFactor=typ>9.5&&typ<10.5?1.:typ>8.5&&typ<9.5?gold*.95:typ>20.5&&typ<21.5?.88:typ>21.5&&typ<22.5?.96:0.;if(typ>17.5&&typ<18.5){roughnessFactor=.24;metalnessFactor=.55;}").replace("#include <emissivemap_fragment>","if(typ>7.5&&typ<8.5)totalEmissiveRadiance+=vec3(.9,.94,1.)*gSt;else if(typ>15.5&&typ<16.5)totalEmissiveRadiance+=tf*lampe.z*2.5;else if(typ>16.5&&typ<17.5)totalEmissiveRadiance+=lampF;else if(typ>18.5&&typ<19.5)totalEmissiveRadiance+=tf*lampe.x;else if(typ>19.5&&typ<20.5)totalEmissiveRadiance+=tf*lampe.y;else if(typ>24.5&&typ<25.5)totalEmissiveRadiance+=tf*.10;").replace("#include <normal_fragment_maps>",`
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
  if(typ>6.5&&typ<7.5){// Warmes Streulicht am Rand, Glanz nur auf feuchten Stellen.
    reflectedLight.indirectDiffuse+=e*vec3(.029,.011,.007)*ao*(.65+rand);
    reflectedLight.directDiffuse*=vec3(1.025,.986,.973);
    reflectedLight.directSpecular*=.68+.38*feucht;
    reflectedLight.indirectSpecular*=.62+.48*feucht;}
  else if(typ>.5&&typ<3.5||typ>5.5&&typ<6.5){reflectedLight.indirectDiffuse+=e*rand*.10*ao*(.3+tf);}
#ifndef PELZ
  else if(typ>20.5&&typ<22.5){float fl=dot(geometryViewDir,normalize(gId+1e-3))*9.+gId.x*31.+zeit*.55;float bl=pow(max(0.,sin(fl*6.2831)),typ<21.5?70.:46.)*step(.35,gId.z+.5);reflectedLight.directSpecular+=(typ<21.5?tf*3.+1.2:vec3(2.4))*bl*(typ<21.5?1.:max(gSt,1.-gNah))*(e*.8+vec3(.18));reflectedLight.indirectDiffuse+=e*tf*.19*ao;}
  else if(typ>22.5&&typ<24.5){float k=typ<23.5?1.:gBu;reflectedLight.indirectDiffuse+=e*tf*.16*k;reflectedLight.directDiffuse+=reflectedLight.directDiffuse*vec3(.12,.05,.0)*k;}
#endif
}
`)}var x1=new Set;function Kh(i,e){let t=new Fi({roughness:.8,metalness:0,envMapIntensity:1,side:Ki,specularIntensity:.8});e&&(t.transparent=!0,t.depthWrite=!1,t.polygonOffset=!0,t.polygonOffsetFactor=-1,t.polygonOffsetUnits=-2);let n={blick:{value:new $e},pal:{value:i.pal},hautT:{value:i.haut},druckT:{value:i.druckT},druck:{value:new $e(i.druck??-1,0)},auge:{value:i.auge||new U(.029,.8225,.13)},zeit:Oi.zeit,sh:Oi.sh,hautD:{value:0},iris:{value:i.iris||new ke(.12,.055,.02)},gold:{value:i.gold||0},eis:{value:i.eis??1},lampe:{value:i.lampe||new U(6,3,1)},lampF:{value:i.lampF||new ke(8,7.6,7)}};return t.onBeforeCompile=r=>v1(r,n,e),t.customProgramCacheKey=()=>e?"pelz":"stoff",t.userData.u=n,x1.add(t),t}function _1(i,e={}){let t=0,n=0;for(let g of i)t+=on.teile[g].n,n+=on.teile[g].f;let r=new Float32Array(t*3),s=new Int8Array(t*4),a=new Uint8Array(t*4),o=new Uint8Array(t*4),l=new Uint8Array(t*4),c=new Uint8Array(t*4),u=new Int16Array(t*2),f=t>65535?new Uint32Array(n*3):new Uint16Array(n*3),h=0,d=0,v=e.pelz&&new Int16Array(t*4),M=e.pelz&&new Uint8Array(t*4);for(let g of i){let S=on.teile[g],C=Ed(S);{let R=C(Int16Array,S.p,S.n*4);for(let T=0;T<S.n;T++)for(let p=0;p<3;p++)r[(h+T)*3+p]=R[T*4+p]*S.s}if(s.set(C(Int8Array,S.nr,S.n*4),h*4),a.set(C(Uint8Array,S.bi,S.n*4),h*4),o.set(C(Uint8Array,S.bg,S.n*4),h*4),l.set(C(Uint8Array,S.fa,S.n*4),h*4),c.set(C(Uint8Array,S.pa,S.n*4),h*4),u.set(C(Int16Array,S.uv,S.n*2),h*2),v&&(v.set(C(Int16Array,S.pz,S.n*4),h*4),M.set(C(Uint8Array,S.pd,S.n*4),h*4)),/^(kette_|panzer_)/.test(g))for(let R=3*h;R<3*(h+S.n);R+=3){let T=yh.smoothstep(r[R+2],.015,.105);r[R+2]+=T*(g.startsWith("panzer")?.017:.013),r[R]*=1.045}let E=S.n<65536?C(Uint16Array,S.i,S.f*3):C(Uint32Array,S.i,S.f*3);for(let R=0;R<E.length;R++)f[d+R]=E[R]+h;h+=S.n,d+=E.length}let m=new wn;if(m.setAttribute("position",new Ct(r,3)),m.setAttribute("normal",new Ct(s,4,!0)),m.setAttribute("skinIndex",new Ct(a,4)),m.setAttribute("skinWeight",new Ct(o,4,!0)),m.setAttribute("fa",new Ct(l,4,!0)),m.setAttribute("pa",new Ct(c,4)),m.setAttribute("uw",new Ct(u,2)),m.setIndex(new Ct(f,1)),v){let g=new Float32Array(t*4);for(let S=0;S<t*4;S++)g[S]=S%4===3?v[S]/32767:v[S]/32767*.06;m.setAttribute("pz",new Ct(g,4)),m.setAttribute("pd",new Ct(M,4,!0))}if(e.morph){let g=[],S=[];for(let C=0;C<6;C++){let E=new Float32Array(t*3),R=new Float32Array(t*3),T=0;for(let p of i){let w=on.teile[p],N=Ed(w);if(w.mo){let[D,H]=Object.values(w.mo)[C],X=N(Int16Array,D,w.n*4),B=N(Int8Array,H,w.n*4);for(let q=0;q<w.n;q++)for(let K=0;K<3;K++)E[(T+q)*3+K]=X[q*4+K]/32767*.06,R[(T+q)*3+K]=B[q*4+K]/127}T+=w.n}g.push(new Ct(E,3)),S.push(new Ct(R,3))}m.morphAttributes.position=g,m.morphAttributes.normal=S,m.morphTargetsRelative=!0}return m.boundingSphere=new $n(new U(0,.05,0),1.3),m}var Xh=new Map,Ua=(i,e)=>{let t=i.join()+JSON.stringify(e||0);return Xh.has(t)||Xh.set(t,_1(i,e)),Xh.get(t)};function y1(i=on.gelenk){let e=on.knochen.map((t,n)=>{let r=new ws;r.name=t;let s=on.eltern[n],a=i[n],o=s<0?[0,0,0]:i[s];return r.position.set(a[0]-o[0],a[1]-o[1],a[2]-o[2]),r});return e.forEach((t,n)=>{let r=on.eltern[n];r>=0&&e[r].add(t)}),e}var Yh=new Map;function Qr(i){let e=new Li,t=i.frau?on.frau.gelenk:on.gelenk,n=y1(t);e.add(n[0]),n[0].updateMatrixWorld(!0),Yh.has(t)||Yh.set(t,n.map(d=>d.matrixWorld.clone().invert()));let r=Yh.get(t),s=new ua(n,r),a=Kh(i),o=[],l=(d,v,M=!0)=>{let m=new ha(d,v);return m.bindMode="attached",m.bind(s,new ut),m.frustumCulled=!1,m.castShadow=M,m.receiveShadow=!0,e.add(m),o.push(m),m},c=null,u=[],f=d=>on.teile[d+"_g"]?d+"_g":d;i.morph&&(c=l(Ua(["kopf_"+i.kopf],{morph:1}),a,!1),c.morphTargetInfluences=[0,0,0,0,0,0],u=[c,l(Ua(i.teile),a,!1)]);let h=l(Ua([f("kopf_"+i.kopf),...i.teile.map(f)]),a);if(i.pelze?.length){let d=Kh(i,1),v=l(Ua(i.pelze,{pelz:1,morph:i.morph}),d,!1);c&&(v.morphTargetInfluences=c.morphTargetInfluences)}return e.scale.setScalar(i.groesse||1),{g:e,b:n,INV:r,nah:u,fern:h,schritt:i.frau?on.frau.schritt:1,hub:i.frau?on.frau.hub:0,kopf:c,sk:s,netze:o,mat:a,o:i,KI:Yt,basis:n.map(d=>d.position.clone())}}function Id(i,e={}){let t=e.mat||Kh({pal:e.pal||Array.from({length:8},()=>new ke(1,1,1)),haut:e.haut,druckT:e.druckT,druck:-1,...e});e.lack&&(t.clearcoat=1,t.clearcoatRoughness=.03);let n=new Gt(Ua([i]),t);return n.castShadow=n.receiveShadow=!0,n}var jr=new an,Wl=new an,Kr=new U;function Pd(i,e,t,n=1,r=!0){let s=$r.c[e],a=$r.k.length,o=t*$r.fps;o=(o%(s.n-1)+(s.n-1))%(s.n-1);let l=Math.floor(o),c=o-l;for(let d=0;d<a;d++){let v=(l*a+d)*4,M=((l+1)*a+d)*4;jr.set(s.Q[v],s.Q[v+1],s.Q[v+2],s.Q[v+3]).normalize(),Wl.set(s.Q[M],s.Q[M+1],s.Q[M+2],s.Q[M+3]).normalize(),jr.slerp(Wl,c);let m=i.b[d].quaternion;n>=1?m.copy(jr):m.slerp(jr,n)}let u=s.X,f=8/32767;Kr.set((u[l*3]*(1-c)+u[l*3+3]*c)*f,(u[l*3+1]*(1-c)+u[l*3+4]*c)*f,(u[l*3+2]*(1-c)+u[l*3+5]*c)*f),r||(Kr.x=Kr.z=0),Kr.multiplyScalar(i.schritt),Kr.y+=i.hub;let h=i.b[0].position;return n>=1?h.copy(Kr):h.lerp(Kr,n),s.d}var Ld={faust:[.75,1,1,1,1],offen:[.05,.06,.06,.08,.1],locker:[.3,.35,.42,.5,.55],zeig:[.7,.02,1,1,1],hoernli:[.8,.03,1,1,.03],drei:[.9,.03,.03,.03,1],peace:[.9,.03,.03,1,1],griff:[.55,.72,.75,.78,.8],shaka:[0,1,1,1,.02],daumen:[-.15,1,1,1,1],latte:[.35,.55,.58,.6,.65]},_M=Object.keys(Ld),Zh={};function b1(i){if(Zh[i])return Zh[i];let e=l=>new U(...on.gelenk[Yt[l]]),t=l=>new U(...on.ende[Yt[l]]),n=e(i==="L"?"LeftHand":"RightHand"),r=e("finger2-1."+i).sub(n),s=e("finger5-1."+i).sub(n),a=new U().crossVectors(r,s).normalize();i==="L"&&a.negate();let o={};for(let l=1;l<6;l++)for(let c=1;c<4;c++){let u="finger"+l+"-"+c+"."+i,f=t(u).sub(e(u)).normalize(),h=new U().crossVectors(f,a).normalize();if(l===1){let d=r.clone().add(s).normalize();h.crossVectors(f,d.clone().addScaledVector(a,-.35)).normalize().negate()}o[l+"-"+c]=h}return Zh[i]=o}function Rn(i,e,t,n=1){let r=typeof t=="string"?Ld[t]:t,s=b1(e);for(let a=1;a<6;a++)for(let o=1;o<4;o++){let l=i.b[Yt["finger"+a+"-"+o+"."+e]],c=r[a-1]*(a===1?[.5,.7,.8][o-1]:[1.35,1.75,1.15][o-1]);jr.setFromAxisAngle(s[a+"-"+o],-c),a>1&&o===1&&(t==="peace"||t==="offen"||t==="drei")&&(Wl.setFromAxisAngle(new U(0,e==="L"?1:-1,0),(3-a)*.08),jr.premultiply(Wl)),l.quaternion.slerp(jr,n)}}var Jh={},yM=new U;function Dr(i,e,t=new U){if(!Jh[e]){let r=c=>new U(...on.gelenk[Yt[c]]),s=r(e==="L"?"LeftHand":"RightHand"),a=r("finger2-1."+e).sub(s),o=r("finger5-1."+e).sub(s),l=new U().crossVectors(a,o).normalize();e==="L"&&l.negate(),Jh[e]=a.add(o).multiplyScalar(.5*.92).addScaledVector(l,-.03)}let n=i.b[Yt[e==="L"?"LeftHand":"RightHand"]];return n.updateWorldMatrix(!0,!1),t.copy(Jh[e]).applyMatrix4(n.matrixWorld)}var $h={value:[new ke,new ke,new ke]},er={bild:{value:null},an:{value:0},groesse:{value:new $e(1,1)}},ql={value:Array.from({length:14},()=>new vt(0,0,0,0))},jh={value:new vt(.02,.025,.04,.018)},Xl={value:0},za={value:1};function Nd(i=512){let e=a=>{let o=new Float32Array(a*a);for(let l=0;l<a*a;l++)o[l]=Math.random();return(l,c)=>{l*=a,c*=a;let u=Math.floor(l),f=Math.floor(c),h=l-u,d=c-f;h=h*h*(3-2*h),d=d*d*(3-2*d);let v=(M,m)=>o[(M%a+a)%a+(m%a+a)%a*a];return(v(u,f)*(1-h)+v(u+1,f)*h)*(1-d)+(v(u,f+1)*(1-h)+v(u+1,f+1)*h)*d}},t=[4,8,16,32,64,128,256].map(e),n=new Uint8Array(i*i*4),r=(a,o,l,c)=>{let u=0,f=0;for(let h=l;h<c;h++){let d=.55**(h-l);u+=t[h](a,o)*d,f+=d}return u/f};for(let a=0;a<i;a++)for(let o=0;o<i;o++){let l=o/i,c=a/i,u=(a*i+o)*4;n[u]=255*r(l,c,4,7),n[u+1]=255*r(l,c,2,6);let f=Math.abs(r(l+.02*t[4](l,c),c,1,5)-.5)*2;n[u+2]=255*Math.min(1,f*7),n[u+3]=255*r(l,c,0,3)}let s=new ci(n,i,i);return s.wrapS=s.wrapT=xs,s.magFilter=sn,s.minFilter=fi,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s}async function M1(i,e,t){let n=document.createElement("canvas");n.width=n.height=t;let r=n.getContext("2d",{willReadFrequently:!0}),s=new Uint8Array(t*t*4);for(let o=0;o<3;o++){let l=await createImageBitmap(await(await fetch(i+"licht_"+e+o+".webp")).blob());r.drawImage(l,0,0,t,t),l.close();let c=r.getImageData(0,0,t,t).data;for(let u=0;u<t;u++){let f=(t-1-u)*t*4,h=u*t*4;for(let d=0;d<t;d++)s[h+d*4+o]=c[f+d*4]}}let a=new ci(s,t,t);return a.magFilter=sn,a.minFilter=fi,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a}var S1="attribute vec2 au;attribute vec2 al;attribute vec4 ac;attribute vec2 am;varying vec2 vAu;varying vec2 vAl;varying vec4 vAc;flat varying vec2 vAm;varying vec3 vW;varying vec3 vWn;",w1=`varying vec2 vAu;varying vec2 vAl;varying vec4 vAc;flat varying vec2 vAm;varying vec3 vW;varying vec3 vWn;uniform sampler2D lk;uniform vec3 lkM;uniform vec3 gr[3];uniform sampler2D ra;uniform sampler2D at;uniform sampler2D sp;uniform float spAn;uniform vec2 spG;uniform vec4 fuss[14];uniform vec4 dunst;uniform float zeit;uniform float led;uniform float naess;
vec4 R(vec2 p){return texture2D(ra,p);}
vec2 wuv(){vec3 a=abs(vWn);return a.y>.6?vW.xz:a.x>a.z?vec2(vW.z,vW.y):vW.xy;}
`;async function Fd(i,e,t,n){let{gunzipSync:r}=n,s=r(new Uint8Array(await(await fetch(i+"satz_"+e+".bin.gz")).arrayBuffer())).buffer,a=t[e],o=a.n,l=new wn,c=new Int16Array(s,a.p,o*4),u=new Float32Array(o*3);for(let v=0;v<o;v++)for(let M=0;M<3;M++)u[v*3+M]=c[v*4+M]*a.s;l.setAttribute("position",new Ct(u,3)),l.setAttribute("normal",new Ct(new Int8Array(s,a.nr,o*4),4,!0)),l.setAttribute("au",new Ct(new Float32Array(s,a.u,o*2),2)),l.setAttribute("al",new Ct(new Uint16Array(s,a.l,o*2),2,!0)),l.setAttribute("ac",new Ct(new Uint8Array(s,a.c,o*4),4,!0)),l.setAttribute("am",new Ct(new Uint8Array(s,a.m,o*2),2)),l.setIndex(new Ct(new Uint32Array(s,a.i,a.f*3),1));let f=new hi({roughness:.8,metalness:0,envMapIntensity:.8}),h={lk:{value:await M1(i,e,n.N)},lkM:{value:new U(...a.M)},gr:$h,ra:{value:n.ra},at:{value:n.at},sp:er.bild,spAn:er.an,spG:er.groesse,fuss:ql,dunst:jh,zeit:Xl,led:za,naess:{value:n.naess??1}};f.onBeforeCompile=v=>{Object.assign(v.uniforms,h),v.vertexShader=S1+`
`+v.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vAu=au;vAl=al;vAc=ac;vAm=am;vW=(modelMatrix*vec4(transformed,1.)).xyz;vWn=normal;`),v.fragmentShader=w1+`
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
  {float de=length(vW-cameraPosition);float a=1.-exp(-de*dunst.w*(.7+.6*R(vW.xz*.03+zeit*.01).a));gl_FragColor.rgb=mix(gl_FragColor.rgb,dunst.rgb,a);}`)},f.customProgramCacheKey=()=>"satz",f.transparent=!1,f.polygonOffset=!1;let d=new Gt(l,f);return d.receiveShadow=!0,d.matrixAutoUpdate=!1,d.name=e,d}var A1="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",Qh=new Gt(new vn(2,2)),Ud=new Gr,E1=new As(-1,1,1,-1,0,1);Ud.add(Qh);Qh.frustumCulled=!1;var Us=(i,e,t={})=>new en({vertexShader:A1,fragmentShader:"varying vec2 u;"+i,uniforms:e,depthTest:!1,depthWrite:!1,defines:t}),Yl=class{constructor(e,t){this.r=e,this.o=t,this.w=this.h=0;let n={type:kn,minFilter:sn,magFilter:sn,depthBuffer:!1};this.haupt=new mn(4,4,{type:kn,samples:t.msaa,depthBuffer:!0,depthTexture:new Ni(4,4,di)}),this.halb=new mn(4,4,n),this.halb2=new mn(4,4,n),this.mips=Array.from({length:6},()=>new mn(4,4,n)),this.hoch=Array.from({length:5},()=>new mn(4,4,n)),this.st=[0,1].map(()=>new mn(4,4,n)),this.mRunter=Us("uniform sampler2D t;uniform vec2 p;uniform float s;void main(){vec3 c=vec3(0.);float g=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){float w=(i==0?2.:1.)*(j==0?2.:1.);vec3 q=min(texture2D(t,u+vec2(i,j)*p*1.2).rgb,vec3(60.));if(!(q.r+q.g+q.b>=0.))q=vec3(0.);if(s>0.){float l=max(q.r,max(q.g,q.b));q*=smoothstep(s,s*2.6,l);w/=1.+l*.25;}c+=q*w;g+=w;}gl_FragColor=vec4(c/g,1.);}",{t:{value:null},p:{value:new $e},s:{value:0}}),this.mHoch=Us("uniform sampler2D a;uniform sampler2D b;uniform vec2 p;void main(){vec3 c=vec3(0.);c+=texture2D(b,u+vec2(-1.,-1.)*p).rgb+texture2D(b,u+vec2(1.,-1.)*p).rgb+texture2D(b,u+vec2(-1.,1.)*p).rgb+texture2D(b,u+vec2(1.,1.)*p).rgb;c+=2.*(texture2D(b,u+vec2(0.,-1.)*p).rgb+texture2D(b,u+vec2(0.,1.)*p).rgb+texture2D(b,u+vec2(-1.,0.)*p).rgb+texture2D(b,u+vec2(1.,0.)*p).rgb)+4.*texture2D(b,u).rgb;gl_FragColor=vec4(texture2D(a,u).rgb*.55+c/16.,1.);}",{a:{value:null},b:{value:null},p:{value:new $e}}),this.mStreif=Us("uniform sampler2D t;uniform vec2 p;void main(){vec3 c=vec3(0.);float g=0.;for(int i=-9;i<=9;i++){float w=exp(-abs(float(i))*.22);vec3 q=texture2D(t,u+float(i)*p).rgb;c+=max(q-.6,0.)*w;g+=w;}gl_FragColor=vec4(c/g,1.);}",{t:{value:null},p:{value:new $e}}),this.mCoc=Us("uniform sampler2D t;uniform sampler2D d;uniform vec2 kam;uniform vec4 f;uniform vec2 p;float L(float z){float n=z*2.-1.;return 2.*kam.x*kam.y/(kam.y+kam.x-n*(kam.y-kam.x));}void main(){float z=L(texture2D(d,u).r);float dz=z-f.x;dz=sign(dz)*max(0.,abs(dz)-.10-.02*f.x);float c=dz/z*f.y;c=clamp(c,-f.w,f.z);vec3 q=vec3(0.);float g=0.;for(int i=0;i<4;i++){vec3 k=min(texture2D(t,u+(vec2(i&1,i>>1)-.5)*p).rgb,vec3(7.));if(!(k.r+k.g+k.b>=0.))k=vec3(0.);float w=1./(1.+max(k.r,max(k.g,k.b)));q+=k*w;g+=w;}gl_FragColor=vec4(q/g,c);}",{t:{value:null},d:{value:null},kam:{value:new $e},f:{value:new vt},p:{value:new $e}}),this.mDof=Us("uniform sampler2D t;uniform vec2 a;uniform float zufall;void main(){vec4 m=texture2D(t,u);vec3 c=m.rgb;float g=1.;float r0=abs(m.a);float an=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5)*6.283*zufall;float mr=max(r0,.0);for(int i=0;i<4;i++){float q=1.5708*float(i);mr=max(mr,-texture2D(t,u+vec2(cos(q),sin(q))*a*5.).a);}for(int i=0;i<N;i++){float k=sqrt((float(i)+.5)/float(N))*mr;float q=float(i)*2.39996+an;vec4 s=texture2D(t,u+vec2(cos(q),sin(q))*a*k);float sr=s.a>m.a?min(abs(s.a),r0*1.6+.4):abs(s.a);float w=smoothstep(k-1.,k+.6,sr);c+=mix(c/g,s.rgb,w);g+=1.;}gl_FragColor=vec4(c/g,max(r0,mr*.0+r0));}",{t:{value:null},a:{value:new $e},zufall:{value:1}},{N:t.dof||16}),this.mEnd=Us(`uniform sampler2D t;uniform sampler2D bl;uniform sampler2D st;uniform sampler2D un;uniform sampler2D coc;uniform float dofAn;uniform float zeit;uniform float belich;uniform vec4 stil;uniform vec3 schatten;uniform vec3 lichter;uniform float balken;uniform float schwarz;uniform vec2 gr;uniform float weiss;uniform float ab;
float z(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 agx(vec3 v){const mat3 a=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);v=a*v;v=clamp(log2(max(v,vec3(1e-6))),-12.47393,4.026069);v=(v+12.47393)/16.5;vec3 x2=v*v,x4=x2*x2;v=15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232;float l=dot(v,vec3(.2126,.7152,.0722));v=pow(max(v,vec3(0.)),vec3(1.22));v=l+1.32*(v-l);const mat3 b=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);v=b*v;return pow(max(v,vec3(0.)),vec3(2.2));}
vec3 hol(vec2 q){vec3 c=texture2D(t,q).rgb;if(!(c.r+c.g+c.b>=0.))c=vec3(0.);if(dofAn>.5){vec4 b=texture2D(un,q);float k=smoothstep(.35,1.6,max(abs(texture2D(coc,q).a),b.a));c=mix(c,b.rgb,k);}return c;}
void main(){vec2 q=u;vec2 m=q-.5;vec2 mq=gr.x>gr.y?m*vec2(1.,gr.y/gr.x):m*vec2(.72,.66);float r2=dot(mq,mq);vec2 v=m*r2*ab*.02;vec3 c=hol(q);if(ab>0.){c.r=mix(c.r,hol(q+v).r,1.);c.b=hol(q-v).b;}
c+=texture2D(bl,q).rgb*stil.x;c+=texture2D(st,q).rgb*vec3(.35,.6,1.25)*stil.y;c*=belich;c*=1.-smoothstep(.10,.75,r2*1.9)*stil.z;c=agx(c);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,stil.w);c+=schatten*(1.-smoothstep(0.,.42,l))*.10*smoothstep(-.02,.10,l);c*=mix(vec3(1.),lichter,smoothstep(.25,.9,l));c=mix(c,vec3(1.),weiss);c=pow(max(c,0.),vec3(1./2.2));float k=z(floor(gl_FragCoord.xy)+fract(zeit*7.13)*91.7)-.5;c+=k*.016*(1.-l*.6);float b=step(abs(q.y-.5),.5-balken);c*=b*(1.-schwarz);gl_FragColor=vec4(c,1.);}`,{t:{value:null},bl:{value:null},st:{value:null},un:{value:null},coc:{value:null},dofAn:{value:0},zeit:{value:0},belich:{value:1},stil:{value:new vt(.1,.5,.8,1.1)},schatten:{value:new ke(0,0,0)},lichter:{value:new ke(1,1,1)},balken:{value:0},schwarz:{value:0},gr:{value:new $e(1,1)},weiss:{value:0},ab:{value:1}})}groesse(e,t){if(e===this.w&&t===this.h)return;this.w=e,this.h=t,this.haupt.setSize(e,t);let n=e>>1,r=t>>1;this.halb.setSize(n,r),this.halb2.setSize(n,r);let s=n,a=r;this.mips.forEach((o,l)=>{o.setSize(Math.max(2,s),Math.max(2,a)),l<5&&this.hoch[l].setSize(Math.max(2,s),Math.max(2,a)),s>>=1,a>>=1}),this.st.forEach(o=>o.setSize(Math.max(2,n>>1),Math.max(2,r>>2))),this.mEnd.uniforms.gr.value.set(e,t)}zieh(e,t){Qh.material=e,this.r.setRenderTarget(t),this.r.render(Ud,E1)}male(e,t,n){let r=this.r,s=this.mEnd.uniforms;r.setRenderTarget(this.haupt),r.clear(),r.render(e,t);let a=this.mRunter.uniforms,o=this.haupt.texture,l=this.w,c=this.h;this.mips.forEach((d,v)=>{a.t.value=o,a.p.value.set(1/l,1/c),a.s.value=v?0:.9,this.zieh(this.mRunter,d),o=d.texture,l=d.width,c=d.height});let u=this.mips[5].texture,f=this.mHoch.uniforms;for(let d=4;d>=0;d--)f.a.value=this.mips[d].texture,f.b.value=u,f.p.value.set(1/this.mips[d+1].width,1/this.mips[d+1].height),this.zieh(this.mHoch,this.hoch[d]),u=this.hoch[d].texture;let h=this.mStreif.uniforms;if(h.t.value=this.mips[1].texture,h.p.value.set(2.2/this.st[0].width,0),this.zieh(this.mStreif,this.st[0]),h.t.value=this.st[0].texture,h.p.value.set(7/this.st[0].width,0),this.zieh(this.mStreif,this.st[1]),s.dofAn.value=0,this.o.dof&&n.dof>0){let d=this.mCoc.uniforms;d.t.value=this.haupt.texture,d.d.value=this.haupt.depthTexture,d.kam.value.set(t.near,t.far);let v=this.h/2/420;d.f.value.set(n.fokus,n.dof*v*22,Math.min(11,9*v+2),Math.min(13,11*v+2)),d.p.value.set(1/this.w,1/this.h),this.zieh(this.mCoc,this.halb);let M=this.mDof.uniforms;M.t.value=this.halb.texture,M.a.value.set(1/this.halb.width,1/this.halb.height),this.zieh(this.mDof,this.halb2),s.un.value=this.halb2.texture,s.coc.value=this.halb.texture,s.dofAn.value=1}s.t.value=this.haupt.texture,s.bl.value=this.hoch[0].texture,s.st.value=this.st[1].texture,s.zeit.value=n.zeit,s.belich.value=n.belich,s.balken.value=n.balken||0,s.schwarz.value=n.schwarz||0,s.weiss.value=n.weiss||0,s.ab.value=n.ab??1,s.schatten.value.copy(n.schatten),s.lichter.value.copy(n.lichter),s.stil.value.set(n.bloom??.1,n.streif??.4,n.rand??.75,n.satt??1.1),this.zieh(this.mEnd,null)}};var Zl=null;async function tu(i,e,t,n="haare"){let[r,s]=await Promise.all([fetch(i+n+".json").then(o=>o.json()),fetch(i+n+(t?".bin.gz":".bin")).then(o=>o.arrayBuffer())]),a=s;if(t){let o=t(new Uint8Array(s));a=o.buffer.slice(o.byteOffset,o.byteOffset+o.byteLength)}Zl??(Zl={});for(let o in r)Zl[o]={...r[o],D:a};e?.(n)}var R1=i=>()=>(i=i*1664525+1013904223>>>0,i/4294967296),eu=new Map;function C1(i,e){let t=i+e;if(eu.has(t))return eu.get(t);let n=Zl[i],r=n.D,s=n.K,a=Math.floor(n.n*e),o=R1(i.length*977+n.n),l=n.m,c=new Int16Array(r,n.p,n.n*3),u=new Uint8Array(r,n.l,n.n),f=new Int16Array(r,n.q,n.g*3),h=new Int16Array(r,n.o,n.g*(s-1)*3),d=n.j!==void 0?new Uint8Array(r,n.j,n.n):null,v=n.mo!==void 0?new Int8Array(r,n.mo,n.n*18):null,M=2048,m=(W,se=Fn)=>{let J=Math.ceil(W/M),ne=new Float32Array(M*J*4),_e=new ci(ne,M,J,ti,se);return _e.needsUpdate=!0,_e.magFilter=_e.minFilter=rn,[ne,_e]},[g,S]=m(a*s),[C,E]=v?m(a*6):[null,null],R=.25/32767,T=.6/32767,p=.016,w=new Map,N=new Float32Array(n.g*3);for(let W=0;W<n.g;W++){for(let J=0;J<3;J++)N[W*3+J]=f[W*3+J]*R+l[J];let se=`${Math.floor(N[W*3]/p)},${Math.floor(N[W*3+1]/p)},${Math.floor(N[W*3+2]/p)}`;(w.get(se)||w.set(se,[]).get(se)).push(W)}let D=1-n.b,H=new Float32Array(3);for(let W=0;W<a;W++){let se=c[W*3]*R+l[0],J=c[W*3+1]*R+l[1],ne=c[W*3+2]*R+l[2],_e=u[W]/255,xe=[[-1,9],[-1,9],[-1,9]],je=Math.floor(se/p),le=Math.floor(J/p),O=Math.floor(ne/p);for(let Ke=-1;Ke<2;Ke++)for(let Ze=-1;Ze<2;Ze++)for(let qt=-1;qt<2;qt++){let Xe=w.get(`${je+Ke},${le+Ze},${O+qt}`);if(Xe)for(let Mt of Xe){let Lt=(N[Mt*3]-se)**2+(N[Mt*3+1]-J)**2+(N[Mt*3+2]-ne)**2;Lt<xe[0][1]?xe=[[Mt,Lt],xe[0],xe[1]]:Lt<xe[1][1]?xe=[xe[0],[Mt,Lt],xe[1]]:Lt<xe[2][1]&&(xe[2]=[Mt,Lt])}}xe[0][0]<0&&(xe[0][0]=0),xe=xe.filter(Ke=>Ke[0]>=0);let Pe=0,Ie=xe.map(Ke=>{let Ze=1/(Ke[1]+4e-6);return Pe+=Ze,Ze}),Ae=xe[0][0],Ye=Ae*7919%997/997,Zt=o(),Ve=o()-.5,Ue=o()-.5,bt=o()-.5,ot=o()<(n.f??.05);for(let Ke=0;Ke<s;Ke++){let Ze=(W*s+Ke)*4,qt=Ke/(s-1),Xe=0,Mt=0,Lt=0;if(Ke){for(let Wt=0;Wt<xe.length;Wt++){let Re=(xe[Wt][0]*(s-1)+Ke-1)*3,G=Ie[Wt]/Pe*T;Xe+=h[Re]*G,Mt+=h[Re+1]*G,Lt+=h[Re+2]*G}let Ot=(Ae*(s-1)+Ke-1)*3,tn=Math.hypot(Xe,Mt,Lt),ln=Math.min(1,qt/.4),V=ot?0:D*ln*ln*(3-2*ln),cn=(ot?.5:.3*n.b+.03)*tn*qt,Et=n.r??.28;Xe=Xe*_e+Ve*cn,Mt=Mt*_e+Ue*cn,Lt=Lt*_e+bt*cn,Xe+=(N[Ae*3]+h[Ot]*T*_e+(se-N[Ae*3])*Et-se-Xe)*V,Mt+=(N[Ae*3+1]+h[Ot+1]*T*_e+(J-N[Ae*3+1])*Et-J-Mt)*V,Lt+=(N[Ae*3+2]+h[Ot+2]*T*_e+(ne-N[Ae*3+2])*Et-ne-Lt)*V}g[Ze]=se+Xe,g[Ze+1]=J+Mt,g[Ze+2]=ne+Lt,g[Ze+3]=Ke===0?Zt:Ke===1?d?d[W]/255:0:Ke===2?Ye:_e}if(C)for(let Ke=0;Ke<6;Ke++)for(let Ze=0;Ze<3;Ze++)C[(W*6+Ke)*4+Ze]=v[(Ke*n.n+W)*3+Ze]/127*.03}let X=Math.max(4,Math.min(14,Math.round((s-1)*2+(n.locke[1]||0)*3))),B=new ba,q=new Float32Array((X+1)*2*3),K=[];for(let W=0;W<=X;W++)q.set([W/X,-1,0,W/X,1,0],W*6),W<X&&K.push(W*2,W*2+1,W*2+2,W*2+1,W*2+3,W*2+2);B.setAttribute("position",new Ct(q,3)),B.setAttribute("normal",new Ct(new Float32Array(q.length).fill(.577),3)),B.setIndex(K),B.instanceCount=a,B.boundingSphere=new $n(new U,1e4);let ie={g:B,tp:S,tm:E,n:a,e:n};return eu.set(t,ie),ie}var I1=`uniform highp sampler2D tP;uniform highp sampler2D tM;uniform float mo[6];uniform int K_;uniform mat4 HK;uniform mat4 HJ;uniform mat4 HB;uniform vec4 stil;uniform vec2 pxh;uniform vec4 sway;uniform float lang;uniform vec3 mit;varying vec3 vT;varying vec4 vH;varying vec3 vAus;varying float vW;
vec4 pk(int i,int k){int j=i*K_+k;return texelFetch(tP,ivec2(j%2048,j/2048),0);}
vec3 kurve(int i,float t,out vec3 ta){float u=t*float(K_-1);int k=min(int(u),K_-2);float f=u-float(k);vec3 b=pk(i,k).xyz,c=pk(i,k+1).xyz,a=k>0?pk(i,k-1).xyz:b*2.-c,d=k<K_-2?pk(i,k+2).xyz:c*2.-b;ta=.5*((c-a)+2.*(2.*a-5.*b+4.*c-d)*f+3.*(3.*b-3.*c+d-a)*f*f);return .5*(2.*b+(c-a)*f+(2.*a-5.*b+4.*c-d)*f*f+(3.*b-3.*c+d-a)*f*f*f);}
`,P1=`varying vec3 vT;varying vec4 vH;varying vec3 vAus;varying float vW;uniform vec3 farbe;uniform float dunkel;uniform float dichte;uniform vec3 sh[9];
float gau(float b,float x){return exp(-.5*x*x/(b*b))/(sqrt(6.2831853)*b);}
vec3 hF;float hAo;
vec3 haarS(vec3 L,vec3 V,vec3 T,vec3 C,float schat){float tl=clamp(dot(T,L),-1.,1.),tv=clamp(dot(T,V),-1.,1.),lv=dot(L,V);float cd=cos(.5*abs(asin(tv)-asin(tl)));vec3 Lp=L-tl*T,Vp=V-tv*T;float cp=dot(Lp,Vp)*inversesqrt(dot(Lp,Lp)*dot(Vp,Vp)+1e-4),ch=sqrt(clamp(.5+.5*cp,0.,1.)),su=tl+tv;vec3 S=vec3(0.);float b=.20;
 S+=gau(b*1.0,su+.07)*.25*ch*(.046+.954*pow(1.-sqrt(clamp(.5+.5*lv,0.,1.)),5.))*1.6;
 float n_=1.19/cd+.36*cd;float a=1./n_;float h=ch*(1.+a*(.6-.8*cp));float f=.046+.954*pow(1.-cd*sqrt(clamp(1.-h*h,0.,1.)),5.);vec3 Tp=pow(C,vec3(.5*sqrt(max(1.-(h*a)*(h*a),0.))/cd));S+=gau(b*.5,su-.035)*exp(-3.65*cp-3.98)*(1.-f)*(1.-f)*Tp*schat;
 f=.046+.954*pow(1.-cd*.5,5.);Tp=pow(C,vec3(.8/cd));S+=gau(b*2.,su-.14)*exp(17.*cp-16.78)*(1.-f)*(1.-f)*f*Tp*2.2;
 vec3 n=normalize(V-T*tv);float w=(dot(normalize(mix(n,vAus,.55)),L)+1.)/(4.*3.14159);w*=w*6.;float lu=dot(C,vec3(.3,.59,.11));S+=sqrt(C)*w*pow(C/max(lu,1e-3),vec3(1.-schat*.5))*.40;return S;}
`;function Od(i,e,t,n={}){let r=C1(i,n.teil??1),s=r.e,a=new Fi({side:Tn,roughness:.5,metalness:0,envMapIntensity:0}),o={tP:{value:r.tp},tM:{value:r.tm||r.tp},mo:{value:[0,0,0,0,0,0]},K_:{value:s.K},HK:{value:new ut},HJ:{value:new ut},HB:{value:new ut},stil:{value:new vt(s.w/1e3,s.locke[0],s.locke[1],s.b)},pxh:{value:new $e(1,1)},sway:{value:new vt},lang:{value:s.brust||0},mit:{value:new U(s.m[0],s.m[1]-.02,s.m[2]-.02)},farbe:{value:t},dunkel:{value:s.d},dichte:{value:s.s??1.5},sh:Oi.sh};a.onBeforeCompile=c=>{Object.assign(c.uniforms,o);let u=r.tm?"for(int k=0;k<6;k++)if(abs(mo[k])>.003){int j=i_*6+k;p0+=mo[k]*texelFetch(tM,ivec2(j%2048,j/2048),0).xyz;}":"";c.vertexShader=I1+c.vertexShader.replace("#include <beginnormal_vertex>",`int i_=gl_InstanceID;float t_=position.x;vec3 ta;vec3 wu=pk(i_,0).xyz;vec3 p0=kurve(i_,t_,ta);float rn=pk(i_,0).w,ki=pk(i_,1).w,hs=pk(i_,2).w;
 if(stil.y>0.){vec3 ac=normalize(pk(i_,K_-1).xyz-wu+vec3(1e-5)),qa=normalize(cross(ac,vec3(.31,.2,.93))),qb=cross(ac,qa);float ph=6.2831*(hs*7.+rn*.035+t_*stil.z*(.8+.4*fract(hs*13.)))*(fract(hs*31.)>.5?1.:-1.),am=stil.y*smoothstep(0.,.30,t_)*(.7+.6*fract(hs*17.))*(.86+.28*rn);p0+=am*(cos(ph)*qa+sin(ph)*qb);ta+=am*6.2831*stil.z*(-sin(ph)*qa+cos(ph)*qb);}
 ${u}
 mat4 M=HK*(1.-ki)+HJ*ki;if(lang>0.){float w=smoothstep(.12,.62,t_)*lang;M=M*(1.-w)+HB*w;}vec4 wp=M*vec4(p0,1.);vec3 wt=mat3(M)*ta;if(lang>0.){float s=t_*t_;wp.xyz+=sway.xyz*s;wt+=2.*t_*sway.xyz;}vec3 aus=normalize(mat3(HK)*(wu-mit));vec3 ob=wp.xyz;vec4 vp=viewMatrix*wp;vec3 vt=normalize(mat3(viewMatrix)*wt+vec3(1e-6));vec3 se=cross(vt,normalize(vp.xyz));se=normalize(se+vec3(1e-6));float pp=-vp.z*pxh.x,wb=stil.x*(1.-.65*t_*t_)*(.8+.4*rn),br=max(wb,pp*pxh.y);vW=wb/br;vT=vt;vH=vec4(t_,rn,hs,1.);vAus=mat3(viewMatrix)*aus;vec3 objectNormal=aus;`).replace("#include <begin_vertex>","vec3 transformed=ob;").replace("#include <project_vertex>","vec4 mvPosition=vp;mvPosition.xyz+=se*position.y*br*.5;gl_Position=projectionMatrix*mvPosition;"),c.fragmentShader=P1+c.fragmentShader.replace("#include <color_fragment>","hF=farbe*(.72+.45*vH.y+.40*(vH.z-.5))*dunkel;hF=clamp(mix(hF,hF*vec3(1.28,1.02,.84),vH.x*vH.x*.5),vec3(.0016),vec3(.93));hAo=mix(.16,1.,smoothstep(.0,.85,vH.x));diffuseColor.rgb=hF;").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vAus);vec3 nonPerturbedNormal=normal;float faceDirection=1.;").replace("#include <normal_fragment_maps>","").replace("#include <lights_physical_pars_fragment>",`#include <lights_physical_pars_fragment>
void RE_Direct_Haar(const in IncidentLight directLight,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in PhysicalMaterial material,inout ReflectedLight reflectedLight){vec3 L=directLight.direction;float no=dot(normalize(vAus),L),vor=smoothstep(-.6,.30,no),tief=exp(-(1.-vH.x)*dichte/max(.30,no*.8+.25))*vor;reflectedLight.directDiffuse+=directLight.color*haarS(L,geometryViewDir,normalize(vT),hF,tief)*tief;}
#undef RE_Direct
#define RE_Direct RE_Direct_Haar
`).replace("#include <aomap_fragment>","{vec3 wn=inverseTransformDirection(normalize(vAus),viewMatrix);vec3 e=max(vec3(0.),sh[0]*.886227+2.*.511664*(sh[1]*wn.y+sh[2]*wn.z+sh[3]*wn.x)+2.*.429043*(sh[4]*wn.x*wn.y+sh[5]*wn.y*wn.z+sh[7]*wn.x*wn.z)+sh[6]*(.743125*wn.z*wn.z-.247708)+.429043*sh[8]*(wn.x*wn.x-wn.y*wn.y));vec3 vd=normalize(vViewPosition);float gl=sqrt(max(0.,1.-pow(dot(normalize(vT),vd),2.)));reflectedLight.indirectDiffuse=e*(sqrt(hF)*hF*.55+hF*.25+.010*gl)*hAo;reflectedLight.indirectSpecular=vec3(0.);}")},a.customProgramCacheKey=()=>"haar"+(r.tm?1:0);let l=new Gt(r.g.clone(),a);return l.geometry.instanceCount=r.n,l.frustumCulled=!1,l.receiveShadow=!0,l.castShadow=!1,l.matrixAutoUpdate=!1,l.renderOrder=1,l.userData={u:o,q:r},l}var zd=new U,wM=new $e;function Bd(i,e,t,n=1){for(let r of i.haare||[]){if(r.visible=i.g.visible,!r.visible)continue;let{u:s,q:a}=r.userData,o=i.b,l=(h,d)=>{o[d].updateWorldMatrix(!0,!1),h.multiplyMatrices(o[d].matrixWorld,i.INV[d])};if(l(s.HK.value,Yt.Head),l(s.HJ.value,Yt.jaw),s.lang.value&&l(s.HB.value,Yt.Spine1),i.kopf)for(let h=0;h<6;h++)s.mo.value[h]=i.kopf.morphTargetInfluences[h];zd.setFromMatrixPosition(o[Yt.Head].matrixWorld);let c=Math.max(.15,zd.distanceTo(e.position)),u=2*Math.tan(e.fov*Math.PI/360)/t;s.pxh.value.set(u,.72);let f=s.stil.value.x/(u*c);r.geometry.instanceCount=Math.max(60,Math.floor(a.n*Math.min(1,Math.max(.035,f*3.6*n))))}}var{sin:xn,cos:nu,PI:qn,abs:D1,min:AM,max:EM,floor:Vd}=Math,Gd=(i,e=0,t=1)=>i<e?e:i>t?t:i,kd=(i,e,t)=>i+(e-i)*t,Jl=(i,e,t)=>(t=Gd((t-i)/(e-i)),t*t*(3-2*t)),Cn=i=>{let e=xn(i*127.1+311.7)*43758.5453;return e-Vd(e)},iu=new U(0,1,0);function Hd(i){let{sz:e,D:t,ding:n,cam:r,Z:s,G:a,puls:o,puls2:l,welt:c,armIK:u,stell:f,X:h,M:d,MI:v,FL:M,stufe:m,rauchT:g,schwenk:S,requ:C,lin:E,W:R,P:T,hell:p,druckT:w,auto:N,AU:D}=i,H=(()=>{let G=document.createElement("canvas");G.width=512,G.height=232;let Y=G.getContext("2d"),ge=Y.createLinearGradient(0,0,512,232);ge.addColorStop(0,"#cfe6d2"),ge.addColorStop(.5,"#e9efd8"),ge.addColorStop(1,"#bfdcc6"),Y.fillStyle=ge,Y.fillRect(0,0,512,232),Y.strokeStyle="#3f8a5c",Y.lineWidth=1;for(let j=0;j<26;j++){Y.globalAlpha=.35,Y.beginPath();for(let ue=0;ue<=512;ue+=8){let fe=116+xn(ue*.03+j*.24)*(20+j*3.4);ue?Y.lineTo(ue,fe):Y.moveTo(ue,fe)}Y.stroke()}Y.globalAlpha=1,Y.lineWidth=8,Y.strokeStyle="#22603c",Y.strokeRect(12,12,488,208),Y.lineWidth=2,Y.strokeRect(22,22,468,188),Y.fillStyle="#f3f6e8",Y.beginPath(),Y.ellipse(256,116,74,84,0,0,7),Y.fill(),Y.stroke(),Y.fillStyle="#22603c";let b=256,x=118,L=78;Y.beginPath(),Y.moveTo(b-L*.42,x-L*.5),Y.lineTo(b+L*.42,x-L*.5),Y.lineTo(b+L*.3,x+L*.62),Y.lineTo(b-L*.3,x+L*.62),Y.fill(),Y.beginPath(),Y.roundRect(b-L*.5,x-L*.7,L,L*.2,4),Y.fill(),Y.fillStyle="#e9efd8",Y.fillRect(b-L*.38,x-L*.12,L*.76,L*.34),Y.fillStyle="#22603c",Y.font='900 60px "Dela Gothic One",Impact,sans-serif',Y.textAlign="center";for(let j of[88,424])Y.fillText("100",j,92);Y.font='900 26px "Dela Gothic One",Impact,sans-serif';for(let j of[88,424])Y.fillText("LATTE",j,186);let ee=new pr(G);return ee.colorSpace=Nn,ee.anisotropy=8,ee})(),X=(G,Y="bild")=>(G.onBeforeCompile=ge=>{ge.uniforms.sh=Oi.sh,ge.fragmentShader=`uniform vec3 sh[9];
`+ge.fragmentShader.replace("#include <aomap_fragment>","{vec3 wn=inverseTransformDirection(normal,viewMatrix);reflectedLight.indirectDiffuse+=max(vec3(0.),sh[0]*.886+1.023*(sh[1]*wn.y+sh[2]*wn.z+sh[3]*wn.x))*material.diffuseColor*.32;}")},G.customProgramCacheKey=()=>Y,G),B=(G,Y,ge,b)=>{let x=new Qn(ge,Y,G);return x.geometry.setAttribute("s",new jn(new Float32Array(Array.from({length:G*4},(L,ee)=>Cn(ee*1.37+G))),4)),x.frustumCulled=!1,x.renderOrder=b,x.visible=!1,e.add(x),x},q=B(m?300:130,new en({side:Tn,uniforms:{ze:{value:0},t:{value:H},li:{value:new ke},m:{value:new U},an:{value:1}},vertexShader:"attribute vec4 s;uniform float ze;uniform float an;uniform vec3 m;varying vec2 u;varying float n;varying float sh;void main(){u=uv;float l=ze*(.62+s.y*.36);vec3 p=m+vec3((s.x-.5)*11.+sin(ze*1.5+s.w*20.)*.32,5.2-mod(l+s.z*5.4,5.4),(s.w-.5)*9.+cos(ze*1.2+s.x*20.)*.32);float a=ze*(1.6+s.x*3.4)+s.y*9.,b=ze*(1.+s.w*2.4)+s.z*9.;vec3 q=vec3(position.xy*vec2(.235,.107),0.);q.z=.016*cos(position.x*3.1416*1.4+ze*6.*(s.y-.3)+s.x*6.);q=mat3(cos(b),0.,-sin(b),0.,1.,0.,sin(b),0.,cos(b))*(mat3(1.,0.,0.,0.,cos(a),sin(a),0.,-sin(a),cos(a))*q);n=abs(cos(a)*cos(b));sh=.6+.4*sin(position.x*5.+a);gl_Position=projectionMatrix*viewMatrix*vec4(p+q*step(s.z*.999,an),1.);}",fragmentShader:"varying vec2 u;varying float n;varying float sh;uniform sampler2D t;uniform vec3 li;void main(){vec3 c=texture2D(t,u).rgb;gl_FragColor=vec4(c*li*(.55+1.25*pow(max(n,0.),1.6))*sh,1.);}"}),new vn(1,1,5,1),2),K=(()=>{let G=[],Y=[],ge=[];for(let L=0;L<9;L++){let ee=(L/8-.5)*1.75,j=(L-9/2)*.0016;for(let ue=0;ue<=6;ue++)for(let fe of[-1,1]){let Q=.012+ue/6*.15,re=fe*.0345,ye=.01*xn(ue/6*qn),Le=G.length/3;G.push(re*nu(ee)+Q*xn(ee),Q*nu(ee)-re*xn(ee),j+ye),Y.push(ue/6,fe*.5+.5),ue<6&&fe===-1&&ge.push(Le,Le+1,Le+2,Le+1,Le+3,Le+2)}}let x=new wn;return x.setAttribute("position",new gn(G,3)),x.setAttribute("uv",new gn(Y,2)),x.setIndex(ge),x.computeVertexNormals(),x})(),ie=X(new hi({map:H,side:Tn,roughness:.8})),W=[0,1,2,3].map(()=>{let G=new Gt(K,ie);return G.castShadow=!0,G.visible=!1,e.add(G),G}),se=new Ji(.165,.028,.075),J=[1,1,0,0,1,1].map(G=>G?X(new hi({color:E(.42,.5,.4),roughness:.9})):ie),ne=new Qn(se,J,70);ne.castShadow=ne.receiveShadow=!0,ne.frustumCulled=!1,ne.visible=!1,e.add(ne);{let G=new ut,Y=new an,ge=new On,b=0;for(let x=0;x<5&&b<70;x++){let L=4-x;for(let ee=-L;ee<=L;ee++)for(let j=-1;j<=1;j++)b>=70||D1(j)>1-(x>3)||(Y.setFromEuler(ge.set(0,(Cn(b)-.5)*.35,0)),G.compose(new U(ee*.172+(Cn(b+5)-.5)*.02,.014+x*.0285,j*.082+(Cn(b+9)-.5)*.012),Y,new U(1,1,1)),ne.setMatrixAt(b++,G))}ne.count=b}let _e=n("butterscheibe"),xe=new Qn(_e.geometry,_e.material,48);xe.castShadow=!0,xe.frustumCulled=!1,xe.visible=!1,e.add(xe);let je=B(m?320:140,new en({transparent:!0,depthWrite:!1,blending:Mi,uniforms:{ze:{value:0},x:{value:[new U(0,-9,0),new U(0,-9,0),new U(0,-9,0)]}},vertexShader:"attribute vec4 s;uniform float ze;uniform vec3 x[3];varying float a;varying vec2 u;vec3 ort(float l){int k=int(s.z*2.999);vec3 v=vec3((s.x-.5)*.9,1.9+s.y*1.5,(s.w-.5)*.9);float t=l*.42;return x[k]+v*t-vec3(0.,3.4*t*t,0.);}void main(){u=uv;float l=fract(s.w*7.3+s.x+ze*2.3);vec4 c=viewMatrix*vec4(ort(l),1.),d=viewMatrix*vec4(ort(l+.03),1.);vec2 r=normalize(d.xy-c.xy+1e-5);float L=length(d.xy-c.xy)+.004;c.xy+=r*position.y*L*1.3+vec2(-r.y,r.x)*position.x*.0055;a=(1.-l*l);gl_Position=projectionMatrix*c;}",fragmentShader:"varying float a;varying vec2 u;void main(){gl_FragColor=vec4(vec3(9.,6.2,3.)*a*(1.-abs(u.x*2.-1.)),1.);}"}),new vn(1,1),9),le=22,O=new Qn(new vn(1,1),new en({transparent:!0,depthWrite:!1,blending:Mi,vertexShader:"varying vec2 u;varying vec3 f;void main(){u=uv*2.-1.;f=instanceColor;vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);float s=length(instanceMatrix[0].xyz);c.xy+=position.xy*s;c.z+=.035;gl_Position=projectionMatrix*c;}",fragmentShader:"varying vec2 u;varying vec3 f;void main(){float d=length(u);vec2 q=abs(u);float a=exp(-d*11.)*1.3+.55*exp(-q.x*46.)*exp(-q.y*4.5)+.55*exp(-q.y*46.)*exp(-q.x*4.5);a*=1.-smoothstep(.75,1.,d);gl_FragColor=vec4(f*a,1.);}"}),le);O.instanceColor=new jn(new Float32Array(le*3),3),O.frustumCulled=!1,O.renderOrder=10,e.add(O);let Pe=m?22:10,Ie=new Qn(new vn(1,1),new en({transparent:!0,depthWrite:!1,uniforms:{t:{value:g},f:{value:new ke}},vertexShader:"attribute vec4 d;varying vec2 u;varying float a;void main(){vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);float q=cos(d.x),s=sin(d.x);c.xy+=mat2(q,s,-s,q)*position.xy*d.y;u=uv;a=d.z*smoothstep(.15,.9,-c.z);gl_Position=projectionMatrix*c;}",fragmentShader:"varying vec2 u;varying float a;uniform sampler2D t;uniform vec3 f;void main(){float k=texture2D(t,u).a*a;gl_FragColor=vec4(f*(.55+.7*u.y),k);}"}),Pe);Ie.geometry.setAttribute("d",new jn(new Float32Array(Pe*4),4)),Ie.frustumCulled=!1,Ie.renderOrder=6,Ie.visible=!1,e.add(Ie);let Ae={lampe:new U(1,1,1)};for(let G=0;G<5;G++)n("lila","lila"+G);for(let G=0;G<3;G++)n("champ","champ"+G);for(let G of["flasche","pumpe","pumpe_v","butter","butterstapel","butterfaecher","teller"])n(G);n("riese","riese",{lampe:new U(0,1,1)});for(let G=3;G<=10;G++)n("stange","stange"+G);let Ye=new Gt(new mr(.0042,.003,1,12,14,!0),new Fi({color:E(.3,.03,.62),roughness:.06,emissive:E(.05,.004,.11)}));Ye.geometry.translate(0,-.5,0),Ye.visible=!1,Ye.frustumCulled=!1,e.add(Ye);let Zt=(()=>{let G=document.createElement("canvas");G.width=512,G.height=256;let Y=G.getContext("2d");Y.clearRect(0,0,512,256),Y.fillStyle="#f6c012",Y.font="400 210px Dreh,Impact,sans-serif",Y.textAlign="center",Y.textBaseline="middle",Y.fillText("DEA",256,136);let ge=new pr(G);return ge.colorSpace=Nn,ge.anisotropy=8,ge})(),Ve=null;if(v){Ve=new Gt(new mr(.0925,.0965,.044,20,1,!0,-.42,.84),X(new hi({map:Zt,transparent:!0,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2})));let G=on.frau.gelenk[Yt.Head];Ve.position.set(0-G[0],.728-G[1],.0135-G[2]),Ve.rotation.x=-.2,v.b[Yt.Head].add(Ve),Ve.frustumCulled=!1}let Ue=(G,Y,ge)=>new U(G,Y,ge),bt=G=>G.g.rotation.y,ot=(G,Y)=>Ue(0,0,0).setFromMatrixPosition(c(G,Y).matrixWorld),Ke=(G,Y)=>Y.applyAxisAngle(iu,bt(G)),Ze=(G,Y,ge=-1)=>Ke(G,Ue(Y==="Left"?.7:-.7,ge,-.15)),qt=0,Xe=0,Mt=0,Lt=0,Ot=0,tn=0,ln=new ut,V=new an,cn=new ut().makeScale(0,0,0),Et={lila(G,Y="Left",ge={}){if(!G.g.visible||qt>4)return;let b=Y==="Left"?1:-1,x=ge.hoch?.2:0,L=ot(G,"Neck").add(Ke(G,Ue(b*(ge.x??.23),-.17+x+.035*xn(s.s*qn)+(ge.y||0),ge.z??.3)));u(G,Y,L,Ze(G,Y),ge.w??.96),Rn(G,Y[0],"latte"),G.g.updateMatrixWorld(!0);let ee=t["lila"+qt++],j=Dr(G,Y[0],Ue(0,0,0));ee.visible=!0,ee.position.copy(j).add(Ue(0,.012,0)),ee.rotation.set(.1*xn(s.s*qn/2),bt(G),.1*xn(s.s*qn)*b)},champ(G,Y="Right",ge={}){if(!G.g.visible||Xe>2)return;let b=Y==="Left"?1:-1,x=ot(G,"Neck").add(Ke(G,Ue(b*.27,.3+.05*xn(s.s*qn),.2)));u(G,Y,x,Ze(G,Y,-.3),.97),Rn(G,Y[0],"griff"),G.g.updateMatrixWorld(!0);let L=t["champ"+Xe],ee=Dr(G,Y[0],Ue(0,0,0));L.visible=!0,L.rotation.set(.1,bt(G),-b*.12+.1*xn(s.s*qn/2),"YXZ"),L.position.copy(ee).add(Ue(0,-.215,0).applyEuler(L.rotation)),je.visible=!0,je.material.uniforms.x.value[Xe++].set(.004,.4,0).applyEuler(L.rotation).add(L.position)},faecher(G,Y="Right",ge={}){if(!G.g.visible||Mt>3)return;let b=Y==="Left"?1:-1,x=xn(s.s*qn),L=ot(G,"Neck").add(Ke(G,Ue(b*(.2+.05*x),-.02+.03*x,.3)));u(G,Y,L,Ze(G,Y),.96),Rn(G,Y[0],"griff"),G.g.updateMatrixWorld(!0);let ee=W[Mt++];ee.visible=!0,ee.position.copy(Dr(G,Y[0],Ue(0,0,0))),ee.rotation.set(-.15,bt(G)-b*.15,-b*.1+.28*x,"YXZ")},pumpe(G,Y={}){if(!G.g.visible)return;let ge=Jl(0,.12,s.s%2)*(1-Jl(.12,.34,s.s%2)),b=Ke(G,Ue(.42+.05*xn(s.s*qn/2),1,.28)).normalize(),x=ot(G,"Neck").add(Ke(G,Ue(-.17,-.3,.27)));u(G,"Right",x,Ze(G,"Right",-.4),1),Rn(G,"R","griff"),G.g.updateMatrixWorld(!0);let L=Dr(G,"R",Ue(0,0,0)),ee=t.pumpe,j=t.pumpe_v;V.setFromUnitVectors(Ue(0,0,1),b),ee.visible=j.visible=!0,ee.quaternion.copy(V),j.quaternion.copy(V);let ue=Ue(0,-.03,-.075).applyQuaternion(V);ee.position.copy(L).sub(ue),j.position.copy(ee.position).addScaledVector(b,-.075*ge),u(G,"Left",Ue(0,0,.325).applyQuaternion(V).add(j.position),Ze(G,"Left"),1),Rn(G,"L","griff");let fe=Y.schuss&&s.s%4<.35?1-s.s%4/.35:0;fe>0&&Ot<le&&Et.funkel(Ue(0,.052,.72).applyQuaternion(V).add(ee.position),1.1*fe,E(26*fe,15*fe,6*fe))},butterTelefon(G){let Y=xn(s.s*qn),ge=ot(G,"Head"),b=ge.clone().add(Ke(G,Ue(-.165,0+.006*Y,.05)));u(G,"Right",b,Ze(G,"Right",-.55),1),Rn(G,"R","latte"),G.g.updateMatrixWorld(!0);let x=t.butterstapel;x.visible=!0,x.scale.setScalar(1.22),x.position.copy(ge).add(Ke(G,Ue(-.15,.035+.006*Y,.06))),x.rotation.set(0,bt(G)+.55,qn/2+.28+.04*Y,"YXZ")},butterFaecher(G,Y="Left"){let ge=Y==="Left"?1:-1,b=xn(s.s*qn),x=ot(G,"Neck").add(Ke(G,Ue(ge*(.21+.05*b),-.08+.04*b,.33)));u(G,Y,x,Ze(G,Y),1),Rn(G,Y[0],"griff"),G.g.updateMatrixWorld(!0);let L=t.butterfaecher;L.visible=!0,L.position.copy(Dr(G,Y[0],Ue(0,0,0))),L.rotation.set(-.12,bt(G)-ge*.15,-ge*.1+.25*b,"YXZ")},butterRegen(G){let Y=s.s*2%1,ge=Jl(0,.5,Y)*(1-Jl(.55,1,Y)),b=ot(G,"Neck"),x=b.clone().add(Ke(G,Ue(.05,-.3,.38))),L=t.butterstapel;u(G,"Left",x.clone().add(Ke(G,Ue(.055,-.045,-.02))),Ze(G,"Left"),1),Rn(G,"L","offen"),L.visible=!0,L.scale.setScalar(1.22),L.position.copy(x),L.rotation.set(.12,bt(G)+.15,0,"YXZ");let ee=x.clone().add(Ke(G,Ue(-.06+.03*ge,.125+.05*ge,-.02+.17*ge)));u(G,"Right",ee,Ze(G,"Right",-.5),1),Rn(G,"R","offen"),xe.visible=!0;let j=xe.count,ue=s.s*4;for(let fe=0;fe<j;fe++){let Q=Vd(ue)-fe,re=(ue-Q)*.25*60/95;if(Q<0||re<0){xe.setMatrixAt(fe,cn);continue}let ye=Ue((Cn(Q)-.5)*2,2+Cn(Q+3)*1.7,.25+Cn(Q+7)*1).applyAxisAngle(iu,bt(G)),Le=x.clone().add(Ue(0,.08,0)).addScaledVector(ye,re);Le.y-=4.9*re*re,Le.y<.01&&(Le.y=.008),V.setFromEuler(new On(Le.y<.012?0:re*(7+Cn(Q+1)*6),Cn(Q+2)*6,Le.y<.012?0:re*(4+Cn(Q+5)*5))),ln.compose(Le,V,Ue(1,1,1)),xe.setMatrixAt(fe,ln)}xe.instanceMatrix.needsUpdate=!0},geld(G=1,Y=-3.4){q.visible=!0,q.material.uniforms.m.value.set(0,0,Y),q.material.uniforms.an.value=G},berg(G,Y,ge=0){ne.visible=!0,ne.position.set(G,0,Y),ne.rotation.y=ge},qualm(G=1){if(!D.visible)return;Ie.visible=!0;let Y=Ie.geometry.attributes.d,ge=Ue(0,0,0);for(let b=0;b<Pe;b++){let x=(Cn(b+.5)+s.t*(.55+.3*Cn(b+2)))%1,L=b%2?1:-1;ge.set(L*(.86+x*.5*Cn(b+4)),.18+x*(.55+Cn(b+6)*.7),-1.42-x*(1.4+Cn(b+8)*1.6)).applyAxisAngle(iu,D.rotation.y).add(D.position),Ie.setMatrixAt(b,ln.makeTranslation(ge.x,ge.y,ge.z)),Y.setXYZW(b,Cn(b+3)*6+s.t*(Cn(b)-.5),.5+x*2.3,xn(qn*Math.pow(x,.6))*.55*G,0)}Y.needsUpdate=Ie.instanceMatrix.needsUpdate=!0,Ie.material.uniforms.f.value.copy(a[1]).multiplyScalar(.1).add(new ke().copy(a[2]).multiplyScalar(.08)).add(new ke().copy(a[0]).multiplyScalar(.1))},wald(G){for(let[Y,ge,b,x]of G){if(tn>=M.length-6)break;let L=t["stange"+(3+tn)],ee=M[6+tn++];if(!L||!ee)break;let j=Y*kd(1,s.breit,.75);L.visible=ee.visible=!0,L.position.set(j,(x||0)+.54,ge),L.scale.set(1.1,1.55,1.1),L.rotation.set(-.08,.12*xn(j*3),.1*xn(s.s*qn/4+Y*2),"YXZ"),ee.quaternion.copy(L.quaternion),ee.position.set(0,.78,0).applyQuaternion(L.quaternion).add(L.position),ee.scale.set(Y>0?-1.12:1.12,1.12,1),ee.userData.u.ze.value=s.t+Y,ee.userData.u.wu.value=1,ee.material.map.offset.set(b%3/3,b<3?.5:0)}},funkel(G,Y,ge){Ot>=le||(O.setMatrixAt(Ot,ln.makeScale(Y,Y,Y).setPosition(G)),O.setColorAt(Ot++,ge))},eis(){for(let[G,Y]of[...d,v].entries()){if(!Y||!Y.g.visible)continue;let ge=Y.g.position.distanceTo(r.position),b=Gd(ge*.036,.022,.22)*(r.fov/38);(Y===v?[["Head",.075,-.045,.03],["Hips",.02,.07,.13],["LeftForeArm",0,-0,0,"LeftHand"]]:[["Spine1",.004,G===1?-.02:.03,.215],["Spine1",.055,.09,.17],["Spine1",-.05,.05,.19],["LeftHand",0,.02,0],["RightHand",0,.02,0]]).forEach(([L,ee,j,ue],fe)=>{let Q=(s.t*(1.1+.5*Cn(fe+G*7))+Cn(fe*3+G))%1,re=Q<.22?xn(Q/.22*qn):0;if(re<.05)return;let ye=Ue(ee,j,ue).applyMatrix4(c(Y,L).matrixWorld);Et.funkel(ye,b*(.6+.6*re),E(5*re,5*re,5.6*re))})}},michelle(G,Y,ge,b="sal1",x=0,L={}){if(v)return f(v,{x:G,z:Y,r:ge,c:b,ab:x,h:[["offen","locker","zeig"],["offen","hoernli","locker"]],froh:.45,wi:1.1,bl:.55,hoch:.3,...L})},becher(G,Y,ge,b,x=-1.35){let L=t.riese,ee=t.teller;L.visible=ee.visible=!0;let j=s.t*.35;for(let P of[L,ee])P.position.set(G,0,Y),P.rotation.y=j;L.material.userData.u.lampe.value.x=kd(ge,b,s.k),ee.material.userData.u.lampe.value.z=3+3*o(0,3);let ue=s.s*qn,fe=.88+.13*xn(ue*.5),Q=.335+(fe-.1)*.127+.03,re=x+qn+.42*xn(ue)+.05,ye=.86,Le=Et.michelle(G-xn(x)*-ye*-1,Y+nu(x)*-ye*-1,x,"steh",2,{eng:1,wi:1.5,bl:.35,froh:.6});return{ho:fe,ra:Q,w:ue}}};return{A:Et,vorher:()=>{qt=Xe=Mt=Lt=Ot=tn=0;for(let G of W)G.visible=!1;q.visible=ne.visible=xe.visible=je.visible=Ie.visible=Ye.visible=!1,je.material.uniforms.x.value.forEach(G=>G.set(0,-9,0))},nachher:()=>{Et.eis();for(let G=Ot;G<le;G++)O.setMatrixAt(G,cn);if(O.instanceMatrix.needsUpdate=O.instanceColor.needsUpdate=!0,O.count=le,q.visible){let G=q.material.uniforms;G.ze.value=s.t,G.li.value.copy(a[1]).add(a[2]).multiplyScalar(.1).add(new ke(.62,.58,.52))}je.material.uniforms.ze.value=s.t},strahl:Ye,v:Ue,or:ot,dr:Ke,pol:Ze,D:t}}var Wd=60/95,Kl=Wd*4,ru=.15,su=68,at=Math.sin,In=Math.cos,Tt=Math.PI,Nr=Math.abs,ni=Math.min,Sn=Math.max,Bi=Math.floor,wi=(i,e=0,t=1)=>i<e?e:i>t?t:i,z=(i,e,t)=>i+(e-i)*t,Ht=(i,e,t)=>(t=wi((t-i)/(e-i)),t*t*(3-2*t)),mi=i=>{let e=at(i*127.1+311.7)*43758.5453;return e-Bi(e)},Oa=(i,e=0)=>at(i*1.7+e)*.5+at(i*2.9+e*2.3)*.3+at(i*5.3+e*4.1)*.2,st=(i,e,t)=>new ke().setRGB(i,e,t,wr),zs=i=>new ke(i),N1=["#f8d6b4","#efc096","#d89e6e","#a86e46","#7c4c2e"],F1=["#1a1a24","#2a1c18","#4a2c1a","#7a4a22","#c88a3a","#f0cc6a","#b84a1e","#9a9aa8","#ff7ab8","#4ab4f0"],$l=["#f4f6fc","#1f2433","#8a94ac","#e0143c","#ff8a2a","#ffd24a","#3ab86a","#0f5a4a","#22b8b0","#3a8af0","#2c4482","#7a4af0","#ff7ab8","#8a5a30"];async function qd(i){let e=i.weg||"./",t=i.stufe??2,n=new Vl({canvas:i.leinwand,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!i.fest});n.shadowMap.enabled=!0,n.shadowMap.type=Wr,n.toneMapping=Si,n.outputColorSpace=wr,n.info.autoReset=!1;let r=new Yl(n,{msaa:t>1?4:t?2:0,dof:t>1?22:t?12:0}),s=new Gr;s.background=new ke(0,0,0);let a=new zn(35,1,.06,140),o=0,l=()=>i.fort?.(ni(1,++o/21)),c=(_,A={})=>new Promise((ae,ce)=>new xa().load(e+_,te=>{te.anisotropy=8,Object.assign(te,A),l(),ae(te)},null,ce));await Promise.all([Cd(e,l,Fa),tu(e,l,Fa),tu(e,l,Fa,"haare_f")]);let u=await(await fetch(e+"saetze.json")).json(),[f,h,d,v,M,m]=await Promise.all([c("haut_f.webp"),c("haut_h.webp"),c("haut_d.webp"),c("druck.webp"),c("graffiti.webp"),fetch(e+"lippen.bin").then(_=>_.arrayBuffer())]),g=new Uint8Array(m),S=Nd(t?512:256),C={};for(let[_,A,ae]of[["p","perron",.75],["u","unterfuehrung",.9],["v","vorplatz",1]])C[_]=await Fd(e,A,u,{gunzipSync:Fa,ra:S,at:M,N:t?2048:1024,naess:ae}),C[_].visible=!1,s.add(C[_]),l();let E=await Promise.all([c("../fest/nacht.webp"),c("../fest/stadt.webp")]).then(([_,A])=>{let ae=new mr(72,72,43,48,1,!0,-2,4),ce=new Gt(ae,new en({side:Bn,depthWrite:!1,uniforms:{a:{value:_},b:{value:A},h:{value:s.background}},vertexShader:"varying vec2 u;void main(){u=vec2(1.-uv.x,uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D a;uniform sampler2D b;uniform vec3 h;void main(){vec3 c=texture2D(a,u).rgb,d=texture2D(b,u).rgb;float r=smoothstep(0.,.05,u.x)*smoothstep(1.,.95,u.x);gl_FragColor=vec4(h+(c*c*1.5+d*d*1.6)*r,1.);}"}));return ce.position.set(0,19.5,-4),ce.renderOrder=-5,ce.visible=!1,s.add(ce),ce}).catch(()=>null),R=_=>{let A=new ya(16777215,0,26,.55,.75,2);return s.add(A,A.target),_&&(A.castShadow=!0,A.shadow.mapSize.set(t>1?2048:1024,t>1?2048:1024),A.shadow.camera.near=.8,A.shadow.camera.far=18,A.shadow.bias=-6e-4,A.shadow.normalBias=.012,A.shadow.radius=3),A},T=R(1),p=R(),w=R(),N=$h.value,D={},H,X,B=(_,A=1.35,ae=0)=>{H??(H=new Lr(24,{type:Fn})),X??(X=new gr(.1,120,H));let ce=[];for(let te=0;te<3;te++){N.forEach((rt,tt)=>rt.setScalar(tt===te?1:0)),za.value=te?0:.4,X.position.set(0,A,ae),X.update(n,s);let Me=24,Ee=Array.from({length:9},()=>[0,0,0]),me=new Float32Array(Me*Me*4),Oe=0;for(let rt=0;rt<6;rt++){n.readRenderTargetPixels(H,0,0,Me,Me,me,rt);for(let tt=0;tt<Me;tt++)for(let Be=0;Be<Me;Be++){let Je=(Be+.5)/Me*2-1,Ge=(tt+.5)/Me*2-1,dt=[[-1,-Ge,Je],[1,-Ge,-Je],[-Je,1,Ge],[-Je,-1,-Ge],[-Je,-Ge,1],[Je,-Ge,-1]][rt],pt=Math.hypot(...dt),[It,Ft,Pt]=dt.map(Ut=>Ut/pt),kt=4/(pt*pt*pt*Me*Me);Oe+=kt;let hn=[.282095,.488603*Ft,.488603*Pt,.488603*It,1.092548*It*Ft,1.092548*Ft*Pt,.315392*(3*Pt*Pt-1),1.092548*It*Pt,.546274*(It*It-Ft*Ft)],Qt=(tt*Me+Be)*4;for(let Ut=0;Ut<9;Ut++)for(let Kt=0;Kt<3;Kt++)Ee[Ut][Kt]+=ni(me[Qt+Kt],40)*hn[Ut]*kt}}ce.push(Ee)}return ce},q=_=>{for(let A in C)C[A].visible=A===_;E&&(E.visible=_==="v")},K=st(1,1,1),ie=(_,A,ae,ce,te,Me)=>[K,_,A,ae,ce,te,Me,K],W={haut:h,druckT:v},se=[Qr({...W,kopf:"mamba",morph:1,pal:ie(st(.014,.014,.016),st(.011,.012,.015),st(.75,.75,.73),st(.02,.024,.032),st(.018,.013,.01),st(.7,.52,.41)),gold:1,druck:-1,teile:["haende","dekollete","hoodie","kapuze","kordel","tasche","trainer","streifen","schuh","senkel","muetze_m","bommel","brille_m","kette_m","panzer_m","schmuck"],pelze:["bart_m","braue_m"]}),Qr({...W,kopf:"jeko",morph:1,druck:1,pal:ie(st(.13,.045,.42),st(.1,.105,.12),st(.75,.18,.02),st(.55,.012,.03),st(.055,.028,.013),st(.86,.72,.64)),teile:["haende","dekollete","hoodie","kapuze","kordel","tasche","shorts","beine","schuh","senkel","hoerer_j","kette_m","panzer_m","schmuck"],gold:1,pelze:["haar_j","bart_sj","braue_j"],groesse:1.05}),Qr({...W,kopf:"maho",morph:1,druck:0,pal:ie(st(.42,.012,.022),st(.035,.065,.17),st(.75,.75,.73),st(.48,.012,.022),st(.02,.012,.008),st(.66,.48,.36)),teile:["haende","arme","dekollete","trikot","kragen_t","jeans","schuh","senkel","kappe_m","kette_t","kette_h","panzer_t","schmuck"],gold:1,pelze:["haar_h","bart_sh","bart_z","braue_h"],groesse:.98})],J=(_,A,ae,ce=-1,te=1,Me)=>Qr({...W,haut:_==="afro"?d:h,kopf:_+(t>1,"_g"),druck:ce,pal:ae,teile:["haende_g","schuh_g",...A],pelze:Me,groesse:te}),ne=st(.03,.03,.034),_e=st(.72,.72,.7),xe=st(.78,.62,.52),je=st(1,1,1),le=st(.55,.38,.27),O=[J("afro",["puffer_g","kragen_p","trainer_g","muetze_a","kette_p"],ie(st(.55,.17,.01),ne,_e,ne,ne,je)),J("neutral",["hoodie_g","kapuze","jeans_g","muetze_n","brille_n"],ie(st(.02,.09,.055),st(.04,.06,.13),_e,st(.02,.09,.055),ne,le),3),J("afro",["trikot_g","arme_g","shorts_g","beine_g","kappe_a"],ie(_e,ne,st(.5,.01,.02),ne,ne,je),6,1.03),J("neutral",["puffer_g","kragen_p","jeans_g","kappe_n"],ie(st(.02,.05,.28),ne,_e,_e,ne,xe),-1,.96),J("neutral",["hoodie_g","kapuze","trainer_g","hoerer_n","brille_n"],ie(st(.35,.33,.3),ne,st(.4,.02,.02),st(.02,.02,.02),st(.05,.03,.01),xe),4,1.01,["haar_n"]),J("neutral",["trikot_g","arme_g","jeans_g","kappe_n","bart_n".slice(0,0)||"brille_n"],ie(ne,ne,ne,ne,ne,le),5,1.02),J("neutral",["puffer_g","kragen_p","trainer_g","brille_n","hoerer_n"],ie(st(.05,.05,.055),st(.06,.055,.05),_e,ne,st(.25,.24,.22),xe),7,.99,["haar_n"]),J("afro",["trikot_g","arme_g","jeans_g","hoerer_n".replace("_n","_n")],ie(ne,st(.05,.05,.06),_e,ne,ne,je),5,1)],Pe=Qr({frau:1,haut:f,druckT:v,druck:8,kopf:"michelle",morph:1,iris:st(.05,.13,.05),pal:ie(st(.012,.045,.26),K,st(.012,.012,.016),st(.014,.03,.13),st(.115,.03,.01),st(.96,.9,.86)),teile:["haende_f","dekollete_f","anzug_f","zip_f","stiefel_f","sohle_f","creolen_f","reifen_f","guertel_f","kappe_f","brille_f"],pelze:["braue_f","haar_f"],groesse:1.02}),Ie=i.figur||[1,3,2,0,0,2,3,1,5,1,10,0,0,0],Ae=Ie[0],Ye=Ae>2,Zt=zs(N1[Ae]),Ve=Ye?st(.105,.045,.022):st(.66,.42,.3),Ue=Ie[5],bt=Ue===2?["muetze_n"]:Ue===6?["hoerer_n"]:Ue?["kappe_n"]:[],ot=[["hoodie","kapuze","kordel","tasche"],["trikot","kragen_t","arme","dekollete"],["puffer","kragen_p"]][Ie[7]%3],Ke=[["jeans"],["trainer"],["shorts","beine"]][Ie[9]%3],Ze=Qr({...W,haut:Ye?d:h,kopf:"neutral",morph:1,druck:Ie[7]%3===2?-1:2,pal:ie(zs($l[Ie[8]%14]),zs($l[Ie[10]%14]),zs($l[Ie[11]%14]),zs($l[Ie[6]%14]),zs(F1[Ie[2]%10]),st(wi(Zt.r/Ve.r,.2,1.5),wi(Zt.g/Ve.g,.2,1.5),wi(Zt.b/Ve.b,.2,1.6))),teile:["haende","schuh","senkel",...ot,...Ke,...bt,...Ie[3]?["brille_n"]:[],...Ie[16]===3?["kette_t"]:[]],pelze:["braue_n",...Ie[1]&&Ue!==2&&(!Ue||Ue===6)?["haar_n"]:Ie[1]?["haar_u"]:[],...Ie[4]?["bart_n"]:[]]});Ze.o.pelze.length;let qt=[...se,...O,Ze,Pe];t<2&&O.forEach(_=>_.fern.castShadow=!1),qt.forEach(_=>{_.g.visible=!1,_.boden=(_.o.frau?.856:.8347)*(_.o.groesse||1),s.add(_.g),_.pelz=_.netze.find(A=>A!==_.fern&&!_.nah.includes(A)),_.haare=[..._.o.pelze||[],..._===Pe?["wimper_f"]:[]].map(A=>Od(A,_,_.o.pal[5],{teil:(_===Ze||_===Pe||se.includes(_)?1:.4)*(t>1?1:t?.6:.3)})),_.haare.forEach(A=>s.add(A))});let Xe={},Mt=(_,A=_,ae={})=>{let ce=Id(_,{haut:h,druckT:v,...ae});return ce.visible=!1,s.add(ce),Xe[A]=ce,ce},Lt=ie(st(.1,.01,.22),K,K,K,K,K),Ot=new Li;s.add(Ot),Ot.visible=!1;let tn=Mt("auto","auto",{pal:Lt,lack:1});Ot.add(tn),tn.visible=!0;let ln=tn.material.userData.u.lampe.value,V=[[.86,1.52],[-.86,1.52],[.86,-1.42],[-.86,-1.42]].map(([_,A],ae)=>{let ce=Mt("rad","rad"+ae);return ce.visible=!0,ce.position.set(_,.34,A),Ot.add(ce),ce});{let _=document.createElement("canvas");_.width=600,_.height=400;let A=_.getContext("2d");A.fillStyle="#e8e8e4",A.font="400 74px Dreh,Impact,sans-serif",A.textAlign="center",A.fillText("ULTIMATES",300,96),A.font="700 40px Inter,sans-serif",A.fillText("SZENE 7   TAKE 99",300,196),A.fillText("REGIE  M. FUCHS",300,276),A.fillText("BAHNHOF LUZERN",300,352);for(let te of[126,222,300])A.fillRect(24,te,552,4);let ae=new pr(_),ce=new Gt(new vn(.29,.193),new hi({map:ae,transparent:!0,roughness:.9}));ce.visible=!1,ce.position.set(.0204,1.42,.4668),ce.rotation.y=.06,s.add(ce),Xe.schrift=ce}let cn={value:new ke(9,8.6,8)};for(let _ of["kamera","megafon","klappe","klappe_arm","blaster","stuhl","stange"])Mt(_);Mt("kamera","kamera2"),Mt("stange","stange2");for(let _=0;_<3;_++)Mt("softbox","sb"+_,{lampF:cn.value});for(let _=0;_<4;_++)Mt("fresnel","fr"+_,{lampF:cn.value});for(let _=0;_<6;_++)Mt("taube","ta"+_);let Et=new Gt(new vn(3.6,6.6),new en({transparent:!0,depthWrite:!1,blending:Mi,uniforms:{f:{value:new ke}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform vec3 f;void main(){vec2 q=abs(u)-vec2(.42,.62);float d=length(max(q,0.))+min(max(q.x,q.y),0.);float a=exp(-abs(d)*7.);gl_FragColor=vec4(f*a*(1.-smoothstep(.75,1.,max(abs(u.x),abs(u.y)))),1.);}"}));Et.rotation.x=-Tt/2,Et.position.y=.015,Ot.add(Et);let Wt=(()=>{let _=document.createElement("canvas");_.width=1536,_.height=512;let A=_.getContext("2d"),ae=(Ee,me)=>{A.save(),A.translate(Ee%3*512,Bi(Ee/3)*256),A.beginPath(),A.rect(0,0,512,256),A.clip(),me(),A.restore()};ae(0,()=>{A.fillStyle="#d5121e",A.fillRect(0,0,512,256),A.fillStyle="#fff",A.fillRect(226,48,60,160),A.fillRect(176,98,160,60)}),ae(1,()=>{A.fillStyle="#1f6fd0",A.fillRect(0,0,256,256),A.fillStyle="#f6f7fa",A.fillRect(256,0,256,256)});let ce=(Ee,me,Oe)=>{A.fillStyle="#fff",A.beginPath(),A.moveTo(Ee-Oe*.42,me-Oe*.5),A.lineTo(Ee+Oe*.42,me-Oe*.5),A.lineTo(Ee+Oe*.3,me+Oe*.6),A.lineTo(Ee-Oe*.3,me+Oe*.6),A.fill(),A.beginPath(),A.roundRect(Ee-Oe*.5,me-Oe*.68,Oe,Oe*.2,Oe*.05),A.fill(),A.fillStyle="#b4141e",A.fillRect(Ee-Oe*.38,me-Oe*.12,Oe*.76,Oe*.34)};ae(2,()=>{A.fillStyle="#b4141e",A.fillRect(0,0,512,256),ce(256,130,150)});let te=(Ee,me,Oe,rt)=>{A.fillStyle=rt;for(let[tt,Be]of[[-90,1],[-50,.9],[-130,.9],[-12,.7],[-168,.7],[22,.42],[158,.42]]){let Je=tt*Tt/180,Ge=[],dt=[];for(let pt=0;pt<13;pt++){let It=pt/12,Ft=at(Tt*It**.8)*.13*Be*Oe*(1+.25*(pt%2)),Pt=Ee+In(Je)*It*Be*Oe,kt=me+at(Je)*It*Be*Oe;Ge.push([Pt-at(Je)*Ft,kt+In(Je)*Ft]),dt.push([Pt+at(Je)*Ft,kt-In(Je)*Ft])}A.beginPath(),[...Ge,...dt.reverse()].forEach((pt,It)=>It?A.lineTo(...pt):A.moveTo(...pt)),A.fill()}A.fillRect(Ee-4,me,8,Oe*.42)};ae(3,()=>{let Ee=A.createLinearGradient(0,0,512,0);Ee.addColorStop(0,"#0d8a3c"),Ee.addColorStop(.5,"#f2c410"),Ee.addColorStop(1,"#d0141e"),A.fillStyle=Ee,A.fillRect(0,0,512,256),te(256,160,120,"#0a2814")}),ae(4,()=>{A.fillStyle="#0d0d10",A.fillRect(0,0,512,256),A.fillStyle="#f4f2ea",A.beginPath(),A.arc(256,104,70,0,7),A.fill(),A.beginPath(),A.roundRect(214,140,84,62,12),A.fill(),A.fillStyle="#0d0d10";for(let Ee of[-1,1])A.beginPath(),A.ellipse(256+Ee*28,108,19,22,Ee*.2,0,7),A.fill();A.beginPath(),A.moveTo(256,128),A.lineTo(246,148),A.lineTo(266,148),A.fill();for(let Ee=0;Ee<5;Ee++)A.fillRect(224+Ee*15,168,4,34)}),ae(5,()=>{A.fillStyle="#3a12a0",A.fillRect(0,0,512,256),A.fillStyle="#ffd24a",A.font='900 92px "Dela Gothic One",Impact,sans-serif',A.textAlign="center",A.textBaseline="middle",A.fillText("ULTIS",256,134)});let Me=new pr(_);return Me.anisotropy=8,Me.colorSpace=Nn,Me})(),Re=_=>{let A=new vn(1.35,.82,26,12);A.translate(.675+.012,1.3,0);let ae={ze:{value:0},wu:{value:1}},ce=new hi({map:Wt.clone(),side:Tn,roughness:.75});ce.map.repeat.set(1/3,1/2),ce.map.offset.set(_%3/3,_<3?.5:0),ce.map.needsUpdate=!0,ce.emissive=new ke(.1,.1,.1),ce.emissiveMap=ce.map,ce.onBeforeCompile=Me=>{Object.assign(Me.uniforms,ae,{sh:Oi.sh}),Me.vertexShader=`uniform float ze;uniform float wu;
`+Me.vertexShader.replace("#include <beginnormal_vertex>","float fx=position.x/1.35;float ph=position.x*5.2-ze*7.5;float am=.115*fx*wu;vec3 objectNormal=normalize(vec3(-am*5.2*cos(ph+position.y*1.6),-am*1.6*cos(ph+position.y*1.6),1.));").replace("#include <begin_vertex>","vec3 transformed=position+vec3(-.06*fx*fx*wu*(1.+.5*sin(ze*3.)),-.10*fx*fx+.03*fx*sin(ph*.7),am*sin(ph+position.y*1.6)+am*.4*sin(ph*2.1+position.y*4.));"),Me.fragmentShader=`uniform vec3 sh[9];
`+Me.fragmentShader.replace("#include <aomap_fragment>","{vec3 wn=inverseTransformDirection(normal,viewMatrix);reflectedLight.indirectDiffuse+=max(vec3(0.),sh[0]*.886+1.023*(sh[1]*wn.y+sh[2]*wn.z+sh[3]*wn.x))*material.diffuseColor*.55;}")},ce.customProgramCacheKey=()=>"fahne";let te=new Gt(A,ce);return te.castShadow=!0,te.frustumCulled=!1,te.visible=!1,te.userData.u=ae,s.add(te),te},G=[0,1,2,3,4,5,0,1,2,5,1,3,4,2].map(Re),Y=Re(1),ge=(()=>{let ae=new wn,ce=new Float32Array(560*3),te=new Float32Array(560*3),Me=new Float32Array(560*2),Ee=[];for(let Be=0;Be<55;Be++)for(let Je=0;Je<10;Je++){let Ge=Be*10+Je,dt=Be*10+(Je+1)%10;Ee.push(Ge,dt,Ge+10,dt,dt+10,Ge+10)}for(let Be=0;Be<56;Be++)for(let Je=0;Je<10;Je++)Me.set([Be/56,Je/10],(Be*10+Je)*2);ae.setAttribute("position",new Ct(ce,3)),ae.setAttribute("normal",new Ct(te,3)),ae.setAttribute("uv",new Ct(Me,2)),ae.setIndex(Ee);let me=new Fi({color:st(.012,.013,.016),roughness:.28,clearcoat:.6,clearcoatRoughness:.25});me.onBeforeCompile=Be=>{Object.assign(Be.uniforms,{sh:Oi.sh}),Be.fragmentShader=`uniform vec3 sh[9];varying vec2 sU;
`+Be.fragmentShader.replace("#include <normal_fragment_maps>","{vec2 q=sU*vec2(230.,14.);q.x+=.5*mod(floor(q.y),2.);vec2 c=fract(q)-.5;normal=normalize(normal+.35*vec3(c.x,c.y,0.)*smoothstep(.1,.5,length(c)));diffuseColor.rgb*=.6+.8*(1.-smoothstep(.2,.55,length(c)));}").replace("#include <aomap_fragment>","{vec3 wn=inverseTransformDirection(normal,viewMatrix);reflectedLight.indirectDiffuse+=max(vec3(0.),sh[0]*.886+1.023*(sh[1]*wn.y+sh[2]*wn.z+sh[3]*wn.x))*material.diffuseColor*.32;}"),Be.vertexShader=`varying vec2 sU;
`+Be.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sU=uv;`)},me.customProgramCacheKey=()=>"schlange";let Oe=new Gt(ae,me);Oe.castShadow=!0,Oe.frustumCulled=!1,Oe.visible=!1,s.add(Oe);let rt=[0,1].map(()=>{let Be=new Gt(new ga(.0034,8,6),new Hr({color:st(.9,.5,.02)}));return Oe.add(Be),Be}),tt=new Gt(new Ji(.004,.0015,.05),new Hr({color:st(1.2,.02,.03)}));return Oe.add(tt),{s:Oe,neu(Be,Je){let Ge=Be.b,dt=(Kt,jt,ri,Zn)=>new U(jt,ri,Zn).applyMatrix4(Ge[Yt[Kt]].matrixWorld),pt=at(Je*1.3),It=[dt("LeftArm",.1,-.16+.02*pt,.04),dt("LeftArm",.05,-.02,.085),dt("LeftShoulder",.13,.085,.045),dt("Neck",.085,.03,-.045),dt("Neck",-.015,.035,-.125),dt("Neck",-.115,.02,-.05),dt("RightShoulder",-.13,.095,.075),dt("RightShoulder",-.15,0,.17),dt("RightShoulder",-.14+.02*pt,-.1,.19),dt("RightShoulder",-.09+.03*pt,-.15+.02*at(Je*2),.225),dt("RightShoulder",-.05+.05*pt,-.1+.02*at(Je*2),.29),dt("RightShoulder",-.04+.08*pt,-.05+.03*at(Je*2),.36)],Ft=new ma(It,!1,"centripetal"),Pt=new U(0,1,0),kt=new U,hn=new U,Qt=new U,Ut=new U;for(let Kt=0;Kt<56;Kt++){let jt=Kt/55;Ft.getPointAt(jt,kt),Ft.getTangentAt(jt,hn),Qt.crossVectors(hn,Pt).normalize(),Ut.crossVectors(Qt,hn).normalize(),Pt.copy(Ut);let ri=(.021*Ht(0,.35,jt)+.004)*(jt>.9?z(1,1.32,at((jt-.9)*10*Tt)):1)*(jt>.985?.45:1)*(jt>.86&&jt<.92?.86:1),Zn=jt>.9?.72:1;for(let si=0;si<10;si++){let Dn=si/10*2*Tt,vi=In(Dn),Ai=at(Dn),sr=(Kt*10+si)*3;for(let[ar,Fr,Gi]of[[0,Qt.x,Ut.x],[1,Qt.y,Ut.y],[2,Qt.z,Ut.z]])ce[sr+ar]=kt.getComponent(ar)+(Fr*vi+Gi*Ai*Zn)*ri,te[sr+ar]=Fr*vi+Gi*Ai}Kt===53&&(rt[0].position.copy(kt).addScaledVector(Qt,.021).addScaledVector(Ut,.01),rt[1].position.copy(kt).addScaledVector(Qt,-.021).addScaledVector(Ut,.01)),Kt===55&&(tt.position.copy(kt).addScaledVector(hn,.02),tt.lookAt(kt.clone().add(hn)),tt.visible=Je*1.6%1<.28)}ae.attributes.position.needsUpdate=ae.attributes.normal.needsUpdate=!0}}})(),b=(()=>{let A=new Uint8Array(65536),ae=[...Array(4)].map((te,Me)=>{let Ee=4<<Me,me=Array.from({length:Ee*Ee},Math.random);return(Oe,rt)=>{Oe*=Ee,rt*=Ee;let tt=Bi(Oe),Be=Bi(rt),Je=Oe-tt,Ge=rt-Be;Je=Je*Je*(3-2*Je),Ge=Ge*Ge*(3-2*Ge);let dt=(pt,It)=>me[pt%Ee+It%Ee*Ee];return z(z(dt(tt,Be),dt(tt+1,Be),Je),z(dt(tt,Be+1),dt(tt+1,Be+1),Je),Ge)}});for(let te=0;te<128;te++)for(let Me=0;Me<128;Me++){let Ee=Me/128,me=te/128,Oe=1-ni(1,Math.hypot(Ee-.5,me-.5)*2),rt=ae[0](Ee,me)*.5+ae[1](Ee,me)*.25+ae[2](Ee,me)*.15+ae[3](Ee,me)*.1,tt=(te*128+Me)*4;A[tt]=A[tt+1]=A[tt+2]=255,A[tt+3]=255*wi(Ht(0,.7,Oe)*(rt*1.9-.45))}let ce=new ci(A,128,128);return ce.magFilter=sn,ce.minFilter=fi,ce.generateMipmaps=!0,ce.needsUpdate=!0,ce})(),x=t?26:12,L=new Qn(new vn(1,1),new en({transparent:!0,depthWrite:!1,uniforms:{t:{value:b},f1:{value:new ke},f2:{value:new ke},f3:{value:new ke},st:{value:1}},vertexShader:"attribute vec4 d;varying vec2 u;varying float a;varying float m;varying vec3 w;void main(){vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);float q=cos(d.x),s=sin(d.x);vec2 p=mat2(q,s,-s,q)*position.xy*d.y;u=uv;a=d.z*smoothstep(.25,1.6,-c.z);m=d.w;c.xy+=p;w=vec3(uv-.5,0.);gl_Position=projectionMatrix*c;}",fragmentShader:"varying vec2 u;varying float a;varying float m;uniform sampler2D t;uniform vec3 f1;uniform vec3 f2;uniform vec3 f3;uniform float st;void main(){float k=texture2D(t,u).a*a*st;vec3 c=mix(f1,f2,m)*(.6+.8*u.y)+f3*.5;gl_FragColor=vec4(c,k);}"}),x);L.geometry.setAttribute("d",new jn(new Float32Array(x*4),4)),L.frustumCulled=!1,L.renderOrder=5,s.add(L);let ee=new en({transparent:!0,depthWrite:!1,blending:Mi,side:Tn,uniforms:{ra:{value:S},ze:Xl},vertexShader:"attribute vec3 f;varying vec3 vF;varying vec2 u;varying float k;varying vec3 vp;void main(){u=uv;vF=instanceColor;vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vec3 n=normalize(mat3(instanceMatrix)*normal);k=abs(dot(n,normalize(cameraPosition-w.xyz)));vp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"varying vec3 vF;varying vec2 u;varying float k;varying vec3 vp;uniform sampler2D ra;uniform float ze;void main(){float n=texture2D(ra,vec2(vp.x+vp.z,vp.y)*.09+vec2(ze*.02,-ze*.012)).a*.7+.55*texture2D(ra,vec2(vp.x-vp.z,vp.y)*.21+ze*.03).g;gl_FragColor=vec4(vF*pow(max(k,0.),2.2)*pow(max(u.y,0.),1.6)*n*.55,1.);}"}),j=new mr(.06,1,1,28,1,!0);j.translate(0,-.5,0);let ue=10,fe=new Qn(j,ee,ue);fe.instanceColor=new jn(new Float32Array(ue*3),3),fe.frustumCulled=!1,fe.renderOrder=6,s.add(fe);let Q=new Qn(new vn(1,1),new en({transparent:!0,depthWrite:!1,blending:Mi,uniforms:{},vertexShader:"varying vec2 u;varying vec3 f;void main(){u=uv*2.-1.;f=instanceColor;vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);float s=length(instanceMatrix[0].xyz);c.xy+=position.xy*s;c.z+=.12;gl_Position=projectionMatrix*c;}",fragmentShader:"varying vec2 u;varying vec3 f;void main(){float d=length(u);float a=exp(-d*7.)*1.2+exp(-d*2.6)*.10*(1.-smoothstep(.7,1.,d));gl_FragColor=vec4(f*a,1.);}"}),ue);Q.instanceColor=new jn(new Float32Array(ue*3),3),Q.frustumCulled=!1,Q.renderOrder=7,s.add(Q);let re=(_,A,ae,ce)=>{let te=new Qn(ae,A,_);return te.geometry.setAttribute("s",new jn(new Float32Array(Array.from({length:_*4},Math.random)),4)),te.frustumCulled=!1,te.renderOrder=ce,te.visible=!1,s.add(te),te},ye=re(150,new en({transparent:!0,depthWrite:!1,blending:Mi,uniforms:{t:{value:b},ze:{value:0},an:{value:0},x:{value:[new U,new U,new U,new U]}},vertexShader:"attribute vec4 s;uniform float ze;uniform float an;uniform vec3 x[4];varying vec2 u;varying float l;varying float a;void main(){u=uv;l=fract(s.x+ze*(1.5+s.y*.6));int k=int(s.z*3.999);vec3 p=x[k];float h=l*4.4*an;p.y+=h;p.x+=(s.w-.5)*(.12+l*.9)*an;p.z+=(s.y-.5)*(.12+l*.7)*an;vec4 c=viewMatrix*vec4(p,1.);float q=s.w*6.28+ze*3.*(s.y-.5);c.xy+=mat2(cos(q),sin(q),-sin(q),cos(q))*position.xy*(.35+l*1.7)*an;a=smoothstep(0.,.08,l)*(1.-l)*an;gl_Position=projectionMatrix*c;}",fragmentShader:"uniform sampler2D t;varying vec2 u;varying float l;varying float a;void main(){float k=texture2D(t,u).a;k=k*k*a;vec3 f=mix(vec3(9.,4.6,1.3),vec3(3.4,.55,.05),smoothstep(.1,.7,l));gl_FragColor=vec4(f*k,1.);}"}),new vn(1,1),8),Le=re(420,new en({transparent:!0,depthWrite:!1,blending:Mi,uniforms:{ze:{value:0},an:{value:0},x:{value:[new U,new U]}},vertexShader:"attribute vec4 s;uniform float ze;uniform float an;uniform vec3 x[2];varying float a;varying vec2 u;vec3 ort(float l){vec3 p=x[s.z>.5?1:0];vec3 v=vec3((s.x-.5)*3.4,4.6+s.y*3.6,(s.w-.5)*3.4);float t=l*1.35;return p+v*t-vec3(0.,4.9*t*t,0.);}void main(){u=uv;float l=fract(s.w*7.3+s.x+ze*.75);vec4 c=viewMatrix*vec4(ort(l),1.),d=viewMatrix*vec4(ort(l+.018),1.);vec2 r=normalize(d.xy-c.xy+1e-5);float L=length(d.xy-c.xy)+.012;c.xy+=r*position.y*L*1.4+vec2(-r.y,r.x)*position.x*.012;a=(1.-l*l)*an*step(s.y,an);gl_Position=projectionMatrix*c;}",fragmentShader:"varying float a;varying vec2 u;void main(){gl_FragColor=vec4(vec3(9.,5.2,2.)*a*(1.-abs(u.x*2.-1.)),1.);}"}),new vn(1,1),9),P=re(520,new en({side:Tn,uniforms:{ze:{value:0},an:{value:0},li:{value:new ke(1,1,1)},m:{value:new U}},vertexShader:"attribute vec4 s;uniform float ze;uniform vec3 m;varying vec3 f;varying float n;void main(){float l=ze*(.55+s.y*.35);vec3 p=m+vec3((s.x-.5)*13.+sin(ze*1.3+s.w*20.)*.35,8.5-mod(l+s.z*8.5,8.5),(s.w-.5)*11.+cos(ze*1.1+s.x*20.)*.35);float a=ze*(3.+s.x*5.)+s.y*9.,b=ze*(2.+s.w*4.)+s.z*9.;vec3 q=vec3(position.xy*vec2(.045,.028),0.);q=mat3(cos(b),0.,-sin(b),0.,1.,0.,sin(b),0.,cos(b))*(mat3(1.,0.,0.,0.,cos(a),sin(a),0.,-sin(a),cos(a))*q);n=abs(cos(a)*cos(b));f=s.z<.3?vec3(1.,.72,.12):s.z<.5?vec3(.9,.03,.08):s.z<.7?vec3(.1,.75,.25):s.z<.85?vec3(.1,.35,1.):vec3(.95);gl_Position=projectionMatrix*viewMatrix*vec4(p+q,1.);}",fragmentShader:"varying vec3 f;varying float n;uniform vec3 li;void main(){gl_FragColor=vec4(f*li*(.25+1.1*pow(max(n,0.),3.)),1.);}"}),new vn(1,1),2),I={t:0,b:0,s:0,sp:0,k:0,breit:1},de=(_=0,A=5)=>{let ae=((I.s+_)%1+1)%1;return Math.exp(-ae*A)},be=(_=0,A=4)=>{let ae=((I.s+_)/2%1+1)%1;return Math.exp(-ae*2*A)},ve=new U,Ce=new U,qe=new U,he=new an,ct=new an,We=new an,Ne=new an,xt=new U(0,0,1),Bt=(_,A)=>{let ae=_.b[Yt[A]];return ae.updateWorldMatrix(!0,!1),ae};function Jn(_,A){_.parent.getWorldQuaternion(We),Ne.copy(We).invert(),_.quaternion.premultiply(Ne.multiply(A).multiply(We))}function Va(_,A,ae=.8){let ce=Bt(_,"Head");ce.getWorldPosition(ve),ce.getWorldQuaternion(he),Ce.copy(xt).applyQuaternion(he),qe.copy(A).sub(ve).normalize();let te=Ce.angleTo(qe);ct.setFromUnitVectors(Ce,qe),te>1.15&&(ae*=Sn(0,1-(te-1.15)/.8)),ae*=ni(1,.95/Sn(te,.01));let Me=new an;Jn(_.b[Yt.Neck],Me.clone().slerp(ct,ae*.42)),Bt(_,"Head").getWorldQuaternion(he),Ce.copy(xt).applyQuaternion(he),ct.setFromUnitVectors(Ce,qe),Jn(_.b[Yt.Head],Me.clone().slerp(ct,ae*.75))}let Ga={};function gi(_,A,ae,ce,te=1,Me){let Ee=Bt(_,A+"Arm"),me=_.b[Yt[A+"ForeArm"]],Oe=_.b[Yt[A+"Hand"]],rt=_.o.groesse||1,tt=me.position,Be=Oe.position,Je=tt.length()*rt,Ge=Be.length()*rt,dt=new U().setFromMatrixPosition(Ee.matrixWorld),pt=ae.clone().sub(dt),It=ni(pt.length(),(Je+Ge)*.995);pt.normalize();let Ft=wi((Je*Je+It*It-Ge*Ge)/(2*Je*It),-1,1),Pt=ce.clone().addScaledVector(pt,-ce.dot(pt)).normalize(),kt=dt.clone().addScaledVector(pt,Je*Ft).addScaledVector(Pt,Je*Math.sqrt(Sn(0,1-Ft*Ft))),hn=dt.clone().addScaledVector(pt,It),Qt=(Ut,Kt,jt)=>{Ut.parent.updateWorldMatrix(!0,!1),Ut.parent.getWorldQuaternion(he);let ri=Kt.clone().normalize().applyQuaternion(he);ct.setFromUnitVectors(ri,jt);let Zn=he.clone().invert().multiply(ct).multiply(he);Ut.quaternion.slerp(Zn,te),Ut.updateMatrixWorld(!0)};Qt(_.b[Yt[A+"Arm"]],tt,kt.clone().sub(dt).normalize()),Qt(me,Be,hn.clone().sub(kt).normalize()),Me?(me.getWorldQuaternion(he),Oe.quaternion.slerp(he.invert().multiply(Me),te)):Oe.quaternion.slerp(new an,te*.7),Oe.updateMatrixWorld(!0)}let ks=(_,A)=>g[wi(_,0,g.length/2-1)*2+A]/255,es=0;function Kn(_,A){if(!A){_.g.visible=!1;return}A.rap&&!I.star&&(I.star=_);let ae=_.g;ae.visible=!0;let ce=A.eng?1:I.breit;ae.position.set((A.x||0)*ce,_.boden+(A.y||0),A.z||0),ae.rotation.set(0,A.r||0,0);let te=(I.s+(A.ab||0))*Wd*(A.te||1);Pd(_,A.c||"steh",te,1,!!A.weg);let Me=_.b,Ee=Yt,me=A.wi??1,Oe=de(A.n0||0,4.2),rt=new On;Me[Ee.Spine].quaternion.multiply(he.setFromEuler(rt.set(.05*me*Oe,.06*me*at(I.s*Tt/2+(A.ab||0)),.03*me*at(I.s*Tt)))),Me[Ee.Head].quaternion.multiply(he.setFromEuler(rt.set(.16*me*Oe-.03,0,.04*me*at(I.s*Tt/2)))),A.arm&&A.arm(_);let tt=A.h||["locker","locker"],Be=Bi(I.s/2+(A.ab||0)),Je=Ge=>Array.isArray(Ge)?Ge[(Be%Ge.length+Ge.length)%Ge.length]:Ge;if(Rn(_,"L",Je(tt[0])),Rn(_,"R",Je(tt[1])),ae.updateMatrixWorld(!0),A.ik&&A.ik(_),A.bl!==0&&Va(_,A.ziel||a.position,A.bl??.8),_.kopf){let Ge=_.kopf.morphTargetInfluences,dt=I.sp*30,pt=Bi(dt),It=dt-pt,Ft=(Gi,Ei)=>z(ks(pt+Gi,Ei),ks(pt+Gi+1,Ei),It),Pt=A.rap?Ft(0,0):0,kt=A.rap?Ht(.06,.96,Pt*.58+Ft(1,0)*.28+Ft(-1,0)*.14):0,hn=Ft(0,1)*.56+Ft(1,1)*.28+Ft(2,1)*.16,Qt=qt.indexOf(_)+1,Ut=I.t+mi(Qt)*13,jt=Ut/(2.8+.9*mi(Qt+4))%1,ri=Ht(0,.018,jt)*(1-Ht(.018,.052,jt)),Zn=at(Ut*2.05+at(Ut*.86)*.7);Ge[0]=.018+.012*Zn+kt*(.68-.19*hn),Ge[1]=kt*(1-hn)*.46,Ge[2]=ni(.9,kt*hn*.48+(A.froh||0)*.68),Ge[3]=ri,Ge[4]=A.boese??(A.rap?.29+.14*kt:.1),Ge[5]=A.hoch??.055+.045*Zn+(A.rap?.2*kt+.08*de(0,3):0),A.mund&&A.mund(Ge);let si=Bt(_,"Head"),Dn=qe.copy(a.position);si.worldToLocal(Dn).normalize();let vi=Ut*1.3,Ai=Bi(vi),sr=Ht(.03,.15,vi-Ai),ar=Gi=>z(mi(Ai+Gi),mi(Ai+Gi+1),sr)-.5,Fr=A.bl===0?0:.64;_.mat.userData.u.blick.value.set(wi(Dn.x*Fr,-.28,.28)+.11*ar(9),wi(Dn.y*Fr,-.16,.16)+.05*ar(31))}_.pelz&&(_.pelz.visible=!A.fern);for(let Ge of["Left","Right"])es<14&&(ve.setFromMatrixPosition(Bt(_,Ge+"Foot").matrixWorld),ql.value[es++].set(ve.x,ve.z+.04,.17,.62*wi(1.2-(ve.y-.08)*4)));return _===se[0]&&A.schlange!==0&&(ge.s.visible=!0,ge.neu(_,I.t)),_}let dn=(_,A,ae,ce,te=0,Me=0,Ee=0)=>{let me=Xe[_];return me.visible=!0,me.position.set(A,ae,ce),me.rotation.set(Me,te,Ee,"YXZ"),me},ac=(_,A,ae,ce=[0,0,0],te=[0,0,0])=>{let Me=Xe[_],Ee=Bt(A,ae+"Hand");Ee.getWorldQuaternion(he),Ee.getWorldPosition(ve);let me=Ce.set(...ce).applyQuaternion(he);return Me.visible=!0,Me.position.copy(ve).add(me),Me.quaternion.copy(he).multiply(ct.setFromEuler(new On(...te,"YXZ"))),Me},ki=(_,A,ae,ce=1,te=1)=>{Ot.visible=!0,Ot.position.set(_*z(1,I.breit,.6),0,A),Ot.rotation.y=ae;let Me=te*.1*Nr(at(I.s*Tt)),Ee=te*.045*at(I.s*Tt/2);tn.position.y=Me,tn.rotation.set(Ee,0,te*.05*at(I.s*Tt)),ln.set(ce*26,2.4+ce*2.5*de(0,3),1),Et.material.uniforms.f.value.copy(N[1]).multiplyScalar(.55*(.45+.8*de(0,3)))},Xn=(_,A,ae="stange",ce=0,te=.75)=>{_.g.updateMatrixWorld(!0);let Me=at(I.s*Tt/2+ce),Ee=_.g.rotation.y,me=qe.setFromMatrixPosition(Bt(_,"Neck").matrixWorld).clone(),Oe=new U(-.26+Me*.2,.1+.1*In(I.s*Tt+ce),.26).applyAxisAngle(un.DEFAULT_UP,Ee).add(me);gi(_,"Right",Oe,new U(-.8,-.6,-.1).applyAxisAngle(un.DEFAULT_UP,Ee)),Rn(_,"R","griff");let rt=Dr(_,"R",ve),tt=Xe[ae];tt.visible=!0,tt.position.copy(rt),tt.rotation.set(-.12,Ee,-Me*te,"YXZ"),A.visible=!0,A.position.copy(tt.position),A.quaternion.copy(tt.quaternion),A.scale.x=1,A.userData.u.ze.value=I.t,A.userData.u.wu.value=1},Vs=(_,A,ae,ce)=>{let te=O[5];Kn(te,{x:_,z:A,r:ae,c:"steh",ab:3,wi:.2,bl:0,eng:1});let Me=ae,Ee=new U().setFromMatrixPosition(Bt(te,"Head").matrixWorld),me=Xe.kamera;me.visible=!0,me.position.copy(Ee).add(ve.set(-.17,-.02,.2).applyAxisAngle(un.DEFAULT_UP,Me)),me.rotation.set(0,Me,0),ce&&me.lookAt(ce);let Oe=ve.set(.15,-.12,.16).applyQuaternion(me.quaternion).add(me.position).clone(),rt=ve.set(-.15,-.12,.16).applyQuaternion(me.quaternion).add(me.position).clone();gi(te,"Left",Oe,new U(.5,-1,0).applyAxisAngle(un.DEFAULT_UP,Me)),gi(te,"Right",rt,new U(-.5,-1,0).applyAxisAngle(un.DEFAULT_UP,Me)),Rn(te,"L","griff"),Rn(te,"R","griff")},Gs=(_,A,ae,ce=1)=>{let te=O[6];Kn(te,{x:_,z:A,r:ae,c:"rap3",ab:9,wi:.6,bl:0,eng:1});let Me=ae,Ee=new U().setFromMatrixPosition(Bt(te,"Head").matrixWorld),me=Xe.megafon,Oe=ve.set(.02,-.06,.24).applyAxisAngle(un.DEFAULT_UP,Me).add(Ee).clone();ce&&(gi(te,"Right",Oe,new U(-.8,-.8,0).applyAxisAngle(un.DEFAULT_UP,Me)),Rn(te,"R","griff"),me.visible=!0,me.position.copy(Oe).add(ve.set(0,-.02,0)),me.rotation.set(0,Me,0))},tr=_=>_.forEach(([A,ae,ce],te)=>{let Me=dn("ta"+te,A,0,ae,ce+.4*at(I.t*.7+te*2),Ht(.55,.8,at(I.t*2.3+te*1.7)*.5+.5)*.55);Me.position.y=0}),cu=()=>{dn("sb0",-3.6,0,1.2,2.2),dn("sb1",3.8,0,.6,-2.3)},nr=Hd({sz:s,D:Xe,ding:Mt,cam:a,Z:I,G:N,puls:de,puls2:be,welt:Bt,armIK:gi,stell:Kn,X:O,M:se,MI:Pe,FL:G,stufe:t,rauchT:b,schwenk:Xn,requ:dn,lin:st,W:K,P:ie,hell:h,druckT:v,auto:ki,AU:Ot}),oe=nr.A,Hs=i.parts||[2,0,1],_t=se[Hs[0]],it=se[Hs[1]],et=se[Hs[2]],y=_=>se.filter(A=>A!==_),F=["zeig","hoernli","peace","offen"],$=["shaka","zeig","drei","hoernli"],k=["locker","offen","faust"],Z=(_={})=>({c:"rap1",h:[F,$],rap:1,..._}),we=(_={})=>({c:"rap2",h:[$,F],rap:1,..._}),ze=(_={})=>({c:"rap3",h:[F,["offen","zeig"]],rap:1,..._}),Te=(_={})=>({c:"rap4",h:[["zeig","offen"],F],rap:1,..._}),De=(_={})=>({c:"steh",wi:2.1,rap:1,bl:1,h:[F,$],arm:A=>{let ae=de(0,5),ce=new On;A.b[Yt.LeftShoulder].quaternion.multiply(he.setFromEuler(ce.set(0,0,.1*ae))),A.b[Yt.RightShoulder].quaternion.multiply(he.setFromEuler(ce.set(0,0,-.1*ae)))},..._}),Qe={blau:[[1.1,.75,.42],[.25,.75,3.6],[3.4,.22,1.5]],pink:[[.9,.55,.4],[3.6,.28,1.7],[.35,.55,3.6]],gruen:[[.5,.75,.4],[.35,2.9,.75],[.25,.9,2.8]],rot:[[1,.45,.25],[3.8,.24,.12],[.9,.24,3]],gold:[[1.5,.95,.45],[3.4,1.7,.45],[.7,.9,2.6]],kalt:[[.55,.75,1.1],[.6,1.5,3],[1.1,1.7,2.6]],violett:[[.8,.5,.6],[1.5,.28,3.8],[.2,1.6,2.9]]},lt=()=>{let _=nr.v,A=Xe.lila0,ae=.143+.0525;oe.berg(0,-2,.35),A.visible=!0,A.position.set(0,ae,-2),A.rotation.set(0,.4,0);let ce=Xe.lila1;ce.visible=!0,ce.position.set(-.2,ae-.0285,-2.12),ce.rotation.set(0,1.4,.03);let te=_(-.012,ae+.235,-2),Me=Xe.flasche;Me.visible=!0,Me.rotation.set(0,.25,-2.02-.05*at(I.s*Tt/2),"YXZ"),Me.position.copy(te).sub(_(0,.222,0).applyEuler(Me.rotation));let Ee=nr.strahl;Ee.visible=!0,Ee.position.copy(te);let me=.5+.5*at(I.t*31);Ee.scale.set(1+.18*me,.19,1+.18*(1-me)),Ee.rotation.set(.012*at(I.t*17),I.t*3,.02+.012*In(I.t*13))},Rt=(_,A)=>{let ae=nr.v,ce=-.12,te=-4.6,Me=Xe.riese,Ee=Xe.teller,me=I.t*.4;for(let Pt of[Me,Ee])Pt.visible=!0,Pt.position.set(ce,0,te),Pt.rotation.y=me;Me.material.userData.u.lampe.value.x=z(_,A,I.k),Ee.material.userData.u.lampe.value.z=3+3*de(0,3);let Oe=Pe;oe.michelle(ce+.98,te+.1,-1.12,"steh",2,{eng:1,wi:1.5,bl:.32,froh:.7,arm:Pt=>{let kt=new On;Pt.b[Yt.LowerBack].quaternion.multiply(he.setFromEuler(kt.set(.13,0,.05*at(I.s*Tt/2))))}});let Be=I.s*Tt,Je=1.02+.12*at(Be*.5),Ge=.335+(Je-.1)*.127,dt=.95+.34*at(Be),pt=(Pt,kt,hn)=>ae(ce+at(Pt)*(Ge+hn),kt,te+In(Pt)*(Ge+hn));gi(Oe,"Left",pt(dt+.02,Je-.005,.105),ae(.4,-1,.6),1),Rn(Oe,"L","latte");let It=.335+(1.09-.1)*.127;gi(Oe,"Right",ae(ce+at(1.95)*(It+.05),1.12,te+In(1.95)*(It+.05)),ae(1,-.8,-.5),1),Rn(Oe,"R","offen");let Ft=Xe.butter;Ft.visible=!0,Ft.position.copy(pt(dt,Je,.026)),Ft.rotation.set(0,dt,.1*at(Be*.5),"YXZ")},pe=_=>_.forEach(([A,ae])=>Kn(A,ae)),gt=[{b:0,s:"u",l:"kalt",h:_=>[3.2,Ht(1.3,1.35,I.k*2)*(at(I.t*37)>-.2?1:.2)*1,Ht(1.6,1.7,I.k*2)*(at(I.t*31)>-.3?1:.15)*1],key:.12,rim:.6,nebel:2.4,sp:[-1.9,-17.5,0],c:_=>[z(.5,.1,_),z(.34,.62,_),z(-3.2,-5.6,_),0,1.1,-14,30],fo:9,f:()=>pe([[_t,{x:0,z:z(-15.5,-10.6,I.k),c:"gang1",h:k,bl:.2}],[it,{x:-1.05,z:z(-16.6,-11.9,I.k),c:"gang2",ab:3,h:k,bl:.2}],[et,{x:1.05,z:z(-16.4,-11.6,I.k),c:"gang3",ab:1,h:k,bl:.2}],[O[0],{x:-2.1,z:z(-19,-14.6,I.k),c:"gang3",ab:3,bl:0}],[O[1],{x:2.1,z:z(-19.2,-14.4,I.k),c:"gang1",ab:7,bl:0}]])},{b:2,s:"u",l:"blau",h:()=>[1.6,.9,.9],key:.5,rim:.9,nebel:1.5,sp:[1.6,-9.5,0],c:_=>[z(-.36,.3,_),.13,z(-6.75,-4.25,_),0,.26,z(-8.3,-5.8,_),30],fo:1.5,dof:1.1,f:()=>pe([[_t,{x:0,z:z(-8.2,-5.7,I.k),c:"gang3",bl:0}],[it,{x:-.95,z:z(-9.4,-7,I.k),c:"gang1",ab:2,bl:0}],[et,{x:.95,z:z(-9.2,-6.8,I.k),c:"gang2",ab:2,bl:0}]])},{b:3,s:"u",l:"pink",h:()=>[1.2,1.05,1.05],key:.9,rim:1,nebel:1,sp:[-2.5,-6.6,1.2],c:_=>[2.75,1.35,z(-7.4,-4.4,_),-.6,1.18,z(-8.2,-5.2,_),40],fo:0,dof:.6,f:()=>pe([[_t,{x:.35,z:z(-8,-5.1,I.k),c:"gang2",h:k,eng:1,bl:.3}],[it,{x:-.7,z:z(-9,-6.1,I.k),c:"gang1",ab:2,h:k,eng:1,bl:.3}],[et,{x:-.3,z:z(-7.1,-4.1,I.k),c:"gang3",ab:1,h:k,eng:1,bl:.3}]])},{b:4,s:"p",l:"blau",h:()=>[1.9,1.15,1.15],key:.8,rim:1,nebel:1.2,sp:[-1.5,-1.8,.4],c:_=>[z(-2.4,-1.5,_),z(3.3,1.5,_),z(7.2,5.4,_),z(1.2,.4,_),1.2,-6,46],fo:7,f:()=>{pe([[et,{x:.9,z:.6,c:"rap3",ab:2,h:k,r:.1}],[_t,{x:1.9,z:-1.2,c:"gang3",te:0,ab:1,h:["locker","griff"],r:-.2}],[it,{x:-.4,z:-2.2,c:"froh",h:k}],[O[0],{x:2.4,z:-3.4,c:"huhn",bl:.3}],[O[2],{x:-2.2,z:-4.6,c:"ta2",bl:.3}],[O[1],{x:1.2,z:-5.2,c:"rap4",ab:5,bl:.3}]]),dn("blaster",2.3,0,.9,-.5)}},{b:5,s:"p",l:"violett",h:()=>[1.9,1.1,1.1],key:1,rim:1.2,nebel:.8,sp:[-1.4,-3.6,.4],c:_=>[z(-.35,.25,_),1.62,z(1.55,1.25,_),.95,1.6,-.35,31],fo:0,dof:1.2,f:()=>pe([[et,{x:.95,z:-.3,c:"steh",ab:2,wi:2.2,h:k,eng:1,bl:.55,froh:.2}],[O[3],{x:2.1,z:-2.6,c:"rap3",ab:6,bl:0}],[O[4],{x:-.6,z:-4,c:"maus1",bl:0}]])},{b:6,s:"v",l:"gold",h:()=>[1.2,.65,.65],key:.5,rim:1,nebel:1.6,sp:[2.3,-7.8,-.2],c:_=>[z(1.8,.7,_),z(.36,.55,_),z(1.2,.6,_),-.5,.75,-4.2,I.breit<1?50:34],fo:4.4,dof:.8,f:()=>{ki(-.7,-5,.32,Ht(.2,.24,I.k)*(I.k>.3&&I.k<.36?0:1),Ht(.4,.6,I.k)*1.3),pe([[it,{x:1.35,z:-3.7,c:"rap2",ab:4,h:k,eng:1}],[O[2],{x:-2.6,z:-7,c:"rap4",ab:2,eng:1}]])}},{b:7,s:"p",l:"rot",h:()=>[1.9,1.2,1.2],key:.9,rim:1,nebel:.6,sp:[.2,-3.4,.2],c:_=>[z(1.1,1.5,_),z(.34,.3,_),z(1.75,1.55,_),1.75,.17,.8,30],fo:()=>1.02,dof:1.1,f:()=>{dn("blaster",1.75,.012*de(0,8),.8,-.12).scale.setScalar(1+.03*de(0,7)),pe([[et,{x:2.55,z:-.2,c:"rap3",bl:0,eng:1}],[O[4],{x:.7,z:-1.6,c:"br2",ab:20,bl:0,eng:1}]])}},{b:7.5,s:"v",l:"kalt",h:()=>[1.1,.55*(1-I.k*.8),.55*(1-I.k*.8)],key:1.1,rim:.8,nebel:.8,sp:[-1.2,-6.4,0],c:_=>[0,1.5,1.4,0,1.48,-1,34],fo:_=>_<.72?.9:z(.9,3.2,Ht(.72,.95,_)),dof:1.2,kz:[0,0,.5],f:()=>{let _=I.k<.62?.62:Sn(0,.62-(I.k-.62)*9);dn("klappe",.02,1.42,.46,.06),Xe.schrift.visible=!0,dn("klappe_arm",.02-.145,1.555,.46,.06).rotation.set(0,.06,_,"YXZ"),pe([[_t,{x:.1,z:-1.9,c:"steh",wi:.4,h:["faust","locker"],bl:1}],[O[7],{x:.52,z:.35,r:-2.6,c:"steh",ab:3,bl:0,eng:1,ik:ae=>gi(ae,"Right",new U(.2,1.36,.47),new U(.5,-1,.2)),h:["locker","griff"]}]])}},{b:8,s:"v",l:"blau",schlag:1,feuer:[[-5.6,-9],[5.6,-9],[-4,-11.5],[4,-11.5]],h:()=>[1.05,1,1],key:1.15,rim:1.3,nebel:1.3,sp:[2.6,-6.2,-.25],c:_=>[z(2.8,.4,Ht(0,1,_)),z(3.6,1.15,Ht(0,.8,_)),z(3.4,1.6,_),z(-.3,0,_),z(2.6,1.35,Ht(0,.8,_)),-4,z(52,38,_)],fo:0,f:()=>{ki(-3.1,-6.6,.75),pe([[_t,Z({x:.1,z:-2.6})],[it,{x:1.9,z:-4.6,c:"rap4",ab:6,h:[F,k]}],[et,{x:-1.3,z:-4.4,c:"rap3",ab:3,h:[k,F]}],[O[0],{x:3.6,z:-7.6,c:"huhn"}],[O[1],{x:-.3,z:-7.8,c:"froh",ab:1}],[O[2],{x:1.3,z:-8.6,c:"maus3"}],[O[3],{x:-5.6,z:-6.8,c:"rap4",ab:12}]])}},{b:10,s:"v",l:"blau",h:()=>[1,1,1],key:1.25,rim:1.3,nebel:.9,sp:[-1.9,-6,.3],c:_=>[z(-.75,.5,_),z(.72,.85,_),z(-.4,-.7,_),.05,1.42,-2.9,36],fo:0,dof:1,f:()=>pe([[_t,Z({x:.1,z:-2.8,ab:8})],[O[2],{x:1.7,z:-6.2,c:"rap3",ab:2}],[O[0],{x:3.1,z:-7,c:"froh"}]])},{b:11,s:"v",l:"pink",h:()=>[1,1.05,1.05],key:1.15,rim:1.2,nebel:1.1,sp:[3.3,-6.9,-.6],c:_=>{let A=z(-.9,.55,_);return[-.9+at(A)*6.2,z(.62,1.05,_),-5.2+In(A)*6.2,-.75,.95,-5.2,40]},fo:0,f:()=>{ki(-1.9,-5.8,.9,1,1.7),pe([[_t,we({x:.35,z:-4.2,ab:4,eng:1,r:.2})],[O[1],{x:-4.2,z:-5,c:"rap3",ab:9,eng:1}],[O[3],{x:-1.2,z:-8.6,c:"maus2",eng:1}]])}},{b:12,s:"v",l:"gold",h:()=>[1.15,.95,.95],key:1.1,rim:1.4,nebel:2,sp:[2.6,-10.6,-.2],c:_=>[z(.5,-.3,_),1.02,z(-4.2,-1.9,_),0,1.45,z(-9.4,-6.2,_),38],fo:0,f:()=>pe([[_t,{x:0,z:z(-10.2,-5.1,I.k),c:"gang1",h:[F,$],rap:1}],[it,{x:1.35,z:z(-11.6,-6.6,I.k),c:"gang3",ab:1,h:k}],[et,{x:-1.35,z:z(-11.5,-6.5,I.k),c:"gang2",ab:2,h:k}],[O[0],{x:-2.5,z:z(-13,-8,I.k),c:"gang3",ab:3}],[O[2],{x:2.4,z:z(-13.2,-8.4,I.k),c:"gang1",ab:5}]])},{b:13,s:"v",l:"pink",h:()=>[1.05,1.15,1.15],key:1.2,rim:1.6,nebel:1.1,kz:[.1,0,-4.2],sp:[-1.9,-5.8,.4],c:_=>{let A=z(.5,-.35,_);return[.1+at(A)*3.5,z(.5,.95,_),-4.2+In(A)*3.5,.1,1,-4.2,38]},fo:0,f:()=>{oe.wald(yt),oe.michelle(.1,-4.2,.5-I.k*.9,"sal3",1,{eng:1,bl:.7,froh:.6}),pe([[O[2],{x:-1.5,z:-6.6,c:"huhn"}],[O[4],{x:2.2,z:-6.9,c:"maus1",ab:4}]]),oe.lila(O[2]),I.star=Pe}},{b:14,s:"v",l:"rot",h:()=>[.8,.95,.95],key:1.2,rim:1.5,nebel:.5,sp:[1.35,-5.2,-.2],c:_=>[z(-.28,.22,_),1.63,z(-1.55,-1.75,_),0,1.62,-2.9,30],fo:0,dof:1.5,f:()=>pe([[_t,De({x:0,z:-2.9})],[O[1],{x:-1.6,z:-6,c:"huhn"}]])},{b:15,s:"v",l:"violett",h:()=>[1,1,1],key:1,rim:1.2,nebel:1.2,sp:[1.6,-2.2,-.2],c:_=>[z(-1.6,-.6,_),z(1.5,1.7,_),z(2.6,2.2,_),.3,1.3,-4,46],fo:0,f:()=>{pe([[_t,Te({x:-.4,z:-2.7})],[it,{x:-1.9,z:-4.1,c:"rap3",ab:7,h:[$,k]}],[et,{x:.9,z:-4.5,c:"ta1",h:[k,F]}],[O[0],{x:2.9,z:-5.4,c:"froh"}],[O[4],{x:-3.2,z:-5.6,c:"maus1"}]]),Xn(O[0],G[0],"stange",1)}},{b:16,s:"v",l:"blau",schlag:1,h:()=>[1,1,1],key:1.15,rim:1.4,nebel:1.2,sp:[-2.2,-6.5,.6],c:_=>{let A=_*4.4-.6;return[at(A)*2.5,z(1.25,1.6,_),-5+In(A)*2.5,0,1.36,-5,42]},fo:0,f:()=>{pe([[_t,Z({x:0,z:-5,r:I.k*4.4-.6+.5,ab:12})],[it,{x:-2.6,z:-3.4,r:2.1,c:"rap3",ab:3,h:[F,k],eng:1}],[et,{x:2.7,z:-3.6,r:-2.2,c:"rap4",h:[F,k],eng:1}],[O[0],{x:2.9,z:-6.6,r:-1,c:"huhn",eng:1}],[O[1],{x:.4,z:-8,r:0,c:"froh",eng:1}],[O[3],{x:-3.2,z:-7.4,r:.8,c:"maus3",eng:1}]])}},{b:18,s:"v",l:"pink",h:()=>[1,1,1],key:1.1,rim:1.3,nebel:.7,sp:[2.5,-6.3,-.4],c:_=>[z(-2.9,-1.7,_),z(.34,.5,_),z(-1,-.8,_),z(-1.1,-.2,_),z(.62,.95,_),-4.4,40],fo:0,dof:1,f:()=>{ki(-2.5,-5,.42,.06,1.5),pe([[_t,we({x:.75,z:-3.9,eng:1,ab:9})],[O[2],{x:1.9,z:-6.8,c:"rap4",ab:3,eng:1}]])}},{b:19,s:"v",l:"rot",h:()=>[.8,1.1,1.1],key:1.1,rim:1.5,nebel:.7,sp:[-1.25,-4.8,.2],c:_=>[z(.35,.05,_),z(1.5,1.62,_),z(-1.2,-1.75,_),.05,1.6,-2.9,33],fo:0,dof:1.4,f:()=>pe([[_t,De({x:.05,z:-2.9,ab:7})],[O[0],{x:1.5,z:-5.4,c:"froh"}]])},{b:20,s:"u",l:"violett",schlag:1,h:()=>[.55,1.25,1.25],key:1,rim:1.2,nebel:1,sp:[2.3,-4.4,-.3],c:_=>[0,z(1.75,1,_),z(3.6,.6,_),0,1.2,-5,z(66,54,_)],fo:0,f:()=>pe([[_t,Z({x:0,z:-2.3,ab:2})],[it,Te({x:-1.35,z:-2.9,ab:6})],[et,ze({x:1.35,z:-2.9,ab:4})],[O[0],{x:-2.3,z:-4.6,c:"maus3"}],[O[2],{x:.7,z:-5.2,c:"huhn"}],[O[3],{x:-.8,z:-5.4,c:"froh"}]])},{b:21,s:"u",l:"violett",h:()=>[.22,.55,.55],key:.62,rim:1.2,nebel:.5,kz:[0,0,-2],sp:[1.3,-4.6,-.2],c:_=>[z(.24,.06,_),z(.72,.64,_),z(-1.4,-1.5,_),0,.25,-2,z(29,25,_)],fo:_=>z(.74,.62,_),dof:1.3,f:()=>{pe([[et,{x:.05,z:-3.5,c:"rap3",h:k,eng:1}],[_t,{x:-.85,z:-3.8,c:"rap4",ab:3,h:k,eng:1}],[it,{x:.95,z:-3.8,c:"rap2",ab:5,h:k,eng:1}]]),lt()}},{b:22,s:"p",l:"gruen",h:()=>[1.9,1.2,1.2],key:1.1,rim:1.3,nebel:.9,sp:[-1.9,-3.2,.7],c:_=>{let A=z(-.7,.5,_);return[1+at(A)*4,z(.55,1.1,_),-2.4+In(A)*4,1,.75,-2.4,42]},fo:0,f:()=>pe([[O[4],{x:1,z:-2.4,c:"br1",ab:14,bl:0,eng:1}],[_t,{x:-.4,z:-3.9,r:.4,c:"rap4",ab:3,h:[F,k],eng:1,ziel:ve.set(1,.8,-2.4).clone()}],[et,{x:2.6,z:-3.4,r:-.7,c:"rap3",h:[k,$],eng:1}],[it,{x:.9,z:-4.6,c:"froh",h:k,eng:1}],[O[0],{x:-1.4,z:-2,r:1,c:"huhn",eng:1}],[O[1],{x:2.7,z:-1.5,r:-1.3,c:"rap4",ab:8,eng:1}]])},{b:23,s:"u",l:"kalt",h:()=>[1.2,.12,.12],key:.5,rim:1.8,nebel:1.4,sp:[-1.1,-6.4,0],c:_=>[z(.22,.05,_),1.6,z(-1.35,-1.62,_),0,1.6,-2.8,28],fo:0,dof:1.7,f:()=>pe([[_t,{x:0,z:-2.8,c:"steh",wi:.6,rap:1,bl:1,h:k}]])},{b:24,s:"p",l:"pink",schlag:1,h:()=>[1.9,1.25,1.25],key:1.1,rim:1.3,nebel:1.1,sp:[2.1,-3,-.1],c:_=>[z(.75,1.9,_),z(1.7,1.2,_),z(3.6,3,_),z(1.5,1.7,_),1.25,-3,48],fo:0,f:()=>{pe([[_t,we({x:1.65,z:-.8,ab:2,eng:1})],[it,Z({x:2.55,z:-1.5,ab:6,eng:1})],[et,Te({x:.75,z:-1.6,eng:1})],[O[0],{x:-1.2,z:-3,c:"froh",eng:1}],[O[1],{x:2.6,z:-3.4,c:"rap3",eng:1}],[O[2],{x:1.5,z:-3.6,c:"huhn",eng:1}],[O[3],{x:.7,z:-5,c:"maus1",eng:1}]]),Xn(O[0],G[1],"stange"),Xn(O[1],G[5],"stange2",2)}},{b:26,s:"v",l:"gold",h:()=>[1.1,1.1,1.1],key:1,rim:1.2,nebel:.8,sp:[1.6,-3.2,-2.6],funken:[[-3.4,-7.4],[3.4,-7.4]],c:_=>{let A=_*.9;return[at(A)*1.2,z(7.6,6.2,_),-4.6+In(A)*2.4,0,.4,-5,50]},fo:0,f:()=>{ki(0,-5.6,I.k*.3+.3,1,1.6),pe([[_t,{x:-2,z:-4,r:2.1,c:"rap1",h:[F,$],eng:1,bl:.9}],[it,{x:2.2,z:-4.6,r:-1.9,c:"rap4",h:[F,$],eng:1,bl:.9}],[et,{x:0,z:-2.2,r:3.1,c:"rap3",h:[F,$],eng:1,bl:.9}],[O[0],{x:-2.3,z:-6.8,r:1,c:"huhn",eng:1}],[O[1],{x:2.3,z:-7.4,r:-1,c:"froh",eng:1}],[O[2],{x:.3,z:-9.2,c:"maus2",eng:1}],[O[3],{x:-1.4,z:-8.9,r:.4,c:"rap4",eng:1}]])}},{b:27,s:"v",l:"rot",h:()=>[1,1.1,1.1],key:1.2,rim:1.4,nebel:.9,sp:[1.5,-4.2,-.2],c:_=>[z(-.5,.4,_),.55,z(-.2,-.5,_),0,1.55,-3,46],fo:0,f:()=>pe([[it,Z({x:0,z:-2.8,ab:8})],[_t,{x:-1.4,z:-4,c:"froh",h:[F,$]}],[et,{x:1.2,z:-4.8,c:"hampel",ab:8,h:[F,$]}]])},{b:28,s:"p",l:"blau",schlag:1,h:()=>[2,1.1,1.1],key:1.15,rim:1.3,nebel:1.2,sp:[-1.8,-7.6,.3],c:_=>[z(.8,1.2,_),1.25,z(-2.1,1.3,_),z(1.8,1.8,_),1.35,z(-6,-3,_),42],fo:0,f:()=>pe([[it,{x:1.9,z:z(-6.4,-1.6,I.k),c:"gang2",ab:0,h:[F,$],rap:1,eng:1}],[O[0],{x:2.3,z:-7.4,c:"rap3",ab:5}],[O[4],{x:-.9,z:-9.2,c:"rap4",ab:11}],[_t,{x:2.65,z:z(-8.6,-4.4,I.k),c:"gang1",ab:2,h:k,eng:1}]])},{b:30,s:"p",l:"blau",h:()=>[1.9,1,1],key:1.2,rim:1.4,nebel:.6,sp:[-1.3,-4.3,.3],c:_=>[z(.35,.75,_),1.57,z(.35,.1,_),1.2,1.55,-1.1,31],fo:0,dof:1.4,f:()=>pe([[it,De({x:1.2,z:-1.1,eng:1})],[O[2],{x:2.3,z:-4.2,c:"huhn",bl:0}]])},{b:31,s:"p",l:"violett",h:()=>[1.9,1.15,1.15],key:1.15,rim:1.2,nebel:.8,sp:[2.4,-5.4,-1.1],c:_=>[z(-1.6,-1,_),1.05,z(-1.5,-3.6,_),2.4,1.32,z(-2.6,-3.4,_),42],fo:0,f:()=>pe([[it,we({x:1.95,z:-2.7,r:-1.2,eng:1,ab:4})],[et,{x:2.5,z:-4.1,r:-1.2,c:"rap3",h:[k,F],eng:1}]])},{b:32,s:"p",l:"gold",schlag:1,h:()=>[2,1.15,1.15],key:1.15,rim:1.3,nebel:1,sp:[-.9,-2.2,.3],c:_=>[z(1.9,-.6,_),z(.75,1.2,_),z(3.4,2.6,_),z(1.4,.6,_),1.3,-1.4,44],fo:0,f:()=>pe([[it,Z({x:.8,z:-.7,ab:4})],[_t,{x:2.1,z:-1.8,c:"rap3",ab:8,h:[$,k]}],[O[1],{x:-1.9,z:-3.4,c:"ta2"}],[O[3],{x:2.4,z:-4,c:"maus3"}],[O[0],{x:.8,z:-4.6,c:"froh"}]])},{b:34,s:"p",l:"gold",h:()=>[2,1.15,1.15],key:1.25,rim:1.4,nebel:.7,sp:[-1.5,-4.4,.4],c:_=>[z(0,.42,_),1.6,z(.55,.25,_),.95,1.6,-1.2,31],fo:0,dof:1.3,f:()=>{pe([[it,{x:.95,z:-1.2,c:"steh",wi:1.6,rap:1,bl:1,h:["zeig","latte"],eng:1}]]),oe.butterTelefon(it),oe.michelle(2.15,-3.6,-.35,"sal3",5,{eng:1})}},{b:35,s:"p",l:"rot",h:()=>[1.9,1.2,1.2],key:1.2,rim:1.4,nebel:.8,sp:[-1.35,-2.9,.3],c:_=>[z(.2,.7,_),z(.45,.6,_),z(.9,.5,_),1,1.5,-1.2,46],fo:0,f:()=>pe([[it,we({x:1,z:-1.2,ab:12,eng:1})],[O[2],{x:2.5,z:-3,c:"rap4"}]])},{b:36,s:"u",l:"gruen",schlag:1,h:()=>[.6,1.3,1.3],key:1.1,rim:1.3,nebel:1.3,sp:[-2.2,-5.4,.4],c:_=>{let A=z(2.2,5.2,_);return[.15,1.35,-3+A,0,1.32,-3,2*Math.atan(1.35/A)*180/Tt]},fo:0,f:()=>pe([[it,Te({x:0,z:-3,ab:12})],[O[0],{x:1.7,z:-6,c:"maus1"}],[O[1],{x:-1.1,z:-7,c:"rap3"}],[O[4],{x:.8,z:-8,c:"huhn"}]])},{b:37,s:"v",l:"gold",h:()=>[1.15,1.05,1.05],key:1.15,rim:1.5,nebel:1,kz:[.45,0,-4.5],sp:[-2,-5.4,.4],c:_=>{let A=z(-.55,.35,_);return[at(A)*3.4,z(.75,1.25,_),-4.6+In(A)*3.4,.18,.98,-4.6,40]},fo:0,f:()=>{oe.wald(yt),Rt(0,.62)}},{b:38,s:"p",l:"pink",h:()=>[2.1,1.1,1.1],key:1.1,rim:1.2,nebel:.7,sp:[.7,-8.6,-.2],c:_=>[z(.9,.2,_),1.35,z(-3.4,-4.1,_),-.6,1.3,-6.9,42],fo:0,f:()=>pe([[it,ze({x:-1.45,z:-6.2,r:.4,ab:16,eng:1})]])},{b:39,s:"v",l:"blau",h:()=>[.9,1,1],key:1.2,rim:1.4,nebel:.8,sp:[-1.4,-5,.2],c:_=>[z(.4,-.1,_),1.5,z(-1.1,-1.4,_),0,1.55,-2.9,32],fo:0,dof:1.4,f:()=>pe([[it,De({x:0,z:-2.9,ab:5})],[O[3],{x:1.6,z:-6,c:"froh"}]])},{b:40,s:"p",l:"violett",schlag:1,h:()=>[2,1.2,1.2],key:1.1,rim:1.4,nebel:1.2,sp:[-.6,-3.6,.4],c:_=>{let A=z(.9,-.7,_);return[1+at(A)*2.9,z(1.1,1.5,_),-1.6+In(A)*2.9,1,1.35,-1.6,44]},fo:0,f:()=>pe([[it,we({x:1,z:-1.6,eng:1,ab:16})],[et,{x:2.4,z:-3.2,c:"rap4",ab:2,h:k,eng:1}],[O[0],{x:-.6,z:-5,c:"ta1",eng:1}],[O[2],{x:1.2,z:-5.6,c:"huhn",eng:1}]])},{b:41,s:"p",l:"gold",h:()=>[2,1.2,1.2],key:1.25,rim:1.5,nebel:.9,sp:[-.5,-3.4,.3],c:_=>[z(.45,.85,_),z(1.18,1.32,_),z(1.35,1.1,_),1,z(1.38,1.48,_),-1.2,42],fo:0,f:()=>{pe([[it,{x:1,z:-1.2,c:"steh",wi:1.8,rap:1,bl:.8,h:["offen","offen"],eng:1}],[et,{x:2.3,z:-2.9,c:"rap4",ab:3,h:k,eng:1}]]),oe.butterRegen(it),oe.wald(Dt),oe.michelle(-.2,-3.6,.2,"sal1",9,{eng:1})}},{b:42,s:"p",l:"pink",h:()=>[2,1.25,1.25],key:1.1,rim:1.4,nebel:1.2,sp:[2.1,-2.8,-.2],c:_=>[z(1,1.75,_),z(1.9,1.2,_),z(4.4,2.5,_),1.6,1.25,-2.4,z(50,44,_)],fo:0,f:()=>{pe([[it,Z({x:1.65,z:-.7,eng:1})],[_t,Te({x:.75,z:-1.5,rap:0,eng:1})],[et,ze({x:2.55,z:-1.4,rap:0,eng:1})],[O[0],{x:-1.1,z:-2.9,c:"froh",eng:1}],[O[1],{x:1.2,z:-3.8,c:"maus3",eng:1}],[O[2],{x:-.6,z:-4.6,c:"huhn",eng:1}],[O[4],{x:2.4,z:-4.4,c:"rap4",eng:1}]]),Xn(O[0],G[2],"stange")}},{b:44,s:"u",l:"violett",schlag:1,h:()=>[.5,1.3,1.3],key:1.1,rim:1.4,nebel:1.2,sp:[-2,-4.8,.3],c:_=>[z(-.6,.2,_),z(.8,1.25,_),z(1.8,.2,_),0,1.4,-2.8,46,z(-.16,.06,_)],fo:0,f:()=>pe([[et,we({x:0,z:-2.7})],[_t,{x:-1.5,z:-4.2,c:"rap3",h:k}],[it,{x:1.4,z:-4.1,c:"rap4",ab:9,h:k}],[O[3],{x:.5,z:-6.4,c:"maus2"}]])},{b:45,s:"v",l:"pink",h:()=>[1.1,1.1,1.1],key:1.15,rim:1.5,nebel:.8,kz:[.7,0,-4.4],sp:[-1.9,-6.4,.3],c:_=>[z(-1.05,-.45,_),z(1.3,1.42,_),z(-2.65,-2.9,_),z(.3,.48,_),z(1.12,1.22,_),-4.6,36],fo:()=>1.95,dof:.8,f:()=>{oe.wald(yt),Rt(.5,1.05)}},{b:46,s:"u",l:"gruen",h:()=>[.5,1.1,1.1],key:1.2,rim:1.5,nebel:.7,sp:[1.2,-5.2,-.1],c:_=>[z(-.3,.2,_),1.66,z(-1.35,-1.55,_),0,1.66,-2.8,31],fo:0,dof:1.5,f:()=>pe([[et,De({x:0,z:-2.8,ab:3})]])},{b:47,s:"u",l:"rot",h:()=>[.35,.1,.1],key:.42,rim:1.6,nebel:1.2,sp:[-1.3,-5.8,.2],c:_=>[z(.35,.12,_),1.62,z(-1.6,-1.95,_),0,1.68,-2.8,28],fo:0,dof:1.7,f:()=>pe([[et,{x:0,z:-2.8,c:"steh",wi:.5,rap:1,bl:1,h:k}]])},{b:48,s:"u",l:"pink",schlag:1,h:()=>[1,1.2,1.2],key:1.1,rim:1.3,nebel:1.4,sp:[2.2,-9.6,-.2],c:_=>[z(.3,-.2,_),1.15,z(-5.6,-1,_),0,1.35,z(-10,-5.4,_),42],fo:0,f:()=>pe([[et,{x:0,z:z(-9.2,-4.3,I.k),c:"gang1",h:[F,$],rap:1}],[_t,{x:-1.3,z:z(-10.6,-5.7,I.k),c:"gang2",ab:1,h:k}],[it,{x:1.3,z:z(-10.5,-5.6,I.k),c:"gang3",ab:3,h:k}],[O[0],{x:-2.2,z:z(-12.4,-7.6,I.k),c:"gang1",ab:6}],[O[2],{x:.5,z:z(-12.6,-7.9,I.k),c:"gang3",ab:5}]])},{b:50,s:"u",l:"gold",h:()=>[.8,1.2,1.2],key:1.15,rim:1.3,nebel:.8,sp:[-1.9,-4.2,.4],c:_=>[z(.9,.2,_),.42,z(-.4,-.7,_),0,1.5,-3,48],fo:0,f:()=>pe([[et,Te({x:.1,z:-3,ab:4})],[O[4],{x:1.7,z:-5,c:"br2",ab:12,bl:0}]])},{b:51,s:"u",l:"blau",h:()=>[.7,1.2,1.2],key:1.1,rim:1.1,nebel:.6,sp:[-2.5,-6.3,1],c:_=>[2.5,1.4,z(-1.4,-2.8,_),-1.7,1.35,z(-3.8,-4.4,_),42],fo:0,f:()=>pe([[et,ze({x:-1.2,z:-3.9,r:1.1,eng:1,ab:8})],[it,{x:-2.2,z:-5,r:1.2,c:"rap4",h:k,eng:1}]])},{b:52,s:"v",l:"rot",schlag:1,feuer:[[-5.6,-9],[5.6,-9],[-4,-11.5],[4,-11.5]],h:()=>[1,1.1,1.1],key:1.15,rim:1.4,nebel:1.2,sp:[3.2,-5.6,-.5],c:_=>{let A=z(-.55,.6,_);return[at(A)*5,z(.75,1.5,_),-4.6+In(A)*5,0,1.15,-4.6,42]},fo:0,f:()=>{ki(0,-6.8,.05,1,1.6),pe([[et,Z({x:0,z:-3.4,ab:2,eng:1})],[_t,{x:-1.9,z:-5,c:"rap4",h:[F,k],eng:1}],[it,{x:1.9,z:-5.1,c:"rap3",h:[k,F],eng:1}],[O[1],{x:-3.4,z:-7,c:"froh",eng:1}]])}},{b:53,s:"v",l:"gold",h:()=>[1.05,1.15,1.15],key:1.2,rim:1.6,nebel:1.1,kz:[0,0,-4.2],sp:[-1.9,-5.8,.4],c:_=>{let A=z(-.5,.45,_);return[at(A)*2.7,z(1.55,1.42,_),-4.2+In(A)*2.7,0,1.3,-4.2,34]},fo:0,f:()=>{oe.wald(yt),oe.michelle(0,-4.2,-.3+I.k*.8,"sal1",5,{eng:1,bl:.7,froh:.6}),pe([[O[2],{x:-1.5,z:-6.6,c:"huhn"}],[O[4],{x:2.2,z:-6.9,c:"maus1",ab:4}]]),oe.lila(O[2]),I.star=Pe}},{b:54,s:"v",l:"violett",h:()=>[.9,1.1,1.1],key:1.2,rim:1.5,nebel:.6,sp:[1.2,-4.7,-.1],c:_=>[z(.25,-.15,_),z(1.6,1.68,_),z(-1.35,-1.5,_),0,1.68,-2.8,31],fo:0,dof:1.5,f:()=>pe([[et,De({x:0,z:-2.8,ab:9})],[O[0],{x:-1.7,z:-6,c:"huhn"}]])},{b:55,s:"v",l:"blau",stat:1,h:()=>[1,1.05,1.05],key:1.1,rim:1.3,nebel:.8,sp:[.95,-5,-.1],c:_=>[z(-.7,.1,_),1.5,z(-.9,-1.6,_),z(-.3,.95,Ht(.2,.8,_)),1.45,-4.6,32],fo:_=>z(1.9,3.5,Ht(.35,.65,_)),dof:1.6,f:()=>pe([[et,Te({x:-.55,z:-2.7,eng:1})],[O[3],{x:2.4,z:-7,c:"rap3",eng:1}]])},{b:56,s:"v",l:"pink",schlag:1,funken:[[-3.6,-6.8],[3.6,-6.8]],h:()=>[1.1,1.15,1.15],key:1.05,rim:1.3,nebel:1,sp:[1.5,-3.9,-.2],c:_=>[z(-2.2,1.4,_),z(.8,4.4,Ht(.2,1,_)),z(1.2,4.2,_),0,z(1.3,2.4,_),-6,z(46,52,_)],fo:0,f:()=>{pe([[et,ze({x:0,z:-2.6})],[_t,we({x:-1.5,z:-3.2,rap:0})],[it,Te({x:1.4,z:-3.1,rap:0})],[O[0],{x:-3,z:-4.6,c:"froh"}],[O[1],{x:3,z:-4.8,c:"rap4"}],[O[2],{x:-.8,z:-5.2,c:"huhn"}],[O[3],{x:.6,z:-6,c:"maus1"}],[O[4],{x:-2.2,z:-6.4,c:"maus3"}]]),Xn(O[0],G[3],"stange"),Xn(O[1],G[0],"stange2",2)}},...[[_t,"rot",1.62],[it,"blau",1.56],[et,"violett",1.7],[Ze,"gold",1.6]].map(([_,A,ae],ce)=>({b:58+ce*.5,s:ce%2?"u":"v",l:A,h:()=>ce%2?[.6,1.2,1.2]:[1,1.1,1.1],key:1,rim:1.5,nebel:.5,sp:ce===3?null:[1.3,-5,-.1],nah:ce===3,c:te=>[z(.3,-.1,te)*(ce%2?-1:1),ae,z(-1.3,-1.6,te),0,ae,-2.8,31],fo:0,dof:1.5,f:()=>pe([[_,{x:0,z:-2.8,c:"steh",wi:2,ab:3,h:[F,$],rap:ce<3,bl:1,froh:ce===3?.9:0,eng:1}]])})),{b:60,s:"v",l:"gold",schlag:1,konf:1,feuer:[[-5,-7.4],[5,-7.4],[-3.8,-10.5],[3.8,-10.5]],h:()=>[1.2,1.25,1.25],key:1.1,rim:1.4,nebel:.9,sp:[.75,-3.4,-.1],c:_=>[z(-1.6,1.2,_),z(.5,.9,_),z(1.4,1,_),0,1.5,-4,48],fo:0,f:()=>{pe([[_t,{x:-.4,z:-2.7,c:"hampel",ab:2,h:[F,$],rap:1}],[it,{x:1.75,z:-3,c:"froh",h:[F,$],rap:1}],[et,{x:-1.8,z:-3.1,c:"rap1",h:[$,F],rap:1}],[O[0],{x:-3,z:-4.7,c:"froh",ab:1}],[O[1],{x:3,z:-4.9,c:"huhn"}],[O[2],{x:-.6,z:-5.2,c:"maus2"}],[O[3],{x:1.6,z:-5.8,c:"rap4"}]]),Xn(O[0],G[2],"stange"),Xn(O[1],G[4],"stange2",2)}},{b:62,s:"v",l:"gold",konf:1,h:()=>[1.3,1.1,1.1],key:1,rim:1.2,nebel:.8,sp:[-.2,-4.4,0],c:_=>{let A=Ht(0,1,_);return[z(.4,3.4,A),z(1.5,3.2,A),z(.6,9,A),z(0,.2,A),z(1.35,1.2,A),-3.4,z(44,52,A)]},fo:0,f:()=>{pe([[_t,we({x:-.6,z:-2.6,eng:1,rap:0})],[it,Te({x:.7,z:-2.7,eng:1,rap:0})],[et,ze({x:-1.7,z:-3.3,eng:1,rap:0})],[O[0],{x:-2.7,z:-4.6,c:"froh",eng:1}],[O[1],{x:2.3,z:-4.2,c:"huhn",eng:1}],[O[2],{x:1.2,z:-5.2,c:"maus3",eng:1}]]),Vs(.9,2.2,Tt+.25,ve.set(0,1.3,-3).clone()),Gs(2.6,3.6,Tt+.5),dn("stuhl",3.5,0,3.4,Tt+.6),dn("sb0",-2.9,0,1.8,2.5),dn("sb1",3.7,0,.4,-2.2),dn("fr0",-4.4,0,-1.4,1.9),dn("fr1",4.6,0,-2.6,-1.8),dn("fr2",-3.9,0,4,2.6),tr([[1.6,4.6,.5],[-1,5,2],[2.3,5.4,-1],[-.4,3.9,1]])}},{b:64,s:"v",l:"kalt",h:()=>[1.3,1,1],key:1,rim:1.1,nebel:.6,sp:[-.9,-3.4,.2],c:_=>[z(.3,1.5,_),z(1.35,1.65,_),z(4.6,4.2,_),z(1.9,.4,_),1.4,0,40],fo:3.2,dof:.7,f:()=>{pe([[_t,{x:-.8,z:-2.9,c:"rap3",eng:1}],[it,{x:.5,z:-3,c:"froh",eng:1}],[et,{x:-1.9,z:-3.4,c:"rap4",eng:1}]]),Vs(I.breit<1?.75:.2,1.6,Tt+.1,ve.set(-.2,1.3,-3).clone()),Gs(I.breit<1?1.55:1.9,I.breit<1?1.2:1.7,Tt-.15),dn("stuhl",2.9,0,1.2,Tt+.4),dn("sb0",-2.7,0,.6,2.5),dn("sb1",3.5,0,-.8,-2.1),dn("fr0",-3.4,0,-2.6,1.7),tr([[.9,2.6,.5],[1.4,2.9,2]])}},{b:66,s:"v",l:"blau",h:_=>[1.2*(1-Ht(.75,.95,_)),.9*(1-Ht(.35,.5,_)),.9*(1-Ht(.5,.65,_))],key:.5,rim:1,nebel:1.8,nachher:1,sp:[0,-2.2,0],c:_=>[z(0,.12,_),z(1.1,.75,_),z(1.9,1.4,_),0,z(1.5,1.3,_),-9,40],fo:_=>z(4.2,3.6,_),f:()=>{pe([[_t,{x:0,z:z(-4.6,-10,I.k),r:Tt,c:"gang1",bl:0,h:k}],[it,{x:1.2,z:z(-4.8,-10.2,I.k),r:Tt,c:"gang3",ab:1,bl:0,h:k}],[et,{x:-1.2,z:z(-4.9,-10.1,I.k),r:Tt,c:"gang2",ab:2,bl:0,h:k}]]),tr([[.9,-1.6,.6],[-.8,-1.2,-.5],[1.3,-.8,2]])}}],yt=[[-4.6,-9.4,5],[-3.1,-10,1],[3.2,-10,0],[4.7,-9.4,2],[-6.1,-8.4,3],[6.2,-8.4,1]],Dt=[[-1.9,-6.4,1],[-1.4,-8.4,5],[2.6,-7.4,2],[-2.1,-4.6,0]],Vt=[[-2.2,-8.2,5],[2.2,-8.4,1],[-1.5,-9.6,2],[1.5,-9.8,0]],Pn={1:0,4(){oe.wald(Dt),oe.lila(et)},5(){oe.lila(et,"Right",{x:.2,z:.3,y:-.06})},6(){oe.qualm(Ht(.5,.8,I.k))},7(){oe.lila(et,"Left")},8(){oe.wald(yt),oe.michelle(3.15,-3.7,-.35,"sal1",2),oe.lila(et),oe.qualm(.8)},10(){oe.wald(yt),oe.michelle(-1.35,-5.4,.2,"sal3",4)},11(){oe.wald(yt),oe.qualm(1),oe.faecher(O[1])},12(){oe.wald(yt),oe.michelle(2.55,z(-10.4,-5.4,I.k),-.1,"sal2",0),oe.lila(et),oe.faecher(it)},14(){oe.wald(yt),oe.geld(.5)},15(){oe.wald(yt),oe.michelle(3,-4.3,-.35,"sal3",10),oe.lila(et,"Left"),oe.pumpe(O[4])},16(){oe.wald(yt),oe.michelle(-3.6,-6.4,1.1,"sal1",6,{eng:1}),oe.faecher(et,"Left"),oe.pumpe(O[3])},18(){oe.wald(yt),oe.qualm(1.2),oe.geld(.6)},19(){oe.wald(yt),oe.lila(_t,"Left",{x:.21,z:.28,y:-.05})},20(){oe.wald(Vt),oe.michelle(2.3,-2.8,-.45,"sal1",0),oe.lila(et),oe.faecher(it),oe.geld(1),oe.champ(O[3]),oe.pumpe(O[0],{schuss:1})},22(){oe.wald(Dt),oe.faecher(O[1])},24(){oe.wald(Dt),oe.geld(1,-2.6),oe.lila(et),oe.michelle(-.15,-1.75,.3,"sal3",8,{eng:1}),oe.champ(O[2]),oe.pumpe(O[3],{schuss:1})},26(){oe.geld(1,-4.5),oe.berg(-2.6,-2.9,.5),oe.qualm(1)},27(){oe.wald(yt),oe.michelle(2.5,-4.2,-.3,"sal1",4)},28(){oe.wald(Dt),oe.lila(O[0]),oe.michelle(-1.35,z(-7.4,-5.2,I.k),.3,"sal2",4)},30(){oe.butterTelefon(it)},31(){oe.lila(et)},32(){oe.wald(Dt),oe.michelle(-.55,-3.1,.25,"sal1",8),oe.lila(_t),oe.pumpe(O[1])},35(){oe.wald(Dt),oe.butterFaecher(it)},36(){oe.wald(Vt),oe.pumpe(O[1])},38(){oe.butterTelefon(it)},39(){oe.wald(yt),oe.geld(.5)},40(){oe.wald(Dt),oe.michelle(2.55,-1.9,-.6,"sal3",0,{eng:1}),oe.lila(et,"Right")},42(){oe.wald(Dt),oe.geld(1,-2.6),oe.michelle(-.1,-1.6,.3,"sal1",2,{eng:1}),oe.champ(O[2]),oe.lila(et),oe.pumpe(O[4],{schuss:1})},44(){oe.wald(Vt),oe.lila(_t),oe.michelle(1.95,-5,-.3,"sal3",6)},46(){oe.wald(Vt),oe.lila(et,"Left",{x:.22,z:.27,y:-.05})},48(){oe.wald(Vt),oe.michelle(-2.3,z(-10.2,-5.4,I.k),0,"sal2",8),oe.lila(_t),oe.pumpe(O[0])},50(){oe.geld(.8),oe.faecher(et)},51(){oe.lila(it)},52(){oe.wald(yt),oe.michelle(3.1,-4.6,-.5,"sal1",10,{eng:1}),oe.lila(_t),oe.faecher(it),oe.qualm(1),oe.berg(-1.5,-3.2,.3)},54(){oe.wald(yt),oe.geld(.6)},55(){oe.wald(yt)},56(){oe.wald(yt),oe.geld(1),oe.michelle(-3.1,-3.5,.4,"sal3",12),oe.lila(it),oe.champ(O[2]),oe.champ(O[4]),oe.pumpe(O[3],{schuss:1})},60(){oe.wald(yt),oe.geld(1),oe.michelle(-3.1,-3.3,.4,"sal1",0),oe.champ(O[2]),oe.champ(O[3]),oe.pumpe(it,{schuss:1}),oe.lila(et),oe.berg(.6,-1.9,-.3)},62(){oe.michelle(1.75,-3.3,-.3,"sal3",2,{eng:1}),oe.lila(_t),oe.wald([[-4.6,-9.4,5],[-3.1,-10,1],[3.2,-10,0],[4.7,-9.4,2]]),oe.berg(.6,-1.6,-.3)},64(){oe.michelle(1.35,-3.2,-.25,"steh",0,{eng:1,h:["locker","latte"]}),oe.lila(Pe,"Left")}};gt.forEach((_,A)=>_.e=gt[A+1]?.b??su);let Se={art:"",seit:-99,flg:0,zei:0,nah:0,pkt:0,tr:0,n:0,log:[]},Ln=["huhn","maus1","hippo","hampel","maus3","robo","maus2","br2"],Nt=["hoernli","peace","shaka","drei","daumen","zeig"],ir=_=>{let A=I.s,ae=Nr(A-Math.round(A)),ce=ae<.13?2:ae<.24?1:0;return Se.n++,Se.tr+=ce?1:0,Se.pkt+=[2,6,10][ce]*(_===Se.art&&I.s-Se.seit<3?.4:1),(_==="flagge"&&Se.art==="flagge"||_==="flagge")&&(Se.flg=(Se.flg+(Se.art==="flagge"?1:0))%6),_==="zeichen"&&(Se.zei=(Se.zei+1)%Nt.length),_==="tanz"&&(Se.tz=((Se.tz??-1)+1)%Ln.length),_==="nah"&&(Se.nahT=I.s),Se.art=_,Se.seit=I.s,ce},_n=0,rr=1;function Vi(_){let A=Ze;if(_n=0,_.nah)return;if(!_.sp){Kn(A,null);return}let[ae,ce,te]=_.sp,Me=I.s-Se.seit,Ee=Me<8?Se.art:"",me={x:ae,z:ce,r:te,c:"rap4",ab:5,h:k,froh:.35,wi:1};if(Ee==="tanz"&&(me={...me,c:Ln[Se.tz||0],ab:0,h:k,froh:.9,bl:.5}),Ee==="zeichen"&&(me={...me,c:["rap3","rap1","rap4"][Se.zei%3],h:[Nt[Se.zei],Nt[Se.zei]],boese:.8,froh:0}),Ee==="flagge"&&(me={...me,c:"froh",froh:.9}),!_.nachher){let tt=I.breit,Be=_.c(.5),Je=Be[0]*(tt<1&&Nr(Be[0])>1.6?z(1,tt,.5):1),Ge=Be[3]*z(1,tt,.6)-Je,dt=Be[5]-Be[2],pt=Sn(.001,Math.hypot(Ge,dt)),It=-dt/pt,Ft=Ge/pt,Pt=ae*tt-Je,kt=ce-Be[2],hn=(Pt*Ge+kt*dt)/pt,Qt=Pt*It+kt*Ft,Ut=hn*Math.tan(Be[6]*Tt/360)*a.aspect,Kt=Qt;if(Ut>.35){let Dn=Sn(.12,Ut-.32);Kt=wi(Qt,-Dn,Dn),Nr(Kt)<ni(.55,Dn*.65)&&(Kt=(Qt<0?-1:1)*ni(.7,Dn*.7))}me.x=ae*tt+(Kt-Qt)*It,me.z=ce+(Kt-Qt)*Ft,me.eng=1;let jt=ve.set(me.x,1.4,me.z).applyMatrix4(a.matrixWorldInverse),ri=Sn(.1,-jt.z*Math.tan(a.fov*Tt/360)*a.aspect-.23),Zn=Sn(0,Nr(jt.x)-ri),si=-Math.sign(jt.x)*Zn*Ht(0,.28,Zn)*Ht(.45,1.1,-jt.z);qe.set(1,0,0).transformDirection(a.matrixWorld),me.x+=qe.x*si,me.z+=qe.z*si}let Oe=Se.nahT!==void 0?I.s-Se.nahT:99,rt=Oe<7?Ht(0,.8,Oe)*(1-Ht(5.6,6.6,Oe)):0;if(rt>0){a.updateMatrixWorld();let tt=Math.tan(a.fov*Tt/360),Be=.92/tt*.36+.36;_n=rt,rr=Be;let Je=0,Ge=ve.set(Je,-.06,-Be).applyMatrix4(a.matrixWorld),dt=Sn(-.75,ni(.55,Ge.y-1.62*(A.o.groesse||1))),pt=Ge.x,It=Ge.z;me.x=z(me.eng?me.x:me.x*I.breit,pt,rt),me.z=z(me.z,It,rt),me.y=dt*rt,me.eng=1,me.r=z(me.r,Math.atan2(a.position.x-pt,a.position.z-It),rt),me.bl=1,me.froh=.55,me.c="steh",me.wi=1.6,me.te=1.4;let Ft=Se.art==="zeichen"?Nt[Se.zei]:"peace";me.h=[Ft,Ft],me.mund=Pt=>{Pt[0]=.35*rt*(.5+.5*at(I.s*Tt)),Pt[5]=.8*rt},me.ik=Pt=>{let kt=new an;a.getWorldQuaternion(kt);let hn=Ut=>ve.set(Je+Ut*(ni(.29,tt*a.aspect*Be*.64)+.012*at(I.s*Tt)),-.13+.03*In(I.s*Tt*2),-Be+.13).applyMatrix4(a.matrixWorld).clone(),Qt=Ut=>Ce.set(Ut*.7,-1,0).applyQuaternion(kt).clone();gi(Pt,"Left",hn(1),Qt(1),rt),gi(Pt,"Right",hn(-1),Qt(-1),rt)}}if(Kn(A,me),rt>0){let tt=Bt(A,"Head").getWorldPosition(ve),Be=Ce.set(0,.11*rr*Math.tan(a.fov*Tt/360),-rr).applyMatrix4(a.matrixWorld);A.g.position.addScaledVector(Be.sub(tt),rt),A.g.updateMatrixWorld(!0)}if(Ee==="flagge"){let tt=G[Se.flg];Xn(A,tt,"stange2",0,rt>0?.35:.8)}}let Ti=new mn(4,4,{type:kn,generateMipmaps:!0,minFilter:fi,magFilter:sn}),ft=new zn;function yn(){ft.fov=a.fov,ft.aspect=a.aspect,ft.near=a.near,ft.far=60;let _=a.matrixWorld,A=ve.setFromMatrixPosition(_),ae=Ce.set(0,0,-1).transformDirection(_),ce=qe.set(0,1,0).transformDirection(_);ft.position.set(A.x,-A.y,A.z);let te=new U(A.x+ae.x,-(A.y+ae.y),A.z+ae.z);ft.up.set(ce.x,-ce.y,ce.z),ft.lookAt(te),ft.updateProjectionMatrix(),ft.updateMatrixWorld();let Me=new li(new U(0,1,0),-.004).applyMatrix4(ft.matrixWorldInverse),Ee=new vt(Me.normal.x,Me.normal.y,Me.normal.z,Me.constant),me=ft.projectionMatrix,Oe=new vt((Math.sign(Ee.x)+me.elements[8])/me.elements[0],(Math.sign(Ee.y)+me.elements[9])/me.elements[5],-1,(1+me.elements[10])/me.elements[14]);Ee.multiplyScalar(2/Ee.dot(Oe)),me.elements[2]=Ee.x,me.elements[6]=Ee.y,me.elements[10]=Ee.z+1,me.elements[14]=Ee.w,ft.projectionMatrixInverse.copy(me).invert(),er.an.value=0,er.bild.value=null;let rt=qt.flatMap(Be=>[Be.pelz,...Be.haare]).filter(Be=>Be?.visible);rt.forEach(Be=>Be.visible=!1),Yn(0);let tt=L.visible;L.visible=!1,n.shadowMap.autoUpdate=!0,n.setRenderTarget(Ti),n.clear(),n.render(s,ft),n.shadowMap.autoUpdate=!1,L.visible=tt,rt.forEach(Be=>Be.visible=!0),Yn(1),er.an.value=1,er.bild.value=Ti.texture}let Yn=_=>{for(let A of qt)if(A.nah.length){let ae=A.g.position.distanceTo(a.position)*Math.tan(a.fov*Tt/360),ce=_&&(ae<(t>1?1.75:t?1.25:.85)||A===I.star&&ae<(t>1?2.2:1.5));A.nah.forEach(te=>te.visible=ce),A.fern.visible=!ce}},$t=new Ps(n),pn=new Lr(t>1?128:64,{type:kn}),ii=new gr(.1,120,pn),Ws=null,hu=_=>{let A=[];s.traverse(ae=>{ae.isMesh&&ae.visible&&!Object.values(C).includes(ae)&&ae.parent&&(A.push(ae),ae.visible=!1)}),_(),A.forEach(ae=>ae.visible=!0)};function sp(){hu(()=>{er.an.value=0,ii.position.set(0,1.3,-3),ii.update(n,s);let _=$t.fromCubemap(pn.texture);Ws?.dispose(),Ws=_,s.environment=_.texture})}hu(()=>{for(let _ in C)q(_),D[_]=u.sh?.[_]||B(_,1.35,_==="v"?-3.5:-3)}),l(),za.value=1;let uu=[0,0],qs=1;function fu(_,A,ae){uu=[_,A,ae],n.setPixelRatio(1);let ce=Sn(2,Bi(_*ae*qs)&-2),te=Sn(2,Bi(A*ae*qs)&-2);n.setSize(ce,te,!1),r.groesse(ce,te),a.aspect=_/A;let Me=t>1?2:3;Ti.setSize(Sn(2,Bi(ce/Me)),Sn(2,Bi(te/Me))),er.groesse.value.set(ce,te),I.breit=_/A<1?.62:_/A<1.4?.82:1}let du=-1,Z1=!0,ap=0,Ha=new ke,oc=new ke,lc=new ke;function op(_,A=_){let ae=wi((_-ru)/Kl,0,su-1e-4);I.sp=_,I.t=A,I.b=ae,I.s=ae*4,Xl.value=Oi.zeit.value=A;let ce=gt.length-1;for(;ce>0&&gt[ce].b>ae;)ce--;let te=gt[ce];I.k=(ae-te.b)/(te.e-te.b);let Me=I.k,Ee=ce!==du;du=ce,es=0,I.star=null,Ee&&q(te.s);let me=Qe[te.l],Oe=te.h(Me),rt=ae>=8&&ae<60&&ae!==23||ae>=60&&ae<66?1:.25,tt=(te.h===void 0,1);N[0].setRGB(...me[0]).multiplyScalar(Oe[0]*(1+.08*rt*de(0,3))),N[1].setRGB(...me[1]).multiplyScalar(Oe[1]*z(1,.42+1.15*be(0,2.4),rt*.85)),N[2].setRGB(...me[2]).multiplyScalar(Oe[2]*z(1,.42+1.15*be(1,2.4),rt*.85)),za.value=te.nachher?1-Ht(.7,.95,Me):1;let Be=Oi.sh.value,Je=D[te.s];for(let He=0;He<9;He++){let bn=0,xi=0,or=0;for(let Hi=0;Hi<3;Hi++){let hc=Je[Hi][He];bn+=hc[0]*N[Hi].r,xi+=hc[1]*N[Hi].g,or+=hc[2]*N[Hi].b}Be[He].set(bn,xi,or)}qt.forEach(He=>{He.g.visible=!1});for(let He in Xe)Xe[He].parent===s&&(Xe[He].visible=!1);G.forEach(He=>He.visible=!1),Y.visible=!1,Ot.visible=!1,ge.s.visible=!1,ql.value.forEach(He=>He.w=0),nr.vorher();let Ge=te.c(Me),dt=te.schlag?1:.6,pt=.011*(te.dof?.55:1),It=A*1.1,Ft=Ge[0]*(I.breit<1&&Nr(Ge[0])>1.6?z(1,I.breit,.5):1);a.position.set(Ft+Oa(It,1)*pt,Ge[1]+Oa(It,2)*pt*.8,Ge[2]+Oa(It,3)*pt),a.up.set(at(Ge[7]||0),In(Ge[7]||0),0),ve.set(Ge[3]*z(1,I.breit,.6)+Oa(It*.9,4)*pt*1.6,Ge[4]+Oa(It*.9,5)*pt*1.4,Ge[5]),a.lookAt(ve);let Pt=Math.tan(Ge[6]*Tt/360),kt=a.aspect,hn=kt>=1.5?Pt:kt<.8?Pt*(te.dof>1.1?1.26:1.1):Pt*1.06;if(a.fov=ni(88,2*Math.atan(hn)*180/Tt*(1-.022*dt*rt*de(0,6))),a.updateProjectionMatrix(),a.updateMatrixWorld(!0),te.f(Me),Pn[te.b]?.(Me),a.aspect<1&&I.star&&!te.stat&&!te.nachher){let He=ve.setFromMatrixPosition(Bt(I.star,"Head").matrixWorld).applyMatrix4(a.matrixWorldInverse),bn=He.x/Sn(.2,-He.z),xi=Math.tan(a.fov*Tt/360)*a.aspect*(te.dof?.14:.5);He.z<-.3&&Nr(bn)>xi&&(a.rotateY(-(Math.atan(bn)-Math.atan(Math.sign(bn)*xi))),a.updateMatrixWorld(!0))}Vi(te),nr.nachher(),qt.forEach(He=>Bd(He,a,r.h,t>1?1:.7));let Qt=[...se,Pe,Ze].filter(He=>He.g.visible)[0],Ut=te.nah?Ze:I.star||[_t,it,et].find(He=>He.g.visible)||Qt,Kt=te.kz?ve.set(...te.kz):Ut?Ut.g.position:ve.set(0,.8,-3),jt=Ce.copy(a.position).sub(Kt).setY(0).normalize(),ri=qe.set(jt.z,0,-jt.x),Zn=ce%2?1:-1;if(T.target.position.set(Kt.x,1.15,Kt.z),T.position.copy(T.target.position).addScaledVector(jt,2.7).addScaledVector(ri,1.9*Zn).setY(2.75),T.intensity=61*(te.key??1)*(te.dof>1?.87:1),T.color.setRGB(1,.86,.72),T.angle=.62,p.target.position.set(Kt.x,1.3,Kt.z),p.position.copy(p.target.position).addScaledVector(jt,-2.9).addScaledVector(ri,2.5*Zn).setY(2.7),p.color.copy(N[1]).multiplyScalar(1/Sn(.001,Sn(N[1].r,N[1].g,N[1].b))),p.intensity=85*(te.rim??1)*z(.75,1.25,be(0,2.4)*rt)*ni(1,Oe[1]+.15),w.target.position.copy(p.target.position),w.position.copy(w.target.position).addScaledVector(jt,-2.7).addScaledVector(ri,-2.6*Zn).setY(2.4),w.color.copy(N[2]).multiplyScalar(1/Sn(.001,Sn(N[2].r,N[2].g,N[2].b))),w.intensity=85*(te.rim??1)*z(.75,1.25,be(1,2.4)*rt)*ni(1,Oe[2]+.15),te.nachher){let He=1-Ht(.7,.95,Me);T.intensity*=He,p.intensity*=He,w.intensity*=He}s.environmentIntensity=.75;let si=te.nebel??1,Dn=Ha.copy(N[0]).multiplyScalar(.3).add(oc.copy(N[1]).multiplyScalar(.13)).add(lc.copy(N[2]).multiplyScalar(.13)),vi=te.s==="v"?.045:te.s==="p"?.055:.075;jh.value.set(Dn.r*vi*1.4,Dn.g*vi*1.4,Dn.b*vi*1.5,.012+.01*si),s.background.setRGB(Dn.r*vi*.55+6e-4,Dn.g*vi*.55+8e-4,Dn.b*vi*.6+.0018);let Ai=L.material.uniforms;Ai.f1.value.copy(N[1]).multiplyScalar(.055),Ai.f2.value.copy(N[2]).multiplyScalar(.055),Ai.f3.value.copy(N[0]).multiplyScalar(.018),Ai.st.value=ni(1,.34*si);let sr=new ut,ar=L.geometry.attributes.d,Fr=te.s==="v"?9:3;for(let He=0;He<x;He++){let bn=(mi(He+1)+A*.011*(1+mi(He+9)))%1;sr.makeTranslation((bn-.5)*Fr*2.2,mi(He+5)*(te.s==="v"?1.5:1.1)+.15,-1.5-mi(He+3)*(te.s==="v"?12:11)),L.setMatrixAt(He,sr),ar.setXYZW(He,mi(He+7)*6+A*.05*(mi(He+2)-.5),2.4+mi(He+4)*2.6,at(bn*Tt)*(.5+.5*mi(He+6)),mi(He+8))}ar.needsUpdate=L.instanceMatrix.needsUpdate=!0;let Gi=te.s==="v"?[[-7,9,-13,0],[7,9,-13,1],[-3.5,10.4,-13.2,1],[3.5,10.4,-13.2,0],[-11,7,-9,0],[11,7,-9,1]]:te.s==="p"?[[-1.9,4.2,-3,0],[1.9,4.2,-3,1],[-1.9,4.2,-8.6,1],[1.9,4.2,-8.6,0]]:[[-1.35,2.85,-2.8,0],[1.35,2.85,-2.8,1],[-1.35,2.85,-6.5,1],[1.35,2.85,-6.5,0]],Ei=new un;for(let He=0;He<ue;He++){let bn=Gi[He];if(!bn){fe.setMatrixAt(He,sr.makeScale(0,0,0)),Q.setMatrixAt(He,sr);continue}let xi=N[1+bn[3]],or=te.s==="v"?1:.35;Ei.position.set(bn[0],bn[1],bn[2]),Ei.rotation.set((te.s==="v"?-.75:-.12)+.28*or*at(I.s*Tt/4+He),0,.45*or*at(I.s*Tt/4*1.5+He*1.9)-(bn[0]>0?.25:-.25)*(te.s==="v"?1:.2));let Hi=te.s==="v"?13:3.6;Ei.scale.set(Hi*.16,Hi,Hi*.16),Ei.updateMatrix(),fe.setMatrixAt(He,Ei.matrix),fe.setColorAt(He,Ha.copy(xi).multiplyScalar((te.s==="v"?.28:.1)*si)),Ei.scale.setScalar(te.s==="v"?1.5:.001),Ei.updateMatrix(),Q.setMatrixAt(He,Ei.matrix),Q.setColorAt(He,Ha.copy(xi).multiplyScalar(2.6))}for(let He of[fe,Q])He.instanceMatrix.needsUpdate=!0,He.instanceColor.needsUpdate=!0;let cc=te.feuer?Sn(Math.exp(-((ae-te.b)*4)%4*1.1),0)*(ae-te.b<4?1:0):0;if(ye.visible=cc>.02,ye.visible){let He=ye.material.uniforms;He.ze.value=A,He.an.value=cc,te.feuer.forEach(([bn,xi],or)=>He.x.value[or].set(bn*z(1,I.breit,.5),0,xi)),p.intensity+=cc*60}if(Le.visible=!!te.funken||te.b===62,Le.visible){let He=Le.material.uniforms;He.ze.value=A,He.an.value=te.b===62?1-Ht(.1,.3,Me):1,(te.funken||[[-4,-7],[4,-7]]).forEach(([bn,xi],or)=>He.x.value[or].set(bn*z(1,I.breit,.5),0,xi))}P.visible=!!te.konf,P.visible&&(P.material.uniforms.ze.value=(ae-60)*Kl,P.material.uniforms.li.value.copy(N[1]).add(N[2]).multiplyScalar(.1).add(Ha.setRGB(.5,.45,.4)),P.material.uniforms.m.value.set(0,0,-3.2)),cn.value.setRGB(9,8.4,7.6),Ee&&sp(),t>1||Ee||!(ap++&1)?yn():Yn(1);let lp=ae<.6?1-Ht(.02,.5,ae):ae>67.2?Ht(67.25,67.95,ae):0,cp=typeof te.fo=="function"?te.fo(Me):te.fo||(Ut?Sn(.4,ve.setFromMatrixPosition(Bt(Ut,"Head").matrixWorld).sub(a.position).dot(Ce.set(0,0,-1).transformDirection(a.matrixWorld))-.07):4);oc.setRGB(...me[2]).multiplyScalar(.1),lc.setRGB(1.03,1,.955);let hp=z(cp,rr-.05,Ht(.35,.8,_n));return r.male(s,a,{zeit:A,fokus:hp,dof:(te.dof??.19)*.66,belich:1.16,schatten:oc,lichter:lc,schwarz:lp,weiss:0,bloom:.055,streif:.17,rand:.68,satt:1.035,ab:.29,balken:i.balken?i.balken():0}),ce}return{SH:D,male:op,groesse:fu,setzSkala(_){Nr(_-qs)>.01&&(qs=_,fu(...uu))},skala:()=>qs,druck:ir,SP:Se,Z:I,SZ:gt,ENDE:ru+su*Kl,TAKT:Kl,V0:ru,r:n,cam:a,sz:s,teile:_=>{_t=se[_[0]],it=se[_[1]],et=se[_[2]]},ALLE:qt,D:Xe}}var fn=i=>document.getElementById(i),ka=(i,e)=>{try{return e===void 0?localStorage.getItem(i):localStorage.setItem(i,e)}catch{return null}},ic=i=>{try{return JSON.parse(ka(i)||"null")}catch{return null}},lu=new URLSearchParams(location.search),jl=ic("stadt")||{},U1=String(ic("latte-name")||"").slice(0,14)||"Du",Xd={michelle:[1,9,2,0,0,0,10,9,10,4,10,1,0,0,0,0,0],latte:[0,8,1,0,4,1,4,1,4,3,4,0,2,1,0,0,0],jade:[0,1,0,3,0,0,0,3,7,3,1,0,1,0,0,0,0],gaggi:[0,0,3,1,3,0,0,0,3,1,10,3,7,0,0,0,0],anwalt:[1,3,0,0,0,0,0,2,10,0,10,1,1,0,0,0,0],samshel:[0,4,6,0,0,2,5,1,9,0,1,3,6,1,0,0,0],sevderus:[1,4,3,0,0,4,0,4,0,2,0,13,3,0,0,0,0],becher:[0,13,0,2,0,9,3,0,3,1,1,0,2,0,0,0,0],benno:[0,2,5,0,0,6,3,5,1,0,1,0,0,1,0,0,0]},z1=Array.isArray(jl.ich)&&jl.ich.length>=14?jl.ich:Xd[jl.figur]||Xd.latte,rc=matchMedia("(pointer:coarse)").matches,O1=navigator.deviceMemory&&navigator.deviceMemory<4||navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4&&rc,ec=lu.has("q")?+lu.get("q"):O1?0:rc?1:2,At=null,Un=null,Ba=null,Os=null,$d=0,Bs=!1;var sc=!1,jd=null,tc=()=>ka("lattesound")!=="off",B1=fn("film"),k1=()=>Math.min(devicePixelRatio||1,ec>1||ec?1.5:1.1),Qd=()=>{At&&At.groesse(innerWidth,innerHeight,k1())},Yd=i=>{fn("los").textContent=i},au=i=>new Promise(e=>setTimeout(e,i));async function V1(){let i=fetch("../lied.mp3").then(a=>{if(!a.ok)throw new Error("lied "+a.status);return a.arrayBuffer()}).then(async a=>{let o=window.OfflineAudioContext||window.webkitOfflineAudioContext;try{Ba=await new o(2,44100,44100).decodeAudioData(a.slice(0))}catch{}return a}).catch(()=>null);At=await qd({leinwand:B1,weg:"./",stufe:ec,figur:z1,fort:a=>{fn("bal").style.width=Math.round(a*70)+"%"}}),Qd();let e=[.5,4.5,8.6,21.5,26.5,34.5,37.5,60.5,62.8,56.7];Yd("Licht wird eingerichtet"),await au(40);for(let[a,o]of e.entries())At.male(At.V0+o*At.TAKT,0),At.r.info.reset(),fn("bal").style.width=70+Math.round((a+1)/e.length*26)+"%",await au(30);let t=At.r.getContext(),n=new Uint8Array(4),r=()=>{let a=performance.now();for(let o=0;o<2;o++)At.male(At.V0+56.72*At.TAKT,0);return t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,n),At.r.info.reset(),(performance.now()-a)/2};r();let s=r();rc&&s>26&&At.setzSkala(s>70?.5:s>42?.66:.8),window.__lied=await Promise.race([i,au(9e3)]),At.male(At.V0+(ec>1?20.4:56.75)*At.TAKT,0),At.r.info.reset(),fn("bal").style.width="100%",document.body.classList.add("bereit"),fn("los").disabled=!1,Yd("Action!")}var nc=0,G1=()=>{if(!Bs)return 0;let i=(performance.now()-nc)/1e3;if(Un&&Os&&Un.state==="running"){let e=Math.max(0,Un.currentTime-$d-(Un.outputLatency||0));return Math.abs(e-i)>.05&&(nc=performance.now()-e*1e3),e}return i};function H1(i){if(!Ba||!Un)return;try{Os?.stop()}catch{}Os=Un.createBufferSource(),Os.buffer=Ba;let e=Un.createGain();e.gain.value=tc()?.9:0,Os.connect(e).connect(Un.destination),At.klang=e,$d=Un.currentTime+.06-i,Os.start(Un.currentTime+.06,i)}function ep(i=0){if(At){nc=performance.now()-i*1e3,Bs=!0,sc=!1,Object.assign(At.SP,{art:"",seit:-99,pkt:0,tr:0,n:0,nahT:void 0}),document.body.className="bereit spielt",tp(0);try{Un??(Un=new(window.AudioContext||window.webkitAudioContext));let e=()=>H1((performance.now()-nc)/1e3),t=Un.resume();Ba?Un.state==="running"?e():(t||Promise.resolve()).then(e,()=>{}):window.__lied&&Un.decodeAudioData(window.__lied.slice(0)).then(n=>{Ba=n,e()},()=>{})}catch{}try{navigator.wakeLock?.request("screen").then(e=>jd=e,()=>{})}catch{}}}var W1=0,tp=i=>{W1=i,fn("fame").textContent=Math.round(i)},np=(i,e)=>{if(e?.preventDefault(),!Bs||sc)return;let t=At.druck(i),n=document.querySelector('[data-a="'+i+'"]');tp(At.SP.pkt),n.classList.remove("gut","spitze"),n.offsetWidth,t&&n.classList.add(t>1?"spitze":"gut"),navigator.vibrate?.(t>1?18:8);let r=document.createElement("i");r.className="plus"+(t>1?" top":""),r.textContent=t>1?"Im Takt!":t?"+6":"+2",n.append(r),setTimeout(()=>r.remove(),700)};document.querySelectorAll("[data-a]").forEach(i=>i.addEventListener("pointerdown",e=>np(i.dataset.a,e)));addEventListener("keydown",i=>{let e={1:"tanz",2:"flagge",3:"zeichen",4:"nah"}[i.key];e&&!i.repeat&&np(e),i.key==="Escape"&&(location.href="../")});fn("los").onclick=()=>ep(+(lu.get("b")||0)*2.526);fn("zu").onclick=()=>location.href="../";fn("ton").onclick=()=>{ka("lattesound",tc()?"off":"on"),ip(),At?.klang&&(At.klang.gain.value=tc()?.9:0)};var ip=()=>fn("ton").classList.toggle("aus",!tc());ip();fn("nochmal").onclick=()=>ep(0);fn("heim").onclick=()=>location.href="../";var q1=[[0,"Statist"],[250,"Komparse"],[600,"Nebenrolle"],[1100,"Publikumsliebling"],[1800,"Hauptrolle"],[2600,"Superstar"]];function X1(){sc=!0,Bs=!1;try{jd?.release()}catch{}let i=Math.round(At.SP.pkt),e=q1.findLast(r=>i>=r[0])[1],t=ic("dreh")||{},n=Math.max(t.b||0,i);if(ka("dreh",JSON.stringify({n:(t.n||0)+1,b:n})),document.body.className="bereit ende",fn("rolle").textContent=e,fn("wer").textContent=U1,fn("pkt").textContent=i,fn("neu").hidden=!(i>(t.b||0)&&i>0),window.BOARD&&i>(t.b||0))try{BOARD.result(document.createElement("div"),"dreh","fame",i)}catch{}}var Zd=0,ou=0,Ql=0,Jd=0;function rp(i){if(requestAnimationFrame(rp),!At)return;let e=i-Zd;if(Zd=i,!document.hidden){if(Bs){let t=G1();if(t>=At.ENDE-.05)return X1();At.male(t,t),At.r.info.reset();let n=(At.Z.s%1+1)%1;document.documentElement.style.setProperty("--t",n.toFixed(3));let r=Math.floor(t*25);if(r!==Jd){Jd=r;let s=a=>String(Math.floor(a)).padStart(2,"0");fn("tc").textContent="00:"+s(t/60)+":"+s(t%60)+":"+s(r%25)}if(fn("titel").classList.toggle("an",At.Z.b>.7&&At.Z.b<2),e<200&&(ou+=e,Ql++),Ql>=30){let s=ou/Ql;Ql=ou=0;let a=At.skala();s>30&&a>.5?At.setzSkala(Math.max(.5,a*(s>45?.78:.88))):s<18.5&&a<1&&At.setzSkala(Math.min(1,a*1.08))}}else if(!rc&&!sc&&document.body.classList.contains("bereit")){let t=At.V0+(20.4+i*12e-5%1.4)*At.TAKT;At.male(t,i/1e3),At.r.info.reset()}}}addEventListener("resize",Qd);document.addEventListener("visibilitychange",()=>{!Un||!Bs||(document.hidden?Un.suspend():Un.resume())});var Y1=(()=>{try{let i=document.createElement("canvas").getContext("webgl2");return!!i&&!!i.getExtension("EXT_color_buffer_float")||!!i&&!!i.getExtension("EXT_color_buffer_half_float")}catch{return!1}})();Y1?V1().then(()=>requestAnimationFrame(rp)).catch(i=>{console.error(i),Kd(i)}):Kd("WebGL2 fehlt");function Kd(i){let e=document.createElement("p");e.style.cssText="margin:0;opacity:.6;font-size:12px;text-align:center;max-width:300px;overflow-wrap:anywhere",e.textContent=String(i?.message||i||"").slice(0,160),fn("vorn").append(e),fn("los").textContent="Geht auf diesem Ger\xE4t nicht";let t=ic("dreh")||{};ka("dreh",JSON.stringify({n:(t.n||0)+1,b:t.b||0})),fn("los").disabled=!1,fn("los").onclick=()=>location.href="../"}window.DF=()=>At;})();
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
