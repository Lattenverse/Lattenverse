(()=>{var ef=0,Kc=1,tf=2;var Xr=1,nf=2,Cs=3,Ki=0,Vn=1,An=2,Yr=0,Is=1,bi=2,$c=3,jc=4,rf=5;var Zr=100,sf=101,af=102,of=103,lf=104,cf=200,hf=201,uf=202,ff=203,Qc=204,eh=205,df=206,pf=207,mf=208,gf=209,vf=210,xf=211,_f=212,yf=213,Mf=214,wo=0,To=1,Ao=2,_s=3,Eo=4,Ro=5,Co=6,Io=7,th=0,bf=1,Sf=2,Si=0,nh=1,ih=2,rh=3,sh=4,ah=5,oh=6,lh=7,Gc="attached",wf="detached",ch=300,vr=301,Ir=302,Ta=303,Aa=304,ys=1e3,Xi=1001,Po=1002,un=1003,tl=1004;var hh=1005;var dn=1006,Tf=1007;var di=1008;var ei=1009,uh=1010,fh=1011,Ps=1012,nl=1013,pi=1014,zn=1015,Gn=1016,il=1017,rl=1018,Jr=1020,dh=35902,ph=35899,mh=1021,gh=1022,ti=1023,Yi=1026,$i=1027,sl=1028,al=1029,Pr=1030,ol=1031;var ll=1033,Ea=33776,Ra=33777,Ca=33778,Ia=33779,cl=35840,hl=35841,ul=35842,fl=35843,dl=36196,pl=37492,ml=37496,gl=37488,vl=37489,Pa=37490,xl=37491,_l=37808,yl=37809,Ml=37810,bl=37811,Sl=37812,wl=37813,Tl=37814,Al=37815,El=37816,Rl=37817,Cl=37818,Il=37819,Pl=37820,Ll=37821,Dl=36492,Nl=36494,Fl=36495,Ul=36283,zl=36284,La=36285,Ol=36286;var sa=2300,Lo=2301,Mo=2302,Hc=2303,Wc=2400,qc=2401,Xc=2402;var Af=3200;var Bl=0,Ef=1,xr="",Un="srgb",wr="srgb-linear",aa="linear",jt="srgb";var bo=7680;var Rf=519,Cf=512,If=513,Pf=514,vh=515,Lf=516,Df=517,xh=518,_h=519,Nf=35044;var yh="300 es",yi=2e3,Ms=2001;function pp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var mp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(mp.Float16Array=Float16Array);function gp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function bs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ff(){let i=bs("canvas");return i.style.display="block",i}var vu={},Ss=null;function Mh(...i){let e="THREE."+i.shift();Ss?Ss("log",e,...i):console.log(e,...i)}function Uf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function et(...i){i=Uf(i);let e="THREE."+i.shift();if(Ss)Ss("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ct(...i){i=Uf(i);let e="THREE."+i.shift();if(Ss)Ss("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Mi(...i){let e=i.join(" ");e in vu||(vu[e]=!0,et(...i))}function zf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Of={[wo]:wo,[Ao]:Co,[Eo]:Eo,[_s]:Ro,[To]:To,[Co]:Ao,[Io]:Io,[Ro]:_s},Zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xu=1234567,ia=Math.PI/180,Gr=180/Math.PI;function Kr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]+"-"+Hn[e&255]+Hn[e>>8&255]+"-"+Hn[e>>16&15|64]+Hn[e>>24&255]+"-"+Hn[t&63|128]+Hn[t>>8&255]+"-"+Hn[t>>16&255]+Hn[t>>24&255]+Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]).toLowerCase()}function St(i,e,t){return Math.max(e,Math.min(t,i))}function bh(i,e){return(i%e+e)%e}function vp(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function xp(i,e,t){return i!==e?(t-i)/(e-i):0}function ra(i,e,t){return(1-t)*i+t*e}function _p(i,e,t,n){return ra(i,e,1-Math.exp(-t*n))}function yp(i,e=1){return e-Math.abs(bh(i,e*2)-e)}function Mp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function bp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Sp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function wp(i,e){return i+Math.random()*(e-i)}function Tp(i){return i*(.5-Math.random())}function Ap(i){i!==void 0&&(xu=i);let e=xu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ep(i){return i*ia}function Rp(i){return i*Gr}function Cp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ip(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Da(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Pp(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),u=a((e+n)/2),f=s((e-n)/2),h=a((e-n)/2),d=s((n-e)/2),v=a((n-e)/2);switch(r){case"XYX":i.set(o*u,l*f,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*f,o*c);break;case"ZXZ":i.set(l*f,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*v,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*v,o*c);break;case"ZYZ":i.set(l*v,l*d,o*u,o*c);break;default:et("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Sh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Sh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function kf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Sh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ls={DEG2RAD:ia,RAD2DEG:Gr,generateUUID:Kr,clamp:St,euclideanModulo:bh,mapLinear:vp,inverseLerp:xp,lerp:ra,damp:_p,pingpong:yp,smoothstep:Mp,smootherstep:bp,randInt:Sp,randFloat:wp,randFloatSpread:Tp,seededRandom:Ap,degToRad:Ep,radToDeg:Rp,isPowerOfTwo:Cp,ceilPowerOfTwo:Ip,floorPowerOfTwo:Da,setQuaternionFromProperEuler:Pp,normalize:kf,denormalize:Bf},Ch=class Ch{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ch.prototype.isVector2=!0;var Ye=Ch,an=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3],h=s[a+0],d=s[a+1],v=s[a+2],M=s[a+3];if(f!==M||l!==h||c!==d||u!==v){let m=l*h+c*d+u*v+f*M;m<0&&(h=-h,d=-d,v=-v,M=-M,m=-m);let g=1-o;if(m<.9995){let b=Math.acos(m),D=Math.sin(b);g=Math.sin(g*b)/D,o=Math.sin(o*b)/D,l=l*g+h*o,c=c*g+d*o,u=u*g+v*o,f=f*g+M*o}else{l=l*g+h*o,c=c*g+d*o,u=u*g+v*o,f=f*g+M*o;let b=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=b,c*=b,u*=b,f*=b}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[a],h=s[a+1],d=s[a+2],v=s[a+3];return e[t]=o*v+u*f+l*d-c*h,e[t+1]=l*v+u*h+c*f-o*d,e[t+2]=c*v+u*d+o*h-l*f,e[t+3]=u*v-o*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),f=o(s/2),h=l(n/2),d=l(r/2),v=l(s/2);switch(a){case"XYZ":this._x=h*u*f+c*d*v,this._y=c*d*f-h*u*v,this._z=c*u*v+h*d*f,this._w=c*u*f-h*d*v;break;case"YXZ":this._x=h*u*f+c*d*v,this._y=c*d*f-h*u*v,this._z=c*u*v-h*d*f,this._w=c*u*f+h*d*v;break;case"ZXY":this._x=h*u*f-c*d*v,this._y=c*d*f+h*u*v,this._z=c*u*v+h*d*f,this._w=c*u*f-h*d*v;break;case"ZYX":this._x=h*u*f-c*d*v,this._y=c*d*f+h*u*v,this._z=c*u*v-h*d*f,this._w=c*u*f+h*d*v;break;case"YZX":this._x=h*u*f+c*d*v,this._y=c*d*f+h*u*v,this._z=c*u*v-h*d*f,this._w=c*u*f-h*d*v;break;case"XZY":this._x=h*u*f-c*d*v,this._y=c*d*f-h*u*v,this._z=c*u*v+h*d*f,this._w=c*u*f+h*d*v;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ih=class Ih{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_u.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_u.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),u=2*(o*t-s*r),f=2*(s*n-a*t);return this.x=t+l*c+a*f-o*u,this.y=n+l*u+o*c-s*f,this.z=r+l*f+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mc.copy(this).projectOnVector(e),this.sub(mc)}reflect(e){return this.sub(mc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ih.prototype.isVector3=!0;var z=Ih,mc=new z,_u=new an,Ph=class Ph{constructor(e,t,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],v=n[8],M=r[0],m=r[3],g=r[6],b=r[1],D=r[4],I=r[7],P=r[2],w=r[5],p=r[8];return s[0]=a*M+o*b+l*P,s[3]=a*m+o*D+l*w,s[6]=a*g+o*I+l*p,s[1]=c*M+u*b+f*P,s[4]=c*m+u*D+f*w,s[7]=c*g+u*I+f*p,s[2]=h*M+d*b+v*P,s[5]=h*m+d*D+v*w,s[8]=h*g+d*I+v*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,h=o*l-u*s,d=c*s-a*l,v=t*f+n*h+r*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/v;return e[0]=f*M,e[1]=(r*c-u*n)*M,e[2]=(o*n-r*a)*M,e[3]=h*M,e[4]=(u*t-r*l)*M,e[5]=(r*s-o*t)*M,e[6]=d*M,e[7]=(n*l-c*t)*M,e[8]=(a*t-n*s)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gc.makeScale(e,t)),this}rotate(e){return Mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gc.makeRotation(-e)),this}translate(e,t){return Mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ph.prototype.isMatrix3=!0;var mt=Ph,gc=new mt,yu=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mu=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lp(){let i={enabled:!0,workingColorSpace:wr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===jt&&(r.r=dr(r.r),r.g=dr(r.g),r.b=dr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===jt&&(r.r=xs(r.r),r.g=xs(r.g),r.b=xs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===xr?aa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[wr]:{primaries:e,whitePoint:n,transfer:aa,toXYZ:yu,fromXYZ:Mu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:e,whitePoint:n,transfer:jt,toXYZ:yu,fromXYZ:Mu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),i}var Ot=Lp();function dr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var is,Do=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{is===void 0&&(is=bs("canvas")),is.width=e.width,is.height=e.height;let r=is.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=is}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=bs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=dr(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(dr(t[n]/255)*255):t[n]=dr(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dp=0,ws=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Kr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(vc(r[a].image)):s.push(vc(r[a]))}else s=vc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function vc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Do.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var Np=0,xc=new z,qn=class i extends Zi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Xi,r=Xi,s=dn,a=di,o=ti,l=ei,c=i.DEFAULT_ANISOTROPY,u=xr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Kr(),this.name="",this.source=new ws(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xc).x}get height(){return this.source.getSize(xc).y}get depth(){return this.source.getSize(xc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ch)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ys:e.x=e.x-Math.floor(e.x);break;case Xi:e.x=e.x<0?0:1;break;case Po:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ys:e.y=e.y-Math.floor(e.y);break;case Xi:e.y=e.y<0?0:1;break;case Po:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=ch;qn.DEFAULT_ANISOTROPY=1;var Lh=class Lh{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=St(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],v=l[9],M=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-M)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+M)<.1&&Math.abs(v+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let D=(c+1)/2,I=(d+1)/2,P=(g+1)/2,w=(u+h)/4,p=(f+M)/4,S=(v+m)/4;return D>I&&D>P?D<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(D),r=w/n,s=p/n):I>P?I<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(I),n=w/r,s=S/r):P<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),n=p/s,r=S/s),this.set(n,r,s,t),this}let b=Math.sqrt((m-v)*(m-v)+(f-M)*(f-M)+(h-u)*(h-u));return Math.abs(b)<.001&&(b=1),this.x=(m-v)/b,this.y=(f-M)/b,this.z=(h-u)/b,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Lh.prototype.isVector4=!0;var yt=Lh,No=class extends Zi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new qn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ws(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends No{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},oa=class extends qn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fo=class extends qn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var el=class el{constructor(e,t,n,r,s,a,o,l,c,u,f,h,d,v,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,u,f,h,d,v,M,m)}set(e,t,n,r,s,a,o,l,c,u,f,h,d,v,M,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=v,g[11]=M,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new el().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/rs.setFromMatrixColumn(e,0).length(),s=1/rs.setFromMatrixColumn(e,1).length(),a=1/rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=a*u,d=a*f,v=o*u,M=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+v*c,t[5]=h-M*c,t[9]=-o*l,t[2]=M-h*c,t[6]=v+d*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,v=c*u,M=c*f;t[0]=h+M*o,t[4]=v*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-v,t[6]=M+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,v=c*u,M=c*f;t[0]=h-M*o,t[4]=-a*f,t[8]=v+d*o,t[1]=d+v*o,t[5]=a*u,t[9]=M-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,d=a*f,v=o*u,M=o*f;t[0]=l*u,t[4]=v*c-d,t[8]=h*c+M,t[1]=l*f,t[5]=M*c+h,t[9]=d*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,d=a*c,v=o*l,M=o*c;t[0]=l*u,t[4]=M-h*f,t[8]=v*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*f+v,t[10]=h-M*f}else if(e.order==="XZY"){let h=a*l,d=a*c,v=o*l,M=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+M,t[5]=a*u,t[9]=d*f-v,t[2]=v*f-d,t[6]=o*u,t[10]=M*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fp,e,Up)}lookAt(e,t,n){let r=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),yr.crossVectors(n,ai),yr.lengthSq()===0&&(Math.abs(n.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),yr.crossVectors(n,ai)),yr.normalize(),Ya.crossVectors(ai,yr),r[0]=yr.x,r[4]=Ya.x,r[8]=ai.x,r[1]=yr.y,r[5]=Ya.y,r[9]=ai.y,r[2]=yr.z,r[6]=Ya.z,r[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],v=n[2],M=n[6],m=n[10],g=n[14],b=n[3],D=n[7],I=n[11],P=n[15],w=r[0],p=r[4],S=r[8],F=r[12],N=r[1],H=r[5],Y=r[9],k=r[13],X=r[2],$=r[6],ne=r[10],W=r[14],re=r[3],K=r[7],te=r[11],ye=r[15];return s[0]=a*w+o*N+l*X+c*re,s[4]=a*p+o*H+l*$+c*K,s[8]=a*S+o*Y+l*ne+c*te,s[12]=a*F+o*k+l*W+c*ye,s[1]=u*w+f*N+h*X+d*re,s[5]=u*p+f*H+h*$+d*K,s[9]=u*S+f*Y+h*ne+d*te,s[13]=u*F+f*k+h*W+d*ye,s[2]=v*w+M*N+m*X+g*re,s[6]=v*p+M*H+m*$+g*K,s[10]=v*S+M*Y+m*ne+g*te,s[14]=v*F+M*k+m*W+g*ye,s[3]=b*w+D*N+I*X+P*re,s[7]=b*p+D*H+I*$+P*K,s[11]=b*S+D*Y+I*ne+P*te,s[15]=b*F+D*k+I*W+P*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],v=e[3],M=e[7],m=e[11],g=e[15],b=l*d-c*h,D=o*d-c*f,I=o*h-l*f,P=a*d-c*u,w=a*h-l*u,p=a*f-o*u;return t*(M*b-m*D+g*I)-n*(v*b-m*P+g*w)+r*(v*D-M*P+g*p)-s*(v*I-M*w+m*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(s*u-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],v=e[12],M=e[13],m=e[14],g=e[15],b=t*o-n*a,D=t*l-r*a,I=t*c-s*a,P=n*l-r*o,w=n*c-s*o,p=r*c-s*l,S=u*M-f*v,F=u*m-h*v,N=u*g-d*v,H=f*m-h*M,Y=f*g-d*M,k=h*g-d*m,X=b*k-D*Y+I*H+P*N-w*F+p*S;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/X;return e[0]=(o*k-l*Y+c*H)*$,e[1]=(r*Y-n*k-s*H)*$,e[2]=(M*p-m*w+g*P)*$,e[3]=(h*w-f*p-d*P)*$,e[4]=(l*N-a*k-c*F)*$,e[5]=(t*k-r*N+s*F)*$,e[6]=(m*I-v*p-g*D)*$,e[7]=(u*p-h*I+d*D)*$,e[8]=(a*Y-o*N+c*S)*$,e[9]=(n*N-t*Y-s*S)*$,e[10]=(v*w-M*I+g*b)*$,e[11]=(f*I-u*w-d*b)*$,e[12]=(o*F-a*H-l*S)*$,e[13]=(t*H-n*F+r*S)*$,e[14]=(M*D-v*P-m*b)*$,e[15]=(u*P-f*D+h*b)*$,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,f=o+o,h=s*c,d=s*u,v=s*f,M=a*u,m=a*f,g=o*f,b=l*c,D=l*u,I=l*f,P=n.x,w=n.y,p=n.z;return r[0]=(1-(M+g))*P,r[1]=(d+I)*P,r[2]=(v-D)*P,r[3]=0,r[4]=(d-I)*w,r[5]=(1-(h+g))*w,r[6]=(m+b)*w,r[7]=0,r[8]=(v+D)*p,r[9]=(m-b)*p,r[10]=(1-(h+M))*p,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=rs.set(r[0],r[1],r[2]).length(),o=rs.set(r[4],r[5],r[6]).length(),l=rs.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Ci.copy(this);let c=1/a,u=1/o,f=1/l;return Ci.elements[0]*=c,Ci.elements[1]*=c,Ci.elements[2]*=c,Ci.elements[4]*=u,Ci.elements[5]*=u,Ci.elements[6]*=u,Ci.elements[8]*=f,Ci.elements[9]*=f,Ci.elements[10]*=f,t.setFromRotationMatrix(Ci),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=yi,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(n-r),h=(t+e)/(t-e),d=(n+r)/(n-r),v,M;if(l)v=s/(a-s),M=a*s/(a-s);else if(o===yi)v=-(a+s)/(a-s),M=-2*a*s/(a-s);else if(o===Ms)v=-a/(a-s),M=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=yi,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-r),h=-(t+e)/(t-e),d=-(n+r)/(n-r),v,M;if(l)v=1/(a-s),M=a/(a-s);else if(o===yi)v=-2/(a-s),M=-(a+s)/(a-s);else if(o===Ms)v=-1/(a-s),M=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=v,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};el.prototype.isMatrix4=!0;var ot=el,rs=new z,Ci=new ot,Fp=new z(0,0,0),Up=new z(1,1,1),yr=new z,Ya=new z,ai=new z,bu=new ot,Su=new an,Rn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-St(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(St(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-St(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Su.setFromEuler(this),this.setFromQuaternion(Su,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var la=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zp=0,wu=new z,ss=new an,lr=new ot,Za=new z,Js=new z,Op=new z,Bp=new an,Tu=new z(1,0,0),Au=new z(0,1,0),Eu=new z(0,0,1),Ru={type:"added"},kp={type:"removed"},as={type:"childadded",child:null},_c={type:"childremoved",child:null},yc=!0,Mc=!0,pn=class i extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new Rn,n=new an,r=new z(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ot},normalMatrix:{value:new mt}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=yc,this.matrixWorldAutoUpdate=Mc,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.multiply(ss),this}rotateOnWorldAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.premultiply(ss),this}rotateX(e){return this.rotateOnAxis(Tu,e)}rotateY(e){return this.rotateOnAxis(Au,e)}rotateZ(e){return this.rotateOnAxis(Eu,e)}translateOnAxis(e,t){return wu.copy(e).applyQuaternion(this.quaternion),this.position.add(wu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tu,e)}translateY(e){return this.translateOnAxis(Au,e)}translateZ(e){return this.translateOnAxis(Eu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(lr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Za.copy(e):Za.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?lr.lookAt(Js,Za,this.up):lr.lookAt(Za,Js,this.up),this.quaternion.setFromRotationMatrix(lr),r&&(lr.extractRotation(r.matrixWorld),ss.setFromRotationMatrix(lr),this.quaternion.premultiply(ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ru),as.child=e,this.dispatchEvent(as),as.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kp),_c.child=e,this.dispatchEvent(_c),_c.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),lr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),lr.multiply(e.parent.matrixWorld)),e.applyMatrix4(lr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ru),as.child=e,this.dispatchEvent(as),as.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,e,Op),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,Bp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=r,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mc=e}};pn.DEFAULT_UP=new z(0,1,0);var ci=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vp={type:"move"},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let M of e.hand.values()){let m=t.getJointPose(M,n),g=this._getHandJoint(c,M);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,v=.005;c.inputState.pinching&&h>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vp)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ci;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},zr={h:0,s:0,l:0};function bc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ot.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ot.workingColorSpace){if(e=bh(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=bc(a,s,e+1/3),this.g=bc(a,s,e),this.b=bc(a,s,e-1/3)}return Ot.colorSpaceToWorking(this,r),this}setStyle(e,t=Un){function n(s){s!==void 0&&parseFloat(s)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Un){let n=Vf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}copyLinearToSRGB(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Un){return Ot.workingToColorSpace(Wn.copy(this),e),Math.round(St(Wn.r*255,0,255))*65536+Math.round(St(Wn.g*255,0,255))*256+Math.round(St(Wn.b*255,0,255))}getHexString(e=Un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ot.workingColorSpace){Ot.workingToColorSpace(Wn.copy(this),t);let n=Wn.r,r=Wn.g,s=Wn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ot.workingColorSpace){return Ot.workingToColorSpace(Wn.copy(this),t),e.r=Wn.r,e.g=Wn.g,e.b=Wn.b,e}getStyle(e=Un){Ot.workingToColorSpace(Wn.copy(this),e);let t=Wn.r,n=Wn.g,r=Wn.b;return e!==Un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(zr),Ii.s===0&&(Ii.h=zr.h),zr.s===0&&(zr.h=Ii.h);let n=ra(Ii.h,zr.h,t),r=ra(Ii.s,zr.s,t),s=ra(Ii.l,zr.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wn=new Oe;Oe.NAMES=Vf;var Hr=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Pi=new z,cr=new z,Sc=new z,hr=new z,os=new z,ls=new z,Cu=new z,wc=new z,Tc=new z,Ac=new z,Ec=new yt,Rc=new yt,Cc=new yt,ca=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Pi.subVectors(e,t),r.cross(Pi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Pi.subVectors(r,t),cr.subVectors(n,t),Sc.subVectors(e,t);let a=Pi.dot(Pi),o=Pi.dot(cr),l=Pi.dot(Sc),c=cr.dot(cr),u=cr.dot(Sc),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,v=(a*u-o*l)*h;return s.set(1-d-v,v,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,hr)===null?!1:hr.x>=0&&hr.y>=0&&hr.x+hr.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,hr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,hr.x),l.addScaledVector(a,hr.y),l.addScaledVector(o,hr.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Ec.setScalar(0),Rc.setScalar(0),Cc.setScalar(0),Ec.fromBufferAttribute(e,t),Rc.fromBufferAttribute(e,n),Cc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ec,s.x),a.addScaledVector(Rc,s.y),a.addScaledVector(Cc,s.z),a}static isFrontFacing(e,t,n,r){return Pi.subVectors(n,t),cr.subVectors(e,t),Pi.cross(cr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pi.subVectors(this.c,this.b),cr.subVectors(this.a,this.b),Pi.cross(cr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;os.subVectors(r,n),ls.subVectors(s,n),wc.subVectors(e,n);let l=os.dot(wc),c=ls.dot(wc);if(l<=0&&c<=0)return t.copy(n);Tc.subVectors(e,r);let u=os.dot(Tc),f=ls.dot(Tc);if(u>=0&&f<=u)return t.copy(r);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(os,a);Ac.subVectors(e,s);let d=os.dot(Ac),v=ls.dot(Ac);if(v>=0&&d<=v)return t.copy(s);let M=d*c-l*v;if(M<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(ls,o);let m=u*v-d*f;if(m<=0&&f-u>=0&&d-v>=0)return Cu.subVectors(s,r),o=(f-u)/(f-u+(d-v)),t.copy(r).addScaledVector(Cu,o);let g=1/(m+M+h);return a=M*g,o=h*g,t.copy(n).addScaledVector(os,a).addScaledVector(ls,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Di=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Li):Li.fromBufferAttribute(s,a),Li.applyMatrix4(e.matrixWorld),this.expandByPoint(Li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ja.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ja.copy(n.boundingBox)),Ja.applyMatrix4(e.matrixWorld),this.union(Ja)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Li),Li.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ks),Ka.subVectors(this.max,Ks),cs.subVectors(e.a,Ks),hs.subVectors(e.b,Ks),us.subVectors(e.c,Ks),!Ic(Gp,cs,hs,us,Ka)))return!1;Mr.subVectors(hs,cs),br.subVectors(us,hs),Or.subVectors(cs,us);let t=[0,-Mr.z,Mr.y,0,-br.z,br.y,0,-Or.z,Or.y,Mr.z,0,-Mr.x,br.z,0,-br.x,Or.z,0,-Or.x,-Mr.y,Mr.x,0,-br.y,br.x,0,-Or.y,Or.x,0];return Ic(t,cs,hs,us,Ka)?($a.crossVectors(Mr,br),t=[$a.x,$a.y,$a.z],Ic(t,cs,hs,us,Ka)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ur),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ur=[new z,new z,new z,new z,new z,new z,new z,new z],Li=new z,Ja=new Di,cs=new z,hs=new z,us=new z,Mr=new z,br=new z,Or=new z,Ks=new z,Ka=new z,$a=new z,Br=new z,Gp=[1,0,0,0,1,0,0,0,1];function Ic(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Br.fromArray(i,s);let o=r.x*Math.abs(Br.x)+r.y*Math.abs(Br.y)+r.z*Math.abs(Br.z),l=e.dot(Br),c=t.dot(Br),u=n.dot(Br);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var wn=new z,ja=new Ye,Hp=0,Ct=class extends Zi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Nf,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=e!==void 0?Sh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ja.fromBufferAttribute(this,t),ja.applyMatrix3(e),this.setXY(t,ja.x,ja.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix3(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Bf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):kf(e,this.array)}};var ha=class extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ua=class extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var fn=class extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},Wp=new Di,$s=new z,Pc=new z,jn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Wp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$s.subVectors(e,this.center);let t=$s.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector($s,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($s.copy(e.center).add(Pc)),this.expandByPoint($s.copy(e.center).sub(Pc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qp=0,_i=new ot,Lc=new pn,fs=new z,oi=new Di,js=new Di,Wi=new z,Qa=new z,eo=new z,Tn=class i extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pp(e)?ua:ha)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new mt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,t,n){return _i.makeTranslation(e,t,n),this.applyMatrix4(_i),this}scale(e,t,n){return _i.makeScale(e,t,n),this.applyMatrix4(_i),this}lookAt(e){return Lc.lookAt(e),Lc.updateMatrix(),this.applyMatrix4(Lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fn(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];oi.setFromBufferAttribute(s),this.morphTargetsRelative?(Qa.addVectors(this.boundingBox.min,oi.min),eo.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(Qa),this.boundingBox.expandByPoint(eo)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];js.setFromBufferAttribute(o),this.morphTargetsRelative?(Qa.addVectors(oi.min,js.min),eo.addVectors(oi.max,js.max),oi.expandByPoint(Qa),oi.expandByPoint(eo)):(oi.expandByPoint(js.min),oi.expandByPoint(js.max))}oi.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Wi.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Wi));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Wi.fromBufferAttribute(o,c),l&&(fs.fromBufferAttribute(e,c),Wi.add(fs)),r=Math.max(r,n.distanceToSquared(Wi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ct(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new z,l[F]=new z;let u=new z,f=new z,h=new z,d=new Ye,v=new Ye,M=new Ye,m=new z,g=new z;function b(F,N,H){c[F]=c[N]=c[H]=1,u.fromBufferAttribute(n,F),f.fromBufferAttribute(n,N),h.fromBufferAttribute(n,H),d.fromBufferAttribute(s,F),v.fromBufferAttribute(s,N),M.fromBufferAttribute(s,H),f.sub(u),h.sub(u),v.sub(d),M.sub(d);let Y=1/(v.x*M.y-M.x*v.y);isFinite(Y)&&(m.copy(f).multiplyScalar(M.y).addScaledVector(h,-v.y).multiplyScalar(Y),g.copy(h).multiplyScalar(v.x).addScaledVector(f,-M.x).multiplyScalar(Y),o[F].add(m),o[N].add(m),o[H].add(m),l[F].add(g),l[N].add(g),l[H].add(g))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let F=0,N=D.length;F<N;++F){let H=D[F],Y=H.start,k=H.count;for(let X=Y,$=Math.min(e.count,Y+k);X<$;X+=3)b(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let I=new z,P=new z,w=new z,p=new z;function S(F){w.fromBufferAttribute(r,F),p.copy(w);let N=o[F];I.copy(N),I.sub(w.multiplyScalar(w.dot(N))).normalize(),I.lengthSq()===0&&(Math.abs(p.x)<.9?I.set(1,0,0):I.set(0,1,0),I.crossVectors(p,I).normalize()),P.crossVectors(p,N);let Y=P.dot(l[F])<0?-1:1;a.setXYZW(F,I.x,I.y,I.z,Y)}for(let F=0,N=n.count;F<N;++F)c[F]&&S(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let r=new z,s=new z,a=new z,o=new z,l=new z,c=new z,u=new z,f=new z;if(e)for(let h=0,d=e.count;h<d;h+=3){let v=e.getX(h+0),M=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,M),a.fromBufferAttribute(t,m),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wi.fromBufferAttribute(e,t),Wi.normalize(),e.setXYZ(t,Wi.x,Wi.y,Wi.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,v=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?d=l[M]*o.data.stride+o.offset:d=l[M]*u;for(let g=0;g<u;g++)h[v++]=c[d++]}return new Ct(h,u,f)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Dc=new z,Xp=new z,Yp=new mt,li=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Dc.subVectors(n,t).cross(Xp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Dc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Yp.getNormalMatrix(e),r=this.coplanarPoint(Dc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Zp=0,Tr=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Kr(),this.name="",this.type="Material",this.blending=Is,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qc,this.blendDst=eh,this.blendEquation=Zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bo,this.stencilZFail=bo,this.stencilZPass=bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new li().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var fr=new z,Nc=new z,to=new z,no=new z,fa=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fr.copy(this.origin).addScaledVector(this.direction,t),fr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Nc.copy(e).add(t).multiplyScalar(.5),to.copy(t).sub(e).normalize(),no.copy(this.origin).sub(Nc);let s=e.distanceTo(t)*.5,a=-this.direction.dot(to),o=no.dot(this.direction),l=-no.dot(to),c=no.lengthSq(),u=Math.abs(1-a*a),f,h,d,v;if(u>0)if(f=a*l-o,h=a*o-l,v=s*u,f>=0)if(h>=-v)if(h<=v){let M=1/u;f*=M,h*=M,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-v?(f=Math.max(0,-(-a*s+o)),h=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c):h<=v?(f=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+c):(f=Math.max(0,-(a*s+o)),h=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c);else h=a>0?-s:s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Nc).addScaledVector(to,h),d}intersectSphere(e,t){if(e.radius<0)return null;fr.subVectors(e.center,this.origin);let n=fr.dot(this.direction),r=fr.dot(fr)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,fr)!==null}intersectTriangle(e,t,n,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,d=e.z-a.z,v=t.x-a.x,M=t.y-a.y,m=t.z-a.z,g=n.x-a.x,b=n.y-a.y,D=n.z-a.z,I=Math.abs(l),P=Math.abs(c),w=Math.abs(u),p,S,F,N,H,Y,k,X,$,ne,W,re;if(I>=P&&I>=w?(F=l,Y=f,$=v,re=g,l>=0?(p=c,S=u,N=h,H=d,k=M,X=m,ne=b,W=D):(p=u,S=c,N=d,H=h,k=m,X=M,ne=D,W=b)):P>=w?(F=c,Y=h,$=M,re=b,c>=0?(p=u,S=l,N=d,H=f,k=m,X=v,ne=D,W=g):(p=l,S=u,N=f,H=d,k=v,X=m,ne=g,W=D)):(F=u,Y=d,$=m,re=D,u>=0?(p=l,S=c,N=f,H=h,k=v,X=M,ne=g,W=b):(p=c,S=l,N=h,H=f,k=M,X=v,ne=b,W=g)),F===0)return null;let K=p/F,te=S/F,ye=1/F,xe=N-K*Y,Ze=H-te*Y,oe=k-K*$,B=X-te*$,Pe=ne-K*re,Ce=W-te*re,Re=Pe*B-Ce*oe,qe=xe*Ce-Ze*Pe,qt=oe*Ze-B*xe;if(r){if(Re<0||qe<0||qt<0)return null}else if((Re<0||qe<0||qt<0)&&(Re>0||qe>0||qt>0))return null;let Ve=Re+qe+qt;if(Ve===0)return null;let pt=ye*(Re*Y+qe*$+qt*re);return(Ve>0?pt<0:pt>0)?null:this.at(pt/Ve,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wr=class extends Tr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Iu=new ot,kr=new fa,io=new jn,Pu=new z,ro=new z,so=new z,ao=new z,Lu=new z,Du=new z,Nu=new z,oo=new Ye,lo=new Ye,co=new Ye,Fc=new yt,ho=new yt,Fu=new z,uo=new z,kt=class extends pn{constructor(e=new Tn,t=new Wr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(a&&l){ho.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(Fc.fromBufferAttribute(a[c],t),o?ho.addScaledVector(Fc,f):ho.addScaledVector(Fc.sub(n),f))}n.add(ho)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(s),kr.copy(e.ray).recast(e.near),!(io.containsPoint(kr.origin)===!1&&(kr.intersectSphere(io,Pu)===null||kr.origin.distanceToSquared(Pu)>(e.far-e.near)**2))&&(Iu.copy(s).invert(),kr.copy(e.ray).applyMatrix4(Iu),!(n.boundingBox!==null&&kr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,kr)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,M=h.length;v<M;v++){let m=h[v],g=a[m.materialIndex],b=Math.max(m.start,d.start),D=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let I=b,P=D;I<P;I+=3){let w=o.getX(I),p=o.getX(I+1),S=o.getX(I+2);r=fo(this,g,e,n,c,u,f,w,p,S),r&&(r.faceIndex=Math.floor(I/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let v=Math.max(0,d.start),M=Math.min(o.count,d.start+d.count);for(let m=v,g=M;m<g;m+=3){let b=o.getX(m),D=o.getX(m+1),I=o.getX(m+2);r=fo(this,a,e,n,c,u,f,b,D,I),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,M=h.length;v<M;v++){let m=h[v],g=a[m.materialIndex],b=Math.max(m.start,d.start),D=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let I=b,P=D;I<P;I+=3){let w=I,p=I+1,S=I+2;r=fo(this,g,e,n,c,u,f,w,p,S),r&&(r.faceIndex=Math.floor(I/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let v=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let m=v,g=M;m<g;m+=3){let b=m,D=m+1,I=m+2;r=fo(this,a,e,n,c,u,f,b,D,I),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Jp(i,e,t,n,r,s,a,o){let l;if(e.side===Vn?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===Ki,o),l===null)return null;uo.copy(o),uo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(uo);return c<t.near||c>t.far?null:{distance:c,point:uo.clone(),object:i}}function fo(i,e,t,n,r,s,a,o,l,c){i.getVertexAttribute("position",o,ro),i.getVertexAttribute("position",l,so),i.getVertexAttribute("position",c,ao);let u=Jp(i,e,t,n,ro,so,ao,Fu);if(u){let f=new z;ca.getBarycoord(Fu,ro,so,ao,f),r&&(i.getVertexAttribute("uv",o,oo),i.getVertexAttribute("uv",l,lo),i.getVertexAttribute("uv",c,co),u.uv=new Ye().addScaledVector(oo,f.x).addScaledVector(lo,f.y).addScaledVector(co,f.z)),s&&(i.getVertexAttribute("uv1",o,oo),i.getVertexAttribute("uv1",l,lo),i.getVertexAttribute("uv1",c,co),u.uv1=new Ye().addScaledVector(oo,f.x).addScaledVector(lo,f.y).addScaledVector(co,f.z)),a&&(i.getVertexAttribute("normal",o,Lu),i.getVertexAttribute("normal",l,Du),i.getVertexAttribute("normal",c,Nu),u.normal=new z().addScaledVector(Lu,f.x).addScaledVector(Du,f.y).addScaledVector(Nu,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new z,materialIndex:0};ca.getNormal(ro,so,ao,h.normal),u.face=h,u.barycoord=f}return u}var Qs=new yt,Uu=new yt,zu=new yt,Ou=new yt,ea=new yt,po=new z,Uc=new jn,Bu=new ot,zc=new fa,da=class extends kt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Gc,this.bindMatrix=new ot,this.bindMatrixInverse=new ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Di),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,po),this.boundingBox.expandByPoint(po)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,po),this.boundingSphere.expandByPoint(po)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uc.copy(this.boundingSphere),Uc.applyMatrix4(r),e.ray.intersectsSphere(Uc)!==!1&&(Bu.copy(r).invert(),zc.copy(e.ray).applyMatrix4(Bu),!(this.boundingBox!==null&&zc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,zc)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(ea.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ea),n.x=ea.x,n.y=ea.y,n.z=ea.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new yt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Gc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===wf?this.bindMatrixInverse.copy(this.bindMatrix).invert():et("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Uu.fromBufferAttribute(r.attributes.skinIndex,e),zu.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Qs.copy(t),t.set(0,0,0,0)):(Qs.set(t.x,t.y,t.z,1),t.set(0,0,0)),Qs.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=zu.getComponent(s);if(a!==0){let o=Uu.getComponent(s);Ou.copy(Qs).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Ou,a)}}return t.isVector4&&(t.w=Qs.w),t.applyMatrix4(this.bindMatrixInverse)}},As=class extends pn{constructor(){super(),this.isBone=!0,this.type="Bone"}},hi=class extends qn{constructor(e=null,t=1,n=1,r,s,a,o,l,c=un,u=un,f,h){super(null,a,o,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ku=new ot,Kp=new ot,pa=class i{constructor(e=[],t=[]){this.uuid=Kr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){et("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new ot)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ot;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Kp;ku.multiplyMatrices(o,t[s]),ku.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new hi(t,e,e,ti,zn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(et("Skeleton: No bone found with UUID:",s),a=new As),this.bones.push(a),this.boneInverses.push(new ot().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},Qn=class extends Ct{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ds=new ot,Vu=new ot,mo=[],Gu=new Di,$p=new ot,ta=new kt,na=new jn,Kn=class extends kt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,$p)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),Gu.copy(e.boundingBox).applyMatrix4(ds),this.boundingBox.union(Gu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),na.copy(e.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(na)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ta.geometry=this.geometry,ta.material=this.material,ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),na.copy(this.boundingSphere),na.applyMatrix4(n),e.ray.intersectsSphere(na)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ds),Vu.multiplyMatrices(n,ds),ta.matrixWorld=Vu,ta.raycast(e,mo);for(let a=0,o=mo.length;a<o;a++){let l=mo[a];l.instanceId=s,l.object=this,t.push(l)}mo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Qn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new hi(new Float32Array(r*this.count),r,this.count,sl,zn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Vr=new jn,jp=new Ye(.5,.5),go=new z,Ar=class{constructor(e=new li,t=new li,n=new li,r=new li,s=new li,a=new li){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yi,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],f=s[5],h=s[6],d=s[7],v=s[8],M=s[9],m=s[10],g=s[11],b=s[12],D=s[13],I=s[14],P=s[15];if(r[0].setComponents(c-a,d-u,g-v,P-b).normalize(),r[1].setComponents(c+a,d+u,g+v,P+b).normalize(),r[2].setComponents(c+o,d+f,g+M,P+D).normalize(),r[3].setComponents(c-o,d-f,g-M,P-D).normalize(),n)r[4].setComponents(l,h,m,I).normalize(),r[5].setComponents(c-l,d-h,g-m,P-I).normalize();else if(r[4].setComponents(c-l,d-h,g-m,P-I).normalize(),t===yi)r[5].setComponents(c+l,d+h,g+m,P+I).normalize();else if(t===Ms)r[5].setComponents(l,h,m,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vr)}intersectsSprite(e){Vr.center.set(0,0,0);let t=jp.distanceTo(e.center);return Vr.radius=.7071067811865476+t,Vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(go.x=r.normal.x>0?e.max.x:e.min.x,go.y=r.normal.y>0?e.max.y:e.min.y,go.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(go)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hu=new ot,Uo=class i{constructor(){this.coordinateSystem=yi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];Hu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Ar),n[r].setFromProjectionMatrix(Hu,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ar),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ma=class extends qn{constructor(e=[],t=vr,n,r,s,a,o,l,c,u){super(e,t,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pr=class extends qn{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ni=class extends qn{constructor(e,t,n=pi,r,s,a,o=un,l=un,c,u=Yi,f=1){if(u!==Yi&&u!==$i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ws(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ga=class extends Ni{constructor(e,t=pi,n=vr,r,s,a=un,o=un,l,c=Yi){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,r,s,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},va=class extends qn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ji=class i extends Tn{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;v("z","y","x",-1,-1,n,t,e,a,s,0),v("z","y","x",1,-1,n,t,-e,a,s,1),v("x","z","y",1,1,e,n,t,r,a,2),v("x","z","y",1,-1,e,n,-t,r,a,3),v("x","y","z",1,-1,e,t,n,r,s,4),v("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new fn(c,3)),this.setAttribute("normal",new fn(u,3)),this.setAttribute("uv",new fn(f,2));function v(M,m,g,b,D,I,P,w,p,S,F){let N=I/p,H=P/S,Y=I/2,k=P/2,X=w/2,$=p+1,ne=S+1,W=0,re=0,K=new z;for(let te=0;te<ne;te++){let ye=te*H-k;for(let xe=0;xe<$;xe++){let Ze=xe*N-Y;K[M]=Ze*b,K[m]=ye*D,K[g]=X,c.push(K.x,K.y,K.z),K[M]=0,K[m]=0,K[g]=w>0?1:-1,u.push(K.x,K.y,K.z),f.push(xe/p),f.push(1-te/S),W+=1}}for(let te=0;te<S;te++)for(let ye=0;ye<p;ye++){let xe=h+ye+$*te,Ze=h+ye+$*(te+1),oe=h+(ye+1)+$*(te+1),B=h+(ye+1)+$*te;l.push(xe,Ze,B),l.push(Ze,oe,B),re+=6}o.addGroup(d,re,F),d+=re,h+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var mr=class i extends Tn{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],h=[],d=[],v=0,M=[],m=n/2,g=0;b(),a===!1&&(e>0&&D(!0),t>0&&D(!1)),this.setIndex(u),this.setAttribute("position",new fn(f,3)),this.setAttribute("normal",new fn(h,3)),this.setAttribute("uv",new fn(d,2));function b(){let I=new z,P=new z,w=0,p=(t-e)/n;for(let S=0;S<=s;S++){let F=[],N=S/s,H=N*(t-e)+e;for(let Y=0;Y<=r;Y++){let k=Y/r,X=k*l+o,$=Math.sin(X),ne=Math.cos(X);P.x=H*$,P.y=-N*n+m,P.z=H*ne,f.push(P.x,P.y,P.z),I.set($,p,ne).normalize(),h.push(I.x,I.y,I.z),d.push(k,1-N),F.push(v++)}M.push(F)}for(let S=0;S<r;S++)for(let F=0;F<s;F++){let N=M[F][S],H=M[F+1][S],Y=M[F+1][S+1],k=M[F][S+1];(e>0||F!==0)&&(u.push(N,H,k),w+=3),(t>0||F!==s-1)&&(u.push(H,Y,k),w+=3)}c.addGroup(g,w,0),g+=w}function D(I){let P=v,w=new Ye,p=new z,S=0,F=I===!0?e:t,N=I===!0?1:-1;for(let Y=1;Y<=r;Y++)f.push(0,m*N,0),h.push(0,N,0),d.push(.5,.5),v++;let H=v;for(let Y=0;Y<=r;Y++){let X=Y/r*l+o,$=Math.cos(X),ne=Math.sin(X);p.x=F*ne,p.y=m*N,p.z=F*$,f.push(p.x,p.y,p.z),h.push(0,N,0),w.x=$*.5+.5,w.y=ne*.5*N+.5,d.push(w.x,w.y),v++}for(let Y=0;Y<r;Y++){let k=P+Y,X=H+Y;I===!0?u.push(X,X+1,k):u.push(X+1,X,k),S+=3}c.addGroup(g,S,I===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var zo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let u=n[r],h=n[r+1]-u,d=(a-u)/h;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new Ye:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,r=[],s=[],a=[],o=new z,l=new ot;for(let d=0;d<=e;d++){let v=d/e;r[d]=this.getTangentAt(v,new z)}s[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(St(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,v))}a[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(St(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let v=1;v<=e;v++)s[v].applyMatrix4(l.makeRotationAxis(r[v],d*v)),a[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function wh(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,f){let h=(a-s)/c-(o-s)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,d*=u,r(a,o,h,d)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var Wu=new z,qu=new z,Oc=new wh,Bc=new wh,kc=new wh,xa=class extends zo{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new z){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(qu.subVectors(r[0],r[1]).add(r[0]),c=qu);let f=r[o%s],h=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(Wu.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Wu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(f),d),M=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);M<1e-4&&(M=1),v<1e-4&&(v=M),m<1e-4&&(m=M),Oc.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,v,M,m),Bc.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,v,M,m),kc.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,v,M,m)}else this.curveType==="catmullrom"&&(Oc.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Bc.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),kc.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(Oc.calc(l),Bc.calc(l),kc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new z().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var yn=class i extends Tn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,f=e/o,h=t/l,d=[],v=[],M=[],m=[];for(let g=0;g<u;g++){let b=g*h-a;for(let D=0;D<c;D++){let I=D*f-s;v.push(I,-b,0),M.push(0,0,1),m.push(D/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){let D=b+c*g,I=b+c*(g+1),P=b+1+c*(g+1),w=b+1+c*g;d.push(D,I,w),d.push(I,P,w)}this.setIndex(d),this.setAttribute("position",new fn(v,3)),this.setAttribute("normal",new fn(M,3)),this.setAttribute("uv",new fn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var qr=class i extends Tn{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new z,h=new z,d=[],v=[],M=[],m=[];for(let g=0;g<=n;g++){let b=[],D=g/n,I=a+D*o,P=e*Math.cos(I),w=Math.sqrt(e*e-P*P),p=0;g===0&&a===0?p=.5/t:g===n&&l===Math.PI&&(p=-.5/t);for(let S=0;S<=t;S++){let F=S/t,N=r+F*s;f.x=-w*Math.cos(N),f.y=P,f.z=w*Math.sin(N),v.push(f.x,f.y,f.z),h.copy(f).normalize(),M.push(h.x,h.y,h.z),m.push(F+p,1-D),b.push(c++)}u.push(b)}for(let g=0;g<n;g++)for(let b=0;b<t;b++){let D=u[g][b+1],I=u[g][b],P=u[g+1][b],w=u[g+1][b+1];(g!==0||a>0)&&d.push(D,I,w),(g!==n-1||l<Math.PI)&&d.push(I,P,w)}this.setIndex(d),this.setAttribute("position",new fn(v,3)),this.setAttribute("normal",new fn(M,3)),this.setAttribute("uv",new fn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var _a=class i extends Tn{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],u=[],f=[],h=new z,d=new z,v=new z;for(let M=0;M<=n;M++){let m=a+M/n*o;for(let g=0;g<=r;g++){let b=g/r*s;d.x=(e+t*Math.cos(m))*Math.cos(b),d.y=(e+t*Math.cos(m))*Math.sin(b),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),h.x=e*Math.cos(b),h.y=e*Math.sin(b),v.subVectors(d,h).normalize(),u.push(v.x,v.y,v.z),f.push(g/r),f.push(M/n)}}for(let M=1;M<=n;M++)for(let m=1;m<=r;m++){let g=(r+1)*M+m-1,b=(r+1)*(M-1)+m-1,D=(r+1)*(M-1)+m,I=(r+1)*M+m;l.push(g,b,I),l.push(b,D,I)}this.setIndex(l),this.setAttribute("position",new fn(c,3)),this.setAttribute("normal",new fn(u,3)),this.setAttribute("uv",new fn(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function $r(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Xu(r))r.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Xu(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Xn(i){let e={};for(let t=0;t<i.length;t++){let n=$r(i[t]);for(let r in n)e[r]=n[r]}return e}function Xu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Qp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Th(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ot.workingColorSpace}var Gf={clone:$r,merge:Xn},em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends Tr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=em,this.fragmentShader=tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$r(e.uniforms),this.uniformsGroups=Qp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Oe().setHex(r.value);break;case"v2":this.uniforms[n].value=new Ye().fromArray(r.value);break;case"v3":this.uniforms[n].value=new z().fromArray(r.value);break;case"v4":this.uniforms[n].value=new yt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new mt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new ot().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Oo=class extends on{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ui=class extends Tr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bl,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Fi=class extends ui{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ye(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return St(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Mi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Mi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Bo=class extends Tr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ko=class extends Tr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ps(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function vo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Er=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Vo=class extends Er{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wc,endingEnd:Wc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case qc:s=e,o=2*t-n;break;case Xc:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qc:a=e,l=2*n-t;break;case Xc:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,v=(n-t)/(r-t),M=v*v,m=M*v,g=-h*m+2*h*M-h*v,b=(1+h)*m+(-1.5-2*h)*M+(-.5+h)*v+1,D=(-1-d)*m+(1.5+d)*M+.5*v,I=d*m-d*M;for(let P=0;P!==o;++P)s[P]=g*a[u+P]+b*a[c+P]+D*a[l+P]+I*a[f+P];return s}},Go=class extends Er{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(r-t),f=1-u;for(let h=0;h!==o;++h)s[h]=a[c+h]*f+a[l+h]*u;return s}},Ho=class extends Er{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Wo=class extends Er{interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let v=(n-t)/(r-t),M=1-v;for(let m=0;m!==o;++m)s[m]=a[c+m]*M+a[l+m]*v;return s}let h=o*2,d=e-1;for(let v=0;v!==o;++v){let M=a[c+v],m=a[l+v],g=d*h+v*2,b=f[g],D=f[g+1],I=e*h+v*2,P=u[I],w=u[I+1],p=im(n,t,b,P,r);s[v]=Hf(p,M,D,w,m)}return s}};function Hf(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function nm(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function im(i,e,t,n,r){let s=(i-e)/(r-e);for(let a=0;a<8;a++){let o=Hf(s,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let l=nm(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var fi=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ps(t,this.TimeBufferType),this.values=ps(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ps(e.times,Array),values:ps(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),vo(e.settings)&&(n.settings={inTangents:ps(e.settings.inTangents,Array),outTangents:ps(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Wo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case sa:t=this.InterpolantFactoryMethodDiscrete;break;case Lo:t=this.InterpolantFactoryMethodLinear;break;case Mo:t=this.InterpolantFactoryMethodSmooth;break;case Hc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return et("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return Lo;case this.InterpolantFactoryMethodSmooth:return Mo;case this.InterpolantFactoryMethodBezier:return Hc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;vo(this.settings)&&(Yu(this.settings.inTangents,e),Yu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;vo(this.settings)&&(Zu(this.settings.inTangents,e),Zu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(ct("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ct("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ct("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&gp(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){ct("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Mo,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let f=o*n,h=f-n,d=f+n;for(let v=0;v!==n;++v){let M=t[f+v];if(M!==t[h+v]||M!==t[d+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,h=a*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,vo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Yu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Zu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=Lo;var Rr=class extends fi{constructor(e,t,n){super(e,t,n)}};Rr.prototype.ValueTypeName="bool";Rr.prototype.ValueBufferType=Array;Rr.prototype.DefaultInterpolation=sa;Rr.prototype.InterpolantFactoryMethodLinear=void 0;Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends fi{constructor(e,t,n,r){super(e,t,n,r)}};qo.prototype.ValueTypeName="color";var Xo=class extends fi{constructor(e,t,n,r){super(e,t,n,r)}};Xo.prototype.ValueTypeName="number";var Yo=class extends Er{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)an.slerpFlat(s,0,a,c-o,a,c,l);return s}},ya=class extends fi{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Yo(this.times,this.values,this.getValueSize(),e)}};ya.prototype.ValueTypeName="quaternion";ya.prototype.InterpolantFactoryMethodSmooth=void 0;var Cr=class extends fi{constructor(e,t,n){super(e,t,n)}};Cr.prototype.ValueTypeName="string";Cr.prototype.ValueBufferType=Array;Cr.prototype.DefaultInterpolation=sa;Cr.prototype.InterpolantFactoryMethodLinear=void 0;Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Zo=class extends fi{constructor(e,t,n,r){super(e,t,n,r)}};Zo.prototype.ValueTypeName="vector";var So={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Ju(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Ju(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ju(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Jo=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],v=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wf=new Jo,Es=class{constructor(e){this.manager=e!==void 0?e:Wf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Es.DEFAULT_MATERIAL_NAME="__DEFAULT";var ms=new WeakMap,Ko=class extends Es{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=So.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let f=ms.get(a);f===void 0&&(f=[],ms.set(a,f)),f.push({onLoad:t,onError:r})}return a}let o=bs("img");function l(){u(),t&&t(this);let f=ms.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}ms.delete(this),s.manager.itemEnd(e)}function c(f){u(),r&&r(f),So.remove(`image:${e}`);let h=ms.get(this)||[];for(let d=0;d<h.length;d++){let v=h[d];v.onError&&v.onError(f)}ms.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),So.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ma=class extends Es{constructor(e){super(e)}load(e,t,n,r){let s=new qn,a=new Ko(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},$o=class extends pn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Vc=new ot,Ku=new z,$u=new z,jo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ar,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ku.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ku),$u.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($u),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Vc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Vc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Ms||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Vc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},xo=new z,_o=new an,qi=new z,ba=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xo,_o,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xo,_o,qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(xo,_o,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xo,_o,qi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Sr=new z,ju=new Ye,Qu=new Ye,kn=class extends ba{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ia*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gr*2*Math.atan(Math.tan(ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z),Sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z)}getViewSize(e,t){return this.getViewBounds(e,ju,Qu),t.subVectors(Qu,ju)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ia*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Yc=class extends jo{constructor(){super(new kn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Gr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Sa=class extends $o{constructor(e,t,n=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Yc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}};var Rs=class extends ba{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var wa=class extends Tn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var gs=-90,vs=1,gr=class extends pn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new kn(gs,vs,e,t);r.layers=this.layers,this.add(r);let s=new kn(gs,vs,e,t);s.layers=this.layers,this.add(s);let a=new kn(gs,vs,e,t);a.layers=this.layers,this.add(a);let o=new kn(gs,vs,e,t);o.layers=this.layers,this.add(o);let l=new kn(gs,vs,e,t);l.layers=this.layers,this.add(l);let c=new kn(gs,vs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===yi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ms)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Qo=class extends kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ah="\\[\\]\\.:\\/",rm=new RegExp("["+Ah+"]","g"),Eh="[^"+Ah+"]",sm="[^"+Ah.replace("\\.","")+"]",am=/((?:WC+[\/:])*)/.source.replace("WC",Eh),om=/(WCOD+)?/.source.replace("WCOD",sm),lm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),cm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),hm=new RegExp("^"+am+om+lm+cm+"$"),um=["material","materials","bones","map"],yo=["__proto__","constructor","prototype"],Zc=class{constructor(e,t,n){let r=n||hn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},hn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(rm,"")}static parseTrackName(e){let t=hm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);um.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(yo.includes(n)||yo.includes(t.objectIndex)||yo.includes(r)||yo.includes(s)){ct("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;ct("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){ct("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hn.Composite=Zc;hn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};hn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};hn.prototype.GetterByBindingType=[hn.prototype._getValue_direct,hn.prototype._getValue_array,hn.prototype._getValue_arrayElement,hn.prototype._getValue_toArray];hn.prototype.SetterByBindingTypeAndVersioning=[[hn.prototype._setValue_direct,hn.prototype._setValue_direct_setNeedsUpdate,hn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_array,hn.prototype._setValue_array_setNeedsUpdate,hn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_arrayElement,hn.prototype._setValue_arrayElement_setNeedsUpdate,hn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_fromArray,hn.prototype._setValue_fromArray_setNeedsUpdate,hn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var j1=new Float32Array(1);var Dh=class Dh{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};Dh.prototype.isMatrix2=!0;var Jc=Dh;function Rh(i,e,t,n){let r=fm(n);switch(t){case mh:return i*e;case sl:return i*e/r.components*r.byteLength;case al:return i*e/r.components*r.byteLength;case Pr:return i*e*2/r.components*r.byteLength;case ol:return i*e*2/r.components*r.byteLength;case gh:return i*e*3/r.components*r.byteLength;case ti:return i*e*4/r.components*r.byteLength;case ll:return i*e*4/r.components*r.byteLength;case Ea:case Ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ca:case Ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hl:case fl:return Math.max(i,16)*Math.max(e,8)/4;case cl:case ul:return Math.max(i,8)*Math.max(e,8)/2;case dl:case pl:case gl:case vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ml:case Pa:case xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ll:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Dl:case Nl:case Fl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ul:case zl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case La:case Ol:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fm(i){switch(i){case ei:case uh:return{byteLength:1,components:1};case Ps:case fh:case Gn:return{byteLength:2,components:1};case il:case rl:return{byteLength:2,components:4};case pi:case nl:case zn:return{byteLength:4,components:1};case dh:case ph:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function fd(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function pm(i){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,f),l.onUploadCallback();let v;if(u instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=i.HALF_FLOAT;else if(u instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=i.SHORT;else if(u instanceof Uint32Array)v=i.UNSIGNED_INT;else if(u instanceof Int32Array)v=i.INT;else if(u instanceof Int8Array)v=i.BYTE;else if(u instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(r);let d=0;for(let v=1;v<h.length;v++){let M=h[d],m=h[v];m.start<=M.start+M.count+1?M.count=Math.max(M.count,m.start+m.count-M.start):(++d,h[d]=m)}h.length=d+1;for(let v=0,M=h.length;v<M;v++){let m=h[v];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:s,remove:a,update:o}}var mm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gm=`#ifdef USE_ALPHAHASH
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
#endif`,vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_m=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mm=`#ifdef USE_AOMAP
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
#endif`,bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sm=`#ifdef USE_BATCHING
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
#endif`,wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Em=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rm=`#ifdef USE_IRIDESCENCE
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
#endif`,Cm=`#ifdef USE_BUMPMAP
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Om=`#define PI 3.141592653589793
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
} // validated`,Bm=`vec3 transformedNormal = objectNormal;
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
#endif`,km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t0=`#ifdef USE_GRADIENTMAP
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
}`,n0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,a0=`#ifdef USE_ANISOTROPY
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
#endif`,o0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u0=`PhysicalMaterial material;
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
#endif`,f0=`uniform sampler2D dfgLUT;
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
}`,d0=`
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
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
#endif`,m0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,v0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,w0=`#if defined( USE_POINTS_UV )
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
#endif`,T0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R0=`#if defined( USE_MORPHCOLORS )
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
#endif`,C0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`#ifdef USE_MORPHTARGETS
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
#endif`,P0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,z0=`#ifdef USE_NORMALMAP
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
#endif`,O0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,V0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,W0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q0=`float getShadowMask() {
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
}`,eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tg=`#ifdef USE_SKINNING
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
#endif`,ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ag=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lg=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#ifdef USE_TRANSMISSION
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mg=`uniform sampler2D t2D;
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`uniform float backgroundBlurriness;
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yg=`#include <common>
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
}`,Mg=`#if DEPTH_PACKING == 3200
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
}`,bg=`#define DISTANCE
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
}`,Sg=`#define DISTANCE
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`uniform float scale;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Rg=`#include <common>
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Ig=`#define LAMBERT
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
}`,Pg=`#define LAMBERT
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
}`,Lg=`#define MATCAP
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
}`,Dg=`#define MATCAP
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
}`,Ng=`#define NORMAL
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
}`,Fg=`#define NORMAL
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
}`,Ug=`#define PHONG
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
}`,zg=`#define PHONG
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
}`,Og=`#define STANDARD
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
}`,Bg=`#define STANDARD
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
}`,kg=`#define TOON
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
}`,Vg=`#define TOON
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
}`,Gg=`uniform float size;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Wg=`#include <common>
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
}`,qg=`uniform vec3 color;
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
}`,Xg=`uniform float rotation;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,wt={alphahash_fragment:mm,alphahash_pars_fragment:gm,alphamap_fragment:vm,alphamap_pars_fragment:xm,alphatest_fragment:_m,alphatest_pars_fragment:ym,aomap_fragment:Mm,aomap_pars_fragment:bm,batching_pars_vertex:Sm,batching_vertex:wm,begin_vertex:Tm,beginnormal_vertex:Am,bsdfs:Em,iridescence_fragment:Rm,bumpmap_pars_fragment:Cm,clipping_planes_fragment:Im,clipping_planes_pars_fragment:Pm,clipping_planes_pars_vertex:Lm,clipping_planes_vertex:Dm,color_fragment:Nm,color_pars_fragment:Fm,color_pars_vertex:Um,color_vertex:zm,common:Om,defaultnormal_vertex:Bm,displacementmap_pars_vertex:km,displacementmap_vertex:Vm,emissivemap_fragment:Gm,emissivemap_pars_fragment:Hm,colorspace_fragment:Wm,colorspace_pars_fragment:qm,envmap_fragment:Xm,envmap_common_pars_fragment:Ym,envmap_pars_fragment:Zm,envmap_pars_vertex:Jm,envmap_physical_pars_fragment:a0,envmap_vertex:Km,fog_vertex:$m,fog_pars_vertex:jm,fog_fragment:Qm,fog_pars_fragment:e0,gradientmap_pars_fragment:t0,lightmap_pars_fragment:n0,lights_lambert_fragment:i0,lights_lambert_pars_fragment:r0,lights_pars_begin:s0,lights_toon_fragment:o0,lights_toon_pars_fragment:l0,lights_phong_fragment:c0,lights_phong_pars_fragment:h0,lights_physical_fragment:u0,lights_physical_pars_fragment:f0,lights_fragment_begin:d0,lights_fragment_maps:p0,lights_fragment_end:m0,lightprobes_pars_fragment:g0,logdepthbuf_fragment:v0,logdepthbuf_pars_fragment:x0,logdepthbuf_pars_vertex:_0,logdepthbuf_vertex:y0,map_fragment:M0,map_pars_fragment:b0,map_particle_fragment:S0,map_particle_pars_fragment:w0,metalnessmap_fragment:T0,metalnessmap_pars_fragment:A0,morphinstance_vertex:E0,morphcolor_vertex:R0,morphnormal_vertex:C0,morphtarget_pars_vertex:I0,morphtarget_vertex:P0,normal_fragment_begin:L0,normal_fragment_maps:D0,normal_pars_fragment:N0,normal_pars_vertex:F0,normal_vertex:U0,normalmap_pars_fragment:z0,clearcoat_normal_fragment_begin:O0,clearcoat_normal_fragment_maps:B0,clearcoat_pars_fragment:k0,iridescence_pars_fragment:V0,opaque_fragment:G0,packing:H0,premultiplied_alpha_fragment:W0,project_vertex:q0,dithering_fragment:X0,dithering_pars_fragment:Y0,roughnessmap_fragment:Z0,roughnessmap_pars_fragment:J0,shadowmap_pars_fragment:K0,shadowmap_pars_vertex:$0,shadowmap_vertex:j0,shadowmask_pars_fragment:Q0,skinbase_vertex:eg,skinning_pars_vertex:tg,skinning_vertex:ng,skinnormal_vertex:ig,specularmap_fragment:rg,specularmap_pars_fragment:sg,tonemapping_fragment:ag,tonemapping_pars_fragment:og,transmission_fragment:lg,transmission_pars_fragment:cg,uv_pars_fragment:hg,uv_pars_vertex:ug,uv_vertex:fg,worldpos_vertex:dg,background_vert:pg,background_frag:mg,backgroundCube_vert:gg,backgroundCube_frag:vg,cube_vert:xg,cube_frag:_g,depth_vert:yg,depth_frag:Mg,distance_vert:bg,distance_frag:Sg,equirect_vert:wg,equirect_frag:Tg,linedashed_vert:Ag,linedashed_frag:Eg,meshbasic_vert:Rg,meshbasic_frag:Cg,meshlambert_vert:Ig,meshlambert_frag:Pg,meshmatcap_vert:Lg,meshmatcap_frag:Dg,meshnormal_vert:Ng,meshnormal_frag:Fg,meshphong_vert:Ug,meshphong_frag:zg,meshphysical_vert:Og,meshphysical_frag:Bg,meshtoon_vert:kg,meshtoon_frag:Vg,points_vert:Gg,points_frag:Hg,shadow_vert:Wg,shadow_frag:qg,sprite_vert:Xg,sprite_frag:Yg},Lr=class extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ma(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ji(5,5,5),s=new on({name:"CubemapFromEquirect",uniforms:$r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vn,blending:Yr});s.uniforms.tEquirect.value=t;let a=new kt(r,s),o=t.minFilter;return t.minFilter===di&&(t.minFilter=dn),new gr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Gl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new gr(1,10,null),this._boxMesh=new kt(new Ji(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===vr||e.mapping===Ir?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Hl(i,e,t){return new Lr(i,{minFilter:di,generateMipmaps:e,type:Gn,colorSpace:wr,depthBuffer:t})}function Fs(i,e,t){return new on({name:i,uniforms:e,vertexShader:wt.cube_vert,fragmentShader:t,side:Vn,blending:Yr,depthTest:!1,depthWrite:!1})}function qf(i){return Fs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xf(i){return Fs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Zg=256,Yf=256,Jg=512,Uh=class{constructor(e){this._cubeMapGenerator=new Gl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Da(6/s),16),Zg),o=Math.min(2*a,Yf),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Hl(a,!1,!1),n.texture.minFilter=dn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Kg());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===vr||e.mapping===Ir?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Da(r),Yf),Jg);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Hl(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Kg(){return Fs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ne={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Qi={basic:{uniforms:Xn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:Xn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:Xn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:Xn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:Xn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Oe(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:Xn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:Xn([Ne.points,Ne.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:Xn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:Xn([Ne.common,Ne.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:Xn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:Xn([Ne.sprite,Ne.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distance:{uniforms:Xn([Ne.common,Ne.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distance_vert,fragmentShader:wt.distance_frag},shadow:{uniforms:Xn([Ne.lights,Ne.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};Qi.physical={uniforms:Xn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};var kl={r:0,b:0,g:0},$g=new ot,dd=new mt;dd.set(-1,0,0,0,1,0,0,0,1);function jg(i,e,t,n,r,s){let a=new Oe(0),o=r===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,v=null;function M(P){let w=P.isScene===!0?P.background:null;if(w&&w.isTexture){let p=w.mapping;(p===vr||p===Ir||p===Ta||p===Aa)&&P.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(P):w=e.get(w)}return w}function m(P){let w=P.background,p=d.get(P);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(P,p));let S=P.backgroundBlurriness;if(p.texture!==w||p.version!==w.pmremVersion||p.blurriness!==S){let F=w.image;if(!(F&&(w.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;v===null&&(v=new Uh(i)),p.renderTarget=v.fromTexture(w,S,p.renderTarget),p.texture!==w&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),w.addEventListener("dispose",p.onTextureDispose),p.texture=w),p.version=w.pmremVersion,p.blurriness=S}return p.renderTarget.texture}function g(P){let w=!1,p=M(P);p===null?D(a,o):p&&p.isColor&&(D(p,1),w=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(P,w){let p=M(w);p&&p.isCubeTexture?(c===void 0&&(c=new kt(new Ji(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:$r(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,F,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($g.makeRotationFromEuler(w.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(dd),c.material.toneMapped=Ot.getTransfer(p.colorSpace)!==jt,(u!==p||f!==p.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=p,f=p.version,h=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new kt(new yn(2,2),new on({name:"BackgroundMaterial",uniforms:$r(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Ot.getTransfer(p.colorSpace)!==jt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||f!==p.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=p,f=p.version,h=i.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function D(P,w){P.getRGB(kl,Th(i)),t.buffers.color.setClear(kl.r,kl.g,kl.b,w,s)}function I(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(P,w=1){a.set(P),o=w,D(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,D(a,o)},render:g,addToRenderList:b,dispose:I}}function Qg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,a=!1;function o(H,Y,k,X,$){let ne=!1,W=f(H,X,k,Y);s!==W&&(s=W,c(s.object)),ne=d(H,X,k,$),ne&&v(H,X,k,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(ne||a)&&(a=!1,I(H,Y,k,X),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return i.createVertexArray()}function c(H){return i.bindVertexArray(H)}function u(H){return i.deleteVertexArray(H)}function f(H,Y,k,X){let $=X.wireframe===!0,ne=n[Y.id];ne===void 0&&(ne={},n[Y.id]=ne);let W=H.isInstancedMesh===!0?H.id:0,re=ne[W];re===void 0&&(re={},ne[W]=re);let K=re[k.id];K===void 0&&(K={},re[k.id]=K);let te=K[$];return te===void 0&&(te=h(l()),K[$]=te),te}function h(H){let Y=[],k=[],X=[];for(let $=0;$<t;$++)Y[$]=0,k[$]=0,X[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:k,attributeDivisors:X,object:H,attributes:{},index:null}}function d(H,Y,k,X){let $=s.attributes,ne=Y.attributes,W=0,re=k.getAttributes();for(let K in re)if(re[K].location>=0){let ye=$[K],xe=ne[K];if(xe===void 0&&(K==="instanceMatrix"&&H.instanceMatrix&&(xe=H.instanceMatrix),K==="instanceColor"&&H.instanceColor&&(xe=H.instanceColor)),ye===void 0||ye.attribute!==xe||xe&&ye.data!==xe.data)return!0;W++}return s.attributesNum!==W||s.index!==X}function v(H,Y,k,X){let $={},ne=Y.attributes,W=0,re=k.getAttributes();for(let K in re)if(re[K].location>=0){let ye=ne[K];ye===void 0&&(K==="instanceMatrix"&&H.instanceMatrix&&(ye=H.instanceMatrix),K==="instanceColor"&&H.instanceColor&&(ye=H.instanceColor));let xe={};xe.attribute=ye,ye&&ye.data&&(xe.data=ye.data),$[K]=xe,W++}s.attributes=$,s.attributesNum=W,s.index=X}function M(){let H=s.newAttributes;for(let Y=0,k=H.length;Y<k;Y++)H[Y]=0}function m(H){g(H,0)}function g(H,Y){let k=s.newAttributes,X=s.enabledAttributes,$=s.attributeDivisors;k[H]=1,X[H]===0&&(i.enableVertexAttribArray(H),X[H]=1),$[H]!==Y&&(i.vertexAttribDivisor(H,Y),$[H]=Y)}function b(){let H=s.newAttributes,Y=s.enabledAttributes;for(let k=0,X=Y.length;k<X;k++)Y[k]!==H[k]&&(i.disableVertexAttribArray(k),Y[k]=0)}function D(H,Y,k,X,$,ne,W){W===!0?i.vertexAttribIPointer(H,Y,k,$,ne):i.vertexAttribPointer(H,Y,k,X,$,ne)}function I(H,Y,k,X){M();let $=X.attributes,ne=k.getAttributes(),W=Y.defaultAttributeValues;for(let re in ne){let K=ne[re];if(K.location>=0){let te=$[re];if(te===void 0&&(re==="instanceMatrix"&&H.instanceMatrix&&(te=H.instanceMatrix),re==="instanceColor"&&H.instanceColor&&(te=H.instanceColor)),te!==void 0){let ye=te.normalized,xe=te.itemSize,Ze=e.get(te);if(Ze===void 0)continue;let oe=Ze.buffer,B=Ze.type,Pe=Ze.bytesPerElement,Ce=B===i.INT||B===i.UNSIGNED_INT||te.gpuType===nl;if(te.isInterleavedBufferAttribute){let Re=te.data,qe=Re.isInterleavedBuffer===!0?Re.stride:Re.itemSize,qt=te.offset;if(Re.isInstancedInterleavedBuffer||Re.isInstancedBufferAttribute){for(let Ve=0;Ve<K.locationSize;Ve++)g(K.location+Ve,Re.meshPerAttribute);H.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let Ve=0;Ve<K.locationSize;Ve++)m(K.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let Ve=0;Ve<K.locationSize;Ve++)D(K.location+Ve,xe/K.locationSize,B,ye,qe*Pe,(qt+xe/K.locationSize*Ve)*Pe,Ce)}else{if(te.isInstancedBufferAttribute){for(let Re=0;Re<K.locationSize;Re++)g(K.location+Re,te.meshPerAttribute);H.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Re=0;Re<K.locationSize;Re++)m(K.location+Re);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let Re=0;Re<K.locationSize;Re++)D(K.location+Re,xe/K.locationSize,B,ye,xe*Pe,xe/K.locationSize*Re*Pe,Ce)}}else if(W!==void 0){let ye=W[re];if(ye!==void 0)switch(ye.length){case 2:i.vertexAttrib2fv(K.location,ye);break;case 3:i.vertexAttrib3fv(K.location,ye);break;case 4:i.vertexAttrib4fv(K.location,ye);break;default:i.vertexAttrib1fv(K.location,ye)}}}}b()}function P(){F();for(let H in n){let Y=n[H];for(let k in Y){let X=Y[k];for(let $ in X){let ne=X[$];for(let W in ne)u(ne[W].object),delete ne[W];delete X[$]}}delete n[H]}}function w(H){if(n[H.id]===void 0)return;let Y=n[H.id];for(let k in Y){let X=Y[k];for(let $ in X){let ne=X[$];for(let W in ne)u(ne[W].object),delete ne[W];delete X[$]}}delete n[H.id]}function p(H){for(let Y in n){let k=n[Y];for(let X in k){let $=k[X];if($[H.id]===void 0)continue;let ne=$[H.id];for(let W in ne)u(ne[W].object),delete ne[W];delete $[H.id]}}}function S(H){for(let Y in n){let k=n[Y],X=H.isInstancedMesh===!0?H.id:0,$=k[X];if($!==void 0){for(let ne in $){let W=$[ne];for(let re in W)u(W[re].object),delete W[re];delete $[ne]}delete k[X],Object.keys(k).length===0&&delete n[Y]}}}function F(){N(),a=!0,s!==r&&(s=r,c(s.object))}function N(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:F,resetDefaultState:N,dispose:P,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:p,initAttributes:M,enableAttribute:m,disableUnusedAttributes:b}}function ev(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function tv(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(p){return!(p!==ti&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let S=p===Gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==ei&&p!==zn&&!S&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(et("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),D=i.getParameter(i.MAX_VARYING_VECTORS),I=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:v,maxTextureSize:M,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:D,maxFragmentUniforms:I,maxSamples:P,samples:w}}function nv(i){let e=this,t=null,n=0,r=!1,s=!1,a=new li,o=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||r;return r=h,n=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let v=f.clippingPlanes,M=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!r||v===null||v.length===0||s&&!m)s?u(null):c();else{let b=s?0:n,D=b*4,I=g.clippingState||null;l.value=I,I=u(v,h,D,d);for(let P=0;P!==D;++P)I[P]=t[P];g.clippingState=I,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,v){let M=f!==null?f.length:0,m=null;if(M!==0){if(m=l.value,v!==!0||m===null){let g=d+M*4,b=h.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let D=0,I=d;D!==M;++D,I+=4)a.copy(f[D]).applyMatrix4(b,o),a.normal.toArray(m,I),m[I+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}var Zf=256,iv=3,rv=20,pd=256,md=16,sv=3,av=new z,ov=new Oe,Ns=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Gl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=av}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,v=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(ov));let m=new gr(n,r,u);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=v,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Zf,Da(e))}_fromTexture(e,t){e.mapping===vr||e.mapping===Ir?this._setSize(e.image.length===0?Zf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Hl(e,!1,!1),n=Math.log2(e)-iv;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Hl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=lv(),this._integrationMaterial=cv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/md);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-sv)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(pd*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=hv());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function lv(){return Fs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pd}u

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
	`)}function cv(){return Fs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:md}},`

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
	`)}function hv(){return Fs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rv}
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
	`)}function uv(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,d=!1){return h==null?null:d?a(h):s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===Ta||d===Aa)if(e.has(h)){let v=e.get(h).texture;return o(v,h.mapping)}else{let v=h.image;if(v&&v.height>0){let M=new Lr(v.height);return M.fromEquirectangularTexture(i,h),e.set(h,M),h.addEventListener("dispose",c),o(M.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,v=d===Ta||d===Aa,M=d===vr||d===Ir;if(v||M){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Ns(i)),m=v?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let b=h.image;return v&&b&&b.height>0||M&&b&&l(b)?(n===null&&(n=new Ns(i)),m=v?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,d){return d===Ta?h.mapping=vr:d===Aa&&(h.mapping=Ir),h}function l(h){let d=0,v=6;for(let M=0;M<v;M++)h[M]!==void 0&&d++;return d===v}function c(h){let d=h.target;d.removeEventListener("dispose",c);let v=e.get(d);v!==void 0&&(e.delete(d),v.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let v=t.get(d);v!==void 0&&(t.delete(d),v.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function fv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Mi("WebGLRenderer: "+n+" extension not supported."),r}}}function dv(i,e,t,n){let r={},s=new WeakMap,a=new FinalizationRegistry(v=>delete r[v]);function o(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(let m in v.attributes)e.remove(v.attributes[m]);v.removeEventListener("dispose",o),delete r[v.id],a.unregister(v);let M=s.get(v);M&&(e.remove(M),s.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,M){return r[M.id]!==void 0||(M.addEventListener("dispose",o),r[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function u(v){let M=v.attributes;for(let m in M)e.update(M[m],i.ARRAY_BUFFER)}function f(v){let M=v.index,m=v.attributes.position,g=0;if(m===void 0)return;let b=M!==null?M.count:m.count-1,D=m.count>=65535?ua:ha,I=new D(Math.ceil(b/3)*6,1),P=I.array;if(M!==null){let p=M.array;g=M.version;for(let S=0,F=0;S<b;S+=3){let N=p[S+0],H=p[S+1],Y=p[S+2];P[F++]=N,P[F++]=H,P[F++]=H,P[F++]=Y,P[F++]=Y,P[F++]=N}}else{g=m.version;for(let p=0,S=0;p<b;p+=3){let F=p+0,N=p+1,H=p+2;P[S++]=F,P[S++]=N,P[S++]=N,P[S++]=H,P[S++]=H,P[S++]=F}}I.version=g;let w=s.get(v);w&&e.remove(w),s.set(v,I)}function h(v){let M=s.get(v);if(M){let m=v.index;m!==null&&M.version<m.version&&f(v)}else f(v);return s.get(v)}function d(){for(let v in r){let M=r[v].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function pv(i,e,t){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,h){i.drawElements(n,h,s,f*a),t.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,s,f*a,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,f,0,d);let M=0;for(let m=0;m<d;m++)M+=h[m];t.update(M,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function mv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:ct("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function gv(i,e,t){let n=new WeakMap,r=new yt;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let F=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",F)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],D=0;d===!0&&(D=1),v===!0&&(D=2),M===!0&&(D=3);let I=o.attributes.position.count*D,P=1;I>e.maxTextureSize&&(P=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);let w=new Float32Array(I*P*4*f),p=new oa(w,I,P,f);p.type=zn,p.needsUpdate=!0;let S=D*4;for(let N=0;N<f;N++){let H=m[N],Y=g[N],k=b[N],X=I*P*4*N;for(let $=0;$<H.count;$++){let ne=$*S;d===!0&&(r.fromBufferAttribute(H,$),w[X+ne+0]=r.x,w[X+ne+1]=r.y,w[X+ne+2]=r.z,w[X+ne+3]=0),v===!0&&(r.fromBufferAttribute(Y,$),w[X+ne+4]=r.x,w[X+ne+5]=r.y,w[X+ne+6]=r.z,w[X+ne+7]=0),M===!0&&(r.fromBufferAttribute(k,$),w[X+ne+8]=r.x,w[X+ne+9]=r.y,w[X+ne+10]=r.z,w[X+ne+11]=k.itemSize===4?r.w:1)}}h={count:f,texture:p,size:new Ye(I,P)},n.set(o,h),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let M=0;M<c.length;M++)d+=c[M];let v=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function vv(i,e,t,n,r){let s=new WeakMap;function a(c){let u=r.render.frame,f=c.geometry,h=e.get(c,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return h}function o(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var xv={[nh]:"LINEAR_TONE_MAPPING",[ih]:"REINHARD_TONE_MAPPING",[rh]:"CINEON_TONE_MAPPING",[sh]:"ACES_FILMIC_TONE_MAPPING",[oh]:"AGX_TONE_MAPPING",[lh]:"NEUTRAL_TONE_MAPPING",[ah]:"CUSTOM_TONE_MAPPING"};function _v(i,e,t,n,r,s){let a=new _n(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Tn;u.setAttribute("position",new fn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new fn([0,2,0,0,2,0],2));let f=new Oo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new kt(u,f),d=new Rs(-1,1,1,-1,0,1),v=null,M=null,m=!1,g,b=null,D=[],I=!1,P=performance.now();this.setSize=function(w,p){a.setSize(w,p),o!==null&&o.setSize(w,p),l!==null&&l.setSize(w,p);for(let S=0;S<D.length;S++){let F=D[S];F.setSize&&F.setSize(w,p)}},this.setEffects=function(w){D=w,I=D.length>0&&D[0].isRenderPass===!0;let p=a.width,S=a.height;D.length>0&&o===null&&(o=new _n(p,S,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),l=new _n(p,S,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));let F=r===!0&&D.some(N=>N.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&c===null&&(c=new Ni(p,S),s===!0&&(c.format=$i,c.type=Jr)),a.dispose(),a.depthTexture=F?c:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let N=0;N<D.length;N++){let H=D[N];H.setSize&&H.setSize(p,S),F&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(c)}},this.begin=function(w,p){if(m||w.toneMapping===Si&&D.length===0)return!1;if(b=p,p!==null){let S=p.width,F=p.height;(a.width!==S||a.height!==F)&&this.setSize(S,F)}return I===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=Si,!0},this.hasRenderPass=function(){return I},this.end=function(w){w.toneMapping=g,m=!0;let p=performance.now(),S=(p-P)/1e3;P=p;let F=a,N=o;for(let H=0;H<D.length;H++){let Y=D[H];Y.enabled!==!1&&(Y.render(w,N,F,S),Y.needsSwap!==!1&&(F=N,N=N===o?l:o))}if(v!==w.outputColorSpace||M!==w.toneMapping){v=w.outputColorSpace,M=w.toneMapping,f.defines={},Ot.getTransfer(v)===jt&&(f.defines.SRGB_TRANSFER="");let H=xv[M];H&&(f.defines[H]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=F.texture,w.setRenderTarget(b),w.render(h,d),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var gd=new qn,vd=new Ni(1,1),xd=new ga(1),_d=new oa,yd=new Fo,Md=new ma,Jf=[],Kf=[],$f=new Float32Array(16),jf=new Float32Array(9),Qf=new Float32Array(4);function Us(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Jf[r];if(s===void 0&&(s=new Float32Array(r),Jf[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function In(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ql(i,e){let t=Kf[e];t===void 0&&(t=new Int32Array(e),Kf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function yv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2fv(this.addr,e),In(t,e)}}function bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Cn(t,e))return;i.uniform3fv(this.addr,e),In(t,e)}}function Sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4fv(this.addr,e),In(t,e)}}function wv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),In(t,e)}else{if(Cn(t,n))return;Qf.set(n),i.uniformMatrix2fv(this.addr,!1,Qf),In(t,n)}}function Tv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),In(t,e)}else{if(Cn(t,n))return;jf.set(n),i.uniformMatrix3fv(this.addr,!1,jf),In(t,n)}}function Av(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),In(t,e)}else{if(Cn(t,n))return;$f.set(n),i.uniformMatrix4fv(this.addr,!1,$f),In(t,n)}}function Ev(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2iv(this.addr,e),In(t,e)}}function Cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;i.uniform3iv(this.addr,e),In(t,e)}}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4iv(this.addr,e),In(t,e)}}function Pv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2uiv(this.addr,e),In(t,e)}}function Dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;i.uniform3uiv(this.addr,e),In(t,e)}}function Nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4uiv(this.addr,e),In(t,e)}}function Xl(i){return i.version===0&&(i.compareFunction=_h,i.needsUpdate=!0),i}function Fv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Xl(vd):s=gd,t.setTexture2D(e||s,r)}function Uv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||yd,r)}function zv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Xl(xd):s=Md,t.setTextureCube(e||s,r)}function Ov(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||_d,r)}function Bv(i){switch(i){case 5126:return yv;case 35664:return Mv;case 35665:return bv;case 35666:return Sv;case 35674:return wv;case 35675:return Tv;case 35676:return Av;case 5124:case 35670:return Ev;case 35667:case 35671:return Rv;case 35668:case 35672:return Cv;case 35669:case 35673:return Iv;case 5125:return Pv;case 36294:return Lv;case 36295:return Dv;case 36296:return Nv;case 35678:case 36198:case 36298:case 36306:case 35682:return Fv;case 35679:case 36299:case 36307:return Uv;case 35680:case 36300:case 36308:case 36293:return zv;case 36289:case 36303:case 36311:case 36292:return Ov}}function kv(i,e){i.uniform1fv(this.addr,e)}function Vv(i,e){let t=Us(e,this.size,2);i.uniform2fv(this.addr,t)}function Gv(i,e){let t=Us(e,this.size,3);i.uniform3fv(this.addr,t)}function Hv(i,e){let t=Us(e,this.size,4);i.uniform4fv(this.addr,t)}function Wv(i,e){let t=Us(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function qv(i,e){let t=Us(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Xv(i,e){let t=Us(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Yv(i,e){i.uniform1iv(this.addr,e)}function Zv(i,e){i.uniform2iv(this.addr,e)}function Jv(i,e){i.uniform3iv(this.addr,e)}function Kv(i,e){i.uniform4iv(this.addr,e)}function $v(i,e){i.uniform1uiv(this.addr,e)}function jv(i,e){i.uniform2uiv(this.addr,e)}function Qv(i,e){i.uniform3uiv(this.addr,e)}function ex(i,e){i.uniform4uiv(this.addr,e)}function tx(i,e,t){let n=this.cache,r=e.length,s=ql(t,r);Cn(n,s)||(i.uniform1iv(this.addr,s),In(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=Xl(vd):a=gd;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function nx(i,e,t){let n=this.cache,r=e.length,s=ql(t,r);Cn(n,s)||(i.uniform1iv(this.addr,s),In(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||yd,s[a])}function ix(i,e,t){let n=this.cache,r=e.length,s=ql(t,r);Cn(n,s)||(i.uniform1iv(this.addr,s),In(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Xl(xd):a=Md;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function rx(i,e,t){let n=this.cache,r=e.length,s=ql(t,r);Cn(n,s)||(i.uniform1iv(this.addr,s),In(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||_d,s[a])}function sx(i){switch(i){case 5126:return kv;case 35664:return Vv;case 35665:return Gv;case 35666:return Hv;case 35674:return Wv;case 35675:return qv;case 35676:return Xv;case 5124:case 35670:return Yv;case 35667:case 35671:return Zv;case 35668:case 35672:return Jv;case 35669:case 35673:return Kv;case 5125:return $v;case 36294:return jv;case 36295:return Qv;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return rx}}var zh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Bv(t.type)}},Oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sx(t.type)}},Bh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Nh=/(\w+)(\])?(\[|\.)?/g;function ed(i,e){i.seq.push(e),i.map[e.id]=e}function ax(i,e,t){let n=i.name,r=n.length;for(Nh.lastIndex=0;;){let s=Nh.exec(n),a=Nh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){ed(t,c===void 0?new zh(o,i,e):new Oh(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Bh(o),ed(t,f)),t=f}}}var Ds=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);ax(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function td(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ox=37297,lx=0;function cx(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var nd=new mt;function hx(i){Ot._getMatrix(nd,Ot.workingColorSpace,i);let e=`mat3( ${nd.elements.map(t=>t.toFixed(4))} )`;switch(Ot.getTransfer(i)){case aa:return[e,"LinearTransferOETF"];case jt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function id(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+cx(i.getShaderSource(e),o)}else return s}function ux(i,e){let t=hx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fx={[nh]:"Linear",[ih]:"Reinhard",[rh]:"Cineon",[sh]:"ACESFilmic",[oh]:"AgX",[lh]:"Neutral",[ah]:"Custom"};function dx(i,e){let t=fx[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vl=new z;function px(){Ot.getLuminanceCoefficients(Vl);let i=Vl.x.toFixed(4),e=Vl.y.toFixed(4),t=Vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fa).join(`
`)}function gx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function vx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Fa(i){return i!==""}function rd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function sd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var xx=/^[ \t]*#include +<([\w\d./]+)>/gm;function kh(i){return i.replace(xx,_x)}function _x(i,e){let t=wt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return kh(t)}var yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ad(i){return i.replace(yx,Mx)}function Mx(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function od(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var bx={[Xr]:"SHADOWMAP_TYPE_PCF",[Cs]:"SHADOWMAP_TYPE_VSM"};function Sx(i){return bx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var wx={[Ir]:"ENVMAP_MODE_REFRACTION"};function Tx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":wx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ax={[th]:"ENVMAP_BLENDING_MULTIPLY",[bf]:"ENVMAP_BLENDING_MIX",[Sf]:"ENVMAP_BLENDING_ADD"};function Ex(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ax[i.combine]||"ENVMAP_BLENDING_NONE"}function Rx(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Sx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Tx(t),f=Ex(t),h=mx(t),d=gx(s),v=r.createProgram(),M,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Fa).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Fa).join(`
`),m.length>0&&(m+=`
`)):(M=[od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fa).join(`
`),m=[od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?wt.tonemapping_pars_fragment:"",t.toneMapping!==Si?dx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,ux("linearToOutputTexel",t.outputColorSpace),px(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fa).join(`
`)),a=kh(a),a=rd(a,t),a=sd(a,t),o=kh(o),o=rd(o,t),o=sd(o,t),a=ad(a),o=ad(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",t.glslVersion===yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=g+M+a,D=g+m+o,I=td(r,r.VERTEX_SHADER,b),P=td(r,r.FRAGMENT_SHADER,D);r.attachShader(v,I),r.attachShader(v,P),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function w(N){if(i.debug.checkShaderErrors){let H=r.getProgramInfoLog(v)||"",Y=r.getShaderInfoLog(I)||"",k=r.getShaderInfoLog(P)||"",X=H.trim(),$=Y.trim(),ne=k.trim(),W=!0,re=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,I,P);else{let K=id(r,I,"vertex"),te=id(r,P,"fragment");ct("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+X+`
`+K+`
`+te)}else X!==""?et("WebGLProgram: Program Info Log:",X):($===""||ne==="")&&(re=!1);re&&(N.diagnostics={runnable:W,programLog:X,vertexShader:{log:$,prefix:M},fragmentShader:{log:ne,prefix:m}})}r.deleteShader(I),r.deleteShader(P),p=new Ds(r,v),S=vx(r,v)}let p;this.getUniforms=function(){return p===void 0&&w(this),p};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=r.getProgramParameter(v,ox)),F},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=P,this}var Cx=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gh(e),t.set(e,n)),n}},Gh=class{constructor(e){this.id=Cx++,this.code=e,this.usedTimes=0}};function Ix(i){return i===Pr||i===Pa||i===La}function Px(i,e,t,n,r,s){let a=new la,o=new Vh,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function v(p,S,F,N,H,Y){let k=N.fog,X=H.geometry,$=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?N.environment:null,ne=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,W=e.get(p.envMap||$,ne),re=h[p.type],K=n.precision;p.precision!==null&&(K=n.getMaxPrecision(p.precision),K!==p.precision&&et("WebGLProgram.getParameters:",p.precision,"not supported, using",K,"instead."));let te=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ye=te!==void 0?te.length:0,xe=0;X.morphAttributes.position!==void 0&&(xe=1),X.morphAttributes.normal!==void 0&&(xe=2),X.morphAttributes.color!==void 0&&(xe=3);let Ze,oe,B,Pe;if(re){let _e=Qi[re];Ze=_e.vertexShader,oe=_e.fragmentShader}else{Ze=p.vertexShader,oe=p.fragmentShader;let _e=o.getVertexShaderStage(p),He=o.getFragmentShaderStage(p);o.update(p,_e,He),B=_e.id,Pe=He.id}let Ce=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),qe=H.isInstancedMesh===!0,qt=H.isBatchedMesh===!0,Ve=!!p.map,pt=!!p.matcap,Lt=!!W,vt=Lt&&W.isPMREMTexture===!0,ht=!!p.aoMap,it=!!p.lightMap,Kt=!!p.bumpMap&&p.wireframe===!1,We=!!p.normalMap,It=!!p.displacementMap,Dt=!!p.emissiveMap,Vt=!!p.metalnessMap,rt=!!p.roughnessMap,tn=p.anisotropy>0,G=p.clearcoat>0,Gt=p.diffuseRoughness>0,xt=p.dispersion>0,Bt=p.retroreflectivity>0,be=p.iridescence>0,Et=p.sheen>0,je=p.transmission>0,Je=tn&&!!p.anisotropyMap,R=G&&!!p.clearcoatMap,_=G&&!!p.clearcoatNormalMap,q=G&&!!p.clearcoatRoughnessMap,ve=Gt&&!!p.diffuseRoughnessMap,ue=be&&!!p.iridescenceMap,we=be&&!!p.iridescenceThicknessMap,Te=Et&&!!p.sheenColorMap,A=Et&&!!p.sheenRoughnessMap,L=!!p.specularMap,Q=!!p.specularColorMap,le=!!p.specularIntensityMap,E=je&&!!p.transmissionMap,T=je&&!!p.thicknessMap,Z=!!p.gradientMap,he=!!p.alphaMap,ce=p.alphaTest>0,de=!!p.alphaHash,Le=!!p.extensions,ie=Si;p.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(ie=i.toneMapping);let Ge=vt?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,ge={shaderID:re,shaderType:p.type,shaderName:p.name,vertexShader:Ze,fragmentShader:oe,defines:p.defines,customVertexShaderID:B,customFragmentShaderID:Pe,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:K,batching:qt,batchingColor:qt&&H._colorsTexture!==null,instancing:qe,instancingColor:qe&&H.instanceColor!==null,instancingMorph:qe&&H.morphTexture!==null,outputColorSpace:Ce===null?i.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:Ot.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ve,matcap:pt,envMap:Lt,envMapMode:Lt&&W.mapping,envMapPMREM:vt,envMapMaxLod:vt?Ge.length-1:null,envMapSize:vt?Ge[0].width:null,aoMap:ht,lightMap:it,bumpMap:Kt,normalMap:We,displacementMap:It,emissiveMap:Dt,normalMapObjectSpace:We&&p.normalMapType===Ef,normalMapTangentSpace:We&&p.normalMapType===Bl,packedNormalMap:We&&p.normalMapType===Bl&&Ix(p.normalMap.format),metalnessMap:Vt,roughnessMap:rt,anisotropy:tn,anisotropyMap:Je,clearcoat:G,clearcoatMap:R,clearcoatNormalMap:_,clearcoatRoughnessMap:q,diffuseRoughness:Gt,diffuseRoughnessMap:ve,dispersion:xt,retroreflection:Bt,iridescence:be,iridescenceMap:ue,iridescenceThicknessMap:we,sheen:Et,sheenColorMap:Te,sheenRoughnessMap:A,specularMap:L,specularColorMap:Q,specularIntensityMap:le,transmission:je,transmissionMap:E,thicknessMap:T,gradientMap:Z,opaque:p.transparent===!1&&p.blending===Is&&p.alphaToCoverage===!1,alphaMap:he,alphaTest:ce,alphaHash:de,combine:p.combine,mapUv:Ve&&d(p.map.channel),aoMapUv:ht&&d(p.aoMap.channel),lightMapUv:it&&d(p.lightMap.channel),bumpMapUv:Kt&&d(p.bumpMap.channel),normalMapUv:We&&d(p.normalMap.channel),displacementMapUv:It&&d(p.displacementMap.channel),emissiveMapUv:Dt&&d(p.emissiveMap.channel),metalnessMapUv:Vt&&d(p.metalnessMap.channel),roughnessMapUv:rt&&d(p.roughnessMap.channel),anisotropyMapUv:Je&&d(p.anisotropyMap.channel),clearcoatMapUv:R&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:_&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:we&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:A&&d(p.sheenRoughnessMap.channel),specularMapUv:L&&d(p.specularMap.channel),specularColorMapUv:Q&&d(p.specularColorMap.channel),specularIntensityMapUv:le&&d(p.specularIntensityMap.channel),transmissionMapUv:E&&d(p.transmissionMap.channel),thicknessMapUv:T&&d(p.thicknessMap.channel),alphaMapUv:he&&d(p.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(We||tn),vertexNormals:!!X.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!X.attributes.uv&&(Ve||he),fog:!!k,useFog:p.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||X.attributes.normal===void 0&&We===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Re,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:xe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(_e=>_e.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:Ve&&p.map.isVideoTexture===!0&&Ot.getTransfer(p.map.colorSpace)===jt,decodeVideoTextureEmissive:Dt&&p.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(p.emissiveMap.colorSpace)===jt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===An,flipSided:p.side===Vn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Le&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&p.extensions.multiDraw===!0||qt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return ge.vertexUv1s=l.has(1),ge.vertexUv2s=l.has(2),ge.vertexUv3s=l.has(3),l.clear(),ge}function M(p){let S=[];if(p.shaderID?S.push(p.shaderID):(S.push(p.customVertexShaderID),S.push(p.customFragmentShaderID)),p.defines!==void 0)for(let F in p.defines)S.push(F),S.push(p.defines[F]);return p.isRawShaderMaterial===!1&&(m(S,p),g(S,p)),S.push(p.customProgramCacheKey),S.join()}function m(p,S){p.push(S.precision),p.push(S.outputColorSpace),p.push(S.envMapMode),p.push(S.envMapPMREM),p.push(S.envMapMaxLod),p.push(S.envMapSize),p.push(S.mapUv),p.push(S.alphaMapUv),p.push(S.lightMapUv),p.push(S.aoMapUv),p.push(S.bumpMapUv),p.push(S.normalMapUv),p.push(S.displacementMapUv),p.push(S.emissiveMapUv),p.push(S.metalnessMapUv),p.push(S.roughnessMapUv),p.push(S.anisotropyMapUv),p.push(S.clearcoatMapUv),p.push(S.clearcoatNormalMapUv),p.push(S.clearcoatRoughnessMapUv),p.push(S.diffuseRoughnessMapUv),p.push(S.iridescenceMapUv),p.push(S.iridescenceThicknessMapUv),p.push(S.sheenColorMapUv),p.push(S.sheenRoughnessMapUv),p.push(S.specularMapUv),p.push(S.specularColorMapUv),p.push(S.specularIntensityMapUv),p.push(S.transmissionMapUv),p.push(S.thicknessMapUv),p.push(S.combine),p.push(S.fogExp2),p.push(S.sizeAttenuation),p.push(S.morphTargetsCount),p.push(S.numSunLights),p.push(S.numDirLights),p.push(S.numPointLights),p.push(S.numSpotLights),p.push(S.numSpotLightMaps),p.push(S.numHemiLights),p.push(S.numRectAreaLights),p.push(S.numSunLightShadows),p.push(S.numDirLightShadows),p.push(S.numPointLightShadows),p.push(S.numSpotLightShadows),p.push(S.numSpotLightShadowsWithMaps),p.push(S.numLightProbeGrids),p.push(S.shadowMapType),p.push(S.toneMapping),p.push(S.numClippingPlanes),p.push(S.numClipIntersection),p.push(S.depthPacking)}function g(p,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function b(p){let S=h[p.type],F;if(S){let N=Qi[S];F=Gf.clone(N.uniforms)}else F=p.uniforms;return F}function D(p,S){let F=u.get(S);return F!==void 0?++F.usedTimes:(F=new Rx(i,S,p,r),c.push(F),u.set(S,F)),F}function I(p){if(--p.usedTimes===0){let S=c.indexOf(p);c[S]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function P(p){o.remove(p)}function w(){o.dispose()}return{getParameters:v,getProgramCacheKey:M,getUniforms:b,acquireProgram:D,releaseProgram:I,releaseShaderCache:P,programs:c,dispose:w}}function Lx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Dx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ld(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function cd(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,v,M,m,g){let b=i[e];return b===void 0?(b={id:h.id,object:h,geometry:d,material:v,materialVariant:a(h),groupOrder:M,renderOrder:h.renderOrder,z:m,group:g},i[e]=b):(b.id=h.id,b.object=h,b.geometry=d,b.material=v,b.materialVariant=a(h),b.groupOrder=M,b.renderOrder=h.renderOrder,b.z=m,b.group=g),e++,b}function l(h,d,v,M,m,g,b){b.reversedDepth===!0&&(m=-m);let D=o(h,d,v,M,m,g);v.transmission>0?n.push(D):v.transparent===!0?r.push(D):t.push(D)}function c(h,d,v,M,m,g){let b=o(h,d,v,M,m,g);v.transmission>0?n.unshift(b):v.transparent===!0?r.unshift(b):t.unshift(b)}function u(h,d){t.length>1&&t.sort(h||Dx),n.length>1&&n.sort(d||ld),r.length>1&&r.sort(d||ld)}function f(){for(let h=e,d=i.length;h<d;h++){let v=i[h];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function Nx(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new cd,i.set(n,[a])):r>=s.length?(a=new cd,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Fx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Oe};break;case"SpotLight":t={position:new z,direction:new z,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function Ux(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var zx=0;function Ox(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Bx(i){let e=new Fx,t=Ux(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new z,s=new ot,a=new ot;function o(c){let u=0,f=0,h=0,d=0,v=0,M=0,m=0,g=0,b=0,D=0,I=0,P=0,w=0,p=0,S=0,F=0;c.sort(Ox);for(let H=0,Y=c.length;H<Y;H++){let k=c[H],X=k.color,$=k.intensity,ne=k.distance,W=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Pr?W=k.shadow.map.texture:W=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)u+=X.r*$,f+=X.g*$,h+=X.b*$;else if(k.isSunLight){let re=e.get(k);if(re.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let K=k.shadow,te=t.get(k);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[v]=te,n.sunShadowMap[v]=W;let ye=K.getViewportCount();for(let xe=0;xe<ye;xe++)n.sunShadowMatrix[M+xe]=K.getMatrix(xe),n.sunShadowCascade[M+xe]=K._cascadeData[xe];M+=ye,v++}n.sun[d]=re,d++}else if(k.isDirectionalLight){let re=e.get(k);if(re.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let K=k.shadow,te=t.get(k);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,n.directionalShadow[m]=te,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=k.shadow.matrix,P++}n.directional[m]=re,m++}else if(k.isSpotLight){let re=e.get(k);re.position.setFromMatrixPosition(k.matrixWorld),re.color.copy(X).multiplyScalar($),re.distance=ne,re.coneCos=Math.cos(k.angle),re.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),re.decay=k.decay,n.spot[b]=re;let K=k.shadow;if(k.map&&(n.spotLightMap[S]=k.map,S++,K.updateMatrices(k),k.castShadow&&F++),n.spotLightMatrix[b]=K.matrix,k.castShadow){let te=t.get(k);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,n.spotShadow[b]=te,n.spotShadowMap[b]=W,p++}b++}else if(k.isRectAreaLight){let re=e.get(k);re.color.copy(X).multiplyScalar($),re.halfWidth.set(k.width*.5,0,0),re.halfHeight.set(0,k.height*.5,0),n.rectArea[D]=re,D++}else if(k.isPointLight){let re=e.get(k);if(re.color.copy(k.color).multiplyScalar(k.intensity),re.distance=k.distance,re.decay=k.decay,k.castShadow){let K=k.shadow,te=t.get(k);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,te.shadowCameraNear=K.camera.near,te.shadowCameraFar=K.camera.far,n.pointShadow[g]=te,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=k.shadow.matrix,w++}n.point[g]=re,g++}else if(k.isHemisphereLight){let re=e.get(k);re.skyColor.copy(k.color).multiplyScalar($),re.groundColor.copy(k.groundColor).multiplyScalar($),n.hemi[I]=re,I++}}D>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let N=n.hash;(N.sunLength!==d||N.directionalLength!==m||N.pointLength!==g||N.spotLength!==b||N.rectAreaLength!==D||N.hemiLength!==I||N.numSunShadows!==v||N.numDirectionalShadows!==P||N.numPointShadows!==w||N.numSpotShadows!==p||N.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=m,n.spot.length=b,n.rectArea.length=D,n.point.length=g,n.hemi.length=I,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+S-F,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=F,N.sunLength=d,N.directionalLength=m,N.pointLength=g,N.spotLength=b,N.rectAreaLength=D,N.hemiLength=I,N.numSunShadows=v,N.numDirectionalShadows=P,N.numPointShadows=w,N.numSpotShadows=p,N.numSpotMaps=S,n.version=zx++)}function l(c,u){let f=0,h=0,d=0,v=0,M=0,m=0,g=u.matrixWorldInverse;for(let b=0,D=c.length;b<D;b++){let I=c[b];if(I.isSunLight){let P=n.sun[f];P.direction.setFromMatrixPosition(I.matrixWorld),P.direction.transformDirection(g),f++}else if(I.isDirectionalLight){let P=n.directional[h];P.direction.setFromMatrixPosition(I.matrixWorld),r.setFromMatrixPosition(I.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(g),h++}else if(I.isSpotLight){let P=n.spot[v];P.position.setFromMatrixPosition(I.matrixWorld),P.position.applyMatrix4(g),P.direction.setFromMatrixPosition(I.matrixWorld),r.setFromMatrixPosition(I.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(g),v++}else if(I.isRectAreaLight){let P=n.rectArea[M];P.position.setFromMatrixPosition(I.matrixWorld),P.position.applyMatrix4(g),a.identity(),s.copy(I.matrixWorld),s.premultiply(g),a.extractRotation(s),P.halfWidth.set(I.width*.5,0,0),P.halfHeight.set(0,I.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),M++}else if(I.isPointLight){let P=n.point[d];P.position.setFromMatrixPosition(I.matrixWorld),P.position.applyMatrix4(g),d++}else if(I.isHemisphereLight){let P=n.hemi[m];P.direction.setFromMatrixPosition(I.matrixWorld),P.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function hd(i){let e=new Bx(i),t=[],n=[],r=[];function s(f){u.camera=f,t.length=0,n.length=0,r.length=0}function a(f){f.isLightProbeGrid?r.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function kx(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new hd(i),e.set(r,[o])):s>=a.length?(o=new hd(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gx=`uniform sampler2D shadow_pass;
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
}`,Hx=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Wx=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],ud=new ot,Na=new z,Fh=new z;function qx(i,e,t){let n=new Ar,r=new Ye,s=new Ye,a=new yt,o=new Bo,l=new ko,c={},u=t.maxTextureSize,f={[Ki]:Vn,[Vn]:Ki,[An]:An},h=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:Vx,fragmentShader:Gx}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let v=new Tn;v.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new kt(v,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xr;let g=this.type;this.render=function(w,p,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===nf&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xr);let F=i.getRenderTarget(),N=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Yr),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let k=g!==this.type;k&&p.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach($=>$.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,$=w.length;X<$;X++){let ne=w[X],W=ne.shadow;if(W===void 0){et("WebGLShadowMap:",ne,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);let re=W.getFrameExtents();r.multiply(re),s.copy(W.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/re.x),r.x=s.x*re.x,W.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/re.y),r.y=s.y*re.y,W.mapSize.y=s.y));let K=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=K,W.map===null||k===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Cs){if(ne.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new _n(r.x,r.y,{format:Pr,type:Gn,minFilter:dn,magFilter:dn,generateMipmaps:!1}),W.map.texture.name=ne.name+".shadowMap",W.map.depthTexture=new Ni(r.x,r.y,zn),W.map.depthTexture.name=ne.name+".shadowMapDepth",W.map.depthTexture.format=Yi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=un,W.map.depthTexture.magFilter=un}else ne.isPointLight?(W.map=new Lr(r.x),W.map.depthTexture=new ga(r.x,pi)):(W.map=new _n(r.x,r.y),W.map.depthTexture=new Ni(r.x,r.y,pi)),W.map.depthTexture.name=ne.name+".shadowMap",W.map.depthTexture.format=Yi,this.type===Xr?(W.map.depthTexture.compareFunction=K?xh:vh,W.map.depthTexture.minFilter=dn,W.map.depthTexture.magFilter=dn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=un,W.map.depthTexture.magFilter=un);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==r.x||W.map.height!==r.y)&&W.map.setSize(r.x,r.y);let te=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();ne.isPointLight!==!0&&W.updateMatrices(ne,S);let ye=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:S.layers;for(let xe=0;xe<te;xe++){let Ze=W.getCamera(xe);if(ne.isPointLight){let oe=W.camera,B=W.matrix,Pe=ne.distance||oe.far;Pe!==oe.far&&(oe.far=Pe,oe.updateProjectionMatrix()),Na.setFromMatrixPosition(ne.matrixWorld),oe.position.copy(Na),Fh.copy(oe.position),Fh.add(Hx[xe]),oe.up.copy(Wx[xe]),oe.lookAt(Fh),oe.updateMatrixWorld(),B.makeTranslation(-Na.x,-Na.y,-Na.z),ud.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),W._frustum.setFromProjectionMatrix(ud,oe.coordinateSystem,oe.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,xe),i.clear();else{xe===0&&(i.setRenderTarget(W.map),i.clear());let oe=W.getViewport(xe);a.set(s.x*oe.x,s.y*oe.y,s.x*oe.z,s.y*oe.w),Y.viewport(a)}n=W.getFrustum(xe),I(p,S,Ze,ne,ye,this.type)}W.isPointLightShadow!==!0&&this.type===Cs&&b(W,S),W.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(F,N,H)};function b(w,p){let S=e.update(M);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new _n(r.x,r.y,{format:Pr,type:Gn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(p,null,S,h,M,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(p,null,S,d,M,null)}function D(w,p,S,F){let N=null,H=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(H!==void 0)N=H;else if(N=S.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let Y=N.uuid,k=p.uuid,X=c[Y];X===void 0&&(X={},c[Y]=X);let $=X[k];$===void 0&&($=N.clone(),X[k]=$,p.addEventListener("dispose",P)),N=$}if(N.visible=p.visible,N.wireframe=p.wireframe,F===Cs?N.side=p.shadowSide!==null?p.shadowSide:p.side:N.side=p.shadowSide!==null?p.shadowSide:f[p.side],N.alphaMap=p.alphaMap,N.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,N.map=p.map,N.clipShadows=p.clipShadows,N.clippingPlanes=p.clippingPlanes,N.clipIntersection=p.clipIntersection,N.displacementMap=p.displacementMap,N.displacementScale=p.displacementScale,N.displacementBias=p.displacementBias,N.wireframeLinewidth=p.wireframeLinewidth,N.linewidth=p.linewidth,S.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let Y=i.properties.get(N);Y.light=S}return N}function I(w,p,S,F,N,H){if(w.visible===!1)return;if(w.layers.test(N)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&H===Cs)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let X=e.update(w),$=w.material;if(Array.isArray($)){let ne=X.groups;for(let W=0,re=ne.length;W<re;W++){let K=ne[W],te=$[K.materialIndex];if(te&&te.visible){let ye=D(w,te,F,H);w.onBeforeShadow(i,w,p,S,X,ye,K),i.renderBufferDirect(S,null,X,ye,w,K),w.onAfterShadow(i,w,p,S,X,ye,K)}}}else if($.visible){let ne=D(w,$,F,H);w.onBeforeShadow(i,w,p,S,X,ne,null),i.renderBufferDirect(S,null,X,ne,w,null),w.onAfterShadow(i,w,p,S,X,ne,null)}}let k=w.children;for(let X=0,$=k.length;X<$;X++)I(k[X],p,S,F,N,H)}function P(w){w.target.removeEventListener("dispose",P);for(let S in c){let F=c[S],N=w.target.uuid;N in F&&(F[N].dispose(),delete F[N])}}}function Xx(i,e){function t(){let E=!1,T=new yt,Z=null,he=new yt(0,0,0,0);return{setMask:function(ce){Z!==ce&&!E&&(i.colorMask(ce,ce,ce,ce),Z=ce)},setLocked:function(ce){E=ce},setClear:function(ce,de,Le,ie,Ge){Ge===!0&&(ce*=ie,de*=ie,Le*=ie),T.set(ce,de,Le,ie),he.equals(T)===!1&&(i.clearColor(ce,de,Le,ie),he.copy(T))},reset:function(){E=!1,Z=null,he.set(-1,0,0,0)}}}function n(){let E=!1,T=!1,Z=null,he=null,ce=null;return{setReversed:function(de){if(T!==de){let Le=e.get("EXT_clip_control");de?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),T=de;let ie=ce;ce=null,this.setClear(ie)}},getReversed:function(){return T},setTest:function(de){de?Re(i.DEPTH_TEST):qe(i.DEPTH_TEST)},setMask:function(de){Z!==de&&!E&&(i.depthMask(de),Z=de)},setFunc:function(de){if(T&&(de=Of[de]),he!==de){switch(de){case wo:i.depthFunc(i.NEVER);break;case To:i.depthFunc(i.ALWAYS);break;case Ao:i.depthFunc(i.LESS);break;case _s:i.depthFunc(i.LEQUAL);break;case Eo:i.depthFunc(i.EQUAL);break;case Ro:i.depthFunc(i.GEQUAL);break;case Co:i.depthFunc(i.GREATER);break;case Io:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=de}},setLocked:function(de){E=de},setClear:function(de){ce!==de&&(ce=de,T&&(de=1-de),i.clearDepth(de))},reset:function(){E=!1,Z=null,he=null,ce=null,T=!1}}}function r(){let E=!1,T=null,Z=null,he=null,ce=null,de=null,Le=null,ie=null,Ge=null;return{setTest:function(ge){E||(ge?Re(i.STENCIL_TEST):qe(i.STENCIL_TEST))},setMask:function(ge){T!==ge&&!E&&(i.stencilMask(ge),T=ge)},setFunc:function(ge,_e,He){(Z!==ge||he!==_e||ce!==He)&&(i.stencilFunc(ge,_e,He),Z=ge,he=_e,ce=He)},setOp:function(ge,_e,He){(de!==ge||Le!==_e||ie!==He)&&(i.stencilOp(ge,_e,He),de=ge,Le=_e,ie=He)},setLocked:function(ge){E=ge},setClear:function(ge){Ge!==ge&&(i.clearStencil(ge),Ge=ge)},reset:function(){E=!1,T=null,Z=null,he=null,ce=null,de=null,Le=null,ie=null,Ge=null}}}let s=new t,a=new n,o=new r,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,v=[],M=null,m=!1,g=null,b=null,D=null,I=null,P=null,w=null,p=null,S=new Oe(0,0,0),F=0,N=!1,H=null,Y=null,k=null,X=null,$=null,ne=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,re=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(K)[1]),W=re>=1):K.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),W=re>=2);let te=null,ye={},xe=i.getParameter(i.SCISSOR_BOX),Ze=i.getParameter(i.VIEWPORT),oe=new yt().fromArray(xe),B=new yt().fromArray(Ze);function Pe(E,T,Z,he){let ce=new Uint8Array(4),de=i.createTexture();i.bindTexture(E,de),i.texParameteri(E,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(E,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<Z;Le++)E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY?i.texImage3D(T,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(T+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return de}let Ce={};Ce[i.TEXTURE_2D]=Pe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ce[i.TEXTURE_CUBE_MAP]=Pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[i.TEXTURE_2D_ARRAY]=Pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ce[i.TEXTURE_3D]=Pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Re(i.DEPTH_TEST),a.setFunc(_s),We(!1),It(Kc),Re(i.CULL_FACE),it(Yr);function Re(E){u[E]!==!0&&(i.enable(E),u[E]=!0)}function qe(E){u[E]!==!1&&(i.disable(E),u[E]=!1)}function qt(E,T){return E===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===T&&h[i.READ_FRAMEBUFFER]===T?!1:(i.bindFramebuffer(i.FRAMEBUFFER,T),h[i.DRAW_FRAMEBUFFER]=T,h[i.READ_FRAMEBUFFER]=T,!0):h[E]===T?!1:(i.bindFramebuffer(E,T),h[E]=T,!0)}function Ve(E){return E===i.FRAMEBUFFER&&(E=i.DRAW_FRAMEBUFFER),h[E]||null}function pt(E,T){let Z=v,he=!1;if(E){Z=d.get(T),Z===void 0&&(Z=[],d.set(T,Z));let ce=E.textures;if(Z.length!==ce.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let de=0,Le=ce.length;de<Le;de++)Z[de]=i.COLOR_ATTACHMENT0+de;Z.length=ce.length,he=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,he=!0);he&&i.drawBuffers(Z)}function Lt(E){return M!==E?(i.useProgram(E),M=E,!0):!1}let vt={[Zr]:i.FUNC_ADD,[sf]:i.FUNC_SUBTRACT,[af]:i.FUNC_REVERSE_SUBTRACT};vt[of]=i.MIN,vt[lf]=i.MAX;let ht={[cf]:i.ZERO,[hf]:i.ONE,[uf]:i.SRC_COLOR,[Qc]:i.SRC_ALPHA,[vf]:i.SRC_ALPHA_SATURATE,[mf]:i.DST_COLOR,[df]:i.DST_ALPHA,[ff]:i.ONE_MINUS_SRC_COLOR,[eh]:i.ONE_MINUS_SRC_ALPHA,[gf]:i.ONE_MINUS_DST_COLOR,[pf]:i.ONE_MINUS_DST_ALPHA,[xf]:i.CONSTANT_COLOR,[_f]:i.ONE_MINUS_CONSTANT_COLOR,[yf]:i.CONSTANT_ALPHA,[Mf]:i.ONE_MINUS_CONSTANT_ALPHA};function it(E,T,Z,he,ce,de,Le,ie,Ge,ge){if(E===Yr){m===!0&&(qe(i.BLEND),m=!1);return}if(m===!1&&(Re(i.BLEND),m=!0),E!==rf){if(E!==g||ge!==N){if((b!==Zr||P!==Zr)&&(i.blendEquation(i.FUNC_ADD),b=Zr,P=Zr),ge)switch(E){case Is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bi:i.blendFunc(i.ONE,i.ONE);break;case $c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ct("WebGLState: Invalid blending: ",E);break}else switch(E){case Is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $c:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jc:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",E);break}D=null,I=null,w=null,p=null,S.set(0,0,0),F=0,g=E,N=ge}return}ce=ce||T,de=de||Z,Le=Le||he,(T!==b||ce!==P)&&(i.blendEquationSeparate(vt[T],vt[ce]),b=T,P=ce),(Z!==D||he!==I||de!==w||Le!==p)&&(i.blendFuncSeparate(ht[Z],ht[he],ht[de],ht[Le]),D=Z,I=he,w=de,p=Le),(ie.equals(S)===!1||Ge!==F)&&(i.blendColor(ie.r,ie.g,ie.b,Ge),S.copy(ie),F=Ge),g=E,N=!1}function Kt(E,T){E.side===An?qe(i.CULL_FACE):Re(i.CULL_FACE);let Z=E.side===Vn;T&&(Z=!Z),We(Z),E.blending===Is&&E.transparent===!1?it(Yr):it(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),a.setFunc(E.depthFunc),a.setTest(E.depthTest),a.setMask(E.depthWrite),s.setMask(E.colorWrite);let he=E.stencilWrite;o.setTest(he),he&&(o.setMask(E.stencilWriteMask),o.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),o.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),Vt(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?Re(i.SAMPLE_ALPHA_TO_COVERAGE):qe(i.SAMPLE_ALPHA_TO_COVERAGE)}function We(E){H!==E&&(E?i.frontFace(i.CW):i.frontFace(i.CCW),H=E)}function It(E){E!==ef?(Re(i.CULL_FACE),E!==Y&&(E===Kc?i.cullFace(i.BACK):E===tf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qe(i.CULL_FACE),Y=E}function Dt(E){E!==k&&(W&&i.lineWidth(E),k=E)}function Vt(E,T,Z){E?(Re(i.POLYGON_OFFSET_FILL),(X!==T||$!==Z)&&(X=T,$=Z,a.getReversed()&&(T=-T,Z=-Z),i.polygonOffset(T,Z))):qe(i.POLYGON_OFFSET_FILL)}function rt(E){E?Re(i.SCISSOR_TEST):qe(i.SCISSOR_TEST)}function tn(E){E===void 0&&(E=i.TEXTURE0+ne-1),te!==E&&(i.activeTexture(E),te=E)}function G(E,T,Z){Z===void 0&&(te===null?Z=i.TEXTURE0+ne-1:Z=te);let he=ye[Z];he===void 0&&(he={type:void 0,texture:void 0},ye[Z]=he),(he.type!==E||he.texture!==T)&&(te!==Z&&(i.activeTexture(Z),te=Z),i.bindTexture(E,T||Ce[E]),he.type=E,he.texture=T)}function Gt(){let E=ye[te];E!==void 0&&E.type!==void 0&&(i.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function xt(){try{i.compressedTexImage2D(...arguments)}catch(E){ct("WebGLState:",E)}}function Bt(){try{i.compressedTexImage3D(...arguments)}catch(E){ct("WebGLState:",E)}}function be(){try{i.texSubImage2D(...arguments)}catch(E){ct("WebGLState:",E)}}function Et(){try{i.texSubImage3D(...arguments)}catch(E){ct("WebGLState:",E)}}function je(){try{i.compressedTexSubImage2D(...arguments)}catch(E){ct("WebGLState:",E)}}function Je(){try{i.compressedTexSubImage3D(...arguments)}catch(E){ct("WebGLState:",E)}}function R(){try{i.texStorage2D(...arguments)}catch(E){ct("WebGLState:",E)}}function _(){try{i.texStorage3D(...arguments)}catch(E){ct("WebGLState:",E)}}function q(){try{i.texImage2D(...arguments)}catch(E){ct("WebGLState:",E)}}function ve(){try{i.texImage3D(...arguments)}catch(E){ct("WebGLState:",E)}}function ue(E){return f[E]!==void 0?f[E]:i.getParameter(E)}function we(E,T){f[E]!==T&&(i.pixelStorei(E,T),f[E]=T)}function Te(E){oe.equals(E)===!1&&(i.scissor(E.x,E.y,E.z,E.w),oe.copy(E))}function A(E){B.equals(E)===!1&&(i.viewport(E.x,E.y,E.z,E.w),B.copy(E))}function L(E,T){let Z=c.get(T);Z===void 0&&(Z=new WeakMap,c.set(T,Z));let he=Z.get(E);he===void 0&&(he=i.getUniformBlockIndex(T,E.name),i.uniformBlockBinding(T,he,he),Z.set(E,he))}function Q(E,T,Z){let ce=c.get(T).get(E);l[ce]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,ce,Z),l[ce]=Z)}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},te=null,ye={},h={},l={},d=new WeakMap,v=[],M=null,m=!1,g=null,b=null,D=null,I=null,P=null,w=null,p=null,S=new Oe(0,0,0),F=0,N=!1,H=null,Y=null,k=null,X=null,$=null,oe.set(0,0,i.canvas.width,i.canvas.height),B.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Re,disable:qe,bindFramebuffer:qt,getBoundFramebuffer:Ve,drawBuffers:pt,useProgram:Lt,setBlending:it,setMaterial:Kt,setFlipSided:We,setCullFace:It,setLineWidth:Dt,setPolygonOffset:Vt,setScissorTest:rt,activeTexture:tn,bindTexture:G,unbindTexture:Gt,compressedTexImage2D:xt,compressedTexImage3D:Bt,texImage2D:q,texImage3D:ve,pixelStorei:we,getParameter:ue,updateUBOMapping:L,uniformBlockBinding:Q,texStorage2D:R,texStorage3D:_,texSubImage2D:be,texSubImage3D:Et,compressedTexSubImage2D:je,compressedTexSubImage3D:Je,scissor:Te,viewport:A,reset:le}}function Yx(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ye,u=new WeakMap,f=new Set,h,d=new WeakMap,v=new Set,M=new FinalizationRegistry(R=>v.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,_){return m?new OffscreenCanvas(R,_):bs("canvas")}function b(R,_,q){let ve=1,ue=Je(R);if((ue.width>q||ue.height>q)&&(ve=q/Math.max(ue.width,ue.height)),ve<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let we=Math.floor(ve*ue.width),Te=Math.floor(ve*ue.height);h===void 0&&(h=g(we,Te));let A=_?g(we,Te):h;return A.width=we,A.height=Te,A.getContext("2d").drawImage(R,0,0,we,Te),et("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+we+"x"+Te+")."),A}else return"data"in R&&et("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),R;return R}function D(R){return R.type===zn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function I(R){i.generateMipmap(R)}function P(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(R,_,q,ve,ue,we=!1){if(R!==null){if(i[R]!==void 0)return i[R];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Te;ve&&(Te=e.get("EXT_texture_norm16"),Te||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let A=_;if(_===i.RED&&(q===i.FLOAT&&(A=i.R32F),q===i.HALF_FLOAT&&(A=i.R16F),q===i.UNSIGNED_BYTE&&(A=i.R8),q===i.UNSIGNED_SHORT&&Te&&(A=Te.R16_EXT),q===i.SHORT&&Te&&(A=Te.R16_SNORM_EXT)),_===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(A=i.R8UI),q===i.UNSIGNED_SHORT&&(A=i.R16UI),q===i.UNSIGNED_INT&&(A=i.R32UI),q===i.BYTE&&(A=i.R8I),q===i.SHORT&&(A=i.R16I),q===i.INT&&(A=i.R32I)),_===i.RG&&(q===i.FLOAT&&(A=i.RG32F),q===i.HALF_FLOAT&&(A=i.RG16F),q===i.UNSIGNED_BYTE&&(A=i.RG8),q===i.UNSIGNED_SHORT&&Te&&(A=Te.RG16_EXT),q===i.SHORT&&Te&&(A=Te.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(A=i.RG8UI),q===i.UNSIGNED_SHORT&&(A=i.RG16UI),q===i.UNSIGNED_INT&&(A=i.RG32UI),q===i.BYTE&&(A=i.RG8I),q===i.SHORT&&(A=i.RG16I),q===i.INT&&(A=i.RG32I)),_===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(A=i.RGB8UI),q===i.UNSIGNED_SHORT&&(A=i.RGB16UI),q===i.UNSIGNED_INT&&(A=i.RGB32UI),q===i.BYTE&&(A=i.RGB8I),q===i.SHORT&&(A=i.RGB16I),q===i.INT&&(A=i.RGB32I)),_===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(A=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(A=i.RGBA16UI),q===i.UNSIGNED_INT&&(A=i.RGBA32UI),q===i.BYTE&&(A=i.RGBA8I),q===i.SHORT&&(A=i.RGBA16I),q===i.INT&&(A=i.RGBA32I)),_===i.RGB&&(q===i.UNSIGNED_SHORT&&Te&&(A=Te.RGB16_EXT),q===i.SHORT&&Te&&(A=Te.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(A=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(A=i.R11F_G11F_B10F)),_===i.RGBA){let L=we?aa:Ot.getTransfer(ue);q===i.FLOAT&&(A=i.RGBA32F),q===i.HALF_FLOAT&&(A=i.RGBA16F),q===i.UNSIGNED_BYTE&&(A=L===jt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Te&&(A=Te.RGBA16_EXT),q===i.SHORT&&Te&&(A=Te.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(A=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(A=i.RGB5_A1)}return(A===i.R16F||A===i.R32F||A===i.RG16F||A===i.RG32F||A===i.RGBA16F||A===i.RGBA32F)&&e.get("EXT_color_buffer_float"),A}function p(R,_){let q;return R?_===null||_===pi||_===Jr?q=i.DEPTH24_STENCIL8:_===zn?q=i.DEPTH32F_STENCIL8:_===Ps&&(q=i.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===pi||_===Jr?q=i.DEPTH_COMPONENT24:_===zn?q=i.DEPTH_COMPONENT32F:_===Ps&&(q=i.DEPTH_COMPONENT16),q}function S(R,_){return D(R)===!0||R.isFramebufferTexture&&R.minFilter!==un&&R.minFilter!==dn?Math.log2(Math.max(_.width,_.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?_.mipmaps.length:1}function F(R){let _=new WeakRef(R);n.get(R).__ref=_,v.add(_),M.register(R,_,_)}function N(R){let _=n.get(R).__ref;_!==void 0&&(v.delete(_),M.unregister(_))}function H(R){k(R.target)}function Y(R){X(R.target)}function k(R){R.removeEventListener("dispose",H),N(R),ne(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&f.delete(R)}function X(R){R.removeEventListener("dispose",Y),N(R),re(R)}function $(){for(let R of v){let _=R.deref();_!==void 0&&(_.isRenderTarget===!0?X(_):k(_))}v.clear(),f.clear()}function ne(R){let _=n.get(R);if(_.__webglInit===void 0)return;let q=R.source,ve=d.get(q);if(ve){let ue=ve[_.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&W(R),Object.keys(ve).length===0&&d.delete(q)}n.remove(R)}function W(R){let _=n.get(R);i.deleteTexture(_.__webglTexture);let q=R.source,ve=d.get(q);delete ve[_.__cacheKey],a.memory.textures--}function re(R){let _=n.get(R);_.__depthDisposeCallback&&_.__depthDisposeCallback();let q=R.depthTexture;if(q&&q.renderTarget===R&&k(q),R.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(_.__webglFramebuffer[ue]))for(let we=0;we<_.__webglFramebuffer[ue].length;we++)i.deleteFramebuffer(_.__webglFramebuffer[ue][we]);else i.deleteFramebuffer(_.__webglFramebuffer[ue]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[ue])}else{if(Array.isArray(_.__webglFramebuffer))for(let ue=0;ue<_.__webglFramebuffer.length;ue++)i.deleteFramebuffer(_.__webglFramebuffer[ue]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let ue=0;ue<_.__webglColorRenderbuffer.length;ue++)_.__webglColorRenderbuffer[ue]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[ue]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let ve=R.textures;for(let ue=0,we=ve.length;ue<we;ue++){let Te=n.get(ve[ue]);Te.__webglTexture&&(i.deleteTexture(Te.__webglTexture),a.memory.textures--),n.remove(ve[ue])}n.remove(R)}let K=0;function te(){K=0}function ye(){return K}function xe(R){K=R}function Ze(){let R=K;return R>=r.maxTextures&&et("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),K+=1,R}function oe(R){let _=[];return _.push(R.wrapS),_.push(R.wrapT),_.push(R.wrapR||0),_.push(R.magFilter),_.push(R.minFilter),_.push(R.anisotropy),_.push(R.internalFormat),_.push(R.format),_.push(R.type),_.push(R.generateMipmaps),_.push(R.mipmapsAutoUpdate),_.push(R.premultiplyAlpha),_.push(R.flipY),_.push(R.unpackAlignment),_.push(R.colorSpace),_.join()}function B(R,_){let q=n.get(R);if(R.isVideoTexture&&Et(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&q.__version!==R.version){let ve=R.image;if(ve===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{it(q,R,_);return}}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+_)}function Pe(R,_){let q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){it(q,R,_);return}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+_)}function Ce(R,_){let q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){it(q,R,_);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+_)}function Re(R,_){let q=n.get(R);if(R.version>0&&q.__version!==R.version){Kt(q,R,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+_)}let qe={[ys]:i.REPEAT,[Xi]:i.CLAMP_TO_EDGE,[Po]:i.MIRRORED_REPEAT},qt={[un]:i.NEAREST,[tl]:i.NEAREST_MIPMAP_NEAREST,[hh]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[Tf]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},Ve={[Cf]:i.NEVER,[_h]:i.ALWAYS,[If]:i.LESS,[vh]:i.LEQUAL,[Pf]:i.EQUAL,[xh]:i.GEQUAL,[Lf]:i.GREATER,[Df]:i.NOTEQUAL};function pt(R,_){let q=_.magFilter,ve=_.minFilter;if(_.type===zn&&_.format!==Yi&&_.format!==$i&&e.has("OES_texture_float_linear")===!1&&((q!==un||ve!==un&&ve!==tl)&&Mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=un,ve=ve!==un&&ve!==dn&&_.mipmaps.length>0?tl:un),i.texParameteri(R,i.TEXTURE_WRAP_S,qe[_.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,qe[_.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,qe[_.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,qt[q]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,qt[ve]),_.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ve[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===un||_.minFilter!==hh&&_.minFilter!==di||_.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let ue=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,ue.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Lt(R,_){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,_.addEventListener("dispose",H),F(_));let ve=_.source,ue=d.get(ve);ue===void 0&&(ue={},d.set(ve,ue));let we=oe(_);if(we!==R.__cacheKey){ue[we]===void 0&&(ue[we]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),ue[we].usedTimes++;let Te=ue[R.__cacheKey];Te!==void 0&&(ue[R.__cacheKey].usedTimes--,Te.usedTimes===0&&W(_)),R.__cacheKey=we,R.__webglTexture=ue[we].texture}return q}function vt(R,_,q){return Math.floor(Math.floor(R/q)/_)}function ht(R,_,q,ve){let we=R.updateRanges;if(we.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,q,ve,_.data);else{we.sort((le,E)=>le.start-E.start);let Te=0;for(let le=1;le<we.length;le++){let E=we[Te],T=we[le],Z=E.start+E.count,he=vt(T.start,_.width,4),ce=vt(E.start,_.width,4);T.start<=Z+1&&he===ce&&vt(T.start+T.count-1,_.width,4)===he?E.count=Math.max(E.count,T.start+T.count-E.start):(++Te,we[Te]=T)}we.length=Te+1;let A=t.getParameter(i.UNPACK_ROW_LENGTH),L=t.getParameter(i.UNPACK_SKIP_PIXELS),Q=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let le=0,E=we.length;le<E;le++){let T=we[le],Z=Math.floor(T.start/4),he=Math.ceil(T.count/4),ce=Z%_.width,de=Math.floor(Z/_.width),Le=he,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,de),t.texSubImage2D(i.TEXTURE_2D,0,ce,de,Le,ie,q,ve,_.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,A),t.pixelStorei(i.UNPACK_SKIP_PIXELS,L),t.pixelStorei(i.UNPACK_SKIP_ROWS,Q)}}function it(R,_,q){let ve=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ve=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ve=i.TEXTURE_3D);let ue=Lt(R,_),we=_.source;t.bindTexture(ve,R.__webglTexture,i.TEXTURE0+q);let Te=n.get(we);if(we.version!==Te.__version||ue===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let ie=Ot.getPrimaries(Ot.workingColorSpace),Ge=_.colorSpace===xr?null:Ot.getPrimaries(_.colorSpace),ge=_.colorSpace===xr||ie===Ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let L=b(_.image,!1,r.maxTextureSize);L=je(_,L);let Q=s.convert(_.format,_.colorSpace),le=s.convert(_.type),E=w(_.internalFormat,Q,le,_.normalized,_.colorSpace,_.isVideoTexture);pt(ve,_);let T,Z=_.mipmaps,he=_.isVideoTexture!==!0,ce=Te.__version===void 0||ue===!0,de=we.dataReady,Le=S(_,L);if(_.isDepthTexture)E=p(_.format===$i,_.type),ce&&(he?t.texStorage2D(i.TEXTURE_2D,1,E,L.width,L.height):t.texImage2D(i.TEXTURE_2D,0,E,L.width,L.height,0,Q,le,null));else if(_.isDataTexture)if(Z.length>0){he&&ce&&t.texStorage2D(i.TEXTURE_2D,Le,E,Z[0].width,Z[0].height);for(let ie=0,Ge=Z.length;ie<Ge;ie++)T=Z[ie],he?de&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,T.width,T.height,Q,le,T.data):t.texImage2D(i.TEXTURE_2D,ie,E,T.width,T.height,0,Q,le,T.data);_.generateMipmaps=!1}else he?(ce&&t.texStorage2D(i.TEXTURE_2D,Le,E,L.width,L.height),de&&ht(_,L,Q,le)):t.texImage2D(i.TEXTURE_2D,0,E,L.width,L.height,0,Q,le,L.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){he&&ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,E,Z[0].width,Z[0].height,L.depth);for(let ie=0,Ge=Z.length;ie<Ge;ie++)if(T=Z[ie],_.format!==ti)if(Q!==null)if(he){if(de)if(_.layerUpdates.size>0){let ge=Rh(T.width,T.height,_.format,_.type);for(let _e of _.layerUpdates){let He=T.data.subarray(_e*ge/T.data.BYTES_PER_ELEMENT,(_e+1)*ge/T.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,_e,T.width,T.height,1,Q,He)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,T.width,T.height,L.depth,Q,T.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,E,T.width,T.height,L.depth,0,T.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?de&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,T.width,T.height,L.depth,Q,le,T.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,E,T.width,T.height,L.depth,0,Q,le,T.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{he&&ce&&t.texStorage2D(i.TEXTURE_2D,Le,E,Z[0].width,Z[0].height);for(let ie=0,Ge=Z.length;ie<Ge;ie++)T=Z[ie],_.format!==ti?Q!==null?he?de&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,T.width,T.height,Q,T.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,E,T.width,T.height,0,T.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?de&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,T.width,T.height,Q,le,T.data):t.texImage2D(i.TEXTURE_2D,ie,E,T.width,T.height,0,Q,le,T.data)}else if(_.isDataArrayTexture)if(he){if(ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,E,L.width,L.height,L.depth),de)if(_.layerUpdates.size>0){let ie=Rh(L.width,L.height,_.format,_.type);for(let Ge of _.layerUpdates){let ge=L.data.subarray(Ge*ie/L.data.BYTES_PER_ELEMENT,(Ge+1)*ie/L.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ge,L.width,L.height,1,Q,le,ge)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,L.width,L.height,L.depth,Q,le,L.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,E,L.width,L.height,L.depth,0,Q,le,L.data);else if(_.isData3DTexture)he?(ce&&t.texStorage3D(i.TEXTURE_3D,Le,E,L.width,L.height,L.depth),de&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,L.width,L.height,L.depth,Q,le,L.data)):t.texImage3D(i.TEXTURE_3D,0,E,L.width,L.height,L.depth,0,Q,le,L.data);else if(_.isFramebufferTexture){if(ce)if(he)t.texStorage2D(i.TEXTURE_2D,Le,E,L.width,L.height);else{let ie=L.width,Ge=L.height;for(let ge=0;ge<Le;ge++)t.texImage2D(i.TEXTURE_2D,ge,E,ie,Ge,0,Q,le,null),ie>>=1,Ge>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ie=i.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),L.hasAttribute("drawable")||L.setAttribute("drawable",""),L.parentNode!==ie){ie.appendChild(L),f.add(_),ie.onpaint=He=>{let _t=He.changedElements;for(let nn of f)_t.includes(nn.image)&&(nn.needsUpdate=!0)},ie.requestPaint();return}let Ge;try{Ge=ie.getElementImageDefaultSize(L)}catch(He){if(He.name!=="InvalidStateError")throw He;ie.requestPaint();return}let ge=Math.ceil(Ge.width),_e=Math.ceil(Ge.height);if(ge===0||_e===0)return;(ce||R.__width!==ge||R.__height!==_e)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ge,_e,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=ge,R.__height=_e),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,L,{width:ge,height:_e}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Z.length>0){if(he&&ce){let ie=Je(Z[0]);t.texStorage2D(i.TEXTURE_2D,Le,E,ie.width,ie.height)}for(let ie=0,Ge=Z.length;ie<Ge;ie++)T=Z[ie],he?de&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Q,le,T):t.texImage2D(i.TEXTURE_2D,ie,E,Q,le,T);_.generateMipmaps=!1}else if(he){if(ce){let ie=Je(L);t.texStorage2D(i.TEXTURE_2D,Le,E,ie.width,ie.height)}de&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Q,le,L)}else t.texImage2D(i.TEXTURE_2D,0,E,Q,le,L);D(_)&&_.mipmapsAutoUpdate===!0&&I(ve),Te.__version=we.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function Kt(R,_,q){if(_.image.length!==6)return;let ve=Lt(R,_),ue=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+q);let we=n.get(ue);if(ue.version!==we.__version||ve===!0){t.activeTexture(i.TEXTURE0+q);let Te=Ot.getPrimaries(Ot.workingColorSpace),A=_.colorSpace===xr?null:Ot.getPrimaries(_.colorSpace),L=_.colorSpace===xr||Te===A?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,L);let Q=_.isCompressedTexture||_.image[0].isCompressedTexture,le=_.image[0]&&_.image[0].isDataTexture,E=[];for(let _e=0;_e<6;_e++)!Q&&!le?E[_e]=b(_.image[_e],!0,r.maxCubemapSize):E[_e]=le?_.image[_e].image:_.image[_e],E[_e]=je(_,E[_e]);let T=E[0],Z=s.convert(_.format,_.colorSpace),he=s.convert(_.type),ce=w(_.internalFormat,Z,he,_.normalized,_.colorSpace),de=_.isVideoTexture!==!0,Le=we.__version===void 0||ve===!0,ie=ue.dataReady,Ge=S(_,T);pt(i.TEXTURE_CUBE_MAP,_);let ge;if(_.isDepthTexture){if(ce=p(_.format===$i,_.type),Le)if(de)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ce,T.width,T.height);else for(let _e=0;_e<6;_e++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,T.width,T.height,0,Z,he,null)}else if(Q){de&&Le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,ce,T.width,T.height);for(let _e=0;_e<6;_e++){ge=E[_e].mipmaps;for(let He=0;He<ge.length;He++){let _t=ge[He];_.format!==ti?Z!==null?de?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He,0,0,_t.width,_t.height,Z,_t.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He,ce,_t.width,_t.height,0,_t.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):de?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He,0,0,_t.width,_t.height,Z,he,_t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He,ce,_t.width,_t.height,0,Z,he,_t.data)}}}else{if(ge=_.mipmaps,de&&Le){ge.length>0&&Ge++;let _e=Je(E[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,ce,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(le){de?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,E[_e].width,E[_e].height,Z,he,E[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,E[_e].width,E[_e].height,0,Z,he,E[_e].data);for(let He=0;He<ge.length;He++){let nn=ge[He].image[_e].image;de?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He+1,0,0,nn.width,nn.height,Z,he,nn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He+1,ce,nn.width,nn.height,0,Z,he,nn.data)}}else{de?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Z,he,E[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,Z,he,E[_e]);for(let He=0;He<ge.length;He++){let _t=ge[He];de?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He+1,0,0,Z,he,_t.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He+1,ce,Z,he,_t.image[_e])}}}D(_)&&_.mipmapsAutoUpdate===!0&&I(i.TEXTURE_CUBE_MAP),we.__version=ue.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function We(R,_,q,ve,ue,we){let Te=s.convert(q.format,q.colorSpace),A=s.convert(q.type),L=w(q.internalFormat,Te,A,q.normalized,q.colorSpace),Q=n.get(_),le=n.get(q);if(le.__renderTarget=_,!Q.__hasExternalTextures){let E=Math.max(1,_.width>>we),T=Math.max(1,_.height>>we);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,we,L,E,T,_.depth,0,Te,A,null):t.texImage2D(ue,we,L,E,T,0,Te,A,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),be(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ue,le.__webglTexture,0,Bt(_)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ve,ue,le.__webglTexture,we),t.bindFramebuffer(i.FRAMEBUFFER,null)}function It(R,_,q){if(i.bindRenderbuffer(i.RENDERBUFFER,R),_.depthBuffer){let ve=_.depthTexture,ue=ve&&ve.isDepthTexture?ve.type:null,we=p(_.stencilBuffer,ue),Te=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(_),we,_.width,_.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(_),we,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,we,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,R)}else{let ve=_.textures;for(let ue=0;ue<ve.length;ue++){let we=ve[ue],Te=s.convert(we.format,we.colorSpace),A=s.convert(we.type),L=w(we.internalFormat,Te,A,we.normalized,we.colorSpace);be(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(_),L,_.width,_.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(_),L,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,L,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(R,_,q){let ve=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ue=n.get(_.depthTexture);ue.__renderTarget=_;let we=ve?_.depthTexture.image[0]:_.depthTexture.image;(!ue.__webglTexture||we.width!==_.width||we.height!==_.height)&&(we.width=_.width,we.height=_.height,_.depthTexture.needsUpdate=!0),ve?Re(_.depthTexture,0):B(_.depthTexture,0);let Te=ue.__webglTexture,A=Bt(_),L=ve?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,Q=_.depthTexture.format===$i?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===Yi)be(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,L,Te,0,A):i.framebufferTexture2D(i.FRAMEBUFFER,Q,L,Te,0);else if(_.depthTexture.format===$i)be(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,L,Te,0,A):i.framebufferTexture2D(i.FRAMEBUFFER,Q,L,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Vt(R){let _=n.get(R),q=R.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==R.depthTexture){let ve=R.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ve){let ue=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ve.removeEventListener("dispose",ue)};ve.addEventListener("dispose",ue),_.__depthDisposeCallback=ue}_.__boundDepthTexture=ve}if(R.depthTexture&&!_.__autoAllocateDepthBuffer)if(q)for(let ve=0;ve<6;ve++)Dt(_.__webglFramebuffer[ve],R,ve);else R.texture.mipmaps.length>0?Dt(_.__webglFramebuffer[0],R,0):Dt(_.__webglFramebuffer,R,0);else if(q){_.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[ve]),_.__webglDepthbuffer[ve]===void 0)_.__webglDepthbuffer[ve]=i.createRenderbuffer(),It(_.__webglDepthbuffer[ve],R,!1);else{let ue=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=_.__webglDepthbuffer[ve];i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,we)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),It(_.__webglDepthbuffer,R,!1);else{let ue=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,we)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(R,_,q){let ve=n.get(R);_!==void 0&&We(ve.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Vt(R)}function tn(R){let _=R.texture,q=n.get(R),ve=n.get(_);R.addEventListener("dispose",Y),F(R);let ue=R.textures,we=R.isWebGLCubeRenderTarget===!0,Te=ue.length>1;if(Te||(ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture()),ve.__version=_.version,a.memory.textures++),we){q.__webglFramebuffer=[];for(let A=0;A<6;A++)if(_.mipmaps.length>0){q.__webglFramebuffer[A]=[];for(let L=0;L<_.mipmaps.length;L++)q.__webglFramebuffer[A][L]=i.createFramebuffer()}else q.__webglFramebuffer[A]=i.createFramebuffer()}else{if(_.mipmaps.length>0){q.__webglFramebuffer=[];for(let A=0;A<_.mipmaps.length;A++)q.__webglFramebuffer[A]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Te)for(let A=0,L=ue.length;A<L;A++){let Q=n.get(ue[A]);Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&be(R)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let A=0;A<ue.length;A++){let L=ue[A];q.__webglColorRenderbuffer[A]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[A]);let Q=s.convert(L.format,L.colorSpace),le=s.convert(L.type),E=w(L.internalFormat,Q,le,L.normalized,L.colorSpace,R.isXRRenderTarget===!0),T=Bt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,T,E,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+A,i.RENDERBUFFER,q.__webglColorRenderbuffer[A])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),It(q.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(we){t.bindTexture(i.TEXTURE_CUBE_MAP,ve.__webglTexture),pt(i.TEXTURE_CUBE_MAP,_);for(let A=0;A<6;A++)if(_.mipmaps.length>0)for(let L=0;L<_.mipmaps.length;L++)We(q.__webglFramebuffer[A][L],R,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+A,L);else We(q.__webglFramebuffer[A],R,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+A,0);D(_)?I(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let A=0,L=ue.length;A<L;A++){let Q=ue[A],le=n.get(Q),E=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(E=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(E,le.__webglTexture),pt(E,Q),We(q.__webglFramebuffer,R,Q,i.COLOR_ATTACHMENT0+A,E,0),D(Q)&&I(E)}t.unbindTexture()}else{let A=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(A=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(A,ve.__webglTexture),pt(A,_),_.mipmaps.length>0)for(let L=0;L<_.mipmaps.length;L++)We(q.__webglFramebuffer[L],R,_,i.COLOR_ATTACHMENT0,A,L);else We(q.__webglFramebuffer,R,_,i.COLOR_ATTACHMENT0,A,0);D(_)?I(A):_.mipmaps.length>0&&i.texParameteri(A,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Vt(R)}function G(R){let _=R.textures;for(let q=0,ve=_.length;q<ve;q++){let ue=_[q];if(D(ue)&&ue.mipmapsAutoUpdate===!0){let we=P(R),Te=n.get(ue).__webglTexture;t.bindTexture(we,Te),I(we),t.unbindTexture()}}}let Gt=[];function xt(R){if(R.samples>0){if(be(R)===!1){let _=R.textures,q=R.width,ve=R.height,ue=i.COLOR_BUFFER_BIT,we=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(R),A=_.length>1;if(A)for(let Q=0;Q<_.length;Q++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Q=0;Q<_.length;Q++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),A){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Q]);let le=n.get(_[Q]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,le,0)}i.blitFramebuffer(0,0,q,ve,0,0,q,ve,ue,i.NEAREST),l===!0&&(Gt.length=0,Gt.push(i.COLOR_ATTACHMENT0+Q),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Gt.push(we),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Gt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),A)for(let Q=0;Q<_.length;Q++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Q]);let le=n.get(_[Q]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.TEXTURE_2D,le,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let _=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Bt(R){return Math.min(r.maxSamples,R.samples)}function be(R){let _=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Et(R){let _=a.render.frame;u.get(R)!==_&&(u.set(R,_),R.update())}function je(R,_){let q=R.colorSpace,ve=R.format,ue=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==wr&&q!==xr&&(Ot.getTransfer(q)===jt?(ve!==ti||ue!==ei)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",q)),_}function Je(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ze,this.resetTextureUnits=te,this.getTextureUnits=ye,this.setTextureUnits=xe,this.setTexture2D=B,this.setTexture2DArray=Pe,this.setTexture3D=Ce,this.setTextureCube=Re,this.rebindTextures=rt,this.setupRenderTarget=tn,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=We,this.useMultisampledRTT=be,this.dispose=$}function Zx(i,e){function t(n,r=xr){let s,a=Ot.getTransfer(r);if(n===ei)return i.UNSIGNED_BYTE;if(n===il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===dh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ph)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===uh)return i.BYTE;if(n===fh)return i.SHORT;if(n===Ps)return i.UNSIGNED_SHORT;if(n===nl)return i.INT;if(n===pi)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===Gn)return i.HALF_FLOAT;if(n===mh)return i.ALPHA;if(n===gh)return i.RGB;if(n===ti)return i.RGBA;if(n===Yi)return i.DEPTH_COMPONENT;if(n===$i)return i.DEPTH_STENCIL;if(n===sl)return i.RED;if(n===al)return i.RED_INTEGER;if(n===Pr)return i.RG;if(n===ol)return i.RG_INTEGER;if(n===ll)return i.RGBA_INTEGER;if(n===Ea||n===Ra||n===Ca||n===Ia)if(a===jt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ea)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ca)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ea)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ra)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ca)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ia)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cl||n===hl||n===ul||n===fl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===cl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ul)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dl||n===pl||n===ml||n===gl||n===vl||n===Pa||n===xl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===dl||n===pl)return a===jt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ml)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===gl)return s.COMPRESSED_R11_EAC;if(n===vl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Pa)return s.COMPRESSED_RG11_EAC;if(n===xl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_l||n===yl||n===Ml||n===bl||n===Sl||n===wl||n===Tl||n===Al||n===El||n===Rl||n===Cl||n===Il||n===Pl||n===Ll)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===_l)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yl)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ml)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bl)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sl)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wl)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tl)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Al)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===El)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rl)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cl)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Il)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pl)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ll)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dl||n===Nl||n===Fl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Dl)return a===jt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ul||n===zl||n===La||n===Ol)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ul)return s.COMPRESSED_RED_RGTC1_EXT;if(n===zl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===La)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ol)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Jr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Jx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kx=`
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

}`,Hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new va(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new on({vertexShader:Jx,fragmentShader:Kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new kt(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wh=class extends Zi{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,v=null,M=typeof XRWebGLBinding<"u",m=new Hh,g={},b=t.getContextAttributes(),D=null,I=null,P=[],w=[],p=new Ye,S=null,F=null,N=new kn;N.viewport=new yt;let H=new kn;H.viewport=new yt;let Y=[N,H],k=new Qo,X=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let B=P[oe];return B===void 0&&(B=new Ts,P[oe]=B),B.getTargetRaySpace()},this.getControllerGrip=function(oe){let B=P[oe];return B===void 0&&(B=new Ts,P[oe]=B),B.getGripSpace()},this.getHand=function(oe){let B=P[oe];return B===void 0&&(B=new Ts,P[oe]=B),B.getHandSpace()};function ne(oe){let B=w.indexOf(oe.inputSource);if(B===-1)return;let Pe=P[B];Pe!==void 0&&(Pe.update(oe.inputSource,oe.frame,c||a),Pe.dispatchEvent({type:oe.type,data:oe.inputSource}))}function W(){r.removeEventListener("select",ne),r.removeEventListener("selectstart",ne),r.removeEventListener("selectend",ne),r.removeEventListener("squeeze",ne),r.removeEventListener("squeezestart",ne),r.removeEventListener("squeezeend",ne),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",re);for(let oe=0;oe<P.length;oe++){let B=w[oe];B!==null&&(w[oe]=null,P[oe].disconnect(B))}X=null,$=null,m.reset();for(let oe in g)delete g[oe];if(e.setRenderTarget(D),d=null,h=null,f=null,r=null,I=null,Ze.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(p.width,p.height,!1),F!==null){let oe=F.camera;oe.fov=F.fov,oe.zoom=F.zoom,oe.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){s=oe,n.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){o=oe,n.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(oe){c=oe},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(oe){if(r=oe,r!==null){if(D=e.getRenderTarget(),r.addEventListener("select",ne),r.addEventListener("selectstart",ne),r.addEventListener("selectend",ne),r.addEventListener("squeeze",ne),r.addEventListener("squeezestart",ne),r.addEventListener("squeezeend",ne),r.addEventListener("end",W),r.addEventListener("inputsourceschange",re),b.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(p),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,Ce=null,Re=null;b.depth&&(Re=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=b.stencil?$i:Yi,Ce=b.stencil?Jr:pi);let qe={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(qe),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),I=new _n(h.textureWidth,h.textureHeight,{format:ti,type:ei,depthTexture:new Ni(h.textureWidth,h.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Pe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Pe),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),I=new _n(d.framebufferWidth,d.framebufferHeight,{format:ti,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ze.setContext(r),Ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function re(oe){for(let B=0;B<oe.removed.length;B++){let Pe=oe.removed[B],Ce=w.indexOf(Pe);Ce>=0&&(w[Ce]=null,P[Ce].disconnect(Pe))}for(let B=0;B<oe.added.length;B++){let Pe=oe.added[B],Ce=w.indexOf(Pe);if(Ce===-1){for(let qe=0;qe<P.length;qe++)if(qe>=w.length){w.push(Pe),Ce=qe;break}else if(w[qe]===null){w[qe]=Pe,Ce=qe;break}if(Ce===-1)break}let Re=P[Ce];Re&&Re.connect(Pe)}}function K(oe,B){B===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(B.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(r===null)return;let B=oe.near,Pe=oe.far;m.texture!==null&&(m.depthNear>0&&(B=m.depthNear),m.depthFar>0&&(Pe=m.depthFar)),k.near=H.near=N.near=B,k.far=H.far=N.far=Pe,(X!==k.near||$!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),X=k.near,$=k.far),k.layers.mask=oe.layers.mask|6,N.layers.mask=k.layers.mask&-5,H.layers.mask=k.layers.mask&-3;let Ce=oe.parent,Re=k.cameras;K(k,Ce);for(let qe=0;qe<Re.length;qe++)K(Re[qe],Ce);k.projectionMatrix.copy(N.projectionMatrix),k.projectionMatrixInverse.copy(N.projectionMatrixInverse),F===null&&oe.isPerspectiveCamera&&(F={camera:oe,fov:oe.fov,zoom:oe.zoom}),te(oe,k,Ce)};function te(oe,B,Pe){Pe===null?oe.matrix.copy(B.matrixWorld):(oe.matrix.copy(Pe.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(B.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(B.projectionMatrix),oe.projectionMatrixInverse.copy(B.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=Gr*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(oe){l=oe,h!==null&&(h.fixedFoveation=oe),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=oe)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(oe){return g[oe]};let ye=null;function xe(oe,B){if(u=B.getViewerPose(c||a),v=B,u!==null){let Pe=u.views;d!==null&&(e.setRenderTargetFramebuffer(I,d.framebuffer),e.setRenderTarget(I));let Ce=!1;Pe.length!==k.cameras.length&&(k.cameras.length=0,Ce=!0);for(let Ve=0;Ve<Pe.length;Ve++){let pt=Pe[Ve],Lt=null;if(d!==null)Lt=d.getViewport(pt);else{let ht=f.getViewSubImage(h,pt);Lt=ht.viewport,Ve===0&&(e.setRenderTargetTextures(I,ht.colorTexture,ht.depthStencilTexture),e.setRenderTarget(I))}let vt=Y[Ve];vt===void 0&&(vt=new kn,vt.layers.enable(Ve),vt.viewport=new yt,Y[Ve]=vt),vt.matrix.fromArray(pt.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(pt.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),Ve===0&&(k.matrix.copy(vt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ce===!0&&k.cameras.push(vt)}let Re=r.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let Ve=f.getDepthInformation(Pe[0]);Ve&&Ve.isValid&&Ve.texture&&m.init(Ve,r.renderState)}if(Re&&Re.includes("camera-access")&&M){e.state.unbindTexture(),f=n.getBinding();for(let Ve=0;Ve<Pe.length;Ve++){let pt=Pe[Ve].camera;if(pt){let Lt=g[pt];Lt||(Lt=new va,g[pt]=Lt);let vt=f.getCameraImage(pt);Lt.sourceTexture=vt}}}}for(let Pe=0;Pe<P.length;Pe++){let Ce=w[Pe],Re=P[Pe];Ce!==null&&Re!==void 0&&Re.update(Ce,B,c||a)}ye&&ye(oe,B),B.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:B}),v=null}let Ze=new fd;Ze.setAnimationLoop(xe),this.setAnimationLoop=function(oe){ye=oe},this.dispose=function(){}}},$x=new ot,bd=new mt;bd.set(-1,0,0,0,1,0,0,0,1);function jx(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Th(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,b,D,I){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),f(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,I)):g.isMeshMatcapMaterial?(s(m,g),v(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),M(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,b,D):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Vn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Vn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=e.get(g),D=b.envMap,I=b.envMapRotation;D&&(m.envMap.value=D,m.envMapRotation.value.setFromMatrix4($x.makeRotationFromEuler(I)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(bd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,b,D){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=D*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Vn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,g){g.matcap&&(m.matcap.value=g.matcap)}function M(m,g){let b=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Qx(i,e,t,n){let r={},s={};function a(b,D){let I=D.program;n.uniformBlockBinding(b,I,r[b.id])}function o(b,D){let I=r[b.id];I===void 0&&(v(b),I=l(b),r[b.id]=I,b.addEventListener("dispose",m));let P=D.program;n.updateUBOMapping(b,P);let w=e.render.frame;s[b.id]!==w&&(c(b),s[b.id]=w)}function l(b){let D=i.createBuffer(),I=b.__size,P=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,D),i.bufferData(i.UNIFORM_BUFFER,I,P),i.bindBuffer(i.UNIFORM_BUFFER,null),D}function c(b){let D=r[b.id],I=b.uniforms,P=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,D);for(let w=0,p=I.length;w<p;w++){let S=I[w];if(Array.isArray(S))for(let F=0,N=S.length;F<N;F++)u(S[F],w,F,P);else u(S,w,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(b,D,I,P){if(h(b,D,I,P)===!0){let w=b.__offset,p=b.value;if(Array.isArray(p)){let S=0;for(let F=0;F<p.length;F++){let N=p[F],H=M(N,!0);f(N,b.__data,S),S+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,b.__data)}}function f(b,D,I){typeof b=="number"||typeof b=="boolean"?D[I]=b:b.isMatrix3?(D[I]=b.elements[0],D[I+1]=b.elements[1],D[I+2]=b.elements[2],D[I+3]=0,D[I+4]=b.elements[3],D[I+5]=b.elements[4],D[I+6]=b.elements[5],D[I+7]=0,D[I+8]=b.elements[6],D[I+9]=b.elements[7],D[I+10]=b.elements[8],D[I+11]=0):ArrayBuffer.isView(b)?D.set(b.subarray(0,D.length-I),I):b.toArray(D,I)}function h(b,D,I,P){let w=b.value,p=D+"_"+I;if(Array.isArray(w)){P[p]===void 0&&(P[p]=[]);let S=P[p],F=!1;for(let N=0;N<w.length;N++)d(w[N],S,N)===!0&&(F=!0);return F}return d(w,P,p)}function d(b,D,I){if(D[I]===void 0)return typeof b=="number"||typeof b=="boolean"?D[I]=b:ArrayBuffer.isView(b)?D[I]=b.slice():D[I]=b.clone(),!0;{let P=D[I];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return D[I]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(P.equals(b)===!1)return P.copy(b),!0}}return!1}function v(b){let D=b.uniforms,I=0,P=16;for(let p=0,S=D.length;p<S;p++){let F=Array.isArray(D[p])?D[p]:[D[p]];for(let N=0,H=F.length;N<H;N++){let Y=F[N],k=Array.isArray(Y.value)?Y.value:[Y.value],X=Array.isArray(D[p])||Array.isArray(Y.value),$=I;for(let W=0,re=k.length;W<re;W++){let K=k[W],te=M(K,X),ye=I%P,xe=ye%te.boundary,Ze=ye+xe;I+=xe,Ze!==0&&P-Ze<te.storage&&(I+=P-Ze),W===0&&($=I),I+=te.storage}let ne=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new ne((I-$)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=$}}let w=I%P;return w>0&&(I+=P-w),b.__size=I,b.__cache={},this}function M(b,D){let I={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(I.boundary=4,I.storage=4):b.isVector2?(I.boundary=8,I.storage=8):b.isVector3||b.isColor?(I.boundary=16,I.storage=12):b.isVector4?(I.boundary=16,I.storage=16):b.isMatrix3?(I.boundary=16,I.storage=48):b.isMatrix4?(I.boundary=16,I.storage=64):b.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(I.boundary=16,I.storage=b.byteLength):et("WebGLRenderer: Unsupported uniform value type.",b),D===!0&&(I.boundary=16,I.storage=Math.ceil(I.storage/16)*16),I}function m(b){let D=b.target;D.removeEventListener("dispose",m),i.deleteBuffer(r[D.id]),delete r[D.id],delete s[D.id]}function g(){for(let b in r)i.deleteBuffer(r[b]);r={},s={}}return{bind:a,update:o,dispose:g}}var e1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ji=null;function t1(){return ji===null&&(ji=new hi(e1,16,16,Pr,Gn),ji.name="DFG_LUT",ji.minFilter=dn,ji.magFilter=dn,ji.wrapS=Xi,ji.wrapT=Xi,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}var Wl=class{constructor(e={}){let{canvas:t=Ff(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=ei}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let M=d,m=new Set([ll,ol,al]),g=new Set([ei,pi,Ps,Jr,il,rl]),b=new Uint32Array(4),D=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,w=null,p=[],S=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,H=!1,Y=null,k=null,X=null,$=null;this._outputColorSpace=Un;let ne=0,W=0,re=null,K=-1,te=null,ye=new yt,xe=new yt,Ze=null,oe=new Oe(0),B=0,Pe=t.width,Ce=t.height,Re=1,qe=null,qt=null,Ve=new yt(0,0,Pe,Ce),pt=new yt(0,0,Pe,Ce),Lt=!1,vt=new Ar,ht=new Uo,it=!1,Kt=!1,We=new ot,It=new z,Dt=new yt,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function tn(){return re===null?Re:1}let G=n;function Gt(y,U){return t.getContext(y,U)}let xt,Bt,be,Et,je,Je,R,_,q,ve,ue,we,Te,A,L,Q,le,E,T,Z,he,ce,de;try{let y={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",_e,!1),G===null){let U="webgl2";if(G=Gt(U,y),G===null)throw Gt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(y){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),ct("WebGLRenderer: "+y.message),y}function Le(){xt=new fv(G),xt.init(),he=new Zx(G,xt),Bt=new tv(G,xt,e,he),be=new Xx(G,xt),Bt.reversedDepthBuffer&&h&&be.buffers.depth.setReversed(!0),k=G.createFramebuffer(),X=G.createFramebuffer(),$=G.createFramebuffer(),Et=new mv(G),je=new Lx,Je=new Yx(G,xt,be,je,Bt,he,Et),R=new uv(N),_=new pm(G),ce=new Qg(G,_),q=new dv(G,_,Et,ce),ve=new vv(G,q,_,ce,Et),E=new gv(G,Bt,Je),L=new nv(je),ue=new Px(N,R,xt,Bt,ce,L),we=new jx(N,je),Te=new Nx,A=new kx(xt),le=new jg(N,R,be,ve,v,l),Q=new qx(N,ve,Bt),de=new Qx(G,Et,Bt,be),T=new ev(G,xt,Et),Z=new pv(G,xt,Et),Et.programs=ue.programs,N.capabilities=Bt,N.extensions=xt,N.properties=je,N.renderLists=Te,N.shadowMap=Q,N.state=be,N.info=Et}M!==ei&&(F=new _v(M,t.width,t.height,o,r,s));let ie=new Wh(N,G);this.xr=ie,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let y=xt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=xt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Re},this.setPixelRatio=function(y){y===void 0||y===Re||(Re=y,this.setSize(Pe,Ce,!1))},this.getSize=function(y){return y.set(Pe,Ce)},this.setSize=function(y,U,j=!0){if(ie.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}Pe=y,Ce=U,t.width=Math.floor(y*Re),t.height=Math.floor(U*Re),j===!0&&(t.style.width=y+"px",t.style.height=U+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,y,U)},this.getDrawingBufferSize=function(y){return y.set(Pe*Re,Ce*Re).floor()},this.setDrawingBufferSize=function(y,U,j){Pe=y,Ce=U,Re=j,t.width=Math.floor(y*j),t.height=Math.floor(U*j),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,y,U)},this.setEffects=function(y){if(M===ei){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let U=0;U<y.length;U++)if(y[U].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ye)},this.getViewport=function(y){return y.copy(Ve)},this.setViewport=function(y,U,j,V){y.isVector4?Ve.set(y.x,y.y,y.z,y.w):Ve.set(y,U,j,V),be.viewport(ye.copy(Ve).multiplyScalar(tn()).round())},this.getScissor=function(y){return y.copy(pt)},this.setScissor=function(y,U,j,V){y.isVector4?pt.set(y.x,y.y,y.z,y.w):pt.set(y,U,j,V),be.scissor(xe.copy(pt).multiplyScalar(tn()).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(y){be.setScissorTest(Lt=y)},this.setOpaqueSort=function(y){qe=y},this.setTransparentSort=function(y){qt=y},this.getClearColor=function(y){return y.copy(le.getClearColor())},this.setClearColor=function(){le.setClearColor(...arguments)},this.getClearAlpha=function(){return le.getClearAlpha()},this.setClearAlpha=function(){le.setClearAlpha(...arguments)},this.clear=function(y=!0,U=!0,j=!0){let V=0;if(y){let J=!1;if(re!==null){let Ae=re.texture.format;J=m.has(Ae)}if(J){let Ae=re.texture.type,Fe=g.has(Ae),Ee=le.getClearColor(),De=le.getClearAlpha(),Ke=Ee.r,at=Ee.g,Rt=Ee.b;Fe?(b[0]=Ke,b[1]=at,b[2]=Rt,b[3]=De,G.clearBufferuiv(G.COLOR,0,b)):(D[0]=Ke,D[1]=at,D[2]=Rt,D[3]=De,G.clearBufferiv(G.COLOR,0,D))}else V|=G.COLOR_BUFFER_BIT}U&&(V|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(V|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&G.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),Y=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),F!==null&&F.dispose(),le.dispose(),Te.dispose(),A.dispose(),Je.dispose(),je.dispose(),R.dispose(),ve.dispose(),q.dispose(),ce.dispose(),de.dispose(),ue.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Hs),ie.removeEventListener("sessionend",ns),$n.stop()};function Ge(y){y.preventDefault(),Mh("WebGLRenderer: Context Lost."),H=!0}function ge(){Mh("WebGLRenderer: Context Restored."),H=!1;let y=Et.autoReset,U=Q.enabled,j=Q.autoUpdate,V=Q.needsUpdate,J=Q.type;Le(),Et.autoReset=y,Q.enabled=U,Q.autoUpdate=j,Q.needsUpdate=V,Q.type=J}function _e(y){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function He(y){let U=y.target;U.removeEventListener("dispose",He),_t(U)}function _t(y){nn(y),je.remove(y)}function nn(y){let U=je.get(y).programs;U!==void 0&&(U.forEach(function(j){ue.releaseProgram(j)}),(y.isShaderMaterial||y.isNodeMaterial)&&ue.releaseShaderCache(y))}this.renderBufferDirect=function(y,U,j,V,J,Ae){U===null&&(U=Vt);let Fe=J.isMesh&&J.matrixWorld.determinantAffine()<0,Ee=Xs(y,U,j,V,J);be.setMaterial(V,Fe);let De=j.index,Ke=1;if(V.wireframe===!0){if(De=q.getWireframeAttribute(j),De===void 0)return;Ke=2}let at=j.drawRange,Rt=j.attributes.position,pe=at.start*Ke,gt=(at.start+at.count)*Ke;Ae!==null&&(pe=Math.max(pe,Ae.start*Ke),gt=Math.min(gt,(Ae.start+Ae.count)*Ke)),De!==null?(pe=Math.max(pe,0),gt=Math.min(gt,De.count)):Rt!=null&&(pe=Math.max(pe,0),gt=Math.min(gt,Rt.count));let bt=gt-pe;if(bt<0||bt===1/0)return;ce.setup(J,V,Ee,j,De);let Nt,Xt=T;if(De!==null&&(Nt=_.get(De),Xt=Z,Xt.setIndex(Nt)),J.isMesh)V.wireframe===!0?(be.setLineWidth(V.wireframeLinewidth*tn()),Xt.setMode(G.LINES)):Xt.setMode(G.TRIANGLES);else if(J.isLine){let Dn=V.linewidth;Dn===void 0&&(Dn=1),be.setLineWidth(Dn*tn()),J.isLineSegments?Xt.setMode(G.LINES):J.isLineLoop?Xt.setMode(G.LINE_LOOP):Xt.setMode(G.LINE_STRIP)}else J.isPoints?Xt.setMode(G.POINTS):J.isSprite&&Xt.setMode(G.TRIANGLES);if(J.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))Xt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Dn=J._multiDrawStarts,Se=J._multiDrawCounts,Nn=J._multiDrawCount,Ft=De?_.get(De).bytesPerElement:1,ir=je.get(V).currentProgram.getUniforms();for(let Mn=0;Mn<Nn;Mn++)ir.setValue(G,"_gl_DrawID",Mn),Xt.render(Dn[Mn]/Ft,Se[Mn])}else if(J.isInstancedMesh)Xt.renderInstances(pe,bt,J.count);else if(j.isInstancedBufferGeometry){let Dn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Se=Math.min(j.instanceCount,Dn);Xt.renderInstances(pe,bt,Se)}else Xt.render(pe,bt)};function Fr(y,U,j,V){Y!==null&&y.isNodeMaterial&&Y.setObject(V,y),it===!0&&L.setState(y,j,!1),y.transparent===!0&&y.side===An&&y.forceSinglePass===!1?(y.side=Vn,y.needsUpdate=!0,tr(y,U,V),y.side=Ki,y.needsUpdate=!0,tr(y,U,V),y.side=An):tr(y,U,V)}this.compile=function(y,U,j=null){j===null&&(j=y),Y!==null&&Y.renderStart(y,U,j),w=A.get(j),w.init(U),S.push(w),j.traverseVisible(function(J){J.isLight&&J.layers.test(U.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),y!==j&&y.traverseVisible(function(J){J.isLight&&J.layers.test(U.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),w.setupLights(),Y!==null&&Y.updateLights(w.state.lightsArray),Kt=this.localClippingEnabled,it=L.init(this.clippingPlanes,Kt),it===!0&&L.setGlobalState(this.clippingPlanes,U),Y!==null&&Q.render(w.state.shadowsArray,j,U);let V=new Set;return y.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Ae=J.material;if(Ae)if(Array.isArray(Ae))for(let Fe=0;Fe<Ae.length;Fe++){let Ee=Ae[Fe];Fr(Ee,j,U,J),V.add(Ee)}else Fr(Ae,j,U,J),V.add(Ae)}),w=S.pop(),Y!==null&&Y.renderEnd(),V},this.compileAsync=function(y,U,j=null){let V=this.compile(y,U,j);return new Promise(J=>{function Ae(){if(V.forEach(function(Fe){let De=je.get(Fe).currentProgram;(De===void 0||De.isReady())&&V.delete(Fe)}),V.size===0){J(y);return}setTimeout(Ae,10)}xt.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let qa=null;function Ti(y){qa&&qa(y)}function Hs(){$n.stop()}function ns(){$n.start()}let $n=new fd;$n.setAnimationLoop(Ti),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(y){qa=y,ie.setAnimationLoop(y),y===null?$n.stop():$n.start()},ie.addEventListener("sessionstart",Hs),ie.addEventListener("sessionend",ns),this.render=function(y,U){if(U!==void 0&&U.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;Y!==null&&Y.renderStart(y,U);let j=ie.enabled===!0&&ie.isPresenting===!0,V=F!==null&&(re===null||j)&&F.begin(N,re);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(U),U=ie.getCamera()),y.isScene===!0&&y.onBeforeRender(N,y,U,re),w=A.get(y,S.length),w.init(U),w.state.textureUnits=Je.getTextureUnits(),S.push(w),We.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ht.setFromArrayCamera(U):vt.setFromProjectionMatrix(We,yi,U.reversedDepth),Kt=this.localClippingEnabled,it=L.init(this.clippingPlanes,Kt),P=Te.get(y,p.length),P.init(),p.push(P),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Fe=N.xr.getDepthSensingMesh();Fe!==null&&vn(Fe,U,-1/0,N.sortObjects)}vn(y,U,0,N.sortObjects),P.finish(),Y!==null&&Y.updateLights(w.state.lightsArray),N.sortObjects===!0&&P.sort(qe,qt),rt=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,rt&&le.addToRenderList(P,y),this.info.autoReset===!0&&this.info.reset(),it===!0&&L.beginShadows();let J=w.state.shadowsArray;if(Q.render(J,y,U),it===!0&&L.endShadows(),(V&&F.hasRenderPass())===!1){let Fe=P.opaque,Ee=P.transmissive;if(w.setupLights(),U.isArrayCamera){let De=U.cameras;if(Ee.length>0)for(let Ke=0,at=De.length;Ke<at;Ke++){let Rt=De[Ke];ki(Fe,Ee,y,Rt)}rt&&le.render(y);for(let Ke=0,at=De.length;Ke<at;Ke++){let Rt=De[Ke];hc(P,y,Rt,Rt.viewport)}}else Ee.length>0&&ki(Fe,Ee,y,U),rt&&le.render(y),hc(P,y,U)}re!==null&&W===0&&(Je.updateMultisampleRenderTarget(re),Je.updateRenderTargetMipmap(re)),V&&F.end(N),y.isScene===!0&&y.onAfterRender(N,y,U),ce.resetDefaultState(),K=-1,te=null,S.pop(),S.length>0?(w=S[S.length-1],Je.setTextureUnits(w.state.textureUnits),it===!0&&L.setGlobalState(N.clippingPlanes,w.state.camera)):w=null,p.pop(),p.length>0?P=p[p.length-1]:P=null,Y!==null&&Y.renderEnd()};function vn(y,U,j,V){if(y.visible===!1)return;if(y.layers.test(U.layers)){if(y.isGroup)j=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(U);else if(y.isLight)w.pushLight(y),y.castShadow&&w.pushShadow(y);else if(y.isSprite){let Fe=U.isArrayCamera?ht:vt;if(!y.frustumCulled||y.intersectsFrustum(Fe)){V&&Dt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(We);let Ee=ve.update(y),De=y.material;De.visible&&P.push(y,Ee,De,j,Dt.z,null,U)}}else if(y.isMesh||y.isLine||y.isPoints){let Fe=U.isArrayCamera?ht:vt;if(!y.frustumCulled||y.intersectsFrustum(Fe)){let Ee=ve.update(y),De=y.material;if(V&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Dt.copy(y.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Dt.copy(Ee.boundingSphere.center)),Dt.applyMatrix4(y.matrixWorld).applyMatrix4(We)),Array.isArray(De)){let Ke=Ee.groups;for(let at=0,Rt=Ke.length;at<Rt;at++){let pe=Ke[at],gt=De[pe.materialIndex];gt&&gt.visible&&P.push(y,Ee,gt,j,Dt.z,pe,U)}}else De.visible&&P.push(y,Ee,De,j,Dt.z,null,U)}}}let Ae=y.children;for(let Fe=0,Ee=Ae.length;Fe<Ee;Fe++)vn(Ae[Fe],U,j,V)}function hc(y,U,j,V){let{opaque:J,transmissive:Ae,transparent:Fe}=y;w.setupLightsView(j),it===!0&&L.setGlobalState(N.clippingPlanes,j),V&&be.viewport(ye.copy(V)),J.length>0&&Yn(J,U,j),Ae.length>0&&Yn(Ae,U,j),Fe.length>0&&Yn(Fe,U,j),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function ki(y,U,j,V){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){let pe=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new _n(1,1,{generateMipmaps:!0,type:pe?Gn:ei,minFilter:di,samples:Math.max(4,Bt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ot.workingColorSpace})}let Ae=w.state.transmissionRenderTarget[V.id],Fe=V.viewport||ye;Ae.setSize(Fe.z*N.transmissionResolutionScale,Fe.w*N.transmissionResolutionScale);let Ee=N.getRenderTarget(),De=N.getActiveCubeFace(),Ke=N.getActiveMipmapLevel();N.setRenderTarget(Ae),N.getClearColor(oe),B=N.getClearAlpha(),B<1&&N.setClearColor(16777215,.5),N.clear(),rt&&le.render(j);let at=N.toneMapping;N.toneMapping=Si;let Rt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),it===!0&&L.setGlobalState(N.clippingPlanes,V),Yn(y,j,V),Je.updateMultisampleRenderTarget(Ae),Je.updateRenderTargetMipmap(Ae),xt.has("WEBGL_multisampled_render_to_texture")===!1){let pe=!1;for(let gt=0,bt=U.length;gt<bt;gt++){let Nt=U[gt],{object:Xt,geometry:Dn,material:Se,group:Nn}=Nt;if(Se.side===An&&Xt.layers.test(V.layers)){let Ft=Se.side;Se.side=Vn,Se.needsUpdate=!0,Ws(Xt,j,V,Dn,Se,Nn),Se.side=Ft,Se.needsUpdate=!0,pe=!0}}pe===!0&&(Je.updateMultisampleRenderTarget(Ae),Je.updateRenderTargetMipmap(Ae))}N.setRenderTarget(Ee,De,Ke),N.setClearColor(oe,B),Rt!==void 0&&(V.viewport=Rt),N.toneMapping=at}function Yn(y,U,j){let V=U.isScene===!0?U.overrideMaterial:null;for(let J=0,Ae=y.length;J<Ae;J++){let Fe=y[J],{object:Ee,geometry:De,group:Ke}=Fe,at=Fe.material;at.allowOverride===!0&&V!==null&&(at=V),Ee.layers.test(j.layers)&&Ws(Ee,U,j,De,at,Ke)}}function Ws(y,U,j,V,J,Ae){Y!==null&&J.isNodeMaterial&&Y.setObject(y,J),y.onBeforeRender(N,U,j,V,J,Ae),y.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),J.onBeforeRender(N,U,j,V,y,Ae),J.transparent===!0&&J.side===An&&J.forceSinglePass===!1?(J.side=Vn,J.needsUpdate=!0,N.renderBufferDirect(j,U,V,J,y,Ae),J.side=Ki,J.needsUpdate=!0,N.renderBufferDirect(j,U,V,J,y,Ae),J.side=An):N.renderBufferDirect(j,U,V,J,y,Ae),y.onAfterRender(N,U,j,V,J,Ae)}function qs(y){let U=0;for(let j of y)j.texture!==null&&U++;return U}function tr(y,U,j){U.isScene!==!0&&(U=Vt);let V=je.get(y),J=w.state.lights,Ae=w.state.shadowsArray,Fe=J.state.version,Ee=ue.getParameters(y,J.state,Ae,U,j,w.state.lightProbeGridArray),De=ue.getProgramCacheKey(Ee),Ke=V.programs;V.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let at=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;V.envMap=R.get(y.envMap||V.environment,at),V.envMapRotation=V.environment!==null&&y.envMap===null?U.environmentRotation:y.envMapRotation,Ke===void 0&&(y.addEventListener("dispose",He),Ke=new Map,V.programs=Ke,V.programVariants=new Map);let Rt=Ke.get(De);if(Rt!==void 0){if(V.currentProgram===Rt&&V.lightsStateVersion===Fe)return ae(y,Ee),Rt}else Ee.uniforms=ue.getUniforms(y),Y!==null&&y.isNodeMaterial&&Y.build(y,j,Ee),y.onBeforeCompile(Ee,N),Rt=ue.acquireProgram(Ee,De),Ke.set(De,Rt),V.uniforms=Ee.uniforms;let pe=V.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(pe.clippingPlanes=L.uniform),ae(y,Ee),V.needsLights=tt(y),V.lightsStateVersion=Fe,V.needsLights&&(pe.ambientLightColor.value=J.state.ambient,pe.sunLights.value=J.state.sun,pe.sunLightShadows.value=J.state.sunShadow,pe.directionalLights.value=J.state.directional,pe.directionalLightShadows.value=J.state.directionalShadow,pe.spotLights.value=J.state.spot,pe.spotLightShadows.value=J.state.spotShadow,pe.rectAreaLights.value=J.state.rectArea,pe.ltc_1.value=J.state.rectAreaLTC1,pe.ltc_2.value=J.state.rectAreaLTC2,pe.pointLights.value=J.state.point,pe.pointLightShadows.value=J.state.pointShadow,pe.hemisphereLights.value=J.state.hemi,pe.sunShadowMatrix.value=J.state.sunShadowMatrix,pe.sunShadowCascade.value=J.state.sunShadowCascade,pe.directionalShadowMatrix.value=J.state.directionalShadowMatrix,pe.spotLightMatrix.value=J.state.spotLightMatrix,pe.spotLightMap.value=J.state.spotLightMap,pe.pointShadowMatrix.value=J.state.pointShadowMatrix),V.numLightProbeGrids=qs(w.state.lightProbeGridArray),V.currentProgram=Rt,V.uniformsList=null,Rt}function fu(y,U,j,V,J){let Ae=je.get(y),Fe=Ae.currentProgram.id+","+V+","+J,Ee=Ae.programVariants.get(Fe);return Ee===void 0?(Ee=tr(y,U,j),Ae.programVariants.set(Fe,Ee)):(Ae.currentProgram=Ee,Ae.uniformsList=null,Ae.outputColorSpace=V,Ae.toneMapping=J),Ee}function nr(y){if(y.uniformsList===null){let U=y.currentProgram.getUniforms();y.uniformsList=Ds.seqWithValue(U.seq,y.uniforms)}return y.uniformsList}function ae(y,U){let j=je.get(y);j.outputColorSpace=U.outputColorSpace,j.batching=U.batching,j.batchingColor=U.batchingColor,j.instancing=U.instancing,j.instancingColor=U.instancingColor,j.instancingMorph=U.instancingMorph,j.skinning=U.skinning,j.morphTargets=U.morphTargets,j.morphNormals=U.morphNormals,j.morphColors=U.morphColors,j.morphTargetsCount=U.morphTargetsCount,j.numClippingPlanes=U.numClippingPlanes,j.numIntersection=U.numClipIntersection,j.vertexAlphas=U.vertexAlphas,j.vertexTangents=U.vertexTangents,j.toneMapping=U.toneMapping}function Xs(y,U,j,V,J){U.isScene!==!0&&(U=Vt),Je.resetTextureUnits();let Ae=U.fog,Fe=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,Ee=re===null?N.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Ot.workingColorSpace,De=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ke=R.get(V.envMap||Fe,De),at=V.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Rt=!!j.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),pe=!!j.morphAttributes.position,gt=!!j.morphAttributes.normal,bt=!!j.morphAttributes.color,Nt=Si;V.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Nt=N.toneMapping);let Xt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Dn=Xt!==void 0?Xt.length:0,Se=je.get(V),Nn=w.state.lights;if(it===!0&&(Kt===!0||y!==te)){let rn=y===te&&V.id===K;L.setState(V,y,rn)}let Ft=!1,ir=!1;V.version===Se.__version?Se.needsLights&&Se.lightsStateVersion!==Nn.state.version||J.isBatchedMesh&&Se.batching===!1||!J.isBatchedMesh&&Se.batching===!0||J.isBatchedMesh&&Se.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Se.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Se.instancing===!1||!J.isInstancedMesh&&Se.instancing===!0||J.isSkinnedMesh&&Se.skinning===!1||!J.isSkinnedMesh&&Se.skinning===!0||J.isInstancedMesh&&Se.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Se.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Se.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Se.instancingMorph===!1&&J.morphTexture!==null||Se.envMap!==Ke||V.fog===!0&&Se.fog!==Ae||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==L.numPlanes||Se.numIntersection!==L.numIntersection)||Se.vertexAlphas!==at||Se.vertexTangents!==Rt||Se.morphTargets!==pe||Se.morphNormals!==gt||Se.morphColors!==bt||Se.morphTargetsCount!==Dn||Se.numLightProbeGrids!==qs(w.state.lightProbeGridArray)?Ft=!0:(Se.outputColorSpace!==Ee||Se.toneMapping!==Nt)&&(ir=!0):(Ft=!0,Se.__version=V.version);let Mn=Se.currentProgram;(Ft===!0||ir===!0)&&(Mn=ir===!0?fu(V,U,J,Ee,Nt):tr(V,U,J),Y&&V.isNodeMaterial&&Y.onUpdateProgram(V,Mn,Se));let rr=!1,Vi=!1,Ai=!1,ut=Mn.getUniforms(),bn=Se.uniforms;if(be.useProgram(Mn.program)&&(rr=!0,Vi=!0,Ai=!0),V.id!==K&&(K=V.id,Vi=!0),rr||te!==y){be.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ut.setValue(G,"projectionMatrix",y.projectionMatrix),ut.setValue(G,"viewMatrix",y.matrixWorldInverse);let xn=ut.map.cameraPosition;xn!==void 0&&xn.setValue(G,It.setFromMatrixPosition(y.matrixWorld)),Bt.logarithmicDepthBuffer&&ut.setValue(G,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ut.setValue(G,"isOrthographic",y.isOrthographicCamera===!0),te!==y&&(te=y,Vi=!0,Ai=!0)}if(Se.needsLights&&(Nn.state.sunShadowMap.length>0&&ut.setValue(G,"sunShadowMap",Nn.state.sunShadowMap,Je),Nn.state.directionalShadowMap.length>0&&ut.setValue(G,"directionalShadowMap",Nn.state.directionalShadowMap,Je),Nn.state.spotShadowMap.length>0&&ut.setValue(G,"spotShadowMap",Nn.state.spotShadowMap,Je),Nn.state.pointShadowMap.length>0&&ut.setValue(G,"pointShadowMap",Nn.state.pointShadowMap,Je)),J.isSkinnedMesh){ut.setOptional(G,J,"bindMatrix"),ut.setOptional(G,J,"bindMatrixInverse");let rn=J.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),ut.setValue(G,"boneTexture",rn.boneTexture,Je))}J.isBatchedMesh&&(ut.setOptional(G,J,"batchingTexture"),ut.setValue(G,"batchingTexture",J._matricesTexture,Je),ut.setOptional(G,J,"batchingIdTexture"),ut.setValue(G,"batchingIdTexture",J._indirectTexture,Je),ut.setOptional(G,J,"batchingColorTexture"),J._colorsTexture!==null&&ut.setValue(G,"batchingColorTexture",J._colorsTexture,Je));let Zn=j.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&E.update(J,j,Mn),(Vi||Se.receiveShadow!==J.receiveShadow)&&(Se.receiveShadow=J.receiveShadow,ut.setValue(G,"receiveShadow",J.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(bn.envMapIntensity.value=U.environmentIntensity),bn.dfgLUT!==void 0&&(bn.dfgLUT.value=t1()),Vi){if(ut.setValue(G,"toneMappingExposure",N.toneMappingExposure),Se.needsLights&&Mt(bn,Ai),Ae&&V.fog===!0&&we.refreshFogUniforms(bn,Ae),we.refreshMaterialUniforms(bn,V,Re,Ce,w.state.transmissionRenderTarget[y.id]),Se.needsLights&&Se.numLightProbeGrids>0){let rn=I,xn=0;for(let ii of w.state.lightProbeGridArray)ii.texture!==null&&(rn.textures[xn]=ii.texture,rn.min[xn]=ii.boundingBox.min,rn.max[xn]=ii.boundingBox.max,rn.resolution[xn]=ii.resolution,rn.intensity[xn]=ii.intensity,xn++);for(let ii in rn)rn[ii].length=xn;bn.probesSH.value=rn.textures,bn.probesMin.value=rn.min,bn.probesMax.value=rn.max,bn.probesResolution.value=rn.resolution,bn.probesIntensity.value=rn.intensity}Ds.upload(G,nr(Se),bn,Je)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ds.upload(G,nr(Se),bn,Je),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ut.setValue(G,"center",J.center),ut.setValue(G,"modelViewMatrix",J.modelViewMatrix),ut.setValue(G,"normalMatrix",J.normalMatrix),ut.setValue(G,"modelMatrix",J.matrixWorld),V.uniformsGroups!==void 0){let rn=V.uniformsGroups;for(let xn=0,ii=rn.length;xn<ii;xn++){let Ys=rn[xn];de.update(Ys,Mn),de.bind(Ys,Mn)}}return Mn}function Mt(y,U){y.ambientLightColor.needsUpdate=U,y.sunLights.needsUpdate=U,y.sunLightShadows.needsUpdate=U,y.directionalLights.needsUpdate=U,y.directionalLightShadows.needsUpdate=U,y.pointLights.needsUpdate=U,y.pointLightShadows.needsUpdate=U,y.spotLights.needsUpdate=U,y.spotLightShadows.needsUpdate=U,y.rectAreaLights.needsUpdate=U,y.hemisphereLights.needsUpdate=U}function tt(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(y,U,j){let V=je.get(y);V.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),je.get(y.texture).__webglTexture=U,je.get(y.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:j,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,U){let j=je.get(y);j.__webglFramebuffer=U,j.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(y,U=0,j=0){re=y,ne=U,W=j;let V=null,J=!1,Ae=!1;if(y){let Ee=je.get(y);if(Ee.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(G.FRAMEBUFFER,Ee.__webglFramebuffer),ye.copy(y.viewport),xe.copy(y.scissor),Ze=y.scissorTest,be.viewport(ye),be.scissor(xe),be.setScissorTest(Ze),K=-1;return}else if(Ee.__webglFramebuffer===void 0)Je.setupRenderTarget(y);else if(Ee.__hasExternalTextures)Je.rebindTextures(y,je.get(y.texture).__webglTexture,je.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let at=y.depthTexture;if(Ee.__boundDepthTexture!==at){if(at!==null&&je.has(at)&&(y.width!==at.image.width||y.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(y)}}let De=y.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Ae=!0);let Ke=je.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ke[U])?V=Ke[U][j]:V=Ke[U],J=!0):y.samples>0&&Je.useMultisampledRTT(y)===!1?V=je.get(y).__webglMultisampledFramebuffer:Array.isArray(Ke)?V=Ke[j]:V=Ke,ye.copy(y.viewport),xe.copy(y.scissor),Ze=y.scissorTest}else ye.copy(Ve).multiplyScalar(Re).round(),xe.copy(pt).multiplyScalar(Re).round(),Ze=Lt;if(j!==0&&(V=k),be.bindFramebuffer(G.FRAMEBUFFER,V)&&be.drawBuffers(y,V),be.viewport(ye),be.scissor(xe),be.setScissorTest(Ze),J){let Ee=je.get(y.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ee.__webglTexture,j)}else if(Ae){let Ee=U;for(let De=0;De<y.textures.length;De++){let Ke=je.get(y.textures[De]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+De,Ke.__webglTexture,j,Ee)}}else if(y!==null&&j!==0){let Ee=je.get(y.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ee.__webglTexture,j)}K=-1};function $e(y){let U=je.get(y);return(U.__readFormat!==y.format||U.__readType!==y.type)&&(U.__readFormat=y.format,U.__readType=y.type,U.__formatReadable=Bt.textureFormatReadable(y.format),U.__typeReadable=Bt.textureTypeReadable(y.type)),U}this.readRenderTargetPixels=function(y,U,j,V,J,Ae,Fe,Ee=0){if(!(y&&y.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=je.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Fe!==void 0&&(De=De[Fe]),Array.isArray(De)&&(De=De[0]),De){let Ke=be.getBoundFramebuffer(G.READ_FRAMEBUFFER);be.bindFramebuffer(G.READ_FRAMEBUFFER,De);try{let at=y.textures[Ee],Rt=at.format,pe=at.type;y.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ee);let gt=$e(at);if(gt.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(gt.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=y.width-V&&j>=0&&j<=y.height-J&&G.readPixels(U,j,V,J,he.convert(Rt),he.convert(pe),Ae)}finally{be.bindFramebuffer(G.READ_FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(y,U,j,V,J,Ae,Fe,Ee=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=je.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Fe!==void 0&&(De=De[Fe]),Array.isArray(De)&&(De=De[0]),De)if(U>=0&&U<=y.width-V&&j>=0&&j<=y.height-J){let Ke=be.getBoundFramebuffer(G.READ_FRAMEBUFFER);be.bindFramebuffer(G.READ_FRAMEBUFFER,De);let at=y.textures[Ee],Rt=at.format,pe=at.type;y.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ee);let gt=$e(at);if(gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,bt),G.bufferData(G.PIXEL_PACK_BUFFER,Ae.byteLength,G.STREAM_READ),G.readPixels(U,j,V,J,he.convert(Rt),he.convert(pe),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),be.bindFramebuffer(G.READ_FRAMEBUFFER,Ke);let Nt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await zf(G,Nt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,bt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ae),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(bt),G.deleteSync(Nt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,U=null,j=0){let V=Math.pow(2,-j),J=Math.floor(y.image.width*V),Ae=Math.floor(y.image.height*V),Fe=U!==null?U.x:0,Ee=U!==null?U.y:0;Je.setTexture2D(y,0),be.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,j,0,0,Fe,Ee,J,Ae),be.unbindTexture()},this.copyTextureToTexture=function(y,U,j=null,V=null,J=0,Ae=0){let Fe,Ee,De,Ke,at,Rt,pe,gt,bt,Nt=y.isCompressedTexture?y.mipmaps[Ae]:y.image;if(j!==null)Fe=j.max.x-j.min.x,Ee=j.max.y-j.min.y,De=j.isBox3?j.max.z-j.min.z:1,Ke=j.min.x,at=j.min.y,Rt=j.isBox3?j.min.z:0;else{let ut=Math.pow(2,-J);Fe=Math.floor(y.width*ut),Ee=Math.floor(y.height*ut),y.isDataArrayTexture?De=Nt.depth:y.isData3DTexture?De=Math.floor(Nt.depth*ut):De=1,Ke=0,at=0,Rt=0}V!==null?(pe=V.x,gt=V.y,bt=V.z):(pe=0,gt=0,bt=0);let Xt=he.convert(U.format),Dn=he.convert(U.type),Se;U.isData3DTexture?(Je.setTexture3D(U,0),Se=G.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Je.setTexture2DArray(U,0),Se=G.TEXTURE_2D_ARRAY):(Je.setTexture2D(U,0),Se=G.TEXTURE_2D),be.activeTexture(G.TEXTURE0),be.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,U.flipY),be.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),be.pixelStorei(G.UNPACK_ALIGNMENT,U.unpackAlignment);let Nn=be.getParameter(G.UNPACK_ROW_LENGTH),Ft=be.getParameter(G.UNPACK_IMAGE_HEIGHT),ir=be.getParameter(G.UNPACK_SKIP_PIXELS),Mn=be.getParameter(G.UNPACK_SKIP_ROWS),rr=be.getParameter(G.UNPACK_SKIP_IMAGES);be.pixelStorei(G.UNPACK_ROW_LENGTH,Nt.width),be.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Nt.height),be.pixelStorei(G.UNPACK_SKIP_PIXELS,Ke),be.pixelStorei(G.UNPACK_SKIP_ROWS,at),be.pixelStorei(G.UNPACK_SKIP_IMAGES,Rt);let Vi=y.isDataArrayTexture||y.isData3DTexture,Ai=U.isDataArrayTexture||U.isData3DTexture;if(y.isDepthTexture){let ut=je.get(y),bn=je.get(U),Zn=je.get(ut.__renderTarget),rn=je.get(bn.__renderTarget);be.bindFramebuffer(G.READ_FRAMEBUFFER,Zn.__webglFramebuffer),be.bindFramebuffer(G.DRAW_FRAMEBUFFER,rn.__webglFramebuffer);for(let xn=0;xn<De;xn++)Vi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,je.get(y).__webglTexture,J,Rt+xn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,je.get(U).__webglTexture,Ae,bt+xn)),G.blitFramebuffer(Ke,at,Ke+Fe,at+Ee,pe,gt,pe+Fe,gt+Ee,G.DEPTH_BUFFER_BIT,G.NEAREST);be.bindFramebuffer(G.READ_FRAMEBUFFER,null),be.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(J!==0||y.isRenderTargetTexture||je.has(y)){let ut=je.get(y),bn=je.get(U);be.bindFramebuffer(G.READ_FRAMEBUFFER,X),be.bindFramebuffer(G.DRAW_FRAMEBUFFER,$);for(let Zn=0;Zn<De;Zn++)Vi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ut.__webglTexture,J,Rt+Zn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ut.__webglTexture,J),Ai?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,bn.__webglTexture,Ae,bt+Zn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,bn.__webglTexture,Ae),J!==0?G.blitFramebuffer(Ke,at,Ke+Fe,at+Ee,pe,gt,pe+Fe,gt+Ee,G.COLOR_BUFFER_BIT,G.NEAREST):Ai?G.copyTexSubImage3D(Se,Ae,pe,gt,bt+Zn,Ke,at,Fe,Ee):G.copyTexSubImage2D(Se,Ae,pe,gt,Ke,at,Fe,Ee);be.bindFramebuffer(G.READ_FRAMEBUFFER,null),be.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Ai?y.isDataTexture||y.isData3DTexture?G.texSubImage3D(Se,Ae,pe,gt,bt,Fe,Ee,De,Xt,Dn,Nt.data):U.isCompressedArrayTexture?G.compressedTexSubImage3D(Se,Ae,pe,gt,bt,Nt.width,Nt.height,De,Xt,Nt.data):G.texSubImage3D(Se,Ae,pe,gt,bt,Fe,Ee,De,Xt,Dn,Nt):y.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ae,pe,gt,Fe,Ee,Xt,Dn,Nt.data):y.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ae,pe,gt,Nt.width,Nt.height,Xt,Nt.data):G.texSubImage2D(G.TEXTURE_2D,Ae,pe,gt,Fe,Ee,Xt,Dn,Nt);be.pixelStorei(G.UNPACK_ROW_LENGTH,Nn),be.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ft),be.pixelStorei(G.UNPACK_SKIP_PIXELS,ir),be.pixelStorei(G.UNPACK_SKIP_ROWS,Mn),be.pixelStorei(G.UNPACK_SKIP_IMAGES,rr),Ae===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&G.generateMipmap(Se),be.unbindTexture()},this.initRenderTarget=function(y){je.get(y).__webglFramebuffer===void 0&&Je.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Je.setTextureCube(y,0):y.isData3DTexture?Je.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Je.setTexture2DArray(y,0):Je.setTexture2D(y,0),be.unbindTexture()},this.resetState=function(){ne=0,W=0,re=null,be.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ot._getUnpackColorSpace()}};var mi=Uint8Array,Os=Uint16Array,n1=Int32Array,Sd=new mi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),wd=new mi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),i1=new mi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Td=function(i,e){for(var t=new Os(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new n1(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},Ad=Td(Sd,2),Ed=Ad.b,r1=Ad.r;Ed[28]=258,r1[258]=28;var Rd=Td(wd,0),s1=Rd.b,_b=Rd.r,Yh=new Os(32768);for(Jt=0;Jt<32768;++Jt)_r=(Jt&43690)>>1|(Jt&21845)<<1,_r=(_r&52428)>>2|(_r&13107)<<2,_r=(_r&61680)>>4|(_r&3855)<<4,Yh[Jt]=((_r&65280)>>8|(_r&255)<<8)>>1;var _r,Jt,Ua=(function(i,e,t){for(var n=i.length,r=0,s=new Os(e);r<n;++r)i[r]&&++s[i[r]-1];var a=new Os(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new Os(1<<e);var l=15-e;for(r=0;r<n;++r)if(i[r])for(var c=r<<4|i[r],u=e-i[r],f=a[i[r]-1]++<<u,h=f|(1<<u)-1;f<=h;++f)o[Yh[f]>>l]=c}else for(o=new Os(n),r=0;r<n;++r)i[r]&&(o[r]=Yh[a[i[r]-1]++]>>15-i[r]);return o}),za=new mi(288);for(Jt=0;Jt<144;++Jt)za[Jt]=8;var Jt;for(Jt=144;Jt<256;++Jt)za[Jt]=9;var Jt;for(Jt=256;Jt<280;++Jt)za[Jt]=7;var Jt;for(Jt=280;Jt<288;++Jt)za[Jt]=8;var Jt,Cd=new mi(32);for(Jt=0;Jt<32;++Jt)Cd[Jt]=5;var Jt;var a1=Ua(za,9,1);var o1=Ua(Cd,5,1),qh=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},Ui=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Xh=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},l1=function(i){return(i+7)/8|0},c1=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new mi(i.subarray(e,t))};var h1=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],zi=function(i,e,t){var n=new Error(e||h1[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,zi),!t)throw n;return n},u1=function(i,e,t,n){var r=i.length,s=n?n.length:0,a=r*8,o=!t,l=e.i,c=o||l!=2,u=e.f||0,f=e.p||0,h=e.b||0,d=e.l,v=e.d,M=e.m,m=e.n;if(!r||u&&!d)return o?new mi(0):t.subarray(0,e.b||0);o&&(t=new mi(r*3));var g=function(Ve){var pt=t.length;if(Ve>pt){var Lt=new mi(Math.max(pt*2,Ve));Lt.set(t),t=Lt}};do{if(!d){u=Ui(i,f,1);var b=Ui(i,f+1,3);if(f+=3,b)if(b==1)d=a1,v=o1,M=9,m=5;else if(b==2){var w=Ui(i,f,31)+257,p=Ui(i,f+10,15)+4,S=w+Ui(i,f+5,31)+1;f+=14;for(var F=new mi(S),N=new mi(19),H=0;H<p;++H)N[i1[H]]=Ui(i,f+H*3,7);f+=p*3;for(var Y=qh(N),k=(1<<Y)-1,X=Ua(N,Y,1),H=0;H<S;){var $=X[Ui(i,f,k)];f+=$&15;var D=$>>4;if(D<16)F[H++]=D;else{var ne=0,W=0;for(D==16?(W=3+Ui(i,f,3),f+=2,ne=F[H-1]):D==17?(W=3+Ui(i,f,7),f+=3):D==18&&(W=11+Ui(i,f,127),f+=7);W--;)F[H++]=ne}}var re=F.subarray(0,w),K=F.subarray(w);M=qh(re),m=qh(K),d=Ua(re,M,1),v=Ua(K,m,1)}else zi(1);else{var D=l1(f)+4,I=i[D-4]|i[D-3]<<8,P=D+I;if(P>r){l&&zi(0);break}c&&g(h+I),t.set(i.subarray(D,Math.min(P,D+t.length-h)),h),e.b=h+=I,e.p=f=P*8,e.f=u;continue}if(f>a){l&&zi(0);break}}c&&g(h+131072);for(var te=(1<<M)-1,ye=(1<<m)-1,xe=f;;xe=f){var ne=d[Xh(i,f)&te],Ze=ne>>4;if(f+=ne&15,f>a){l&&zi(0);break}if(ne||zi(2),Ze<256)t[h++]=Ze;else if(Ze==256){xe=f,d=null;break}else{var oe=Ze-254;if(Ze>264){var H=Ze-257,B=Sd[H];oe=Ui(i,f,(1<<B)-1)+Ed[H],f+=B}var Pe=v[Xh(i,f)&ye],Ce=Pe>>4;Pe||zi(3),f+=Pe&15;var K=s1[Ce];if(Ce>3){var B=wd[Ce];K+=Xh(i,f)&(1<<B)-1,f+=B}if(f>a){l&&zi(0);break}c&&g(h+131072);var Re=h+oe;if(h<K){var qe=s-K,qt=Math.min(K,Re);for(qe+h<0&&zi(3);h<qt;++h)t[h]=n[qe+h]}for(;h<Re;++h)t[h]=t[h-K]}}e.l=d,e.p=xe,e.b=h,e.f=u,d&&(u=1,e.m=M,e.d=v,e.n=m)}while(!u&&(c||h<t.length));return h!=t.length&&o?c1(t,0,h):t.subarray(0,h)};var f1=new mi(0);var d1=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&zi(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},p1=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function Oa(i,e){var t=d1(i),n=i.length-t-8,r=p1(i);return(n<0||r>n*1032)&&zi(6,"invalid gzip data"),u1(i.subarray(t,-8),{i:2},e&&e.out||new mi(r),e&&e.dictionary)}var m1=typeof TextDecoder<"u"&&new TextDecoder,g1=0;try{m1.decode(f1,{stream:!0}),g1=1}catch{}var v1=1/4096,ln=null,Pd=null,Qr=null,Zh=null,Yt={};async function Ld(i,e,t){let n=async(r,s)=>{let a=await fetch(i+r);if(!a.ok)throw new Error(r);let o=s?await a.arrayBuffer():await a.json();if(s&&r.endsWith(".gz")){let l=t(new Uint8Array(o));o=l.buffer.slice(l.byteOffset,l.byteOffset+l.byteLength)}return e?.(r),o};[ln,Pd,Qr,Zh]=await Promise.all([n("teile.json"),n(t?"teile.bin.gz":"teile.bin",1),n("clips.json"),n(t?"clips.bin.gz":"clips.bin",1)]),ln.knochen.forEach((r,s)=>Yt[r]=s);{let[r,s]=await Promise.all([n("frau.json"),n(t?"frau.bin.gz":"frau.bin",1)]);for(let c in r.teile)ln.teile[c]={...r.teile[c],D:s};let a=(c,u,f)=>Math.hypot(...[0,1,2].map(h=>c[Yt[u]][h]-c[Yt[f]][h])),o=c=>a(c,"LeftUpLeg","LeftLeg")+a(c,"LeftLeg","LeftFoot"),l=o(r.gelenk)/o(ln.gelenk);ln.frau={gelenk:r.gelenk,ende:r.ende,schritt:l,hub:r.gelenk[Yt.LeftToeBase][1]-ln.gelenk[Yt.LeftToeBase][1]*l}}for(let r of Object.values(Qr.c))r.Q=new Int16Array(Zh,r.q,r.n*Qr.k.length*4),r.X=new Int16Array(Zh,r.x,r.n*3),r.d=(r.n-1)/Qr.fps}var Id=i=>(e,t,n)=>new e(i.D||Pd,t,n),Oi={sh:{value:Array.from({length:9},()=>new z)},spiegel:{value:1},nass:{value:0},zeit:{value:0}},x1=`uniform float zeit;attribute vec4 fa;attribute vec4 pa;attribute vec2 uw;varying vec3 vR;varying vec4 vFa;flat varying vec4 vPa;varying vec2 vUw;varying float vAo;varying vec3 vNr;
#ifdef PELZ
attribute vec4 pz;attribute vec4 pd;varying vec2 vPz;
#endif
`,_1=`varying vec3 vR;varying vec4 vFa;flat varying vec4 vPa;varying vec2 vUw;varying float vAo;varying vec3 vNr;uniform vec3 pal[8];uniform sampler2D hautT;uniform sampler2D druckT;uniform vec2 druck;uniform vec3 auge;uniform vec2 blick;uniform float zeit;uniform vec3 sh[9];uniform float hautD;uniform vec3 iris;uniform float gold;uniform vec3 lampe;uniform vec3 lampF;uniform float eis;vec3 gId=vec3(0.);float gNah=0.;float gSt=0.;float gBu=0.;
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
`;function y1(i,e,t){Object.assign(i.uniforms,e),i.vertexShader=(t?`#define PELZ
`:"")+x1+i.vertexShader.replace("#include <begin_vertex>",`vR=position;vec3 transformed=vec3(position);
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
vFa=fa;vPa=pa;vUw=uw*`+v1.toFixed(9)+";vAo=pa.z/255.;"),i.fragmentShader=(t?`#define PELZ
`:"")+_1+i.fragmentShader.replace("#include <color_fragment>",`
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
`)}var M1=new Set;function eu(i,e){let t=new Fi({roughness:.8,metalness:0,envMapIntensity:1,side:Ki,specularIntensity:.8});e&&(t.transparent=!0,t.depthWrite=!1,t.polygonOffset=!0,t.polygonOffsetFactor=-1,t.polygonOffsetUnits=-2);let n={blick:{value:new Ye},pal:{value:i.pal},hautT:{value:i.haut},druckT:{value:i.druckT},druck:{value:new Ye(i.druck??-1,0)},auge:{value:i.auge||new z(.029,.8225,.13)},zeit:Oi.zeit,sh:Oi.sh,hautD:{value:0},iris:{value:i.iris||new Oe(.12,.055,.02)},gold:{value:i.gold||0},eis:{value:i.eis??1},lampe:{value:i.lampe||new z(6,3,1)},lampF:{value:i.lampF||new Oe(8,7.6,7)}};return t.onBeforeCompile=r=>y1(r,n,e),t.customProgramCacheKey=()=>e?"pelz":"stoff",t.userData.u=n,M1.add(t),t}function b1(i,e={}){let t=0,n=0;for(let g of i)t+=ln.teile[g].n,n+=ln.teile[g].f;let r=new Float32Array(t*3),s=new Int8Array(t*4),a=new Uint8Array(t*4),o=new Uint8Array(t*4),l=new Uint8Array(t*4),c=new Uint8Array(t*4),u=new Int16Array(t*2),f=t>65535?new Uint32Array(n*3):new Uint16Array(n*3),h=0,d=0,v=e.pelz&&new Int16Array(t*4),M=e.pelz&&new Uint8Array(t*4);for(let g of i){let b=ln.teile[g],D=Id(b);{let P=D(Int16Array,b.p,b.n*4);for(let w=0;w<b.n;w++)for(let p=0;p<3;p++)r[(h+w)*3+p]=P[w*4+p]*b.s}if(s.set(D(Int8Array,b.nr,b.n*4),h*4),a.set(D(Uint8Array,b.bi,b.n*4),h*4),o.set(D(Uint8Array,b.bg,b.n*4),h*4),l.set(D(Uint8Array,b.fa,b.n*4),h*4),c.set(D(Uint8Array,b.pa,b.n*4),h*4),u.set(D(Int16Array,b.uv,b.n*2),h*2),v&&(v.set(D(Int16Array,b.pz,b.n*4),h*4),M.set(D(Uint8Array,b.pd,b.n*4),h*4)),g.startsWith("kappe_"))for(let P=3*h;P<3*(h+b.n);P+=3)r[P+1]+=.005+.018*Ls.smoothstep(r[P+2],.055,.19);if(/^(kette_|panzer_)/.test(g))for(let P=3*h;P<3*(h+b.n);P+=3){let w=Ls.smoothstep(r[P+2],.015,.105);r[P+2]+=w*(g.startsWith("panzer")?.017:.013);let p=Ls.smoothstep(r[P+1],.6,.655);r[P+2]+=.027*p*Ls.smoothstep(r[P+2],0,.062),r[P]*=1.045+p*.06}let I=b.n<65536?D(Uint16Array,b.i,b.f*3):D(Uint32Array,b.i,b.f*3);for(let P=0;P<I.length;P++)f[d+P]=I[P]+h;h+=b.n,d+=I.length}let m=new Tn;if(m.setAttribute("position",new Ct(r,3)),m.setAttribute("normal",new Ct(s,4,!0)),m.setAttribute("skinIndex",new Ct(a,4)),m.setAttribute("skinWeight",new Ct(o,4,!0)),m.setAttribute("fa",new Ct(l,4,!0)),m.setAttribute("pa",new Ct(c,4)),m.setAttribute("uw",new Ct(u,2)),m.setIndex(new Ct(f,1)),v){let g=new Float32Array(t*4);for(let b=0;b<t*4;b++)g[b]=b%4===3?v[b]/32767:v[b]/32767*.06;m.setAttribute("pz",new Ct(g,4)),m.setAttribute("pd",new Ct(M,4,!0))}if(e.morph){let g=[],b=[];for(let D=0;D<6;D++){let I=new Float32Array(t*3),P=new Float32Array(t*3),w=0;for(let p of i){let S=ln.teile[p],F=Id(S);if(S.mo){let[N,H]=Object.values(S.mo)[D],Y=F(Int16Array,N,S.n*4),k=F(Int8Array,H,S.n*4);for(let X=0;X<S.n;X++)for(let $=0;$<3;$++)I[(w+X)*3+$]=Y[X*4+$]/32767*.06,P[(w+X)*3+$]=k[X*4+$]/127}w+=S.n}g.push(new Ct(I,3)),b.push(new Ct(P,3))}m.morphAttributes.position=g,m.morphAttributes.normal=b,m.morphTargetsRelative=!0}return m.boundingSphere=new jn(new z(0,.05,0),1.3),m}var Jh=new Map,Ba=(i,e)=>{let t=i.join()+JSON.stringify(e||0);return Jh.has(t)||Jh.set(t,b1(i,e)),Jh.get(t)};function S1(i=ln.gelenk){let e=ln.knochen.map((t,n)=>{let r=new As;r.name=t;let s=ln.eltern[n],a=i[n],o=s<0?[0,0,0]:i[s];return r.position.set(a[0]-o[0],a[1]-o[1],a[2]-o[2]),r});return e.forEach((t,n)=>{let r=ln.eltern[n];r>=0&&e[r].add(t)}),e}var Kh=new Map;function ts(i){let e=new ci,t=i.frau?ln.frau.gelenk:ln.gelenk,n=S1(t);e.add(n[0]),n[0].updateMatrixWorld(!0),Kh.has(t)||Kh.set(t,n.map(d=>d.matrixWorld.clone().invert()));let r=Kh.get(t),s=new pa(n,r),a=eu(i),o=[],l=(d,v,M=!0)=>{let m=new da(d,v);return m.bindMode="attached",m.bind(s,new ot),m.frustumCulled=!1,m.castShadow=M,m.receiveShadow=!0,e.add(m),o.push(m),m},c=null,u=[],f=d=>ln.teile[d+"_g"]?d+"_g":d;i.morph&&(c=l(Ba(["kopf_"+i.kopf],{morph:1}),a,!1),c.morphTargetInfluences=[0,0,0,0,0,0],u=[c,l(Ba(i.teile),a,!1)]);let h=l(Ba([f("kopf_"+i.kopf),...i.teile.map(f)]),a);if(i.pelze?.length){let d=eu(i,1),v=l(Ba(i.pelze,{pelz:1,morph:i.morph}),d,!1);c&&(v.morphTargetInfluences=c.morphTargetInfluences)}return e.scale.setScalar(i.groesse||1),{g:e,b:n,INV:r,nah:u,fern:h,schritt:i.frau?ln.frau.schritt:1,hub:i.frau?ln.frau.hub:0,kopf:c,sk:s,netze:o,mat:a,o:i,KI:Yt,basis:n.map(d=>d.position.clone())}}function Dd(i,e={}){let t=e.mat||eu({pal:e.pal||Array.from({length:8},()=>new Oe(1,1,1)),haut:e.haut,druckT:e.druckT,druck:-1,...e});e.lack&&(t.clearcoat=1,t.clearcoatRoughness=.03);let n=new kt(Ba([i]),t);return n.castShadow=n.receiveShadow=!0,n}var es=new an,Yl=new an,jr=new z;function Nd(i,e,t,n=1,r=!0){let s=Qr.c[e],a=Qr.k.length,o=t*Qr.fps;o=(o%(s.n-1)+(s.n-1))%(s.n-1);let l=Math.floor(o),c=o-l;for(let d=0;d<a;d++){let v=(l*a+d)*4,M=((l+1)*a+d)*4;es.set(s.Q[v],s.Q[v+1],s.Q[v+2],s.Q[v+3]).normalize(),Yl.set(s.Q[M],s.Q[M+1],s.Q[M+2],s.Q[M+3]).normalize(),es.slerp(Yl,c);let m=i.b[d].quaternion;n>=1?m.copy(es):m.slerp(es,n)}let u=s.X,f=8/32767;jr.set((u[l*3]*(1-c)+u[l*3+3]*c)*f,(u[l*3+1]*(1-c)+u[l*3+4]*c)*f,(u[l*3+2]*(1-c)+u[l*3+5]*c)*f),r||(jr.x=jr.z=0),jr.multiplyScalar(i.schritt),jr.y+=i.hub;let h=i.b[0].position;return n>=1?h.copy(jr):h.lerp(jr,n),s.d}var $h={};function Zl(i,e){if(!$h[i]){let t=new z(...ln.gelenk[Yt[i==="L"?"LeftHand":"RightHand"]]),n=o=>new z(...ln.gelenk[Yt[o+"."+i]]).sub(t),r=n("finger3-3").normalize(),s=n("finger1-3").multiplyScalar(i==="L"?-1:1),a=new z().crossVectors(s,r).normalize();$h[i]=new an().setFromRotationMatrix(new ot().makeBasis(s.crossVectors(r,a),r,a)).invert()}return e.multiply($h[i])}var Fd={faust:[.75,1,1,1,1],offen:[.05,.06,.06,.08,.1],locker:[.3,.35,.42,.5,.55],zeig:[.7,.02,1,1,1],hoernli:[.8,.03,1,1,.03],drei:[.9,.03,.03,.03,1],peace:[.9,.03,.03,1,1],griff:[.55,.72,.75,.78,.8],shaka:[0,1,1,1,.02],daumen:[-.15,1,1,1,1],latte:[.35,.55,.58,.6,.65]},Mb=Object.keys(Fd),jh={};function w1(i){if(jh[i])return jh[i];let e=l=>new z(...ln.gelenk[Yt[l]]),t=l=>new z(...ln.ende[Yt[l]]),n=e(i==="L"?"LeftHand":"RightHand"),r=e("finger2-1."+i).sub(n),s=e("finger5-1."+i).sub(n),a=new z().crossVectors(r,s).normalize();i==="L"&&a.negate();let o={};for(let l=1;l<6;l++)for(let c=1;c<4;c++){let u="finger"+l+"-"+c+"."+i,f=t(u).sub(e(u)).normalize(),h=new z().crossVectors(f,a).normalize();if(l===1){let d=r.clone().add(s).normalize();h.crossVectors(f,d.clone().addScaledVector(a,-.35)).normalize().negate()}o[l+"-"+c]=h}return jh[i]=o}function Pn(i,e,t,n=1){let r=typeof t=="string"?Fd[t]:t,s=w1(e);for(let a=1;a<6;a++)for(let o=1;o<4;o++){let l=i.b[Yt["finger"+a+"-"+o+"."+e]],c=r[a-1]*(a===1?[.5,.7,.8][o-1]:[1.35,1.75,1.15][o-1]);es.setFromAxisAngle(s[a+"-"+o],-c),a>1&&o===1&&(t==="peace"||t==="offen"||t==="drei")&&(Yl.setFromAxisAngle(new z(0,e==="L"?1:-1,0),(3-a)*.08),es.premultiply(Yl)),l.quaternion.slerp(es,n)}}var Qh={},bb=new z;function Dr(i,e,t=new z){if(!Qh[e]){let r=c=>new z(...ln.gelenk[Yt[c]]),s=r(e==="L"?"LeftHand":"RightHand"),a=r("finger2-1."+e).sub(s),o=r("finger5-1."+e).sub(s),l=new z().crossVectors(a,o).normalize();e==="L"&&l.negate(),Qh[e]=a.add(o).multiplyScalar(.5*.92).addScaledVector(l,-.03)}let n=i.b[Yt[e==="L"?"LeftHand":"RightHand"]];return n.updateWorldMatrix(!0,!1),t.copy(Qh[e]).applyMatrix4(n.matrixWorld)}var tu={value:[new Oe,new Oe,new Oe]},er={bild:{value:null},an:{value:0},groesse:{value:new Ye(1,1)}},Jl={value:Array.from({length:14},()=>new yt(0,0,0,0))},nu={value:new yt(.02,.025,.04,.018)},Kl={value:0},ka={value:1};function zd(i=512){let e=a=>{let o=new Float32Array(a*a);for(let l=0;l<a*a;l++)o[l]=Math.random();return(l,c)=>{l*=a,c*=a;let u=Math.floor(l),f=Math.floor(c),h=l-u,d=c-f;h=h*h*(3-2*h),d=d*d*(3-2*d);let v=(M,m)=>o[(M%a+a)%a+(m%a+a)%a*a];return(v(u,f)*(1-h)+v(u+1,f)*h)*(1-d)+(v(u,f+1)*(1-h)+v(u+1,f+1)*h)*d}},t=[4,8,16,32,64,128,256].map(e),n=new Uint8Array(i*i*4),r=(a,o,l,c)=>{let u=0,f=0;for(let h=l;h<c;h++){let d=.55**(h-l);u+=t[h](a,o)*d,f+=d}return u/f};for(let a=0;a<i;a++)for(let o=0;o<i;o++){let l=o/i,c=a/i,u=(a*i+o)*4;n[u]=255*r(l,c,4,7),n[u+1]=255*r(l,c,2,6);let f=Math.abs(r(l+.02*t[4](l,c),c,1,5)-.5)*2;n[u+2]=255*Math.min(1,f*7),n[u+3]=255*r(l,c,0,3)}let s=new hi(n,i,i);return s.wrapS=s.wrapT=ys,s.magFilter=dn,s.minFilter=di,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s}async function T1(i,e,t){let n=document.createElement("canvas");n.width=n.height=t;let r=n.getContext("2d",{willReadFrequently:!0}),s=new Uint8Array(t*t*4);for(let o=0;o<3;o++){let l=await createImageBitmap(await(await fetch(i+"licht_"+e+o+".webp")).blob());r.drawImage(l,0,0,t,t),l.close();let c=r.getImageData(0,0,t,t).data;for(let u=0;u<t;u++){let f=(t-1-u)*t*4,h=u*t*4;for(let d=0;d<t;d++)s[h+d*4+o]=c[f+d*4]}}let a=new hi(s,t,t);return a.magFilter=dn,a.minFilter=di,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a}var A1="attribute vec2 au;attribute vec2 al;attribute vec4 ac;attribute vec2 am;varying vec2 vAu;varying vec2 vAl;varying vec4 vAc;flat varying vec2 vAm;varying vec3 vW;varying vec3 vWn;",E1=`varying vec2 vAu;varying vec2 vAl;varying vec4 vAc;flat varying vec2 vAm;varying vec3 vW;varying vec3 vWn;uniform sampler2D lk;uniform vec3 lkM;uniform vec3 gr[3];uniform sampler2D ra;uniform sampler2D at;uniform sampler2D sp;uniform float spAn;uniform vec2 spG;uniform vec4 fuss[14];uniform vec4 dunst;uniform float zeit;uniform float led;uniform float naess;
vec4 R(vec2 p){return texture2D(ra,p);}
vec2 wuv(){vec3 a=abs(vWn);return a.y>.6?vW.xz:a.x>a.z?vec2(vW.z,vW.y):vW.xy;}
`;async function Od(i,e,t,n){let{gunzipSync:r}=n,s=r(new Uint8Array(await(await fetch(i+"satz_"+e+".bin.gz")).arrayBuffer())).buffer,a=t[e],o=a.n,l=new Tn,c=new Int16Array(s,a.p,o*4),u=new Float32Array(o*3);for(let v=0;v<o;v++)for(let M=0;M<3;M++)u[v*3+M]=c[v*4+M]*a.s;l.setAttribute("position",new Ct(u,3)),l.setAttribute("normal",new Ct(new Int8Array(s,a.nr,o*4),4,!0)),l.setAttribute("au",new Ct(new Float32Array(s,a.u,o*2),2)),l.setAttribute("al",new Ct(new Uint16Array(s,a.l,o*2),2,!0)),l.setAttribute("ac",new Ct(new Uint8Array(s,a.c,o*4),4,!0)),l.setAttribute("am",new Ct(new Uint8Array(s,a.m,o*2),2)),l.setIndex(new Ct(new Uint32Array(s,a.i,a.f*3),1));let f=new ui({roughness:.8,metalness:0,envMapIntensity:.8}),h={lk:{value:await T1(i,e,n.N)},lkM:{value:new z(...a.M)},gr:tu,ra:{value:n.ra},at:{value:n.at},sp:er.bild,spAn:er.an,spG:er.groesse,fuss:Jl,dunst:nu,zeit:Kl,led:ka,naess:{value:n.naess??1}};f.onBeforeCompile=v=>{Object.assign(v.uniforms,h),v.vertexShader=A1+`
`+v.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vAu=au;vAl=al;vAc=ac;vAm=am;vW=(modelMatrix*vec4(transformed,1.)).xyz;vWn=normal;`),v.fragmentShader=E1+`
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
  {float de=length(vW-cameraPosition);float a=1.-exp(-de*dunst.w*(.7+.6*R(vW.xz*.03+zeit*.01).a));gl_FragColor.rgb=mix(gl_FragColor.rgb,dunst.rgb,a);}`)},f.customProgramCacheKey=()=>"satz",f.transparent=!1,f.polygonOffset=!1;let d=new kt(l,f);return d.receiveShadow=!0,d.matrixAutoUpdate=!1,d.name=e,d}var C1="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",iu=new kt(new yn(2,2)),Bd=new Hr,I1=new Rs(-1,1,1,-1,0,1);Bd.add(iu);iu.frustumCulled=!1;var Bs=(i,e,t={})=>new on({vertexShader:C1,fragmentShader:"varying vec2 u;"+i,uniforms:e,depthTest:!1,depthWrite:!1,defines:t}),$l=class{constructor(e,t){this.r=e,this.o=t,this.w=this.h=0;let n={type:Gn,minFilter:dn,magFilter:dn,depthBuffer:!1};this.haupt=new _n(4,4,{type:Gn,samples:t.msaa,depthBuffer:!0,depthTexture:new Ni(4,4,pi)}),this.halb=new _n(4,4,n),this.halb2=new _n(4,4,n),this.mips=Array.from({length:6},()=>new _n(4,4,n)),this.hoch=Array.from({length:5},()=>new _n(4,4,n)),this.st=[0,1].map(()=>new _n(4,4,n)),this.mRunter=Bs("uniform sampler2D t;uniform vec2 p;uniform float s;void main(){vec3 c=vec3(0.);float g=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){float w=(i==0?2.:1.)*(j==0?2.:1.);vec3 q=min(texture2D(t,u+vec2(i,j)*p*1.2).rgb,vec3(60.));if(!(q.r+q.g+q.b>=0.))q=vec3(0.);if(s>0.){float l=max(q.r,max(q.g,q.b));q*=smoothstep(s,s*2.6,l);w/=1.+l*.25;}c+=q*w;g+=w;}gl_FragColor=vec4(c/g,1.);}",{t:{value:null},p:{value:new Ye},s:{value:0}}),this.mHoch=Bs("uniform sampler2D a;uniform sampler2D b;uniform vec2 p;void main(){vec3 c=vec3(0.);c+=texture2D(b,u+vec2(-1.,-1.)*p).rgb+texture2D(b,u+vec2(1.,-1.)*p).rgb+texture2D(b,u+vec2(-1.,1.)*p).rgb+texture2D(b,u+vec2(1.,1.)*p).rgb;c+=2.*(texture2D(b,u+vec2(0.,-1.)*p).rgb+texture2D(b,u+vec2(0.,1.)*p).rgb+texture2D(b,u+vec2(-1.,0.)*p).rgb+texture2D(b,u+vec2(1.,0.)*p).rgb)+4.*texture2D(b,u).rgb;gl_FragColor=vec4(texture2D(a,u).rgb*.55+c/16.,1.);}",{a:{value:null},b:{value:null},p:{value:new Ye}}),this.mStreif=Bs("uniform sampler2D t;uniform vec2 p;void main(){vec3 c=vec3(0.);float g=0.;for(int i=-9;i<=9;i++){float w=exp(-abs(float(i))*.22);vec3 q=texture2D(t,u+float(i)*p).rgb;c+=max(q-.6,0.)*w;g+=w;}gl_FragColor=vec4(c/g,1.);}",{t:{value:null},p:{value:new Ye}}),this.mCoc=Bs("uniform sampler2D t;uniform sampler2D d;uniform vec2 kam;uniform vec4 f;uniform vec2 p;float L(float z){float n=z*2.-1.;return 2.*kam.x*kam.y/(kam.y+kam.x-n*(kam.y-kam.x));}void main(){float z=L(texture2D(d,u).r);float dz=z-f.x;dz=sign(dz)*max(0.,abs(dz)-.10-.02*f.x);float c=dz/z*f.y;c=clamp(c,-f.w,f.z);vec3 q=vec3(0.);float g=0.;for(int i=0;i<4;i++){vec3 k=min(texture2D(t,u+(vec2(i&1,i>>1)-.5)*p).rgb,vec3(7.));if(!(k.r+k.g+k.b>=0.))k=vec3(0.);float w=1./(1.+max(k.r,max(k.g,k.b)));q+=k*w;g+=w;}gl_FragColor=vec4(q/g,c);}",{t:{value:null},d:{value:null},kam:{value:new Ye},f:{value:new yt},p:{value:new Ye}}),this.mDof=Bs("uniform sampler2D t;uniform vec2 a;uniform float zufall;void main(){vec4 m=texture2D(t,u);vec3 c=m.rgb;float g=1.;float r0=abs(m.a);float an=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5)*6.283*zufall;float mr=max(r0,.0);for(int i=0;i<4;i++){float q=1.5708*float(i);mr=max(mr,-texture2D(t,u+vec2(cos(q),sin(q))*a*5.).a);}for(int i=0;i<N;i++){float k=sqrt((float(i)+.5)/float(N))*mr;float q=float(i)*2.39996+an;vec4 s=texture2D(t,u+vec2(cos(q),sin(q))*a*k);float sr=s.a>m.a?min(abs(s.a),r0*1.6+.4):abs(s.a);float w=smoothstep(k-1.,k+.6,sr);c+=mix(c/g,s.rgb,w);g+=1.;}gl_FragColor=vec4(c/g,max(r0,mr*.0+r0));}",{t:{value:null},a:{value:new Ye},zufall:{value:1}},{N:t.dof||16}),this.mEnd=Bs(`uniform sampler2D t;uniform sampler2D bl;uniform sampler2D st;uniform sampler2D un;uniform sampler2D coc;uniform float dofAn;uniform float zeit;uniform float belich;uniform vec4 stil;uniform vec3 schatten;uniform vec3 lichter;uniform float balken;uniform float schwarz;uniform vec2 gr;uniform float weiss;uniform float ab;
float z(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 agx(vec3 v){const mat3 a=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);v=a*v;v=clamp(log2(max(v,vec3(1e-6))),-12.47393,4.026069);v=(v+12.47393)/16.5;vec3 x2=v*v,x4=x2*x2;v=15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232;float l=dot(v,vec3(.2126,.7152,.0722));v=pow(max(v,vec3(0.)),vec3(1.22));v=l+1.32*(v-l);const mat3 b=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);v=b*v;return pow(max(v,vec3(0.)),vec3(2.2));}
vec3 hol(vec2 q){vec3 c=texture2D(t,q).rgb;if(!(c.r+c.g+c.b>=0.))c=vec3(0.);if(dofAn>.5){vec4 b=texture2D(un,q);float k=smoothstep(.35,1.6,max(abs(texture2D(coc,q).a),b.a));c=mix(c,b.rgb,k);}return c;}
void main(){vec2 q=u;vec2 m=q-.5;vec2 mq=gr.x>gr.y?m*vec2(1.,gr.y/gr.x):m*vec2(.72,.66);float r2=dot(mq,mq);vec2 v=m*r2*ab*.02;vec3 c=hol(q);if(ab>0.){c.r=mix(c.r,hol(q+v).r,1.);c.b=hol(q-v).b;}
c+=texture2D(bl,q).rgb*stil.x;c+=texture2D(st,q).rgb*vec3(.35,.6,1.25)*stil.y;c*=belich;c*=1.-smoothstep(.10,.75,r2*1.9)*stil.z;c=agx(c);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,stil.w);c+=schatten*(1.-smoothstep(0.,.42,l))*.10*smoothstep(-.02,.10,l);c*=mix(vec3(1.),lichter,smoothstep(.25,.9,l));c=mix(c,vec3(1.),weiss);c=pow(max(c,0.),vec3(1./2.2));float k=z(floor(gl_FragCoord.xy)+fract(zeit*7.13)*91.7)-.5;c+=k*.016*(1.-l*.6);float b=step(abs(q.y-.5),.5-balken);c*=b*(1.-schwarz);gl_FragColor=vec4(c,1.);}`,{t:{value:null},bl:{value:null},st:{value:null},un:{value:null},coc:{value:null},dofAn:{value:0},zeit:{value:0},belich:{value:1},stil:{value:new yt(.1,.5,.8,1.1)},schatten:{value:new Oe(0,0,0)},lichter:{value:new Oe(1,1,1)},balken:{value:0},schwarz:{value:0},gr:{value:new Ye(1,1)},weiss:{value:0},ab:{value:1}})}groesse(e,t){if(e===this.w&&t===this.h)return;this.w=e,this.h=t,this.haupt.setSize(e,t);let n=e>>1,r=t>>1;this.halb.setSize(n,r),this.halb2.setSize(n,r);let s=n,a=r;this.mips.forEach((o,l)=>{o.setSize(Math.max(2,s),Math.max(2,a)),l<5&&this.hoch[l].setSize(Math.max(2,s),Math.max(2,a)),s>>=1,a>>=1}),this.st.forEach(o=>o.setSize(Math.max(2,n>>1),Math.max(2,r>>2))),this.mEnd.uniforms.gr.value.set(e,t)}zieh(e,t){iu.material=e,this.r.setRenderTarget(t),this.r.render(Bd,I1)}male(e,t,n){let r=this.r,s=this.mEnd.uniforms;r.setRenderTarget(this.haupt),r.clear(),r.render(e,t);let a=this.mRunter.uniforms,o=this.haupt.texture,l=this.w,c=this.h;this.mips.forEach((d,v)=>{a.t.value=o,a.p.value.set(1/l,1/c),a.s.value=v?0:.9,this.zieh(this.mRunter,d),o=d.texture,l=d.width,c=d.height});let u=this.mips[5].texture,f=this.mHoch.uniforms;for(let d=4;d>=0;d--)f.a.value=this.mips[d].texture,f.b.value=u,f.p.value.set(1/this.mips[d+1].width,1/this.mips[d+1].height),this.zieh(this.mHoch,this.hoch[d]),u=this.hoch[d].texture;let h=this.mStreif.uniforms;if(h.t.value=this.mips[1].texture,h.p.value.set(2.2/this.st[0].width,0),this.zieh(this.mStreif,this.st[0]),h.t.value=this.st[0].texture,h.p.value.set(7/this.st[0].width,0),this.zieh(this.mStreif,this.st[1]),s.dofAn.value=0,this.o.dof&&n.dof>0){let d=this.mCoc.uniforms;d.t.value=this.haupt.texture,d.d.value=this.haupt.depthTexture,d.kam.value.set(t.near,t.far);let v=this.h/2/420;d.f.value.set(n.fokus,n.dof*v*22,Math.min(11,9*v+2),Math.min(13,11*v+2)),d.p.value.set(1/this.w,1/this.h),this.zieh(this.mCoc,this.halb);let M=this.mDof.uniforms;M.t.value=this.halb.texture,M.a.value.set(1/this.halb.width,1/this.halb.height),this.zieh(this.mDof,this.halb2),s.un.value=this.halb2.texture,s.coc.value=this.halb.texture,s.dofAn.value=1}s.t.value=this.haupt.texture,s.bl.value=this.hoch[0].texture,s.st.value=this.st[1].texture,s.zeit.value=n.zeit,s.belich.value=n.belich,s.balken.value=n.balken||0,s.schwarz.value=n.schwarz||0,s.weiss.value=n.weiss||0,s.ab.value=n.ab??1,s.schatten.value.copy(n.schatten),s.lichter.value.copy(n.lichter),s.stil.value.set(n.bloom??.1,n.streif??.4,n.rand??.75,n.satt??1.1),this.zieh(this.mEnd,null)}};var jl=null;async function su(i,e,t,n="haare"){let[r,s]=await Promise.all([fetch(i+n+".json").then(o=>o.json()),fetch(i+n+(t?".bin.gz":".bin")).then(o=>o.arrayBuffer())]),a=s;if(t){let o=t(new Uint8Array(s));a=o.buffer.slice(o.byteOffset,o.byteOffset+o.byteLength)}jl??(jl={});for(let o in r)jl[o]={...r[o],D:a};e?.(n)}var P1=i=>()=>(i=i*1664525+1013904223>>>0,i/4294967296),ru=new Map;function L1(i,e){let t=i+e;if(ru.has(t))return ru.get(t);let n=jl[i],r=n.D,s=n.K,a=Math.floor(n.n*e),o=P1(i.length*977+n.n),l=n.m,c=new Int16Array(r,n.p,n.n*3),u=new Uint8Array(r,n.l,n.n),f=new Int16Array(r,n.q,n.g*3),h=new Int16Array(r,n.o,n.g*(s-1)*3),d=n.j!==void 0?new Uint8Array(r,n.j,n.n):null,v=n.mo!==void 0?new Int8Array(r,n.mo,n.n*18):null,M=2048,m=(W,re=zn)=>{let K=Math.ceil(W/M),te=new Float32Array(M*K*4),ye=new hi(te,M,K,ti,re);return ye.needsUpdate=!0,ye.magFilter=ye.minFilter=un,[te,ye]},[g,b]=m(a*s),[D,I]=v?m(a*6):[null,null],P=.25/32767,w=.6/32767,p=.016,S=new Map,F=new Float32Array(n.g*3);for(let W=0;W<n.g;W++){for(let K=0;K<3;K++)F[W*3+K]=f[W*3+K]*P+l[K];let re=`${Math.floor(F[W*3]/p)},${Math.floor(F[W*3+1]/p)},${Math.floor(F[W*3+2]/p)}`;(S.get(re)||S.set(re,[]).get(re)).push(W)}let N=1-n.b,H=new Float32Array(3);for(let W=0;W<a;W++){let re=c[W*3]*P+l[0],K=c[W*3+1]*P+l[1],te=c[W*3+2]*P+l[2],ye=u[W]/255,xe=[[-1,9],[-1,9],[-1,9]],Ze=Math.floor(re/p),oe=Math.floor(K/p),B=Math.floor(te/p);for(let ht=-1;ht<2;ht++)for(let it=-1;it<2;it++)for(let Kt=-1;Kt<2;Kt++){let We=S.get(`${Ze+ht},${oe+it},${B+Kt}`);if(We)for(let It of We){let Dt=(F[It*3]-re)**2+(F[It*3+1]-K)**2+(F[It*3+2]-te)**2;Dt<xe[0][1]?xe=[[It,Dt],xe[0],xe[1]]:Dt<xe[1][1]?xe=[xe[0],[It,Dt],xe[1]]:Dt<xe[2][1]&&(xe[2]=[It,Dt])}}xe[0][0]<0&&(xe[0][0]=0),xe=xe.filter(ht=>ht[0]>=0);let Pe=0,Ce=xe.map(ht=>{let it=1/(ht[1]+4e-6);return Pe+=it,it}),Re=xe[0][0],qe=Re*7919%997/997,qt=o(),Ve=o()-.5,pt=o()-.5,Lt=o()-.5,vt=o()<(n.f??.05);for(let ht=0;ht<s;ht++){let it=(W*s+ht)*4,Kt=ht/(s-1),We=0,It=0,Dt=0;if(ht){for(let Bt=0;Bt<xe.length;Bt++){let be=(xe[Bt][0]*(s-1)+ht-1)*3,Et=Ce[Bt]/Pe*w;We+=h[be]*Et,It+=h[be+1]*Et,Dt+=h[be+2]*Et}let Vt=(Re*(s-1)+ht-1)*3,rt=Math.hypot(We,It,Dt),tn=Math.min(1,Kt/.4),G=vt?0:N*tn*tn*(3-2*tn),Gt=(vt?.5:.3*n.b+.03)*rt*Kt,xt=n.r??.28;We=We*ye+Ve*Gt,It=It*ye+pt*Gt,Dt=Dt*ye+Lt*Gt,We+=(F[Re*3]+h[Vt]*w*ye+(re-F[Re*3])*xt-re-We)*G,It+=(F[Re*3+1]+h[Vt+1]*w*ye+(K-F[Re*3+1])*xt-K-It)*G,Dt+=(F[Re*3+2]+h[Vt+2]*w*ye+(te-F[Re*3+2])*xt-te-Dt)*G}g[it]=re+We,g[it+1]=K+It,g[it+2]=te+Dt,g[it+3]=ht===0?qt:ht===1?d?d[W]/255:0:ht===2?qe:ye}if(D)for(let ht=0;ht<6;ht++)for(let it=0;it<3;it++)D[(W*6+ht)*4+it]=v[(ht*n.n+W)*3+it]/127*.03}let Y=Math.max(4,Math.min(14,Math.round((s-1)*2+(n.locke[1]||0)*3))),k=new wa,X=new Float32Array((Y+1)*2*3),$=[];for(let W=0;W<=Y;W++)X.set([W/Y,-1,0,W/Y,1,0],W*6),W<Y&&$.push(W*2,W*2+1,W*2+2,W*2+1,W*2+3,W*2+2);k.setAttribute("position",new Ct(X,3)),k.setAttribute("normal",new Ct(new Float32Array(X.length).fill(.577),3)),k.setIndex($),k.instanceCount=a,k.boundingSphere=new jn(new z,1e4);let ne={g:k,tp:b,tm:I,n:a,e:n};return ru.set(t,ne),ne}var D1=`uniform highp sampler2D tP;uniform highp sampler2D tM;uniform float mo[6];uniform int K_;uniform mat4 HK;uniform mat4 HJ;uniform mat4 HB;uniform vec4 stil;uniform vec2 pxh;uniform vec4 sway;uniform float lang;uniform vec3 mit;varying vec3 vT;varying vec4 vH;varying vec3 vAus;varying float vW;
vec4 pk(int i,int k){int j=i*K_+k;return texelFetch(tP,ivec2(j%2048,j/2048),0);}
vec3 kurve(int i,float t,out vec3 ta){float u=t*float(K_-1);int k=min(int(u),K_-2);float f=u-float(k);vec3 b=pk(i,k).xyz,c=pk(i,k+1).xyz,a=k>0?pk(i,k-1).xyz:b*2.-c,d=k<K_-2?pk(i,k+2).xyz:c*2.-b;ta=.5*((c-a)+2.*(2.*a-5.*b+4.*c-d)*f+3.*(3.*b-3.*c+d-a)*f*f);return .5*(2.*b+(c-a)*f+(2.*a-5.*b+4.*c-d)*f*f+(3.*b-3.*c+d-a)*f*f*f);}
`,N1=`varying vec3 vT;varying vec4 vH;varying vec3 vAus;varying float vW;uniform vec3 farbe;uniform float dunkel;uniform float dichte;uniform vec3 sh[9];
float gau(float b,float x){return exp(-.5*x*x/(b*b))/(sqrt(6.2831853)*b);}
vec3 hF;float hAo;
vec3 haarS(vec3 L,vec3 V,vec3 T,vec3 C,float schat){float tl=clamp(dot(T,L),-1.,1.),tv=clamp(dot(T,V),-1.,1.),lv=dot(L,V);float cd=cos(.5*abs(asin(tv)-asin(tl)));vec3 Lp=L-tl*T,Vp=V-tv*T;float cp=dot(Lp,Vp)*inversesqrt(dot(Lp,Lp)*dot(Vp,Vp)+1e-4),ch=sqrt(clamp(.5+.5*cp,0.,1.)),su=tl+tv;vec3 S=vec3(0.);float b=.20;
 S+=gau(b*1.0,su+.07)*.25*ch*(.046+.954*pow(1.-sqrt(clamp(.5+.5*lv,0.,1.)),5.))*1.6;
 float n_=1.19/cd+.36*cd;float a=1./n_;float h=ch*(1.+a*(.6-.8*cp));float f=.046+.954*pow(1.-cd*sqrt(clamp(1.-h*h,0.,1.)),5.);vec3 Tp=pow(C,vec3(.5*sqrt(max(1.-(h*a)*(h*a),0.))/cd));S+=gau(b*.5,su-.035)*exp(-3.65*cp-3.98)*(1.-f)*(1.-f)*Tp*schat;
 f=.046+.954*pow(1.-cd*.5,5.);Tp=pow(C,vec3(.8/cd));S+=gau(b*2.,su-.14)*exp(17.*cp-16.78)*(1.-f)*(1.-f)*f*Tp*2.2;
 vec3 n=normalize(V-T*tv);float w=(dot(normalize(mix(n,vAus,.55)),L)+1.)/(4.*3.14159);w*=w*6.;float lu=dot(C,vec3(.3,.59,.11));S+=sqrt(C)*w*pow(C/max(lu,1e-3),vec3(1.-schat*.5))*.40;return S;}
`;function Vd(i,e,t,n={}){let r=L1(i,n.teil??1),s=r.e,a=new Fi({side:An,roughness:.5,metalness:0,envMapIntensity:0}),o={tP:{value:r.tp},tM:{value:r.tm||r.tp},mo:{value:[0,0,0,0,0,0]},K_:{value:s.K},HK:{value:new ot},HJ:{value:new ot},HB:{value:new ot},stil:{value:new yt(s.w/1e3,s.locke[0],s.locke[1],s.b)},pxh:{value:new Ye(1,1)},sway:{value:new yt},lang:{value:s.brust||0},mit:{value:new z(s.m[0],s.m[1]-.02,s.m[2]-.02)},farbe:{value:t},dunkel:{value:s.d},dichte:{value:s.s??1.5},sh:Oi.sh};a.onBeforeCompile=c=>{Object.assign(c.uniforms,o);let u=r.tm?"for(int k=0;k<6;k++)if(abs(mo[k])>.003){int j=i_*6+k;p0+=mo[k]*texelFetch(tM,ivec2(j%2048,j/2048),0).xyz;}":"";c.vertexShader=D1+c.vertexShader.replace("#include <beginnormal_vertex>",`int i_=gl_InstanceID;float t_=position.x;vec3 ta;vec3 wu=pk(i_,0).xyz;vec3 p0=kurve(i_,t_,ta);float rn=pk(i_,0).w,ki=pk(i_,1).w,hs=pk(i_,2).w;
 if(stil.y>0.){vec3 ac=normalize(pk(i_,K_-1).xyz-wu+vec3(1e-5)),qa=normalize(cross(ac,vec3(.31,.2,.93))),qb=cross(ac,qa);float ph=6.2831*(hs*7.+rn*.035+t_*stil.z*(.8+.4*fract(hs*13.)))*(fract(hs*31.)>.5?1.:-1.),am=stil.y*smoothstep(0.,.30,t_)*(.7+.6*fract(hs*17.))*(.86+.28*rn);p0+=am*(cos(ph)*qa+sin(ph)*qb);ta+=am*6.2831*stil.z*(-sin(ph)*qa+cos(ph)*qb);}
 ${u}
 mat4 M=HK*(1.-ki)+HJ*ki;if(lang>0.){float w=smoothstep(.12,.62,t_)*lang;M=M*(1.-w)+HB*w;}vec4 wp=M*vec4(p0,1.);vec3 wt=mat3(M)*ta;if(lang>0.){float s=t_*t_;wp.xyz+=sway.xyz*s;wt+=2.*t_*sway.xyz;}vec3 aus=normalize(mat3(HK)*(wu-mit));vec3 ob=wp.xyz;vec4 vp=viewMatrix*wp;vec3 vt=normalize(mat3(viewMatrix)*wt+vec3(1e-6));vec3 se=cross(vt,normalize(vp.xyz));se=normalize(se+vec3(1e-6));float pp=-vp.z*pxh.x,wb=stil.x*(1.-.65*t_*t_)*(.8+.4*rn),br=max(wb,pp*pxh.y);vW=wb/br;vT=vt;vH=vec4(t_,rn,hs,1.);vAus=mat3(viewMatrix)*aus;vec3 objectNormal=aus;`).replace("#include <begin_vertex>","vec3 transformed=ob;").replace("#include <project_vertex>","vec4 mvPosition=vp;mvPosition.xyz+=se*position.y*br*.5;gl_Position=projectionMatrix*mvPosition;"),c.fragmentShader=N1+c.fragmentShader.replace("#include <color_fragment>","hF=farbe*(.72+.45*vH.y+.40*(vH.z-.5))*dunkel;hF=clamp(mix(hF,hF*vec3(1.28,1.02,.84),vH.x*vH.x*.5),vec3(.0016),vec3(.93));hAo=mix(.16,1.,smoothstep(.0,.85,vH.x));diffuseColor.rgb=hF;").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vAus);vec3 nonPerturbedNormal=normal;float faceDirection=1.;").replace("#include <normal_fragment_maps>","").replace("#include <lights_physical_pars_fragment>",`#include <lights_physical_pars_fragment>
void RE_Direct_Haar(const in IncidentLight directLight,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in PhysicalMaterial material,inout ReflectedLight reflectedLight){vec3 L=directLight.direction;float no=dot(normalize(vAus),L),vor=smoothstep(-.6,.30,no),tief=exp(-(1.-vH.x)*dichte/max(.30,no*.8+.25))*vor;reflectedLight.directDiffuse+=directLight.color*haarS(L,geometryViewDir,normalize(vT),hF,tief)*tief;}
#undef RE_Direct
#define RE_Direct RE_Direct_Haar
`).replace("#include <aomap_fragment>","{vec3 wn=inverseTransformDirection(normalize(vAus),viewMatrix);vec3 e=max(vec3(0.),sh[0]*.886227+2.*.511664*(sh[1]*wn.y+sh[2]*wn.z+sh[3]*wn.x)+2.*.429043*(sh[4]*wn.x*wn.y+sh[5]*wn.y*wn.z+sh[7]*wn.x*wn.z)+sh[6]*(.743125*wn.z*wn.z-.247708)+.429043*sh[8]*(wn.x*wn.x-wn.y*wn.y));vec3 vd=normalize(vViewPosition);float gl=sqrt(max(0.,1.-pow(dot(normalize(vT),vd),2.)));reflectedLight.indirectDiffuse=e*(sqrt(hF)*hF*.55+hF*.25+.010*gl)*hAo;reflectedLight.indirectSpecular=vec3(0.);}")},a.customProgramCacheKey=()=>"haar"+(r.tm?1:0);let l=new kt(r.g.clone(),a);return l.geometry.instanceCount=r.n,l.frustumCulled=!1,l.receiveShadow=!0,l.castShadow=!1,l.matrixAutoUpdate=!1,l.renderOrder=1,l.userData={u:o,q:r},l}var kd=new z,Ab=new Ye;function Gd(i,e,t,n=1){for(let r of i.haare||[]){if(r.visible=i.g.visible,!r.visible)continue;let{u:s,q:a}=r.userData,o=i.b,l=(h,d)=>{o[d].updateWorldMatrix(!0,!1),h.multiplyMatrices(o[d].matrixWorld,i.INV[d])};if(l(s.HK.value,Yt.Head),l(s.HJ.value,Yt.jaw),s.lang.value&&l(s.HB.value,Yt.Spine1),i.kopf)for(let h=0;h<6;h++)s.mo.value[h]=i.kopf.morphTargetInfluences[h];kd.setFromMatrixPosition(o[Yt.Head].matrixWorld);let c=Math.max(.15,kd.distanceTo(e.position)),u=2*Math.tan(e.fov*Math.PI/360)/t;s.pxh.value.set(u,.72);let f=s.stil.value.x/(u*c);r.geometry.instanceCount=Math.max(60,Math.floor(a.n*Math.min(1,Math.max(.035,f*3.6*n))))}}var{sin:en,cos:Va,PI:Ln,abs:U1,min:Rb,max:Cb,floor:Wd}=Math,qd=(i,e=0,t=1)=>i<e?e:i>t?t:i,Hd=(i,e,t)=>i+(e-i)*t,Ql=(i,e,t)=>(t=qd((t-i)/(e-i)),t*t*(3-2*t)),mn=i=>{let e=en(i*127.1+311.7)*43758.5453;return e-Wd(e)},au=new z(0,1,0);function Xd(i){let{sz:e,D:t,ding:n,cam:r,Z:s,G:a,puls:o,puls2:l,welt:c,armIK:u,stell:f,X:h,M:d,MI:v,FL:M,stufe:m,rauchT:g,schwenk:b,requ:D,lin:I,W:P,P:w,hell:p,druckT:S,auto:F,AU:N}=i,H=(()=>{let A=document.createElement("canvas");A.width=512,A.height=232;let L=A.getContext("2d"),Q=L.createLinearGradient(0,0,512,232);Q.addColorStop(0,"#cfe6d2"),Q.addColorStop(.5,"#e9efd8"),Q.addColorStop(1,"#bfdcc6"),L.fillStyle=Q,L.fillRect(0,0,512,232),L.strokeStyle="#3f8a5c",L.lineWidth=1;for(let he=0;he<26;he++){L.globalAlpha=.35,L.beginPath();for(let ce=0;ce<=512;ce+=8){let de=116+en(ce*.03+he*.24)*(20+he*3.4);ce?L.lineTo(ce,de):L.moveTo(ce,de)}L.stroke()}L.globalAlpha=1,L.lineWidth=8,L.strokeStyle="#22603c",L.strokeRect(12,12,488,208),L.lineWidth=2,L.strokeRect(22,22,468,188),L.fillStyle="#f3f6e8",L.beginPath(),L.ellipse(256,116,74,84,0,0,7),L.fill(),L.stroke(),L.fillStyle="#22603c";let le=256,E=118,T=78;L.beginPath(),L.moveTo(le-T*.42,E-T*.5),L.lineTo(le+T*.42,E-T*.5),L.lineTo(le+T*.3,E+T*.62),L.lineTo(le-T*.3,E+T*.62),L.fill(),L.beginPath(),L.roundRect(le-T*.5,E-T*.7,T,T*.2,4),L.fill(),L.fillStyle="#e9efd8",L.fillRect(le-T*.38,E-T*.12,T*.76,T*.34),L.fillStyle="#22603c",L.font='900 60px "Dela Gothic One",Impact,sans-serif',L.textAlign="center";for(let he of[88,424])L.fillText("100",he,92);L.font='900 26px "Dela Gothic One",Impact,sans-serif';for(let he of[88,424])L.fillText("LATTE",he,186);let Z=new pr(A);return Z.colorSpace=Un,Z.anisotropy=8,Z})(),Y=(A,L="bild")=>(A.onBeforeCompile=Q=>{Q.uniforms.sh=Oi.sh,Q.fragmentShader=`uniform vec3 sh[9];
`+Q.fragmentShader.replace("#include <aomap_fragment>","{vec3 wn=inverseTransformDirection(normal,viewMatrix);reflectedLight.indirectDiffuse+=max(vec3(0.),sh[0]*.886+1.023*(sh[1]*wn.y+sh[2]*wn.z+sh[3]*wn.x))*material.diffuseColor*.32;}")},A.customProgramCacheKey=()=>L,A),k=(A,L,Q,le)=>{let E=new Kn(Q,L,A);return E.geometry.setAttribute("s",new Qn(new Float32Array(Array.from({length:A*4},(T,Z)=>mn(Z*1.37+A))),4)),E.frustumCulled=!1,E.renderOrder=le,E.visible=!1,e.add(E),E},X=k(m?300:130,new on({side:An,uniforms:{ze:{value:0},t:{value:H},li:{value:new Oe},m:{value:new z},an:{value:1}},vertexShader:"attribute vec4 s;uniform float ze;uniform float an;uniform vec3 m;varying vec2 u;varying float n;varying float sh;void main(){u=uv;float l=ze*(.62+s.y*.36);vec3 p=m+vec3((s.x-.5)*11.+sin(ze*1.5+s.w*20.)*.32,5.2-mod(l+s.z*5.4,5.4),(s.w-.5)*9.+cos(ze*1.2+s.x*20.)*.32);float a=ze*(1.6+s.x*3.4)+s.y*9.,b=ze*(1.+s.w*2.4)+s.z*9.;vec3 q=vec3(position.xy*vec2(.235,.107),0.);q.z=.016*cos(position.x*3.1416*1.4+ze*6.*(s.y-.3)+s.x*6.);q=mat3(cos(b),0.,-sin(b),0.,1.,0.,sin(b),0.,cos(b))*(mat3(1.,0.,0.,0.,cos(a),sin(a),0.,-sin(a),cos(a))*q);n=abs(cos(a)*cos(b));sh=.6+.4*sin(position.x*5.+a);gl_Position=projectionMatrix*viewMatrix*vec4(p+q*step(s.z*.999,an),1.);}",fragmentShader:"varying vec2 u;varying float n;varying float sh;uniform sampler2D t;uniform vec3 li;void main(){vec3 c=texture2D(t,u).rgb;gl_FragColor=vec4(c*li*(.55+1.25*pow(max(n,0.),1.6))*sh,1.);}"}),new yn(1,1,5,1),2),$=(()=>{let A=[],L=[],Q=[];for(let T=0;T<9;T++){let Z=(T/8-.5)*1.75,he=(T-9/2)*.0016;for(let ce=0;ce<=6;ce++)for(let de of[-1,1]){let Le=.012+ce/6*.15,ie=de*.0345,Ge=.01*en(ce/6*Ln),ge=A.length/3;A.push(ie*Va(Z)+Le*en(Z),Le*Va(Z)-ie*en(Z),he+Ge),L.push(ce/6,de*.5+.5),ce<6&&de===-1&&Q.push(ge,ge+1,ge+2,ge+1,ge+3,ge+2)}}let E=new Tn;return E.setAttribute("position",new fn(A,3)),E.setAttribute("uv",new fn(L,2)),E.setIndex(Q),E.computeVertexNormals(),E})(),ne=Y(new ui({map:H,side:An,roughness:.8})),W=[0,1,2,3].map(()=>{let A=new kt($,ne);return A.castShadow=!0,A.visible=!1,e.add(A),A}),re=new Ji(.165,.028,.075),K=[1,1,0,0,1,1].map(A=>A?Y(new ui({color:I(.42,.5,.4),roughness:.9})):ne),te=new Kn(re,K,70);te.castShadow=te.receiveShadow=!0,te.frustumCulled=!1,te.visible=!1,e.add(te);{let A=new ot,L=new an,Q=new Rn,le=0;for(let E=0;E<5&&le<70;E++){let T=4-E;for(let Z=-T;Z<=T;Z++)for(let he=-1;he<=1;he++)le>=70||U1(he)>1-(E>3)||(L.setFromEuler(Q.set(0,(mn(le)-.5)*.35,0)),A.compose(new z(Z*.172+(mn(le+5)-.5)*.02,.014+E*.0285,he*.082+(mn(le+9)-.5)*.012),L,new z(1,1,1)),te.setMatrixAt(le++,A))}te.count=le}let ye=n("butterscheibe"),xe=new Kn(ye.geometry,ye.material,48);xe.castShadow=!0,xe.frustumCulled=!1,xe.visible=!1,e.add(xe);let Ze=k(m?320:140,new on({transparent:!0,depthWrite:!1,blending:bi,uniforms:{ze:{value:0},x:{value:[new z(0,-9,0),new z(0,-9,0),new z(0,-9,0)]}},vertexShader:"attribute vec4 s;uniform float ze;uniform vec3 x[3];varying float a;varying vec2 u;vec3 ort(float l){int k=int(s.z*2.999);vec3 v=vec3((s.x-.5)*.9,1.9+s.y*1.5,(s.w-.5)*.9);float t=l*.42;return x[k]+v*t-vec3(0.,3.4*t*t,0.);}void main(){u=uv;float l=fract(s.w*7.3+s.x+ze*2.3);vec4 c=viewMatrix*vec4(ort(l),1.),d=viewMatrix*vec4(ort(l+.03),1.);vec2 r=normalize(d.xy-c.xy+1e-5);float L=length(d.xy-c.xy)+.004;c.xy+=r*position.y*L*1.3+vec2(-r.y,r.x)*position.x*.0055;a=(1.-l*l);gl_Position=projectionMatrix*c;}",fragmentShader:"varying float a;varying vec2 u;void main(){gl_FragColor=vec4(vec3(9.,6.2,3.)*a*(1.-abs(u.x*2.-1.)),1.);}"}),new yn(1,1),9),oe=22,B=new Kn(new yn(1,1),new on({transparent:!0,depthWrite:!1,blending:bi,vertexShader:"varying vec2 u;varying vec3 f;void main(){u=uv*2.-1.;f=instanceColor;vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);float s=length(instanceMatrix[0].xyz);c.xy+=position.xy*s;c.z+=.035;gl_Position=projectionMatrix*c;}",fragmentShader:"varying vec2 u;varying vec3 f;void main(){float d=length(u);vec2 q=abs(u);float a=exp(-d*11.)*1.3+.55*exp(-q.x*46.)*exp(-q.y*4.5)+.55*exp(-q.y*46.)*exp(-q.x*4.5);a*=1.-smoothstep(.75,1.,d);gl_FragColor=vec4(f*a,1.);}"}),oe);B.instanceColor=new Qn(new Float32Array(oe*3),3),B.frustumCulled=!1,B.renderOrder=10,e.add(B);let Pe=m?22:10,Ce=new Kn(new yn(1,1),new on({transparent:!0,depthWrite:!1,uniforms:{t:{value:g},f:{value:new Oe}},vertexShader:"attribute vec4 d;varying vec2 u;varying float a;void main(){vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);float q=cos(d.x),s=sin(d.x);c.xy+=mat2(q,s,-s,q)*position.xy*d.y;u=uv;a=d.z*smoothstep(.15,.9,-c.z);gl_Position=projectionMatrix*c;}",fragmentShader:"varying vec2 u;varying float a;uniform sampler2D t;uniform vec3 f;void main(){float k=texture2D(t,u).a*a;gl_FragColor=vec4(f*(.55+.7*u.y),k);}"}),Pe);Ce.geometry.setAttribute("d",new Qn(new Float32Array(Pe*4),4)),Ce.frustumCulled=!1,Ce.renderOrder=6,Ce.visible=!1,e.add(Ce);let Re={lampe:new z(1,1,1)};for(let A=0;A<5;A++)n("lila","lila"+A);for(let A=0;A<3;A++)n("champ","champ"+A);for(let A of["flasche","pumpe","pumpe_v","butter","butterstapel","butterfaecher","teller"])n(A);n("riese","riese",{lampe:new z(0,1,1)});for(let A=3;A<=10;A++)n("stange","stange"+A);let qe=new ci,qt=new Fi({color:I(.21,.012,.46),roughness:.13,metalness:.08,clearcoat:1,clearcoatRoughness:.08,emissive:I(.026,.002,.07),side:An});qt.onBeforeCompile=A=>{A.fragmentShader=A.fragmentShader.replace("#include <opaque_fragment>",`
      float fres=pow(1.-abs(dot(geometryNormal,geometryViewDir)),2.3);
      vec3 ref=reflect(-geometryViewDir,normal);
      float band=1.-smoothstep(.015,.16,abs(ref.x-.44));
      outgoingLight+=vec3(.19,.038,.29)*fres+vec3(.49,.36,.70)*band*band;
      #include <opaque_fragment>`)};let Ve=new kt(new yn(.128,.128),new on({transparent:!0,depthWrite:!1,uniforms:{},vertexShader:"varying vec2 st;void main(){st=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 st;void main(){float d=length(st-vec2(.08,.0));gl_FragColor=vec4(.014,.004,.024,.79*(1.-smoothstep(.32,.96,d)));}"}));Ve.rotation.x=-Ln/2,qe.add(Ve);let pt=new kt(new mr(1,1,1,12,26,!0),qt),Lt=new Kn(new qr(1,7,5),qt,16),vt=Array.from({length:2},()=>new kt(new _a(1,.052,6,32),qt));qe.add(pt,Lt,...vt),qe.visible=!1,e.add(qe),pt.frustumCulled=Lt.frustumCulled=!1;let ht=pt.geometry.attributes.position,it=ht.array.slice(),Kt=new ot,We;function It(A,L){if(!We){let ge=L.geometry=L.geometry.clone(),_e=ge.attributes,He=[],_t=[];for(let nn=0;nn<_e.position.count;nn++){let Fr=_e.pa.getX(nn);Fr===11&&He.push(nn),Fr===25&&_t.push(nn)}We={p:_e.position,alt:_e.position.array.slice(),eis:He,spiegel:_t}}let{p:Q,alt:le,eis:E,spiegel:T}=We,Z=s.t,he=.007*s.k;for(let ge of T)Q.setY(ge,le[ge*3+1]+he);for(let ge of E){let _e=le[ge*3],He=Z*9+_e*180;Q.setXYZ(ge,_e+.0018*en(He),le[ge*3+1]+he+.0016*en(He+2),le[ge*3+2]+.001*Va(He))}Q.needsUpdate=!0,qe.visible=!0,Ve.position.copy(L.position),Ve.position.y-=.051;let ce=L.position.y+.048+he,de=A.y-ce,Le=Math.sqrt(2*de/9.81),ie=(.022+.004*en(7*Z))/Le;for(let ge=0;ge<ht.count;ge++){let _e=.5-it[3*ge+1],He=Math.sqrt(_e+.012)-.10954,_t=Z*20-9*He,nn=.006*(1-.5*He)*(1+.095*en(_t)+.055*en(1.8*_t));ht.setXYZ(ge,A.x+ie*Le*He+nn*it[ge*3],A.y-de*_e,A.z+nn*it[ge*3+2]+.001*en(_t*.75))}ht.needsUpdate=!0,pt.geometry.computeVertexNormals();let Ge=A.x+ie*Le;vt.forEach((ge,_e)=>{let He=(Z*3+_e*.5)%1;ge.rotation.x=-Ln/2,ge.position.set(Ge,ce+55e-5,A.z),ge.scale.setScalar(.004+He*.022),ge.scale.z*=1-He*.85});for(let ge=0;ge<16;ge++){let _e=(mn(ge+9)+Z*(3+mn(ge+3)))%1,He=ge*2.4,_t=.004+_e*.018,nn=(7e-4+.001*mn(ge+1))*(1-_e*.6);Kt.makeScale(nn,1.45*nn,nn).setPosition(Ge+_t*Va(He),ce+_e*(1-_e)*(.028+.037*mn(ge+2)),A.z+_t*en(He)),Lt.setMatrixAt(ge,Kt)}Lt.instanceMatrix.needsUpdate=!0}let Dt=(()=>{let A=document.createElement("canvas");A.width=512,A.height=256;let L=A.getContext("2d");L.clearRect(0,0,512,256),L.fillStyle="#f6c012",L.font="400 210px Dreh,Impact,sans-serif",L.textAlign="center",L.textBaseline="middle",L.fillText("DEA",256,136);let Q=new pr(A);return Q.colorSpace=Un,Q.anisotropy=8,Q})(),Vt=null;if(v){Vt=new kt(new mr(.0925,.0965,.044,20,1,!0,-.42,.84),Y(new ui({map:Dt,transparent:!0,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2})));let A=ln.frau.gelenk[Yt.Head];Vt.position.set(0-A[0],.728-A[1],.0135-A[2]),Vt.rotation.x=-.2,v.b[Yt.Head].add(Vt),Vt.frustumCulled=!1}let rt=(A,L,Q)=>new z(A,L,Q),tn=A=>A.g.rotation.y,G=(A,L)=>rt(0,0,0).setFromMatrixPosition(c(A,L).matrixWorld),Gt=(A,L)=>L.applyAxisAngle(au,tn(A)),xt=(A,L,Q=-1)=>Gt(A,rt(L==="Left"?.7:-.7,Q,-.15)),Bt=0,be=0,Et=0,je=0,Je=0,R=0,_=new ot,q=new an,ve=new ot().makeScale(0,0,0),ue={lila(A,L="Left",Q={}){if(!A.g.visible||Bt>4)return;let le=L==="Left"?1:-1,E=Q.hoch?.2:0,T=G(A,"Neck").add(Gt(A,rt(le*(Q.x??.23),-.17+E+.035*en(s.s*Ln)+(Q.y||0),Q.z??.3)));u(A,L,T,xt(A,L),Q.w??.96),Pn(A,L[0],"latte"),A.g.updateMatrixWorld(!0);let Z=t["lila"+Bt++],he=Dr(A,L[0],rt(0,0,0));Z.visible=!0,Z.position.copy(he).add(rt(0,.012,0)),Z.rotation.set(.1*en(s.s*Ln/2),tn(A),.1*en(s.s*Ln)*le)},champ(A,L="Right",Q={}){if(!A.g.visible||be>2)return;let le=L==="Left"?1:-1,E=G(A,"Neck").add(Gt(A,rt(le*.27,.3+.05*en(s.s*Ln),.2)));u(A,L,E,xt(A,L,-.3),.97),Pn(A,L[0],"griff"),A.g.updateMatrixWorld(!0);let T=t["champ"+be],Z=Dr(A,L[0],rt(0,0,0));T.visible=!0,T.rotation.set(.1,tn(A),-le*.12+.1*en(s.s*Ln/2),"YXZ"),T.position.copy(Z).add(rt(0,-.215,0).applyEuler(T.rotation)),Ze.visible=!0,Ze.material.uniforms.x.value[be++].set(.004,.4,0).applyEuler(T.rotation).add(T.position)},faecher(A,L="Right",Q={}){if(!A.g.visible||Et>3)return;let le=L==="Left"?1:-1,E=en(s.s*Ln),T=G(A,"Neck").add(Gt(A,rt(le*(.2+.05*E),-.02+.03*E,.3)));u(A,L,T,xt(A,L),.96),Pn(A,L[0],"griff"),A.g.updateMatrixWorld(!0);let Z=W[Et++];Z.visible=!0,Z.position.copy(Dr(A,L[0],rt(0,0,0))),Z.rotation.set(-.15,tn(A)-le*.15,-le*.1+.28*E,"YXZ")},pumpe(A,L={}){if(!A.g.visible)return;let Q=Ql(0,.12,s.s%2)*(1-Ql(.12,.34,s.s%2)),le=Gt(A,rt(.42+.05*en(s.s*Ln/2),1,.28)).normalize(),E=G(A,"Neck").add(Gt(A,rt(-.17,-.3,.27)));u(A,"Right",E,xt(A,"Right",-.4),1),Pn(A,"R","griff"),A.g.updateMatrixWorld(!0);let T=Dr(A,"R",rt(0,0,0)),Z=t.pumpe,he=t.pumpe_v;q.setFromUnitVectors(rt(0,0,1),le),Z.visible=he.visible=!0,Z.quaternion.copy(q),he.quaternion.copy(q);let ce=rt(0,-.03,-.075).applyQuaternion(q);Z.position.copy(T).sub(ce),he.position.copy(Z.position).addScaledVector(le,-.075*Q),u(A,"Left",rt(0,0,.325).applyQuaternion(q).add(he.position),xt(A,"Left"),1),Pn(A,"L","griff");let de=L.schuss&&s.s%4<.35?1-s.s%4/.35:0;de>0&&Je<oe&&ue.funkel(rt(0,.052,.72).applyQuaternion(q).add(Z.position),1.1*de,I(26*de,15*de,6*de))},butterTelefon(A){let L=G(A,"Head"),Q=.006*en(s.s*Ln),le=t.butterstapel;le.visible=!0,le.scale.setScalar(1.05),le.position.copy(L).add(Gt(A,rt(-.17,.028+Q,.016))),le.rotation.set(0,tn(A)+.31,Ln/2+.17+.035*en(s.s*Ln),"YXZ");let E=new an().setFromEuler(new Rn(-.05,tn(A)+1.36,.1,"YXZ"));u(A,"Right",L.add(Gt(A,rt(-.237,-.064+Q,.047))),xt(A,"Right",-.74),1,Zl("R",E)),Pn(A,"R",[.3,.23,.24,.25,.31]),A.g.updateMatrixWorld(!0)},butterFaecher(A,L="Left"){let Q=L==="Left"?1:-1,le=en(s.s*Ln),E=G(A,"Neck").add(Gt(A,rt(Q*(.21+.05*le),-.08+.04*le,.33)));u(A,L,E,xt(A,L),1),Pn(A,L[0],"griff"),A.g.updateMatrixWorld(!0);let T=t.butterfaecher;T.visible=!0,T.position.copy(Dr(A,L[0],rt(0,0,0))),T.rotation.set(-.12,tn(A)-Q*.15,-Q*.1+.25*le,"YXZ")},butterRegen(A){let L=s.s*2%1,Q=Ql(0,.5,L)*(1-Ql(.55,1,L)),le=G(A,"Neck"),E=le.clone().add(Gt(A,rt(.05,-.3,.38))),T=t.butterstapel;u(A,"Left",E.clone().add(Gt(A,rt(.055,-.045,-.02))),xt(A,"Left"),1),Pn(A,"L","offen"),T.visible=!0,T.scale.setScalar(1.22),T.position.copy(E),T.rotation.set(.12,tn(A)+.15,0,"YXZ");let Z=E.clone().add(Gt(A,rt(-.06+.03*Q,.125+.05*Q,-.02+.17*Q)));u(A,"Right",Z,xt(A,"Right",-.5),1),Pn(A,"R","offen"),xe.visible=!0;let he=xe.count,ce=s.s*4;for(let de=0;de<he;de++){let Le=Wd(ce)-de,ie=(ce-Le)*.25*60/95;if(Le<0||ie<0){xe.setMatrixAt(de,ve);continue}let Ge=rt((mn(Le)-.5)*2,2+mn(Le+3)*1.7,.25+mn(Le+7)*1).applyAxisAngle(au,tn(A)),ge=E.clone().add(rt(0,.08,0)).addScaledVector(Ge,ie);ge.y-=4.9*ie*ie,ge.y<.01&&(ge.y=.008),q.setFromEuler(new Rn(ge.y<.012?0:ie*(7+mn(Le+1)*6),mn(Le+2)*6,ge.y<.012?0:ie*(4+mn(Le+5)*5))),_.compose(ge,q,rt(1,1,1)),xe.setMatrixAt(de,_)}xe.instanceMatrix.needsUpdate=!0},geld(A=1,L=-3.4){X.visible=!0,X.material.uniforms.m.value.set(0,0,L),X.material.uniforms.an.value=A},berg(A,L,Q=0){te.visible=!0,te.position.set(A,0,L),te.rotation.y=Q},qualm(A=1){if(!N.visible)return;Ce.visible=!0;let L=Ce.geometry.attributes.d,Q=rt(0,0,0);for(let le=0;le<Pe;le++){let E=(mn(le+.5)+s.t*(.55+.3*mn(le+2)))%1,T=le%2?1:-1;Q.set(T*(.86+E*.5*mn(le+4)),.18+E*(.55+mn(le+6)*.7),-1.42-E*(1.4+mn(le+8)*1.6)).applyAxisAngle(au,N.rotation.y).add(N.position),Ce.setMatrixAt(le,_.makeTranslation(Q.x,Q.y,Q.z)),L.setXYZW(le,mn(le+3)*6+s.t*(mn(le)-.5),.5+E*2.3,en(Ln*Math.pow(E,.6))*.55*A,0)}L.needsUpdate=Ce.instanceMatrix.needsUpdate=!0,Ce.material.uniforms.f.value.copy(a[1]).multiplyScalar(.1).add(new Oe().copy(a[2]).multiplyScalar(.08)).add(new Oe().copy(a[0]).multiplyScalar(.1))},wald(A){for(let[L,Q,le,E]of A){if(R>=M.length-6)break;let T=t["stange"+(3+R)],Z=M[6+R++];if(!T||!Z)break;let he=L*Hd(1,s.breit,.75);T.visible=Z.visible=!0,T.position.set(he,(E||0)+.54,Q),T.scale.set(1.1,1.55,1.1),T.rotation.set(-.08,.12*en(he*3),.1*en(s.s*Ln/4+L*2),"YXZ"),Z.quaternion.copy(T.quaternion),Z.position.set(0,.78,0).applyQuaternion(T.quaternion).add(T.position),Z.scale.set(L>0?-1.12:1.12,1.12,1),Z.userData.u.ze.value=s.t+L,Z.userData.u.wu.value=1,Z.material.map.offset.set(le%3/3,le<3?.5:0)}},funkel(A,L,Q){Je>=oe||(B.setMatrixAt(Je,_.makeScale(L,L,L).setPosition(A)),B.setColorAt(Je++,Q))},eis(){for(let[A,L]of[...d,v].entries()){if(!L||!L.g.visible)continue;let Q=L.g.position.distanceTo(r.position),le=qd(Q*.036,.022,.22)*(r.fov/38);(L===v?[["Head",.075,-.045,.03],["Hips",.02,.07,.13],["LeftForeArm",0,-0,0,"LeftHand"]]:[["Spine1",.004,A===1?-.02:.03,.215],["Spine1",.055,.09,.17],["Spine1",-.05,.05,.19],["LeftHand",0,.02,0],["RightHand",0,.02,0]]).forEach(([T,Z,he,ce],de)=>{let Le=(s.t*(1.1+.5*mn(de+A*7))+mn(de*3+A))%1,ie=Le<.22?en(Le/.22*Ln):0;if(ie<.05)return;let Ge=rt(Z,he,ce).applyMatrix4(c(L,T).matrixWorld);ue.funkel(Ge,le*(.6+.6*ie),I(5*ie,5*ie,5.6*ie))})}},michelle(A,L,Q,le="sal1",E=0,T={}){if(v)return f(v,{x:A,z:L,r:Q,c:le,ab:E,h:[["offen","locker","zeig"],["offen","hoernli","locker"]],froh:.45,wi:1.1,bl:.55,hoch:.3,...T})},becher(A,L,Q,le,E=-1.35){let T=t.riese,Z=t.teller;T.visible=Z.visible=!0;let he=s.t*.35;for(let _e of[T,Z])_e.position.set(A,0,L),_e.rotation.y=he;T.material.userData.u.lampe.value.x=Hd(Q,le,s.k),Z.material.userData.u.lampe.value.z=3+3*o(0,3);let ce=s.s*Ln,de=.88+.13*en(ce*.5),Le=.335+(de-.1)*.127+.03,ie=E+Ln+.42*en(ce)+.05,Ge=.86,ge=ue.michelle(A-en(E)*-Ge*-1,L+Va(E)*-Ge*-1,E,"steh",2,{eng:1,wi:1.5,bl:.35,froh:.6});return{ho:de,ra:Le,w:ce}}};return{A:ue,vorher:()=>{Bt=be=Et=je=Je=R=0;for(let A of W)A.visible=!1;X.visible=te.visible=xe.visible=Ze.visible=Ce.visible=qe.visible=!1,Ze.material.uniforms.x.value.forEach(A=>A.set(0,-9,0))},nachher:()=>{ue.eis();for(let A=Je;A<oe;A++)B.setMatrixAt(A,ve);if(B.instanceMatrix.needsUpdate=B.instanceColor.needsUpdate=!0,B.count=oe,X.visible){let A=X.material.uniforms;A.ze.value=s.t,A.li.value.copy(a[1]).add(a[2]).multiplyScalar(.1).add(new Oe(.62,.58,.52))}Ze.material.uniforms.ze.value=s.t},giessen:It,v:rt,or:G,dr:Gt,pol:xt,D:t}}var Yd=60/95,ec=Yd*4,ou=.15,lu=68,lt=Math.sin,On=Math.cos,Tt=Math.PI,Nr=Math.abs,ni=Math.min,En=Math.max,Bi=Math.floor,wi=(i,e=0,t=1)=>i<e?e:i>t?t:i,O=(i,e,t)=>i+(e-i)*t,Zt=(i,e,t)=>(t=wi((t-i)/(e-i)),t*t*(3-2*t)),gi=i=>{let e=lt(i*127.1+311.7)*43758.5453;return e-Bi(e)},Ga=(i,e=0)=>lt(i*1.7+e)*.5+lt(i*2.9+e*2.3)*.3+lt(i*5.3+e*4.1)*.2,nt=(i,e,t)=>new Oe().setRGB(i,e,t,wr),ks=i=>new Oe(i),z1=["#f8d6b4","#efc096","#d89e6e","#a86e46","#7c4c2e"],O1=["#1a1a24","#2a1c18","#4a2c1a","#7a4a22","#c88a3a","#f0cc6a","#b84a1e","#9a9aa8","#ff7ab8","#4ab4f0"],tc=["#f4f6fc","#1f2433","#8a94ac","#e0143c","#ff8a2a","#ffd24a","#3ab86a","#0f5a4a","#22b8b0","#3a8af0","#2c4482","#7a4af0","#ff7ab8","#8a5a30"];async function Zd(i){let e=i.weg||"./",t=i.stufe??2,n=new Wl({canvas:i.leinwand,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!i.fest});n.shadowMap.enabled=!0,n.shadowMap.type=Xr,n.toneMapping=Si,n.outputColorSpace=wr,n.info.autoReset=!1;let r=new $l(n,{msaa:t>1?4:t?2:0,dof:t>1?22:t?12:0}),s=new Hr;s.background=new Oe(0,0,0);let a=new kn(35,1,.06,140),o=0,l=()=>i.fort?.(ni(1,++o/21)),c=(x,C={})=>new Promise((se,fe)=>new Ma().load(e+x,ee=>{ee.anisotropy=8,Object.assign(ee,C),l(),se(ee)},null,fe));await Promise.all([Ld(e,l,Oa),su(e,l,Oa),su(e,l,Oa,"haare_f")]);let u=await(await fetch(e+"saetze.json")).json(),[f,h,d,v,M,m]=await Promise.all([c("haut_f.webp"),c("haut_h.webp"),c("haut_d.webp"),c("druck.webp"),c("graffiti.webp"),fetch(e+"lippen.bin").then(x=>x.arrayBuffer())]),g=new Uint8Array(m),b=zd(t?512:256),D={};for(let[x,C,se]of[["p","perron",.75],["u","unterfuehrung",.9],["v","vorplatz",1]])D[x]=await Od(e,C,u,{gunzipSync:Oa,ra:b,at:M,N:t?2048:1024,naess:se}),D[x].visible=!1,s.add(D[x]),l();let I=await Promise.all([c("../fest/nacht.webp"),c("../fest/stadt.webp")]).then(([x,C])=>{let se=new mr(72,72,43,48,1,!0,-2,4),fe=new kt(se,new on({side:Vn,depthWrite:!1,uniforms:{a:{value:x},b:{value:C},h:{value:s.background}},vertexShader:"varying vec2 u;void main(){u=vec2(1.-uv.x,uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D a;uniform sampler2D b;uniform vec3 h;void main(){vec3 c=texture2D(a,u).rgb,d=texture2D(b,u).rgb;float r=smoothstep(0.,.05,u.x)*smoothstep(1.,.95,u.x);gl_FragColor=vec4(h+(c*c*1.5+d*d*1.6)*r,1.);}"}));return fe.position.set(0,19.5,-4),fe.renderOrder=-5,fe.visible=!1,s.add(fe),fe}).catch(()=>null),P=x=>{let C=new Sa(16777215,0,26,.55,.75,2);return s.add(C,C.target),x&&(C.castShadow=!0,C.shadow.mapSize.set(t>1?2048:1024,t>1?2048:1024),C.shadow.camera.near=.8,C.shadow.camera.far=18,C.shadow.bias=-6e-4,C.shadow.normalBias=.012,C.shadow.radius=3),C},w=P(1),p=P(),S=P(),F=tu.value,N={},H,Y,k=(x,C=1.35,se=0)=>{H??(H=new Lr(24,{type:zn})),Y??(Y=new gr(.1,120,H));let fe=[];for(let ee=0;ee<3;ee++){F.forEach((st,Qe)=>st.setScalar(Qe===ee?1:0)),ka.value=ee?0:.4,Y.position.set(0,C,se),Y.update(n,s);let Me=24,Ie=Array.from({length:9},()=>[0,0,0]),me=new Float32Array(Me*Me*4),Ue=0;for(let st=0;st<6;st++){n.readRenderTargetPixels(H,0,0,Me,Me,me,st);for(let Qe=0;Qe<Me;Qe++)for(let ze=0;ze<Me;ze++){let Xe=(ze+.5)/Me*2-1,Be=(Qe+.5)/Me*2-1,ft=[[-1,-Be,Xe],[1,-Be,-Xe],[-Xe,1,Be],[-Xe,-1,-Be],[-Xe,-Be,1],[Xe,-Be,-1]][st],dt=Math.hypot(...ft),[Pt,Ut,zt]=ft.map(Wt=>Wt/dt),Ht=4/(dt*dt*dt*Me*Me);Ue+=Ht;let sn=[.282095,.488603*Ut,.488603*zt,.488603*Pt,1.092548*Pt*Ut,1.092548*Ut*zt,.315392*(3*zt*zt-1),1.092548*Pt*zt,.546274*(Pt*Pt-Ut*Ut)],cn=(Qe*Me+ze)*4;for(let Wt=0;Wt<9;Wt++)for(let $t=0;$t<3;$t++)Ie[Wt][$t]+=ni(me[cn+$t],40)*sn[Wt]*Ht}}fe.push(Ie)}return fe},X=x=>{for(let C in D)D[C].visible=C===x;I&&(I.visible=x==="v")},$=nt(1,1,1),ne=(x,C,se,fe,ee,Me)=>[$,x,C,se,fe,ee,Me,$],W={haut:h,druckT:v},re=[ts({...W,kopf:"mamba",morph:1,pal:ne(nt(.014,.014,.016),nt(.011,.012,.015),nt(.75,.75,.73),nt(.02,.024,.032),nt(.018,.013,.01),nt(.7,.52,.41)),gold:1,druck:-1,teile:["haende","dekollete","hoodie","kapuze","kordel","tasche","trainer","streifen","schuh","senkel","muetze_m","bommel","brille_m","kette_m","panzer_m","schmuck"],pelze:["bart_m","braue_m"]}),ts({...W,kopf:"jeko",morph:1,druck:1,pal:ne(nt(.13,.045,.42),nt(.1,.105,.12),nt(.75,.18,.02),nt(.55,.012,.03),nt(.055,.028,.013),nt(.86,.72,.64)),teile:["haende","dekollete","hoodie","kapuze","kordel","tasche","shorts","beine","schuh","senkel","hoerer_j","kette_m","panzer_m","schmuck"],gold:1,pelze:["haar_j","bart_sj","braue_j"],groesse:1.05}),ts({...W,kopf:"maho",morph:1,druck:0,pal:ne(nt(.42,.012,.022),nt(.035,.065,.17),nt(.75,.75,.73),nt(.48,.012,.022),nt(.02,.012,.008),nt(.66,.48,.36)),teile:["haende","arme","dekollete","trikot","kragen_t","jeans","schuh","senkel","kappe_m","kette_t","kette_h","panzer_t","schmuck"],gold:1,pelze:["haar_h","bart_sh","bart_z","braue_h"],groesse:.98})],K=(x,C,se,fe=-1,ee=1,Me)=>ts({...W,haut:x==="afro"?d:h,kopf:x+(t>1,"_g"),druck:fe,pal:se,teile:["haende_g","schuh_g",...C],pelze:Me,groesse:ee}),te=nt(.03,.03,.034),ye=nt(.72,.72,.7),xe=nt(.78,.62,.52),Ze=nt(1,1,1),oe=nt(.55,.38,.27),B=[K("afro",["puffer_g","kragen_p","trainer_g","muetze_a","kette_p"],ne(nt(.55,.17,.01),te,ye,te,te,Ze)),K("neutral",["hoodie_g","kapuze","jeans_g","muetze_n","brille_n"],ne(nt(.02,.09,.055),nt(.04,.06,.13),ye,nt(.02,.09,.055),te,oe),3),K("afro",["trikot_g","arme_g","shorts_g","beine_g","kappe_a"],ne(ye,te,nt(.5,.01,.02),te,te,Ze),6,1.03),K("neutral",["puffer_g","kragen_p","jeans_g","kappe_n"],ne(nt(.02,.05,.28),te,ye,ye,te,xe),-1,.96),K("neutral",["hoodie_g","kapuze","trainer_g","hoerer_n","brille_n"],ne(nt(.35,.33,.3),te,nt(.4,.02,.02),nt(.02,.02,.02),nt(.05,.03,.01),xe),4,1.01,["haar_n"]),K("neutral",["trikot_g","arme_g","jeans_g","kappe_n","bart_n".slice(0,0)||"brille_n"],ne(te,te,te,te,te,oe),5,1.02),K("neutral",["puffer_g","kragen_p","trainer_g","brille_n","hoerer_n"],ne(nt(.05,.05,.055),nt(.06,.055,.05),ye,te,nt(.25,.24,.22),xe),7,.99,["haar_n"]),K("afro",["trikot_g","arme_g","jeans_g","hoerer_n".replace("_n","_n")],ne(te,nt(.05,.05,.06),ye,te,te,Ze),5,1)],Pe=ts({frau:1,haut:f,druckT:v,druck:8,kopf:"michelle",morph:1,iris:nt(.05,.13,.05),pal:ne(nt(.012,.045,.26),$,nt(.012,.012,.016),nt(.014,.03,.13),nt(.115,.03,.01),nt(.96,.9,.86)),teile:["haende_f","dekollete_f","anzug_f","zip_f","stiefel_f","sohle_f","creolen_f","reifen_f","guertel_f","kappe_f","brille_f"],pelze:["braue_f","haar_f"],groesse:1.02}),Ce=i.figur||[1,3,2,0,0,2,3,1,5,1,10,0,0,0],Re=Ce[0],qe=Re>2,qt=ks(z1[Re]),Ve=qe?nt(.105,.045,.022):nt(.66,.42,.3),pt=Ce[5],Lt=pt===2?["muetze_n"]:pt===6?["hoerer_n"]:pt?["kappe_n"]:[],vt=[["hoodie","kapuze","kordel","tasche"],["trikot","kragen_t","arme","dekollete"],["puffer","kragen_p"]][Ce[7]%3],ht=[["jeans"],["trainer"],["shorts","beine"]][Ce[9]%3],it=ts({...W,haut:qe?d:h,kopf:"neutral",morph:1,druck:Ce[7]%3===2?-1:2,pal:ne(ks(tc[Ce[8]%14]),ks(tc[Ce[10]%14]),ks(tc[Ce[11]%14]),ks(tc[Ce[6]%14]),ks(O1[Ce[2]%10]),nt(wi(qt.r/Ve.r,.2,1.5),wi(qt.g/Ve.g,.2,1.5),wi(qt.b/Ve.b,.2,1.6))),teile:["haende","schuh","senkel",...vt,...ht,...Lt,...Ce[3]?["brille_n"]:[],...Ce[16]===3?["kette_t"]:[]],pelze:["braue_n",...Ce[1]&&pt!==2&&(!pt||pt===6)?["haar_n"]:Ce[1]?["haar_u"]:[],...Ce[4]?["bart_n"]:[]]});it.o.pelze.length;let Kt=[...re,...B,it,Pe];t<2&&B.forEach(x=>x.fern.castShadow=!1),Kt.forEach(x=>{x.g.visible=!1,x.boden=(x.o.frau?.856:.8347)*(x.o.groesse||1),s.add(x.g),x.pelz=x.netze.find(C=>C!==x.fern&&!x.nah.includes(C)),x.haare=[...x.o.pelze||[],...x===Pe?["wimper_f"]:[]].map(C=>Vd(C,x,x.o.pal[5],{teil:(x===it||x===Pe||re.includes(x)?1:.4)*(t>1?1:t?.6:.3)})),x.haare.forEach(C=>s.add(C))});let We={},It=(x,C=x,se={})=>{let fe=Dd(x,{haut:h,druckT:v,...se});return fe.visible=!1,s.add(fe),We[C]=fe,fe},Dt=ne(nt(.1,.01,.22),$,$,$,$,$),Vt=new ci;s.add(Vt),Vt.visible=!1;let rt=It("auto","auto",{pal:Dt,lack:1});Vt.add(rt),rt.visible=!0;let tn=rt.material.userData.u.lampe.value,G=[[.86,1.52],[-.86,1.52],[.86,-1.42],[-.86,-1.42]].map(([x,C],se)=>{let fe=It("rad","rad"+se);return fe.visible=!0,fe.position.set(x,.34,C),Vt.add(fe),fe});{let x=document.createElement("canvas");x.width=600,x.height=400;let C=x.getContext("2d");C.fillStyle="#e8e8e4",C.font="400 74px Dreh,Impact,sans-serif",C.textAlign="center",C.fillText("ULTIMATES",300,96),C.font="700 40px Inter,sans-serif",C.fillText("SZENE 7   TAKE 99",300,196),C.fillText("REGIE  M. FUCHS",300,276),C.fillText("BAHNHOF LUZERN",300,352);for(let ee of[126,222,300])C.fillRect(24,ee,552,4);let se=new pr(x),fe=new kt(new yn(.29,.193),new ui({map:se,transparent:!0,roughness:.9}));fe.visible=!1,fe.position.set(.0204,1.42,.4668),fe.rotation.y=.06,s.add(fe),We.schrift=fe}let Gt={value:new Oe(9,8.6,8)};for(let x of["kamera","megafon","klappe","klappe_arm","blaster","stuhl","stange"])It(x);It("kamera","kamera2"),It("stange","stange2");for(let x=0;x<3;x++)It("softbox","sb"+x,{lampF:Gt.value});for(let x=0;x<4;x++)It("fresnel","fr"+x,{lampF:Gt.value});for(let x=0;x<6;x++)It("taube","ta"+x);let xt=new kt(new yn(3.6,6.6),new on({transparent:!0,depthWrite:!1,blending:bi,uniforms:{f:{value:new Oe}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform vec3 f;void main(){vec2 q=abs(u)-vec2(.42,.62);float d=length(max(q,0.))+min(max(q.x,q.y),0.);float a=exp(-abs(d)*7.);gl_FragColor=vec4(f*a*(1.-smoothstep(.75,1.,max(abs(u.x),abs(u.y)))),1.);}"}));xt.rotation.x=-Tt/2,xt.position.y=.015,Vt.add(xt);let Bt=(()=>{let x=document.createElement("canvas");x.width=1536,x.height=512;let C=x.getContext("2d"),se=(Ie,me)=>{C.save(),C.translate(Ie%3*512,Bi(Ie/3)*256),C.beginPath(),C.rect(0,0,512,256),C.clip(),me(),C.restore()};se(0,()=>{C.fillStyle="#d5121e",C.fillRect(0,0,512,256),C.fillStyle="#fff",C.fillRect(226,48,60,160),C.fillRect(176,98,160,60)}),se(1,()=>{C.fillStyle="#1f6fd0",C.fillRect(0,0,256,256),C.fillStyle="#f6f7fa",C.fillRect(256,0,256,256)});let fe=(Ie,me,Ue)=>{C.fillStyle="#fff",C.beginPath(),C.moveTo(Ie-Ue*.42,me-Ue*.5),C.lineTo(Ie+Ue*.42,me-Ue*.5),C.lineTo(Ie+Ue*.3,me+Ue*.6),C.lineTo(Ie-Ue*.3,me+Ue*.6),C.fill(),C.beginPath(),C.roundRect(Ie-Ue*.5,me-Ue*.68,Ue,Ue*.2,Ue*.05),C.fill(),C.fillStyle="#b4141e",C.fillRect(Ie-Ue*.38,me-Ue*.12,Ue*.76,Ue*.34)};se(2,()=>{C.fillStyle="#b4141e",C.fillRect(0,0,512,256),fe(256,130,150)});let ee=(Ie,me,Ue,st)=>{C.fillStyle=st;for(let[Qe,ze]of[[-90,1],[-50,.9],[-130,.9],[-12,.7],[-168,.7],[22,.42],[158,.42]]){let Xe=Qe*Tt/180,Be=[],ft=[];for(let dt=0;dt<13;dt++){let Pt=dt/12,Ut=lt(Tt*Pt**.8)*.13*ze*Ue*(1+.25*(dt%2)),zt=Ie+On(Xe)*Pt*ze*Ue,Ht=me+lt(Xe)*Pt*ze*Ue;Be.push([zt-lt(Xe)*Ut,Ht+On(Xe)*Ut]),ft.push([zt+lt(Xe)*Ut,Ht-On(Xe)*Ut])}C.beginPath(),[...Be,...ft.reverse()].forEach((dt,Pt)=>Pt?C.lineTo(...dt):C.moveTo(...dt)),C.fill()}C.fillRect(Ie-4,me,8,Ue*.42)};se(3,()=>{let Ie=C.createLinearGradient(0,0,512,0);Ie.addColorStop(0,"#0d8a3c"),Ie.addColorStop(.5,"#f2c410"),Ie.addColorStop(1,"#d0141e"),C.fillStyle=Ie,C.fillRect(0,0,512,256),ee(256,160,120,"#0a2814")}),se(4,()=>{C.fillStyle="#0d0d10",C.fillRect(0,0,512,256),C.fillStyle="#f4f2ea",C.beginPath(),C.arc(256,104,70,0,7),C.fill(),C.beginPath(),C.roundRect(214,140,84,62,12),C.fill(),C.fillStyle="#0d0d10";for(let Ie of[-1,1])C.beginPath(),C.ellipse(256+Ie*28,108,19,22,Ie*.2,0,7),C.fill();C.beginPath(),C.moveTo(256,128),C.lineTo(246,148),C.lineTo(266,148),C.fill();for(let Ie=0;Ie<5;Ie++)C.fillRect(224+Ie*15,168,4,34)}),se(5,()=>{C.fillStyle="#3a12a0",C.fillRect(0,0,512,256),C.fillStyle="#ffd24a",C.font='900 92px "Dela Gothic One",Impact,sans-serif',C.textAlign="center",C.textBaseline="middle",C.fillText("ULTIS",256,134)});let Me=new pr(x);return Me.anisotropy=8,Me.colorSpace=Un,Me})(),be=x=>{let C=new yn(1.35,.82,26,12);C.translate(.675+.012,1.3,0);let se={ze:{value:0},wu:{value:1}},fe=new ui({map:Bt.clone(),side:An,roughness:.75});fe.map.repeat.set(1/3,1/2),fe.map.offset.set(x%3/3,x<3?.5:0),fe.map.needsUpdate=!0,fe.emissive=new Oe(.1,.1,.1),fe.emissiveMap=fe.map,fe.onBeforeCompile=Me=>{Object.assign(Me.uniforms,se,{sh:Oi.sh}),Me.vertexShader=`uniform float ze;uniform float wu;
`+Me.vertexShader.replace("#include <beginnormal_vertex>","float fx=position.x/1.35;float ph=position.x*5.2-ze*7.5;float am=.115*fx*wu;vec3 objectNormal=normalize(vec3(-am*5.2*cos(ph+position.y*1.6),-am*1.6*cos(ph+position.y*1.6),1.));").replace("#include <begin_vertex>","vec3 transformed=position+vec3(-.06*fx*fx*wu*(1.+.5*sin(ze*3.)),-.10*fx*fx+.03*fx*sin(ph*.7),am*sin(ph+position.y*1.6)+am*.4*sin(ph*2.1+position.y*4.));"),Me.fragmentShader=`uniform vec3 sh[9];
`+Me.fragmentShader.replace("#include <aomap_fragment>","{vec3 wn=inverseTransformDirection(normal,viewMatrix);reflectedLight.indirectDiffuse+=max(vec3(0.),sh[0]*.886+1.023*(sh[1]*wn.y+sh[2]*wn.z+sh[3]*wn.x))*material.diffuseColor*.55;}")},fe.customProgramCacheKey=()=>"fahne";let ee=new kt(C,fe);return ee.castShadow=!0,ee.frustumCulled=!1,ee.visible=!1,ee.userData.u=se,s.add(ee),ee},Et=[0,1,2,3,4,5,0,1,2,5,1,3,4,2].map(be),je=be(1),Je=(()=>{let se=new Tn,fe=new Float32Array(560*3),ee=new Float32Array(560*3),Me=new Float32Array(560*2),Ie=[];for(let ze=0;ze<55;ze++)for(let Xe=0;Xe<10;Xe++){let Be=ze*10+Xe,ft=ze*10+(Xe+1)%10;Ie.push(Be,ft,Be+10,ft,ft+10,Be+10)}for(let ze=0;ze<56;ze++)for(let Xe=0;Xe<10;Xe++)Me.set([ze/56,Xe/10],(ze*10+Xe)*2);se.setAttribute("position",new Ct(fe,3)),se.setAttribute("normal",new Ct(ee,3)),se.setAttribute("uv",new Ct(Me,2)),se.setIndex(Ie);let me=new Fi({color:nt(.012,.013,.016),roughness:.28,clearcoat:.6,clearcoatRoughness:.25});me.onBeforeCompile=ze=>{Object.assign(ze.uniforms,{sh:Oi.sh}),ze.fragmentShader=`uniform vec3 sh[9];varying vec2 sU;
`+ze.fragmentShader.replace("#include <normal_fragment_maps>","{vec2 q=sU*vec2(230.,14.);q.x+=.5*mod(floor(q.y),2.);vec2 c=fract(q)-.5;normal=normalize(normal+.35*vec3(c.x,c.y,0.)*smoothstep(.1,.5,length(c)));diffuseColor.rgb*=.6+.8*(1.-smoothstep(.2,.55,length(c)));}").replace("#include <aomap_fragment>","{vec3 wn=inverseTransformDirection(normal,viewMatrix);reflectedLight.indirectDiffuse+=max(vec3(0.),sh[0]*.886+1.023*(sh[1]*wn.y+sh[2]*wn.z+sh[3]*wn.x))*material.diffuseColor*.32;}"),ze.vertexShader=`varying vec2 sU;
`+ze.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sU=uv;`)},me.customProgramCacheKey=()=>"schlange";let Ue=new kt(se,me);Ue.castShadow=!0,Ue.frustumCulled=!1,Ue.visible=!1,s.add(Ue);let st=[0,1].map(()=>{let ze=new kt(new qr(.0034,8,6),new Wr({color:nt(.9,.5,.02)}));return Ue.add(ze),ze}),Qe=new kt(new Ji(.004,.0015,.05),new Wr({color:nt(1.2,.02,.03)}));return Ue.add(Qe),{s:Ue,neu(ze,Xe){let Be=ze.b,ft=($t,Qt,ri,Jn)=>new z(Qt,ri,Jn).applyMatrix4(Be[Yt[$t]].matrixWorld),dt=lt(Xe*1.3),Pt=[ft("LeftArm",.1,-.16+.02*dt,.04),ft("LeftArm",.05,-.02,.085),ft("LeftShoulder",.13,.085,.045),ft("Neck",.085,.03,-.045),ft("Neck",-.015,.035,-.125),ft("Neck",-.115,.02,-.05),ft("RightShoulder",-.13,.095,.075),ft("RightShoulder",-.15,0,.17),ft("RightShoulder",-.14+.02*dt,-.1,.19),ft("RightShoulder",-.09+.03*dt,-.15+.02*lt(Xe*2),.225),ft("RightShoulder",-.05+.05*dt,-.1+.02*lt(Xe*2),.29),ft("RightShoulder",-.04+.08*dt,-.05+.03*lt(Xe*2),.36)],Ut=new xa(Pt,!1,"centripetal"),zt=new z(0,1,0),Ht=new z,sn=new z,cn=new z,Wt=new z;for(let $t=0;$t<56;$t++){let Qt=$t/55;Ut.getPointAt(Qt,Ht),Ut.getTangentAt(Qt,sn),cn.crossVectors(sn,zt).normalize(),Wt.crossVectors(cn,sn).normalize(),zt.copy(Wt);let ri=(.021*Zt(0,.35,Qt)+.004)*(Qt>.9?O(1,1.32,lt((Qt-.9)*10*Tt)):1)*(Qt>.985?.45:1)*(Qt>.86&&Qt<.92?.86:1),Jn=Qt>.9?.72:1;for(let si=0;si<10;si++){let Fn=si/10*2*Tt,vi=On(Fn),Ei=lt(Fn),sr=($t*10+si)*3;for(let[ar,Ur,Gi]of[[0,cn.x,Wt.x],[1,cn.y,Wt.y],[2,cn.z,Wt.z]])fe[sr+ar]=Ht.getComponent(ar)+(Ur*vi+Gi*Ei*Jn)*ri,ee[sr+ar]=Ur*vi+Gi*Ei}$t===53&&(st[0].position.copy(Ht).addScaledVector(cn,.021).addScaledVector(Wt,.01),st[1].position.copy(Ht).addScaledVector(cn,-.021).addScaledVector(Wt,.01)),$t===55&&(Qe.position.copy(Ht).addScaledVector(sn,.02),Qe.lookAt(Ht.clone().add(sn)),Qe.visible=Xe*1.6%1<.28)}se.attributes.position.needsUpdate=se.attributes.normal.needsUpdate=!0}}})(),R=(()=>{let C=new Uint8Array(65536),se=[...Array(4)].map((ee,Me)=>{let Ie=4<<Me,me=Array.from({length:Ie*Ie},Math.random);return(Ue,st)=>{Ue*=Ie,st*=Ie;let Qe=Bi(Ue),ze=Bi(st),Xe=Ue-Qe,Be=st-ze;Xe=Xe*Xe*(3-2*Xe),Be=Be*Be*(3-2*Be);let ft=(dt,Pt)=>me[dt%Ie+Pt%Ie*Ie];return O(O(ft(Qe,ze),ft(Qe+1,ze),Xe),O(ft(Qe,ze+1),ft(Qe+1,ze+1),Xe),Be)}});for(let ee=0;ee<128;ee++)for(let Me=0;Me<128;Me++){let Ie=Me/128,me=ee/128,Ue=1-ni(1,Math.hypot(Ie-.5,me-.5)*2),st=se[0](Ie,me)*.5+se[1](Ie,me)*.25+se[2](Ie,me)*.15+se[3](Ie,me)*.1,Qe=(ee*128+Me)*4;C[Qe]=C[Qe+1]=C[Qe+2]=255,C[Qe+3]=255*wi(Zt(0,.7,Ue)*(st*1.9-.45))}let fe=new hi(C,128,128);return fe.magFilter=dn,fe.minFilter=di,fe.generateMipmaps=!0,fe.needsUpdate=!0,fe})(),_=t?26:12,q=new Kn(new yn(1,1),new on({transparent:!0,depthWrite:!1,uniforms:{t:{value:R},f1:{value:new Oe},f2:{value:new Oe},f3:{value:new Oe},st:{value:1}},vertexShader:"attribute vec4 d;varying vec2 u;varying float a;varying float m;varying vec3 w;void main(){vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);float q=cos(d.x),s=sin(d.x);vec2 p=mat2(q,s,-s,q)*position.xy*d.y;u=uv;a=d.z*smoothstep(.25,1.6,-c.z);m=d.w;c.xy+=p;w=vec3(uv-.5,0.);gl_Position=projectionMatrix*c;}",fragmentShader:"varying vec2 u;varying float a;varying float m;uniform sampler2D t;uniform vec3 f1;uniform vec3 f2;uniform vec3 f3;uniform float st;void main(){float k=texture2D(t,u).a*a*st;vec3 c=mix(f1,f2,m)*(.6+.8*u.y)+f3*.5;gl_FragColor=vec4(c,k);}"}),_);q.geometry.setAttribute("d",new Qn(new Float32Array(_*4),4)),q.frustumCulled=!1,q.renderOrder=5,s.add(q);let ve=new on({transparent:!0,depthWrite:!1,blending:bi,side:An,uniforms:{ra:{value:b},ze:Kl},vertexShader:"attribute vec3 f;varying vec3 vF;varying vec2 u;varying float k;varying vec3 vp;void main(){u=uv;vF=instanceColor;vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vec3 n=normalize(mat3(instanceMatrix)*normal);k=abs(dot(n,normalize(cameraPosition-w.xyz)));vp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"varying vec3 vF;varying vec2 u;varying float k;varying vec3 vp;uniform sampler2D ra;uniform float ze;void main(){float n=texture2D(ra,vec2(vp.x+vp.z,vp.y)*.09+vec2(ze*.02,-ze*.012)).a*.7+.55*texture2D(ra,vec2(vp.x-vp.z,vp.y)*.21+ze*.03).g;gl_FragColor=vec4(vF*pow(max(k,0.),2.2)*pow(max(u.y,0.),1.6)*n*.55,1.);}"}),ue=new mr(.06,1,1,28,1,!0);ue.translate(0,-.5,0);let we=10,Te=new Kn(ue,ve,we);Te.instanceColor=new Qn(new Float32Array(we*3),3),Te.frustumCulled=!1,Te.renderOrder=6,s.add(Te);let A=new Kn(new yn(1,1),new on({transparent:!0,depthWrite:!1,blending:bi,uniforms:{},vertexShader:"varying vec2 u;varying vec3 f;void main(){u=uv*2.-1.;f=instanceColor;vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);float s=length(instanceMatrix[0].xyz);c.xy+=position.xy*s;c.z+=.12;gl_Position=projectionMatrix*c;}",fragmentShader:"varying vec2 u;varying vec3 f;void main(){float d=length(u);float a=exp(-d*7.)*1.2+exp(-d*2.6)*.10*(1.-smoothstep(.7,1.,d));gl_FragColor=vec4(f*a,1.);}"}),we);A.instanceColor=new Qn(new Float32Array(we*3),3),A.frustumCulled=!1,A.renderOrder=7,s.add(A);let L=(x,C,se,fe)=>{let ee=new Kn(se,C,x);return ee.geometry.setAttribute("s",new Qn(new Float32Array(Array.from({length:x*4},Math.random)),4)),ee.frustumCulled=!1,ee.renderOrder=fe,ee.visible=!1,s.add(ee),ee},Q=L(150,new on({transparent:!0,depthWrite:!1,blending:bi,uniforms:{t:{value:R},ze:{value:0},an:{value:0},x:{value:[new z,new z,new z,new z]}},vertexShader:"attribute vec4 s;uniform float ze;uniform float an;uniform vec3 x[4];varying vec2 u;varying float l;varying float a;void main(){u=uv;l=fract(s.x+ze*(1.5+s.y*.6));int k=int(s.z*3.999);vec3 p=x[k];float h=l*4.4*an;p.y+=h;p.x+=(s.w-.5)*(.12+l*.9)*an;p.z+=(s.y-.5)*(.12+l*.7)*an;vec4 c=viewMatrix*vec4(p,1.);float q=s.w*6.28+ze*3.*(s.y-.5);c.xy+=mat2(cos(q),sin(q),-sin(q),cos(q))*position.xy*(.35+l*1.7)*an;a=smoothstep(0.,.08,l)*(1.-l)*an;gl_Position=projectionMatrix*c;}",fragmentShader:"uniform sampler2D t;varying vec2 u;varying float l;varying float a;void main(){float k=texture2D(t,u).a;k=k*k*a;vec3 f=mix(vec3(9.,4.6,1.3),vec3(3.4,.55,.05),smoothstep(.1,.7,l));gl_FragColor=vec4(f*k,1.);}"}),new yn(1,1),8),le=L(420,new on({transparent:!0,depthWrite:!1,blending:bi,uniforms:{ze:{value:0},an:{value:0},x:{value:[new z,new z]}},vertexShader:"attribute vec4 s;uniform float ze;uniform float an;uniform vec3 x[2];varying float a;varying vec2 u;vec3 ort(float l){vec3 p=x[s.z>.5?1:0];vec3 v=vec3((s.x-.5)*3.4,4.6+s.y*3.6,(s.w-.5)*3.4);float t=l*1.35;return p+v*t-vec3(0.,4.9*t*t,0.);}void main(){u=uv;float l=fract(s.w*7.3+s.x+ze*.75);vec4 c=viewMatrix*vec4(ort(l),1.),d=viewMatrix*vec4(ort(l+.018),1.);vec2 r=normalize(d.xy-c.xy+1e-5);float L=length(d.xy-c.xy)+.012;c.xy+=r*position.y*L*1.4+vec2(-r.y,r.x)*position.x*.012;a=(1.-l*l)*an*step(s.y,an);gl_Position=projectionMatrix*c;}",fragmentShader:"varying float a;varying vec2 u;void main(){gl_FragColor=vec4(vec3(9.,5.2,2.)*a*(1.-abs(u.x*2.-1.)),1.);}"}),new yn(1,1),9),E=L(520,new on({side:An,uniforms:{ze:{value:0},an:{value:0},li:{value:new Oe(1,1,1)},m:{value:new z}},vertexShader:"attribute vec4 s;uniform float ze;uniform vec3 m;varying vec3 f;varying float n;void main(){float l=ze*(.55+s.y*.35);vec3 p=m+vec3((s.x-.5)*13.+sin(ze*1.3+s.w*20.)*.35,8.5-mod(l+s.z*8.5,8.5),(s.w-.5)*11.+cos(ze*1.1+s.x*20.)*.35);float a=ze*(3.+s.x*5.)+s.y*9.,b=ze*(2.+s.w*4.)+s.z*9.;vec3 q=vec3(position.xy*vec2(.045,.028),0.);q=mat3(cos(b),0.,-sin(b),0.,1.,0.,sin(b),0.,cos(b))*(mat3(1.,0.,0.,0.,cos(a),sin(a),0.,-sin(a),cos(a))*q);n=abs(cos(a)*cos(b));f=s.z<.3?vec3(1.,.72,.12):s.z<.5?vec3(.9,.03,.08):s.z<.7?vec3(.1,.75,.25):s.z<.85?vec3(.1,.35,1.):vec3(.95);gl_Position=projectionMatrix*viewMatrix*vec4(p+q,1.);}",fragmentShader:"varying vec3 f;varying float n;uniform vec3 li;void main(){gl_FragColor=vec4(f*li*(.25+1.1*pow(max(n,0.),3.)),1.);}"}),new yn(1,1),2),T={t:0,b:0,s:0,sp:0,k:0,breit:1},Z=(x=0,C=5)=>{let se=((T.s+x)%1+1)%1;return Math.exp(-se*C)},he=(x=0,C=4)=>{let se=((T.s+x)/2%1+1)%1;return Math.exp(-se*2*C)},ce=new z,de=new z,Le=new z,ie=new an,Ge=new an,ge=new an,_e=new an,He=new z(0,0,1),_t=(x,C)=>{let se=x.b[Yt[C]];return se.updateWorldMatrix(!0,!1),se};function nn(x,C){x.parent.getWorldQuaternion(ge),_e.copy(ge).invert(),x.quaternion.premultiply(_e.multiply(C).multiply(ge))}function Fr(x,C,se=.8){let fe=_t(x,"Head");fe.getWorldPosition(ce),fe.getWorldQuaternion(ie),de.copy(He).applyQuaternion(ie),Le.copy(C).sub(ce).normalize();let ee=de.angleTo(Le);Ge.setFromUnitVectors(de,Le),ee>1.15&&(se*=En(0,1-(ee-1.15)/.8)),se*=ni(1,.95/En(ee,.01));let Me=new an;nn(x.b[Yt.Neck],Me.clone().slerp(Ge,se*.42)),_t(x,"Head").getWorldQuaternion(ie),de.copy(He).applyQuaternion(ie),Ge.setFromUnitVectors(de,Le),nn(x.b[Yt.Head],Me.clone().slerp(Ge,se*.75))}let qa={};function Ti(x,C,se,fe,ee=1,Me){let Ie=_t(x,C+"Arm"),me=x.b[Yt[C+"ForeArm"]],Ue=x.b[Yt[C+"Hand"]],st=x.o.groesse||1,Qe=me.position,ze=Ue.position,Xe=Qe.length()*st,Be=ze.length()*st,ft=new z().setFromMatrixPosition(Ie.matrixWorld),dt=se.clone().sub(ft),Pt=ni(dt.length(),(Xe+Be)*.995);dt.normalize();let Ut=wi((Xe*Xe+Pt*Pt-Be*Be)/(2*Xe*Pt),-1,1),zt=fe.clone().addScaledVector(dt,-fe.dot(dt)).normalize(),Ht=ft.clone().addScaledVector(dt,Xe*Ut).addScaledVector(zt,Xe*Math.sqrt(En(0,1-Ut*Ut))),sn=ft.clone().addScaledVector(dt,Pt),cn=(Wt,$t,Qt)=>{Wt.parent.updateWorldMatrix(!0,!1),Wt.parent.getWorldQuaternion(ie);let ri=$t.clone().normalize().applyQuaternion(ie);Ge.setFromUnitVectors(ri,Qt);let Jn=ie.clone().invert().multiply(Ge).multiply(ie);Wt.quaternion.slerp(Jn,ee),Wt.updateMatrixWorld(!0)};cn(x.b[Yt[C+"Arm"]],Qe,Ht.clone().sub(ft).normalize()),cn(me,ze,sn.clone().sub(Ht).normalize()),Me?(me.getWorldQuaternion(ie),Ue.quaternion.slerp(ie.invert().multiply(Me),ee)):Ue.quaternion.slerp(new an,ee*.7),Ue.updateMatrixWorld(!0)}let Hs=(x,C)=>g[wi(x,0,g.length/2-1)*2+C]/255,ns=0;function $n(x,C){if(!C){x.g.visible=!1;return}C.rap&&!T.star&&(T.star=x);let se=x.g;se.visible=!0;let fe=C.eng?1:T.breit;se.position.set((C.x||0)*fe,x.boden+(C.y||0),C.z||0),se.rotation.set(0,C.r||0,0);let ee=(T.s+(C.ab||0))*Yd*(C.te||1);Nd(x,C.c||"steh",ee,1,!!C.weg);let Me=x.b,Ie=Yt,me=C.wi??1,Ue=Z(C.n0||0,4.2),st=new Rn;Me[Ie.Spine].quaternion.multiply(ie.setFromEuler(st.set(.05*me*Ue,.06*me*lt(T.s*Tt/2+(C.ab||0)),.03*me*lt(T.s*Tt)))),Me[Ie.Head].quaternion.multiply(ie.setFromEuler(st.set(.16*me*Ue-.03,0,.04*me*lt(T.s*Tt/2)))),C.arm&&C.arm(x);let Qe=C.h||["locker","locker"],ze=Bi(T.s/2+(C.ab||0)),Xe=Be=>Array.isArray(Be)?Be[(ze%Be.length+Be.length)%Be.length]:Be;if(Pn(x,"L",Xe(Qe[0])),Pn(x,"R",Xe(Qe[1])),se.updateMatrixWorld(!0),C.ik&&C.ik(x),C.bl!==0&&Fr(x,C.ziel||a.position,C.bl??.8),x.kopf){let Be=x.kopf.morphTargetInfluences,ft=T.sp*30,dt=Bi(ft),Pt=ft-dt,Ut=(Gi,Ri)=>O(Hs(dt+Gi,Ri),Hs(dt+Gi+1,Ri),Pt),zt=C.rap?Ut(0,0):0,Ht=C.rap?Zt(.06,.96,zt*.58+Ut(1,0)*.28+Ut(-1,0)*.14):0,sn=Ut(0,1)*.56+Ut(1,1)*.28+Ut(2,1)*.16,cn=Kt.indexOf(x)+1,Wt=T.t+gi(cn)*13,Qt=Wt/(2.8+.9*gi(cn+4))%1,ri=Zt(0,.018,Qt)*(1-Zt(.018,.052,Qt)),Jn=lt(Wt*2.05+lt(Wt*.86)*.7);Be[0]=.018+.012*Jn+Ht*(.61-.19*sn),Be[1]=Ht*(1-sn)*.46,Be[2]=ni(.9,Ht*sn*.48+(C.froh||0)*.68),Be[3]=T.b>=58&&T.b<60?0:ri,Be[4]=C.boese??(C.rap?.29+.14*Ht:.1),Be[5]=C.hoch??.055+.045*Jn+(C.rap?.2*Ht+.08*Z(0,3):0),C.mund&&C.mund(Be);let si=_t(x,"Head"),Fn=Le.copy(a.position);si.worldToLocal(Fn).normalize();let vi=Wt*1.3,Ei=Bi(vi),sr=Zt(.03,.15,vi-Ei),ar=Gi=>O(gi(Ei+Gi),gi(Ei+Gi+1),sr)-.5,Ur=C.bl===0?0:.64;x.mat.userData.u.blick.value.set(wi(Fn.x*Ur,-.28,.28)+.11*ar(9),wi(Fn.y*Ur,-.16,.16)+.05*ar(31))}x.pelz&&(x.pelz.visible=!C.fern);for(let Be of["Left","Right"])ns<14&&(ce.setFromMatrixPosition(_t(x,Be+"Foot").matrixWorld),Jl.value[ns++].set(ce.x,ce.z+.04,.17,.62*wi(1.2-(ce.y-.08)*4)));return x===re[0]&&C.schlange!==0&&(Je.s.visible=!0,Je.neu(x,T.t)),x}let vn=(x,C,se,fe,ee=0,Me=0,Ie=0)=>{let me=We[x];return me.visible=!0,me.position.set(C,se,fe),me.rotation.set(Me,ee,Ie,"YXZ"),me},hc=(x,C,se,fe=[0,0,0],ee=[0,0,0])=>{let Me=We[x],Ie=_t(C,se+"Hand");Ie.getWorldQuaternion(ie),Ie.getWorldPosition(ce);let me=de.set(...fe).applyQuaternion(ie);return Me.visible=!0,Me.position.copy(ce).add(me),Me.quaternion.copy(ie).multiply(Ge.setFromEuler(new Rn(...ee,"YXZ"))),Me},ki=(x,C,se,fe=1,ee=1)=>{Vt.visible=!0,Vt.position.set(x*O(1,T.breit,.6),0,C),Vt.rotation.y=se;let Me=ee*.1*Nr(lt(T.s*Tt)),Ie=ee*.045*lt(T.s*Tt/2);rt.position.y=Me,rt.rotation.set(Ie,0,ee*.05*lt(T.s*Tt)),tn.set(fe*26,2.4+fe*2.5*Z(0,3),1),xt.material.uniforms.f.value.copy(F[1]).multiplyScalar(.55*(.45+.8*Z(0,3)))},Yn=(x,C,se="stange",fe=0,ee=.75)=>{x.g.updateMatrixWorld(!0);let Me=lt(T.s*Tt/2+fe),Ie=x.g.rotation.y,me=Le.setFromMatrixPosition(_t(x,"Neck").matrixWorld).clone(),Ue=new z(-.26+Me*.2,.1+.1*On(T.s*Tt+fe),.26).applyAxisAngle(pn.DEFAULT_UP,Ie).add(me);Ti(x,"Right",Ue,new z(-.8,-.6,-.1).applyAxisAngle(pn.DEFAULT_UP,Ie)),Pn(x,"R","griff");let st=Dr(x,"R",ce),Qe=We[se];Qe.visible=!0,Qe.position.copy(st),Qe.rotation.set(-.12,Ie,-Me*ee,"YXZ"),C.visible=!0,C.position.copy(Qe.position),C.quaternion.copy(Qe.quaternion),C.scale.x=1,C.userData.u.ze.value=T.t,C.userData.u.wu.value=1},Ws=(x,C,se,fe)=>{let ee=B[5];$n(ee,{x,z:C,r:se,c:"steh",ab:3,wi:.2,bl:0,eng:1});let Me=se,Ie=new z().setFromMatrixPosition(_t(ee,"Head").matrixWorld),me=We.kamera;me.visible=!0,me.position.copy(Ie).add(ce.set(-.17,-.02,.2).applyAxisAngle(pn.DEFAULT_UP,Me)),me.rotation.set(0,Me,0),fe&&me.lookAt(fe);let Ue=ce.set(.15,-.12,.16).applyQuaternion(me.quaternion).add(me.position).clone(),st=ce.set(-.15,-.12,.16).applyQuaternion(me.quaternion).add(me.position).clone();Ti(ee,"Left",Ue,new z(.5,-1,0).applyAxisAngle(pn.DEFAULT_UP,Me)),Ti(ee,"Right",st,new z(-.5,-1,0).applyAxisAngle(pn.DEFAULT_UP,Me)),Pn(ee,"L","griff"),Pn(ee,"R","griff")},qs=(x,C,se,fe=1)=>{let ee=B[6];$n(ee,{x,z:C,r:se,c:"rap3",ab:9,wi:.6,bl:0,eng:1});let Me=se,Ie=new z().setFromMatrixPosition(_t(ee,"Head").matrixWorld),me=We.megafon,Ue=ce.set(.02,-.06,.24).applyAxisAngle(pn.DEFAULT_UP,Me).add(Ie).clone();fe&&(Ti(ee,"Right",Ue,new z(-.8,-.8,0).applyAxisAngle(pn.DEFAULT_UP,Me)),Pn(ee,"R","griff"),me.visible=!0,me.position.copy(Ue).add(ce.set(0,-.02,0)),me.rotation.set(0,Me,0))},tr=x=>x.forEach(([C,se,fe],ee)=>{let Me=vn("ta"+ee,C,0,se,fe+.4*lt(T.t*.7+ee*2),Zt(.55,.8,lt(T.t*2.3+ee*1.7)*.5+.5)*.55);Me.position.y=0}),fu=()=>{vn("sb0",-3.6,0,1.2,2.2),vn("sb1",3.8,0,.6,-2.3)},nr=Xd({sz:s,D:We,ding:It,cam:a,Z:T,G:F,puls:Z,puls2:he,welt:_t,armIK:Ti,stell:$n,X:B,M:re,MI:Pe,FL:Et,stufe:t,rauchT:R,schwenk:Yn,requ:vn,lin:nt,W:$,P:ne,hell:h,druckT:v,auto:ki,AU:Vt}),ae=nr.A,Xs=i.parts||[2,0,1],Mt=re[Xs[0]],tt=re[Xs[1]],$e=re[Xs[2]],y=x=>re.filter(C=>C!==x),U=["zeig","hoernli","peace","offen"],j=["shaka","zeig","drei","hoernli"],V=["locker","offen","faust"],J=(x={})=>({c:"rap1",h:[U,j],rap:1,...x}),Ae=(x={})=>({c:"rap2",h:[j,U],rap:1,...x}),Fe=(x={})=>({c:"rap3",h:[U,["offen","zeig"]],rap:1,...x}),Ee=(x={})=>({c:"rap4",h:[["zeig","offen"],U],rap:1,...x}),De=(x={})=>({c:"steh",wi:2.1,rap:1,bl:1,h:[U,j],arm:C=>{let se=Z(0,5),fe=new Rn;C.b[Yt.LeftShoulder].quaternion.multiply(ie.setFromEuler(fe.set(0,0,.1*se))),C.b[Yt.RightShoulder].quaternion.multiply(ie.setFromEuler(fe.set(0,0,-.1*se)))},...x}),Ke={blau:[[1.1,.75,.42],[.25,.75,3.6],[3.4,.22,1.5]],pink:[[.9,.55,.4],[3.6,.28,1.7],[.35,.55,3.6]],gruen:[[.5,.75,.4],[.35,2.9,.75],[.25,.9,2.8]],rot:[[1,.45,.25],[3.8,.24,.12],[.9,.24,3]],gold:[[1.5,.95,.45],[3.4,1.7,.45],[.7,.9,2.6]],kalt:[[.55,.75,1.1],[.6,1.5,3],[1.1,1.7,2.6]],violett:[[.8,.5,.6],[1.5,.28,3.8],[.2,1.6,2.9]]},at=()=>{let x=nr.v,C=We.lila0,se=.143+.0525;ae.berg(0,-2,.35),C.visible=!0,C.position.set(0,se,-2),C.rotation.set(0,.4,0);let fe=We.lila1;fe.visible=!0,fe.position.set(-.2,se-.0285,-2.12),fe.rotation.set(0,1.4,.03);let ee=x(-.023+.004*lt(T.t*3),se+.232,-2),Me=We.flasche;Me.visible=!0,Me.rotation.set(0,.08,-2.02-.07*lt(T.s*Tt/2),"YXZ"),Me.position.copy(ee).sub(x(0,.236,0).applyEuler(Me.rotation)),nr.giessen(ee,C)},Rt=(x,C)=>{let se=nr.v,fe=-.12,ee=-4.6,Me=We.riese,Ie=We.teller,me=T.t*.4;for(let zt of[Me,Ie])zt.visible=!0,zt.position.set(fe,0,ee),zt.rotation.y=me;Me.material.userData.u.lampe.value.x=O(x,C,T.k),Ie.material.userData.u.lampe.value.z=3+3*Z(0,3);let Ue=Pe;ae.michelle(fe+.98,ee+.1,-1.12,"steh",2,{eng:1,wi:1.5,bl:.32,froh:.7,arm:zt=>{let Ht=new Rn;zt.b[Yt.LowerBack].quaternion.multiply(ie.setFromEuler(Ht.set(.13,0,.05*lt(T.s*Tt/2))))}});let ze=T.s*Tt,Xe=1.02+.12*lt(ze*.5),Be=.335+(Xe-.1)*.127,ft=.95+.34*lt(ze),dt=(zt,Ht,sn)=>se(fe+lt(zt)*(Be+sn),Ht,ee+On(zt)*(Be+sn));Ti(Ue,"Left",dt(ft+.02,Xe-.005,.105),se(.4,-1,.6),1),Pn(Ue,"L","latte");let Pt=.335+(1.09-.1)*.127;Ti(Ue,"Right",se(fe+lt(1.95)*(Pt+.05),1.12,ee+On(1.95)*(Pt+.05)),se(1,-.8,-.5),1),Pn(Ue,"R","offen");let Ut=We.butter;Ut.visible=!0,Ut.position.copy(dt(ft,Xe,.026)),Ut.rotation.set(0,ft,.1*lt(ze*.5),"YXZ")},pe=x=>x.forEach(([C,se])=>$n(C,se)),gt=[{b:0,s:"u",l:"kalt",h:x=>[3.2,Zt(1.3,1.35,T.k*2)*(lt(T.t*37)>-.2?1:.2)*1,Zt(1.6,1.7,T.k*2)*(lt(T.t*31)>-.3?1:.15)*1],key:.12,rim:.6,nebel:2.4,sp:[-1.9,-17.5,0],c:x=>[O(.5,.1,x),O(.34,.62,x),O(-3.2,-5.6,x),0,1.1,-14,30],fo:9,f:()=>pe([[Mt,{x:0,z:O(-15.5,-10.6,T.k),c:"gang1",h:V,bl:.2}],[tt,{x:-1.05,z:O(-16.6,-11.9,T.k),c:"gang2",ab:3,h:V,bl:.2}],[$e,{x:1.05,z:O(-16.4,-11.6,T.k),c:"gang3",ab:1,h:V,bl:.2}],[B[0],{x:-2.1,z:O(-19,-14.6,T.k),c:"gang3",ab:3,bl:0}],[B[1],{x:2.1,z:O(-19.2,-14.4,T.k),c:"gang1",ab:7,bl:0}]])},{b:2,s:"u",l:"blau",h:()=>[1.6,.9,.9],key:.5,rim:.9,nebel:1.5,sp:[1.6,-9.5,0],c:x=>[O(-.36,.3,x),.13,O(-6.75,-4.25,x),0,.26,O(-8.3,-5.8,x),30],fo:1.5,dof:1.1,f:()=>pe([[Mt,{x:0,z:O(-8.2,-5.7,T.k),c:"gang3",bl:0}],[tt,{x:-.95,z:O(-9.4,-7,T.k),c:"gang1",ab:2,bl:0}],[$e,{x:.95,z:O(-9.2,-6.8,T.k),c:"gang2",ab:2,bl:0}]])},{b:3,s:"u",l:"pink",h:()=>[1.2,1.05,1.05],key:.9,rim:1,nebel:1,sp:[-2.5,-6.6,1.2],c:x=>[2.75,1.35,O(-7.4,-4.4,x),-.6,1.18,O(-8.2,-5.2,x),40],fo:0,dof:.6,f:()=>pe([[Mt,{x:.35,z:O(-8,-5.1,T.k),c:"gang2",h:V,eng:1,bl:.3}],[tt,{x:-.7,z:O(-9,-6.1,T.k),c:"gang1",ab:2,h:V,eng:1,bl:.3}],[$e,{x:-.3,z:O(-7.1,-4.1,T.k),c:"gang3",ab:1,h:V,eng:1,bl:.3}]])},{b:4,s:"p",l:"blau",h:()=>[1.9,1.15,1.15],key:.8,rim:1,nebel:1.2,sp:[-1.5,-1.8,.4],c:x=>[O(-2.4,-1.5,x),O(3.3,1.5,x),O(7.2,5.4,x),O(1.2,.4,x),1.2,-6,46],fo:7,f:()=>{pe([[$e,{x:.9,z:.6,c:"rap3",ab:2,h:V,r:.1}],[Mt,{x:1.9,z:-1.2,c:"gang3",te:0,ab:1,h:["locker","griff"],r:-.2}],[tt,{x:-.4,z:-2.2,c:"froh",h:V}],[B[0],{x:2.4,z:-3.4,c:"huhn",bl:.3}],[B[2],{x:-2.2,z:-4.6,c:"ta2",bl:.3}],[B[1],{x:1.2,z:-5.2,c:"rap4",ab:5,bl:.3}]]),vn("blaster",2.3,0,.9,-.5)}},{b:5,s:"p",l:"violett",h:()=>[1.9,1.1,1.1],key:1,rim:1.2,nebel:.8,sp:[-1.4,-3.6,.4],c:x=>[O(-.35,.25,x),1.62,O(1.55,1.25,x),.95,1.6,-.35,31],fo:0,dof:1.2,f:()=>pe([[$e,{x:.95,z:-.3,c:"steh",ab:2,wi:2.2,h:V,eng:1,bl:.55,froh:.2}],[B[3],{x:2.1,z:-2.6,c:"rap3",ab:6,bl:0}],[B[4],{x:-.6,z:-4,c:"maus1",bl:0}]])},{b:6,s:"v",l:"gold",h:()=>[1.2,.65,.65],key:.5,rim:1,nebel:1.6,sp:[2.3,-7.8,-.2],c:x=>[O(1.8,.7,x),O(.36,.55,x),O(1.2,.6,x),-.5,.75,-4.2,T.breit<1?50:34],fo:4.4,dof:.8,f:()=>{ki(-.7,-5,.32,Zt(.2,.24,T.k)*(T.k>.3&&T.k<.36?0:1),Zt(.4,.6,T.k)*1.3),pe([[tt,{x:1.35,z:-3.7,c:"rap2",ab:4,h:V,eng:1}],[B[2],{x:-2.6,z:-7,c:"rap4",ab:2,eng:1}]])}},{b:7,s:"p",l:"rot",h:()=>[1.9,1.2,1.2],key:.9,rim:1,nebel:.6,sp:[.2,-3.4,.2],c:x=>[O(1.1,1.5,x),O(.34,.3,x),O(1.75,1.55,x),1.75,.17,.8,30],fo:()=>1.02,dof:1.1,f:()=>{vn("blaster",1.75,.012*Z(0,8),.8,-.12).scale.setScalar(1+.03*Z(0,7)),pe([[$e,{x:2.55,z:-.2,c:"rap3",bl:0,eng:1}],[B[4],{x:.7,z:-1.6,c:"br2",ab:20,bl:0,eng:1}]])}},{b:7.5,s:"v",l:"kalt",h:()=>[1.1,.55*(1-T.k*.8),.55*(1-T.k*.8)],key:1.1,rim:.8,nebel:.8,sp:[-1.2,-6.4,0],c:x=>[0,1.5,1.4,0,1.48,-1,34],fo:x=>x<.72?.9:O(.9,3.2,Zt(.72,.95,x)),dof:1.2,kz:[0,0,.5],f:()=>{let x=T.k<.62?.62:En(0,.62-(T.k-.62)*9);vn("klappe",.02,1.42,.46,.06),We.schrift.visible=!0,vn("klappe_arm",.02-.145,1.555,.46,.06).rotation.set(0,.06,x,"YXZ"),pe([[Mt,{x:.1,z:-1.9,c:"steh",wi:.4,h:["faust","locker"],bl:1}],[B[7],{x:.52,z:.35,r:-2.6,c:"steh",ab:3,bl:0,eng:1,ik:se=>Ti(se,"Right",new z(.2,1.36,.47),new z(.5,-1,.2)),h:["locker","griff"]}]])}},{b:8,s:"v",l:"blau",schlag:1,feuer:[[-5.6,-9],[5.6,-9],[-4,-11.5],[4,-11.5]],h:()=>[1.05,1,1],key:1.15,rim:1.3,nebel:1.3,sp:[2.6,-6.2,-.25],c:x=>[O(2.8,.4,Zt(0,1,x)),O(3.6,1.15,Zt(0,.8,x)),O(3.4,1.6,x),O(-.3,0,x),O(2.6,1.35,Zt(0,.8,x)),-4,O(52,38,x)],fo:0,f:()=>{ki(-3.1,-6.6,.75),pe([[Mt,J({x:.1,z:-2.6})],[tt,{x:1.9,z:-4.6,c:"rap4",ab:6,h:[U,V]}],[$e,{x:-1.3,z:-4.4,c:"rap3",ab:3,h:[V,U]}],[B[0],{x:3.6,z:-7.6,c:"huhn"}],[B[1],{x:-.3,z:-7.8,c:"froh",ab:1}],[B[2],{x:1.3,z:-8.6,c:"maus3"}],[B[3],{x:-5.6,z:-6.8,c:"rap4",ab:12}]])}},{b:10,s:"v",l:"blau",h:()=>[1,1,1],key:1.25,rim:1.3,nebel:.9,sp:[-1.9,-6,.3],c:x=>[O(-.75,.5,x),O(.72,.85,x),O(-.4,-.7,x),.05,1.42,-2.9,36],fo:0,dof:1,f:()=>pe([[Mt,J({x:.1,z:-2.8,ab:8})],[B[2],{x:1.7,z:-6.2,c:"rap3",ab:2}],[B[0],{x:3.1,z:-7,c:"froh"}]])},{b:11,s:"v",l:"pink",h:()=>[1,1.05,1.05],key:1.15,rim:1.2,nebel:1.1,sp:[3.3,-6.9,-.6],c:x=>{let C=O(-.9,.55,x);return[-.9+lt(C)*6.2,O(.62,1.05,x),-5.2+On(C)*6.2,-.75,.95,-5.2,40]},fo:0,f:()=>{ki(-1.9,-5.8,.9,1,1.7),pe([[Mt,Ae({x:.35,z:-4.2,ab:4,eng:1,r:.2})],[B[1],{x:-4.2,z:-5,c:"rap3",ab:9,eng:1}],[B[3],{x:-1.2,z:-8.6,c:"maus2",eng:1}]])}},{b:12,s:"v",l:"gold",h:()=>[1.15,.95,.95],key:1.1,rim:1.4,nebel:2,sp:[2.6,-10.6,-.2],c:x=>[O(.5,-.3,x),1.02,O(-4.2,-1.9,x),0,1.45,O(-9.4,-6.2,x),38],fo:0,f:()=>pe([[Mt,{x:0,z:O(-10.2,-5.1,T.k),c:"gang1",h:[U,j],rap:1}],[tt,{x:1.35,z:O(-11.6,-6.6,T.k),c:"gang3",ab:1,h:V}],[$e,{x:-1.35,z:O(-11.5,-6.5,T.k),c:"gang2",ab:2,h:V}],[B[0],{x:-2.5,z:O(-13,-8,T.k),c:"gang3",ab:3}],[B[2],{x:2.4,z:O(-13.2,-8.4,T.k),c:"gang1",ab:5}]])},{b:13,s:"v",l:"pink",h:()=>[1.05,1.15,1.15],key:1.2,rim:1.6,nebel:1.1,kz:[.1,0,-4.2],sp:[-1.9,-5.8,.4],c:x=>{let C=O(.5,-.35,x);return[.1+lt(C)*3.5,O(.5,.95,x),-4.2+On(C)*3.5,.1,1,-4.2,38]},fo:0,f:()=>{ae.wald(bt),ae.michelle(.1,-4.2,.5-T.k*.9,"sal3",1,{eng:1,bl:.7,froh:.6}),pe([[B[2],{x:-1.5,z:-6.6,c:"huhn"}],[B[4],{x:2.2,z:-6.9,c:"maus1",ab:4}]]),ae.lila(B[2]),T.star=Pe}},{b:14,s:"v",l:"rot",h:()=>[.8,.95,.95],key:1.2,rim:1.5,nebel:.5,sp:[1.35,-5.2,-.2],c:x=>[O(-.28,.22,x),1.63,O(-1.55,-1.75,x),0,1.62,-2.9,30],fo:0,dof:1.5,f:()=>pe([[Mt,De({x:0,z:-2.9})],[B[1],{x:-1.6,z:-6,c:"huhn"}]])},{b:15,s:"v",l:"violett",h:()=>[1,1,1],key:1,rim:1.2,nebel:1.2,sp:[1.6,-2.2,-.2],c:x=>[O(-1.6,-.6,x),O(1.5,1.7,x),O(2.6,2.2,x),.3,1.3,-4,46],fo:0,f:()=>{pe([[Mt,Ee({x:-.4,z:-2.7})],[tt,{x:-1.9,z:-4.1,c:"rap3",ab:7,h:[j,V]}],[$e,{x:.9,z:-4.5,c:"ta1",h:[V,U]}],[B[0],{x:2.9,z:-5.4,c:"froh"}],[B[4],{x:-3.2,z:-5.6,c:"maus1"}]]),Yn(B[0],Et[0],"stange",1)}},{b:16,s:"v",l:"blau",schlag:1,h:()=>[1,1,1],key:1.15,rim:1.4,nebel:1.2,sp:[-2.2,-6.5,.6],c:x=>{let C=x*4.4-.6;return[lt(C)*2.5,O(1.25,1.6,x),-5+On(C)*2.5,0,1.36,-5,42]},fo:0,f:()=>{pe([[Mt,J({x:0,z:-5,r:T.k*4.4-.6+.5,ab:12})],[tt,{x:-2.6,z:-3.4,r:2.1,c:"rap3",ab:3,h:[U,V],eng:1}],[$e,{x:2.7,z:-3.6,r:-2.2,c:"rap4",h:[U,V],eng:1}],[B[0],{x:2.9,z:-6.6,r:-1,c:"huhn",eng:1}],[B[1],{x:.4,z:-8,r:0,c:"froh",eng:1}],[B[3],{x:-3.2,z:-7.4,r:.8,c:"maus3",eng:1}]])}},{b:18,s:"v",l:"pink",h:()=>[1,1,1],key:1.1,rim:1.3,nebel:.7,sp:[2.5,-6.3,-.4],c:x=>[O(-2.9,-1.7,x),O(.34,.5,x),O(-1,-.8,x),O(-1.1,-.2,x),O(.62,.95,x),-4.4,40],fo:0,dof:1,f:()=>{ki(-2.5,-5,.42,.06,1.5),pe([[Mt,Ae({x:.75,z:-3.9,eng:1,ab:9})],[B[2],{x:1.9,z:-6.8,c:"rap4",ab:3,eng:1}]])}},{b:19,s:"v",l:"rot",h:()=>[.8,1.1,1.1],key:1.1,rim:1.5,nebel:.7,sp:[-1.25,-4.8,.2],c:x=>[O(.35,.05,x),O(1.5,1.62,x),O(-1.2,-1.75,x),.05,1.6,-2.9,33],fo:0,dof:1.4,f:()=>pe([[Mt,De({x:.05,z:-2.9,ab:7})],[B[0],{x:1.5,z:-5.4,c:"froh"}]])},{b:20,s:"u",l:"violett",schlag:1,h:()=>[.55,1.25,1.25],key:1,rim:1.2,nebel:1,sp:[2.3,-4.4,-.3],c:x=>[0,O(1.75,1,x),O(3.6,.6,x),0,1.2,-5,O(66,54,x)],fo:0,f:()=>pe([[Mt,J({x:0,z:-2.3,ab:2})],[tt,Ee({x:-1.35,z:-2.9,ab:6})],[$e,Fe({x:1.35,z:-2.9,ab:4})],[B[0],{x:-2.3,z:-4.6,c:"maus3"}],[B[2],{x:.7,z:-5.2,c:"huhn"}],[B[3],{x:-.8,z:-5.4,c:"froh"}]])},{b:21,s:"u",l:"violett",h:()=>[.22,.55,.55],key:.62,rim:1.2,nebel:.5,kz:[0,0,-2],sp:[1.3,-4.6,-.2],c:x=>[O(.24,.06,x),O(.72,.64,x),O(-1.4,-1.5,x),0,.25,-2,O(29,25,x)],fo:x=>O(.74,.62,x),dof:1.3,f:()=>{pe([[$e,{x:.05,z:-3.5,c:"rap3",h:V,eng:1}],[Mt,{x:-.85,z:-3.8,c:"rap4",ab:3,h:V,eng:1}],[tt,{x:.95,z:-3.8,c:"rap2",ab:5,h:V,eng:1}]]),at()}},{b:22,s:"p",l:"gruen",h:()=>[1.9,1.2,1.2],key:1.1,rim:1.3,nebel:.9,sp:[-1.9,-3.2,.7],c:x=>{let C=O(-.7,.5,x);return[1+lt(C)*4,O(.55,1.1,x),-2.4+On(C)*4,1,.75,-2.4,42]},fo:0,f:()=>pe([[B[4],{x:1,z:-2.4,c:"br1",ab:14,bl:0,eng:1}],[Mt,{x:-.4,z:-3.9,r:.4,c:"rap4",ab:3,h:[U,V],eng:1,ziel:ce.set(1,.8,-2.4).clone()}],[$e,{x:2.6,z:-3.4,r:-.7,c:"rap3",h:[V,j],eng:1}],[tt,{x:.9,z:-4.6,c:"froh",h:V,eng:1}],[B[0],{x:-1.4,z:-2,r:1,c:"huhn",eng:1}],[B[1],{x:2.7,z:-1.5,r:-1.3,c:"rap4",ab:8,eng:1}]])},{b:23,s:"u",l:"kalt",h:()=>[1.2,.12,.12],key:.5,rim:1.8,nebel:1.4,sp:[-1.1,-6.4,0],c:x=>[O(.22,.05,x),1.6,O(-1.35,-1.62,x),0,1.6,-2.8,28],fo:0,dof:1.7,f:()=>pe([[Mt,{x:0,z:-2.8,c:"steh",wi:.6,rap:1,bl:1,h:V}]])},{b:24,s:"p",l:"pink",schlag:1,h:()=>[1.9,1.25,1.25],key:1.1,rim:1.3,nebel:1.1,sp:[2.1,-3,-.1],c:x=>[O(.75,1.9,x),O(1.7,1.2,x),O(3.6,3,x),O(1.5,1.7,x),1.25,-3,48],fo:0,f:()=>{pe([[Mt,Ae({x:1.65,z:-.8,ab:2,eng:1})],[tt,J({x:2.55,z:-1.5,ab:6,eng:1})],[$e,Ee({x:.75,z:-1.6,eng:1})],[B[0],{x:-1.2,z:-3,c:"froh",eng:1}],[B[1],{x:2.6,z:-3.4,c:"rap3",eng:1}],[B[2],{x:1.5,z:-3.6,c:"huhn",eng:1}],[B[3],{x:.7,z:-5,c:"maus1",eng:1}]]),Yn(B[0],Et[1],"stange"),Yn(B[1],Et[5],"stange2",2)}},{b:26,s:"v",l:"gold",h:()=>[1.1,1.1,1.1],key:1,rim:1.2,nebel:.8,sp:[1.6,-3.2,-2.6],funken:[[-3.4,-7.4],[3.4,-7.4]],c:x=>{let C=x*.9;return[lt(C)*1.2,O(7.6,6.2,x),-4.6+On(C)*2.4,0,.4,-5,50]},fo:0,f:()=>{ki(0,-5.6,T.k*.3+.3,1,1.6),pe([[Mt,{x:-2,z:-4,r:2.1,c:"rap1",h:[U,j],eng:1,bl:.9}],[tt,{x:2.2,z:-4.6,r:-1.9,c:"rap4",h:[U,j],eng:1,bl:.9}],[$e,{x:0,z:-2.2,r:3.1,c:"rap3",h:[U,j],eng:1,bl:.9}],[B[0],{x:-2.3,z:-6.8,r:1,c:"huhn",eng:1}],[B[1],{x:2.3,z:-7.4,r:-1,c:"froh",eng:1}],[B[2],{x:.3,z:-9.2,c:"maus2",eng:1}],[B[3],{x:-1.4,z:-8.9,r:.4,c:"rap4",eng:1}]])}},{b:27,s:"v",l:"rot",h:()=>[1,1.1,1.1],key:1.2,rim:1.4,nebel:.9,sp:[1.5,-4.2,-.2],c:x=>[O(-.5,.4,x),.55,O(-.2,-.5,x),0,1.55,-3,46],fo:0,f:()=>pe([[tt,J({x:0,z:-2.8,ab:8})],[Mt,{x:-1.4,z:-4,c:"froh",h:[U,j]}],[$e,{x:1.2,z:-4.8,c:"hampel",ab:8,h:[U,j]}]])},{b:28,s:"p",l:"blau",schlag:1,h:()=>[2,1.1,1.1],key:1.15,rim:1.3,nebel:1.2,sp:[-1.8,-7.6,.3],c:x=>[O(.8,1.2,x),1.25,O(-2.1,1.3,x),O(1.8,1.8,x),1.35,O(-6,-3,x),42],fo:0,f:()=>pe([[tt,{x:1.9,z:O(-6.4,-1.6,T.k),c:"gang2",ab:0,h:[U,j],rap:1,eng:1}],[B[0],{x:2.3,z:-7.4,c:"rap3",ab:5}],[B[4],{x:-.9,z:-9.2,c:"rap4",ab:11}],[Mt,{x:2.65,z:O(-8.6,-4.4,T.k),c:"gang1",ab:2,h:V,eng:1}]])},{b:30,s:"p",l:"blau",h:()=>[1.9,1,1],key:1.2,rim:1.4,nebel:.6,sp:[-1.3,-4.3,.3],c:x=>[O(.35,.75,x),1.57,O(.35,.1,x),1.2,1.55,-1.1,31],fo:0,dof:1.4,f:()=>pe([[tt,De({x:1.2,z:-1.1,eng:1})],[B[2],{x:2.3,z:-4.2,c:"huhn",bl:0}]])},{b:31,s:"p",l:"violett",h:()=>[1.9,1.15,1.15],key:1.15,rim:1.2,nebel:.8,sp:[2.4,-5.4,-1.1],c:x=>[O(-1.6,-1,x),1.05,O(-1.5,-3.6,x),2.4,1.32,O(-2.6,-3.4,x),42],fo:0,f:()=>pe([[tt,Ae({x:1.95,z:-2.7,r:-1.2,eng:1,ab:4})],[$e,{x:2.5,z:-4.1,r:-1.2,c:"rap3",h:[V,U],eng:1}]])},{b:32,s:"p",l:"gold",schlag:1,h:()=>[2,1.15,1.15],key:1.15,rim:1.3,nebel:1,sp:[-.9,-2.2,.3],c:x=>[O(1.9,-.6,x),O(.75,1.2,x),O(3.4,2.6,x),O(1.4,.6,x),1.3,-1.4,44],fo:0,f:()=>pe([[tt,J({x:.8,z:-.7,ab:4})],[Mt,{x:2.1,z:-1.8,c:"rap3",ab:8,h:[j,V]}],[B[1],{x:-1.9,z:-3.4,c:"ta2"}],[B[3],{x:2.4,z:-4,c:"maus3"}],[B[0],{x:.8,z:-4.6,c:"froh"}]])},{b:34,s:"p",l:"gold",h:()=>[2,1.15,1.15],key:1.25,rim:1.4,nebel:.7,sp:[-1.5,-4.4,.4],c:x=>[O(0,.42,x),1.6,O(.55,.25,x),.95,1.6,-1.2,31],fo:0,dof:1.3,f:()=>{pe([[tt,{x:.95,z:-1.2,c:"steh",wi:1.6,rap:1,bl:1,h:["zeig","latte"],eng:1}]]),ae.butterTelefon(tt),ae.michelle(2.15,-3.6,-.35,"sal3",5,{eng:1})}},{b:35,s:"p",l:"rot",h:()=>[1.9,1.2,1.2],key:1.2,rim:1.4,nebel:.8,sp:[-1.35,-2.9,.3],c:x=>[O(.2,.7,x),O(.45,.6,x),O(.9,.5,x),1,1.5,-1.2,46],fo:0,f:()=>pe([[tt,Ae({x:1,z:-1.2,ab:12,eng:1})],[B[2],{x:2.5,z:-3,c:"rap4"}]])},{b:36,s:"u",l:"gruen",schlag:1,h:()=>[.6,1.3,1.3],key:1.1,rim:1.3,nebel:1.3,sp:[-2.2,-5.4,.4],c:x=>{let C=O(2.2,5.2,x);return[.15,1.35,-3+C,0,1.32,-3,2*Math.atan(1.35/C)*180/Tt]},fo:0,f:()=>pe([[tt,Ee({x:0,z:-3,ab:12})],[B[0],{x:1.7,z:-6,c:"maus1"}],[B[1],{x:-1.1,z:-7,c:"rap3"}],[B[4],{x:.8,z:-8,c:"huhn"}]])},{b:37,s:"v",l:"gold",h:()=>[1.15,1.05,1.05],key:1.15,rim:1.5,nebel:1,kz:[.45,0,-4.5],sp:[-2,-5.4,.4],c:x=>{let C=O(-.55,.35,x);return[lt(C)*3.4,O(.75,1.25,x),-4.6+On(C)*3.4,.18,.98,-4.6,40]},fo:0,f:()=>{ae.wald(bt),Rt(0,.62)}},{b:38,s:"p",l:"pink",h:()=>[2.1,1.1,1.1],key:1.1,rim:1.2,nebel:.7,sp:[.7,-8.6,-.2],c:x=>[O(.9,.2,x),1.35,O(-3.4,-4.1,x),-.6,1.3,-6.9,42],fo:0,f:()=>pe([[tt,Fe({x:-1.45,z:-6.2,r:.4,ab:16,eng:1})]])},{b:39,s:"v",l:"blau",h:()=>[.9,1,1],key:1.2,rim:1.4,nebel:.8,sp:[-1.4,-5,.2],c:x=>[O(.4,-.1,x),1.5,O(-1.1,-1.4,x),0,1.55,-2.9,32],fo:0,dof:1.4,f:()=>pe([[tt,De({x:0,z:-2.9,ab:5})],[B[3],{x:1.6,z:-6,c:"froh"}]])},{b:40,s:"p",l:"violett",schlag:1,h:()=>[2,1.2,1.2],key:1.1,rim:1.4,nebel:1.2,sp:[-.6,-3.6,.4],c:x=>{let C=O(.9,-.7,x);return[1+lt(C)*2.9,O(1.1,1.5,x),-1.6+On(C)*2.9,1,1.35,-1.6,44]},fo:0,f:()=>pe([[tt,Ae({x:1,z:-1.6,eng:1,ab:16})],[$e,{x:2.4,z:-3.2,c:"rap4",ab:2,h:V,eng:1}],[B[0],{x:-.6,z:-5,c:"ta1",eng:1}],[B[2],{x:1.2,z:-5.6,c:"huhn",eng:1}]])},{b:41,s:"p",l:"gold",h:()=>[2,1.2,1.2],key:1.25,rim:1.5,nebel:.9,sp:[-.5,-3.4,.3],c:x=>[O(.45,.85,x),O(1.18,1.32,x),O(1.35,1.1,x),1,O(1.38,1.48,x),-1.2,42],fo:0,f:()=>{pe([[tt,{x:1,z:-1.2,c:"steh",wi:1.8,rap:1,bl:.8,h:["offen","offen"],eng:1}],[$e,{x:2.3,z:-2.9,c:"rap4",ab:3,h:V,eng:1}]]),ae.butterRegen(tt),ae.wald(Nt),ae.michelle(-.2,-3.6,.2,"sal1",9,{eng:1})}},{b:42,s:"p",l:"pink",h:()=>[2,1.25,1.25],key:1.1,rim:1.4,nebel:1.2,sp:[2.1,-2.8,-.2],c:x=>[O(1,1.75,x),O(1.9,1.2,x),O(4.4,2.5,x),1.6,1.25,-2.4,O(50,44,x)],fo:0,f:()=>{pe([[tt,J({x:1.65,z:-.7,eng:1})],[Mt,Ee({x:.75,z:-1.5,rap:0,eng:1})],[$e,Fe({x:2.55,z:-1.4,rap:0,eng:1})],[B[0],{x:-1.1,z:-2.9,c:"froh",eng:1}],[B[1],{x:1.2,z:-3.8,c:"maus3",eng:1}],[B[2],{x:-.6,z:-4.6,c:"huhn",eng:1}],[B[4],{x:2.4,z:-4.4,c:"rap4",eng:1}]]),Yn(B[0],Et[2],"stange")}},{b:44,s:"u",l:"violett",schlag:1,h:()=>[.5,1.3,1.3],key:1.1,rim:1.4,nebel:1.2,sp:[-2,-4.8,.3],c:x=>[O(-.6,.2,x),O(.8,1.25,x),O(1.8,.2,x),0,1.4,-2.8,46,O(-.16,.06,x)],fo:0,f:()=>pe([[$e,Ae({x:0,z:-2.7})],[Mt,{x:-1.5,z:-4.2,c:"rap3",h:V}],[tt,{x:1.4,z:-4.1,c:"rap4",ab:9,h:V}],[B[3],{x:.5,z:-6.4,c:"maus2"}]])},{b:45,s:"v",l:"pink",h:()=>[1.1,1.1,1.1],key:1.15,rim:1.5,nebel:.8,kz:[.7,0,-4.4],sp:[-1.9,-6.4,.3],c:x=>[O(-1.05,-.45,x),O(1.3,1.42,x),O(-2.65,-2.9,x),O(.3,.48,x),O(1.12,1.22,x),-4.6,36],fo:()=>1.95,dof:.8,f:()=>{ae.wald(bt),Rt(.5,1.05)}},{b:46,s:"u",l:"gruen",h:()=>[.5,1.1,1.1],key:1.2,rim:1.5,nebel:.7,sp:[1.2,-5.2,-.1],c:x=>[O(-.3,.2,x),1.66,O(-1.35,-1.55,x),0,1.66,-2.8,31],fo:0,dof:1.5,f:()=>pe([[$e,De({x:0,z:-2.8,ab:3})]])},{b:47,s:"u",l:"rot",h:()=>[.35,.1,.1],key:.42,rim:1.6,nebel:1.2,sp:[-1.3,-5.8,.2],c:x=>[O(.35,.12,x),1.62,O(-1.6,-1.95,x),0,1.68,-2.8,28],fo:0,dof:1.7,f:()=>pe([[$e,{x:0,z:-2.8,c:"steh",wi:.5,rap:1,bl:1,h:V}]])},{b:48,s:"u",l:"pink",schlag:1,h:()=>[1,1.2,1.2],key:1.1,rim:1.3,nebel:1.4,sp:[2.2,-9.6,-.2],c:x=>[O(.3,-.2,x),1.15,O(-5.6,-1,x),0,1.35,O(-10,-5.4,x),42],fo:0,f:()=>pe([[$e,{x:0,z:O(-9.2,-4.3,T.k),c:"gang1",h:[U,j],rap:1}],[Mt,{x:-1.3,z:O(-10.6,-5.7,T.k),c:"gang2",ab:1,h:V}],[tt,{x:1.3,z:O(-10.5,-5.6,T.k),c:"gang3",ab:3,h:V}],[B[0],{x:-2.2,z:O(-12.4,-7.6,T.k),c:"gang1",ab:6}],[B[2],{x:.5,z:O(-12.6,-7.9,T.k),c:"gang3",ab:5}]])},{b:50,s:"u",l:"gold",h:()=>[.8,1.2,1.2],key:1.15,rim:1.3,nebel:.8,sp:[-1.9,-4.2,.4],c:x=>[O(.9,.2,x),.42,O(-.4,-.7,x),0,1.5,-3,48],fo:0,f:()=>pe([[$e,Ee({x:.1,z:-3,ab:4})],[B[4],{x:1.7,z:-5,c:"br2",ab:12,bl:0}]])},{b:51,s:"u",l:"blau",h:()=>[.7,1.2,1.2],key:1.1,rim:1.1,nebel:.6,sp:[-2.5,-6.3,1],c:x=>[2.5,1.4,O(-1.4,-2.8,x),-1.7,1.35,O(-3.8,-4.4,x),42],fo:0,f:()=>pe([[$e,Fe({x:-1.2,z:-3.9,r:1.1,eng:1,ab:8})],[tt,{x:-2.2,z:-5,r:1.2,c:"rap4",h:V,eng:1}]])},{b:52,s:"v",l:"rot",schlag:1,feuer:[[-5.6,-9],[5.6,-9],[-4,-11.5],[4,-11.5]],h:()=>[1,1.1,1.1],key:1.15,rim:1.4,nebel:1.2,sp:[3.2,-5.6,-.5],c:x=>{let C=O(-.55,.6,x);return[lt(C)*5,O(.75,1.5,x),-4.6+On(C)*5,0,1.15,-4.6,42]},fo:0,f:()=>{ki(0,-6.8,.05,1,1.6),pe([[$e,J({x:0,z:-3.4,ab:2,eng:1})],[Mt,{x:-1.9,z:-5,c:"rap4",h:[U,V],eng:1}],[tt,{x:1.9,z:-5.1,c:"rap3",h:[V,U],eng:1}],[B[1],{x:-3.4,z:-7,c:"froh",eng:1}]])}},{b:53,s:"v",l:"gold",h:()=>[1.05,1.15,1.15],key:1.2,rim:1.6,nebel:1.1,kz:[0,0,-4.2],sp:[-1.9,-5.8,.4],c:x=>{let C=O(-.5,.45,x);return[lt(C)*2.7,O(1.55,1.42,x),-4.2+On(C)*2.7,0,1.3,-4.2,34]},fo:0,f:()=>{ae.wald(bt),ae.michelle(0,-4.2,-.3+T.k*.8,"sal1",5,{eng:1,bl:.7,froh:.6}),pe([[B[2],{x:-1.5,z:-6.6,c:"huhn"}],[B[4],{x:2.2,z:-6.9,c:"maus1",ab:4}]]),ae.lila(B[2]),T.star=Pe}},{b:54,s:"v",l:"violett",h:()=>[.9,1.1,1.1],key:1.2,rim:1.5,nebel:.6,sp:[1.2,-4.7,-.1],c:x=>[O(.25,-.15,x),O(1.6,1.68,x),O(-1.35,-1.5,x),0,1.68,-2.8,31],fo:0,dof:1.5,f:()=>pe([[$e,De({x:0,z:-2.8,ab:9})],[B[0],{x:-1.7,z:-6,c:"huhn"}]])},{b:55,s:"v",l:"blau",stat:1,h:()=>[1,1.05,1.05],key:1.1,rim:1.3,nebel:.8,sp:[.95,-5,-.1],c:x=>[O(-.7,.1,x),1.5,O(-.9,-1.6,x),O(-.3,.95,Zt(.2,.8,x)),1.45,-4.6,32],fo:x=>O(1.9,3.5,Zt(.35,.65,x)),dof:1.6,f:()=>pe([[$e,Ee({x:-.55,z:-2.7,eng:1})],[B[3],{x:2.4,z:-7,c:"rap3",eng:1}]])},{b:56,s:"v",l:"pink",schlag:1,funken:[[-3.6,-6.8],[3.6,-6.8]],h:()=>[1.1,1.15,1.15],key:1.05,rim:1.3,nebel:1,sp:[1.5,-3.9,-.2],c:x=>[O(-2.2,1.4,x),O(.8,4.4,Zt(.2,1,x)),O(1.2,4.2,x),0,O(1.3,2.4,x),-6,O(46,52,x)],fo:0,f:()=>{pe([[$e,Fe({x:0,z:-2.6})],[Mt,Ae({x:-1.5,z:-3.2,rap:0})],[tt,Ee({x:1.4,z:-3.1,rap:0})],[B[0],{x:-3,z:-4.6,c:"froh"}],[B[1],{x:3,z:-4.8,c:"rap4"}],[B[2],{x:-.8,z:-5.2,c:"huhn"}],[B[3],{x:.6,z:-6,c:"maus1"}],[B[4],{x:-2.2,z:-6.4,c:"maus3"}]]),Yn(B[0],Et[3],"stange"),Yn(B[1],Et[0],"stange2",2)}},...[[Mt,"rot",1.62],[tt,"blau",1.56],[$e,"violett",1.7],[it,"gold",1.6]].map(([x,C,se],fe)=>({b:58+fe*.5,s:fe%2?"u":"v",l:C,h:()=>fe%2?[.6,1.2,1.2]:[1,1.1,1.1],key:1,rim:1.5,nebel:.5,sp:fe===3?null:[1.3,-5,-.1],nah:fe===3,c:ee=>[O(.3,-.1,ee)*(fe%2?-1:1),se,O(-1.3,-1.6,ee),0,se,-2.8,31],fo:0,dof:1.5,f:()=>pe([[x,{x:0,z:-2.8,c:"steh",wi:2,ab:3,h:[U,j],rap:fe<3,bl:1,froh:fe===3?.9:0,eng:1}]])})),{b:60,s:"v",l:"gold",schlag:1,konf:1,feuer:[[-5,-7.4],[5,-7.4],[-3.8,-10.5],[3.8,-10.5]],h:()=>[1.2,1.25,1.25],key:1.1,rim:1.4,nebel:.9,sp:[.75,-3.4,-.1],c:x=>[O(-1.6,1.2,x),O(.5,.9,x),O(1.4,1,x),0,1.5,-4,48],fo:0,f:()=>{pe([[Mt,{x:-.4,z:-2.7,c:"hampel",ab:2,h:[U,j],rap:1}],[tt,{x:1.75,z:-3,c:"froh",h:[U,j],rap:1}],[$e,{x:-1.8,z:-3.1,c:"rap1",h:[j,U],rap:1}],[B[0],{x:-3,z:-4.7,c:"froh",ab:1}],[B[1],{x:3,z:-4.9,c:"huhn"}],[B[2],{x:-.6,z:-5.2,c:"maus2"}],[B[3],{x:1.6,z:-5.8,c:"rap4"}]]),Yn(B[0],Et[2],"stange"),Yn(B[1],Et[4],"stange2",2)}},{b:62,s:"v",l:"gold",konf:1,h:()=>[1.3,1.1,1.1],key:1,rim:1.2,nebel:.8,sp:[-.2,-4.4,0],c:x=>{let C=Zt(0,1,x);return[O(.4,3.4,C),O(1.5,3.2,C),O(.6,9,C),O(0,.2,C),O(1.35,1.2,C),-3.4,O(44,52,C)]},fo:0,f:()=>{pe([[Mt,Ae({x:-.6,z:-2.6,eng:1,rap:0})],[tt,Ee({x:.7,z:-2.7,eng:1,rap:0})],[$e,Fe({x:-1.7,z:-3.3,eng:1,rap:0})],[B[0],{x:-2.7,z:-4.6,c:"froh",eng:1}],[B[1],{x:2.3,z:-4.2,c:"huhn",eng:1}],[B[2],{x:1.2,z:-5.2,c:"maus3",eng:1}]]),Ws(.9,2.2,Tt+.25,ce.set(0,1.3,-3).clone()),qs(2.6,3.6,Tt+.5),vn("stuhl",3.5,0,3.4,Tt+.6),vn("sb0",-2.9,0,1.8,2.5),vn("sb1",3.7,0,.4,-2.2),vn("fr0",-4.4,0,-1.4,1.9),vn("fr1",4.6,0,-2.6,-1.8),vn("fr2",-3.9,0,4,2.6),tr([[1.6,4.6,.5],[-1,5,2],[2.3,5.4,-1],[-.4,3.9,1]])}},{b:64,s:"v",l:"kalt",h:()=>[1.3,1,1],key:1,rim:1.1,nebel:.6,sp:[-.9,-3.4,.2],c:x=>[O(.3,1.5,x),O(1.35,1.65,x),O(4.6,4.2,x),O(1.9,.4,x),1.4,0,40],fo:3.2,dof:.7,f:()=>{pe([[Mt,{x:-.8,z:-2.9,c:"rap3",eng:1}],[tt,{x:.5,z:-3,c:"froh",eng:1}],[$e,{x:-1.9,z:-3.4,c:"rap4",eng:1}]]),Ws(T.breit<1?.75:.2,1.6,Tt+.1,ce.set(-.2,1.3,-3).clone()),qs(T.breit<1?1.55:1.9,T.breit<1?1.2:1.7,Tt-.15),vn("stuhl",2.9,0,1.2,Tt+.4),vn("sb0",-2.7,0,.6,2.5),vn("sb1",3.5,0,-.8,-2.1),vn("fr0",-3.4,0,-2.6,1.7),tr([[.9,2.6,.5],[1.4,2.9,2]])}},{b:66,s:"v",l:"blau",h:x=>[1.2*(1-Zt(.75,.95,x)),.9*(1-Zt(.35,.5,x)),.9*(1-Zt(.5,.65,x))],key:.5,rim:1,nebel:1.8,nachher:1,sp:[0,-2.2,0],c:x=>[O(0,.12,x),O(1.1,.75,x),O(1.9,1.4,x),0,O(1.5,1.3,x),-9,40],fo:x=>O(4.2,3.6,x),f:()=>{pe([[Mt,{x:0,z:O(-4.6,-10,T.k),r:Tt,c:"gang1",bl:0,h:V}],[tt,{x:1.2,z:O(-4.8,-10.2,T.k),r:Tt,c:"gang3",ab:1,bl:0,h:V}],[$e,{x:-1.2,z:O(-4.9,-10.1,T.k),r:Tt,c:"gang2",ab:2,bl:0,h:V}]]),tr([[.9,-1.6,.6],[-.8,-1.2,-.5],[1.3,-.8,2]])}}],bt=[[-4.6,-9.4,5],[-3.1,-10,1],[3.2,-10,0],[4.7,-9.4,2],[-6.1,-8.4,3],[6.2,-8.4,1]],Nt=[[-1.9,-6.4,1],[-1.4,-8.4,5],[2.6,-7.4,2],[-2.1,-4.6,0]],Xt=[[-2.2,-8.2,5],[2.2,-8.4,1],[-1.5,-9.6,2],[1.5,-9.8,0]],Dn={1:0,4(){ae.wald(Nt),ae.lila($e)},5(){ae.lila($e,"Right",{x:.2,z:.3,y:-.06})},6(){ae.qualm(Zt(.5,.8,T.k))},7(){ae.lila($e,"Left")},8(){ae.wald(bt),ae.michelle(3.15,-3.7,-.35,"sal1",2),ae.lila($e),ae.qualm(.8)},10(){ae.wald(bt),ae.michelle(-1.35,-5.4,.2,"sal3",4)},11(){ae.wald(bt),ae.qualm(1),ae.faecher(B[1])},12(){ae.wald(bt),ae.michelle(2.55,O(-10.4,-5.4,T.k),-.1,"sal2",0),ae.lila($e),ae.faecher(tt)},14(){ae.wald(bt),ae.geld(.5)},15(){ae.wald(bt),ae.michelle(3,-4.3,-.35,"sal3",10),ae.lila($e,"Left"),ae.pumpe(B[4])},16(){ae.wald(bt),ae.michelle(-3.6,-6.4,1.1,"sal1",6,{eng:1}),ae.faecher($e,"Left"),ae.pumpe(B[3])},18(){ae.wald(bt),ae.qualm(1.2),ae.geld(.6)},19(){ae.wald(bt),ae.lila(Mt,"Left",{x:.21,z:.28,y:-.05})},20(){ae.wald(Xt),ae.michelle(2.3,-2.8,-.45,"sal1",0),ae.lila($e),ae.faecher(tt),ae.geld(1),ae.champ(B[3]),ae.pumpe(B[0],{schuss:1})},22(){ae.wald(Nt),ae.faecher(B[1])},24(){ae.wald(Nt),ae.geld(1,-2.6),ae.lila($e),ae.michelle(-.15,-1.75,.3,"sal3",8,{eng:1}),ae.champ(B[2]),ae.pumpe(B[3],{schuss:1})},26(){ae.geld(1,-4.5),ae.berg(-2.6,-2.9,.5),ae.qualm(1)},27(){ae.wald(bt),ae.michelle(2.5,-4.2,-.3,"sal1",4)},28(){ae.wald(Nt),ae.lila(B[0]),ae.michelle(-1.35,O(-7.4,-5.2,T.k),.3,"sal2",4)},30(){ae.butterTelefon(tt)},31(){ae.lila($e)},32(){ae.wald(Nt),ae.michelle(-.55,-3.1,.25,"sal1",8),ae.lila(Mt),ae.pumpe(B[1])},35(){ae.wald(Nt),ae.butterFaecher(tt)},36(){ae.wald(Xt),ae.pumpe(B[1])},38(){ae.butterTelefon(tt)},39(){ae.wald(bt),ae.geld(.5)},40(){ae.wald(Nt),ae.michelle(2.55,-1.9,-.6,"sal3",0,{eng:1}),ae.lila($e,"Right")},42(){ae.wald(Nt),ae.geld(1,-2.6),ae.michelle(-.1,-1.6,.3,"sal1",2,{eng:1}),ae.champ(B[2]),ae.lila($e),ae.pumpe(B[4],{schuss:1})},44(){ae.wald(Xt),ae.lila(Mt),ae.michelle(1.95,-5,-.3,"sal3",6)},46(){ae.wald(Xt),ae.lila($e,"Left",{x:.22,z:.27,y:-.05})},48(){ae.wald(Xt),ae.michelle(-2.3,O(-10.2,-5.4,T.k),0,"sal2",8),ae.lila(Mt),ae.pumpe(B[0])},50(){ae.geld(.8),ae.faecher($e)},51(){ae.lila(tt)},52(){ae.wald(bt),ae.michelle(3.1,-4.6,-.5,"sal1",10,{eng:1}),ae.lila(Mt),ae.faecher(tt),ae.qualm(1),ae.berg(-1.5,-3.2,.3)},54(){ae.wald(bt),ae.geld(.6)},55(){ae.wald(bt)},56(){ae.wald(bt),ae.geld(1),ae.michelle(-3.1,-3.5,.4,"sal3",12),ae.lila(tt),ae.champ(B[2]),ae.champ(B[4]),ae.pumpe(B[3],{schuss:1})},60(){ae.wald(bt),ae.geld(1),ae.michelle(-3.1,-3.3,.4,"sal1",0),ae.champ(B[2]),ae.champ(B[3]),ae.pumpe(tt,{schuss:1}),ae.lila($e),ae.berg(.6,-1.9,-.3)},62(){ae.michelle(1.75,-3.3,-.3,"sal3",2,{eng:1}),ae.lila(Mt),ae.wald([[-4.6,-9.4,5],[-3.1,-10,1],[3.2,-10,0],[4.7,-9.4,2]]),ae.berg(.6,-1.6,-.3)},64(){ae.michelle(1.35,-3.2,-.25,"steh",0,{eng:1,h:["locker","latte"]}),ae.lila(Pe,"Left")}};gt.forEach((x,C)=>x.e=gt[C+1]?.b??lu);let Se={art:"",seit:-99,flg:0,zei:0,nah:0,pkt:0,tr:0,n:0,log:[]},Nn=["huhn","maus1","hippo","hampel","maus3","robo","maus2","br2"],Ft=["hoernli","peace","shaka","drei","daumen","zeig"],ir=x=>{let C=T.s,se=Nr(C-Math.round(C)),fe=se<.13?2:se<.24?1:0;return Se.n++,Se.tr+=fe?1:0,Se.pkt+=[2,6,10][fe]*(x===Se.art&&T.s-Se.seit<3?.4:1),(x==="flagge"&&Se.art==="flagge"||x==="flagge")&&(Se.flg=(Se.flg+(Se.art==="flagge"?1:0))%6),x==="zeichen"&&(Se.zei=(Se.zei+1)%Ft.length),x==="tanz"&&(Se.tz=((Se.tz??-1)+1)%Nn.length),x==="nah"&&(Se.nahT=T.s),Se.art=x,Se.seit=T.s,fe},Mn=0,rr=1;function Vi(x){let C=it;if(Mn=0,x.nah)return;if(!x.sp){$n(C,null);return}let[se,fe,ee]=x.sp,Me=T.s-Se.seit,Ie=Me<8?Se.art:"",me={x:se,z:fe,r:ee,c:"rap4",ab:5,h:V,froh:.35,wi:1};if(Ie==="tanz"&&(me={...me,c:Nn[Se.tz||0],ab:0,h:V,froh:.9,bl:.5}),Ie==="zeichen"&&(me={...me,c:["rap3","rap1","rap4"][Se.zei%3],h:[Ft[Se.zei],Ft[Se.zei]],boese:.8,froh:0}),Ie==="flagge"&&(me={...me,c:"froh",froh:.9}),!x.nachher){let Qe=T.breit,ze=x.c(.5),Xe=ze[0]*(Qe<1&&Nr(ze[0])>1.6?O(1,Qe,.5):1),Be=ze[3]*O(1,Qe,.6)-Xe,ft=ze[5]-ze[2],dt=En(.001,Math.hypot(Be,ft)),Pt=-ft/dt,Ut=Be/dt,zt=se*Qe-Xe,Ht=fe-ze[2],sn=(zt*Be+Ht*ft)/dt,cn=zt*Pt+Ht*Ut,Wt=sn*Math.tan(ze[6]*Tt/360)*a.aspect,$t=cn;if(Wt>.35){let Fn=En(.12,Wt-.32);$t=wi(cn,-Fn,Fn),Nr($t)<ni(.55,Fn*.65)&&($t=(cn<0?-1:1)*ni(.7,Fn*.7))}me.x=se*Qe+($t-cn)*Pt,me.z=fe+($t-cn)*Ut,me.eng=1;let Qt=ce.set(me.x,1.4,me.z).applyMatrix4(a.matrixWorldInverse),ri=En(.1,-Qt.z*Math.tan(a.fov*Tt/360)*a.aspect-.23),Jn=En(0,Nr(Qt.x)-ri),si=-Math.sign(Qt.x)*Jn*Zt(0,.28,Jn)*Zt(.45,1.1,-Qt.z);Le.set(1,0,0).transformDirection(a.matrixWorld),me.x+=Le.x*si,me.z+=Le.z*si}let Ue=Se.nahT!==void 0?T.s-Se.nahT:99,st=Ue<7?Zt(0,.8,Ue)*(1-Zt(5.6,6.6,Ue)):0;if(st>0){a.updateMatrixWorld();let Qe=Math.tan(a.fov*Tt/360),ze=.92/Qe*.36+.36;Mn=st,rr=ze;let Xe=0,Be=ce.set(Xe,-.06,-ze).applyMatrix4(a.matrixWorld),ft=En(-.75,ni(.55,Be.y-1.62*(C.o.groesse||1))),dt=Be.x,Pt=Be.z;me.x=O(me.eng?me.x:me.x*T.breit,dt,st),me.z=O(me.z,Pt,st),me.y=ft*st,me.eng=1,me.r=O(me.r,Math.atan2(a.position.x-dt,a.position.z-Pt),st),me.bl=1,me.froh=.55,me.c="steh",me.wi=1.6,me.te=1.4;let Ut=Se.art==="zeichen"?Ft[Se.zei]:"peace";me.h=[Ut,Ut],me.mund=zt=>{zt[0]=.35*st*(.5+.5*lt(T.s*Tt)),zt[5]=.8*st},me.ik=zt=>{let Ht=a.getWorldQuaternion(new an);for(let sn of[-1,1]){let cn=sn>0?"L":"R",Wt=new z(sn*(ni(.31,Qe*a.aspect*ze*.68)+.009*lt(T.s*Tt)),-.177+.02*On(T.s*Tt),-ze+.12).applyMatrix4(a.matrixWorld),$t=new z(sn*.72,-1,0).applyQuaternion(Ht),Qt=Ht.clone().multiply(new an().setFromEuler(new Rn(.12,-sn*.32,-sn*.16)));Ti(zt,sn>0?"Left":"Right",Wt,$t,st,Zl(cn,Qt))}}}if($n(C,me),st>0){let Qe=_t(C,"Head").getWorldPosition(ce),ze=de.set(0,.11*rr*Math.tan(a.fov*Tt/360),-rr).applyMatrix4(a.matrixWorld);C.g.position.addScaledVector(ze.sub(Qe),st),C.g.updateMatrixWorld(!0)}if(Ie==="flagge"){let Qe=Et[Se.flg];Yn(C,Qe,"stange2",0,st>0?.35:.8)}}let Ai=new _n(4,4,{type:Gn,generateMipmaps:!0,minFilter:di,magFilter:dn}),ut=new kn;function bn(){ut.fov=a.fov,ut.aspect=a.aspect,ut.near=a.near,ut.far=60;let x=a.matrixWorld,C=ce.setFromMatrixPosition(x),se=de.set(0,0,-1).transformDirection(x),fe=Le.set(0,1,0).transformDirection(x);ut.position.set(C.x,-C.y,C.z);let ee=new z(C.x+se.x,-(C.y+se.y),C.z+se.z);ut.up.set(fe.x,-fe.y,fe.z),ut.lookAt(ee),ut.updateProjectionMatrix(),ut.updateMatrixWorld();let Me=new li(new z(0,1,0),-.004).applyMatrix4(ut.matrixWorldInverse),Ie=new yt(Me.normal.x,Me.normal.y,Me.normal.z,Me.constant),me=ut.projectionMatrix,Ue=new yt((Math.sign(Ie.x)+me.elements[8])/me.elements[0],(Math.sign(Ie.y)+me.elements[9])/me.elements[5],-1,(1+me.elements[10])/me.elements[14]);Ie.multiplyScalar(2/Ie.dot(Ue)),me.elements[2]=Ie.x,me.elements[6]=Ie.y,me.elements[10]=Ie.z+1,me.elements[14]=Ie.w,ut.projectionMatrixInverse.copy(me).invert(),er.an.value=0,er.bild.value=null;let st=Kt.flatMap(ze=>[ze.pelz,...ze.haare]).filter(ze=>ze?.visible);st.forEach(ze=>ze.visible=!1),Zn(0);let Qe=q.visible;q.visible=!1,n.shadowMap.autoUpdate=!0,n.setRenderTarget(Ai),n.clear(),n.render(s,ut),n.shadowMap.autoUpdate=!1,q.visible=Qe,st.forEach(ze=>ze.visible=!0),Zn(1),er.an.value=1,er.bild.value=Ai.texture}let Zn=x=>{for(let C of Kt)if(C.nah.length){let se=C.g.position.distanceTo(a.position)*Math.tan(a.fov*Tt/360),fe=x&&(se<(t>1?1.75:t?1.25:.85)||C===T.star&&se<(t>1?2.2:1.5));C.nah.forEach(ee=>ee.visible=fe),C.fern.visible=!fe}},rn=new Ns(n),xn=new Lr(t>1?128:64,{type:Gn}),ii=new gr(.1,120,xn),Ys=null,du=x=>{let C=[];s.traverse(se=>{se.isMesh&&se.visible&&!Object.values(D).includes(se)&&se.parent&&(C.push(se),se.visible=!1)}),x(),C.forEach(se=>se.visible=!0)};function lp(){du(()=>{er.an.value=0,ii.position.set(0,1.3,-3),ii.update(n,s);let x=rn.fromCubemap(xn.texture);Ys?.dispose(),Ys=x,s.environment=x.texture})}du(()=>{for(let x in D)X(x),N[x]=u.sh?.[x]||k(x,1.35,x==="v"?-3.5:-3)}),l(),ka.value=1;let pu=[0,0],Zs=1;function mu(x,C,se){pu=[x,C,se],n.setPixelRatio(1);let fe=En(2,Bi(x*se*Zs)&-2),ee=En(2,Bi(C*se*Zs)&-2);n.setSize(fe,ee,!1),r.groesse(fe,ee),a.aspect=x/C;let Me=t>1?2:3;Ai.setSize(En(2,Bi(fe/Me)),En(2,Bi(ee/Me))),er.groesse.value.set(fe,ee),T.breit=x/C<1?.62:x/C<1.4?.82:1}let gu=-1,$1=!0,cp=0,Xa=new Oe,uc=new Oe,fc=new Oe;function hp(x,C=x){let se=wi((x-ou)/ec,0,lu-1e-4);T.sp=x,T.t=C,T.b=se,T.s=se*4,Kl.value=Oi.zeit.value=C;let fe=gt.length-1;for(;fe>0&&gt[fe].b>se;)fe--;let ee=gt[fe];T.k=(se-ee.b)/(ee.e-ee.b);let Me=T.k,Ie=fe!==gu;gu=fe,ns=0,T.star=null,Ie&&X(ee.s);let me=Ke[ee.l],Ue=ee.h(Me),st=se>=8&&se<60&&se!==23||se>=60&&se<66?1:.25,Qe=(ee.h===void 0,1);F[0].setRGB(...me[0]).multiplyScalar(Ue[0]*(1+.08*st*Z(0,3))),F[1].setRGB(...me[1]).multiplyScalar(Ue[1]*O(1,.42+1.15*he(0,2.4),st*.85)),F[2].setRGB(...me[2]).multiplyScalar(Ue[2]*O(1,.42+1.15*he(1,2.4),st*.85)),ka.value=ee.nachher?1-Zt(.7,.95,Me):1;let ze=Oi.sh.value,Xe=N[ee.s];for(let ke=0;ke<9;ke++){let Sn=0,xi=0,or=0;for(let Hi=0;Hi<3;Hi++){let pc=Xe[Hi][ke];Sn+=pc[0]*F[Hi].r,xi+=pc[1]*F[Hi].g,or+=pc[2]*F[Hi].b}ze[ke].set(Sn,xi,or)}Kt.forEach(ke=>{ke.g.visible=!1});for(let ke in We)We[ke].parent===s&&(We[ke].visible=!1);Et.forEach(ke=>ke.visible=!1),je.visible=!1,Vt.visible=!1,Je.s.visible=!1,Jl.value.forEach(ke=>ke.w=0),nr.vorher();let Be=ee.c(Me),ft=ee.schlag?1:.6,dt=.011*(ee.dof?.55:1),Pt=C*1.1,Ut=Be[0]*(T.breit<1&&Nr(Be[0])>1.6?O(1,T.breit,.5):1);a.position.set(Ut+Ga(Pt,1)*dt,Be[1]+Ga(Pt,2)*dt*.8,Be[2]+Ga(Pt,3)*dt),a.up.set(lt(Be[7]||0),On(Be[7]||0),0),ce.set(Be[3]*O(1,T.breit,.6)+Ga(Pt*.9,4)*dt*1.6,Be[4]+Ga(Pt*.9,5)*dt*1.4,Be[5]),a.lookAt(ce);let zt=Math.tan(Be[6]*Tt/360),Ht=a.aspect,sn=Ht>=1.5?zt:Ht<.8?zt*(ee.dof>1.1?1.26:1.1):zt*1.06;if(a.fov=ni(88,2*Math.atan(sn)*180/Tt*(1-.022*ft*st*Z(0,6))),a.updateProjectionMatrix(),a.updateMatrixWorld(!0),ee.f(Me),Dn[ee.b]?.(Me),a.aspect<1&&T.star&&!ee.stat&&!ee.nachher){let ke=ce.setFromMatrixPosition(_t(T.star,"Head").matrixWorld).applyMatrix4(a.matrixWorldInverse),Sn=ke.x/En(.2,-ke.z),xi=Math.tan(a.fov*Tt/360)*a.aspect*(ee.dof?.14:.5);ke.z<-.3&&Nr(Sn)>xi&&(a.rotateY(-(Math.atan(Sn)-Math.atan(Math.sign(Sn)*xi))),a.updateMatrixWorld(!0))}Vi(ee),nr.nachher(),Kt.forEach(ke=>Gd(ke,a,r.h,t>1?1:.7));let cn=[...re,Pe,it].filter(ke=>ke.g.visible)[0],Wt=ee.nah?it:T.star||[Mt,tt,$e].find(ke=>ke.g.visible)||cn,$t=ee.kz?ce.set(...ee.kz):Wt?Wt.g.position:ce.set(0,.8,-3),Qt=de.copy(a.position).sub($t).setY(0).normalize(),ri=Le.set(Qt.z,0,-Qt.x),Jn=fe%2?1:-1;if(w.target.position.set($t.x,1.15,$t.z),w.position.copy(w.target.position).addScaledVector(Qt,2.7).addScaledVector(ri,1.9*Jn).setY(2.75),w.intensity=61*(ee.key??1)*(ee.dof>1?.87:1),w.color.setRGB(1,.86,.72),w.angle=.62,p.target.position.set($t.x,1.3,$t.z),p.position.copy(p.target.position).addScaledVector(Qt,-2.9).addScaledVector(ri,2.5*Jn).setY(2.7),p.color.copy(F[1]).multiplyScalar(1/En(.001,En(F[1].r,F[1].g,F[1].b))),p.intensity=85*(ee.rim??1)*O(.75,1.25,he(0,2.4)*st)*ni(1,Ue[1]+.15),S.target.position.copy(p.target.position),S.position.copy(S.target.position).addScaledVector(Qt,-2.7).addScaledVector(ri,-2.6*Jn).setY(2.4),S.color.copy(F[2]).multiplyScalar(1/En(.001,En(F[2].r,F[2].g,F[2].b))),S.intensity=85*(ee.rim??1)*O(.75,1.25,he(1,2.4)*st)*ni(1,Ue[2]+.15),ee.nachher){let ke=1-Zt(.7,.95,Me);w.intensity*=ke,p.intensity*=ke,S.intensity*=ke}s.environmentIntensity=.75;let si=ee.nebel??1,Fn=Xa.copy(F[0]).multiplyScalar(.3).add(uc.copy(F[1]).multiplyScalar(.13)).add(fc.copy(F[2]).multiplyScalar(.13)),vi=ee.s==="v"?.045:ee.s==="p"?.055:.075;nu.value.set(Fn.r*vi*1.4,Fn.g*vi*1.4,Fn.b*vi*1.5,.012+.01*si),s.background.setRGB(Fn.r*vi*.55+6e-4,Fn.g*vi*.55+8e-4,Fn.b*vi*.6+.0018);let Ei=q.material.uniforms;Ei.f1.value.copy(F[1]).multiplyScalar(.055),Ei.f2.value.copy(F[2]).multiplyScalar(.055),Ei.f3.value.copy(F[0]).multiplyScalar(.018),Ei.st.value=ni(1,.34*si);let sr=new ot,ar=q.geometry.attributes.d,Ur=ee.s==="v"?9:3;for(let ke=0;ke<_;ke++){let Sn=(gi(ke+1)+C*.011*(1+gi(ke+9)))%1;sr.makeTranslation((Sn-.5)*Ur*2.2,gi(ke+5)*(ee.s==="v"?1.5:1.1)+.15,-1.5-gi(ke+3)*(ee.s==="v"?12:11)),q.setMatrixAt(ke,sr),ar.setXYZW(ke,gi(ke+7)*6+C*.05*(gi(ke+2)-.5),2.4+gi(ke+4)*2.6,lt(Sn*Tt)*(.5+.5*gi(ke+6)),gi(ke+8))}ar.needsUpdate=q.instanceMatrix.needsUpdate=!0;let Gi=ee.s==="v"?[[-7,9,-13,0],[7,9,-13,1],[-3.5,10.4,-13.2,1],[3.5,10.4,-13.2,0],[-11,7,-9,0],[11,7,-9,1]]:ee.s==="p"?[[-1.9,4.2,-3,0],[1.9,4.2,-3,1],[-1.9,4.2,-8.6,1],[1.9,4.2,-8.6,0]]:[[-1.35,2.85,-2.8,0],[1.35,2.85,-2.8,1],[-1.35,2.85,-6.5,1],[1.35,2.85,-6.5,0]],Ri=new pn;for(let ke=0;ke<we;ke++){let Sn=Gi[ke];if(!Sn){Te.setMatrixAt(ke,sr.makeScale(0,0,0)),A.setMatrixAt(ke,sr);continue}let xi=F[1+Sn[3]],or=ee.s==="v"?1:.35;Ri.position.set(Sn[0],Sn[1],Sn[2]),Ri.rotation.set((ee.s==="v"?-.75:-.12)+.28*or*lt(T.s*Tt/4+ke),0,.45*or*lt(T.s*Tt/4*1.5+ke*1.9)-(Sn[0]>0?.25:-.25)*(ee.s==="v"?1:.2));let Hi=ee.s==="v"?13:3.6;Ri.scale.set(Hi*.16,Hi,Hi*.16),Ri.updateMatrix(),Te.setMatrixAt(ke,Ri.matrix),Te.setColorAt(ke,Xa.copy(xi).multiplyScalar((ee.s==="v"?.28:.1)*si)),Ri.scale.setScalar(ee.s==="v"?1.5:.001),Ri.updateMatrix(),A.setMatrixAt(ke,Ri.matrix),A.setColorAt(ke,Xa.copy(xi).multiplyScalar(2.6))}for(let ke of[Te,A])ke.instanceMatrix.needsUpdate=!0,ke.instanceColor.needsUpdate=!0;let dc=ee.feuer?En(Math.exp(-((se-ee.b)*4)%4*1.1),0)*(se-ee.b<4?1:0):0;if(Q.visible=dc>.02,Q.visible){let ke=Q.material.uniforms;ke.ze.value=C,ke.an.value=dc,ee.feuer.forEach(([Sn,xi],or)=>ke.x.value[or].set(Sn*O(1,T.breit,.5),0,xi)),p.intensity+=dc*60}if(le.visible=!!ee.funken||ee.b===62,le.visible){let ke=le.material.uniforms;ke.ze.value=C,ke.an.value=ee.b===62?1-Zt(.1,.3,Me):1,(ee.funken||[[-4,-7],[4,-7]]).forEach(([Sn,xi],or)=>ke.x.value[or].set(Sn*O(1,T.breit,.5),0,xi))}E.visible=!!ee.konf,E.visible&&(E.material.uniforms.ze.value=(se-60)*ec,E.material.uniforms.li.value.copy(F[1]).add(F[2]).multiplyScalar(.1).add(Xa.setRGB(.5,.45,.4)),E.material.uniforms.m.value.set(0,0,-3.2)),Gt.value.setRGB(9,8.4,7.6),Ie&&lp(),t>1||Ie||!(cp++&1)?bn():Zn(1);let up=se<.6?1-Zt(.02,.5,se):se>67.2?Zt(67.25,67.95,se):0,fp=typeof ee.fo=="function"?ee.fo(Me):ee.fo||(Wt?En(.4,ce.setFromMatrixPosition(_t(Wt,"Head").matrixWorld).sub(a.position).dot(de.set(0,0,-1).transformDirection(a.matrixWorld))-.07):4);uc.setRGB(...me[2]).multiplyScalar(.1),fc.setRGB(1.03,1,.955);let dp=O(fp,rr-.05,Zt(.35,.8,Mn));return r.male(s,a,{zeit:C,fokus:dp,dof:(ee.dof??.19)*.66,belich:1.16,schatten:uc,lichter:fc,schwarz:up,weiss:0,bloom:.055,streif:.17,rand:.68,satt:1.035,ab:.29,balken:i.balken?i.balken():0}),fe}return{SH:N,male:hp,groesse:mu,setzSkala(x){Nr(x-Zs)>.01&&(Zs=x,mu(...pu))},skala:()=>Zs,druck:ir,SP:Se,Z:T,SZ:gt,ENDE:ou+lu*ec,TAKT:ec,V0:ou,r:n,cam:a,sz:s,teile:x=>{Mt=re[x[0]],tt=re[x[1]],$e=re[x[2]]},ALLE:Kt,D:We}}var gn=i=>document.getElementById(i),Wa=(i,e)=>{try{return e===void 0?localStorage.getItem(i):localStorage.setItem(i,e)}catch{return null}},oc=i=>{try{return JSON.parse(Wa(i)||"null")}catch{return null}},uu=new URLSearchParams(location.search),nc=oc("stadt")||{},B1=String(oc("latte-name")||"").slice(0,14)||"Du",Jd={michelle:[1,9,2,0,0,0,10,9,10,4,10,1,0,0,0,0,0],latte:[0,8,1,0,4,1,4,1,4,3,4,0,2,1,0,0,0],jade:[0,1,0,3,0,0,0,3,7,3,1,0,1,0,0,0,0],gaggi:[0,0,3,1,3,0,0,0,3,1,10,3,7,0,0,0,0],anwalt:[1,3,0,0,0,0,0,2,10,0,10,1,1,0,0,0,0],samshel:[0,4,6,0,0,2,5,1,9,0,1,3,6,1,0,0,0],sevderus:[1,4,3,0,0,4,0,4,0,2,0,13,3,0,0,0,0],becher:[0,13,0,2,0,9,3,0,3,1,1,0,2,0,0,0,0],benno:[0,2,5,0,0,6,3,5,1,0,1,0,0,1,0,0,0]},k1=Array.isArray(nc.ich)&&nc.ich.length>=14?nc.ich:Jd[nc.figur]||Jd.latte,lc=matchMedia("(pointer:coarse)").matches,V1=navigator.deviceMemory&&navigator.deviceMemory<4||navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4&&lc,rc=uu.has("q")?+uu.get("q"):V1?0:lc?1:2,At=null,Bn=null,Ha=null,Vs=null,ep=0,Gs=!1;var cc=!1,tp=null,sc=()=>Wa("lattesound")!=="off",G1=gn("film"),H1=()=>Math.min(devicePixelRatio||1,rc>1||rc?1.5:1.1),np=()=>{At&&At.groesse(innerWidth,innerHeight,H1())},Kd=i=>{gn("los").textContent=i},cu=i=>new Promise(e=>setTimeout(e,i));async function W1(){let i=fetch("../lied.mp3").then(a=>{if(!a.ok)throw new Error("lied "+a.status);return a.arrayBuffer()}).then(async a=>{let o=window.OfflineAudioContext||window.webkitOfflineAudioContext;try{Ha=await new o(2,44100,44100).decodeAudioData(a.slice(0))}catch{}return a}).catch(()=>null);At=await Zd({leinwand:G1,weg:"./",stufe:rc,figur:k1,fort:a=>{gn("bal").style.width=Math.round(a*70)+"%"}}),np();let e=[.5,4.5,8.6,21.5,26.5,34.5,37.5,60.5,62.8,56.7];Kd("Licht wird eingerichtet"),await cu(40);for(let[a,o]of e.entries())At.male(At.V0+o*At.TAKT,0),At.r.info.reset(),gn("bal").style.width=70+Math.round((a+1)/e.length*26)+"%",await cu(30);let t=At.r.getContext(),n=new Uint8Array(4),r=()=>{let a=performance.now();for(let o=0;o<2;o++)At.male(At.V0+56.72*At.TAKT,0);return t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,n),At.r.info.reset(),(performance.now()-a)/2};r();let s=r();lc&&s>26&&At.setzSkala(s>70?.5:s>42?.66:.8),window.__lied=await Promise.race([i,cu(9e3)]),At.male(At.V0+(rc>1?20.4:56.75)*At.TAKT,0),At.r.info.reset(),gn("bal").style.width="100%",document.body.classList.add("bereit"),gn("los").disabled=!1,Kd("Action!")}var ac=0,q1=()=>{if(!Gs)return 0;let i=(performance.now()-ac)/1e3;if(Bn&&Vs&&Bn.state==="running"){let e=Math.max(0,Bn.currentTime-ep-(Bn.outputLatency||0));return Math.abs(e-i)>.05&&(ac=performance.now()-e*1e3),e}return i};function X1(i){if(!Ha||!Bn)return;try{Vs?.stop()}catch{}Vs=Bn.createBufferSource(),Vs.buffer=Ha;let e=Bn.createGain();e.gain.value=sc()?.9:0,Vs.connect(e).connect(Bn.destination),At.klang=e,ep=Bn.currentTime+.06-i,Vs.start(Bn.currentTime+.06,i)}function ip(i=0){if(At){ac=performance.now()-i*1e3,Gs=!0,cc=!1,Object.assign(At.SP,{art:"",seit:-99,pkt:0,tr:0,n:0,nahT:void 0}),document.body.className="bereit spielt",rp(0);try{Bn??(Bn=new(window.AudioContext||window.webkitAudioContext));let e=()=>X1((performance.now()-ac)/1e3),t=Bn.resume();Ha?Bn.state==="running"?e():(t||Promise.resolve()).then(e,()=>{}):window.__lied&&Bn.decodeAudioData(window.__lied.slice(0)).then(n=>{Ha=n,e()},()=>{})}catch{}try{navigator.wakeLock?.request("screen").then(e=>tp=e,()=>{})}catch{}}}var Y1=0,rp=i=>{Y1=i,gn("fame").textContent=Math.round(i)},sp=(i,e)=>{if(e?.preventDefault(),!Gs||cc)return;let t=At.druck(i),n=document.querySelector('[data-a="'+i+'"]');rp(At.SP.pkt),n.classList.remove("gut","spitze"),n.offsetWidth,t&&n.classList.add(t>1?"spitze":"gut"),navigator.vibrate?.(t>1?18:8);let r=document.createElement("i");r.className="plus"+(t>1?" top":""),r.textContent=t>1?"Im Takt!":t?"+6":"+2",n.append(r),setTimeout(()=>r.remove(),700)};document.querySelectorAll("[data-a]").forEach(i=>i.addEventListener("pointerdown",e=>sp(i.dataset.a,e)));addEventListener("keydown",i=>{let e={1:"tanz",2:"flagge",3:"zeichen",4:"nah"}[i.key];e&&!i.repeat&&sp(e),i.key==="Escape"&&(location.href="../")});gn("los").onclick=()=>ip(+(uu.get("b")||0)*2.526);gn("zu").onclick=()=>location.href="../";gn("ton").onclick=()=>{Wa("lattesound",sc()?"off":"on"),ap(),At?.klang&&(At.klang.gain.value=sc()?.9:0)};var ap=()=>gn("ton").classList.toggle("aus",!sc());ap();gn("nochmal").onclick=()=>ip(0);gn("heim").onclick=()=>location.href="../";var Z1=[[0,"Statist"],[250,"Komparse"],[600,"Nebenrolle"],[1100,"Publikumsliebling"],[1800,"Hauptrolle"],[2600,"Superstar"]];function J1(){cc=!0,Gs=!1;try{tp?.release()}catch{}let i=Math.round(At.SP.pkt),e=Z1.findLast(r=>i>=r[0])[1],t=oc("dreh")||{},n=Math.max(t.b||0,i);if(Wa("dreh",JSON.stringify({n:(t.n||0)+1,b:n})),document.body.className="bereit ende",gn("rolle").textContent=e,gn("wer").textContent=B1,gn("pkt").textContent=i,gn("neu").hidden=!(i>(t.b||0)&&i>0),window.BOARD&&i>(t.b||0))try{BOARD.result(document.createElement("div"),"dreh","fame",i)}catch{}}var $d=0,hu=0,ic=0,jd=0;function op(i){if(requestAnimationFrame(op),!At)return;let e=i-$d;if($d=i,!document.hidden){if(Gs){let t=q1();if(t>=At.ENDE-.05)return J1();At.male(t,t),At.r.info.reset();let n=(At.Z.s%1+1)%1;document.documentElement.style.setProperty("--t",n.toFixed(3));let r=Math.floor(t*25);if(r!==jd){jd=r;let s=a=>String(Math.floor(a)).padStart(2,"0");gn("tc").textContent="00:"+s(t/60)+":"+s(t%60)+":"+s(r%25)}if(gn("titel").classList.toggle("an",At.Z.b>.7&&At.Z.b<2),e<200&&(hu+=e,ic++),ic>=30){let s=hu/ic;ic=hu=0;let a=At.skala();s>30&&a>.5?At.setzSkala(Math.max(.5,a*(s>45?.78:.88))):s<18.5&&a<1&&At.setzSkala(Math.min(1,a*1.08))}}else if(!lc&&!cc&&document.body.classList.contains("bereit")){let t=At.V0+(20.4+i*12e-5%1.4)*At.TAKT;At.male(t,i/1e3),At.r.info.reset()}}}addEventListener("resize",np);document.addEventListener("visibilitychange",()=>{!Bn||!Gs||(document.hidden?Bn.suspend():Bn.resume())});var K1=(()=>{try{let i=document.createElement("canvas").getContext("webgl2");return!!i&&!!i.getExtension("EXT_color_buffer_float")||!!i&&!!i.getExtension("EXT_color_buffer_half_float")}catch{return!1}})();K1?W1().then(()=>requestAnimationFrame(op)).catch(i=>{console.error(i),Qd(i)}):Qd("WebGL2 fehlt");function Qd(i){let e=document.createElement("p");e.style.cssText="margin:0;opacity:.6;font-size:12px;text-align:center;max-width:300px;overflow-wrap:anywhere",e.textContent=String(i?.message||i||"").slice(0,160),gn("vorn").append(e),gn("los").textContent="Geht auf diesem Ger\xE4t nicht";let t=oc("dreh")||{};Wa("dreh",JSON.stringify({n:(t.n||0)+1,b:t.b||0})),gn("los").disabled=!1,gn("los").onclick=()=>location.href="../"}window.DF=()=>At;})();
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
