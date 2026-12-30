(()=>{var tf=0,Kc=1,nf=2;var Xr=1,rf=2,Rs=3,ji=0,kn=1,En=2,Yr=0,Cs=1,Ai=2,$c=3,jc=4,sf=5;var Zr=100,af=101,of=102,lf=103,cf=104,hf=200,uf=201,ff=202,df=203,Qc=204,eh=205,pf=206,mf=207,gf=208,vf=209,xf=210,_f=211,yf=212,Mf=213,bf=214,So=0,wo=1,To=2,xs=3,Ao=4,Eo=5,Ro=6,Co=7,th=0,Sf=1,wf=2,Ei=0,nh=1,ih=2,rh=3,sh=4,ah=5,oh=6,lh=7,Gc="attached",Tf="detached",ch=300,gr=301,Lr=302,Ta=303,Aa=304,_s=1e3,Zi=1001,Io=1002,pn=1003,el=1004;var hh=1005;var gn=1006,Af=1007;var fi=1008;var jn=1009,uh=1010,fh=1011,Is=1012,tl=1013,di=1014,Un=1015,Vn=1016,nl=1017,il=1018,Jr=1020,dh=35902,ph=35899,mh=1021,gh=1022,Qn=1023,Ji=1026,Qi=1027,rl=1028,sl=1029,Dr=1030,al=1031;var ol=1033,Ea=33776,Ra=33777,Ca=33778,Ia=33779,ll=35840,cl=35841,hl=35842,ul=35843,fl=36196,dl=37492,pl=37496,ml=37488,gl=37489,Pa=37490,vl=37491,xl=37808,_l=37809,yl=37810,Ml=37811,bl=37812,Sl=37813,wl=37814,Tl=37815,Al=37816,El=37817,Rl=37818,Cl=37819,Il=37820,Pl=37821,Ll=36492,Dl=36494,Nl=36495,Fl=36283,Ul=36284,La=36285,zl=36286;var sa=2300,Po=2301,yo=2302,Hc=2303,Wc=2400,qc=2401,Xc=2402;var Ef=3200;var Ol=0,Rf=1,vr="",Tn="srgb",Ar="srgb-linear",aa="linear",Qt="srgb";var Mo=7680;var Cf=519,If=512,Pf=513,Lf=514,vh=515,Df=516,Nf=517,xh=518,_h=519,Ff=35044;var yh="300 es",Si=2e3,ys=2001;function xp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var _p={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_p.Float16Array=Float16Array);function yp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ms(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Uf(){let i=Ms("canvas");return i.style.display="block",i}var xu={},bs=null;function Mh(...i){let e="THREE."+i.shift();bs?bs("log",e,...i):console.log(e,...i)}function zf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function tt(...i){i=zf(i);let e="THREE."+i.shift();if(bs)bs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ct(...i){i=zf(i);let e="THREE."+i.shift();if(bs)bs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function wi(...i){let e=i.join(" ");e in xu||(xu[e]=!0,tt(...i))}function Of(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Bf={[So]:So,[To]:Ro,[Ao]:Ao,[xs]:Eo,[wo]:wo,[Ro]:To,[Co]:Co,[Eo]:xs},Ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_u=1234567,ia=Math.PI/180,Hr=180/Math.PI;function Kr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gn[i&255]+Gn[i>>8&255]+Gn[i>>16&255]+Gn[i>>24&255]+"-"+Gn[e&255]+Gn[e>>8&255]+"-"+Gn[e>>16&15|64]+Gn[e>>24&255]+"-"+Gn[t&63|128]+Gn[t>>8&255]+"-"+Gn[t>>16&255]+Gn[t>>24&255]+Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]).toLowerCase()}function At(i,e,t){return Math.max(e,Math.min(t,i))}function bh(i,e){return(i%e+e)%e}function Mp(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function bp(i,e,t){return i!==e?(t-i)/(e-i):0}function ra(i,e,t){return(1-t)*i+t*e}function Sp(i,e,t,n){return ra(i,e,1-Math.exp(-t*n))}function wp(i,e=1){return e-Math.abs(bh(i,e*2)-e)}function Tp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ap(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ep(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Rp(i,e){return i+Math.random()*(e-i)}function Cp(i){return i*(.5-Math.random())}function Ip(i){i!==void 0&&(_u=i);let e=_u+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Pp(i){return i*ia}function Lp(i){return i*Hr}function Dp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Np(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Da(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Fp(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),f=s((e-n)/2),u=a((e-n)/2),d=s((n-e)/2),v=a((n-e)/2);switch(r){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*v,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*v,o*c);break;case"ZYZ":i.set(l*v,l*d,o*h,o*c);break;default:tt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Sh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Sh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Vf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Sh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ps={DEG2RAD:ia,RAD2DEG:Hr,generateUUID:Kr,clamp:At,euclideanModulo:bh,mapLinear:Mp,inverseLerp:bp,lerp:ra,damp:Sp,pingpong:wp,smoothstep:Tp,smootherstep:Ap,randInt:Ep,randFloat:Rp,randFloatSpread:Cp,seededRandom:Ip,degToRad:Pp,radToDeg:Lp,isPowerOfTwo:Dp,ceilPowerOfTwo:Np,floorPowerOfTwo:Da,setQuaternionFromProperEuler:Fp,normalize:Vf,denormalize:kf},Ch=class Ch{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ch.prototype.isVector2=!0;var Ke=Ch,on=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],f=n[r+3],u=s[a+0],d=s[a+1],v=s[a+2],M=s[a+3];if(f!==M||l!==u||c!==d||h!==v){let p=l*u+c*d+h*v+f*M;p<0&&(u=-u,d=-d,v=-v,M=-M,p=-p);let g=1-o;if(p<.9995){let b=Math.acos(p),N=Math.sin(b);g=Math.sin(g*b)/N,o=Math.sin(o*b)/N,l=l*g+u*o,c=c*g+d*o,h=h*g+v*o,f=f*g+M*o}else{l=l*g+u*o,c=c*g+d*o,h=h*g+v*o,f=f*g+M*o;let b=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=b,c*=b,h*=b,f*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],f=s[a],u=s[a+1],d=s[a+2],v=s[a+3];return e[t]=o*v+h*f+l*d-c*u,e[t+1]=l*v+h*u+c*f-o*d,e[t+2]=c*v+h*d+o*u-l*f,e[t+3]=h*v-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),f=o(s/2),u=l(n/2),d=l(r/2),v=l(s/2);switch(a){case"XYZ":this._x=u*h*f+c*d*v,this._y=c*d*f-u*h*v,this._z=c*h*v+u*d*f,this._w=c*h*f-u*d*v;break;case"YXZ":this._x=u*h*f+c*d*v,this._y=c*d*f-u*h*v,this._z=c*h*v-u*d*f,this._w=c*h*f+u*d*v;break;case"ZXY":this._x=u*h*f-c*d*v,this._y=c*d*f+u*h*v,this._z=c*h*v+u*d*f,this._w=c*h*f-u*d*v;break;case"ZYX":this._x=u*h*f-c*d*v,this._y=c*d*f+u*h*v,this._z=c*h*v-u*d*f,this._w=c*h*f+u*d*v;break;case"YZX":this._x=u*h*f+c*d*v,this._y=c*d*f+u*h*v,this._z=c*h*v-u*d*f,this._w=c*h*f-u*d*v;break;case"XZY":this._x=u*h*f-c*d*v,this._y=c*d*f-u*h*v,this._z=c*h*v+u*d*f,this._w=c*h*f+u*d*v;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ih=class Ih{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),h=2*(o*t-s*r),f=2*(s*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-s*f,this.z=r+l*f+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mc.copy(this).projectOnVector(e),this.sub(mc)}reflect(e){return this.sub(mc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ih.prototype.isVector3=!0;var F=Ih,mc=new F,yu=new on,Ph=class Ph{constructor(e,t,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],v=n[8],M=r[0],p=r[3],g=r[6],b=r[1],N=r[4],C=r[7],I=r[2],T=r[5],m=r[8];return s[0]=a*M+o*b+l*I,s[3]=a*p+o*N+l*T,s[6]=a*g+o*C+l*m,s[1]=c*M+h*b+f*I,s[4]=c*p+h*N+f*T,s[7]=c*g+h*C+f*m,s[2]=u*M+d*b+v*I,s[5]=u*p+d*N+v*T,s[8]=u*g+d*C+v*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*s,d=c*s-a*l,v=t*f+n*u+r*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/v;return e[0]=f*M,e[1]=(r*c-h*n)*M,e[2]=(o*n-r*a)*M,e[3]=u*M,e[4]=(h*t-r*l)*M,e[5]=(r*s-o*t)*M,e[6]=d*M,e[7]=(n*l-c*t)*M,e[8]=(a*t-n*s)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gc.makeScale(e,t)),this}rotate(e){return wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gc.makeRotation(-e)),this}translate(e,t){return wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ph.prototype.isMatrix3=!0;var pt=Ph,gc=new pt,Mu=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bu=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Up(){let i={enabled:!0,workingColorSpace:Ar,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Qt&&(r.r=dr(r.r),r.g=dr(r.g),r.b=dr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Qt&&(r.r=vs(r.r),r.g=vs(r.g),r.b=vs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===vr?aa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ar]:{primaries:e,whitePoint:n,transfer:aa,toXYZ:Mu,fromXYZ:bu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:e,whitePoint:n,transfer:Qt,toXYZ:Mu,fromXYZ:bu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),i}var Ot=Up();function dr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ns,Lo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ns===void 0&&(ns=Ms("canvas")),ns.width=e.width,ns.height=e.height;let r=ns.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ns}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ms("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=dr(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(dr(t[n]/255)*255):t[n]=dr(t[n]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zp=0,Ss=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Kr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(vc(r[a].image)):s.push(vc(r[a]))}else s=vc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function vc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var Op=0,xc=new F,Wn=class i extends Ki{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Zi,r=Zi,s=gn,a=fi,o=Qn,l=jn,c=i.DEFAULT_ANISOTROPY,h=vr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Kr(),this.name="",this.source=new Ss(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xc).x}get height(){return this.source.getSize(xc).y}get depth(){return this.source.getSize(xc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ch)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _s:e.x=e.x-Math.floor(e.x);break;case Zi:e.x=e.x<0?0:1;break;case Io:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _s:e.y=e.y-Math.floor(e.y);break;case Zi:e.y=e.y<0?0:1;break;case Io:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=ch;Wn.DEFAULT_ANISOTROPY=1;var Lh=class Lh{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=At(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],v=l[9],M=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-M)<.01&&Math.abs(v-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+M)<.1&&Math.abs(v+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let N=(c+1)/2,C=(d+1)/2,I=(g+1)/2,T=(h+u)/4,m=(f+M)/4,S=(v+p)/4;return N>C&&N>I?N<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(N),r=T/n,s=m/n):C>I?C<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(C),n=T/r,s=S/r):I<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(I),n=m/s,r=S/s),this.set(n,r,s,t),this}let b=Math.sqrt((p-v)*(p-v)+(f-M)*(f-M)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(p-v)/b,this.y=(f-M)/b,this.z=(u-h)/b,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this.w=At(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this.w=At(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Lh.prototype.isVector4=!0;var _t=Lh,Do=class extends Ki{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Wn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ss(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends Do{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},oa=class extends Wn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var No=class extends Wn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Qo=class Qo{constructor(e,t,n,r,s,a,o,l,c,h,f,u,d,v,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,h,f,u,d,v,M,p)}set(e,t,n,r,s,a,o,l,c,h,f,u,d,v,M,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=v,g[11]=M,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qo().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/is.setFromMatrixColumn(e,0).length(),s=1/is.setFromMatrixColumn(e,1).length(),a=1/is.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let u=a*h,d=a*f,v=o*h,M=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+v*c,t[5]=u-M*c,t[9]=-o*l,t[2]=M-u*c,t[6]=v+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,v=c*h,M=c*f;t[0]=u+M*o,t[4]=v*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-v,t[6]=M+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,v=c*h,M=c*f;t[0]=u-M*o,t[4]=-a*f,t[8]=v+d*o,t[1]=d+v*o,t[5]=a*h,t[9]=M-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,v=o*h,M=o*f;t[0]=l*h,t[4]=v*c-d,t[8]=u*c+M,t[1]=l*f,t[5]=M*c+u,t[9]=d*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,v=o*l,M=o*c;t[0]=l*h,t[4]=M-u*f,t[8]=v*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+v,t[10]=u-M*f}else if(e.order==="XZY"){let u=a*l,d=a*c,v=o*l,M=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+M,t[5]=a*h,t[9]=d*f-v,t[2]=v*f-d,t[6]=o*h,t[10]=M*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bp,e,kp)}lookAt(e,t,n){let r=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),br.crossVectors(n,ai),br.lengthSq()===0&&(Math.abs(n.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),br.crossVectors(n,ai)),br.normalize(),Xa.crossVectors(ai,br),r[0]=br.x,r[4]=Xa.x,r[8]=ai.x,r[1]=br.y,r[5]=Xa.y,r[9]=ai.y,r[2]=br.z,r[6]=Xa.z,r[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],v=n[2],M=n[6],p=n[10],g=n[14],b=n[3],N=n[7],C=n[11],I=n[15],T=r[0],m=r[4],S=r[8],U=r[12],D=r[1],W=r[5],Z=r[9],O=r[13],Y=r[2],j=r[6],te=r[10],G=r[14],ce=r[3],$=r[7],ie=r[11],ve=r[15];return s[0]=a*T+o*D+l*Y+c*ce,s[4]=a*m+o*W+l*j+c*$,s[8]=a*S+o*Z+l*te+c*ie,s[12]=a*U+o*O+l*G+c*ve,s[1]=h*T+f*D+u*Y+d*ce,s[5]=h*m+f*W+u*j+d*$,s[9]=h*S+f*Z+u*te+d*ie,s[13]=h*U+f*O+u*G+d*ve,s[2]=v*T+M*D+p*Y+g*ce,s[6]=v*m+M*W+p*j+g*$,s[10]=v*S+M*Z+p*te+g*ie,s[14]=v*U+M*O+p*G+g*ve,s[3]=b*T+N*D+C*Y+I*ce,s[7]=b*m+N*W+C*j+I*$,s[11]=b*S+N*Z+C*te+I*ie,s[15]=b*U+N*O+C*G+I*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],v=e[3],M=e[7],p=e[11],g=e[15],b=l*d-c*u,N=o*d-c*f,C=o*u-l*f,I=a*d-c*h,T=a*u-l*h,m=a*f-o*h;return t*(M*b-p*N+g*C)-n*(v*b-p*I+g*T)+r*(v*N-M*I+g*m)-s*(v*C-M*T+p*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(s*h-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],v=e[12],M=e[13],p=e[14],g=e[15],b=t*o-n*a,N=t*l-r*a,C=t*c-s*a,I=n*l-r*o,T=n*c-s*o,m=r*c-s*l,S=h*M-f*v,U=h*p-u*v,D=h*g-d*v,W=f*p-u*M,Z=f*g-d*M,O=u*g-d*p,Y=b*O-N*Z+C*W+I*D-T*U+m*S;if(Y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/Y;return e[0]=(o*O-l*Z+c*W)*j,e[1]=(r*Z-n*O-s*W)*j,e[2]=(M*m-p*T+g*I)*j,e[3]=(u*T-f*m-d*I)*j,e[4]=(l*D-a*O-c*U)*j,e[5]=(t*O-r*D+s*U)*j,e[6]=(p*C-v*m-g*N)*j,e[7]=(h*m-u*C+d*N)*j,e[8]=(a*Z-o*D+c*S)*j,e[9]=(n*D-t*Z-s*S)*j,e[10]=(v*T-M*C+g*b)*j,e[11]=(f*C-h*T-d*b)*j,e[12]=(o*U-a*W-l*S)*j,e[13]=(t*W-n*U+r*S)*j,e[14]=(M*N-v*I-p*b)*j,e[15]=(h*I-f*N+u*b)*j,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,f=o+o,u=s*c,d=s*h,v=s*f,M=a*h,p=a*f,g=o*f,b=l*c,N=l*h,C=l*f,I=n.x,T=n.y,m=n.z;return r[0]=(1-(M+g))*I,r[1]=(d+C)*I,r[2]=(v-N)*I,r[3]=0,r[4]=(d-C)*T,r[5]=(1-(u+g))*T,r[6]=(p+b)*T,r[7]=0,r[8]=(v+N)*m,r[9]=(p-b)*m,r[10]=(1-(u+M))*m,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=is.set(r[0],r[1],r[2]).length(),o=is.set(r[4],r[5],r[6]).length(),l=is.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Pi.copy(this);let c=1/a,h=1/o,f=1/l;return Pi.elements[0]*=c,Pi.elements[1]*=c,Pi.elements[2]*=c,Pi.elements[4]*=h,Pi.elements[5]*=h,Pi.elements[6]*=h,Pi.elements[8]*=f,Pi.elements[9]*=f,Pi.elements[10]*=f,t.setFromRotationMatrix(Pi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=Si,l=!1){let c=this.elements,h=2*s/(t-e),f=2*s/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),v,M;if(l)v=s/(a-s),M=a*s/(a-s);else if(o===Si)v=-(a+s)/(a-s),M=-2*a*s/(a-s);else if(o===ys)v=-a/(a-s),M=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Si,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-r),u=-(t+e)/(t-e),d=-(n+r)/(n-r),v,M;if(l)v=1/(a-s),M=a/(a-s);else if(o===Si)v=-2/(a-s),M=-(a+s)/(a-s);else if(o===ys)v=-1/(a-s),M=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=v,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Qo.prototype.isMatrix4=!0;var ot=Qo,is=new F,Pi=new ot,Bp=new F(0,0,0),kp=new F(1,1,1),br=new F,Xa=new F,ai=new F,Su=new ot,wu=new on,Cn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],f=r[2],u=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(At(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-At(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(At(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-At(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(At(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-At(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Su.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Su,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wu.setFromEuler(this),this.setFromQuaternion(wu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var la=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Vp=0,Tu=new F,rs=new on,lr=new ot,Ya=new F,Js=new F,Gp=new F,Hp=new on,Au=new F(1,0,0),Eu=new F(0,1,0),Ru=new F(0,0,1),Cu={type:"added"},Wp={type:"removed"},ss={type:"childadded",child:null},_c={type:"childremoved",child:null},yc=!0,Mc=!0,vn=class i extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Cn,n=new on,r=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ot},normalMatrix:{value:new pt}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=yc,this.matrixWorldAutoUpdate=Mc,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.multiply(rs),this}rotateOnWorldAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.premultiply(rs),this}rotateX(e){return this.rotateOnAxis(Au,e)}rotateY(e){return this.rotateOnAxis(Eu,e)}rotateZ(e){return this.rotateOnAxis(Ru,e)}translateOnAxis(e,t){return Tu.copy(e).applyQuaternion(this.quaternion),this.position.add(Tu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Au,e)}translateY(e){return this.translateOnAxis(Eu,e)}translateZ(e){return this.translateOnAxis(Ru,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(lr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ya.copy(e):Ya.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?lr.lookAt(Js,Ya,this.up):lr.lookAt(Ya,Js,this.up),this.quaternion.setFromRotationMatrix(lr),r&&(lr.extractRotation(r.matrixWorld),rs.setFromRotationMatrix(lr),this.quaternion.premultiply(rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cu),ss.child=e,this.dispatchEvent(ss),ss.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wp),_c.child=e,this.dispatchEvent(_c),_c.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),lr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),lr.multiply(e.parent.matrixWorld)),e.applyMatrix4(lr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cu),ss.child=e,this.dispatchEvent(ss),ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,e,Gp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,Hp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mc=e}};vn.DEFAULT_UP=new F(0,1,0);var ci=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},qp={type:"move"},ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let M of e.hand.values()){let p=t.getJointPose(M,n),g=this._getHandJoint(c,M);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,v=.005;c.inputState.pinching&&u>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qp)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ci;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},Or={h:0,s:0,l:0};function bc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ot.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ot.workingColorSpace){if(e=bh(e,1),t=At(t,0,1),n=At(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=bc(a,s,e+1/3),this.g=bc(a,s,e),this.b=bc(a,s,e-1/3)}return Ot.colorSpaceToWorking(this,r),this}setStyle(e,t=Tn){function n(s){s!==void 0&&parseFloat(s)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tn){let n=Gf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}copyLinearToSRGB(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return Ot.workingToColorSpace(Hn.copy(this),e),Math.round(At(Hn.r*255,0,255))*65536+Math.round(At(Hn.g*255,0,255))*256+Math.round(At(Hn.b*255,0,255))}getHexString(e=Tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ot.workingColorSpace){Ot.workingToColorSpace(Hn.copy(this),t);let n=Hn.r,r=Hn.g,s=Hn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ot.workingColorSpace){return Ot.workingToColorSpace(Hn.copy(this),t),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=Tn){Ot.workingToColorSpace(Hn.copy(this),e);let t=Hn.r,n=Hn.g,r=Hn.b;return e!==Tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(Or),Li.s===0&&(Li.h=Or.h),Or.s===0&&(Or.h=Li.h);let n=ra(Li.h,Or.h,t),r=ra(Li.s,Or.s,t),s=ra(Li.l,Or.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new Oe;Oe.NAMES=Gf;var Wr=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Di=new F,cr=new F,Sc=new F,hr=new F,as=new F,os=new F,Iu=new F,wc=new F,Tc=new F,Ac=new F,Ec=new _t,Rc=new _t,Cc=new _t,ca=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Di.subVectors(e,t),r.cross(Di);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Di.subVectors(r,t),cr.subVectors(n,t),Sc.subVectors(e,t);let a=Di.dot(Di),o=Di.dot(cr),l=Di.dot(Sc),c=cr.dot(cr),h=cr.dot(Sc),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,v=(a*h-o*l)*u;return s.set(1-d-v,v,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,hr)===null?!1:hr.x>=0&&hr.y>=0&&hr.x+hr.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,hr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,hr.x),l.addScaledVector(a,hr.y),l.addScaledVector(o,hr.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Ec.setScalar(0),Rc.setScalar(0),Cc.setScalar(0),Ec.fromBufferAttribute(e,t),Rc.fromBufferAttribute(e,n),Cc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ec,s.x),a.addScaledVector(Rc,s.y),a.addScaledVector(Cc,s.z),a}static isFrontFacing(e,t,n,r){return Di.subVectors(n,t),cr.subVectors(e,t),Di.cross(cr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Di.subVectors(this.c,this.b),cr.subVectors(this.a,this.b),Di.cross(cr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;as.subVectors(r,n),os.subVectors(s,n),wc.subVectors(e,n);let l=as.dot(wc),c=os.dot(wc);if(l<=0&&c<=0)return t.copy(n);Tc.subVectors(e,r);let h=as.dot(Tc),f=os.dot(Tc);if(h>=0&&f<=h)return t.copy(r);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(as,a);Ac.subVectors(e,s);let d=as.dot(Ac),v=os.dot(Ac);if(v>=0&&d<=v)return t.copy(s);let M=d*c-l*v;if(M<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(os,o);let p=h*v-d*f;if(p<=0&&f-h>=0&&d-v>=0)return Iu.subVectors(s,r),o=(f-h)/(f-h+(d-v)),t.copy(r).addScaledVector(Iu,o);let g=1/(p+M+u);return a=M*g,o=u*g,t.copy(n).addScaledVector(as,a).addScaledVector(os,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fi=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ni):Ni.fromBufferAttribute(s,a),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Za.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Za.copy(n.boundingBox)),Za.applyMatrix4(e.matrixWorld),this.union(Za)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ks),Ja.subVectors(this.max,Ks),ls.subVectors(e.a,Ks),cs.subVectors(e.b,Ks),hs.subVectors(e.c,Ks),!Ic(Xp,ls,cs,hs,Ja)))return!1;Sr.subVectors(cs,ls),wr.subVectors(hs,cs),Br.subVectors(ls,hs);let t=[0,-Sr.z,Sr.y,0,-wr.z,wr.y,0,-Br.z,Br.y,Sr.z,0,-Sr.x,wr.z,0,-wr.x,Br.z,0,-Br.x,-Sr.y,Sr.x,0,-wr.y,wr.x,0,-Br.y,Br.x,0];return Ic(t,ls,cs,hs,Ja)?(Ka.crossVectors(Sr,wr),t=[Ka.x,Ka.y,Ka.z],Ic(t,ls,cs,hs,Ja)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ur),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ur=[new F,new F,new F,new F,new F,new F,new F,new F],Ni=new F,Za=new Fi,ls=new F,cs=new F,hs=new F,Sr=new F,wr=new F,Br=new F,Ks=new F,Ja=new F,Ka=new F,kr=new F,Xp=[1,0,0,0,1,0,0,0,1];function Ic(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){kr.fromArray(i,s);let o=r.x*Math.abs(kr.x)+r.y*Math.abs(kr.y)+r.z*Math.abs(kr.z),l=e.dot(kr),c=t.dot(kr),h=n.dot(kr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var wn=new F,$a=new Ke,Yp=0,It=class extends Ki{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ff,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=e!==void 0?Sh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$a.fromBufferAttribute(this,t),$a.applyMatrix3(e),this.setXY(t,$a.x,$a.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix3(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):kf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vf(e,this.array)}};var ha=class extends It{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ua=class extends It{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var mn=class extends It{constructor(e,t,n){super(new Float32Array(e),t,n)}},Zp=new Fi,$s=new F,Pc=new F,Jn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Zp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$s.subVectors(e,this.center);let t=$s.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector($s,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($s.copy(e.center).add(Pc)),this.expandByPoint($s.copy(e.center).sub(Pc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Jp=0,bi=new ot,Lc=new vn,us=new F,oi=new Fi,js=new Fi,Xi=new F,ja=new F,Qa=new F,An=class i extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xp(e)?ua:ha)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new pt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,t,n){return bi.makeTranslation(e,t,n),this.applyMatrix4(bi),this}scale(e,t,n){return bi.makeScale(e,t,n),this.applyMatrix4(bi),this}lookAt(e){return Lc.lookAt(e),Lc.updateMatrix(),this.applyMatrix4(Lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new mn(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];oi.setFromBufferAttribute(s),this.morphTargetsRelative?(ja.addVectors(this.boundingBox.min,oi.min),Qa.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(ja),this.boundingBox.expandByPoint(Qa)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];js.setFromBufferAttribute(o),this.morphTargetsRelative?(ja.addVectors(oi.min,js.min),Qa.addVectors(oi.max,js.max),oi.expandByPoint(ja),oi.expandByPoint(Qa)):(oi.expandByPoint(js.min),oi.expandByPoint(js.max))}oi.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Xi.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Xi));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xi.fromBufferAttribute(o,c),l&&(us.fromBufferAttribute(e,c),Xi.add(us)),r=Math.max(r,n.distanceToSquared(Xi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new It(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new F,l[U]=new F;let h=new F,f=new F,u=new F,d=new Ke,v=new Ke,M=new Ke,p=new F,g=new F;function b(U,D,W){c[U]=c[D]=c[W]=1,h.fromBufferAttribute(n,U),f.fromBufferAttribute(n,D),u.fromBufferAttribute(n,W),d.fromBufferAttribute(s,U),v.fromBufferAttribute(s,D),M.fromBufferAttribute(s,W),f.sub(h),u.sub(h),v.sub(d),M.sub(d);let Z=1/(v.x*M.y-M.x*v.y);isFinite(Z)&&(p.copy(f).multiplyScalar(M.y).addScaledVector(u,-v.y).multiplyScalar(Z),g.copy(u).multiplyScalar(v.x).addScaledVector(f,-M.x).multiplyScalar(Z),o[U].add(p),o[D].add(p),o[W].add(p),l[U].add(g),l[D].add(g),l[W].add(g))}let N=this.groups;N.length===0&&(N=[{start:0,count:e.count}]);for(let U=0,D=N.length;U<D;++U){let W=N[U],Z=W.start,O=W.count;for(let Y=Z,j=Math.min(e.count,Z+O);Y<j;Y+=3)b(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}let C=new F,I=new F,T=new F,m=new F;function S(U){T.fromBufferAttribute(r,U),m.copy(T);let D=o[U];C.copy(D),C.sub(T.multiplyScalar(T.dot(D))).normalize(),C.lengthSq()===0&&(Math.abs(m.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(m,C).normalize()),I.crossVectors(m,D);let Z=I.dot(l[U])<0?-1:1;a.setXYZW(U,C.x,C.y,C.z,Z)}for(let U=0,D=n.count;U<D;++U)c[U]&&S(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let r=new F,s=new F,a=new F,o=new F,l=new F,c=new F,h=new F,f=new F;if(e)for(let u=0,d=e.count;u<d;u+=3){let v=e.getX(u+0),M=e.getX(u+1),p=e.getX(u+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,M),a.fromBufferAttribute(t,p),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xi.fromBufferAttribute(e,t),Xi.normalize(),e.setXYZ(t,Xi.x,Xi.y,Xi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,v=0;for(let M=0,p=l.length;M<p;M++){o.isInterleavedBufferAttribute?d=l[M]*o.data.stride+o.offset:d=l[M]*h;for(let g=0;g<h;g++)u[v++]=c[d++]}return new It(u,h,f)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],f=s[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Dc=new F,Kp=new F,$p=new pt,li=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Dc.subVectors(n,t).cross(Kp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Dc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$p.getNormalMatrix(e),r=this.coplanarPoint(Dc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},jp=0,Er=class extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Kr(),this.name="",this.type="Material",this.blending=Cs,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qc,this.blendDst=eh,this.blendEquation=Zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mo,this.stencilZFail=Mo,this.stencilZPass=Mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new li().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ke().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var fr=new F,Nc=new F,eo=new F,to=new F,fa=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fr.copy(this.origin).addScaledVector(this.direction,t),fr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Nc.copy(e).add(t).multiplyScalar(.5),eo.copy(t).sub(e).normalize(),to.copy(this.origin).sub(Nc);let s=e.distanceTo(t)*.5,a=-this.direction.dot(eo),o=to.dot(this.direction),l=-to.dot(eo),c=to.lengthSq(),h=Math.abs(1-a*a),f,u,d,v;if(h>0)if(f=a*l-o,u=a*o-l,v=s*h,f>=0)if(u>=-v)if(u<=v){let M=1/h;f*=M,u*=M,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-v?(f=Math.max(0,-(-a*s+o)),u=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c):u<=v?(f=0,u=Math.min(Math.max(-s,-l),s),d=u*(u+2*l)+c):(f=Math.max(0,-(a*s+o)),u=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c);else u=a>0?-s:s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Nc).addScaledVector(eo,u),d}intersectSphere(e,t){if(e.radius<0)return null;fr.subVectors(e.center,this.origin);let n=fr.dot(this.direction),r=fr.dot(fr)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,fr)!==null}intersectTriangle(e,t,n,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,v=t.x-a.x,M=t.y-a.y,p=t.z-a.z,g=n.x-a.x,b=n.y-a.y,N=n.z-a.z,C=Math.abs(l),I=Math.abs(c),T=Math.abs(h),m,S,U,D,W,Z,O,Y,j,te,G,ce;if(C>=I&&C>=T?(U=l,Z=f,j=v,ce=g,l>=0?(m=c,S=h,D=u,W=d,O=M,Y=p,te=b,G=N):(m=h,S=c,D=d,W=u,O=p,Y=M,te=N,G=b)):I>=T?(U=c,Z=u,j=M,ce=b,c>=0?(m=h,S=l,D=d,W=f,O=p,Y=v,te=N,G=g):(m=l,S=h,D=f,W=d,O=v,Y=p,te=g,G=N)):(U=h,Z=d,j=p,ce=N,h>=0?(m=l,S=c,D=f,W=u,O=v,Y=M,te=g,G=b):(m=c,S=l,D=u,W=f,O=M,Y=v,te=b,G=g)),U===0)return null;let $=m/U,ie=S/U,ve=1/U,xe=D-$*Z,$e=W-ie*Z,re=O-$*j,Me=Y-ie*j,q=te-$*ce,Le=G-ie*ce,_e=q*Me-Le*re,Ye=xe*Le-$e*q,qt=re*$e-Me*xe;if(r){if(_e<0||Ye<0||qt<0)return null}else if((_e<0||Ye<0||qt<0)&&(_e>0||Ye>0||qt>0))return null;let Ge=_e+Ye+qt;if(Ge===0)return null;let yt=ve*(_e*Z+Ye*j+qt*ce);return(Ge>0?yt<0:yt>0)?null:this.at(yt/Ge,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$i=class extends Er{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pu=new ot,Vr=new fa,no=new Jn,Lu=new F,io=new F,ro=new F,so=new F,Du=new F,Nu=new F,Fu=new F,ao=new Ke,oo=new Ke,lo=new Ke,Fc=new _t,co=new _t,Uu=new F,ho=new F,Pt=class extends vn{constructor(e=new An,t=new $i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(a&&l){co.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Fc.fromBufferAttribute(a[c],t),o?co.addScaledVector(Fc,f):co.addScaledVector(Fc.sub(n),f))}n.add(co)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(s),Vr.copy(e.ray).recast(e.near),!(no.containsPoint(Vr.origin)===!1&&(Vr.intersectSphere(no,Lu)===null||Vr.origin.distanceToSquared(Lu)>(e.far-e.near)**2))&&(Pu.copy(s).invert(),Vr.copy(e.ray).applyMatrix4(Pu),!(n.boundingBox!==null&&Vr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Vr)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,M=u.length;v<M;v++){let p=u[v],g=a[p.materialIndex],b=Math.max(p.start,d.start),N=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let C=b,I=N;C<I;C+=3){let T=o.getX(C),m=o.getX(C+1),S=o.getX(C+2);r=uo(this,g,e,n,c,h,f,T,m,S),r&&(r.faceIndex=Math.floor(C/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let v=Math.max(0,d.start),M=Math.min(o.count,d.start+d.count);for(let p=v,g=M;p<g;p+=3){let b=o.getX(p),N=o.getX(p+1),C=o.getX(p+2);r=uo(this,a,e,n,c,h,f,b,N,C),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,M=u.length;v<M;v++){let p=u[v],g=a[p.materialIndex],b=Math.max(p.start,d.start),N=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let C=b,I=N;C<I;C+=3){let T=C,m=C+1,S=C+2;r=uo(this,g,e,n,c,h,f,T,m,S),r&&(r.faceIndex=Math.floor(C/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let v=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let p=v,g=M;p<g;p+=3){let b=p,N=p+1,C=p+2;r=uo(this,a,e,n,c,h,f,b,N,C),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function Qp(i,e,t,n,r,s,a,o){let l;if(e.side===kn?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===ji,o),l===null)return null;ho.copy(o),ho.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ho);return c<t.near||c>t.far?null:{distance:c,point:ho.clone(),object:i}}function uo(i,e,t,n,r,s,a,o,l,c){i.getVertexAttribute("position",o,io),i.getVertexAttribute("position",l,ro),i.getVertexAttribute("position",c,so);let h=Qp(i,e,t,n,io,ro,so,Uu);if(h){let f=new F;ca.getBarycoord(Uu,io,ro,so,f),r&&(i.getVertexAttribute("uv",o,ao),i.getVertexAttribute("uv",l,oo),i.getVertexAttribute("uv",c,lo),h.uv=new Ke().addScaledVector(ao,f.x).addScaledVector(oo,f.y).addScaledVector(lo,f.z)),s&&(i.getVertexAttribute("uv1",o,ao),i.getVertexAttribute("uv1",l,oo),i.getVertexAttribute("uv1",c,lo),h.uv1=new Ke().addScaledVector(ao,f.x).addScaledVector(oo,f.y).addScaledVector(lo,f.z)),a&&(i.getVertexAttribute("normal",o,Du),i.getVertexAttribute("normal",l,Nu),i.getVertexAttribute("normal",c,Fu),h.normal=new F().addScaledVector(Du,f.x).addScaledVector(Nu,f.y).addScaledVector(Fu,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};ca.getNormal(io,ro,so,u.normal),h.face=u,h.barycoord=f}return h}var Qs=new _t,zu=new _t,Ou=new _t,Bu=new _t,ea=new _t,fo=new F,Uc=new Jn,ku=new ot,zc=new fa,da=class extends Pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Gc,this.bindMatrix=new ot,this.bindMatrixInverse=new ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Fi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fo),this.boundingBox.expandByPoint(fo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fo),this.boundingSphere.expandByPoint(fo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uc.copy(this.boundingSphere),Uc.applyMatrix4(r),e.ray.intersectsSphere(Uc)!==!1&&(ku.copy(r).invert(),zc.copy(e.ray).applyMatrix4(ku),!(this.boundingBox!==null&&zc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,zc)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(ea.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ea),n.x=ea.x,n.y=ea.y,n.z=ea.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new _t,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Gc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Tf?this.bindMatrixInverse.copy(this.bindMatrix).invert():tt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;zu.fromBufferAttribute(r.attributes.skinIndex,e),Ou.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Qs.copy(t),t.set(0,0,0,0)):(Qs.set(t.x,t.y,t.z,1),t.set(0,0,0)),Qs.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=Ou.getComponent(s);if(a!==0){let o=zu.getComponent(s);Bu.copy(Qs).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Bu,a)}}return t.isVector4&&(t.w=Qs.w),t.applyMatrix4(this.bindMatrixInverse)}},Ts=class extends vn{constructor(){super(),this.isBone=!0,this.type="Bone"}},hi=class extends Wn{constructor(e=null,t=1,n=1,r,s,a,o,l,c=pn,h=pn,f,u){super(null,a,o,l,c,h,r,s,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vu=new ot,em=new ot,pa=class i{constructor(e=[],t=[]){this.uuid=Kr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){tt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new ot)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ot;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:em;Vu.multiplyMatrices(o,t[s]),Vu.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new hi(t,e,e,Qn,Un);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(tt("Skeleton: No bone found with UUID:",s),a=new Ts),this.bones.push(a),this.boneInverses.push(new ot().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},Kn=class extends It{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fs=new ot,Gu=new ot,po=[],Hu=new Fi,tm=new ot,ta=new Pt,na=new Jn,Zn=class extends Pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Kn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,tm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fs),Hu.copy(e.boundingBox).applyMatrix4(fs),this.boundingBox.union(Hu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fs),na.copy(e.boundingSphere).applyMatrix4(fs),this.boundingSphere.union(na)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ta.geometry=this.geometry,ta.material=this.material,ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),na.copy(this.boundingSphere),na.applyMatrix4(n),e.ray.intersectsSphere(na)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,fs),Gu.multiplyMatrices(n,fs),ta.matrixWorld=Gu,ta.raycast(e,po);for(let a=0,o=po.length;a<o;a++){let l=po[a];l.instanceId=s,l.object=this,t.push(l)}po.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Kn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new hi(new Float32Array(r*this.count),r,this.count,rl,Un));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Gr=new Jn,nm=new Ke(.5,.5),mo=new F,Rr=class{constructor(e=new li,t=new li,n=new li,r=new li,s=new li,a=new li){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Si,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],f=s[5],u=s[6],d=s[7],v=s[8],M=s[9],p=s[10],g=s[11],b=s[12],N=s[13],C=s[14],I=s[15];if(r[0].setComponents(c-a,d-h,g-v,I-b).normalize(),r[1].setComponents(c+a,d+h,g+v,I+b).normalize(),r[2].setComponents(c+o,d+f,g+M,I+N).normalize(),r[3].setComponents(c-o,d-f,g-M,I-N).normalize(),n)r[4].setComponents(l,u,p,C).normalize(),r[5].setComponents(c-l,d-u,g-p,I-C).normalize();else if(r[4].setComponents(c-l,d-u,g-p,I-C).normalize(),t===Si)r[5].setComponents(c+l,d+u,g+p,I+C).normalize();else if(t===ys)r[5].setComponents(l,u,p,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gr)}intersectsSprite(e){Gr.center.set(0,0,0);let t=nm.distanceTo(e.center);return Gr.radius=.7071067811865476+t,Gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(mo.x=r.normal.x>0?e.max.x:e.min.x,mo.y=r.normal.y>0?e.max.y:e.min.y,mo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(mo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wu=new ot,Fo=class i{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];Wu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Rr),n[r].setFromProjectionMatrix(Wu,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Rr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ma=class extends Wn{constructor(e=[],t=gr,n,r,s,a,o,l,c,h){super(e,t,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ui=class extends Wn{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zi=class extends Wn{constructor(e,t,n=di,r,s,a,o=pn,l=pn,c,h=Ji,f=1){if(h!==Ji&&h!==Qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ss(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ga=class extends zi{constructor(e,t=di,n=gr,r,s,a=pn,o=pn,l,c=Ji){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,r,s,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},va=class extends Wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ti=class i extends An{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;v("z","y","x",-1,-1,n,t,e,a,s,0),v("z","y","x",1,-1,n,t,-e,a,s,1),v("x","z","y",1,1,e,n,t,r,a,2),v("x","z","y",1,-1,e,n,-t,r,a,3),v("x","y","z",1,-1,e,t,n,r,s,4),v("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new mn(c,3)),this.setAttribute("normal",new mn(h,3)),this.setAttribute("uv",new mn(f,2));function v(M,p,g,b,N,C,I,T,m,S,U){let D=C/m,W=I/S,Z=C/2,O=I/2,Y=T/2,j=m+1,te=S+1,G=0,ce=0,$=new F;for(let ie=0;ie<te;ie++){let ve=ie*W-O;for(let xe=0;xe<j;xe++){let $e=xe*D-Z;$[M]=$e*b,$[p]=ve*N,$[g]=Y,c.push($.x,$.y,$.z),$[M]=0,$[p]=0,$[g]=T>0?1:-1,h.push($.x,$.y,$.z),f.push(xe/m),f.push(1-ie/S),G+=1}}for(let ie=0;ie<S;ie++)for(let ve=0;ve<m;ve++){let xe=u+ve+j*ie,$e=u+ve+j*(ie+1),re=u+(ve+1)+j*(ie+1),Me=u+(ve+1)+j*ie;l.push(xe,$e,Me),l.push($e,re,Me),ce+=6}o.addGroup(d,ce,U),d+=ce,u+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var pr=class i extends An{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],f=[],u=[],d=[],v=0,M=[],p=n/2,g=0;b(),a===!1&&(e>0&&N(!0),t>0&&N(!1)),this.setIndex(h),this.setAttribute("position",new mn(f,3)),this.setAttribute("normal",new mn(u,3)),this.setAttribute("uv",new mn(d,2));function b(){let C=new F,I=new F,T=0,m=(t-e)/n;for(let S=0;S<=s;S++){let U=[],D=S/s,W=D*(t-e)+e;for(let Z=0;Z<=r;Z++){let O=Z/r,Y=O*l+o,j=Math.sin(Y),te=Math.cos(Y);I.x=W*j,I.y=-D*n+p,I.z=W*te,f.push(I.x,I.y,I.z),C.set(j,m,te).normalize(),u.push(C.x,C.y,C.z),d.push(O,1-D),U.push(v++)}M.push(U)}for(let S=0;S<r;S++)for(let U=0;U<s;U++){let D=M[U][S],W=M[U+1][S],Z=M[U+1][S+1],O=M[U][S+1];(e>0||U!==0)&&(h.push(D,W,O),T+=3),(t>0||U!==s-1)&&(h.push(W,Z,O),T+=3)}c.addGroup(g,T,0),g+=T}function N(C){let I=v,T=new Ke,m=new F,S=0,U=C===!0?e:t,D=C===!0?1:-1;for(let Z=1;Z<=r;Z++)f.push(0,p*D,0),u.push(0,D,0),d.push(.5,.5),v++;let W=v;for(let Z=0;Z<=r;Z++){let Y=Z/r*l+o,j=Math.cos(Y),te=Math.sin(Y);m.x=U*te,m.y=p*D,m.z=U*j,f.push(m.x,m.y,m.z),u.push(0,D,0),T.x=j*.5+.5,T.y=te*.5*D+.5,d.push(T.x,T.y),v++}for(let Z=0;Z<r;Z++){let O=I+Z,Y=W+Z;C===!0?h.push(Y,Y+1,O):h.push(Y+1,Y,O),S+=3}c.addGroup(g,S,C===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Uo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let h=n[r],u=n[r+1]-h,d=(a-h)/u;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new Ke:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,r=[],s=[],a=[],o=new F,l=new ot;for(let d=0;d<=e;d++){let v=d/e;r[d]=this.getTangentAt(v,new F)}s[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),f=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(At(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,v))}a[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(At(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let v=1;v<=e;v++)s[v].applyMatrix4(l.makeRotationAxis(r[v],d*v)),a[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function wh(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,f){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,r(a,o,u,d)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var qu=new F,Xu=new F,Oc=new wh,Bc=new wh,kc=new wh,xa=class extends Uo{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new F){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(Xu.subVectors(r[0],r[1]).add(r[0]),c=Xu);let f=r[o%s],u=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(qu.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=qu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(f),d),M=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);M<1e-4&&(M=1),v<1e-4&&(v=M),p<1e-4&&(p=M),Oc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,v,M,p),Bc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,v,M,p),kc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,v,M,p)}else this.curveType==="catmullrom"&&(Oc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Bc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),kc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Oc.calc(l),Bc.calc(l),kc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new F().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var cn=class i extends An{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,f=e/o,u=t/l,d=[],v=[],M=[],p=[];for(let g=0;g<h;g++){let b=g*u-a;for(let N=0;N<c;N++){let C=N*f-s;v.push(C,-b,0),M.push(0,0,1),p.push(N/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){let N=b+c*g,C=b+c*(g+1),I=b+1+c*(g+1),T=b+1+c*g;d.push(N,C,T),d.push(C,I,T)}this.setIndex(d),this.setAttribute("position",new mn(v,3)),this.setAttribute("normal",new mn(M,3)),this.setAttribute("uv",new mn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var qr=class i extends An{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new F,u=new F,d=[],v=[],M=[],p=[];for(let g=0;g<=n;g++){let b=[],N=g/n,C=a+N*o,I=e*Math.cos(C),T=Math.sqrt(e*e-I*I),m=0;g===0&&a===0?m=.5/t:g===n&&l===Math.PI&&(m=-.5/t);for(let S=0;S<=t;S++){let U=S/t,D=r+U*s;f.x=-T*Math.cos(D),f.y=I,f.z=T*Math.sin(D),v.push(f.x,f.y,f.z),u.copy(f).normalize(),M.push(u.x,u.y,u.z),p.push(U+m,1-N),b.push(c++)}h.push(b)}for(let g=0;g<n;g++)for(let b=0;b<t;b++){let N=h[g][b+1],C=h[g][b],I=h[g+1][b],T=h[g+1][b+1];(g!==0||a>0)&&d.push(N,C,T),(g!==n-1||l<Math.PI)&&d.push(C,I,T)}this.setIndex(d),this.setAttribute("position",new mn(v,3)),this.setAttribute("normal",new mn(M,3)),this.setAttribute("uv",new mn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var _a=class i extends An{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],h=[],f=[],u=new F,d=new F,v=new F;for(let M=0;M<=n;M++){let p=a+M/n*o;for(let g=0;g<=r;g++){let b=g/r*s;d.x=(e+t*Math.cos(p))*Math.cos(b),d.y=(e+t*Math.cos(p))*Math.sin(b),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),u.x=e*Math.cos(b),u.y=e*Math.sin(b),v.subVectors(d,u).normalize(),h.push(v.x,v.y,v.z),f.push(g/r),f.push(M/n)}}for(let M=1;M<=n;M++)for(let p=1;p<=r;p++){let g=(r+1)*M+p-1,b=(r+1)*(M-1)+p-1,N=(r+1)*(M-1)+p,C=(r+1)*M+p;l.push(g,b,C),l.push(b,N,C)}this.setIndex(l),this.setAttribute("position",new mn(c,3)),this.setAttribute("normal",new mn(h,3)),this.setAttribute("uv",new mn(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function $r(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Yu(r))r.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Yu(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function qn(i){let e={};for(let t=0;t<i.length;t++){let n=$r(i[t]);for(let r in n)e[r]=n[r]}return e}function Yu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function im(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Th(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ot.workingColorSpace}var Hf={clone:$r,merge:qn},rm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends Er{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rm,this.fragmentShader=sm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$r(e.uniforms),this.uniformsGroups=im(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Oe().setHex(r.value);break;case"v2":this.uniforms[n].value=new Ke().fromArray(r.value);break;case"v3":this.uniforms[n].value=new F().fromArray(r.value);break;case"v4":this.uniforms[n].value=new _t().fromArray(r.value);break;case"m3":this.uniforms[n].value=new pt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new ot().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},zo=class extends rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$n=class extends Er{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ol,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Oi=class extends $n{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ke(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return At(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return wi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){wi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Oo=class extends Er{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bo=class extends Er{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ds(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function go(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Cr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ko=class extends Cr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wc,endingEnd:Wc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case qc:s=e,o=2*t-n;break;case Xc:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qc:a=e,l=2*n-t;break;case Xc:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,v=(n-t)/(r-t),M=v*v,p=M*v,g=-u*p+2*u*M-u*v,b=(1+u)*p+(-1.5-2*u)*M+(-.5+u)*v+1,N=(-1-d)*p+(1.5+d)*M+.5*v,C=d*p-d*M;for(let I=0;I!==o;++I)s[I]=g*a[h+I]+b*a[c+I]+N*a[l+I]+C*a[f+I];return s}},Vo=class extends Cr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(r-t),f=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*f+a[l+u]*h;return s}},Go=class extends Cr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ho=class extends Cr{interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let v=(n-t)/(r-t),M=1-v;for(let p=0;p!==o;++p)s[p]=a[c+p]*M+a[l+p]*v;return s}let u=o*2,d=e-1;for(let v=0;v!==o;++v){let M=a[c+v],p=a[l+v],g=d*u+v*2,b=f[g],N=f[g+1],C=e*u+v*2,I=h[C],T=h[C+1],m=om(n,t,b,I,r);s[v]=Wf(m,M,N,T,p)}return s}};function Wf(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function am(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function om(i,e,t,n,r){let s=(i-e)/(r-e);for(let a=0;a<8;a++){let o=Wf(s,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let l=am(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var ui=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ds(t,this.TimeBufferType),this.values=ds(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ds(e.times,Array),values:ds(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),go(e.settings)&&(n.settings={inTangents:ds(e.settings.inTangents,Array),outTangents:ds(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ho(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case sa:t=this.InterpolantFactoryMethodDiscrete;break;case Po:t=this.InterpolantFactoryMethodLinear;break;case yo:t=this.InterpolantFactoryMethodSmooth;break;case Hc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return tt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return Po;case this.InterpolantFactoryMethodSmooth:return yo;case this.InterpolantFactoryMethodBezier:return Hc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;go(this.settings)&&(Zu(this.settings.inTangents,e),Zu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;go(this.settings)&&(Ju(this.settings.inTangents,e),Ju(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(ct("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ct("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ct("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&yp(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){ct("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===yo,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(r)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let v=0;v!==n;++v){let M=t[f+v];if(M!==t[u+v]||M!==t[d+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,go(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Zu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ju(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=Po;var Ir=class extends ui{constructor(e,t,n){super(e,t,n)}};Ir.prototype.ValueTypeName="bool";Ir.prototype.ValueBufferType=Array;Ir.prototype.DefaultInterpolation=sa;Ir.prototype.InterpolantFactoryMethodLinear=void 0;Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends ui{constructor(e,t,n,r){super(e,t,n,r)}};Wo.prototype.ValueTypeName="color";var qo=class extends ui{constructor(e,t,n,r){super(e,t,n,r)}};qo.prototype.ValueTypeName="number";var Xo=class extends Cr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)on.slerpFlat(s,0,a,c-o,a,c,l);return s}},ya=class extends ui{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Xo(this.times,this.values,this.getValueSize(),e)}};ya.prototype.ValueTypeName="quaternion";ya.prototype.InterpolantFactoryMethodSmooth=void 0;var Pr=class extends ui{constructor(e,t,n){super(e,t,n)}};Pr.prototype.ValueTypeName="string";Pr.prototype.ValueBufferType=Array;Pr.prototype.DefaultInterpolation=sa;Pr.prototype.InterpolantFactoryMethodLinear=void 0;Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends ui{constructor(e,t,n,r){super(e,t,n,r)}};Yo.prototype.ValueTypeName="vector";var bo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Ku(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Ku(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ku(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Zo=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],v=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qf=new Zo,As=class{constructor(e){this.manager=e!==void 0?e:qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};As.DEFAULT_MATERIAL_NAME="__DEFAULT";var ps=new WeakMap,Jo=class extends As{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=bo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let f=ps.get(a);f===void 0&&(f=[],ps.set(a,f)),f.push({onLoad:t,onError:r})}return a}let o=Ms("img");function l(){h(),t&&t(this);let f=ps.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}ps.delete(this),s.manager.itemEnd(e)}function c(f){h(),r&&r(f),bo.remove(`image:${e}`);let u=ps.get(this)||[];for(let d=0;d<u.length;d++){let v=u[d];v.onError&&v.onError(f)}ps.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),bo.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ma=class extends As{constructor(e){super(e)}load(e,t,n,r){let s=new Wn,a=new Jo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Ko=class extends vn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Vc=new ot,$u=new F,ju=new F,$o=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rr,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;$u.setFromMatrixPosition(e.matrixWorld),t.position.copy($u),ju.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ju),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Vc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Vc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===ys||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Vc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vo=new F,xo=new on,Yi=new F,ba=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vo,xo,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,xo,Yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(vo,xo,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,xo,Yi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Tr=new F,Qu=new Ke,ef=new Ke,Bn=class extends ba{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ia*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z),Tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z)}getViewSize(e,t){return this.getViewBounds(e,Qu,ef),t.subVectors(ef,Qu)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ia*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Yc=class extends $o{constructor(){super(new Bn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Hr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Sa=class extends Ko{constructor(e,t,n=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Yc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}};var Es=class extends ba{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var wa=class extends An{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ms=-90,gs=1,mr=class extends vn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Bn(ms,gs,e,t);r.layers=this.layers,this.add(r);let s=new Bn(ms,gs,e,t);s.layers=this.layers,this.add(s);let a=new Bn(ms,gs,e,t);a.layers=this.layers,this.add(a);let o=new Bn(ms,gs,e,t);o.layers=this.layers,this.add(o);let l=new Bn(ms,gs,e,t);l.layers=this.layers,this.add(l);let c=new Bn(ms,gs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Si)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},jo=class extends Bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ah="\\[\\]\\.:\\/",lm=new RegExp("["+Ah+"]","g"),Eh="[^"+Ah+"]",cm="[^"+Ah.replace("\\.","")+"]",hm=/((?:WC+[\/:])*)/.source.replace("WC",Eh),um=/(WCOD+)?/.source.replace("WCOD",cm),fm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),dm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),pm=new RegExp("^"+hm+um+fm+dm+"$"),mm=["material","materials","bones","map"],_o=["__proto__","constructor","prototype"],Zc=class{constructor(e,t,n){let r=n||dn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lm,"")}static parseTrackName(e){let t=pm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);mm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(_o.includes(n)||_o.includes(t.objectIndex)||_o.includes(r)||_o.includes(s)){ct("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;ct("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){ct("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dn.Composite=Zc;dn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dn.prototype.GetterByBindingType=[dn.prototype._getValue_direct,dn.prototype._getValue_array,dn.prototype._getValue_arrayElement,dn.prototype._getValue_toArray];dn.prototype.SetterByBindingTypeAndVersioning=[[dn.prototype._setValue_direct,dn.prototype._setValue_direct_setNeedsUpdate,dn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_array,dn.prototype._setValue_array_setNeedsUpdate,dn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_arrayElement,dn.prototype._setValue_arrayElement_setNeedsUpdate,dn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_fromArray,dn.prototype._setValue_fromArray_setNeedsUpdate,dn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var n_=new Float32Array(1);var Dh=class Dh{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};Dh.prototype.isMatrix2=!0;var Jc=Dh;function Rh(i,e,t,n){let r=gm(n);switch(t){case mh:return i*e;case rl:return i*e/r.components*r.byteLength;case sl:return i*e/r.components*r.byteLength;case Dr:return i*e*2/r.components*r.byteLength;case al:return i*e*2/r.components*r.byteLength;case gh:return i*e*3/r.components*r.byteLength;case Qn:return i*e*4/r.components*r.byteLength;case ol:return i*e*4/r.components*r.byteLength;case Ea:case Ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ca:case Ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cl:case ul:return Math.max(i,16)*Math.max(e,8)/4;case ll:case hl:return Math.max(i,8)*Math.max(e,8)/2;case fl:case dl:case ml:case gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pl:case Pa:case vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ll:case Dl:case Nl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Fl:case Ul:return Math.ceil(i/4)*Math.ceil(e/4)*8;case La:case zl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gm(i){switch(i){case jn:case uh:return{byteLength:1,components:1};case Is:case fh:case Vn:return{byteLength:2,components:1};case nl:case il:return{byteLength:2,components:4};case di:case tl:case Un:return{byteLength:4,components:1};case dh:case ph:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function dd(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function xm(i){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let v;if(h instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)v=i.HALF_FLOAT;else if(h instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=i.SHORT;else if(h instanceof Uint32Array)v=i.UNSIGNED_INT;else if(h instanceof Int32Array)v=i.INT;else if(h instanceof Int8Array)v=i.BYTE;else if(h instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(r);let d=0;for(let v=1;v<u.length;v++){let M=u[d],p=u[v];p.start<=M.start+M.count+1?M.count=Math.max(M.count,p.start+p.count-M.start):(++d,u[d]=p)}u.length=d+1;for(let v=0,M=u.length;v<M;v++){let p=u[v];i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:s,remove:a,update:o}}var _m=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ym=`#ifdef USE_ALPHAHASH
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
#endif`,Mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tm=`#ifdef USE_AOMAP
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
#endif`,Am=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Em=`#ifdef USE_BATCHING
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
#endif`,Rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Im=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lm=`#ifdef USE_IRIDESCENCE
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
#endif`,Dm=`#ifdef USE_BUMPMAP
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
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gm=`#define PI 3.141592653589793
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
} // validated`,Hm=`vec3 transformedNormal = objectNormal;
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
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ym=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Km=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e0=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s0=`#ifdef USE_GRADIENTMAP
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
}`,a0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,h0=`#ifdef USE_ANISOTROPY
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
#endif`,u0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m0=`PhysicalMaterial material;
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
#endif`,g0=`uniform sampler2D dfgLUT;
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
}`,v0=`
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
#endif`,x0=`#if defined( RE_IndirectDiffuse )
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
#endif`,_0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,M0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R0=`#if defined( USE_POINTS_UV )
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
#endif`,C0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L0=`#if defined( USE_MORPHCOLORS )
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
#endif`,D0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`#ifdef USE_MORPHTARGETS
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
#endif`,F0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,V0=`#ifdef USE_NORMALMAP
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
#endif`,G0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ng=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ig=`float getShadowMask() {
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
}`,rg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sg=`#ifdef USE_SKINNING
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
#endif`,ag=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,og=`#ifdef USE_SKINNING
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
#endif`,lg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ug=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fg=`#ifdef USE_TRANSMISSION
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
#endif`,dg=`#ifdef USE_TRANSMISSION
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_g=`uniform sampler2D t2D;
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`uniform float backgroundBlurriness;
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`#include <common>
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
}`,Tg=`#if DEPTH_PACKING == 3200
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
}`,Ag=`#define DISTANCE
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
}`,Eg=`#define DISTANCE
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`uniform float scale;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Lg=`#include <common>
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Ng=`#define LAMBERT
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
}`,Fg=`#define LAMBERT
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
}`,Ug=`#define MATCAP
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
}`,zg=`#define MATCAP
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
}`,Og=`#define NORMAL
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
}`,Bg=`#define NORMAL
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
}`,kg=`#define PHONG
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
}`,Vg=`#define PHONG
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
}`,Gg=`#define STANDARD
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
}`,Hg=`#define STANDARD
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
}`,Wg=`#define TOON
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
}`,qg=`#define TOON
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
}`,Xg=`uniform float size;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Zg=`#include <common>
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
}`,Jg=`uniform vec3 color;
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
}`,Kg=`uniform float rotation;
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
}`,$g=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:_m,alphahash_pars_fragment:ym,alphamap_fragment:Mm,alphamap_pars_fragment:bm,alphatest_fragment:Sm,alphatest_pars_fragment:wm,aomap_fragment:Tm,aomap_pars_fragment:Am,batching_pars_vertex:Em,batching_vertex:Rm,begin_vertex:Cm,beginnormal_vertex:Im,bsdfs:Pm,iridescence_fragment:Lm,bumpmap_pars_fragment:Dm,clipping_planes_fragment:Nm,clipping_planes_pars_fragment:Fm,clipping_planes_pars_vertex:Um,clipping_planes_vertex:zm,color_fragment:Om,color_pars_fragment:Bm,color_pars_vertex:km,color_vertex:Vm,common:Gm,defaultnormal_vertex:Hm,displacementmap_pars_vertex:Wm,displacementmap_vertex:qm,emissivemap_fragment:Xm,emissivemap_pars_fragment:Ym,colorspace_fragment:Zm,colorspace_pars_fragment:Jm,envmap_fragment:Km,envmap_common_pars_fragment:$m,envmap_pars_fragment:jm,envmap_pars_vertex:Qm,envmap_physical_pars_fragment:h0,envmap_vertex:e0,fog_vertex:t0,fog_pars_vertex:n0,fog_fragment:i0,fog_pars_fragment:r0,gradientmap_pars_fragment:s0,lightmap_pars_fragment:a0,lights_lambert_fragment:o0,lights_lambert_pars_fragment:l0,lights_pars_begin:c0,lights_toon_fragment:u0,lights_toon_pars_fragment:f0,lights_phong_fragment:d0,lights_phong_pars_fragment:p0,lights_physical_fragment:m0,lights_physical_pars_fragment:g0,lights_fragment_begin:v0,lights_fragment_maps:x0,lights_fragment_end:_0,lightprobes_pars_fragment:y0,logdepthbuf_fragment:M0,logdepthbuf_pars_fragment:b0,logdepthbuf_pars_vertex:S0,logdepthbuf_vertex:w0,map_fragment:T0,map_pars_fragment:A0,map_particle_fragment:E0,map_particle_pars_fragment:R0,metalnessmap_fragment:C0,metalnessmap_pars_fragment:I0,morphinstance_vertex:P0,morphcolor_vertex:L0,morphnormal_vertex:D0,morphtarget_pars_vertex:N0,morphtarget_vertex:F0,normal_fragment_begin:U0,normal_fragment_maps:z0,normal_pars_fragment:O0,normal_pars_vertex:B0,normal_vertex:k0,normalmap_pars_fragment:V0,clearcoat_normal_fragment_begin:G0,clearcoat_normal_fragment_maps:H0,clearcoat_pars_fragment:W0,iridescence_pars_fragment:q0,opaque_fragment:X0,packing:Y0,premultiplied_alpha_fragment:Z0,project_vertex:J0,dithering_fragment:K0,dithering_pars_fragment:$0,roughnessmap_fragment:j0,roughnessmap_pars_fragment:Q0,shadowmap_pars_fragment:eg,shadowmap_pars_vertex:tg,shadowmap_vertex:ng,shadowmask_pars_fragment:ig,skinbase_vertex:rg,skinning_pars_vertex:sg,skinning_vertex:ag,skinnormal_vertex:og,specularmap_fragment:lg,specularmap_pars_fragment:cg,tonemapping_fragment:hg,tonemapping_pars_fragment:ug,transmission_fragment:fg,transmission_pars_fragment:dg,uv_pars_fragment:pg,uv_pars_vertex:mg,uv_vertex:gg,worldpos_vertex:vg,background_vert:xg,background_frag:_g,backgroundCube_vert:yg,backgroundCube_frag:Mg,cube_vert:bg,cube_frag:Sg,depth_vert:wg,depth_frag:Tg,distance_vert:Ag,distance_frag:Eg,equirect_vert:Rg,equirect_frag:Cg,linedashed_vert:Ig,linedashed_frag:Pg,meshbasic_vert:Lg,meshbasic_frag:Dg,meshlambert_vert:Ng,meshlambert_frag:Fg,meshmatcap_vert:Ug,meshmatcap_frag:zg,meshnormal_vert:Og,meshnormal_frag:Bg,meshphong_vert:kg,meshphong_frag:Vg,meshphysical_vert:Gg,meshphysical_frag:Hg,meshtoon_vert:Wg,meshtoon_frag:qg,points_vert:Xg,points_frag:Yg,shadow_vert:Zg,shadow_frag:Jg,sprite_vert:Kg,sprite_frag:$g},Nr=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ma(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ti(5,5,5),s=new rn({name:"CubemapFromEquirect",uniforms:$r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kn,blending:Yr});s.uniforms.tEquirect.value=t;let a=new Pt(r,s),o=t.minFilter;return t.minFilter===fi&&(t.minFilter=gn),new mr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Vl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new mr(1,10,null),this._boxMesh=new Pt(new Ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===gr||e.mapping===Lr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Gl(i,e,t){return new Nr(i,{minFilter:fi,generateMipmaps:e,type:Vn,colorSpace:Ar,depthBuffer:t})}function Ns(i,e,t){return new rn({name:i,uniforms:e,vertexShader:Et.cube_vert,fragmentShader:t,side:kn,blending:Yr,depthTest:!1,depthWrite:!1})}function Xf(i){return Ns(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Yf(i){return Ns(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var jg=256,Zf=256,Qg=512,Uh=class{constructor(e){this._cubeMapGenerator=new Vl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Da(6/s),16),jg),o=Math.min(2*a,Zf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Gl(a,!1,!1),n.texture.minFilter=gn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ev());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===gr||e.mapping===Lr?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Da(r),Zf),Qg);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Gl(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ev(){return Ns("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var De={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},tr={basic:{uniforms:qn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:qn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:qn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:qn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:qn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:qn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:qn([De.points,De.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:qn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:qn([De.common,De.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:qn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:qn([De.sprite,De.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distance:{uniforms:qn([De.common,De.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distance_vert,fragmentShader:Et.distance_frag},shadow:{uniforms:qn([De.lights,De.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};tr.physical={uniforms:qn([tr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};var Bl={r:0,b:0,g:0},tv=new ot,pd=new pt;pd.set(-1,0,0,0,1,0,0,0,1);function nv(i,e,t,n,r,s){let a=new Oe(0),o=r===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,v=null;function M(I){let T=I.isScene===!0?I.background:null;if(T&&T.isTexture){let m=T.mapping;(m===gr||m===Lr||m===Ta||m===Aa)&&I.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=p(I):T=e.get(T)}return T}function p(I){let T=I.background,m=d.get(I);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},d.set(I,m));let S=I.backgroundBlurriness;if(m.texture!==T||m.version!==T.pmremVersion||m.blurriness!==S){let U=T.image;if(!(U&&(T.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;v===null&&(v=new Uh(i)),m.renderTarget=v.fromTexture(T,S,m.renderTarget),m.texture!==T&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),T.addEventListener("dispose",m.onTextureDispose),m.texture=T),m.version=T.pmremVersion,m.blurriness=S}return m.renderTarget.texture}function g(I){let T=!1,m=M(I);m===null?N(a,o):m&&m.isColor&&(N(m,1),T=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(I,T){let m=M(T);m&&m.isCubeTexture?(c===void 0&&(c=new Pt(new Ti(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:$r(tr.backgroundCube.uniforms),vertexShader:tr.backgroundCube.vertexShader,fragmentShader:tr.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,U,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tv.makeRotationFromEuler(T.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(pd),c.material.toneMapped=Ot.getTransfer(m.colorSpace)!==Qt,(h!==m||f!==m.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,f=m.version,u=i.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Pt(new cn(2,2),new rn({name:"BackgroundMaterial",uniforms:$r(tr.background.uniforms),vertexShader:tr.background.vertexShader,fragmentShader:tr.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Ot.getTransfer(m.colorSpace)!==Qt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||f!==m.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,f=m.version,u=i.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function N(I,T){I.getRGB(Bl,Th(i)),t.buffers.color.setClear(Bl.r,Bl.g,Bl.b,T,s)}function C(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(I,T=1){a.set(I),o=T,N(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(I){o=I,N(a,o)},render:g,addToRenderList:b,dispose:C}}function iv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null),s=r,a=!1;function o(W,Z,O,Y,j){let te=!1,G=f(W,Y,O,Z);s!==G&&(s=G,c(s.object)),te=d(W,Y,O,j),te&&v(W,Y,O,j),j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),(te||a)&&(a=!1,C(W,Z,O,Y),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return i.createVertexArray()}function c(W){return i.bindVertexArray(W)}function h(W){return i.deleteVertexArray(W)}function f(W,Z,O,Y){let j=Y.wireframe===!0,te=n[Z.id];te===void 0&&(te={},n[Z.id]=te);let G=W.isInstancedMesh===!0?W.id:0,ce=te[G];ce===void 0&&(ce={},te[G]=ce);let $=ce[O.id];$===void 0&&($={},ce[O.id]=$);let ie=$[j];return ie===void 0&&(ie=u(l()),$[j]=ie),ie}function u(W){let Z=[],O=[],Y=[];for(let j=0;j<t;j++)Z[j]=0,O[j]=0,Y[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:O,attributeDivisors:Y,object:W,attributes:{},index:null}}function d(W,Z,O,Y){let j=s.attributes,te=Z.attributes,G=0,ce=O.getAttributes();for(let $ in ce)if(ce[$].location>=0){let ve=j[$],xe=te[$];if(xe===void 0&&($==="instanceMatrix"&&W.instanceMatrix&&(xe=W.instanceMatrix),$==="instanceColor"&&W.instanceColor&&(xe=W.instanceColor)),ve===void 0||ve.attribute!==xe||xe&&ve.data!==xe.data)return!0;G++}return s.attributesNum!==G||s.index!==Y}function v(W,Z,O,Y){let j={},te=Z.attributes,G=0,ce=O.getAttributes();for(let $ in ce)if(ce[$].location>=0){let ve=te[$];ve===void 0&&($==="instanceMatrix"&&W.instanceMatrix&&(ve=W.instanceMatrix),$==="instanceColor"&&W.instanceColor&&(ve=W.instanceColor));let xe={};xe.attribute=ve,ve&&ve.data&&(xe.data=ve.data),j[$]=xe,G++}s.attributes=j,s.attributesNum=G,s.index=Y}function M(){let W=s.newAttributes;for(let Z=0,O=W.length;Z<O;Z++)W[Z]=0}function p(W){g(W,0)}function g(W,Z){let O=s.newAttributes,Y=s.enabledAttributes,j=s.attributeDivisors;O[W]=1,Y[W]===0&&(i.enableVertexAttribArray(W),Y[W]=1),j[W]!==Z&&(i.vertexAttribDivisor(W,Z),j[W]=Z)}function b(){let W=s.newAttributes,Z=s.enabledAttributes;for(let O=0,Y=Z.length;O<Y;O++)Z[O]!==W[O]&&(i.disableVertexAttribArray(O),Z[O]=0)}function N(W,Z,O,Y,j,te,G){G===!0?i.vertexAttribIPointer(W,Z,O,j,te):i.vertexAttribPointer(W,Z,O,Y,j,te)}function C(W,Z,O,Y){M();let j=Y.attributes,te=O.getAttributes(),G=Z.defaultAttributeValues;for(let ce in te){let $=te[ce];if($.location>=0){let ie=j[ce];if(ie===void 0&&(ce==="instanceMatrix"&&W.instanceMatrix&&(ie=W.instanceMatrix),ce==="instanceColor"&&W.instanceColor&&(ie=W.instanceColor)),ie!==void 0){let ve=ie.normalized,xe=ie.itemSize,$e=e.get(ie);if($e===void 0)continue;let re=$e.buffer,Me=$e.type,q=$e.bytesPerElement,Le=Me===i.INT||Me===i.UNSIGNED_INT||ie.gpuType===tl;if(ie.isInterleavedBufferAttribute){let _e=ie.data,Ye=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,qt=ie.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Ge=0;Ge<$.locationSize;Ge++)g($.location+Ge,_e.meshPerAttribute);W.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Ge=0;Ge<$.locationSize;Ge++)p($.location+Ge);i.bindBuffer(i.ARRAY_BUFFER,re);for(let Ge=0;Ge<$.locationSize;Ge++)N($.location+Ge,xe/$.locationSize,Me,ve,Ye*q,(qt+xe/$.locationSize*Ge)*q,Le)}else{if(ie.isInstancedBufferAttribute){for(let _e=0;_e<$.locationSize;_e++)g($.location+_e,ie.meshPerAttribute);W.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let _e=0;_e<$.locationSize;_e++)p($.location+_e);i.bindBuffer(i.ARRAY_BUFFER,re);for(let _e=0;_e<$.locationSize;_e++)N($.location+_e,xe/$.locationSize,Me,ve,xe*q,xe/$.locationSize*_e*q,Le)}}else if(G!==void 0){let ve=G[ce];if(ve!==void 0)switch(ve.length){case 2:i.vertexAttrib2fv($.location,ve);break;case 3:i.vertexAttrib3fv($.location,ve);break;case 4:i.vertexAttrib4fv($.location,ve);break;default:i.vertexAttrib1fv($.location,ve)}}}}b()}function I(){U();for(let W in n){let Z=n[W];for(let O in Z){let Y=Z[O];for(let j in Y){let te=Y[j];for(let G in te)h(te[G].object),delete te[G];delete Y[j]}}delete n[W]}}function T(W){if(n[W.id]===void 0)return;let Z=n[W.id];for(let O in Z){let Y=Z[O];for(let j in Y){let te=Y[j];for(let G in te)h(te[G].object),delete te[G];delete Y[j]}}delete n[W.id]}function m(W){for(let Z in n){let O=n[Z];for(let Y in O){let j=O[Y];if(j[W.id]===void 0)continue;let te=j[W.id];for(let G in te)h(te[G].object),delete te[G];delete j[W.id]}}}function S(W){for(let Z in n){let O=n[Z],Y=W.isInstancedMesh===!0?W.id:0,j=O[Y];if(j!==void 0){for(let te in j){let G=j[te];for(let ce in G)h(G[ce].object),delete G[ce];delete j[te]}delete O[Y],Object.keys(O).length===0&&delete n[Z]}}}function U(){D(),a=!0,s!==r&&(s=r,c(s.object))}function D(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:U,resetDefaultState:D,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:m,initAttributes:M,enableAttribute:p,disableUnusedAttributes:b}}function rv(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function sv(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(m){return!(m!==Qn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let S=m===Vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==jn&&m!==Un&&!S&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(tt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),N=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:v,maxTextureSize:M,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:b,maxVaryings:N,maxFragmentUniforms:C,maxSamples:I,samples:T}}function av(i){let e=this,t=null,n=0,r=!1,s=!1,a=new li,o=new pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||r;return r=u,n=f.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let v=f.clippingPlanes,M=f.clipIntersection,p=f.clipShadows,g=i.get(f);if(!r||v===null||v.length===0||s&&!p)s?h(null):c();else{let b=s?0:n,N=b*4,C=g.clippingState||null;l.value=C,C=h(v,u,N,d);for(let I=0;I!==N;++I)C[I]=t[I];g.clippingState=C,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,v){let M=f!==null?f.length:0,p=null;if(M!==0){if(p=l.value,v!==!0||p===null){let g=d+M*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<g)&&(p=new Float32Array(g));for(let N=0,C=d;N!==M;++N,C+=4)a.copy(f[N]).applyMatrix4(b,o),a.normal.toArray(p,C),p[C+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,p}}var Jf=256,ov=3,lv=20,md=256,gd=16,cv=3,hv=new F,uv=new Oe,Ds=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=hv}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,v=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(uv));let p=new mr(n,r,h);return p.position.copy(o),p.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=v,e.background=M,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Jf,Da(e))}_fromTexture(e,t){e.mapping===gr||e.mapping===Lr?this._setSize(e.image.length===0?Jf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Gl(e,!1,!1),n=Math.log2(e)-ov;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Gl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=fv(),this._integrationMaterial=dv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/gd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-cv)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(md*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=pv());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function fv(){return Ns("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${md}u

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
	`)}function dv(){return Ns("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gd}},`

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
	`)}function pv(){return Ns("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lv}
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
	`)}function mv(i){let e=new WeakMap,t=new WeakMap,n=null;function r(u,d=!1){return u==null?null:d?a(u):s(u)}function s(u){if(u&&u.isTexture){let d=u.mapping;if(d===Ta||d===Aa)if(e.has(u)){let v=e.get(u).texture;return o(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let M=new Nr(v.height);return M.fromEquirectangularTexture(i,u),e.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,v=d===Ta||d===Aa,M=d===gr||d===Lr;if(v||M){let p=t.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Ds(i)),p=v?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let b=u.image;return v&&b&&b.height>0||M&&b&&l(b)?(n===null&&(n=new Ds(i)),p=v?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,d){return d===Ta?u.mapping=gr:d===Aa&&(u.mapping=Lr),u}function l(u){let d=0,v=6;for(let M=0;M<v;M++)u[M]!==void 0&&d++;return d===v}function c(u){let d=u.target;d.removeEventListener("dispose",c);let v=e.get(d);v!==void 0&&(e.delete(d),v.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let v=t.get(d);v!==void 0&&(t.delete(d),v.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function gv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&wi("WebGLRenderer: "+n+" extension not supported."),r}}}function vv(i,e,t,n){let r={},s=new WeakMap,a=new FinalizationRegistry(v=>delete r[v]);function o(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(let p in v.attributes)e.remove(v.attributes[p]);v.removeEventListener("dispose",o),delete r[v.id],a.unregister(v);let M=s.get(v);M&&(e.remove(M),s.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,M){return r[M.id]!==void 0||(M.addEventListener("dispose",o),r[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function h(v){let M=v.attributes;for(let p in M)e.update(M[p],i.ARRAY_BUFFER)}function f(v){let M=v.index,p=v.attributes.position,g=0;if(p===void 0)return;let b=M!==null?M.count:p.count-1,N=p.count>=65535?ua:ha,C=new N(Math.ceil(b/3)*6,1),I=C.array;if(M!==null){let m=M.array;g=M.version;for(let S=0,U=0;S<b;S+=3){let D=m[S+0],W=m[S+1],Z=m[S+2];I[U++]=D,I[U++]=W,I[U++]=W,I[U++]=Z,I[U++]=Z,I[U++]=D}}else{g=p.version;for(let m=0,S=0;m<b;m+=3){let U=m+0,D=m+1,W=m+2;I[S++]=U,I[S++]=D,I[S++]=D,I[S++]=W,I[S++]=W,I[S++]=U}}C.version=g;let T=s.get(v);T&&e.remove(T),s.set(v,C)}function u(v){let M=s.get(v);if(M){let p=v.index;p!==null&&M.version<p.version&&f(v)}else f(v);return s.get(v)}function d(){for(let v in r){let M=r[v].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function xv(i,e,t){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,s,f*a),t.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,s,f*a,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,f,0,d);let M=0;for(let p=0;p<d;p++)M+=u[p];t.update(M,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function _v(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:ct("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function yv(i,e,t){let n=new WeakMap,r=new _t;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let U=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],N=0;d===!0&&(N=1),v===!0&&(N=2),M===!0&&(N=3);let C=o.attributes.position.count*N,I=1;C>e.maxTextureSize&&(I=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);let T=new Float32Array(C*I*4*f),m=new oa(T,C,I,f);m.type=Un,m.needsUpdate=!0;let S=N*4;for(let D=0;D<f;D++){let W=p[D],Z=g[D],O=b[D],Y=C*I*4*D;for(let j=0;j<W.count;j++){let te=j*S;d===!0&&(r.fromBufferAttribute(W,j),T[Y+te+0]=r.x,T[Y+te+1]=r.y,T[Y+te+2]=r.z,T[Y+te+3]=0),v===!0&&(r.fromBufferAttribute(Z,j),T[Y+te+4]=r.x,T[Y+te+5]=r.y,T[Y+te+6]=r.z,T[Y+te+7]=0),M===!0&&(r.fromBufferAttribute(O,j),T[Y+te+8]=r.x,T[Y+te+9]=r.y,T[Y+te+10]=r.z,T[Y+te+11]=O.itemSize===4?r.w:1)}}u={count:f,texture:m,size:new Ke(C,I)},n.set(o,u),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let M=0;M<c.length;M++)d+=c[M];let v=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function Mv(i,e,t,n,r){let s=new WeakMap;function a(c){let h=r.render.frame,f=c.geometry,u=e.get(c,f);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var bv={[nh]:"LINEAR_TONE_MAPPING",[ih]:"REINHARD_TONE_MAPPING",[rh]:"CINEON_TONE_MAPPING",[sh]:"ACES_FILMIC_TONE_MAPPING",[oh]:"AGX_TONE_MAPPING",[lh]:"NEUTRAL_TONE_MAPPING",[ah]:"CUSTOM_TONE_MAPPING"};function Sv(i,e,t,n,r,s){let a=new yn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new An;h.setAttribute("position",new mn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new mn([0,2,0,0,2,0],2));let f=new zo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Pt(h,f),d=new Es(-1,1,1,-1,0,1),v=null,M=null,p=!1,g,b=null,N=[],C=!1,I=performance.now();this.setSize=function(T,m){a.setSize(T,m),o!==null&&o.setSize(T,m),l!==null&&l.setSize(T,m);for(let S=0;S<N.length;S++){let U=N[S];U.setSize&&U.setSize(T,m)}},this.setEffects=function(T){N=T,C=N.length>0&&N[0].isRenderPass===!0;let m=a.width,S=a.height;N.length>0&&o===null&&(o=new yn(m,S,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new yn(m,S,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let U=r===!0&&N.some(D=>D.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&c===null&&(c=new zi(m,S),s===!0&&(c.format=Qi,c.type=Jr)),a.dispose(),a.depthTexture=U?c:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let D=0;D<N.length;D++){let W=N[D];W.setSize&&W.setSize(m,S),U&&W.needsDepthTexture===!0&&W.setDepthTexture&&W.setDepthTexture(c)}},this.begin=function(T,m){if(p||T.toneMapping===Ei&&N.length===0)return!1;if(b=m,m!==null){let S=m.width,U=m.height;(a.width!==S||a.height!==U)&&this.setSize(S,U)}return C===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=Ei,!0},this.hasRenderPass=function(){return C},this.end=function(T){T.toneMapping=g,p=!0;let m=performance.now(),S=(m-I)/1e3;I=m;let U=a,D=o;for(let W=0;W<N.length;W++){let Z=N[W];Z.enabled!==!1&&(Z.render(T,D,U,S),Z.needsSwap!==!1&&(U=D,D=D===o?l:o))}if(v!==T.outputColorSpace||M!==T.toneMapping){v=T.outputColorSpace,M=T.toneMapping,f.defines={},Ot.getTransfer(v)===Qt&&(f.defines.SRGB_TRANSFER="");let W=bv[M];W&&(f.defines[W]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=U.texture,T.setRenderTarget(b),T.render(u,d),b=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var vd=new Wn,xd=new zi(1,1),_d=new ga(1),yd=new oa,Md=new No,bd=new ma,Kf=[],$f=[],jf=new Float32Array(16),Qf=new Float32Array(9),ed=new Float32Array(4);function Fs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Kf[r];if(s===void 0&&(s=new Float32Array(r),Kf[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function In(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Pn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Wl(i,e){let t=$f[e];t===void 0&&(t=new Int32Array(e),$f[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function wv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;i.uniform2fv(this.addr,e),Pn(t,e)}}function Av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(In(t,e))return;i.uniform3fv(this.addr,e),Pn(t,e)}}function Ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;i.uniform4fv(this.addr,e),Pn(t,e)}}function Rv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(In(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Pn(t,e)}else{if(In(t,n))return;ed.set(n),i.uniformMatrix2fv(this.addr,!1,ed),Pn(t,n)}}function Cv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(In(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Pn(t,e)}else{if(In(t,n))return;Qf.set(n),i.uniformMatrix3fv(this.addr,!1,Qf),Pn(t,n)}}function Iv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(In(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Pn(t,e)}else{if(In(t,n))return;jf.set(n),i.uniformMatrix4fv(this.addr,!1,jf),Pn(t,n)}}function Pv(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;i.uniform2iv(this.addr,e),Pn(t,e)}}function Dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;i.uniform3iv(this.addr,e),Pn(t,e)}}function Nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;i.uniform4iv(this.addr,e),Pn(t,e)}}function Fv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;i.uniform2uiv(this.addr,e),Pn(t,e)}}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;i.uniform3uiv(this.addr,e),Pn(t,e)}}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;i.uniform4uiv(this.addr,e),Pn(t,e)}}function ql(i){return i.version===0&&(i.compareFunction=_h,i.needsUpdate=!0),i}function Bv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=ql(xd):s=vd,t.setTexture2D(e||s,r)}function kv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Md,r)}function Vv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=ql(_d):s=bd,t.setTextureCube(e||s,r)}function Gv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||yd,r)}function Hv(i){switch(i){case 5126:return wv;case 35664:return Tv;case 35665:return Av;case 35666:return Ev;case 35674:return Rv;case 35675:return Cv;case 35676:return Iv;case 5124:case 35670:return Pv;case 35667:case 35671:return Lv;case 35668:case 35672:return Dv;case 35669:case 35673:return Nv;case 5125:return Fv;case 36294:return Uv;case 36295:return zv;case 36296:return Ov;case 35678:case 36198:case 36298:case 36306:case 35682:return Bv;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return Gv}}function Wv(i,e){i.uniform1fv(this.addr,e)}function qv(i,e){let t=Fs(e,this.size,2);i.uniform2fv(this.addr,t)}function Xv(i,e){let t=Fs(e,this.size,3);i.uniform3fv(this.addr,t)}function Yv(i,e){let t=Fs(e,this.size,4);i.uniform4fv(this.addr,t)}function Zv(i,e){let t=Fs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Jv(i,e){let t=Fs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Kv(i,e){let t=Fs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $v(i,e){i.uniform1iv(this.addr,e)}function jv(i,e){i.uniform2iv(this.addr,e)}function Qv(i,e){i.uniform3iv(this.addr,e)}function ex(i,e){i.uniform4iv(this.addr,e)}function tx(i,e){i.uniform1uiv(this.addr,e)}function nx(i,e){i.uniform2uiv(this.addr,e)}function ix(i,e){i.uniform3uiv(this.addr,e)}function rx(i,e){i.uniform4uiv(this.addr,e)}function sx(i,e,t){let n=this.cache,r=e.length,s=Wl(t,r);In(n,s)||(i.uniform1iv(this.addr,s),Pn(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=ql(xd):a=vd;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function ax(i,e,t){let n=this.cache,r=e.length,s=Wl(t,r);In(n,s)||(i.uniform1iv(this.addr,s),Pn(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Md,s[a])}function ox(i,e,t){let n=this.cache,r=e.length,s=Wl(t,r);In(n,s)||(i.uniform1iv(this.addr,s),Pn(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ql(_d):a=bd;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function lx(i,e,t){let n=this.cache,r=e.length,s=Wl(t,r);In(n,s)||(i.uniform1iv(this.addr,s),Pn(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||yd,s[a])}function cx(i){switch(i){case 5126:return Wv;case 35664:return qv;case 35665:return Xv;case 35666:return Yv;case 35674:return Zv;case 35675:return Jv;case 35676:return Kv;case 5124:case 35670:return $v;case 35667:case 35671:return jv;case 35668:case 35672:return Qv;case 35669:case 35673:return ex;case 5125:return tx;case 36294:return nx;case 36295:return ix;case 36296:return rx;case 35678:case 36198:case 36298:case 36306:case 35682:return sx;case 35679:case 36299:case 36307:return ax;case 35680:case 36300:case 36308:case 36293:return ox;case 36289:case 36303:case 36311:case 36292:return lx}}var zh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Hv(t.type)}},Oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cx(t.type)}},Bh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Nh=/(\w+)(\])?(\[|\.)?/g;function td(i,e){i.seq.push(e),i.map[e.id]=e}function hx(i,e,t){let n=i.name,r=n.length;for(Nh.lastIndex=0;;){let s=Nh.exec(n),a=Nh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){td(t,c===void 0?new zh(o,i,e):new Oh(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Bh(o),td(t,f)),t=f}}}var Ls=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);hx(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function nd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ux=37297,fx=0;function dx(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var id=new pt;function px(i){Ot._getMatrix(id,Ot.workingColorSpace,i);let e=`mat3( ${id.elements.map(t=>t.toFixed(4))} )`;switch(Ot.getTransfer(i)){case aa:return[e,"LinearTransferOETF"];case Qt:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function rd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+dx(i.getShaderSource(e),o)}else return s}function mx(i,e){let t=px(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gx={[nh]:"Linear",[ih]:"Reinhard",[rh]:"Cineon",[sh]:"ACESFilmic",[oh]:"AgX",[lh]:"Neutral",[ah]:"Custom"};function vx(i,e){let t=gx[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var kl=new F;function xx(){Ot.getLuminanceCoefficients(kl);let i=kl.x.toFixed(4),e=kl.y.toFixed(4),t=kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _x(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fa).join(`
`)}function yx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Mx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Fa(i){return i!==""}function sd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ad(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function kh(i){return i.replace(bx,Sx)}function Sx(i,e){let t=Et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return kh(t)}var wx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function od(i){return i.replace(wx,Tx)}function Tx(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ld(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Ax={[Xr]:"SHADOWMAP_TYPE_PCF",[Rs]:"SHADOWMAP_TYPE_VSM"};function Ex(i){return Ax[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Rx={[Lr]:"ENVMAP_MODE_REFRACTION"};function Cx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Rx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ix={[th]:"ENVMAP_BLENDING_MULTIPLY",[Sf]:"ENVMAP_BLENDING_MIX",[wf]:"ENVMAP_BLENDING_ADD"};function Px(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ix[i.combine]||"ENVMAP_BLENDING_NONE"}function Lx(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Ex(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Cx(t),f=Px(t),u=_x(t),d=yx(s),v=r.createProgram(),M,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Fa).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Fa).join(`
`),p.length>0&&(p+=`
`)):(M=[ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fa).join(`
`),p=[ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?Et.tonemapping_pars_fragment:"",t.toneMapping!==Ei?vx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,mx("linearToOutputTexel",t.outputColorSpace),xx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fa).join(`
`)),a=kh(a),a=sd(a,t),a=ad(a,t),o=kh(o),o=sd(o,t),o=ad(o,t),a=od(a),o=od(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",t.glslVersion===yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=g+M+a,N=g+p+o,C=nd(r,r.VERTEX_SHADER,b),I=nd(r,r.FRAGMENT_SHADER,N);r.attachShader(v,C),r.attachShader(v,I),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function T(D){if(i.debug.checkShaderErrors){let W=r.getProgramInfoLog(v)||"",Z=r.getShaderInfoLog(C)||"",O=r.getShaderInfoLog(I)||"",Y=W.trim(),j=Z.trim(),te=O.trim(),G=!0,ce=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,C,I);else{let $=rd(r,C,"vertex"),ie=rd(r,I,"fragment");ct("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Y+`
`+$+`
`+ie)}else Y!==""?tt("WebGLProgram: Program Info Log:",Y):(j===""||te==="")&&(ce=!1);ce&&(D.diagnostics={runnable:G,programLog:Y,vertexShader:{log:j,prefix:M},fragmentShader:{log:te,prefix:p}})}r.deleteShader(C),r.deleteShader(I),m=new Ls(r,v),S=Mx(r,v)}let m;this.getUniforms=function(){return m===void 0&&T(this),m};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=r.getProgramParameter(v,ux)),U},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=I,this}var Dx=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gh(e),t.set(e,n)),n}},Gh=class{constructor(e){this.id=Dx++,this.code=e,this.usedTimes=0}};function Nx(i){return i===Dr||i===Pa||i===La}function Fx(i,e,t,n,r,s){let a=new la,o=new Vh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(m){return l.add(m),m===0?"uv":`uv${m}`}function v(m,S,U,D,W,Z){let O=D.fog,Y=W.geometry,j=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?D.environment:null,te=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,G=e.get(m.envMap||j,te),ce=u[m.type],$=n.precision;m.precision!==null&&($=n.getMaxPrecision(m.precision),$!==m.precision&&tt("WebGLProgram.getParameters:",m.precision,"not supported, using",$,"instead."));let ie=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ve=ie!==void 0?ie.length:0,xe=0;Y.morphAttributes.position!==void 0&&(xe=1),Y.morphAttributes.normal!==void 0&&(xe=2),Y.morphAttributes.color!==void 0&&(xe=3);let $e,re,Me,q;if(ce){let ye=tr[ce];$e=ye.vertexShader,re=ye.fragmentShader}else{$e=m.vertexShader,re=m.fragmentShader;let ye=o.getVertexShaderStage(m),Xe=o.getFragmentShaderStage(m);o.update(m,ye,Xe),Me=ye.id,q=Xe.id}let Le=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Ye=W.isInstancedMesh===!0,qt=W.isBatchedMesh===!0,Ge=!!m.map,yt=!!m.matcap,wt=!!G,gt=wt&&G.isPMREMTexture===!0,ht=!!m.aoMap,mt=!!m.lightMap,Kt=!!m.bumpMap&&m.wireframe===!1,ft=!!m.normalMap,ut=!!m.displacementMap,vt=!!m.emissiveMap,un=!!m.metalnessMap,Ze=!!m.roughnessMap,Xt=m.anisotropy>0,V=m.clearcoat>0,Zt=m.diffuseRoughness>0,Mt=m.dispersion>0,Lt=m.retroreflectivity>0,Se=m.iridescence>0,$t=m.sheen>0,He=m.transmission>0,je=Xt&&!!m.anisotropyMap,R=V&&!!m.clearcoatMap,y=V&&!!m.clearcoatNormalMap,J=V&&!!m.clearcoatRoughnessMap,de=Zt&&!!m.diffuseRoughnessMap,ue=Se&&!!m.iridescenceMap,Ae=Se&&!!m.iridescenceThicknessMap,Ee=$t&&!!m.sheenColorMap,w=$t&&!!m.sheenRoughnessMap,L=!!m.specularMap,Q=!!m.specularColorMap,se=!!m.specularIntensityMap,A=He&&!!m.transmissionMap,k=He&&!!m.thicknessMap,P=!!m.gradientMap,ae=!!m.alphaMap,pe=m.alphaTest>0,he=!!m.alphaHash,Ce=!!m.extensions,le=Ei;m.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(le=i.toneMapping);let Fe=gt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,me={shaderID:ce,shaderType:m.type,shaderName:m.name,vertexShader:$e,fragmentShader:re,defines:m.defines,customVertexShaderID:Me,customFragmentShaderID:q,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:$,batching:qt,batchingColor:qt&&W._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&W.instanceColor!==null,instancingMorph:Ye&&W.morphTexture!==null,outputColorSpace:Le===null?i.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:Ot.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ge,matcap:yt,envMap:wt,envMapMode:wt&&G.mapping,envMapPMREM:gt,envMapMaxLod:gt?Fe.length-1:null,envMapSize:gt?Fe[0].width:null,aoMap:ht,lightMap:mt,bumpMap:Kt,normalMap:ft,displacementMap:ut,emissiveMap:vt,normalMapObjectSpace:ft&&m.normalMapType===Rf,normalMapTangentSpace:ft&&m.normalMapType===Ol,packedNormalMap:ft&&m.normalMapType===Ol&&Nx(m.normalMap.format),metalnessMap:un,roughnessMap:Ze,anisotropy:Xt,anisotropyMap:je,clearcoat:V,clearcoatMap:R,clearcoatNormalMap:y,clearcoatRoughnessMap:J,diffuseRoughness:Zt,diffuseRoughnessMap:de,dispersion:Mt,retroreflection:Lt,iridescence:Se,iridescenceMap:ue,iridescenceThicknessMap:Ae,sheen:$t,sheenColorMap:Ee,sheenRoughnessMap:w,specularMap:L,specularColorMap:Q,specularIntensityMap:se,transmission:He,transmissionMap:A,thicknessMap:k,gradientMap:P,opaque:m.transparent===!1&&m.blending===Cs&&m.alphaToCoverage===!1,alphaMap:ae,alphaTest:pe,alphaHash:he,combine:m.combine,mapUv:Ge&&d(m.map.channel),aoMapUv:ht&&d(m.aoMap.channel),lightMapUv:mt&&d(m.lightMap.channel),bumpMapUv:Kt&&d(m.bumpMap.channel),normalMapUv:ft&&d(m.normalMap.channel),displacementMapUv:ut&&d(m.displacementMap.channel),emissiveMapUv:vt&&d(m.emissiveMap.channel),metalnessMapUv:un&&d(m.metalnessMap.channel),roughnessMapUv:Ze&&d(m.roughnessMap.channel),anisotropyMapUv:je&&d(m.anisotropyMap.channel),clearcoatMapUv:R&&d(m.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&d(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&d(m.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&d(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&d(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&d(m.sheenColorMap.channel),sheenRoughnessMapUv:w&&d(m.sheenRoughnessMap.channel),specularMapUv:L&&d(m.specularMap.channel),specularColorMapUv:Q&&d(m.specularColorMap.channel),specularIntensityMapUv:se&&d(m.specularIntensityMap.channel),transmissionMapUv:A&&d(m.transmissionMap.channel),thicknessMapUv:k&&d(m.thicknessMap.channel),alphaMapUv:ae&&d(m.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(ft||Xt),vertexNormals:!!Y.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!Y.attributes.uv&&(Ge||ae),fog:!!O,useFog:m.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||Y.attributes.normal===void 0&&ft===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_e,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:Y.attributes.position!==void 0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:xe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:Z.filter(ye=>ye.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:Ge&&m.map.isVideoTexture===!0&&Ot.getTransfer(m.map.colorSpace)===Qt,decodeVideoTextureEmissive:vt&&m.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(m.emissiveMap.colorSpace)===Qt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===En,flipSided:m.side===kn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ce&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&m.extensions.multiDraw===!0||qt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return me.vertexUv1s=l.has(1),me.vertexUv2s=l.has(2),me.vertexUv3s=l.has(3),l.clear(),me}function M(m){let S=[];if(m.shaderID?S.push(m.shaderID):(S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID)),m.defines!==void 0)for(let U in m.defines)S.push(U),S.push(m.defines[U]);return m.isRawShaderMaterial===!1&&(p(S,m),g(S,m)),S.push(m.customProgramCacheKey),S.join()}function p(m,S){m.push(S.precision),m.push(S.outputColorSpace),m.push(S.envMapMode),m.push(S.envMapPMREM),m.push(S.envMapMaxLod),m.push(S.envMapSize),m.push(S.mapUv),m.push(S.alphaMapUv),m.push(S.lightMapUv),m.push(S.aoMapUv),m.push(S.bumpMapUv),m.push(S.normalMapUv),m.push(S.displacementMapUv),m.push(S.emissiveMapUv),m.push(S.metalnessMapUv),m.push(S.roughnessMapUv),m.push(S.anisotropyMapUv),m.push(S.clearcoatMapUv),m.push(S.clearcoatNormalMapUv),m.push(S.clearcoatRoughnessMapUv),m.push(S.diffuseRoughnessMapUv),m.push(S.iridescenceMapUv),m.push(S.iridescenceThicknessMapUv),m.push(S.sheenColorMapUv),m.push(S.sheenRoughnessMapUv),m.push(S.specularMapUv),m.push(S.specularColorMapUv),m.push(S.specularIntensityMapUv),m.push(S.transmissionMapUv),m.push(S.thicknessMapUv),m.push(S.combine),m.push(S.fogExp2),m.push(S.sizeAttenuation),m.push(S.morphTargetsCount),m.push(S.numSunLights),m.push(S.numDirLights),m.push(S.numPointLights),m.push(S.numSpotLights),m.push(S.numSpotLightMaps),m.push(S.numHemiLights),m.push(S.numRectAreaLights),m.push(S.numSunLightShadows),m.push(S.numDirLightShadows),m.push(S.numPointLightShadows),m.push(S.numSpotLightShadows),m.push(S.numSpotLightShadowsWithMaps),m.push(S.numLightProbeGrids),m.push(S.shadowMapType),m.push(S.toneMapping),m.push(S.numClippingPlanes),m.push(S.numClipIntersection),m.push(S.depthPacking)}function g(m,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function b(m){let S=u[m.type],U;if(S){let D=tr[S];U=Hf.clone(D.uniforms)}else U=m.uniforms;return U}function N(m,S){let U=h.get(S);return U!==void 0?++U.usedTimes:(U=new Lx(i,S,m,r),c.push(U),h.set(S,U)),U}function C(m){if(--m.usedTimes===0){let S=c.indexOf(m);c[S]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function I(m){o.remove(m)}function T(){o.dispose()}return{getParameters:v,getProgramCacheKey:M,getUniforms:b,acquireProgram:N,releaseProgram:C,releaseShaderCache:I,programs:c,dispose:T}}function Ux(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function zx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function cd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hd(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,v,M,p,g){let b=i[e];return b===void 0?(b={id:u.id,object:u,geometry:d,material:v,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:p,group:g},i[e]=b):(b.id=u.id,b.object=u,b.geometry=d,b.material=v,b.materialVariant=a(u),b.groupOrder=M,b.renderOrder=u.renderOrder,b.z=p,b.group=g),e++,b}function l(u,d,v,M,p,g,b){b.reversedDepth===!0&&(p=-p);let N=o(u,d,v,M,p,g);v.transmission>0?n.push(N):v.transparent===!0?r.push(N):t.push(N)}function c(u,d,v,M,p,g){let b=o(u,d,v,M,p,g);v.transmission>0?n.unshift(b):v.transparent===!0?r.unshift(b):t.unshift(b)}function h(u,d){t.length>1&&t.sort(u||zx),n.length>1&&n.sort(d||cd),r.length>1&&r.sort(d||cd)}function f(){for(let u=e,d=i.length;u<d;u++){let v=i[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:f,sort:h}}function Ox(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new hd,i.set(n,[a])):r>=s.length?(a=new hd,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Bx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Oe};break;case"SpotLight":t={position:new F,direction:new F,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function kx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Vx=0;function Gx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Hx(i){let e=new Bx,t=kx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new F,s=new ot,a=new ot;function o(c){let h=0,f=0,u=0,d=0,v=0,M=0,p=0,g=0,b=0,N=0,C=0,I=0,T=0,m=0,S=0,U=0;c.sort(Gx);for(let W=0,Z=c.length;W<Z;W++){let O=c[W],Y=O.color,j=O.intensity,te=O.distance,G=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Dr?G=O.shadow.map.texture:G=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=Y.r*j,f+=Y.g*j,u+=Y.b*j;else if(O.isSunLight){let ce=e.get(O);if(ce.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let $=O.shadow,ie=t.get(O);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[v]=ie,n.sunShadowMap[v]=G;let ve=$.getViewportCount();for(let xe=0;xe<ve;xe++)n.sunShadowMatrix[M+xe]=$.getMatrix(xe),n.sunShadowCascade[M+xe]=$._cascadeData[xe];M+=ve,v++}n.sun[d]=ce,d++}else if(O.isDirectionalLight){let ce=e.get(O);if(ce.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let $=O.shadow,ie=t.get(O);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,n.directionalShadow[p]=ie,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=O.shadow.matrix,I++}n.directional[p]=ce,p++}else if(O.isSpotLight){let ce=e.get(O);ce.position.setFromMatrixPosition(O.matrixWorld),ce.color.copy(Y).multiplyScalar(j),ce.distance=te,ce.coneCos=Math.cos(O.angle),ce.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),ce.decay=O.decay,n.spot[b]=ce;let $=O.shadow;if(O.map&&(n.spotLightMap[S]=O.map,S++,$.updateMatrices(O),O.castShadow&&U++),n.spotLightMatrix[b]=$.matrix,O.castShadow){let ie=t.get(O);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,n.spotShadow[b]=ie,n.spotShadowMap[b]=G,m++}b++}else if(O.isRectAreaLight){let ce=e.get(O);ce.color.copy(Y).multiplyScalar(j),ce.halfWidth.set(O.width*.5,0,0),ce.halfHeight.set(0,O.height*.5,0),n.rectArea[N]=ce,N++}else if(O.isPointLight){let ce=e.get(O);if(ce.color.copy(O.color).multiplyScalar(O.intensity),ce.distance=O.distance,ce.decay=O.decay,O.castShadow){let $=O.shadow,ie=t.get(O);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,ie.shadowCameraNear=$.camera.near,ie.shadowCameraFar=$.camera.far,n.pointShadow[g]=ie,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=O.shadow.matrix,T++}n.point[g]=ce,g++}else if(O.isHemisphereLight){let ce=e.get(O);ce.skyColor.copy(O.color).multiplyScalar(j),ce.groundColor.copy(O.groundColor).multiplyScalar(j),n.hemi[C]=ce,C++}}N>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let D=n.hash;(D.sunLength!==d||D.directionalLength!==p||D.pointLength!==g||D.spotLength!==b||D.rectAreaLength!==N||D.hemiLength!==C||D.numSunShadows!==v||D.numDirectionalShadows!==I||D.numPointShadows!==T||D.numSpotShadows!==m||D.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=p,n.spot.length=b,n.rectArea.length=N,n.point.length=g,n.hemi.length=C,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+S-U,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=U,D.sunLength=d,D.directionalLength=p,D.pointLength=g,D.spotLength=b,D.rectAreaLength=N,D.hemiLength=C,D.numSunShadows=v,D.numDirectionalShadows=I,D.numPointShadows=T,D.numSpotShadows=m,D.numSpotMaps=S,n.version=Vx++)}function l(c,h){let f=0,u=0,d=0,v=0,M=0,p=0,g=h.matrixWorldInverse;for(let b=0,N=c.length;b<N;b++){let C=c[b];if(C.isSunLight){let I=n.sun[f];I.direction.setFromMatrixPosition(C.matrixWorld),I.direction.transformDirection(g),f++}else if(C.isDirectionalLight){let I=n.directional[u];I.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(g),u++}else if(C.isSpotLight){let I=n.spot[v];I.position.setFromMatrixPosition(C.matrixWorld),I.position.applyMatrix4(g),I.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(g),v++}else if(C.isRectAreaLight){let I=n.rectArea[M];I.position.setFromMatrixPosition(C.matrixWorld),I.position.applyMatrix4(g),a.identity(),s.copy(C.matrixWorld),s.premultiply(g),a.extractRotation(s),I.halfWidth.set(C.width*.5,0,0),I.halfHeight.set(0,C.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),M++}else if(C.isPointLight){let I=n.point[d];I.position.setFromMatrixPosition(C.matrixWorld),I.position.applyMatrix4(g),d++}else if(C.isHemisphereLight){let I=n.hemi[p];I.direction.setFromMatrixPosition(C.matrixWorld),I.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function ud(i){let e=new Hx(i),t=[],n=[],r=[];function s(f){h.camera=f,t.length=0,n.length=0,r.length=0}function a(f){f.isLightProbeGrid?r.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),r.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Wx(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new ud(i),e.set(r,[o])):s>=a.length?(o=new ud(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xx=`uniform sampler2D shadow_pass;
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
}`,Yx=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Zx=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],fd=new ot,Na=new F,Fh=new F;function Jx(i,e,t){let n=new Rr,r=new Ke,s=new Ke,a=new _t,o=new Oo,l=new Bo,c={},h=t.maxTextureSize,f={[ji]:kn,[kn]:ji,[En]:En},u=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:qx,fragmentShader:Xx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let v=new An;v.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Pt(v,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xr;let g=this.type;this.render=function(T,m,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===rf&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xr);let U=i.getRenderTarget(),D=i.getActiveCubeFace(),W=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(Yr),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let O=g!==this.type;O&&m.traverse(function(Y){Y.material&&(Array.isArray(Y.material)?Y.material.forEach(j=>j.needsUpdate=!0):Y.material.needsUpdate=!0)});for(let Y=0,j=T.length;Y<j;Y++){let te=T[Y],G=te.shadow;if(G===void 0){tt("WebGLShadowMap:",te,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);let ce=G.getFrameExtents();r.multiply(ce),s.copy(G.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ce.x),r.x=s.x*ce.x,G.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ce.y),r.y=s.y*ce.y,G.mapSize.y=s.y));let $=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=$,G.map===null||O===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Rs){if(te.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new yn(r.x,r.y,{format:Dr,type:Vn,minFilter:gn,magFilter:gn,generateMipmaps:!1}),G.map.texture.name=te.name+".shadowMap",G.map.depthTexture=new zi(r.x,r.y,Un),G.map.depthTexture.name=te.name+".shadowMapDepth",G.map.depthTexture.format=Ji,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=pn,G.map.depthTexture.magFilter=pn}else te.isPointLight?(G.map=new Nr(r.x),G.map.depthTexture=new ga(r.x,di)):(G.map=new yn(r.x,r.y),G.map.depthTexture=new zi(r.x,r.y,di)),G.map.depthTexture.name=te.name+".shadowMap",G.map.depthTexture.format=Ji,this.type===Xr?(G.map.depthTexture.compareFunction=$?xh:vh,G.map.depthTexture.minFilter=gn,G.map.depthTexture.magFilter=gn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=pn,G.map.depthTexture.magFilter=pn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==r.x||G.map.height!==r.y)&&G.map.setSize(r.x,r.y);let ie=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();te.isPointLight!==!0&&G.updateMatrices(te,S);let ve=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let xe=0;xe<ie;xe++){let $e=G.getCamera(xe);if(te.isPointLight){let re=G.camera,Me=G.matrix,q=te.distance||re.far;q!==re.far&&(re.far=q,re.updateProjectionMatrix()),Na.setFromMatrixPosition(te.matrixWorld),re.position.copy(Na),Fh.copy(re.position),Fh.add(Yx[xe]),re.up.copy(Zx[xe]),re.lookAt(Fh),re.updateMatrixWorld(),Me.makeTranslation(-Na.x,-Na.y,-Na.z),fd.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),G._frustum.setFromProjectionMatrix(fd,re.coordinateSystem,re.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,xe),i.clear();else{xe===0&&(i.setRenderTarget(G.map),i.clear());let re=G.getViewport(xe);a.set(s.x*re.x,s.y*re.y,s.x*re.z,s.y*re.w),Z.viewport(a)}n=G.getFrustum(xe),C(m,S,$e,te,ve,this.type)}G.isPointLightShadow!==!0&&this.type===Rs&&b(G,S),G.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(U,D,W)};function b(T,m){let S=e.update(M);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new yn(r.x,r.y,{format:Dr,type:Vn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(m,null,S,u,M,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(m,null,S,d,M,null)}function N(T,m,S,U){let D=null,W=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(W!==void 0)D=W;else if(D=S.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let Z=D.uuid,O=m.uuid,Y=c[Z];Y===void 0&&(Y={},c[Z]=Y);let j=Y[O];j===void 0&&(j=D.clone(),Y[O]=j,m.addEventListener("dispose",I)),D=j}if(D.visible=m.visible,D.wireframe=m.wireframe,U===Rs?D.side=m.shadowSide!==null?m.shadowSide:m.side:D.side=m.shadowSide!==null?m.shadowSide:f[m.side],D.alphaMap=m.alphaMap,D.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,D.map=m.map,D.clipShadows=m.clipShadows,D.clippingPlanes=m.clippingPlanes,D.clipIntersection=m.clipIntersection,D.displacementMap=m.displacementMap,D.displacementScale=m.displacementScale,D.displacementBias=m.displacementBias,D.wireframeLinewidth=m.wireframeLinewidth,D.linewidth=m.linewidth,S.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let Z=i.properties.get(D);Z.light=S}return D}function C(T,m,S,U,D,W){if(T.visible===!1)return;if(T.layers.test(D)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&W===Rs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let Y=e.update(T),j=T.material;if(Array.isArray(j)){let te=Y.groups;for(let G=0,ce=te.length;G<ce;G++){let $=te[G],ie=j[$.materialIndex];if(ie&&ie.visible){let ve=N(T,ie,U,W);T.onBeforeShadow(i,T,m,S,Y,ve,$),i.renderBufferDirect(S,null,Y,ve,T,$),T.onAfterShadow(i,T,m,S,Y,ve,$)}}}else if(j.visible){let te=N(T,j,U,W);T.onBeforeShadow(i,T,m,S,Y,te,null),i.renderBufferDirect(S,null,Y,te,T,null),T.onAfterShadow(i,T,m,S,Y,te,null)}}let O=T.children;for(let Y=0,j=O.length;Y<j;Y++)C(O[Y],m,S,U,D,W)}function I(T){T.target.removeEventListener("dispose",I);for(let S in c){let U=c[S],D=T.target.uuid;D in U&&(U[D].dispose(),delete U[D])}}}function Kx(i,e){function t(){let A=!1,k=new _t,P=null,ae=new _t(0,0,0,0);return{setMask:function(pe){P!==pe&&!A&&(i.colorMask(pe,pe,pe,pe),P=pe)},setLocked:function(pe){A=pe},setClear:function(pe,he,Ce,le,Fe){Fe===!0&&(pe*=le,he*=le,Ce*=le),k.set(pe,he,Ce,le),ae.equals(k)===!1&&(i.clearColor(pe,he,Ce,le),ae.copy(k))},reset:function(){A=!1,P=null,ae.set(-1,0,0,0)}}}function n(){let A=!1,k=!1,P=null,ae=null,pe=null;return{setReversed:function(he){if(k!==he){let Ce=e.get("EXT_clip_control");he?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),k=he;let le=pe;pe=null,this.setClear(le)}},getReversed:function(){return k},setTest:function(he){he?_e(i.DEPTH_TEST):Ye(i.DEPTH_TEST)},setMask:function(he){P!==he&&!A&&(i.depthMask(he),P=he)},setFunc:function(he){if(k&&(he=Bf[he]),ae!==he){switch(he){case So:i.depthFunc(i.NEVER);break;case wo:i.depthFunc(i.ALWAYS);break;case To:i.depthFunc(i.LESS);break;case xs:i.depthFunc(i.LEQUAL);break;case Ao:i.depthFunc(i.EQUAL);break;case Eo:i.depthFunc(i.GEQUAL);break;case Ro:i.depthFunc(i.GREATER);break;case Co:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=he}},setLocked:function(he){A=he},setClear:function(he){pe!==he&&(pe=he,k&&(he=1-he),i.clearDepth(he))},reset:function(){A=!1,P=null,ae=null,pe=null,k=!1}}}function r(){let A=!1,k=null,P=null,ae=null,pe=null,he=null,Ce=null,le=null,Fe=null;return{setTest:function(me){A||(me?_e(i.STENCIL_TEST):Ye(i.STENCIL_TEST))},setMask:function(me){k!==me&&!A&&(i.stencilMask(me),k=me)},setFunc:function(me,ye,Xe){(P!==me||ae!==ye||pe!==Xe)&&(i.stencilFunc(me,ye,Xe),P=me,ae=ye,pe=Xe)},setOp:function(me,ye,Xe){(he!==me||Ce!==ye||le!==Xe)&&(i.stencilOp(me,ye,Xe),he=me,Ce=ye,le=Xe)},setLocked:function(me){A=me},setClear:function(me){Fe!==me&&(i.clearStencil(me),Fe=me)},reset:function(){A=!1,k=null,P=null,ae=null,pe=null,he=null,Ce=null,le=null,Fe=null}}}let s=new t,a=new n,o=new r,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,v=[],M=null,p=!1,g=null,b=null,N=null,C=null,I=null,T=null,m=null,S=new Oe(0,0,0),U=0,D=!1,W=null,Z=null,O=null,Y=null,j=null,te=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ce=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec($)[1]),G=ce>=1):$.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),G=ce>=2);let ie=null,ve={},xe=i.getParameter(i.SCISSOR_BOX),$e=i.getParameter(i.VIEWPORT),re=new _t().fromArray(xe),Me=new _t().fromArray($e);function q(A,k,P,ae){let pe=new Uint8Array(4),he=i.createTexture();i.bindTexture(A,he),i.texParameteri(A,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(A,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<P;Ce++)A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY?i.texImage3D(k,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(k+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return he}let Le={};Le[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),Le[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Le[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(i.DEPTH_TEST),a.setFunc(xs),ft(!1),ut(Kc),_e(i.CULL_FACE),mt(Yr);function _e(A){h[A]!==!0&&(i.enable(A),h[A]=!0)}function Ye(A){h[A]!==!1&&(i.disable(A),h[A]=!1)}function qt(A,k){return A===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===k&&u[i.READ_FRAMEBUFFER]===k?!1:(i.bindFramebuffer(i.FRAMEBUFFER,k),u[i.DRAW_FRAMEBUFFER]=k,u[i.READ_FRAMEBUFFER]=k,!0):u[A]===k?!1:(i.bindFramebuffer(A,k),u[A]=k,!0)}function Ge(A){return A===i.FRAMEBUFFER&&(A=i.DRAW_FRAMEBUFFER),u[A]||null}function yt(A,k){let P=v,ae=!1;if(A){P=d.get(k),P===void 0&&(P=[],d.set(k,P));let pe=A.textures;if(P.length!==pe.length||P[0]!==i.COLOR_ATTACHMENT0){for(let he=0,Ce=pe.length;he<Ce;he++)P[he]=i.COLOR_ATTACHMENT0+he;P.length=pe.length,ae=!0}}else P[0]!==i.BACK&&(P[0]=i.BACK,ae=!0);ae&&i.drawBuffers(P)}function wt(A){return M!==A?(i.useProgram(A),M=A,!0):!1}let gt={[Zr]:i.FUNC_ADD,[af]:i.FUNC_SUBTRACT,[of]:i.FUNC_REVERSE_SUBTRACT};gt[lf]=i.MIN,gt[cf]=i.MAX;let ht={[hf]:i.ZERO,[uf]:i.ONE,[ff]:i.SRC_COLOR,[Qc]:i.SRC_ALPHA,[xf]:i.SRC_ALPHA_SATURATE,[gf]:i.DST_COLOR,[pf]:i.DST_ALPHA,[df]:i.ONE_MINUS_SRC_COLOR,[eh]:i.ONE_MINUS_SRC_ALPHA,[vf]:i.ONE_MINUS_DST_COLOR,[mf]:i.ONE_MINUS_DST_ALPHA,[_f]:i.CONSTANT_COLOR,[yf]:i.ONE_MINUS_CONSTANT_COLOR,[Mf]:i.CONSTANT_ALPHA,[bf]:i.ONE_MINUS_CONSTANT_ALPHA};function mt(A,k,P,ae,pe,he,Ce,le,Fe,me){if(A===Yr){p===!0&&(Ye(i.BLEND),p=!1);return}if(p===!1&&(_e(i.BLEND),p=!0),A!==sf){if(A!==g||me!==D){if((b!==Zr||I!==Zr)&&(i.blendEquation(i.FUNC_ADD),b=Zr,I=Zr),me)switch(A){case Cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ai:i.blendFunc(i.ONE,i.ONE);break;case $c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ct("WebGLState: Invalid blending: ",A);break}else switch(A){case Cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ai:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $c:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jc:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",A);break}N=null,C=null,T=null,m=null,S.set(0,0,0),U=0,g=A,D=me}return}pe=pe||k,he=he||P,Ce=Ce||ae,(k!==b||pe!==I)&&(i.blendEquationSeparate(gt[k],gt[pe]),b=k,I=pe),(P!==N||ae!==C||he!==T||Ce!==m)&&(i.blendFuncSeparate(ht[P],ht[ae],ht[he],ht[Ce]),N=P,C=ae,T=he,m=Ce),(le.equals(S)===!1||Fe!==U)&&(i.blendColor(le.r,le.g,le.b,Fe),S.copy(le),U=Fe),g=A,D=!1}function Kt(A,k){A.side===En?Ye(i.CULL_FACE):_e(i.CULL_FACE);let P=A.side===kn;k&&(P=!P),ft(P),A.blending===Cs&&A.transparent===!1?mt(Yr):mt(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),a.setFunc(A.depthFunc),a.setTest(A.depthTest),a.setMask(A.depthWrite),s.setMask(A.colorWrite);let ae=A.stencilWrite;o.setTest(ae),ae&&(o.setMask(A.stencilWriteMask),o.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),o.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),un(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):Ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(A){W!==A&&(A?i.frontFace(i.CW):i.frontFace(i.CCW),W=A)}function ut(A){A!==tf?(_e(i.CULL_FACE),A!==Z&&(A===Kc?i.cullFace(i.BACK):A===nf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ye(i.CULL_FACE),Z=A}function vt(A){A!==O&&(G&&i.lineWidth(A),O=A)}function un(A,k,P){A?(_e(i.POLYGON_OFFSET_FILL),(Y!==k||j!==P)&&(Y=k,j=P,a.getReversed()&&(k=-k,P=-P),i.polygonOffset(k,P))):Ye(i.POLYGON_OFFSET_FILL)}function Ze(A){A?_e(i.SCISSOR_TEST):Ye(i.SCISSOR_TEST)}function Xt(A){A===void 0&&(A=i.TEXTURE0+te-1),ie!==A&&(i.activeTexture(A),ie=A)}function V(A,k,P){P===void 0&&(ie===null?P=i.TEXTURE0+te-1:P=ie);let ae=ve[P];ae===void 0&&(ae={type:void 0,texture:void 0},ve[P]=ae),(ae.type!==A||ae.texture!==k)&&(ie!==P&&(i.activeTexture(P),ie=P),i.bindTexture(A,k||Le[A]),ae.type=A,ae.texture=k)}function Zt(){let A=ve[ie];A!==void 0&&A.type!==void 0&&(i.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function Mt(){try{i.compressedTexImage2D(...arguments)}catch(A){ct("WebGLState:",A)}}function Lt(){try{i.compressedTexImage3D(...arguments)}catch(A){ct("WebGLState:",A)}}function Se(){try{i.texSubImage2D(...arguments)}catch(A){ct("WebGLState:",A)}}function $t(){try{i.texSubImage3D(...arguments)}catch(A){ct("WebGLState:",A)}}function He(){try{i.compressedTexSubImage2D(...arguments)}catch(A){ct("WebGLState:",A)}}function je(){try{i.compressedTexSubImage3D(...arguments)}catch(A){ct("WebGLState:",A)}}function R(){try{i.texStorage2D(...arguments)}catch(A){ct("WebGLState:",A)}}function y(){try{i.texStorage3D(...arguments)}catch(A){ct("WebGLState:",A)}}function J(){try{i.texImage2D(...arguments)}catch(A){ct("WebGLState:",A)}}function de(){try{i.texImage3D(...arguments)}catch(A){ct("WebGLState:",A)}}function ue(A){return f[A]!==void 0?f[A]:i.getParameter(A)}function Ae(A,k){f[A]!==k&&(i.pixelStorei(A,k),f[A]=k)}function Ee(A){re.equals(A)===!1&&(i.scissor(A.x,A.y,A.z,A.w),re.copy(A))}function w(A){Me.equals(A)===!1&&(i.viewport(A.x,A.y,A.z,A.w),Me.copy(A))}function L(A,k){let P=c.get(k);P===void 0&&(P=new WeakMap,c.set(k,P));let ae=P.get(A);ae===void 0&&(ae=i.getUniformBlockIndex(k,A.name),i.uniformBlockBinding(k,ae,ae),P.set(A,ae))}function Q(A,k,P){let pe=c.get(k).get(A);l[pe]!==P&&(i.bindBufferBase(i.UNIFORM_BUFFER,pe,P),l[pe]=P)}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},ie=null,ve={},u={},l={},d=new WeakMap,v=[],M=null,p=!1,g=null,b=null,N=null,C=null,I=null,T=null,m=null,S=new Oe(0,0,0),U=0,D=!1,W=null,Z=null,O=null,Y=null,j=null,re.set(0,0,i.canvas.width,i.canvas.height),Me.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:_e,disable:Ye,bindFramebuffer:qt,getBoundFramebuffer:Ge,drawBuffers:yt,useProgram:wt,setBlending:mt,setMaterial:Kt,setFlipSided:ft,setCullFace:ut,setLineWidth:vt,setPolygonOffset:un,setScissorTest:Ze,activeTexture:Xt,bindTexture:V,unbindTexture:Zt,compressedTexImage2D:Mt,compressedTexImage3D:Lt,texImage2D:J,texImage3D:de,pixelStorei:Ae,getParameter:ue,updateUBOMapping:L,uniformBlockBinding:Q,texStorage2D:R,texStorage3D:y,texSubImage2D:Se,texSubImage3D:$t,compressedTexSubImage2D:He,compressedTexSubImage3D:je,scissor:Ee,viewport:w,reset:se}}function $x(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ke,h=new WeakMap,f=new Set,u,d=new WeakMap,v=new Set,M=new FinalizationRegistry(R=>v.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,y){return p?new OffscreenCanvas(R,y):Ms("canvas")}function b(R,y,J){let de=1,ue=je(R);if((ue.width>J||ue.height>J)&&(de=J/Math.max(ue.width,ue.height)),de<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Ae=Math.floor(de*ue.width),Ee=Math.floor(de*ue.height);u===void 0&&(u=g(Ae,Ee));let w=y?g(Ae,Ee):u;return w.width=Ae,w.height=Ee,w.getContext("2d").drawImage(R,0,0,Ae,Ee),tt("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Ae+"x"+Ee+")."),w}else return"data"in R&&tt("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),R;return R}function N(R){return R.type===Un&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function C(R){i.generateMipmap(R)}function I(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(R,y,J,de,ue,Ae=!1){if(R!==null){if(i[R]!==void 0)return i[R];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Ee;de&&(Ee=e.get("EXT_texture_norm16"),Ee||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let w=y;if(y===i.RED&&(J===i.FLOAT&&(w=i.R32F),J===i.HALF_FLOAT&&(w=i.R16F),J===i.UNSIGNED_BYTE&&(w=i.R8),J===i.UNSIGNED_SHORT&&Ee&&(w=Ee.R16_EXT),J===i.SHORT&&Ee&&(w=Ee.R16_SNORM_EXT)),y===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(w=i.R8UI),J===i.UNSIGNED_SHORT&&(w=i.R16UI),J===i.UNSIGNED_INT&&(w=i.R32UI),J===i.BYTE&&(w=i.R8I),J===i.SHORT&&(w=i.R16I),J===i.INT&&(w=i.R32I)),y===i.RG&&(J===i.FLOAT&&(w=i.RG32F),J===i.HALF_FLOAT&&(w=i.RG16F),J===i.UNSIGNED_BYTE&&(w=i.RG8),J===i.UNSIGNED_SHORT&&Ee&&(w=Ee.RG16_EXT),J===i.SHORT&&Ee&&(w=Ee.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(w=i.RG8UI),J===i.UNSIGNED_SHORT&&(w=i.RG16UI),J===i.UNSIGNED_INT&&(w=i.RG32UI),J===i.BYTE&&(w=i.RG8I),J===i.SHORT&&(w=i.RG16I),J===i.INT&&(w=i.RG32I)),y===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(w=i.RGB8UI),J===i.UNSIGNED_SHORT&&(w=i.RGB16UI),J===i.UNSIGNED_INT&&(w=i.RGB32UI),J===i.BYTE&&(w=i.RGB8I),J===i.SHORT&&(w=i.RGB16I),J===i.INT&&(w=i.RGB32I)),y===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(w=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(w=i.RGBA16UI),J===i.UNSIGNED_INT&&(w=i.RGBA32UI),J===i.BYTE&&(w=i.RGBA8I),J===i.SHORT&&(w=i.RGBA16I),J===i.INT&&(w=i.RGBA32I)),y===i.RGB&&(J===i.UNSIGNED_SHORT&&Ee&&(w=Ee.RGB16_EXT),J===i.SHORT&&Ee&&(w=Ee.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(w=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(w=i.R11F_G11F_B10F)),y===i.RGBA){let L=Ae?aa:Ot.getTransfer(ue);J===i.FLOAT&&(w=i.RGBA32F),J===i.HALF_FLOAT&&(w=i.RGBA16F),J===i.UNSIGNED_BYTE&&(w=L===Qt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Ee&&(w=Ee.RGBA16_EXT),J===i.SHORT&&Ee&&(w=Ee.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(w=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(w=i.RGB5_A1)}return(w===i.R16F||w===i.R32F||w===i.RG16F||w===i.RG32F||w===i.RGBA16F||w===i.RGBA32F)&&e.get("EXT_color_buffer_float"),w}function m(R,y){let J;return R?y===null||y===di||y===Jr?J=i.DEPTH24_STENCIL8:y===Un?J=i.DEPTH32F_STENCIL8:y===Is&&(J=i.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===di||y===Jr?J=i.DEPTH_COMPONENT24:y===Un?J=i.DEPTH_COMPONENT32F:y===Is&&(J=i.DEPTH_COMPONENT16),J}function S(R,y){return N(R)===!0||R.isFramebufferTexture&&R.minFilter!==pn&&R.minFilter!==gn?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function U(R){let y=new WeakRef(R);n.get(R).__ref=y,v.add(y),M.register(R,y,y)}function D(R){let y=n.get(R).__ref;y!==void 0&&(v.delete(y),M.unregister(y))}function W(R){O(R.target)}function Z(R){Y(R.target)}function O(R){R.removeEventListener("dispose",W),D(R),te(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function Y(R){R.removeEventListener("dispose",Z),D(R),ce(R)}function j(){for(let R of v){let y=R.deref();y!==void 0&&(y.isRenderTarget===!0?Y(y):O(y))}v.clear(),f.clear()}function te(R){let y=n.get(R);if(y.__webglInit===void 0)return;let J=R.source,de=d.get(J);if(de){let ue=de[y.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&G(R),Object.keys(de).length===0&&d.delete(J)}n.remove(R)}function G(R){let y=n.get(R);i.deleteTexture(y.__webglTexture);let J=R.source,de=d.get(J);delete de[y.__cacheKey],a.memory.textures--}function ce(R){let y=n.get(R);y.__depthDisposeCallback&&y.__depthDisposeCallback();let J=R.depthTexture;if(J&&J.renderTarget===R&&O(J),R.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(y.__webglFramebuffer[ue]))for(let Ae=0;Ae<y.__webglFramebuffer[ue].length;Ae++)i.deleteFramebuffer(y.__webglFramebuffer[ue][Ae]);else i.deleteFramebuffer(y.__webglFramebuffer[ue]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[ue])}else{if(Array.isArray(y.__webglFramebuffer))for(let ue=0;ue<y.__webglFramebuffer.length;ue++)i.deleteFramebuffer(y.__webglFramebuffer[ue]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ue=0;ue<y.__webglColorRenderbuffer.length;ue++)y.__webglColorRenderbuffer[ue]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[ue]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let de=R.textures;for(let ue=0,Ae=de.length;ue<Ae;ue++){let Ee=n.get(de[ue]);Ee.__webglTexture&&(i.deleteTexture(Ee.__webglTexture),a.memory.textures--),n.remove(de[ue])}n.remove(R)}let $=0;function ie(){$=0}function ve(){return $}function xe(R){$=R}function $e(){let R=$;return R>=r.maxTextures&&tt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),$+=1,R}function re(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.mipmapsAutoUpdate),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function Me(R,y){let J=n.get(R);if(R.isVideoTexture&&$t(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&J.__version!==R.version){let de=R.image;if(de===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(J,R,y);return}}else R.isExternalTexture&&(J.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+y)}function q(R,y){let J=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&J.__version!==R.version){mt(J,R,y);return}else R.isExternalTexture&&(J.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+y)}function Le(R,y){let J=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&J.__version!==R.version){mt(J,R,y);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+y)}function _e(R,y){let J=n.get(R);if(R.version>0&&J.__version!==R.version){Kt(J,R,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+y)}let Ye={[_s]:i.REPEAT,[Zi]:i.CLAMP_TO_EDGE,[Io]:i.MIRRORED_REPEAT},qt={[pn]:i.NEAREST,[el]:i.NEAREST_MIPMAP_NEAREST,[hh]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[Af]:i.LINEAR_MIPMAP_NEAREST,[fi]:i.LINEAR_MIPMAP_LINEAR},Ge={[If]:i.NEVER,[_h]:i.ALWAYS,[Pf]:i.LESS,[vh]:i.LEQUAL,[Lf]:i.EQUAL,[xh]:i.GEQUAL,[Df]:i.GREATER,[Nf]:i.NOTEQUAL};function yt(R,y){let J=y.magFilter,de=y.minFilter;if(y.type===Un&&y.format!==Ji&&y.format!==Qi&&e.has("OES_texture_float_linear")===!1&&((J!==pn||de!==pn&&de!==el)&&wi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=pn,de=de!==pn&&de!==gn&&y.mipmaps.length>0?el:pn),i.texParameteri(R,i.TEXTURE_WRAP_S,Ye[y.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ye[y.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ye[y.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,qt[J]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,qt[de]),y.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ge[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===pn||y.minFilter!==hh&&y.minFilter!==fi||y.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let ue=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,ue.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function wt(R,y){let J=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",W),U(y));let de=y.source,ue=d.get(de);ue===void 0&&(ue={},d.set(de,ue));let Ae=re(y);if(Ae!==R.__cacheKey){ue[Ae]===void 0&&(ue[Ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),ue[Ae].usedTimes++;let Ee=ue[R.__cacheKey];Ee!==void 0&&(ue[R.__cacheKey].usedTimes--,Ee.usedTimes===0&&G(y)),R.__cacheKey=Ae,R.__webglTexture=ue[Ae].texture}return J}function gt(R,y,J){return Math.floor(Math.floor(R/J)/y)}function ht(R,y,J,de){let Ae=R.updateRanges;if(Ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,J,de,y.data);else{Ae.sort((se,A)=>se.start-A.start);let Ee=0;for(let se=1;se<Ae.length;se++){let A=Ae[Ee],k=Ae[se],P=A.start+A.count,ae=gt(k.start,y.width,4),pe=gt(A.start,y.width,4);k.start<=P+1&&ae===pe&&gt(k.start+k.count-1,y.width,4)===ae?A.count=Math.max(A.count,k.start+k.count-A.start):(++Ee,Ae[Ee]=k)}Ae.length=Ee+1;let w=t.getParameter(i.UNPACK_ROW_LENGTH),L=t.getParameter(i.UNPACK_SKIP_PIXELS),Q=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let se=0,A=Ae.length;se<A;se++){let k=Ae[se],P=Math.floor(k.start/4),ae=Math.ceil(k.count/4),pe=P%y.width,he=Math.floor(P/y.width),Ce=ae,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,he),t.texSubImage2D(i.TEXTURE_2D,0,pe,he,Ce,le,J,de,y.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,w),t.pixelStorei(i.UNPACK_SKIP_PIXELS,L),t.pixelStorei(i.UNPACK_SKIP_ROWS,Q)}}function mt(R,y,J){let de=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(de=i.TEXTURE_3D);let ue=wt(R,y),Ae=y.source;t.bindTexture(de,R.__webglTexture,i.TEXTURE0+J);let Ee=n.get(Ae);if(Ae.version!==Ee.__version||ue===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let le=Ot.getPrimaries(Ot.workingColorSpace),Fe=y.colorSpace===vr?null:Ot.getPrimaries(y.colorSpace),me=y.colorSpace===vr||le===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let L=b(y.image,!1,r.maxTextureSize);L=He(y,L);let Q=s.convert(y.format,y.colorSpace),se=s.convert(y.type),A=T(y.internalFormat,Q,se,y.normalized,y.colorSpace,y.isVideoTexture);yt(de,y);let k,P=y.mipmaps,ae=y.isVideoTexture!==!0,pe=Ee.__version===void 0||ue===!0,he=Ae.dataReady,Ce=S(y,L);if(y.isDepthTexture)A=m(y.format===Qi,y.type),pe&&(ae?t.texStorage2D(i.TEXTURE_2D,1,A,L.width,L.height):t.texImage2D(i.TEXTURE_2D,0,A,L.width,L.height,0,Q,se,null));else if(y.isDataTexture)if(P.length>0){ae&&pe&&t.texStorage2D(i.TEXTURE_2D,Ce,A,P[0].width,P[0].height);for(let le=0,Fe=P.length;le<Fe;le++)k=P[le],ae?he&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,k.width,k.height,Q,se,k.data):t.texImage2D(i.TEXTURE_2D,le,A,k.width,k.height,0,Q,se,k.data);y.generateMipmaps=!1}else ae?(pe&&t.texStorage2D(i.TEXTURE_2D,Ce,A,L.width,L.height),he&&ht(y,L,Q,se)):t.texImage2D(i.TEXTURE_2D,0,A,L.width,L.height,0,Q,se,L.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ae&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,A,P[0].width,P[0].height,L.depth);for(let le=0,Fe=P.length;le<Fe;le++)if(k=P[le],y.format!==Qn)if(Q!==null)if(ae){if(he)if(y.layerUpdates.size>0){let me=Rh(k.width,k.height,y.format,y.type);for(let ye of y.layerUpdates){let Xe=k.data.subarray(ye*me/k.data.BYTES_PER_ELEMENT,(ye+1)*me/k.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,ye,k.width,k.height,1,Q,Xe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,k.width,k.height,L.depth,Q,k.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,A,k.width,k.height,L.depth,0,k.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?he&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,k.width,k.height,L.depth,Q,se,k.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,A,k.width,k.height,L.depth,0,Q,se,k.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ae&&pe&&t.texStorage2D(i.TEXTURE_2D,Ce,A,P[0].width,P[0].height);for(let le=0,Fe=P.length;le<Fe;le++)k=P[le],y.format!==Qn?Q!==null?ae?he&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,k.width,k.height,Q,k.data):t.compressedTexImage2D(i.TEXTURE_2D,le,A,k.width,k.height,0,k.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?he&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,k.width,k.height,Q,se,k.data):t.texImage2D(i.TEXTURE_2D,le,A,k.width,k.height,0,Q,se,k.data)}else if(y.isDataArrayTexture)if(ae){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,A,L.width,L.height,L.depth),he)if(y.layerUpdates.size>0){let le=Rh(L.width,L.height,y.format,y.type);for(let Fe of y.layerUpdates){let me=L.data.subarray(Fe*le/L.data.BYTES_PER_ELEMENT,(Fe+1)*le/L.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Fe,L.width,L.height,1,Q,se,me)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,L.width,L.height,L.depth,Q,se,L.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,A,L.width,L.height,L.depth,0,Q,se,L.data);else if(y.isData3DTexture)ae?(pe&&t.texStorage3D(i.TEXTURE_3D,Ce,A,L.width,L.height,L.depth),he&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,L.width,L.height,L.depth,Q,se,L.data)):t.texImage3D(i.TEXTURE_3D,0,A,L.width,L.height,L.depth,0,Q,se,L.data);else if(y.isFramebufferTexture){if(pe)if(ae)t.texStorage2D(i.TEXTURE_2D,Ce,A,L.width,L.height);else{let le=L.width,Fe=L.height;for(let me=0;me<Ce;me++)t.texImage2D(i.TEXTURE_2D,me,A,le,Fe,0,Q,se,null),le>>=1,Fe>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let le=i.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),L.hasAttribute("drawable")||L.setAttribute("drawable",""),L.parentNode!==le){le.appendChild(L),f.add(y),le.onpaint=Xe=>{let Ht=Xe.changedElements;for(let Tt of f)Ht.includes(Tt.image)&&(Tt.needsUpdate=!0)},le.requestPaint();return}let Fe;try{Fe=le.getElementImageDefaultSize(L)}catch(Xe){if(Xe.name!=="InvalidStateError")throw Xe;le.requestPaint();return}let me=Math.ceil(Fe.width),ye=Math.ceil(Fe.height);if(me===0||ye===0)return;(pe||R.__width!==me||R.__height!==ye)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,me,ye,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=me,R.__height=ye),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,L,{width:me,height:ye}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(P.length>0){if(ae&&pe){let le=je(P[0]);t.texStorage2D(i.TEXTURE_2D,Ce,A,le.width,le.height)}for(let le=0,Fe=P.length;le<Fe;le++)k=P[le],ae?he&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Q,se,k):t.texImage2D(i.TEXTURE_2D,le,A,Q,se,k);y.generateMipmaps=!1}else if(ae){if(pe){let le=je(L);t.texStorage2D(i.TEXTURE_2D,Ce,A,le.width,le.height)}he&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Q,se,L)}else t.texImage2D(i.TEXTURE_2D,0,A,Q,se,L);N(y)&&y.mipmapsAutoUpdate===!0&&C(de),Ee.__version=Ae.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Kt(R,y,J){if(y.image.length!==6)return;let de=wt(R,y),ue=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+J);let Ae=n.get(ue);if(ue.version!==Ae.__version||de===!0){t.activeTexture(i.TEXTURE0+J);let Ee=Ot.getPrimaries(Ot.workingColorSpace),w=y.colorSpace===vr?null:Ot.getPrimaries(y.colorSpace),L=y.colorSpace===vr||Ee===w?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,L);let Q=y.isCompressedTexture||y.image[0].isCompressedTexture,se=y.image[0]&&y.image[0].isDataTexture,A=[];for(let ye=0;ye<6;ye++)!Q&&!se?A[ye]=b(y.image[ye],!0,r.maxCubemapSize):A[ye]=se?y.image[ye].image:y.image[ye],A[ye]=He(y,A[ye]);let k=A[0],P=s.convert(y.format,y.colorSpace),ae=s.convert(y.type),pe=T(y.internalFormat,P,ae,y.normalized,y.colorSpace),he=y.isVideoTexture!==!0,Ce=Ae.__version===void 0||de===!0,le=ue.dataReady,Fe=S(y,k);yt(i.TEXTURE_CUBE_MAP,y);let me;if(y.isDepthTexture){if(pe=m(y.format===Qi,y.type),Ce)if(he)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,pe,k.width,k.height);else for(let ye=0;ye<6;ye++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,pe,k.width,k.height,0,P,ae,null)}else if(Q){he&&Ce&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,pe,k.width,k.height);for(let ye=0;ye<6;ye++){me=A[ye].mipmaps;for(let Xe=0;Xe<me.length;Xe++){let Ht=me[Xe];y.format!==Qn?P!==null?he?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Xe,0,0,Ht.width,Ht.height,P,Ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Xe,pe,Ht.width,Ht.height,0,Ht.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Xe,0,0,Ht.width,Ht.height,P,ae,Ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Xe,pe,Ht.width,Ht.height,0,P,ae,Ht.data)}}}else{if(me=y.mipmaps,he&&Ce){me.length>0&&Fe++;let ye=je(A[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,pe,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(se){he?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,A[ye].width,A[ye].height,P,ae,A[ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,pe,A[ye].width,A[ye].height,0,P,ae,A[ye].data);for(let Xe=0;Xe<me.length;Xe++){let Tt=me[Xe].image[ye].image;he?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Xe+1,0,0,Tt.width,Tt.height,P,ae,Tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Xe+1,pe,Tt.width,Tt.height,0,P,ae,Tt.data)}}else{he?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,P,ae,A[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,pe,P,ae,A[ye]);for(let Xe=0;Xe<me.length;Xe++){let Ht=me[Xe];he?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Xe+1,0,0,P,ae,Ht.image[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Xe+1,pe,P,ae,Ht.image[ye])}}}N(y)&&y.mipmapsAutoUpdate===!0&&C(i.TEXTURE_CUBE_MAP),Ae.__version=ue.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function ft(R,y,J,de,ue,Ae){let Ee=s.convert(J.format,J.colorSpace),w=s.convert(J.type),L=T(J.internalFormat,Ee,w,J.normalized,J.colorSpace),Q=n.get(y),se=n.get(J);if(se.__renderTarget=y,!Q.__hasExternalTextures){let A=Math.max(1,y.width>>Ae),k=Math.max(1,y.height>>Ae);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,Ae,L,A,k,y.depth,0,Ee,w,null):t.texImage2D(ue,Ae,L,A,k,0,Ee,w,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Se(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,ue,se.__webglTexture,0,Lt(y)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,ue,se.__webglTexture,Ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(R,y,J){if(i.bindRenderbuffer(i.RENDERBUFFER,R),y.depthBuffer){let de=y.depthTexture,ue=de&&de.isDepthTexture?de.type:null,Ae=m(y.stencilBuffer,ue),Ee=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Se(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(y),Ae,y.width,y.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(y),Ae,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,R)}else{let de=y.textures;for(let ue=0;ue<de.length;ue++){let Ae=de[ue],Ee=s.convert(Ae.format,Ae.colorSpace),w=s.convert(Ae.type),L=T(Ae.internalFormat,Ee,w,Ae.normalized,Ae.colorSpace);Se(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(y),L,y.width,y.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(y),L,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,L,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(R,y,J){let de=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ue=n.get(y.depthTexture);ue.__renderTarget=y;let Ae=de?y.depthTexture.image[0]:y.depthTexture.image;(!ue.__webglTexture||Ae.width!==y.width||Ae.height!==y.height)&&(Ae.width=y.width,Ae.height=y.height,y.depthTexture.needsUpdate=!0),de?_e(y.depthTexture,0):Me(y.depthTexture,0);let Ee=ue.__webglTexture,w=Lt(y),L=de?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,Q=y.depthTexture.format===Qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Ji)Se(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,L,Ee,0,w):i.framebufferTexture2D(i.FRAMEBUFFER,Q,L,Ee,0);else if(y.depthTexture.format===Qi)Se(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,L,Ee,0,w):i.framebufferTexture2D(i.FRAMEBUFFER,Q,L,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function un(R){let y=n.get(R),J=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let de=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),de){let ue=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,de.removeEventListener("dispose",ue)};de.addEventListener("dispose",ue),y.__depthDisposeCallback=ue}y.__boundDepthTexture=de}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(J)for(let de=0;de<6;de++)vt(y.__webglFramebuffer[de],R,de);else R.texture.mipmaps.length>0?vt(y.__webglFramebuffer[0],R,0):vt(y.__webglFramebuffer,R,0);else if(J){y.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[de]),y.__webglDepthbuffer[de]===void 0)y.__webglDepthbuffer[de]=i.createRenderbuffer(),ut(y.__webglDepthbuffer[de],R,!1);else{let ue=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=y.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,Ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,Ae)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ut(y.__webglDepthbuffer,R,!1);else{let ue=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,Ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(R,y,J){let de=n.get(R);y!==void 0&&ft(de.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&un(R)}function Xt(R){let y=R.texture,J=n.get(R),de=n.get(y);R.addEventListener("dispose",Z),U(R);let ue=R.textures,Ae=R.isWebGLCubeRenderTarget===!0,Ee=ue.length>1;if(Ee||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=y.version,a.memory.textures++),Ae){J.__webglFramebuffer=[];for(let w=0;w<6;w++)if(y.mipmaps.length>0){J.__webglFramebuffer[w]=[];for(let L=0;L<y.mipmaps.length;L++)J.__webglFramebuffer[w][L]=i.createFramebuffer()}else J.__webglFramebuffer[w]=i.createFramebuffer()}else{if(y.mipmaps.length>0){J.__webglFramebuffer=[];for(let w=0;w<y.mipmaps.length;w++)J.__webglFramebuffer[w]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let w=0,L=ue.length;w<L;w++){let Q=n.get(ue[w]);Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Se(R)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let w=0;w<ue.length;w++){let L=ue[w];J.__webglColorRenderbuffer[w]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[w]);let Q=s.convert(L.format,L.colorSpace),se=s.convert(L.type),A=T(L.internalFormat,Q,se,L.normalized,L.colorSpace,R.isXRRenderTarget===!0),k=Lt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,k,A,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+w,i.RENDERBUFFER,J.__webglColorRenderbuffer[w])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(J.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),yt(i.TEXTURE_CUBE_MAP,y);for(let w=0;w<6;w++)if(y.mipmaps.length>0)for(let L=0;L<y.mipmaps.length;L++)ft(J.__webglFramebuffer[w][L],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+w,L);else ft(J.__webglFramebuffer[w],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+w,0);N(y)?C(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let w=0,L=ue.length;w<L;w++){let Q=ue[w],se=n.get(Q),A=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(A=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(A,se.__webglTexture),yt(A,Q),ft(J.__webglFramebuffer,R,Q,i.COLOR_ATTACHMENT0+w,A,0),N(Q)&&C(A)}t.unbindTexture()}else{let w=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(w=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(w,de.__webglTexture),yt(w,y),y.mipmaps.length>0)for(let L=0;L<y.mipmaps.length;L++)ft(J.__webglFramebuffer[L],R,y,i.COLOR_ATTACHMENT0,w,L);else ft(J.__webglFramebuffer,R,y,i.COLOR_ATTACHMENT0,w,0);N(y)?C(w):y.mipmaps.length>0&&i.texParameteri(w,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&un(R)}function V(R){let y=R.textures;for(let J=0,de=y.length;J<de;J++){let ue=y[J];if(N(ue)&&ue.mipmapsAutoUpdate===!0){let Ae=I(R),Ee=n.get(ue).__webglTexture;t.bindTexture(Ae,Ee),C(Ae),t.unbindTexture()}}}let Zt=[];function Mt(R){if(R.samples>0){if(Se(R)===!1){let y=R.textures,J=R.width,de=R.height,ue=i.COLOR_BUFFER_BIT,Ae=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(R),w=y.length>1;if(w)for(let Q=0;Q<y.length;Q++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Q=0;Q<y.length;Q++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),w){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Q]);let se=n.get(y[Q]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,J,de,0,0,J,de,ue,i.NEAREST),l===!0&&(Zt.length=0,Zt.push(i.COLOR_ATTACHMENT0+Q),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Zt.push(Ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Zt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),w)for(let Q=0;Q<y.length;Q++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Q]);let se=n.get(y[Q]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.TEXTURE_2D,se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Lt(R){return Math.min(r.maxSamples,R.samples)}function Se(R){let y=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function $t(R){let y=a.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function He(R,y){let J=R.colorSpace,de=R.format,ue=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||J!==Ar&&J!==vr&&(Ot.getTransfer(J)===Qt?(de!==Qn||ue!==jn)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",J)),y}function je(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=$e,this.resetTextureUnits=ie,this.getTextureUnits=ve,this.setTextureUnits=xe,this.setTexture2D=Me,this.setTexture2DArray=q,this.setTexture3D=Le,this.setTextureCube=_e,this.rebindTextures=Ze,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=un,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=Se,this.dispose=j}function jx(i,e){function t(n,r=vr){let s,a=Ot.getTransfer(r);if(n===jn)return i.UNSIGNED_BYTE;if(n===nl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===il)return i.UNSIGNED_SHORT_5_5_5_1;if(n===dh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ph)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===uh)return i.BYTE;if(n===fh)return i.SHORT;if(n===Is)return i.UNSIGNED_SHORT;if(n===tl)return i.INT;if(n===di)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===mh)return i.ALPHA;if(n===gh)return i.RGB;if(n===Qn)return i.RGBA;if(n===Ji)return i.DEPTH_COMPONENT;if(n===Qi)return i.DEPTH_STENCIL;if(n===rl)return i.RED;if(n===sl)return i.RED_INTEGER;if(n===Dr)return i.RG;if(n===al)return i.RG_INTEGER;if(n===ol)return i.RGBA_INTEGER;if(n===Ea||n===Ra||n===Ca||n===Ia)if(a===Qt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ea)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ca)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ea)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ra)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ca)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ia)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ll||n===cl||n===hl||n===ul)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ll)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ul)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fl||n===dl||n===pl||n===ml||n===gl||n===Pa||n===vl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===fl||n===dl)return a===Qt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===pl)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===ml)return s.COMPRESSED_R11_EAC;if(n===gl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Pa)return s.COMPRESSED_RG11_EAC;if(n===vl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xl||n===_l||n===yl||n===Ml||n===bl||n===Sl||n===wl||n===Tl||n===Al||n===El||n===Rl||n===Cl||n===Il||n===Pl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===xl)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_l)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yl)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ml)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bl)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sl)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wl)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tl)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Al)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===El)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rl)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cl)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Il)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pl)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ll||n===Dl||n===Nl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ll)return a===Qt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fl||n===Ul||n===La||n===zl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Fl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ul)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===La)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Jr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Qx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e1=`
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

}`,Hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new va(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rn({vertexShader:Qx,fragmentShader:e1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wh=class extends Ki{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,v=null,M=typeof XRWebGLBinding<"u",p=new Hh,g={},b=t.getContextAttributes(),N=null,C=null,I=[],T=[],m=new Ke,S=null,U=null,D=new Bn;D.viewport=new _t;let W=new Bn;W.viewport=new _t;let Z=[D,W],O=new jo,Y=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let Me=I[re];return Me===void 0&&(Me=new ws,I[re]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(re){let Me=I[re];return Me===void 0&&(Me=new ws,I[re]=Me),Me.getGripSpace()},this.getHand=function(re){let Me=I[re];return Me===void 0&&(Me=new ws,I[re]=Me),Me.getHandSpace()};function te(re){let Me=T.indexOf(re.inputSource);if(Me===-1)return;let q=I[Me];q!==void 0&&(q.update(re.inputSource,re.frame,c||a),q.dispatchEvent({type:re.type,data:re.inputSource}))}function G(){r.removeEventListener("select",te),r.removeEventListener("selectstart",te),r.removeEventListener("selectend",te),r.removeEventListener("squeeze",te),r.removeEventListener("squeezestart",te),r.removeEventListener("squeezeend",te),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",ce);for(let re=0;re<I.length;re++){let Me=T[re];Me!==null&&(T[re]=null,I[re].disconnect(Me))}Y=null,j=null,p.reset();for(let re in g)delete g[re];if(e.setRenderTarget(N),d=null,u=null,f=null,r=null,C=null,$e.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(m.width,m.height,!1),U!==null){let re=U.camera;re.fov=U.fov,re.zoom=U.zoom,re.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){s=re,n.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){o=re,n.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(re){c=re},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(re){if(r=re,r!==null){if(N=e.getRenderTarget(),r.addEventListener("select",te),r.addEventListener("selectstart",te),r.addEventListener("selectend",te),r.addEventListener("squeeze",te),r.addEventListener("squeezestart",te),r.addEventListener("squeezeend",te),r.addEventListener("end",G),r.addEventListener("inputsourceschange",ce),b.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(m),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,Le=null,_e=null;b.depth&&(_e=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=b.stencil?Qi:Ji,Le=b.stencil?Jr:di);let Ye={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(Ye),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),C=new yn(u.textureWidth,u.textureHeight,{format:Qn,type:jn,depthTexture:new zi(u.textureWidth,u.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let q={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,q),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),C=new yn(d.framebufferWidth,d.framebufferHeight,{format:Qn,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),$e.setContext(r),$e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ce(re){for(let Me=0;Me<re.removed.length;Me++){let q=re.removed[Me],Le=T.indexOf(q);Le>=0&&(T[Le]=null,I[Le].disconnect(q))}for(let Me=0;Me<re.added.length;Me++){let q=re.added[Me],Le=T.indexOf(q);if(Le===-1){for(let Ye=0;Ye<I.length;Ye++)if(Ye>=T.length){T.push(q),Le=Ye;break}else if(T[Ye]===null){T[Ye]=q,Le=Ye;break}if(Le===-1)break}let _e=I[Le];_e&&_e.connect(q)}}function $(re,Me){Me===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(Me.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(r===null)return;let Me=re.near,q=re.far;p.texture!==null&&(p.depthNear>0&&(Me=p.depthNear),p.depthFar>0&&(q=p.depthFar)),O.near=W.near=D.near=Me,O.far=W.far=D.far=q,(Y!==O.near||j!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),Y=O.near,j=O.far),O.layers.mask=re.layers.mask|6,D.layers.mask=O.layers.mask&-5,W.layers.mask=O.layers.mask&-3;let Le=re.parent,_e=O.cameras;$(O,Le);for(let Ye=0;Ye<_e.length;Ye++)$(_e[Ye],Le);O.projectionMatrix.copy(D.projectionMatrix),O.projectionMatrixInverse.copy(D.projectionMatrixInverse),U===null&&re.isPerspectiveCamera&&(U={camera:re,fov:re.fov,zoom:re.zoom}),ie(re,O,Le)};function ie(re,Me,q){q===null?re.matrix.copy(Me.matrixWorld):(re.matrix.copy(q.matrixWorld),re.matrix.invert(),re.matrix.multiply(Me.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(Me.projectionMatrix),re.projectionMatrixInverse.copy(Me.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=Hr*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(re){l=re,u!==null&&(u.fixedFoveation=re),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=re)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(re){return g[re]};let ve=null;function xe(re,Me){if(h=Me.getViewerPose(c||a),v=Me,h!==null){let q=h.views;d!==null&&(e.setRenderTargetFramebuffer(C,d.framebuffer),e.setRenderTarget(C));let Le=!1;q.length!==O.cameras.length&&(O.cameras.length=0,Le=!0);for(let Ge=0;Ge<q.length;Ge++){let yt=q[Ge],wt=null;if(d!==null)wt=d.getViewport(yt);else{let ht=f.getViewSubImage(u,yt);wt=ht.viewport,Ge===0&&(e.setRenderTargetTextures(C,ht.colorTexture,ht.depthStencilTexture),e.setRenderTarget(C))}let gt=Z[Ge];gt===void 0&&(gt=new Bn,gt.layers.enable(Ge),gt.viewport=new _t,Z[Ge]=gt),gt.matrix.fromArray(yt.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(yt.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(wt.x,wt.y,wt.width,wt.height),Ge===0&&(O.matrix.copy(gt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Le===!0&&O.cameras.push(gt)}let _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let Ge=f.getDepthInformation(q[0]);Ge&&Ge.isValid&&Ge.texture&&p.init(Ge,r.renderState)}if(_e&&_e.includes("camera-access")&&M){e.state.unbindTexture(),f=n.getBinding();for(let Ge=0;Ge<q.length;Ge++){let yt=q[Ge].camera;if(yt){let wt=g[yt];wt||(wt=new va,g[yt]=wt);let gt=f.getCameraImage(yt);wt.sourceTexture=gt}}}}for(let q=0;q<I.length;q++){let Le=T[q],_e=I[q];Le!==null&&_e!==void 0&&_e.update(Le,Me,c||a)}ve&&ve(re,Me),Me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Me}),v=null}let $e=new dd;$e.setAnimationLoop(xe),this.setAnimationLoop=function(re){ve=re},this.dispose=function(){}}},t1=new ot,Sd=new pt;Sd.set(-1,0,0,0,1,0,0,0,1);function n1(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Th(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function r(p,g,b,N,C){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(p,g):g.isMeshLambertMaterial?(s(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(p,g),f(p,g)):g.isMeshPhongMaterial?(s(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(p,g),u(p,g),g.isMeshPhysicalMaterial&&d(p,g,C)):g.isMeshMatcapMaterial?(s(p,g),v(p,g)):g.isMeshDepthMaterial?s(p,g):g.isMeshDistanceMaterial?(s(p,g),M(p,g)):g.isMeshNormalMaterial?s(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,b,N):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===kn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===kn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let b=e.get(g),N=b.envMap,C=b.envMapRotation;N&&(p.envMap.value=N,p.envMapRotation.value.setFromMatrix4(t1.makeRotationFromEuler(C)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Sd),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,b,N){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*b,p.scale.value=N*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,b){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===kn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,g){g.matcap&&(p.matcap.value=g.matcap)}function M(p,g){let b=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function i1(i,e,t,n){let r={},s={};function a(b,N){let C=N.program;n.uniformBlockBinding(b,C,r[b.id])}function o(b,N){let C=r[b.id];C===void 0&&(v(b),C=l(b),r[b.id]=C,b.addEventListener("dispose",p));let I=N.program;n.updateUBOMapping(b,I);let T=e.render.frame;s[b.id]!==T&&(c(b),s[b.id]=T)}function l(b){let N=i.createBuffer(),C=b.__size,I=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,N),i.bufferData(i.UNIFORM_BUFFER,C,I),i.bindBuffer(i.UNIFORM_BUFFER,null),N}function c(b){let N=r[b.id],C=b.uniforms,I=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,N);for(let T=0,m=C.length;T<m;T++){let S=C[T];if(Array.isArray(S))for(let U=0,D=S.length;U<D;U++)h(S[U],T,U,I);else h(S,T,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,N,C,I){if(u(b,N,C,I)===!0){let T=b.__offset,m=b.value;if(Array.isArray(m)){let S=0;for(let U=0;U<m.length;U++){let D=m[U],W=M(D,!0);f(D,b.__data,S),S+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else f(m,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,b.__data)}}function f(b,N,C){typeof b=="number"||typeof b=="boolean"?N[C]=b:b.isMatrix3?(N[C]=b.elements[0],N[C+1]=b.elements[1],N[C+2]=b.elements[2],N[C+3]=0,N[C+4]=b.elements[3],N[C+5]=b.elements[4],N[C+6]=b.elements[5],N[C+7]=0,N[C+8]=b.elements[6],N[C+9]=b.elements[7],N[C+10]=b.elements[8],N[C+11]=0):ArrayBuffer.isView(b)?N.set(b.subarray(0,N.length-C),C):b.toArray(N,C)}function u(b,N,C,I){let T=b.value,m=N+"_"+C;if(Array.isArray(T)){I[m]===void 0&&(I[m]=[]);let S=I[m],U=!1;for(let D=0;D<T.length;D++)d(T[D],S,D)===!0&&(U=!0);return U}return d(T,I,m)}function d(b,N,C){if(N[C]===void 0)return typeof b=="number"||typeof b=="boolean"?N[C]=b:ArrayBuffer.isView(b)?N[C]=b.slice():N[C]=b.clone(),!0;{let I=N[C];if(typeof b=="number"||typeof b=="boolean"){if(I!==b)return N[C]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(I.equals(b)===!1)return I.copy(b),!0}}return!1}function v(b){let N=b.uniforms,C=0,I=16;for(let m=0,S=N.length;m<S;m++){let U=Array.isArray(N[m])?N[m]:[N[m]];for(let D=0,W=U.length;D<W;D++){let Z=U[D],O=Array.isArray(Z.value)?Z.value:[Z.value],Y=Array.isArray(N[m])||Array.isArray(Z.value),j=C;for(let G=0,ce=O.length;G<ce;G++){let $=O[G],ie=M($,Y),ve=C%I,xe=ve%ie.boundary,$e=ve+xe;C+=xe,$e!==0&&I-$e<ie.storage&&(C+=I-$e),G===0&&(j=C),C+=ie.storage}let te=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new te((C-j)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=j}}let T=C%I;return T>0&&(C+=I-T),b.__size=C,b.__cache={},this}function M(b,N){let C={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(C.boundary=4,C.storage=4):b.isVector2?(C.boundary=8,C.storage=8):b.isVector3||b.isColor?(C.boundary=16,C.storage=12):b.isVector4?(C.boundary=16,C.storage=16):b.isMatrix3?(C.boundary=16,C.storage=48):b.isMatrix4?(C.boundary=16,C.storage=64):b.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(C.boundary=16,C.storage=b.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",b),N===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function p(b){let N=b.target;N.removeEventListener("dispose",p),i.deleteBuffer(r[N.id]),delete r[N.id],delete s[N.id]}function g(){for(let b in r)i.deleteBuffer(r[b]);r={},s={}}return{bind:a,update:o,dispose:g}}var r1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),er=null;function s1(){return er===null&&(er=new hi(r1,16,16,Dr,Vn),er.name="DFG_LUT",er.minFilter=gn,er.magFilter=gn,er.wrapS=Zi,er.wrapT=Zi,er.generateMipmaps=!1,er.needsUpdate=!0),er}var Hl=class{constructor(e={}){let{canvas:t=Uf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=jn}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let M=d,p=new Set([ol,al,sl]),g=new Set([jn,di,Is,Jr,nl,il]),b=new Uint32Array(4),N=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,T=null,m=[],S=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,W=!1,Z=null,O=null,Y=null,j=null;this._outputColorSpace=Tn;let te=0,G=0,ce=null,$=-1,ie=null,ve=new _t,xe=new _t,$e=null,re=new Oe(0),Me=0,q=t.width,Le=t.height,_e=1,Ye=null,qt=null,Ge=new _t(0,0,q,Le),yt=new _t(0,0,q,Le),wt=!1,gt=new Rr,ht=new Fo,mt=!1,Kt=!1,ft=new ot,ut=new F,vt=new _t,un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ze=!1;function Xt(){return ce===null?_e:1}let V=n;function Zt(_,B){return t.getContext(_,B)}let Mt,Lt,Se,$t,He,je,R,y,J,de,ue,Ae,Ee,w,L,Q,se,A,k,P,ae,pe,he;try{let _={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",ye,!1),V===null){let B="webgl2";if(V=Zt(B,_),V===null)throw Zt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ce()}catch(_){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),ct("WebGLRenderer: "+_.message),_}function Ce(){Mt=new gv(V),Mt.init(),ae=new jx(V,Mt),Lt=new sv(V,Mt,e,ae),Se=new Kx(V,Mt),Lt.reversedDepthBuffer&&u&&Se.buffers.depth.setReversed(!0),O=V.createFramebuffer(),Y=V.createFramebuffer(),j=V.createFramebuffer(),$t=new _v(V),He=new Ux,je=new $x(V,Mt,Se,He,Lt,ae,$t),R=new mv(D),y=new xm(V),pe=new iv(V,y),J=new vv(V,y,$t,pe),de=new Mv(V,J,y,pe,$t),A=new yv(V,Lt,je),L=new av(He),ue=new Fx(D,R,Mt,Lt,pe,L),Ae=new n1(D,He),Ee=new Ox,w=new Wx(Mt),se=new nv(D,R,Se,de,v,l),Q=new Jx(D,de,Lt),he=new i1(V,$t,Lt,Se),k=new rv(V,Mt,$t),P=new xv(V,Mt,$t),$t.programs=ue.programs,D.capabilities=Lt,D.extensions=Mt,D.properties=He,D.renderLists=Ee,D.shadowMap=Q,D.state=Se,D.info=$t}M!==jn&&(U=new Sv(M,t.width,t.height,o,r,s));let le=new Wh(D,V);this.xr=le,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let _=Mt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Mt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(_){_===void 0||_===_e||(_e=_,this.setSize(q,Le,!1))},this.getSize=function(_){return _.set(q,Le)},this.setSize=function(_,B,K=!0){if(le.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}q=_,Le=B,t.width=Math.floor(_*_e),t.height=Math.floor(B*_e),K===!0&&(t.style.width=_+"px",t.style.height=B+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,_,B)},this.getDrawingBufferSize=function(_){return _.set(q*_e,Le*_e).floor()},this.setDrawingBufferSize=function(_,B,K){q=_,Le=B,_e=K,t.width=Math.floor(_*K),t.height=Math.floor(B*K),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,_,B)},this.setEffects=function(_){if(M===jn){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let B=0;B<_.length;B++)if(_[B].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(ve)},this.getViewport=function(_){return _.copy(Ge)},this.setViewport=function(_,B,K,X){_.isVector4?Ge.set(_.x,_.y,_.z,_.w):Ge.set(_,B,K,X),Se.viewport(ve.copy(Ge).multiplyScalar(Xt()).round())},this.getScissor=function(_){return _.copy(yt)},this.setScissor=function(_,B,K,X){_.isVector4?yt.set(_.x,_.y,_.z,_.w):yt.set(_,B,K,X),Se.scissor(xe.copy(yt).multiplyScalar(Xt()).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(_){Se.setScissorTest(wt=_)},this.setOpaqueSort=function(_){Ye=_},this.setTransparentSort=function(_){qt=_},this.getClearColor=function(_){return _.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor(...arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha(...arguments)},this.clear=function(_=!0,B=!0,K=!0){let X=0;if(_){let H=!1;if(ce!==null){let Te=ce.texture.format;H=p.has(Te)}if(H){let Te=ce.texture.type,Ne=g.has(Te),Re=se.getClearColor(),Pe=se.getClearAlpha(),qe=Re.r,rt=Re.g,Dt=Re.b;Ne?(b[0]=qe,b[1]=rt,b[2]=Dt,b[3]=Pe,V.clearBufferuiv(V.COLOR,0,b)):(N[0]=qe,N[1]=rt,N[2]=Dt,N[3]=Pe,V.clearBufferiv(V.COLOR,0,N))}else X|=V.COLOR_BUFFER_BIT}B&&(X|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(X|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&V.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),Z=_},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),U!==null&&U.dispose(),se.dispose(),Ee.dispose(),w.dispose(),je.dispose(),He.dispose(),R.dispose(),de.dispose(),J.dispose(),pe.dispose(),he.dispose(),ue.dispose(),le.dispose(),le.removeEventListener("sessionstart",vi),le.removeEventListener("sessionend",Hs),Ri.stop()};function Fe(_){_.preventDefault(),Mh("WebGLRenderer: Context Lost."),W=!0}function me(){Mh("WebGLRenderer: Context Restored."),W=!1;let _=$t.autoReset,B=Q.enabled,K=Q.autoUpdate,X=Q.needsUpdate,H=Q.type;Ce(),$t.autoReset=_,Q.enabled=B,Q.autoUpdate=K,Q.needsUpdate=X,Q.type=H}function ye(_){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Xe(_){let B=_.target;B.removeEventListener("dispose",Xe),Ht(B)}function Ht(_){Tt(_),He.remove(_)}function Tt(_){let B=He.get(_).programs;B!==void 0&&(B.forEach(function(K){ue.releaseProgram(K)}),(_.isShaderMaterial||_.isNodeMaterial)&&ue.releaseShaderCache(_))}this.renderBufferDirect=function(_,B,K,X,H,Te){B===null&&(B=un);let Ne=H.isMesh&&H.matrixWorld.determinantAffine()<0,Re=oe(_,B,K,X,H);Se.setMaterial(X,Ne);let Pe=K.index,qe=1;if(X.wireframe===!0){if(Pe=J.getWireframeAttribute(K),Pe===void 0)return;qe=2}let rt=K.drawRange,Dt=K.attributes.position,We=rt.start*qe,we=(rt.start+rt.count)*qe;Te!==null&&(We=Math.max(We,Te.start*qe),we=Math.min(we,(Te.start+Te.count)*qe)),Pe!==null?(We=Math.max(We,0),we=Math.min(we,Pe.count)):Dt!=null&&(We=Math.max(We,0),we=Math.min(we,Dt.count));let en=we-We;if(en<0||en===1/0)return;pe.setup(H,X,Re,K,Pe);let dt,Ft=k;if(Pe!==null&&(dt=y.get(Pe),Ft=P,Ft.setIndex(dt)),H.isMesh)X.wireframe===!0?(Se.setLineWidth(X.wireframeLinewidth*Xt()),Ft.setMode(V.LINES)):Ft.setMode(V.TRIANGLES);else if(H.isLine){let _n=X.linewidth;_n===void 0&&(_n=1),Se.setLineWidth(_n*Xt()),H.isLineSegments?Ft.setMode(V.LINES):H.isLineLoop?Ft.setMode(V.LINE_LOOP):Ft.setMode(V.LINE_STRIP)}else H.isPoints?Ft.setMode(V.POINTS):H.isSprite&&Ft.setMode(V.TRIANGLES);if(H.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))Ft.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let _n=H._multiDrawStarts,ke=H._multiDrawCounts,xt=H._multiDrawCount,Bt=Pe?y.get(Pe).bytesPerElement:1,_i=He.get(X).currentProgram.getUniforms();for(let Nn=0;Nn<xt;Nn++)_i.setValue(V,"_gl_DrawID",Nn),Ft.render(_n[Nn]/Bt,ke[Nn])}else if(H.isInstancedMesh)Ft.renderInstances(We,en,H.count);else if(K.isInstancedBufferGeometry){let _n=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ke=Math.min(K.instanceCount,_n);Ft.renderInstances(We,en,ke)}else Ft.render(We,en)};function _r(_,B,K,X){Z!==null&&_.isNodeMaterial&&Z.setObject(X,_),mt===!0&&L.setState(_,K,!1),_.transparent===!0&&_.side===En&&_.forceSinglePass===!1?(_.side=kn,_.needsUpdate=!0,yr(_,B,X),_.side=ji,_.needsUpdate=!0,yr(_,B,X),_.side=En):yr(_,B,X)}this.compile=function(_,B,K=null){K===null&&(K=_),Z!==null&&Z.renderStart(_,B,K),T=w.get(K),T.init(B),S.push(T),K.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),_!==K&&_.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),T.setupLights(),Z!==null&&Z.updateLights(T.state.lightsArray),Kt=this.localClippingEnabled,mt=L.init(this.clippingPlanes,Kt),mt===!0&&L.setGlobalState(this.clippingPlanes,B),Z!==null&&Q.render(T.state.shadowsArray,K,B);let X=new Set;return _.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let Te=H.material;if(Te)if(Array.isArray(Te))for(let Ne=0;Ne<Te.length;Ne++){let Re=Te[Ne];_r(Re,K,B,H),X.add(Re)}else _r(Te,K,B,H),X.add(Te)}),T=S.pop(),Z!==null&&Z.renderEnd(),X},this.compileAsync=function(_,B,K=null){let X=this.compile(_,B,K);return new Promise(H=>{function Te(){if(X.forEach(function(Ne){let Pe=He.get(Ne).currentProgram;(Pe===void 0||Pe.isReady())&&X.delete(Ne)}),X.size===0){H(_);return}setTimeout(Te,10)}Mt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Gs=null;function fu(_){Gs&&Gs(_)}function vi(){Ri.stop()}function Hs(){Ri.start()}let Ri=new dd;Ri.setAnimationLoop(fu),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(_){Gs=_,le.setAnimationLoop(_),_===null?Ri.stop():Ri.start()},le.addEventListener("sessionstart",vi),le.addEventListener("sessionend",Hs),this.render=function(_,B){if(B!==void 0&&B.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;Z!==null&&Z.renderStart(_,B);let K=le.enabled===!0&&le.isPresenting===!0,X=U!==null&&(ce===null||K)&&U.begin(D,ce);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(B),B=le.getCamera()),_.isScene===!0&&_.onBeforeRender(D,_,B,ce),T=w.get(_,S.length),T.init(B),T.state.textureUnits=je.getTextureUnits(),S.push(T),ft.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ht.setFromArrayCamera(B):gt.setFromProjectionMatrix(ft,Si,B.reversedDepth),Kt=this.localClippingEnabled,mt=L.init(this.clippingPlanes,Kt),I=Ee.get(_,m.length),I.init(),m.push(I),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let Ne=D.xr.getDepthSensingMesh();Ne!==null&&Hi(Ne,B,-1/0,D.sortObjects)}Hi(_,B,0,D.sortObjects),I.finish(),Z!==null&&Z.updateLights(T.state.lightsArray),D.sortObjects===!0&&I.sort(Ye,qt),Ze=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Ze&&se.addToRenderList(I,_),this.info.autoReset===!0&&this.info.reset(),mt===!0&&L.beginShadows();let H=T.state.shadowsArray;if(Q.render(H,_,B),mt===!0&&L.endShadows(),(X&&U.hasRenderPass())===!1){let Ne=I.opaque,Re=I.transmissive;if(T.setupLights(),B.isArrayCamera){let Pe=B.cameras;if(Re.length>0)for(let qe=0,rt=Pe.length;qe<rt;qe++){let Dt=Pe[qe];cc(Ne,Re,_,Dt)}Ze&&se.render(_);for(let qe=0,rt=Pe.length;qe<rt;qe++){let Dt=Pe[qe];Mn(I,_,Dt,Dt.viewport)}}else Re.length>0&&cc(Ne,Re,_,B),Ze&&se.render(_),Mn(I,_,B)}ce!==null&&G===0&&(je.updateMultisampleRenderTarget(ce),je.updateRenderTargetMipmap(ce)),X&&U.end(D),_.isScene===!0&&_.onAfterRender(D,_,B),pe.resetDefaultState(),$=-1,ie=null,S.pop(),S.length>0?(T=S[S.length-1],je.setTextureUnits(T.state.textureUnits),mt===!0&&L.setGlobalState(D.clippingPlanes,T.state.camera)):T=null,m.pop(),m.length>0?I=m[m.length-1]:I=null,Z!==null&&Z.renderEnd()};function Hi(_,B,K,X){if(_.visible===!1)return;if(_.layers.test(B.layers)){if(_.isGroup)K=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(B);else if(_.isLight)T.pushLight(_),_.castShadow&&T.pushShadow(_);else if(_.isSprite){let Ne=B.isArrayCamera?ht:gt;if(!_.frustumCulled||_.intersectsFrustum(Ne)){X&&vt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(ft);let Re=de.update(_),Pe=_.material;Pe.visible&&I.push(_,Re,Pe,K,vt.z,null,B)}}else if(_.isMesh||_.isLine||_.isPoints){let Ne=B.isArrayCamera?ht:gt;if(!_.frustumCulled||_.intersectsFrustum(Ne)){let Re=de.update(_),Pe=_.material;if(X&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),vt.copy(_.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),vt.copy(Re.boundingSphere.center)),vt.applyMatrix4(_.matrixWorld).applyMatrix4(ft)),Array.isArray(Pe)){let qe=Re.groups;for(let rt=0,Dt=qe.length;rt<Dt;rt++){let We=qe[rt],we=Pe[We.materialIndex];we&&we.visible&&I.push(_,Re,we,K,vt.z,We,B)}}else Pe.visible&&I.push(_,Re,Pe,K,vt.z,null,B)}}}let Te=_.children;for(let Ne=0,Re=Te.length;Ne<Re;Ne++)Hi(Te[Ne],B,K,X)}function Mn(_,B,K,X){let{opaque:H,transmissive:Te,transparent:Ne}=_;T.setupLightsView(K),mt===!0&&L.setGlobalState(D.clippingPlanes,K),X&&Se.viewport(ve.copy(X)),H.length>0&&xi(H,B,K),Te.length>0&&xi(Te,B,K),Ne.length>0&&xi(Ne,B,K),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function cc(_,B,K,X){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[X.id]===void 0){let We=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[X.id]=new yn(1,1,{generateMipmaps:!0,type:We?Vn:jn,minFilter:fi,samples:Math.max(4,Lt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ot.workingColorSpace})}let Te=T.state.transmissionRenderTarget[X.id],Ne=X.viewport||ve;Te.setSize(Ne.z*D.transmissionResolutionScale,Ne.w*D.transmissionResolutionScale);let Re=D.getRenderTarget(),Pe=D.getActiveCubeFace(),qe=D.getActiveMipmapLevel();D.setRenderTarget(Te),D.getClearColor(re),Me=D.getClearAlpha(),Me<1&&D.setClearColor(16777215,.5),D.clear(),Ze&&se.render(K);let rt=D.toneMapping;D.toneMapping=Ei;let Dt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),T.setupLightsView(X),mt===!0&&L.setGlobalState(D.clippingPlanes,X),xi(_,K,X),je.updateMultisampleRenderTarget(Te),je.updateRenderTargetMipmap(Te),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let we=0,en=B.length;we<en;we++){let dt=B[we],{object:Ft,geometry:_n,material:ke,group:xt}=dt;if(ke.side===En&&Ft.layers.test(X.layers)){let Bt=ke.side;ke.side=kn,ke.needsUpdate=!0,ei(Ft,K,X,_n,ke,xt),ke.side=Bt,ke.needsUpdate=!0,We=!0}}We===!0&&(je.updateMultisampleRenderTarget(Te),je.updateRenderTargetMipmap(Te))}D.setRenderTarget(Re,Pe,qe),D.setClearColor(re,Me),Dt!==void 0&&(X.viewport=Dt),D.toneMapping=rt}function xi(_,B,K){let X=B.isScene===!0?B.overrideMaterial:null;for(let H=0,Te=_.length;H<Te;H++){let Ne=_[H],{object:Re,geometry:Pe,group:qe}=Ne,rt=Ne.material;rt.allowOverride===!0&&X!==null&&(rt=X),Re.layers.test(K.layers)&&ei(Re,B,K,Pe,rt,qe)}}function ei(_,B,K,X,H,Te){Z!==null&&H.isNodeMaterial&&Z.setObject(_,H),_.onBeforeRender(D,B,K,X,H,Te),_.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),H.onBeforeRender(D,B,K,X,_,Te),H.transparent===!0&&H.side===En&&H.forceSinglePass===!1?(H.side=kn,H.needsUpdate=!0,D.renderBufferDirect(K,B,X,H,_,Te),H.side=ji,H.needsUpdate=!0,D.renderBufferDirect(K,B,X,H,_,Te),H.side=En):D.renderBufferDirect(K,B,X,H,_,Te),_.onAfterRender(D,B,K,X,H,Te)}function Ws(_){let B=0;for(let K of _)K.texture!==null&&B++;return B}function yr(_,B,K){B.isScene!==!0&&(B=un);let X=He.get(_),H=T.state.lights,Te=T.state.shadowsArray,Ne=H.state.version,Re=ue.getParameters(_,H.state,Te,B,K,T.state.lightProbeGridArray),Pe=ue.getProgramCacheKey(Re),qe=X.programs;X.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;let rt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;X.envMap=R.get(_.envMap||X.environment,rt),X.envMapRotation=X.environment!==null&&_.envMap===null?B.environmentRotation:_.envMapRotation,qe===void 0&&(_.addEventListener("dispose",Xe),qe=new Map,X.programs=qe,X.programVariants=new Map);let Dt=qe.get(Pe);if(Dt!==void 0){if(X.currentProgram===Dt&&X.lightsStateVersion===Ne)return ir(_,Re),Dt}else Re.uniforms=ue.getUniforms(_),Z!==null&&_.isNodeMaterial&&Z.build(_,K,Re),_.onBeforeCompile(Re,D),Dt=ue.acquireProgram(Re,Pe),qe.set(Pe,Dt),X.uniforms=Re.uniforms;let We=X.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(We.clippingPlanes=L.uniform),ir(_,Re),X.needsLights=bt(_),X.lightsStateVersion=Ne,X.needsLights&&(We.ambientLightColor.value=H.state.ambient,We.sunLights.value=H.state.sun,We.sunLightShadows.value=H.state.sunShadow,We.directionalLights.value=H.state.directional,We.directionalLightShadows.value=H.state.directionalShadow,We.spotLights.value=H.state.spot,We.spotLightShadows.value=H.state.spotShadow,We.rectAreaLights.value=H.state.rectArea,We.ltc_1.value=H.state.rectAreaLTC1,We.ltc_2.value=H.state.rectAreaLTC2,We.pointLights.value=H.state.point,We.pointLightShadows.value=H.state.pointShadow,We.hemisphereLights.value=H.state.hemi,We.sunShadowMatrix.value=H.state.sunShadowMatrix,We.sunShadowCascade.value=H.state.sunShadowCascade,We.directionalShadowMatrix.value=H.state.directionalShadowMatrix,We.spotLightMatrix.value=H.state.spotLightMatrix,We.spotLightMap.value=H.state.spotLightMap,We.pointShadowMatrix.value=H.state.pointShadowMatrix),X.numLightProbeGrids=Ws(T.state.lightProbeGridArray),X.currentProgram=Dt,X.uniformsList=null,Dt}function qs(_,B,K,X,H){let Te=He.get(_),Ne=Te.currentProgram.id+","+X+","+H,Re=Te.programVariants.get(Ne);return Re===void 0?(Re=yr(_,B,K),Te.programVariants.set(Ne,Re)):(Te.currentProgram=Re,Te.uniformsList=null,Te.outputColorSpace=X,Te.toneMapping=H),Re}function hc(_){if(_.uniformsList===null){let B=_.currentProgram.getUniforms();_.uniformsList=Ls.seqWithValue(B.seq,_.uniforms)}return _.uniformsList}function ir(_,B){let K=He.get(_);K.outputColorSpace=B.outputColorSpace,K.batching=B.batching,K.batchingColor=B.batchingColor,K.instancing=B.instancing,K.instancingColor=B.instancingColor,K.instancingMorph=B.instancingMorph,K.skinning=B.skinning,K.morphTargets=B.morphTargets,K.morphNormals=B.morphNormals,K.morphColors=B.morphColors,K.morphTargetsCount=B.morphTargetsCount,K.numClippingPlanes=B.numClippingPlanes,K.numIntersection=B.numClipIntersection,K.vertexAlphas=B.vertexAlphas,K.vertexTangents=B.vertexTangents,K.toneMapping=B.toneMapping}function oe(_,B,K,X,H){B.isScene!==!0&&(B=un),je.resetTextureUnits();let Te=B.fog,Ne=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,Re=ce===null?D.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Ot.workingColorSpace,Pe=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,qe=R.get(X.envMap||Ne,Pe),rt=X.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Dt=!!K.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),We=!!K.morphAttributes.position,we=!!K.morphAttributes.normal,en=!!K.morphAttributes.color,dt=Ei;X.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(dt=D.toneMapping);let Ft=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,_n=Ft!==void 0?Ft.length:0,ke=He.get(X),xt=T.state.lights;if(mt===!0&&(Kt===!0||_!==ie)){let tn=_===ie&&X.id===$;L.setState(X,_,tn)}let Bt=!1,_i=!1;X.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==xt.state.version||H.isBatchedMesh&&ke.batching===!1||!H.isBatchedMesh&&ke.batching===!0||H.isBatchedMesh&&ke.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&ke.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&ke.instancing===!1||!H.isInstancedMesh&&ke.instancing===!0||H.isSkinnedMesh&&ke.skinning===!1||!H.isSkinnedMesh&&ke.skinning===!0||H.isInstancedMesh&&ke.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&ke.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&ke.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&ke.instancingMorph===!1&&H.morphTexture!==null||ke.envMap!==qe||X.fog===!0&&ke.fog!==Te||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==L.numPlanes||ke.numIntersection!==L.numIntersection)||ke.vertexAlphas!==rt||ke.vertexTangents!==Dt||ke.morphTargets!==We||ke.morphNormals!==we||ke.morphColors!==en||ke.morphTargetsCount!==_n||ke.numLightProbeGrids!==Ws(T.state.lightProbeGridArray)?Bt=!0:(ke.outputColorSpace!==Re||ke.toneMapping!==dt)&&(_i=!0):(Bt=!0,ke.__version=X.version);let Nn=ke.currentProgram;(Bt===!0||_i===!0)&&(Nn=_i===!0?qs(X,B,H,Re,dt):yr(X,B,H),Z&&X.isNodeMaterial&&Z.onUpdateProgram(X,Nn,ke));let Mr=!1,ti=!1,rr=!1,Ut=Nn.getUniforms(),Yt=ke.uniforms;if(Se.useProgram(Nn.program)&&(Mr=!0,ti=!0,rr=!0),X.id!==$&&($=X.id,ti=!0),Mr||ie!==_){Se.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),Ut.setValue(V,"projectionMatrix",_.projectionMatrix),Ut.setValue(V,"viewMatrix",_.matrixWorldInverse);let bn=Ut.map.cameraPosition;bn!==void 0&&bn.setValue(V,ut.setFromMatrixPosition(_.matrixWorld)),Lt.logarithmicDepthBuffer&&Ut.setValue(V,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ut.setValue(V,"isOrthographic",_.isOrthographicCamera===!0),ie!==_&&(ie=_,ti=!0,rr=!0)}if(ke.needsLights&&(xt.state.sunShadowMap.length>0&&Ut.setValue(V,"sunShadowMap",xt.state.sunShadowMap,je),xt.state.directionalShadowMap.length>0&&Ut.setValue(V,"directionalShadowMap",xt.state.directionalShadowMap,je),xt.state.spotShadowMap.length>0&&Ut.setValue(V,"spotShadowMap",xt.state.spotShadowMap,je),xt.state.pointShadowMap.length>0&&Ut.setValue(V,"pointShadowMap",xt.state.pointShadowMap,je)),H.isSkinnedMesh){Ut.setOptional(V,H,"bindMatrix"),Ut.setOptional(V,H,"bindMatrixInverse");let tn=H.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Ut.setValue(V,"boneTexture",tn.boneTexture,je))}H.isBatchedMesh&&(Ut.setOptional(V,H,"batchingTexture"),Ut.setValue(V,"batchingTexture",H._matricesTexture,je),Ut.setOptional(V,H,"batchingIdTexture"),Ut.setValue(V,"batchingIdTexture",H._indirectTexture,je),Ut.setOptional(V,H,"batchingColorTexture"),H._colorsTexture!==null&&Ut.setValue(V,"batchingColorTexture",H._colorsTexture,je));let ni=K.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&A.update(H,K,Nn),(ti||ke.receiveShadow!==H.receiveShadow)&&(ke.receiveShadow=H.receiveShadow,Ut.setValue(V,"receiveShadow",H.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(Yt.envMapIntensity.value=B.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=s1()),ti){if(Ut.setValue(V,"toneMappingExposure",D.toneMappingExposure),ke.needsLights&&Xs(Yt,rr),Te&&X.fog===!0&&Ae.refreshFogUniforms(Yt,Te),Ae.refreshMaterialUniforms(Yt,X,_e,Le,T.state.transmissionRenderTarget[_.id]),ke.needsLights&&ke.numLightProbeGrids>0){let tn=C,bn=0;for(let ii of T.state.lightProbeGridArray)ii.texture!==null&&(tn.textures[bn]=ii.texture,tn.min[bn]=ii.boundingBox.min,tn.max[bn]=ii.boundingBox.max,tn.resolution[bn]=ii.resolution,tn.intensity[bn]=ii.intensity,bn++);for(let ii in tn)tn[ii].length=bn;Yt.probesSH.value=tn.textures,Yt.probesMin.value=tn.min,Yt.probesMax.value=tn.max,Yt.probesResolution.value=tn.resolution,Yt.probesIntensity.value=tn.intensity}Ls.upload(V,hc(ke),Yt,je)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ls.upload(V,hc(ke),Yt,je),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ut.setValue(V,"center",H.center),Ut.setValue(V,"modelViewMatrix",H.modelViewMatrix),Ut.setValue(V,"normalMatrix",H.normalMatrix),Ut.setValue(V,"modelMatrix",H.matrixWorld),X.uniformsGroups!==void 0){let tn=X.uniformsGroups;for(let bn=0,ii=tn.length;bn<ii;bn++){let Ys=tn[bn];he.update(Ys,Nn),he.bind(Ys,Nn)}}return Nn}function Xs(_,B){_.ambientLightColor.needsUpdate=B,_.sunLights.needsUpdate=B,_.sunLightShadows.needsUpdate=B,_.directionalLights.needsUpdate=B,_.directionalLightShadows.needsUpdate=B,_.pointLights.needsUpdate=B,_.pointLightShadows.needsUpdate=B,_.spotLights.needsUpdate=B,_.spotLightShadows.needsUpdate=B,_.rectAreaLights.needsUpdate=B,_.hemisphereLights.needsUpdate=B}function bt(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(_,B,K){let X=He.get(_);X.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),He.get(_.texture).__webglTexture=B,He.get(_.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:K,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,B){let K=He.get(_);K.__webglFramebuffer=B,K.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(_,B=0,K=0){ce=_,te=B,G=K;let X=null,H=!1,Te=!1;if(_){let Re=He.get(_);if(Re.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(V.FRAMEBUFFER,Re.__webglFramebuffer),ve.copy(_.viewport),xe.copy(_.scissor),$e=_.scissorTest,Se.viewport(ve),Se.scissor(xe),Se.setScissorTest($e),$=-1;return}else if(Re.__webglFramebuffer===void 0)je.setupRenderTarget(_);else if(Re.__hasExternalTextures)je.rebindTextures(_,He.get(_.texture).__webglTexture,He.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let rt=_.depthTexture;if(Re.__boundDepthTexture!==rt){if(rt!==null&&He.has(rt)&&(_.width!==rt.image.width||_.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(_)}}let Pe=_.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Te=!0);let qe=He.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(qe[B])?X=qe[B][K]:X=qe[B],H=!0):_.samples>0&&je.useMultisampledRTT(_)===!1?X=He.get(_).__webglMultisampledFramebuffer:Array.isArray(qe)?X=qe[K]:X=qe,ve.copy(_.viewport),xe.copy(_.scissor),$e=_.scissorTest}else ve.copy(Ge).multiplyScalar(_e).round(),xe.copy(yt).multiplyScalar(_e).round(),$e=wt;if(K!==0&&(X=O),Se.bindFramebuffer(V.FRAMEBUFFER,X)&&Se.drawBuffers(_,X),Se.viewport(ve),Se.scissor(xe),Se.setScissorTest($e),H){let Re=He.get(_.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+B,Re.__webglTexture,K)}else if(Te){let Re=B;for(let Pe=0;Pe<_.textures.length;Pe++){let qe=He.get(_.textures[Pe]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Pe,qe.__webglTexture,K,Re)}}else if(_!==null&&K!==0){let Re=He.get(_.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Re.__webglTexture,K)}$=-1};function Qe(_){let B=He.get(_);return(B.__readFormat!==_.format||B.__readType!==_.type)&&(B.__readFormat=_.format,B.__readType=_.type,B.__formatReadable=Lt.textureFormatReadable(_.format),B.__typeReadable=Lt.textureTypeReadable(_.type)),B}this.readRenderTargetPixels=function(_,B,K,X,H,Te,Ne,Re=0){if(!(_&&_.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=He.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Ne!==void 0&&(Pe=Pe[Ne]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe){let qe=Se.getBoundFramebuffer(V.READ_FRAMEBUFFER);Se.bindFramebuffer(V.READ_FRAMEBUFFER,Pe);try{let rt=_.textures[Re],Dt=rt.format,We=rt.type;_.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Re);let we=Qe(rt);if(we.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=_.width-X&&K>=0&&K<=_.height-H&&V.readPixels(B,K,X,H,ae.convert(Dt),ae.convert(We),Te)}finally{Se.bindFramebuffer(V.READ_FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(_,B,K,X,H,Te,Ne,Re=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=He.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Ne!==void 0&&(Pe=Pe[Ne]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe)if(B>=0&&B<=_.width-X&&K>=0&&K<=_.height-H){let qe=Se.getBoundFramebuffer(V.READ_FRAMEBUFFER);Se.bindFramebuffer(V.READ_FRAMEBUFFER,Pe);let rt=_.textures[Re],Dt=rt.format,We=rt.type;_.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Re);let we=Qe(rt);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let en=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,en),V.bufferData(V.PIXEL_PACK_BUFFER,Te.byteLength,V.STREAM_READ),V.readPixels(B,K,X,H,ae.convert(Dt),ae.convert(We),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),Se.bindFramebuffer(V.READ_FRAMEBUFFER,qe);let dt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Of(V,dt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,en),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Te),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(en),V.deleteSync(dt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,B=null,K=0){let X=Math.pow(2,-K),H=Math.floor(_.image.width*X),Te=Math.floor(_.image.height*X),Ne=B!==null?B.x:0,Re=B!==null?B.y:0;je.setTexture2D(_,0),Se.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,K,0,0,Ne,Re,H,Te),Se.unbindTexture()},this.copyTextureToTexture=function(_,B,K=null,X=null,H=0,Te=0){let Ne,Re,Pe,qe,rt,Dt,We,we,en,dt=_.isCompressedTexture?_.mipmaps[Te]:_.image;if(K!==null)Ne=K.max.x-K.min.x,Re=K.max.y-K.min.y,Pe=K.isBox3?K.max.z-K.min.z:1,qe=K.min.x,rt=K.min.y,Dt=K.isBox3?K.min.z:0;else{let Ut=Math.pow(2,-H);Ne=Math.floor(_.width*Ut),Re=Math.floor(_.height*Ut),_.isDataArrayTexture?Pe=dt.depth:_.isData3DTexture?Pe=Math.floor(dt.depth*Ut):Pe=1,qe=0,rt=0,Dt=0}X!==null?(We=X.x,we=X.y,en=X.z):(We=0,we=0,en=0);let Ft=ae.convert(B.format),_n=ae.convert(B.type),ke;B.isData3DTexture?(je.setTexture3D(B,0),ke=V.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(je.setTexture2DArray(B,0),ke=V.TEXTURE_2D_ARRAY):(je.setTexture2D(B,0),ke=V.TEXTURE_2D),Se.activeTexture(V.TEXTURE0),Se.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,B.flipY),Se.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Se.pixelStorei(V.UNPACK_ALIGNMENT,B.unpackAlignment);let xt=Se.getParameter(V.UNPACK_ROW_LENGTH),Bt=Se.getParameter(V.UNPACK_IMAGE_HEIGHT),_i=Se.getParameter(V.UNPACK_SKIP_PIXELS),Nn=Se.getParameter(V.UNPACK_SKIP_ROWS),Mr=Se.getParameter(V.UNPACK_SKIP_IMAGES);Se.pixelStorei(V.UNPACK_ROW_LENGTH,dt.width),Se.pixelStorei(V.UNPACK_IMAGE_HEIGHT,dt.height),Se.pixelStorei(V.UNPACK_SKIP_PIXELS,qe),Se.pixelStorei(V.UNPACK_SKIP_ROWS,rt),Se.pixelStorei(V.UNPACK_SKIP_IMAGES,Dt);let ti=_.isDataArrayTexture||_.isData3DTexture,rr=B.isDataArrayTexture||B.isData3DTexture;if(_.isDepthTexture){let Ut=He.get(_),Yt=He.get(B),ni=He.get(Ut.__renderTarget),tn=He.get(Yt.__renderTarget);Se.bindFramebuffer(V.READ_FRAMEBUFFER,ni.__webglFramebuffer),Se.bindFramebuffer(V.DRAW_FRAMEBUFFER,tn.__webglFramebuffer);for(let bn=0;bn<Pe;bn++)ti&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,He.get(_).__webglTexture,H,Dt+bn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,He.get(B).__webglTexture,Te,en+bn)),V.blitFramebuffer(qe,rt,qe+Ne,rt+Re,We,we,We+Ne,we+Re,V.DEPTH_BUFFER_BIT,V.NEAREST);Se.bindFramebuffer(V.READ_FRAMEBUFFER,null),Se.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(H!==0||_.isRenderTargetTexture||He.has(_)){let Ut=He.get(_),Yt=He.get(B);Se.bindFramebuffer(V.READ_FRAMEBUFFER,Y),Se.bindFramebuffer(V.DRAW_FRAMEBUFFER,j);for(let ni=0;ni<Pe;ni++)ti?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ut.__webglTexture,H,Dt+ni):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ut.__webglTexture,H),rr?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Yt.__webglTexture,Te,en+ni):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Yt.__webglTexture,Te),H!==0?V.blitFramebuffer(qe,rt,qe+Ne,rt+Re,We,we,We+Ne,we+Re,V.COLOR_BUFFER_BIT,V.NEAREST):rr?V.copyTexSubImage3D(ke,Te,We,we,en+ni,qe,rt,Ne,Re):V.copyTexSubImage2D(ke,Te,We,we,qe,rt,Ne,Re);Se.bindFramebuffer(V.READ_FRAMEBUFFER,null),Se.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else rr?_.isDataTexture||_.isData3DTexture?V.texSubImage3D(ke,Te,We,we,en,Ne,Re,Pe,Ft,_n,dt.data):B.isCompressedArrayTexture?V.compressedTexSubImage3D(ke,Te,We,we,en,dt.width,dt.height,Pe,Ft,dt.data):V.texSubImage3D(ke,Te,We,we,en,Ne,Re,Pe,Ft,_n,dt):_.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Te,We,we,Ne,Re,Ft,_n,dt.data):_.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Te,We,we,dt.width,dt.height,Ft,dt.data):V.texSubImage2D(V.TEXTURE_2D,Te,We,we,Ne,Re,Ft,_n,dt);Se.pixelStorei(V.UNPACK_ROW_LENGTH,xt),Se.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Bt),Se.pixelStorei(V.UNPACK_SKIP_PIXELS,_i),Se.pixelStorei(V.UNPACK_SKIP_ROWS,Nn),Se.pixelStorei(V.UNPACK_SKIP_IMAGES,Mr),Te===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&V.generateMipmap(ke),Se.unbindTexture()},this.initRenderTarget=function(_){He.get(_).__webglFramebuffer===void 0&&je.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?je.setTextureCube(_,0):_.isData3DTexture?je.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?je.setTexture2DArray(_,0):je.setTexture2D(_,0),Se.unbindTexture()},this.resetState=function(){te=0,G=0,ce=null,Se.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ot._getUnpackColorSpace()}};var pi=Uint8Array,zs=Uint16Array,a1=Int32Array,wd=new pi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Td=new pi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),o1=new pi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ad=function(i,e){for(var t=new zs(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new a1(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},Ed=Ad(wd,2),Rd=Ed.b,l1=Ed.r;Rd[28]=258,l1[258]=28;var Cd=Ad(Td,0),c1=Cd.b,Sb=Cd.r,Yh=new zs(32768);for(Jt=0;Jt<32768;++Jt)xr=(Jt&43690)>>1|(Jt&21845)<<1,xr=(xr&52428)>>2|(xr&13107)<<2,xr=(xr&61680)>>4|(xr&3855)<<4,Yh[Jt]=((xr&65280)>>8|(xr&255)<<8)>>1;var xr,Jt,Ua=(function(i,e,t){for(var n=i.length,r=0,s=new zs(e);r<n;++r)i[r]&&++s[i[r]-1];var a=new zs(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new zs(1<<e);var l=15-e;for(r=0;r<n;++r)if(i[r])for(var c=r<<4|i[r],h=e-i[r],f=a[i[r]-1]++<<h,u=f|(1<<h)-1;f<=u;++f)o[Yh[f]>>l]=c}else for(o=new zs(n),r=0;r<n;++r)i[r]&&(o[r]=Yh[a[i[r]-1]++]>>15-i[r]);return o}),za=new pi(288);for(Jt=0;Jt<144;++Jt)za[Jt]=8;var Jt;for(Jt=144;Jt<256;++Jt)za[Jt]=9;var Jt;for(Jt=256;Jt<280;++Jt)za[Jt]=7;var Jt;for(Jt=280;Jt<288;++Jt)za[Jt]=8;var Jt,Id=new pi(32);for(Jt=0;Jt<32;++Jt)Id[Jt]=5;var Jt;var h1=Ua(za,9,1);var u1=Ua(Id,5,1),qh=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},Bi=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Xh=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},f1=function(i){return(i+7)/8|0},d1=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new pi(i.subarray(e,t))};var p1=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],ki=function(i,e,t){var n=new Error(e||p1[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,ki),!t)throw n;return n},m1=function(i,e,t,n){var r=i.length,s=n?n.length:0,a=r*8,o=!t,l=e.i,c=o||l!=2,h=e.f||0,f=e.p||0,u=e.b||0,d=e.l,v=e.d,M=e.m,p=e.n;if(!r||h&&!d)return o?new pi(0):t.subarray(0,e.b||0);o&&(t=new pi(r*3));var g=function(Ge){var yt=t.length;if(Ge>yt){var wt=new pi(Math.max(yt*2,Ge));wt.set(t),t=wt}};do{if(!d){h=Bi(i,f,1);var b=Bi(i,f+1,3);if(f+=3,b)if(b==1)d=h1,v=u1,M=9,p=5;else if(b==2){var T=Bi(i,f,31)+257,m=Bi(i,f+10,15)+4,S=T+Bi(i,f+5,31)+1;f+=14;for(var U=new pi(S),D=new pi(19),W=0;W<m;++W)D[o1[W]]=Bi(i,f+W*3,7);f+=m*3;for(var Z=qh(D),O=(1<<Z)-1,Y=Ua(D,Z,1),W=0;W<S;){var j=Y[Bi(i,f,O)];f+=j&15;var N=j>>4;if(N<16)U[W++]=N;else{var te=0,G=0;for(N==16?(G=3+Bi(i,f,3),f+=2,te=U[W-1]):N==17?(G=3+Bi(i,f,7),f+=3):N==18&&(G=11+Bi(i,f,127),f+=7);G--;)U[W++]=te}}var ce=U.subarray(0,T),$=U.subarray(T);M=qh(ce),p=qh($),d=Ua(ce,M,1),v=Ua($,p,1)}else ki(1);else{var N=f1(f)+4,C=i[N-4]|i[N-3]<<8,I=N+C;if(I>r){l&&ki(0);break}c&&g(u+C),t.set(i.subarray(N,Math.min(I,N+t.length-u)),u),e.b=u+=C,e.p=f=I*8,e.f=h;continue}if(f>a){l&&ki(0);break}}c&&g(u+131072);for(var ie=(1<<M)-1,ve=(1<<p)-1,xe=f;;xe=f){var te=d[Xh(i,f)&ie],$e=te>>4;if(f+=te&15,f>a){l&&ki(0);break}if(te||ki(2),$e<256)t[u++]=$e;else if($e==256){xe=f,d=null;break}else{var re=$e-254;if($e>264){var W=$e-257,Me=wd[W];re=Bi(i,f,(1<<Me)-1)+Rd[W],f+=Me}var q=v[Xh(i,f)&ve],Le=q>>4;q||ki(3),f+=q&15;var $=c1[Le];if(Le>3){var Me=Td[Le];$+=Xh(i,f)&(1<<Me)-1,f+=Me}if(f>a){l&&ki(0);break}c&&g(u+131072);var _e=u+re;if(u<$){var Ye=s-$,qt=Math.min($,_e);for(Ye+u<0&&ki(3);u<qt;++u)t[u]=n[Ye+u]}for(;u<_e;++u)t[u]=t[u-$]}}e.l=d,e.p=xe,e.b=u,e.f=h,d&&(h=1,e.m=M,e.d=v,e.n=p)}while(!h&&(c||u<t.length));return u!=t.length&&o?d1(t,0,u):t.subarray(0,u)};var g1=new pi(0);var v1=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&ki(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},x1=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function Oa(i,e){var t=v1(i),n=i.length-t-8,r=x1(i);return(n<0||r>n*1032)&&ki(6,"invalid gzip data"),m1(i.subarray(t,-8),{i:2},e&&e.out||new pi(r),e&&e.dictionary)}var _1=typeof TextDecoder<"u"&&new TextDecoder,y1=0;try{_1.decode(g1,{stream:!0}),y1=1}catch{}var M1=1/4096,hn=null,Ld=null,Qr=null,Zh=null,Wt={};async function Dd(i,e,t){let n=async(r,s)=>{let a=await fetch(i+r);if(!a.ok)throw new Error(r);let o=s?await a.arrayBuffer():await a.json();if(s&&r.endsWith(".gz")){let l=t(new Uint8Array(o));o=l.buffer.slice(l.byteOffset,l.byteOffset+l.byteLength)}return e?.(r),o};[hn,Ld,Qr,Zh]=await Promise.all([n("teile.json"),n(t?"teile.bin.gz":"teile.bin",1),n("clips.json"),n(t?"clips.bin.gz":"clips.bin",1)]),hn.knochen.forEach((r,s)=>Wt[r]=s);{let[r,s]=await Promise.all([n("frau.json"),n(t?"frau.bin.gz":"frau.bin",1)]);for(let c in r.teile)hn.teile[c]={...r.teile[c],D:s};let a=(c,h,f)=>Math.hypot(...[0,1,2].map(u=>c[Wt[h]][u]-c[Wt[f]][u])),o=c=>a(c,"LeftUpLeg","LeftLeg")+a(c,"LeftLeg","LeftFoot"),l=o(r.gelenk)/o(hn.gelenk);hn.frau={gelenk:r.gelenk,ende:r.ende,schritt:l,hub:r.gelenk[Wt.LeftToeBase][1]-hn.gelenk[Wt.LeftToeBase][1]*l}}for(let r of Object.values(Qr.c))r.Q=new Int16Array(Zh,r.q,r.n*Qr.k.length*4),r.X=new Int16Array(Zh,r.x,r.n*3),r.d=(r.n-1)/Qr.fps}var Pd=i=>(e,t,n)=>new e(i.D||Ld,t,n),Vi={sh:{value:Array.from({length:9},()=>new F)},spiegel:{value:1},nass:{value:0},zeit:{value:0}},b1=`uniform float zeit;attribute vec4 fa;attribute vec4 pa;attribute vec2 uw;varying vec3 vR;varying vec4 vFa;flat varying vec4 vPa;varying vec2 vUw;varying float vAo;varying vec3 vNr;
#ifdef PELZ
attribute vec4 pz;attribute vec4 pd;varying vec2 vPz;
#endif
`,S1=`varying vec3 vR;varying vec4 vFa;flat varying vec4 vPa;varying vec2 vUw;varying float vAo;varying vec3 vNr;uniform vec3 pal[8];uniform sampler2D hautT;uniform sampler2D druckT;uniform vec2 druck;uniform vec3 auge;uniform vec2 blick;uniform float zeit;uniform vec3 sh[9];uniform float hautD;uniform vec3 iris;uniform float gold;uniform vec3 lampe;uniform vec3 lampF;uniform float eis;vec3 gId=vec3(0.);float gNah=0.;float gSt=0.;float gBu=0.;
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
`;function w1(i,e,t){Object.assign(i.uniforms,e),i.vertexShader=(t?`#define PELZ
`:"")+b1+i.vertexShader.replace("#include <begin_vertex>",`vR=position;vec3 transformed=vec3(position);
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
vFa=fa;vPa=pa;vUw=uw*`+M1.toFixed(9)+";vAo=pa.z/255.;"),i.fragmentShader=(t?`#define PELZ
`:"")+S1+i.fragmentShader.replace("#include <color_fragment>",`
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
`)}var T1=new Set;function eu(i,e){let t=new Oi({roughness:.8,metalness:0,envMapIntensity:1,side:ji,specularIntensity:.8});e&&(t.transparent=!0,t.depthWrite=!1,t.polygonOffset=!0,t.polygonOffsetFactor=-1,t.polygonOffsetUnits=-2);let n={blick:{value:new Ke},pal:{value:i.pal},hautT:{value:i.haut},druckT:{value:i.druckT},druck:{value:new Ke(i.druck??-1,0)},auge:{value:i.auge||new F(.029,.8225,.13)},zeit:Vi.zeit,sh:Vi.sh,hautD:{value:0},iris:{value:i.iris||new Oe(.12,.055,.02)},gold:{value:i.gold||0},eis:{value:i.eis??1},lampe:{value:i.lampe||new F(6,3,1)},lampF:{value:i.lampF||new Oe(8,7.6,7)}};return t.onBeforeCompile=r=>w1(r,n,e),t.customProgramCacheKey=()=>e?"pelz":"stoff",t.userData.u=n,T1.add(t),t}function A1(i,e={}){let t=0,n=0;for(let g of i)t+=hn.teile[g].n,n+=hn.teile[g].f;let r=new Float32Array(t*3),s=new Int8Array(t*4),a=new Uint8Array(t*4),o=new Uint8Array(t*4),l=new Uint8Array(t*4),c=new Uint8Array(t*4),h=new Int16Array(t*2),f=t>65535?new Uint32Array(n*3):new Uint16Array(n*3),u=0,d=0,v=e.pelz&&new Int16Array(t*4),M=e.pelz&&new Uint8Array(t*4);for(let g of i){let b=hn.teile[g],N=Pd(b);{let I=N(Int16Array,b.p,b.n*4);for(let T=0;T<b.n;T++)for(let m=0;m<3;m++)r[(u+T)*3+m]=I[T*4+m]*b.s}if(s.set(N(Int8Array,b.nr,b.n*4),u*4),a.set(N(Uint8Array,b.bi,b.n*4),u*4),o.set(N(Uint8Array,b.bg,b.n*4),u*4),l.set(N(Uint8Array,b.fa,b.n*4),u*4),c.set(N(Uint8Array,b.pa,b.n*4),u*4),h.set(N(Int16Array,b.uv,b.n*2),u*2),v&&(v.set(N(Int16Array,b.pz,b.n*4),u*4),M.set(N(Uint8Array,b.pd,b.n*4),u*4)),g.startsWith("kappe_"))for(let I=3*u;I<3*(u+b.n);I+=3)r[I+1]+=.005+.018*Ps.smoothstep(r[I+2],.055,.19);if(/^(kette_|panzer_)/.test(g))for(let I=3*u;I<3*(u+b.n);I+=3){let T=Ps.smoothstep(r[I+2],.015,.105);r[I+2]+=T*(g.startsWith("panzer")?.017:.013);let m=Ps.smoothstep(r[I+1],.6,.655);r[I+2]+=.027*m*Ps.smoothstep(r[I+2],0,.062),r[I]*=1.045+m*.06}let C=b.n<65536?N(Uint16Array,b.i,b.f*3):N(Uint32Array,b.i,b.f*3);for(let I=0;I<C.length;I++)f[d+I]=C[I]+u;u+=b.n,d+=C.length}let p=new An;if(p.setAttribute("position",new It(r,3)),p.setAttribute("normal",new It(s,4,!0)),p.setAttribute("skinIndex",new It(a,4)),p.setAttribute("skinWeight",new It(o,4,!0)),p.setAttribute("fa",new It(l,4,!0)),p.setAttribute("pa",new It(c,4)),p.setAttribute("uw",new It(h,2)),p.setIndex(new It(f,1)),v){let g=new Float32Array(t*4);for(let b=0;b<t*4;b++)g[b]=b%4===3?v[b]/32767:v[b]/32767*.06;p.setAttribute("pz",new It(g,4)),p.setAttribute("pd",new It(M,4,!0))}if(e.morph){let g=[],b=[];for(let N=0;N<6;N++){let C=new Float32Array(t*3),I=new Float32Array(t*3),T=0;for(let m of i){let S=hn.teile[m],U=Pd(S);if(S.mo){let[D,W]=Object.values(S.mo)[N],Z=U(Int16Array,D,S.n*4),O=U(Int8Array,W,S.n*4);for(let Y=0;Y<S.n;Y++)for(let j=0;j<3;j++)C[(T+Y)*3+j]=Z[Y*4+j]/32767*.06,I[(T+Y)*3+j]=O[Y*4+j]/127}T+=S.n}g.push(new It(C,3)),b.push(new It(I,3))}p.morphAttributes.position=g,p.morphAttributes.normal=b,p.morphTargetsRelative=!0}return p.boundingSphere=new Jn(new F(0,.05,0),1.3),p}var Jh=new Map,Ba=(i,e)=>{let t=i.join()+JSON.stringify(e||0);return Jh.has(t)||Jh.set(t,A1(i,e)),Jh.get(t)};function E1(i=hn.gelenk){let e=hn.knochen.map((t,n)=>{let r=new Ts;r.name=t;let s=hn.eltern[n],a=i[n],o=s<0?[0,0,0]:i[s];return r.position.set(a[0]-o[0],a[1]-o[1],a[2]-o[2]),r});return e.forEach((t,n)=>{let r=hn.eltern[n];r>=0&&e[r].add(t)}),e}var Kh=new Map;function ts(i){let e=new ci,t=i.frau?hn.frau.gelenk:hn.gelenk,n=E1(t);e.add(n[0]),n[0].updateMatrixWorld(!0),Kh.has(t)||Kh.set(t,n.map(d=>d.matrixWorld.clone().invert()));let r=Kh.get(t),s=new pa(n,r),a=eu(i),o=[],l=(d,v,M=!0)=>{let p=new da(d,v);return p.bindMode="attached",p.bind(s,new ot),p.frustumCulled=!1,p.castShadow=M,p.receiveShadow=!0,e.add(p),o.push(p),p},c=null,h=[],f=d=>hn.teile[d+"_g"]?d+"_g":d;i.morph&&(c=l(Ba(["kopf_"+i.kopf],{morph:1}),a,!1),c.morphTargetInfluences=[0,0,0,0,0,0],h=[c,l(Ba(i.teile),a,!1)]);let u=l(Ba([f("kopf_"+i.kopf),...i.teile.map(f)]),a);if(i.pelze?.length){let d=eu(i,1),v=l(Ba(i.pelze,{pelz:1,morph:i.morph}),d,!1);c&&(v.morphTargetInfluences=c.morphTargetInfluences)}return e.scale.setScalar(i.groesse||1),{g:e,b:n,INV:r,nah:h,fern:u,schritt:i.frau?hn.frau.schritt:1,hub:i.frau?hn.frau.hub:0,kopf:c,sk:s,netze:o,mat:a,o:i,KI:Wt,basis:n.map(d=>d.position.clone())}}function Nd(i,e={}){let t=e.mat||eu({pal:e.pal||Array.from({length:8},()=>new Oe(1,1,1)),haut:e.haut,druckT:e.druckT,druck:-1,...e});e.lack&&(t.clearcoat=1,t.clearcoatRoughness=.03);let n=new Pt(Ba([i]),t);return n.castShadow=n.receiveShadow=!0,n}var es=new on,Xl=new on,jr=new F;function Fd(i,e,t,n=1,r=!0){let s=Qr.c[e],a=Qr.k.length,o=t*Qr.fps;o=(o%(s.n-1)+(s.n-1))%(s.n-1);let l=Math.floor(o),c=o-l;for(let d=0;d<a;d++){let v=(l*a+d)*4,M=((l+1)*a+d)*4;es.set(s.Q[v],s.Q[v+1],s.Q[v+2],s.Q[v+3]).normalize(),Xl.set(s.Q[M],s.Q[M+1],s.Q[M+2],s.Q[M+3]).normalize(),es.slerp(Xl,c);let p=i.b[d].quaternion;n>=1?p.copy(es):p.slerp(es,n)}let h=s.X,f=8/32767;jr.set((h[l*3]*(1-c)+h[l*3+3]*c)*f,(h[l*3+1]*(1-c)+h[l*3+4]*c)*f,(h[l*3+2]*(1-c)+h[l*3+5]*c)*f),r||(jr.x=jr.z=0),jr.multiplyScalar(i.schritt),jr.y+=i.hub;let u=i.b[0].position;return n>=1?u.copy(jr):u.lerp(jr,n),s.d}var $h={};function Yl(i,e){if(!$h[i]){let t=new F(...hn.gelenk[Wt[i==="L"?"LeftHand":"RightHand"]]),n=o=>new F(...hn.gelenk[Wt[o+"."+i]]).sub(t),r=n("finger3-3").normalize(),s=n("finger1-3").multiplyScalar(i==="L"?-1:1),a=new F().crossVectors(s,r).normalize();$h[i]=new on().setFromRotationMatrix(new ot().makeBasis(s.crossVectors(r,a),r,a)).invert()}return e.multiply($h[i])}var Ud={faust:[.75,1,1,1,1],offen:[.05,.06,.06,.08,.1],locker:[.3,.35,.42,.5,.55],zeig:[.7,.02,1,1,1],hoernli:[.8,.03,1,1,.03],drei:[.9,.03,.03,.03,1],peace:[.9,.03,.03,1,1],griff:[.55,.72,.75,.78,.8],shaka:[0,1,1,1,.02],daumen:[-.15,1,1,1,1],latte:[.35,.55,.58,.6,.65]},Tb=Object.keys(Ud),jh={};function R1(i){if(jh[i])return jh[i];let e=l=>new F(...hn.gelenk[Wt[l]]),t=l=>new F(...hn.ende[Wt[l]]),n=e(i==="L"?"LeftHand":"RightHand"),r=e("finger2-1."+i).sub(n),s=e("finger5-1."+i).sub(n),a=new F().crossVectors(r,s).normalize();i==="L"&&a.negate();let o={};for(let l=1;l<6;l++)for(let c=1;c<4;c++){let h="finger"+l+"-"+c+"."+i,f=t(h).sub(e(h)).normalize(),u=new F().crossVectors(f,a).normalize();if(l===1){let d=r.clone().add(s).normalize();u.crossVectors(f,d.clone().addScaledVector(a,-.35)).normalize().negate()}o[l+"-"+c]=u}return jh[i]=o}function Ln(i,e,t,n=1){let r=typeof t=="string"?Ud[t]:t,s=R1(e);for(let a=1;a<6;a++)for(let o=1;o<4;o++){let l=i.b[Wt["finger"+a+"-"+o+"."+e]],c=r[a-1]*(a===1?[.5,.7,.8][o-1]:[1.35,1.75,1.15][o-1]);es.setFromAxisAngle(s[a+"-"+o],-c),a>1&&o===1&&(t==="peace"||t==="offen"||t==="drei")&&(Xl.setFromAxisAngle(new F(0,e==="L"?1:-1,0),(3-a)*.08),es.premultiply(Xl)),l.quaternion.slerp(es,n)}}var Qh={},Ab=new F;function Fr(i,e,t=new F){if(!Qh[e]){let r=c=>new F(...hn.gelenk[Wt[c]]),s=r(e==="L"?"LeftHand":"RightHand"),a=r("finger2-1."+e).sub(s),o=r("finger5-1."+e).sub(s),l=new F().crossVectors(a,o).normalize();e==="L"&&l.negate(),Qh[e]=a.add(o).multiplyScalar(.5*.92).addScaledVector(l,-.03)}let n=i.b[Wt[e==="L"?"LeftHand":"RightHand"]];return n.updateWorldMatrix(!0,!1),t.copy(Qh[e]).applyMatrix4(n.matrixWorld)}var tu={value:[new Oe,new Oe,new Oe]},nr={bild:{value:null},an:{value:0},groesse:{value:new Ke(1,1)}},Zl={value:Array.from({length:14},()=>new _t(0,0,0,0))},nu={value:new _t(.02,.025,.04,.018)},Jl={value:0},ka={value:1};function Od(i=512){let e=a=>{let o=new Float32Array(a*a);for(let l=0;l<a*a;l++)o[l]=Math.random();return(l,c)=>{l*=a,c*=a;let h=Math.floor(l),f=Math.floor(c),u=l-h,d=c-f;u=u*u*(3-2*u),d=d*d*(3-2*d);let v=(M,p)=>o[(M%a+a)%a+(p%a+a)%a*a];return(v(h,f)*(1-u)+v(h+1,f)*u)*(1-d)+(v(h,f+1)*(1-u)+v(h+1,f+1)*u)*d}},t=[4,8,16,32,64,128,256].map(e),n=new Uint8Array(i*i*4),r=(a,o,l,c)=>{let h=0,f=0;for(let u=l;u<c;u++){let d=.55**(u-l);h+=t[u](a,o)*d,f+=d}return h/f};for(let a=0;a<i;a++)for(let o=0;o<i;o++){let l=o/i,c=a/i,h=(a*i+o)*4;n[h]=255*r(l,c,4,7),n[h+1]=255*r(l,c,2,6);let f=Math.abs(r(l+.02*t[4](l,c),c,1,5)-.5)*2;n[h+2]=255*Math.min(1,f*7),n[h+3]=255*r(l,c,0,3)}let s=new hi(n,i,i);return s.wrapS=s.wrapT=_s,s.magFilter=gn,s.minFilter=fi,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s}async function C1(i,e,t){let n=document.createElement("canvas");n.width=n.height=t;let r=n.getContext("2d",{willReadFrequently:!0}),s=new Uint8Array(t*t*4);for(let o=0;o<3;o++){let l=await createImageBitmap(await(await fetch(i+"licht_"+e+o+".webp")).blob());r.drawImage(l,0,0,t,t),l.close();let c=r.getImageData(0,0,t,t).data;for(let h=0;h<t;h++){let f=(t-1-h)*t*4,u=h*t*4;for(let d=0;d<t;d++)s[u+d*4+o]=c[f+d*4]}}let a=new hi(s,t,t);return a.magFilter=gn,a.minFilter=fi,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a}var I1="attribute vec2 au;attribute vec2 al;attribute vec4 ac;attribute vec2 am;varying vec2 vAu;varying vec2 vAl;varying vec4 vAc;flat varying vec2 vAm;varying vec3 vW;varying vec3 vWn;",P1=`varying vec2 vAu;varying vec2 vAl;varying vec4 vAc;flat varying vec2 vAm;varying vec3 vW;varying vec3 vWn;uniform sampler2D lk;uniform vec3 lkM;uniform vec3 gr[3];uniform sampler2D ra;uniform sampler2D at;uniform sampler2D sp;uniform float spAn;uniform vec2 spG;uniform vec4 fuss[14];uniform vec4 dunst;uniform float zeit;uniform float led;uniform float naess;
vec4 R(vec2 p){return texture2D(ra,p);}
vec2 wuv(){vec3 a=abs(vWn);return a.y>.6?vW.xz:a.x>a.z?vec2(vW.z,vW.y):vW.xy;}
`;async function Bd(i,e,t,n){let{gunzipSync:r}=n,s=r(new Uint8Array(await(await fetch(i+"satz_"+e+".bin.gz")).arrayBuffer())).buffer,a=t[e],o=a.n,l=new An,c=new Int16Array(s,a.p,o*4),h=new Float32Array(o*3);for(let v=0;v<o;v++)for(let M=0;M<3;M++)h[v*3+M]=c[v*4+M]*a.s;l.setAttribute("position",new It(h,3)),l.setAttribute("normal",new It(new Int8Array(s,a.nr,o*4),4,!0)),l.setAttribute("au",new It(new Float32Array(s,a.u,o*2),2)),l.setAttribute("al",new It(new Uint16Array(s,a.l,o*2),2,!0)),l.setAttribute("ac",new It(new Uint8Array(s,a.c,o*4),4,!0)),l.setAttribute("am",new It(new Uint8Array(s,a.m,o*2),2)),l.setIndex(new It(new Uint32Array(s,a.i,a.f*3),1));let f=new $n({roughness:.8,metalness:0,envMapIntensity:.8}),u={lk:{value:await C1(i,e,n.N)},lkM:{value:new F(...a.M)},gr:tu,ra:{value:n.ra},at:{value:n.at},sp:nr.bild,spAn:nr.an,spG:nr.groesse,fuss:Zl,dunst:nu,zeit:Jl,led:ka,naess:{value:n.naess??1}};f.onBeforeCompile=v=>{Object.assign(v.uniforms,u),v.vertexShader=I1+`
`+v.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vAu=au;vAl=al;vAc=ac;vAm=am;vW=(modelMatrix*vec4(transformed,1.)).xyz;vWn=normal;`),v.fragmentShader=P1+`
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
  if(M==1||M==9){
    // Wasser bleibt in Poren und Fugen stehen. Hohe Stellen trocknen schneller.
    float mulde=smoothstep(.46,.60,r1.a*.52+r2.a*.38+r3.g*.10);
    nass=mix(nass,mulde*naess,.38);
    float kies=(r3.r-.50)*(1.-.85*nass);
    f*=1.+.26*kies;ro=clamp(ro+.09*kies,.065,.88);
    spi=mix(spi,.055+.91*nass,.45);
    if(M==9){
      float rand=abs(vW.x);
      float fuge=smoothstep(2.5,3.35,rand);
      f*=1.-.45*fuge*r2.g;
      if(naess<.83){
        float leit=1.-smoothstep(.09,.107,abs(rand-2.57));
        float steg=1.-smoothstep(.018,.035,abs(fract((rand-2.57)*18.)-.5)*.075);
        f=mix(f,vec3(.59,.55,.43)*(.66+.3*r3.r),leit*(.53+.44*steg));
        ho+=leit*steg*.0025;spi*=1.-leit*.65;
      }
    }
  }
  if(M==6){
    float kante=fract(vW.y*1.76);
    float ritze=1.-smoothstep(.003,.025,min(kante,1.-kante));
    float abrieb=1.-smoothstep(0.,1.5,vW.y);
    f*=1.-.42*ritze-.40*abrieb*r1.g;
    ho-=.003*ritze;
  }
  if(M==4){
    float kalk=smoothstep(.55,.82,R(vW.zy*vec2(.8,.06)).g);
    f*=1.-kalk*.21;ro+=kalk*.15;
  }
  diffuseColor.rgb=f;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=ro;").replace("#include <metalnessmap_fragment>","float metalnessFactor=me;").replace("#include <normal_fragment_maps>","{vec3 vp=-vViewPosition;vec3 sx=dFdx(vp),sy=dFdy(vp);float na=clamp(1.4-length(sx)*60.,0.,1.);vec2 dh=vec2(dFdx(ho),dFdy(ho))*na;vec3 r1_=cross(sy,normal),r2_=cross(normal,sx);float de=dot(sx,r1_)*faceDirection;vec3 g_=sign(de)*(dh.x*r1_+dh.y*r2_);vec3 nn=abs(de)*normal-g_;normal=dot(nn,nn)>1e-20?normalize(nn):normal;}").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=M==8?em:em*(G==0?gr[0]:G==1?gr[1]:gr[2]);").replace("#include <aomap_fragment>",`{vec3 l=texture2D(lk,vAl).rgb;l=l*l*lkM;vec3 E=l.r*gr[0]+l.g*gr[1]+l.b*gr[2];float sch=1.;if(vWn.y>.5)for(int i=0;i<14;i++){vec4 b=fuss[i];if(b.w>0.){vec2 dd=vW.xz-b.xy;float r=dot(dd,dd)/(b.z*b.z);
    sch*=1.-b.w*(.62*exp(-r)+.38*exp(-.29*r));}}
  reflectedLight.directDiffuse*=sch;
  reflectedLight.directSpecular*=sch;
  reflectedLight.indirectDiffuse+=E*material.diffuseColor*sch;reflectedLight.indirectSpecular*=min(1.,dot(E,vec3(.5))+.05)*sch;
  if(spi>0.&&spAn>.5){vec2 s=gl_FragCoord.xy/spG;s.x=1.-s.x;vec2 vz=(vec2(r1.g,r1.r)-.5)*.018+(vec2(R(w*.9).g,R(w*.9+.5).g)-.5)*.012;float ra_=.5+ro*5.1;vec3 sb=textureLod(sp,s+vz*vec2(.6,1.6),ra_).rgb*.6+textureLod(sp,s+vz*vec2(.6,1.6)+vec2(0.,.012),ra_+1.).rgb*.4;float co=saturate(dot(geometryNormal,geometryViewDir));float fr=.035+.965*pow(1.-co,4.2);reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,vec3(0.),spi);totalEmissiveRadiance+=sb*fr*spi*sch*mix(.62,1.04,nass);}}`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
  {float de=length(vW-cameraPosition);float a=1.-exp(-de*dunst.w*(.7+.6*R(vW.xz*.03+zeit*.01).a));gl_FragColor.rgb=mix(gl_FragColor.rgb,dunst.rgb,a);}`)},f.customProgramCacheKey=()=>"satz",f.transparent=!1,f.polygonOffset=!1;let d=new Pt(l,f);return d.receiveShadow=!0,d.matrixAutoUpdate=!1,d.name=e,d}function kd(i){function e(o,l,c,h,f,u,d,v=512){let M=document.createElement("canvas");M.width=v,M.height=Math.ceil(v*c/l),d(M.getContext("2d"),v,M.height);let p=new Ui(M);p.colorSpace=Tn;let g=new Pt(new cn(l,c),new $i({map:p,alphaTest:.45}));return g.position.set(h,f,u),o.add(g),g}function t(o,l,c,h,f){o.fillStyle=h,o.fillRect(0,0,l,c),o.strokeStyle=f,o.lineWidth=2,o.strokeRect(4,4,l-8,c-8),o.textBaseline="middle",o.textAlign="center"}e(i.v,8.45,1.24,0,10.05,-13.53,(o,l,c)=>{let h=o.createLinearGradient(0,0,0,c);h.addColorStop(0,"#977042"),h.addColorStop(.42,"#ffeab0"),h.addColorStop(1,"#bf8338"),t(o,l,c,"#191923","#916539"),o.fillStyle=h,o.font="bold 76px serif";for(let[f,u]of[..."LUZERN"].entries())o.fillText(u,l/2+(f-2.5)*110,c*.55);for(let f of[90,l-90])o.beginPath(),o.arc(f,c/2,9,0,Math.PI*2),o.fill()},768),e(i.u,2.46,.41,0,2.49,-8.4,(o,l,c)=>{t(o,l,c,"#06132c","#748595"),o.fillStyle="#fefbdf",o.font="bold 34px sans-serif",o.fillText("\u2191   Gleise   1 \u2013 7",l*.35,c/2+2),o.fillStyle="#ffcf70",o.fillText("See  \u2192",l*.81,c/2+2),o.fillStyle="#8192ab",o.fillRect(l*.63,10,2,c-20)});let n=new $n({metalness:.36,roughness:.43,color:4215402});function r(o,l,c,h,f){let u=new Pt(new Ti(.033,f,.055),n);u.position.set(l,c,h),o.add(u)}r(i.u,-.91,2.805,-8.4,.25),r(i.u,.91,2.805,-8.4,.25),r(i.p,-1.48,3.93,-5.68,1.02);let s=e(i.p,.91,.91,-1.48,3.04,-5.68,(o,l)=>{let c=(h,f)=>{o.fillStyle=f,o.beginPath(),o.arc(0,0,h,0,2*Math.PI),o.fill()};o.translate(l/2,l/2),c(125,"#091021"),c(119,"#807f75"),c(113,"#f2e7c8");for(let h=0;h<60;h++)o.fillStyle="#122033",o.fillRect(-1.5,-105,3,h%5?7:17),o.rotate(Math.PI/30);o.font="bold 26px sans-serif",o.textAlign="center",o.textBaseline="middle";for(let h=1;h<=12;h++)o.fillText(h,72*Math.sin(h*Math.PI/6),-72*Math.cos(h*Math.PI/6));for(let[h,f]of[[-.86,54],[.85,85]])o.save(),o.rotate(h),o.fillRect(-4,-f,8,f+9),o.restore();c(8,"#122033")},256),a=new Pt(new cn(.009,.41).translate(0,.14,.004),new $i({color:9327402}));return s.add(a),o=>{a.rotation.z=-o*Math.PI/30}}function Vd(i){let e=new Pt(new cn(3.8,6.8),new rn({depthWrite:!1,transparent:!0,vertexShader:"varying vec2 st;void main(){st=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st;
      void main(){
        vec2 a=abs(st);
        float kern=length(max(a-vec2(.77,1.85),0.));
        vec2 d=vec2(a.x-.86,abs(st.y+.05)-1.47);
        float reifen=exp(-dot(d,d)*34.);
        float w=.70*(1.-smoothstep(.0,.85,kern))+.39*reifen;
        gl_FragColor=vec4(.002,.002,.007,min(w,.96));
      }`}));e.position.y=.008,e.rotation.x=-Math.PI/2,e.renderOrder=2,i.add(e)}var D1="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",iu=new Pt(new cn(2,2)),Gd=new Wr,N1=new Es(-1,1,1,-1,0,1);Gd.add(iu);iu.frustumCulled=!1;var Os=(i,e,t={})=>new rn({vertexShader:D1,fragmentShader:"varying vec2 u;"+i,uniforms:e,depthTest:!1,depthWrite:!1,defines:t}),Kl=class{constructor(e,t){this.r=e,this.o=t,this.w=this.h=0;let n={type:Vn,minFilter:gn,magFilter:gn,depthBuffer:!1};this.haupt=new yn(4,4,{type:Vn,samples:t.msaa,depthBuffer:!0,depthTexture:new zi(4,4,di)}),this.halb=new yn(4,4,n),this.halb2=new yn(4,4,n),this.mips=Array.from({length:6},()=>new yn(4,4,n)),this.hoch=Array.from({length:5},()=>new yn(4,4,n)),this.st=[0,1].map(()=>new yn(4,4,n)),this.mRunter=Os("uniform sampler2D t;uniform vec2 p;uniform float s;void main(){vec3 c=vec3(0.);float g=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){float w=(i==0?2.:1.)*(j==0?2.:1.);vec3 q=min(texture2D(t,u+vec2(i,j)*p*1.2).rgb,vec3(60.));if(!(q.r+q.g+q.b>=0.))q=vec3(0.);if(s>0.){float l=max(q.r,max(q.g,q.b));q*=smoothstep(s,s*2.6,l);w/=1.+l*.25;}c+=q*w;g+=w;}gl_FragColor=vec4(c/g,1.);}",{t:{value:null},p:{value:new Ke},s:{value:0}}),this.mHoch=Os("uniform sampler2D a;uniform sampler2D b;uniform vec2 p;void main(){vec3 c=vec3(0.);c+=texture2D(b,u+vec2(-1.,-1.)*p).rgb+texture2D(b,u+vec2(1.,-1.)*p).rgb+texture2D(b,u+vec2(-1.,1.)*p).rgb+texture2D(b,u+vec2(1.,1.)*p).rgb;c+=2.*(texture2D(b,u+vec2(0.,-1.)*p).rgb+texture2D(b,u+vec2(0.,1.)*p).rgb+texture2D(b,u+vec2(-1.,0.)*p).rgb+texture2D(b,u+vec2(1.,0.)*p).rgb)+4.*texture2D(b,u).rgb;gl_FragColor=vec4(texture2D(a,u).rgb*.55+c/16.,1.);}",{a:{value:null},b:{value:null},p:{value:new Ke}}),this.mStreif=Os("uniform sampler2D t;uniform vec2 p;void main(){vec3 c=vec3(0.);float g=0.;for(int i=-9;i<=9;i++){float w=exp(-abs(float(i))*.22);vec3 q=texture2D(t,u+float(i)*p).rgb;c+=max(q-.6,0.)*w;g+=w;}gl_FragColor=vec4(c/g,1.);}",{t:{value:null},p:{value:new Ke}}),this.mCoc=Os("uniform sampler2D t;uniform sampler2D d;uniform vec2 kam;uniform vec4 f;uniform vec2 p;float L(float z){float n=z*2.-1.;return 2.*kam.x*kam.y/(kam.y+kam.x-n*(kam.y-kam.x));}void main(){float z=L(texture2D(d,u).r);float dz=z-f.x;dz=sign(dz)*max(0.,abs(dz)-.10-.02*f.x);float c=dz/z*f.y;c=clamp(c,-f.w,f.z);vec3 q=vec3(0.);float g=0.;for(int i=0;i<4;i++){vec3 k=min(texture2D(t,u+(vec2(i&1,i>>1)-.5)*p).rgb,vec3(7.));if(!(k.r+k.g+k.b>=0.))k=vec3(0.);float w=1./(1.+max(k.r,max(k.g,k.b)));q+=k*w;g+=w;}gl_FragColor=vec4(q/g,c);}",{t:{value:null},d:{value:null},kam:{value:new Ke},f:{value:new _t},p:{value:new Ke}}),this.mDof=Os("uniform sampler2D t;uniform vec2 a;uniform float zufall;void main(){vec4 m=texture2D(t,u);vec3 c=m.rgb;float g=1.;float r0=abs(m.a);float an=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5)*6.283*zufall;float mr=max(r0,.0);for(int i=0;i<4;i++){float q=1.5708*float(i);mr=max(mr,-texture2D(t,u+vec2(cos(q),sin(q))*a*5.).a);}for(int i=0;i<N;i++){float k=sqrt((float(i)+.5)/float(N))*mr;float q=float(i)*2.39996+an;vec4 s=texture2D(t,u+vec2(cos(q),sin(q))*a*k);float sr=s.a>m.a?min(abs(s.a),r0*1.6+.4):abs(s.a);float w=smoothstep(k-1.,k+.6,sr);c+=mix(c/g,s.rgb,w);g+=1.;}gl_FragColor=vec4(c/g,max(r0,mr*.0+r0));}",{t:{value:null},a:{value:new Ke},zufall:{value:1}},{N:t.dof||16}),this.mEnd=Os(`uniform sampler2D t;uniform sampler2D bl;uniform sampler2D st;uniform sampler2D un;uniform sampler2D coc;uniform float dofAn;uniform float zeit;uniform float belich;uniform vec4 stil;uniform vec3 schatten;uniform vec3 lichter;uniform float balken;uniform float schwarz;uniform vec2 gr;uniform float weiss;uniform float ab;
float z(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 agx(vec3 v){const mat3 a=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);v=a*v;v=clamp(log2(max(v,vec3(1e-6))),-12.47393,4.026069);v=(v+12.47393)/16.5;vec3 x2=v*v,x4=x2*x2;v=15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232;float l=dot(v,vec3(.2126,.7152,.0722));v=pow(max(v,vec3(0.)),vec3(1.22));v=l+1.32*(v-l);const mat3 b=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);v=b*v;return pow(max(v,vec3(0.)),vec3(2.2));}
vec3 hol(vec2 q){vec3 c=texture2D(t,q).rgb;if(!(c.r+c.g+c.b>=0.))c=vec3(0.);if(dofAn>.5){vec4 b=texture2D(un,q);float k=smoothstep(.35,1.6,max(abs(texture2D(coc,q).a),b.a));c=mix(c,b.rgb,k);}return c;}
void main(){vec2 q=u;vec2 m=q-.5;vec2 mq=gr.x>gr.y?m*vec2(1.,gr.y/gr.x):m*vec2(.72,.66);float r2=dot(mq,mq);vec2 v=m*r2*ab*.02;vec3 c=hol(q);if(ab>0.){c.r=mix(c.r,hol(q+v).r,1.);c.b=hol(q-v).b;}
c+=texture2D(bl,q).rgb*stil.x;c+=texture2D(st,q).rgb*vec3(.35,.6,1.25)*stil.y;c*=belich;c*=1.-smoothstep(.10,.75,r2*1.9)*stil.z;c=agx(c);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,stil.w);c+=schatten*(1.-smoothstep(0.,.42,l))*.10*smoothstep(-.02,.10,l);c*=mix(vec3(1.),lichter,smoothstep(.25,.9,l));c=mix(c,vec3(1.),weiss);c=pow(max(c,0.),vec3(1./2.2));float k=z(floor(gl_FragCoord.xy)+fract(zeit*7.13)*91.7)-.5;c+=k*.016*(1.-l*.6);float b=step(abs(q.y-.5),.5-balken);c*=b*(1.-schwarz);gl_FragColor=vec4(c,1.);}`,{t:{value:null},bl:{value:null},st:{value:null},un:{value:null},coc:{value:null},dofAn:{value:0},zeit:{value:0},belich:{value:1},stil:{value:new _t(.1,.5,.8,1.1)},schatten:{value:new Oe(0,0,0)},lichter:{value:new Oe(1,1,1)},balken:{value:0},schwarz:{value:0},gr:{value:new Ke(1,1)},weiss:{value:0},ab:{value:1}})}groesse(e,t){if(e===this.w&&t===this.h)return;this.w=e,this.h=t,this.haupt.setSize(e,t);let n=e>>1,r=t>>1;this.halb.setSize(n,r),this.halb2.setSize(n,r);let s=n,a=r;this.mips.forEach((o,l)=>{o.setSize(Math.max(2,s),Math.max(2,a)),l<5&&this.hoch[l].setSize(Math.max(2,s),Math.max(2,a)),s>>=1,a>>=1}),this.st.forEach(o=>o.setSize(Math.max(2,n>>1),Math.max(2,r>>2))),this.mEnd.uniforms.gr.value.set(e,t)}zieh(e,t){iu.material=e,this.r.setRenderTarget(t),this.r.render(Gd,N1)}male(e,t,n){let r=this.r,s=this.mEnd.uniforms;r.setRenderTarget(this.haupt),r.clear(),r.render(e,t);let a=this.mRunter.uniforms,o=this.haupt.texture,l=this.w,c=this.h;this.mips.forEach((d,v)=>{a.t.value=o,a.p.value.set(1/l,1/c),a.s.value=v?0:.9,this.zieh(this.mRunter,d),o=d.texture,l=d.width,c=d.height});let h=this.mips[5].texture,f=this.mHoch.uniforms;for(let d=4;d>=0;d--)f.a.value=this.mips[d].texture,f.b.value=h,f.p.value.set(1/this.mips[d+1].width,1/this.mips[d+1].height),this.zieh(this.mHoch,this.hoch[d]),h=this.hoch[d].texture;let u=this.mStreif.uniforms;if(u.t.value=this.mips[1].texture,u.p.value.set(2.2/this.st[0].width,0),this.zieh(this.mStreif,this.st[0]),u.t.value=this.st[0].texture,u.p.value.set(7/this.st[0].width,0),this.zieh(this.mStreif,this.st[1]),s.dofAn.value=0,this.o.dof&&n.dof>0){let d=this.mCoc.uniforms;d.t.value=this.haupt.texture,d.d.value=this.haupt.depthTexture,d.kam.value.set(t.near,t.far);let v=this.h/2/420;d.f.value.set(n.fokus,n.dof*v*22,Math.min(11,9*v+2),Math.min(13,11*v+2)),d.p.value.set(1/this.w,1/this.h),this.zieh(this.mCoc,this.halb);let M=this.mDof.uniforms;M.t.value=this.halb.texture,M.a.value.set(1/this.halb.width,1/this.halb.height),this.zieh(this.mDof,this.halb2),s.un.value=this.halb2.texture,s.coc.value=this.halb.texture,s.dofAn.value=1}s.t.value=this.haupt.texture,s.bl.value=this.hoch[0].texture,s.st.value=this.st[1].texture,s.zeit.value=n.zeit,s.belich.value=n.belich,s.balken.value=n.balken||0,s.schwarz.value=n.schwarz||0,s.weiss.value=n.weiss||0,s.ab.value=n.ab??1,s.schatten.value.copy(n.schatten),s.lichter.value.copy(n.lichter),s.stil.value.set(n.bloom??.1,n.streif??.4,n.rand??.75,n.satt??1.1),this.zieh(this.mEnd,null)}};var $l=null;async function su(i,e,t,n="haare"){let[r,s]=await Promise.all([fetch(i+n+".json").then(o=>o.json()),fetch(i+n+(t?".bin.gz":".bin")).then(o=>o.arrayBuffer())]),a=s;if(t){let o=t(new Uint8Array(s));a=o.buffer.slice(o.byteOffset,o.byteOffset+o.byteLength)}$l??($l={});for(let o in r)$l[o]={...r[o],D:a};e?.(n)}var F1=i=>()=>(i=i*1664525+1013904223>>>0,i/4294967296),ru=new Map;function U1(i,e){let t=i+e;if(ru.has(t))return ru.get(t);let n=$l[i],r=n.D,s=n.K,a=Math.floor(n.n*e),o=F1(i.length*977+n.n),l=n.m,c=new Int16Array(r,n.p,n.n*3),h=new Uint8Array(r,n.l,n.n),f=new Int16Array(r,n.q,n.g*3),u=new Int16Array(r,n.o,n.g*(s-1)*3),d=n.j!==void 0?new Uint8Array(r,n.j,n.n):null,v=n.mo!==void 0?new Int8Array(r,n.mo,n.n*18):null,M=2048,p=(G,ce=Un)=>{let $=Math.ceil(G/M),ie=new Float32Array(M*$*4),ve=new hi(ie,M,$,Qn,ce);return ve.needsUpdate=!0,ve.magFilter=ve.minFilter=pn,[ie,ve]},[g,b]=p(a*s),[N,C]=v?p(a*6):[null,null],I=.25/32767,T=.6/32767,m=.016,S=new Map,U=new Float32Array(n.g*3);for(let G=0;G<n.g;G++){for(let $=0;$<3;$++)U[G*3+$]=f[G*3+$]*I+l[$];let ce=`${Math.floor(U[G*3]/m)},${Math.floor(U[G*3+1]/m)},${Math.floor(U[G*3+2]/m)}`;(S.get(ce)||S.set(ce,[]).get(ce)).push(G)}let D=1-n.b,W=new Float32Array(3);for(let G=0;G<a;G++){let ce=c[G*3]*I+l[0],$=c[G*3+1]*I+l[1],ie=c[G*3+2]*I+l[2],ve=h[G]/255,xe=[[-1,9],[-1,9],[-1,9]],$e=Math.floor(ce/m),re=Math.floor($/m),Me=Math.floor(ie/m);for(let ht=-1;ht<2;ht++)for(let mt=-1;mt<2;mt++)for(let Kt=-1;Kt<2;Kt++){let ft=S.get(`${$e+ht},${re+mt},${Me+Kt}`);if(ft)for(let ut of ft){let vt=(U[ut*3]-ce)**2+(U[ut*3+1]-$)**2+(U[ut*3+2]-ie)**2;vt<xe[0][1]?xe=[[ut,vt],xe[0],xe[1]]:vt<xe[1][1]?xe=[xe[0],[ut,vt],xe[1]]:vt<xe[2][1]&&(xe[2]=[ut,vt])}}xe[0][0]<0&&(xe[0][0]=0),xe=xe.filter(ht=>ht[0]>=0);let q=0,Le=xe.map(ht=>{let mt=1/(ht[1]+4e-6);return q+=mt,mt}),_e=xe[0][0],Ye=_e*7919%997/997,qt=o(),Ge=o()-.5,yt=o()-.5,wt=o()-.5,gt=o()<(n.f??.05);for(let ht=0;ht<s;ht++){let mt=(G*s+ht)*4,Kt=ht/(s-1),ft=0,ut=0,vt=0;if(ht){for(let Lt=0;Lt<xe.length;Lt++){let Se=(xe[Lt][0]*(s-1)+ht-1)*3,$t=Le[Lt]/q*T;ft+=u[Se]*$t,ut+=u[Se+1]*$t,vt+=u[Se+2]*$t}let un=(_e*(s-1)+ht-1)*3,Ze=Math.hypot(ft,ut,vt),Xt=Math.min(1,Kt/.4),V=gt?0:D*Xt*Xt*(3-2*Xt),Zt=(gt?.5:.3*n.b+.03)*Ze*Kt,Mt=n.r??.28;ft=ft*ve+Ge*Zt,ut=ut*ve+yt*Zt,vt=vt*ve+wt*Zt,ft+=(U[_e*3]+u[un]*T*ve+(ce-U[_e*3])*Mt-ce-ft)*V,ut+=(U[_e*3+1]+u[un+1]*T*ve+($-U[_e*3+1])*Mt-$-ut)*V,vt+=(U[_e*3+2]+u[un+2]*T*ve+(ie-U[_e*3+2])*Mt-ie-vt)*V}g[mt]=ce+ft,g[mt+1]=$+ut,g[mt+2]=ie+vt,g[mt+3]=ht===0?qt:ht===1?d?d[G]/255:0:ht===2?Ye:ve}if(N)for(let ht=0;ht<6;ht++)for(let mt=0;mt<3;mt++)N[(G*6+ht)*4+mt]=v[(ht*n.n+G)*3+mt]/127*.03}let Z=Math.max(4,Math.min(14,Math.round((s-1)*2+(n.locke[1]||0)*3))),O=new wa,Y=new Float32Array((Z+1)*2*3),j=[];for(let G=0;G<=Z;G++)Y.set([G/Z,-1,0,G/Z,1,0],G*6),G<Z&&j.push(G*2,G*2+1,G*2+2,G*2+1,G*2+3,G*2+2);O.setAttribute("position",new It(Y,3)),O.setAttribute("normal",new It(new Float32Array(Y.length).fill(.577),3)),O.setIndex(j),O.instanceCount=a,O.boundingSphere=new Jn(new F,1e4);let te={g:O,tp:b,tm:C,n:a,e:n};return ru.set(t,te),te}var z1=`uniform highp sampler2D tP;uniform highp sampler2D tM;uniform float mo[6];uniform int K_;uniform mat4 HK;uniform mat4 HJ;uniform mat4 HB;uniform vec4 stil;uniform vec2 pxh;uniform vec4 sway;uniform float lang;uniform vec3 mit;varying vec3 vT;varying vec4 vH;varying vec3 vAus;varying float vW;
vec4 pk(int i,int k){int j=i*K_+k;return texelFetch(tP,ivec2(j%2048,j/2048),0);}
vec3 kurve(int i,float t,out vec3 ta){float u=t*float(K_-1);int k=min(int(u),K_-2);float f=u-float(k);vec3 b=pk(i,k).xyz,c=pk(i,k+1).xyz,a=k>0?pk(i,k-1).xyz:b*2.-c,d=k<K_-2?pk(i,k+2).xyz:c*2.-b;ta=.5*((c-a)+2.*(2.*a-5.*b+4.*c-d)*f+3.*(3.*b-3.*c+d-a)*f*f);return .5*(2.*b+(c-a)*f+(2.*a-5.*b+4.*c-d)*f*f+(3.*b-3.*c+d-a)*f*f*f);}
`,O1=`varying vec3 vT;varying vec4 vH;varying vec3 vAus;varying float vW;uniform vec3 farbe;uniform float dunkel;uniform float dichte;uniform vec3 sh[9];
float gau(float b,float x){return exp(-.5*x*x/(b*b))/(sqrt(6.2831853)*b);}
vec3 hF;float hAo;
vec3 haarS(vec3 L,vec3 V,vec3 T,vec3 C,float schat){float tl=clamp(dot(T,L),-1.,1.),tv=clamp(dot(T,V),-1.,1.),lv=dot(L,V);float cd=cos(.5*abs(asin(tv)-asin(tl)));vec3 Lp=L-tl*T,Vp=V-tv*T;float cp=dot(Lp,Vp)*inversesqrt(dot(Lp,Lp)*dot(Vp,Vp)+1e-4),ch=sqrt(clamp(.5+.5*cp,0.,1.)),su=tl+tv;vec3 S=vec3(0.);float b=.20;
 S+=gau(b*1.0,su+.07)*.25*ch*(.046+.954*pow(1.-sqrt(clamp(.5+.5*lv,0.,1.)),5.))*1.6;
 float n_=1.19/cd+.36*cd;float a=1./n_;float h=ch*(1.+a*(.6-.8*cp));float f=.046+.954*pow(1.-cd*sqrt(clamp(1.-h*h,0.,1.)),5.);vec3 Tp=pow(C,vec3(.5*sqrt(max(1.-(h*a)*(h*a),0.))/cd));S+=gau(b*.5,su-.035)*exp(-3.65*cp-3.98)*(1.-f)*(1.-f)*Tp*schat;
 f=.046+.954*pow(1.-cd*.5,5.);Tp=pow(C,vec3(.8/cd));S+=gau(b*2.,su-.14)*exp(17.*cp-16.78)*(1.-f)*(1.-f)*f*Tp*2.2;
 vec3 n=normalize(V-T*tv);float w=(dot(normalize(mix(n,vAus,.55)),L)+1.)/(4.*3.14159);w*=w*6.;float lu=dot(C,vec3(.3,.59,.11));S+=sqrt(C)*w*pow(C/max(lu,1e-3),vec3(1.-schat*.5))*.40;return S;}
`;function Wd(i,e,t,n={}){let r=U1(i,n.teil??1),s=r.e,a=new Oi({side:En,roughness:.5,metalness:0,envMapIntensity:0}),o={tP:{value:r.tp},tM:{value:r.tm||r.tp},mo:{value:[0,0,0,0,0,0]},K_:{value:s.K},HK:{value:new ot},HJ:{value:new ot},HB:{value:new ot},stil:{value:new _t(s.w/1e3,s.locke[0],s.locke[1],s.b)},pxh:{value:new Ke(1,1)},sway:{value:new _t},lang:{value:s.brust||0},mit:{value:new F(s.m[0],s.m[1]-.02,s.m[2]-.02)},farbe:{value:t},dunkel:{value:s.d},dichte:{value:s.s??1.5},sh:Vi.sh};a.onBeforeCompile=c=>{Object.assign(c.uniforms,o);let h=r.tm?"for(int k=0;k<6;k++)if(abs(mo[k])>.003){int j=i_*6+k;p0+=mo[k]*texelFetch(tM,ivec2(j%2048,j/2048),0).xyz;}":"";c.vertexShader=z1+c.vertexShader.replace("#include <beginnormal_vertex>",`int i_=gl_InstanceID;float t_=position.x;vec3 ta;vec3 wu=pk(i_,0).xyz;vec3 p0=kurve(i_,t_,ta);float rn=pk(i_,0).w,ki=pk(i_,1).w,hs=pk(i_,2).w;
 if(stil.y>0.){vec3 ac=normalize(pk(i_,K_-1).xyz-wu+vec3(1e-5)),qa=normalize(cross(ac,vec3(.31,.2,.93))),qb=cross(ac,qa);float ph=6.2831*(hs*7.+rn*.035+t_*stil.z*(.8+.4*fract(hs*13.)))*(fract(hs*31.)>.5?1.:-1.),am=stil.y*smoothstep(0.,.30,t_)*(.7+.6*fract(hs*17.))*(.86+.28*rn);p0+=am*(cos(ph)*qa+sin(ph)*qb);ta+=am*6.2831*stil.z*(-sin(ph)*qa+cos(ph)*qb);}
 ${h}
 mat4 M=HK*(1.-ki)+HJ*ki;if(lang>0.){float w=smoothstep(.12,.62,t_)*lang;M=M*(1.-w)+HB*w;}vec4 wp=M*vec4(p0,1.);vec3 wt=mat3(M)*ta;if(lang>0.){float s=t_*t_;wp.xyz+=sway.xyz*s;wt+=2.*t_*sway.xyz;}vec3 aus=normalize(mat3(HK)*(wu-mit));vec3 ob=wp.xyz;vec4 vp=viewMatrix*wp;vec3 vt=normalize(mat3(viewMatrix)*wt+vec3(1e-6));vec3 se=cross(vt,normalize(vp.xyz));se=normalize(se+vec3(1e-6));float pp=-vp.z*pxh.x,wb=stil.x*(1.-.65*t_*t_)*(.8+.4*rn),br=max(wb,pp*pxh.y);vW=wb/br;vT=vt;vH=vec4(t_,rn,hs,1.);vAus=mat3(viewMatrix)*aus;vec3 objectNormal=aus;`).replace("#include <begin_vertex>","vec3 transformed=ob;").replace("#include <project_vertex>","vec4 mvPosition=vp;mvPosition.xyz+=se*position.y*br*.5;gl_Position=projectionMatrix*mvPosition;"),c.fragmentShader=O1+c.fragmentShader.replace("#include <color_fragment>","hF=farbe*(.72+.45*vH.y+.40*(vH.z-.5))*dunkel;hF=clamp(mix(hF,hF*vec3(1.28,1.02,.84),vH.x*vH.x*.5),vec3(.0016),vec3(.93));hAo=mix(.16,1.,smoothstep(.0,.85,vH.x));diffuseColor.rgb=hF;").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vAus);vec3 nonPerturbedNormal=normal;float faceDirection=1.;").replace("#include <normal_fragment_maps>","").replace("#include <lights_physical_pars_fragment>",`#include <lights_physical_pars_fragment>
void RE_Direct_Haar(const in IncidentLight directLight,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in PhysicalMaterial material,inout ReflectedLight reflectedLight){vec3 L=directLight.direction;float no=dot(normalize(vAus),L),vor=smoothstep(-.6,.30,no),tief=exp(-(1.-vH.x)*dichte/max(.30,no*.8+.25))*vor;reflectedLight.directDiffuse+=directLight.color*haarS(L,geometryViewDir,normalize(vT),hF,tief)*tief;}
#undef RE_Direct
#define RE_Direct RE_Direct_Haar
`).replace("#include <aomap_fragment>","{vec3 wn=inverseTransformDirection(normalize(vAus),viewMatrix);vec3 e=max(vec3(0.),sh[0]*.886227+2.*.511664*(sh[1]*wn.y+sh[2]*wn.z+sh[3]*wn.x)+2.*.429043*(sh[4]*wn.x*wn.y+sh[5]*wn.y*wn.z+sh[7]*wn.x*wn.z)+sh[6]*(.743125*wn.z*wn.z-.247708)+.429043*sh[8]*(wn.x*wn.x-wn.y*wn.y));vec3 vd=normalize(vViewPosition);float gl=sqrt(max(0.,1.-pow(dot(normalize(vT),vd),2.)));reflectedLight.indirectDiffuse=e*(sqrt(hF)*hF*.55+hF*.25+.010*gl)*hAo;reflectedLight.indirectSpecular=vec3(0.);}")},a.customProgramCacheKey=()=>"haar"+(r.tm?1:0);let l=new Pt(r.g.clone(),a);return l.geometry.instanceCount=r.n,l.frustumCulled=!1,l.receiveShadow=!0,l.castShadow=!1,l.matrixAutoUpdate=!1,l.renderOrder=1,l.userData={u:o,q:r},l}var Hd=new F,Ib=new Ke;function qd(i,e,t,n=1){for(let r of i.haare||[]){if(r.visible=i.g.visible,!r.visible)continue;let{u:s,q:a}=r.userData,o=i.b,l=(u,d)=>{o[d].updateWorldMatrix(!0,!1),u.multiplyMatrices(o[d].matrixWorld,i.INV[d])};if(l(s.HK.value,Wt.Head),l(s.HJ.value,Wt.jaw),s.lang.value&&l(s.HB.value,Wt.Spine1),i.kopf)for(let u=0;u<6;u++)s.mo.value[u]=i.kopf.morphTargetInfluences[u];Hd.setFromMatrixPosition(o[Wt.Head].matrixWorld);let c=Math.max(.15,Hd.distanceTo(e.position)),h=2*Math.tan(e.fov*Math.PI/360)/t;s.pxh.value.set(h,.72);let f=s.stil.value.x/(h*c);r.geometry.instanceCount=Math.max(60,Math.floor(a.n*Math.min(1,Math.max(.035,f*3.6*n))))}}var{sin:sn,cos:Va,PI:Dn,abs:k1,min:Lb,max:Db,floor:Yd}=Math,Zd=(i,e=0,t=1)=>i<e?e:i>t?t:i,Xd=(i,e,t)=>i+(e-i)*t,jl=(i,e,t)=>(t=Zd((t-i)/(e-i)),t*t*(3-2*t)),xn=i=>{let e=sn(i*127.1+311.7)*43758.5453;return e-Yd(e)},au=new F(0,1,0);function Jd(i){let{sz:e,D:t,ding:n,cam:r,Z:s,G:a,puls:o,puls2:l,welt:c,armIK:h,stell:f,X:u,M:d,MI:v,FL:M,stufe:p,rauchT:g,schwenk:b,requ:N,lin:C,W:I,P:T,hell:m,druckT:S,auto:U,AU:D}=i,W=(()=>{let w=document.createElement("canvas");w.width=512,w.height=232;let L=w.getContext("2d"),Q=L.createLinearGradient(0,0,512,232);Q.addColorStop(0,"#cfe6d2"),Q.addColorStop(.5,"#e9efd8"),Q.addColorStop(1,"#bfdcc6"),L.fillStyle=Q,L.fillRect(0,0,512,232),L.strokeStyle="#3f8a5c",L.lineWidth=1;for(let ae=0;ae<26;ae++){L.globalAlpha=.35,L.beginPath();for(let pe=0;pe<=512;pe+=8){let he=116+sn(pe*.03+ae*.24)*(20+ae*3.4);pe?L.lineTo(pe,he):L.moveTo(pe,he)}L.stroke()}L.globalAlpha=1,L.lineWidth=8,L.strokeStyle="#22603c",L.strokeRect(12,12,488,208),L.lineWidth=2,L.strokeRect(22,22,468,188),L.fillStyle="#f3f6e8",L.beginPath(),L.ellipse(256,116,74,84,0,0,7),L.fill(),L.stroke(),L.fillStyle="#22603c";let se=256,A=118,k=78;L.beginPath(),L.moveTo(se-k*.42,A-k*.5),L.lineTo(se+k*.42,A-k*.5),L.lineTo(se+k*.3,A+k*.62),L.lineTo(se-k*.3,A+k*.62),L.fill(),L.beginPath(),L.roundRect(se-k*.5,A-k*.7,k,k*.2,4),L.fill(),L.fillStyle="#e9efd8",L.fillRect(se-k*.38,A-k*.12,k*.76,k*.34),L.fillStyle="#22603c",L.font='900 60px "Dela Gothic One",Impact,sans-serif',L.textAlign="center";for(let ae of[88,424])L.fillText("100",ae,92);L.font='900 26px "Dela Gothic One",Impact,sans-serif';for(let ae of[88,424])L.fillText("LATTE",ae,186);let P=new Ui(w);return P.colorSpace=Tn,P.anisotropy=8,P})(),Z=(w,L="bild")=>(w.onBeforeCompile=Q=>{Q.uniforms.sh=Vi.sh,Q.fragmentShader=`uniform vec3 sh[9];
`+Q.fragmentShader.replace("#include <aomap_fragment>","{vec3 wn=inverseTransformDirection(normal,viewMatrix);reflectedLight.indirectDiffuse+=max(vec3(0.),sh[0]*.886+1.023*(sh[1]*wn.y+sh[2]*wn.z+sh[3]*wn.x))*material.diffuseColor*.32;}")},w.customProgramCacheKey=()=>L,w),O=(w,L,Q,se)=>{let A=new Zn(Q,L,w);return A.geometry.setAttribute("s",new Kn(new Float32Array(Array.from({length:w*4},(k,P)=>xn(P*1.37+w))),4)),A.frustumCulled=!1,A.renderOrder=se,A.visible=!1,e.add(A),A},Y=O(p?300:130,new rn({side:En,uniforms:{ze:{value:0},t:{value:W},li:{value:new Oe},m:{value:new F},an:{value:1}},vertexShader:"attribute vec4 s;uniform float ze;uniform float an;uniform vec3 m;varying vec2 u;varying float n;varying float sh;void main(){u=uv;float l=ze*(.62+s.y*.36);vec3 p=m+vec3((s.x-.5)*11.+sin(ze*1.5+s.w*20.)*.32,5.2-mod(l+s.z*5.4,5.4),(s.w-.5)*9.+cos(ze*1.2+s.x*20.)*.32);float a=ze*(1.6+s.x*3.4)+s.y*9.,b=ze*(1.+s.w*2.4)+s.z*9.;vec3 q=vec3(position.xy*vec2(.235,.107),0.);q.z=.016*cos(position.x*3.1416*1.4+ze*6.*(s.y-.3)+s.x*6.);q=mat3(cos(b),0.,-sin(b),0.,1.,0.,sin(b),0.,cos(b))*(mat3(1.,0.,0.,0.,cos(a),sin(a),0.,-sin(a),cos(a))*q);n=abs(cos(a)*cos(b));sh=.6+.4*sin(position.x*5.+a);gl_Position=projectionMatrix*viewMatrix*vec4(p+q*step(s.z*.999,an),1.);}",fragmentShader:"varying vec2 u;varying float n;varying float sh;uniform sampler2D t;uniform vec3 li;void main(){vec3 c=texture2D(t,u).rgb;gl_FragColor=vec4(c*li*(.55+1.25*pow(max(n,0.),1.6))*sh,1.);}"}),new cn(1,1,5,1),2),j=(()=>{let w=[],L=[],Q=[];for(let k=0;k<9;k++){let P=(k/8-.5)*1.75,ae=(k-9/2)*.0016;for(let pe=0;pe<=6;pe++)for(let he of[-1,1]){let Ce=.012+pe/6*.15,le=he*.0345,Fe=.01*sn(pe/6*Dn),me=w.length/3;w.push(le*Va(P)+Ce*sn(P),Ce*Va(P)-le*sn(P),ae+Fe),L.push(pe/6,he*.5+.5),pe<6&&he===-1&&Q.push(me,me+1,me+2,me+1,me+3,me+2)}}let A=new An;return A.setAttribute("position",new mn(w,3)),A.setAttribute("uv",new mn(L,2)),A.setIndex(Q),A.computeVertexNormals(),A})(),te=Z(new $n({map:W,side:En,roughness:.8})),G=[0,1,2,3].map(()=>{let w=new Pt(j,te);return w.castShadow=!0,w.visible=!1,e.add(w),w}),ce=new Ti(.165,.028,.075),$=[1,1,0,0,1,1].map(w=>w?Z(new $n({color:C(.42,.5,.4),roughness:.9})):te),ie=new Zn(ce,$,70);ie.castShadow=ie.receiveShadow=!0,ie.frustumCulled=!1,ie.visible=!1,e.add(ie);{let w=new ot,L=new on,Q=new Cn,se=0;for(let A=0;A<5&&se<70;A++){let k=4-A;for(let P=-k;P<=k;P++)for(let ae=-1;ae<=1;ae++)se>=70||k1(ae)>1-(A>3)||(L.setFromEuler(Q.set(0,(xn(se)-.5)*.35,0)),w.compose(new F(P*.172+(xn(se+5)-.5)*.02,.014+A*.0285,ae*.082+(xn(se+9)-.5)*.012),L,new F(1,1,1)),ie.setMatrixAt(se++,w))}ie.count=se}let ve=n("butterscheibe"),xe=new Zn(ve.geometry,ve.material,48);xe.castShadow=!0,xe.frustumCulled=!1,xe.visible=!1,e.add(xe);let $e=O(p?320:140,new rn({transparent:!0,depthWrite:!1,blending:Ai,uniforms:{ze:{value:0},x:{value:[new F(0,-9,0),new F(0,-9,0),new F(0,-9,0)]}},vertexShader:"attribute vec4 s;uniform float ze;uniform vec3 x[3];varying float a;varying vec2 u;vec3 ort(float l){int k=int(s.z*2.999);vec3 v=vec3((s.x-.5)*.9,1.9+s.y*1.5,(s.w-.5)*.9);float t=l*.42;return x[k]+v*t-vec3(0.,3.4*t*t,0.);}void main(){u=uv;float l=fract(s.w*7.3+s.x+ze*2.3);vec4 c=viewMatrix*vec4(ort(l),1.),d=viewMatrix*vec4(ort(l+.03),1.);vec2 r=normalize(d.xy-c.xy+1e-5);float L=length(d.xy-c.xy)+.004;c.xy+=r*position.y*L*1.3+vec2(-r.y,r.x)*position.x*.0055;a=(1.-l*l);gl_Position=projectionMatrix*c;}",fragmentShader:"varying float a;varying vec2 u;void main(){gl_FragColor=vec4(vec3(9.,6.2,3.)*a*(1.-abs(u.x*2.-1.)),1.);}"}),new cn(1,1),9),re=22,Me=new Zn(new cn(1,1),new rn({transparent:!0,depthWrite:!1,blending:Ai,vertexShader:"varying vec2 u;varying vec3 f;void main(){u=uv*2.-1.;f=instanceColor;vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);float s=length(instanceMatrix[0].xyz);c.xy+=position.xy*s;c.z+=.035;gl_Position=projectionMatrix*c;}",fragmentShader:"varying vec2 u;varying vec3 f;void main(){float d=length(u);vec2 q=abs(u);float a=exp(-d*11.)*1.3+.55*exp(-q.x*46.)*exp(-q.y*4.5)+.55*exp(-q.y*46.)*exp(-q.x*4.5);a*=1.-smoothstep(.75,1.,d);gl_FragColor=vec4(f*a,1.);}"}),re);Me.instanceColor=new Kn(new Float32Array(re*3),3),Me.frustumCulled=!1,Me.renderOrder=10,e.add(Me);let q=p?22:10,Le=new Zn(new cn(1,1),new rn({transparent:!0,depthWrite:!1,uniforms:{t:{value:g},f:{value:new Oe}},vertexShader:"attribute vec4 d;varying vec2 u;varying float a;void main(){vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);float q=cos(d.x),s=sin(d.x);c.xy+=mat2(q,s,-s,q)*position.xy*d.y;u=uv;a=d.z*smoothstep(.15,.9,-c.z);gl_Position=projectionMatrix*c;}",fragmentShader:"varying vec2 u;varying float a;uniform sampler2D t;uniform vec3 f;void main(){float k=texture2D(t,u).a*a;gl_FragColor=vec4(f*(.55+.7*u.y),k);}"}),q);Le.geometry.setAttribute("d",new Kn(new Float32Array(q*4),4)),Le.frustumCulled=!1,Le.renderOrder=6,Le.visible=!1,e.add(Le);let _e={lampe:new F(1,1,1)};for(let w=0;w<5;w++)n("lila","lila"+w);for(let w=0;w<3;w++)n("champ","champ"+w);for(let w of["flasche","pumpe","pumpe_v","butter","butterstapel","butterfaecher","teller"])n(w);n("riese","riese",{lampe:new F(0,1,1)});for(let w=3;w<=10;w++)n("stange","stange"+w);let Ye=new ci,qt=new Oi({color:C(.21,.012,.46),roughness:.13,metalness:.08,clearcoat:1,clearcoatRoughness:.08,emissive:C(.026,.002,.07),side:En});qt.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("#include <opaque_fragment>",`
      float fres=pow(1.-abs(dot(geometryNormal,geometryViewDir)),2.3);
      vec3 ref=reflect(-geometryViewDir,normal);
      float band=1.-smoothstep(.015,.16,abs(ref.x-.44));
      outgoingLight+=vec3(.19,.038,.29)*fres+vec3(.49,.36,.70)*band*band;
      #include <opaque_fragment>`)};let Ge=new Pt(new cn(.128,.128),new rn({transparent:!0,depthWrite:!1,uniforms:{},vertexShader:"varying vec2 st;void main(){st=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 st;void main(){float d=length(st-vec2(.08,.0));gl_FragColor=vec4(.014,.004,.024,.79*(1.-smoothstep(.32,.96,d)));}"}));Ge.rotation.x=-Dn/2,Ye.add(Ge);let yt=new Pt(new pr(1,1,1,12,26,!0),qt),wt=new Zn(new qr(1,7,5),qt,16),gt=Array.from({length:2},()=>new Pt(new _a(1,.052,6,32),qt));Ye.add(yt,wt,...gt),Ye.visible=!1,e.add(Ye),yt.frustumCulled=wt.frustumCulled=!1;let ht=yt.geometry.attributes.position,mt=ht.array.slice(),Kt=new ot,ft;function ut(w,L){if(!ft){let me=L.geometry=L.geometry.clone(),ye=me.attributes,Xe=[],Ht=[];for(let Tt=0;Tt<ye.position.count;Tt++){let _r=ye.pa.getX(Tt);_r===11&&Xe.push(Tt),_r===25&&Ht.push(Tt)}ft={p:ye.position,alt:ye.position.array.slice(),eis:Xe,spiegel:Ht}}let{p:Q,alt:se,eis:A,spiegel:k}=ft,P=s.t,ae=.007*s.k;for(let me of k)Q.setY(me,se[me*3+1]+ae);for(let me of A){let ye=se[me*3],Xe=P*9+ye*180;Q.setXYZ(me,ye+.0018*sn(Xe),se[me*3+1]+ae+.0016*sn(Xe+2),se[me*3+2]+.001*Va(Xe))}Q.needsUpdate=!0,Ye.visible=!0,Ge.position.copy(L.position),Ge.position.y-=.051;let pe=L.position.y+.048+ae,he=w.y-pe,Ce=Math.sqrt(2*he/9.81),le=(.022+.004*sn(7*P))/Ce;for(let me=0;me<ht.count;me++){let ye=.5-mt[3*me+1],Xe=Math.sqrt(ye+.012)-.10954,Ht=P*20-9*Xe,Tt=.006*(1-.5*Xe)*(1+.095*sn(Ht)+.055*sn(1.8*Ht));ht.setXYZ(me,w.x+le*Ce*Xe+Tt*mt[me*3],w.y-he*ye,w.z+Tt*mt[me*3+2]+.001*sn(Ht*.75))}ht.needsUpdate=!0,yt.geometry.computeVertexNormals();let Fe=w.x+le*Ce;gt.forEach((me,ye)=>{let Xe=(P*3+ye*.5)%1;me.rotation.x=-Dn/2,me.position.set(Fe,pe+55e-5,w.z),me.scale.setScalar(.004+Xe*.022),me.scale.z*=1-Xe*.85});for(let me=0;me<16;me++){let ye=(xn(me+9)+P*(3+xn(me+3)))%1,Xe=me*2.4,Ht=.004+ye*.018,Tt=(7e-4+.001*xn(me+1))*(1-ye*.6);Kt.makeScale(Tt,1.45*Tt,Tt).setPosition(Fe+Ht*Va(Xe),pe+ye*(1-ye)*(.028+.037*xn(me+2)),w.z+Ht*sn(Xe)),wt.setMatrixAt(me,Kt)}wt.instanceMatrix.needsUpdate=!0}let vt=(()=>{let w=document.createElement("canvas");w.width=512,w.height=256;let L=w.getContext("2d");L.clearRect(0,0,512,256),L.fillStyle="#f6c012",L.font="400 210px Dreh,Impact,sans-serif",L.textAlign="center",L.textBaseline="middle",L.fillText("DEA",256,136);let Q=new Ui(w);return Q.colorSpace=Tn,Q.anisotropy=8,Q})(),un=null;if(v){un=new Pt(new pr(.0925,.0965,.044,20,1,!0,-.42,.84),Z(new $n({map:vt,transparent:!0,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2})));let w=hn.frau.gelenk[Wt.Head];un.position.set(0-w[0],.728-w[1],.0135-w[2]),un.rotation.x=-.2,v.b[Wt.Head].add(un),un.frustumCulled=!1}let Ze=(w,L,Q)=>new F(w,L,Q),Xt=w=>w.g.rotation.y,V=(w,L)=>Ze(0,0,0).setFromMatrixPosition(c(w,L).matrixWorld),Zt=(w,L)=>L.applyAxisAngle(au,Xt(w)),Mt=(w,L,Q=-1)=>Zt(w,Ze(L==="Left"?.7:-.7,Q,-.15)),Lt=0,Se=0,$t=0,He=0,je=0,R=0,y=new ot,J=new on,de=new ot().makeScale(0,0,0),ue={lila(w,L="Left",Q={}){if(!w.g.visible||Lt>4)return;let se=L==="Left"?1:-1,A=Q.hoch?.2:0,k=V(w,"Neck").add(Zt(w,Ze(se*(Q.x??.23),-.17+A+.035*sn(s.s*Dn)+(Q.y||0),Q.z??.3)));h(w,L,k,Mt(w,L),Q.w??.96),Ln(w,L[0],"latte"),w.g.updateMatrixWorld(!0);let P=t["lila"+Lt++],ae=Fr(w,L[0],Ze(0,0,0));P.visible=!0,P.position.copy(ae).add(Ze(0,.012,0)),P.rotation.set(.1*sn(s.s*Dn/2),Xt(w),.1*sn(s.s*Dn)*se)},champ(w,L="Right",Q={}){if(!w.g.visible||Se>2)return;let se=L==="Left"?1:-1,A=V(w,"Neck").add(Zt(w,Ze(se*.27,.3+.05*sn(s.s*Dn),.2)));h(w,L,A,Mt(w,L,-.3),.97),Ln(w,L[0],"griff"),w.g.updateMatrixWorld(!0);let k=t["champ"+Se],P=Fr(w,L[0],Ze(0,0,0));k.visible=!0,k.rotation.set(.1,Xt(w),-se*.12+.1*sn(s.s*Dn/2),"YXZ"),k.position.copy(P).add(Ze(0,-.215,0).applyEuler(k.rotation)),$e.visible=!0,$e.material.uniforms.x.value[Se++].set(.004,.4,0).applyEuler(k.rotation).add(k.position)},faecher(w,L="Right",Q={}){if(!w.g.visible||$t>3)return;let se=L==="Left"?1:-1,A=sn(s.s*Dn),k=V(w,"Neck").add(Zt(w,Ze(se*(.2+.05*A),-.02+.03*A,.3)));h(w,L,k,Mt(w,L),.96),Ln(w,L[0],"griff"),w.g.updateMatrixWorld(!0);let P=G[$t++];P.visible=!0,P.position.copy(Fr(w,L[0],Ze(0,0,0))),P.rotation.set(-.15,Xt(w)-se*.15,-se*.1+.28*A,"YXZ")},pumpe(w,L={}){if(!w.g.visible)return;let Q=jl(0,.12,s.s%2)*(1-jl(.12,.34,s.s%2)),se=Zt(w,Ze(.42+.05*sn(s.s*Dn/2),1,.28)).normalize(),A=V(w,"Neck").add(Zt(w,Ze(-.17,-.3,.27)));h(w,"Right",A,Mt(w,"Right",-.4),1),Ln(w,"R","griff"),w.g.updateMatrixWorld(!0);let k=Fr(w,"R",Ze(0,0,0)),P=t.pumpe,ae=t.pumpe_v;J.setFromUnitVectors(Ze(0,0,1),se),P.visible=ae.visible=!0,P.quaternion.copy(J),ae.quaternion.copy(J);let pe=Ze(0,-.03,-.075).applyQuaternion(J);P.position.copy(k).sub(pe),ae.position.copy(P.position).addScaledVector(se,-.075*Q),h(w,"Left",Ze(0,0,.325).applyQuaternion(J).add(ae.position),Mt(w,"Left"),1),Ln(w,"L","griff");let he=L.schuss&&s.s%4<.35?1-s.s%4/.35:0;he>0&&je<re&&ue.funkel(Ze(0,.052,.72).applyQuaternion(J).add(P.position),1.1*he,C(26*he,15*he,6*he))},butterTelefon(w){let L=V(w,"Head"),Q=.006*sn(s.s*Dn),se=t.butterstapel;se.visible=!0,se.scale.setScalar(1.05),se.position.copy(L).add(Zt(w,Ze(-.17,.028+Q,.016))),se.rotation.set(0,Xt(w)+.31,Dn/2+.17+.035*sn(s.s*Dn),"YXZ");let A=new on().setFromEuler(new Cn(-.05,Xt(w)+1.36,.1,"YXZ"));h(w,"Right",L.add(Zt(w,Ze(-.237,-.064+Q,.047))),Mt(w,"Right",-.74),1,Yl("R",A)),Ln(w,"R",[.3,.23,.24,.25,.31]),w.g.updateMatrixWorld(!0)},butterFaecher(w,L="Left"){let Q=L==="Left"?1:-1,se=sn(s.s*Dn),A=V(w,"Neck").add(Zt(w,Ze(Q*(.21+.05*se),-.08+.04*se,.33)));h(w,L,A,Mt(w,L),1),Ln(w,L[0],"griff"),w.g.updateMatrixWorld(!0);let k=t.butterfaecher;k.visible=!0,k.position.copy(Fr(w,L[0],Ze(0,0,0))),k.rotation.set(-.12,Xt(w)-Q*.15,-Q*.1+.25*se,"YXZ")},butterRegen(w){let L=s.s*2%1,Q=jl(0,.5,L)*(1-jl(.55,1,L)),se=V(w,"Neck"),A=se.clone().add(Zt(w,Ze(.05,-.3,.38))),k=t.butterstapel;h(w,"Left",A.clone().add(Zt(w,Ze(.055,-.045,-.02))),Mt(w,"Left"),1),Ln(w,"L","offen"),k.visible=!0,k.scale.setScalar(1.22),k.position.copy(A),k.rotation.set(.12,Xt(w)+.15,0,"YXZ");let P=A.clone().add(Zt(w,Ze(-.06+.03*Q,.125+.05*Q,-.02+.17*Q)));h(w,"Right",P,Mt(w,"Right",-.5),1),Ln(w,"R","offen"),xe.visible=!0;let ae=xe.count,pe=s.s*4;for(let he=0;he<ae;he++){let Ce=Yd(pe)-he,le=(pe-Ce)*.25*60/95;if(Ce<0||le<0){xe.setMatrixAt(he,de);continue}let Fe=Ze((xn(Ce)-.5)*2,2+xn(Ce+3)*1.7,.25+xn(Ce+7)*1).applyAxisAngle(au,Xt(w)),me=A.clone().add(Ze(0,.08,0)).addScaledVector(Fe,le);me.y-=4.9*le*le,me.y<.01&&(me.y=.008),J.setFromEuler(new Cn(me.y<.012?0:le*(7+xn(Ce+1)*6),xn(Ce+2)*6,me.y<.012?0:le*(4+xn(Ce+5)*5))),y.compose(me,J,Ze(1,1,1)),xe.setMatrixAt(he,y)}xe.instanceMatrix.needsUpdate=!0},geld(w=1,L=-3.4){Y.visible=!0,Y.material.uniforms.m.value.set(0,0,L),Y.material.uniforms.an.value=w},berg(w,L,Q=0){ie.visible=!0,ie.position.set(w,0,L),ie.rotation.y=Q},qualm(w=1){if(!D.visible)return;Le.visible=!0;let L=Le.geometry.attributes.d,Q=Ze(0,0,0);for(let se=0;se<q;se++){let A=(xn(se+.5)+s.t*(.55+.3*xn(se+2)))%1,k=se%2?1:-1;Q.set(k*(.86+A*.5*xn(se+4)),.18+A*(.55+xn(se+6)*.7),-1.42-A*(1.4+xn(se+8)*1.6)).applyAxisAngle(au,D.rotation.y).add(D.position),Le.setMatrixAt(se,y.makeTranslation(Q.x,Q.y,Q.z)),L.setXYZW(se,xn(se+3)*6+s.t*(xn(se)-.5),.5+A*2.3,sn(Dn*Math.pow(A,.6))*.55*w,0)}L.needsUpdate=Le.instanceMatrix.needsUpdate=!0,Le.material.uniforms.f.value.copy(a[1]).multiplyScalar(.1).add(new Oe().copy(a[2]).multiplyScalar(.08)).add(new Oe().copy(a[0]).multiplyScalar(.1))},wald(w){for(let[L,Q,se,A]of w){if(R>=M.length-6)break;let k=t["stange"+(3+R)],P=M[6+R++];if(!k||!P)break;let ae=L*Xd(1,s.breit,.75);k.visible=P.visible=!0,k.position.set(ae,(A||0)+.54,Q),k.scale.set(1.1,1.55,1.1),k.rotation.set(-.08,.12*sn(ae*3),.1*sn(s.s*Dn/4+L*2),"YXZ"),P.quaternion.copy(k.quaternion),P.position.set(0,.78,0).applyQuaternion(k.quaternion).add(k.position),P.scale.set(L>0?-1.12:1.12,1.12,1),P.userData.u.ze.value=s.t+L,P.userData.u.wu.value=1,P.material.map.offset.set(se%3/3,se<3?.5:0)}},funkel(w,L,Q){je>=re||(Me.setMatrixAt(je,y.makeScale(L,L,L).setPosition(w)),Me.setColorAt(je++,Q))},eis(){for(let[w,L]of[...d,v].entries()){if(!L||!L.g.visible)continue;let Q=L.g.position.distanceTo(r.position),se=Zd(Q*.036,.022,.22)*(r.fov/38);(L===v?[["Head",.075,-.045,.03],["Hips",.02,.07,.13],["LeftForeArm",0,-0,0,"LeftHand"]]:[["Spine1",.004,w===1?-.02:.03,.215],["Spine1",.055,.09,.17],["Spine1",-.05,.05,.19],["LeftHand",0,.02,0],["RightHand",0,.02,0]]).forEach(([k,P,ae,pe],he)=>{let Ce=(s.t*(1.1+.5*xn(he+w*7))+xn(he*3+w))%1,le=Ce<.22?sn(Ce/.22*Dn):0;if(le<.05)return;let Fe=Ze(P,ae,pe).applyMatrix4(c(L,k).matrixWorld);ue.funkel(Fe,se*(.6+.6*le),C(5*le,5*le,5.6*le))})}},michelle(w,L,Q,se="sal1",A=0,k={}){if(v)return f(v,{x:w,z:L,r:Q,c:se,ab:A,h:[["offen","locker","zeig"],["offen","hoernli","locker"]],froh:.45,wi:1.1,bl:.55,hoch:.3,...k})},becher(w,L,Q,se,A=-1.35){let k=t.riese,P=t.teller;k.visible=P.visible=!0;let ae=s.t*.35;for(let ye of[k,P])ye.position.set(w,0,L),ye.rotation.y=ae;k.material.userData.u.lampe.value.x=Xd(Q,se,s.k),P.material.userData.u.lampe.value.z=3+3*o(0,3);let pe=s.s*Dn,he=.88+.13*sn(pe*.5),Ce=.335+(he-.1)*.127+.03,le=A+Dn+.42*sn(pe)+.05,Fe=.86,me=ue.michelle(w-sn(A)*-Fe*-1,L+Va(A)*-Fe*-1,A,"steh",2,{eng:1,wi:1.5,bl:.35,froh:.6});return{ho:he,ra:Ce,w:pe}}};return{A:ue,vorher:()=>{Lt=Se=$t=He=je=R=0;for(let w of G)w.visible=!1;Y.visible=ie.visible=xe.visible=$e.visible=Le.visible=Ye.visible=!1,$e.material.uniforms.x.value.forEach(w=>w.set(0,-9,0))},nachher:()=>{ue.eis();for(let w=je;w<re;w++)Me.setMatrixAt(w,de);if(Me.instanceMatrix.needsUpdate=Me.instanceColor.needsUpdate=!0,Me.count=re,Y.visible){let w=Y.material.uniforms;w.ze.value=s.t,w.li.value.copy(a[1]).add(a[2]).multiplyScalar(.1).add(new Oe(.62,.58,.52))}$e.material.uniforms.ze.value=s.t},giessen:ut,v:Ze,or:V,dr:Zt,pol:Mt,D:t}}var Kd=60/95,Ql=Kd*4,ou=.15,lu=68,lt=Math.sin,zn=Math.cos,Rt=Math.PI,Ur=Math.abs,Xn=Math.min,Rn=Math.max,Gi=Math.floor,gi=(i,e=0,t=1)=>i<e?e:i>t?t:i,z=(i,e,t)=>i+(e-i)*t,Gt=(i,e,t)=>(t=gi((t-i)/(e-i)),t*t*(3-2*t)),mi=i=>{let e=lt(i*127.1+311.7)*43758.5453;return e-Gi(e)},Ga=(i,e=0)=>lt(i*1.7+e)*.5+lt(i*2.9+e*2.3)*.3+lt(i*5.3+e*4.1)*.2,nt=(i,e,t)=>new Oe().setRGB(i,e,t,Ar),Bs=i=>new Oe(i),V1=["#f8d6b4","#efc096","#d89e6e","#a86e46","#7c4c2e"],G1=["#1a1a24","#2a1c18","#4a2c1a","#7a4a22","#c88a3a","#f0cc6a","#b84a1e","#9a9aa8","#ff7ab8","#4ab4f0"],ec=["#f4f6fc","#1f2433","#8a94ac","#e0143c","#ff8a2a","#ffd24a","#3ab86a","#0f5a4a","#22b8b0","#3a8af0","#2c4482","#7a4af0","#ff7ab8","#8a5a30"];async function $d(i){let e=i.weg||"./",t=i.stufe??2,n=new Hl({canvas:i.leinwand,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!i.fest});n.shadowMap.enabled=!0,n.shadowMap.type=Xr,n.toneMapping=Ei,n.outputColorSpace=Ar,n.info.autoReset=!1;let r=new Kl(n,{msaa:t>1?4:t?2:0,dof:t>1?22:t?12:0}),s=new Wr;s.background=new Oe(0,0,0);let a=new Bn(35,1,.06,140),o=0,l=()=>i.fort?.(Xn(1,++o/21)),c=(x,E={})=>new Promise((ne,fe)=>new Ma().load(e+x,ee=>{ee.anisotropy=8,Object.assign(ee,E),l(),ne(ee)},null,fe));await Promise.all([Dd(e,l,Oa),su(e,l,Oa),su(e,l,Oa,"haare_f")]);let h=await(await fetch(e+"saetze.json")).json(),[f,u,d,v,M,p]=await Promise.all([c("haut_f.webp"),c("haut_h.webp"),c("haut_d.webp"),c("druck.webp"),c("graffiti.webp"),fetch(e+"lippen.bin").then(x=>x.arrayBuffer())]),g=new Uint8Array(p),b=Od(t?512:256),N={};for(let[x,E,ne]of[["p","perron",.75],["u","unterfuehrung",.9],["v","vorplatz",1]])N[x]=await Bd(e,E,h,{gunzipSync:Oa,ra:b,at:M,N:t?2048:1024,naess:ne}),N[x].visible=!1,s.add(N[x]),l();let C=kd(N),I=await Promise.all([c("../fest/nacht.webp"),c("../fest/stadt.webp")]).then(([x,E])=>{let ne=new pr(72,72,43,48,1,!0,-2,4),fe=new Pt(ne,new rn({side:kn,depthWrite:!1,uniforms:{a:{value:x},b:{value:E},h:{value:s.background}},vertexShader:"varying vec2 u;void main(){u=vec2(1.-uv.x,uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D a;uniform sampler2D b;uniform vec3 h;void main(){vec3 c=texture2D(a,u).rgb,d=texture2D(b,u).rgb;float r=smoothstep(0.,.05,u.x)*smoothstep(1.,.95,u.x);gl_FragColor=vec4(h+(c*c*1.5+d*d*1.6)*r,1.);}"}));return fe.position.set(0,19.5,-4),fe.renderOrder=-5,fe.visible=!1,s.add(fe),fe}).catch(()=>null),T=x=>{let E=new Sa(16777215,0,26,.55,.75,2);return s.add(E,E.target),x&&(E.castShadow=!0,E.shadow.mapSize.set(t>1?2048:1024,t>1?2048:1024),E.shadow.camera.near=.8,E.shadow.camera.far=18,E.shadow.bias=-6e-4,E.shadow.normalBias=.012,E.shadow.radius=3),E},m=T(1),S=T(),U=T(),D=tu.value,W={},Z,O,Y=(x,E=1.35,ne=0)=>{Z??(Z=new Nr(24,{type:Un})),O??(O=new mr(.1,120,Z));let fe=[];for(let ee=0;ee<3;ee++){D.forEach((it,et)=>it.setScalar(et===ee?1:0)),ka.value=ee?0:.4,O.position.set(0,E,ne),O.update(n,s);let be=24,Ie=Array.from({length:9},()=>[0,0,0]),ge=new Float32Array(be*be*4),Ue=0;for(let it=0;it<6;it++){n.readRenderTargetPixels(Z,0,0,be,be,ge,it);for(let et=0;et<be;et++)for(let ze=0;ze<be;ze++){let Je=(ze+.5)/be*2-1,Be=(et+.5)/be*2-1,st=[[-1,-Be,Je],[1,-Be,-Je],[-Je,1,Be],[-Je,-1,-Be],[-Je,-Be,1],[Je,-Be,-1]][it],at=Math.hypot(...st),[Ct,Nt,zt]=st.map(Vt=>Vt/at),kt=4/(at*at*at*be*be);Ue+=kt;let an=[.282095,.488603*Nt,.488603*zt,.488603*Ct,1.092548*Ct*Nt,1.092548*Nt*zt,.315392*(3*zt*zt-1),1.092548*Ct*zt,.546274*(Ct*Ct-Nt*Nt)],fn=(et*be+ze)*4;for(let Vt=0;Vt<9;Vt++)for(let jt=0;jt<3;jt++)Ie[Vt][jt]+=Xn(ge[fn+jt],40)*an[Vt]*kt}}fe.push(Ie)}return fe},j=x=>{for(let E in N)N[E].visible=E===x;I&&(I.visible=x==="v")},te=nt(1,1,1),G=(x,E,ne,fe,ee,be)=>[te,x,E,ne,fe,ee,be,te],ce={haut:u,druckT:v},$=[ts({...ce,kopf:"mamba",morph:1,pal:G(nt(.014,.014,.016),nt(.011,.012,.015),nt(.75,.75,.73),nt(.02,.024,.032),nt(.018,.013,.01),nt(.7,.52,.41)),gold:1,druck:-1,teile:["haende","dekollete","hoodie","kapuze","kordel","tasche","trainer","streifen","schuh","senkel","muetze_m","bommel","brille_m","kette_m","panzer_m","schmuck"],pelze:["bart_m","braue_m"]}),ts({...ce,kopf:"jeko",morph:1,druck:1,pal:G(nt(.13,.045,.42),nt(.1,.105,.12),nt(.75,.18,.02),nt(.55,.012,.03),nt(.055,.028,.013),nt(.86,.72,.64)),teile:["haende","dekollete","hoodie","kapuze","kordel","tasche","shorts","beine","schuh","senkel","hoerer_j","kette_m","panzer_m","schmuck"],gold:1,pelze:["haar_j","bart_sj","braue_j"],groesse:1.05}),ts({...ce,kopf:"maho",morph:1,druck:0,pal:G(nt(.42,.012,.022),nt(.035,.065,.17),nt(.75,.75,.73),nt(.48,.012,.022),nt(.02,.012,.008),nt(.66,.48,.36)),teile:["haende","arme","dekollete","trikot","kragen_t","jeans","schuh","senkel","kappe_m","kette_t","kette_h","panzer_t","schmuck"],gold:1,pelze:["haar_h","bart_sh","bart_z","braue_h"],groesse:.98})],ie=(x,E,ne,fe=-1,ee=1,be)=>ts({...ce,haut:x==="afro"?d:u,kopf:x+(t>1,"_g"),druck:fe,pal:ne,teile:["haende_g","schuh_g",...E],pelze:be,groesse:ee}),ve=nt(.03,.03,.034),xe=nt(.72,.72,.7),$e=nt(.78,.62,.52),re=nt(1,1,1),Me=nt(.55,.38,.27),q=[ie("afro",["puffer_g","kragen_p","trainer_g","muetze_a","kette_p"],G(nt(.55,.17,.01),ve,xe,ve,ve,re)),ie("neutral",["hoodie_g","kapuze","jeans_g","muetze_n","brille_n"],G(nt(.02,.09,.055),nt(.04,.06,.13),xe,nt(.02,.09,.055),ve,Me),3),ie("afro",["trikot_g","arme_g","shorts_g","beine_g","kappe_a"],G(xe,ve,nt(.5,.01,.02),ve,ve,re),6,1.03),ie("neutral",["puffer_g","kragen_p","jeans_g","kappe_n"],G(nt(.02,.05,.28),ve,xe,xe,ve,$e),-1,.96),ie("neutral",["hoodie_g","kapuze","trainer_g","hoerer_n","brille_n"],G(nt(.35,.33,.3),ve,nt(.4,.02,.02),nt(.02,.02,.02),nt(.05,.03,.01),$e),4,1.01,["haar_n"]),ie("neutral",["trikot_g","arme_g","jeans_g","kappe_n","bart_n".slice(0,0)||"brille_n"],G(ve,ve,ve,ve,ve,Me),5,1.02),ie("neutral",["puffer_g","kragen_p","trainer_g","brille_n","hoerer_n"],G(nt(.05,.05,.055),nt(.06,.055,.05),xe,ve,nt(.25,.24,.22),$e),7,.99,["haar_n"]),ie("afro",["trikot_g","arme_g","jeans_g","hoerer_n".replace("_n","_n")],G(ve,nt(.05,.05,.06),xe,ve,ve,re),5,1)],Le=ts({frau:1,haut:f,druckT:v,druck:8,kopf:"michelle",morph:1,iris:nt(.05,.13,.05),pal:G(nt(.012,.045,.26),te,nt(.012,.012,.016),nt(.014,.03,.13),nt(.115,.03,.01),nt(.96,.9,.86)),teile:["haende_f","dekollete_f","anzug_f","zip_f","stiefel_f","sohle_f","creolen_f","reifen_f","guertel_f","kappe_f","brille_f"],pelze:["braue_f","haar_f"],groesse:1.02}),_e=i.figur||[1,3,2,0,0,2,3,1,5,1,10,0,0,0],Ye=_e[0],qt=Ye>2,Ge=Bs(V1[Ye]),yt=qt?nt(.105,.045,.022):nt(.66,.42,.3),wt=_e[5],gt=wt===2?["muetze_n"]:wt===6?["hoerer_n"]:wt?["kappe_n"]:[],ht=[["hoodie","kapuze","kordel","tasche"],["trikot","kragen_t","arme","dekollete"],["puffer","kragen_p"]][_e[7]%3],mt=[["jeans"],["trainer"],["shorts","beine"]][_e[9]%3],Kt=ts({...ce,haut:qt?d:u,kopf:"neutral",morph:1,druck:_e[7]%3===2?-1:2,pal:G(Bs(ec[_e[8]%14]),Bs(ec[_e[10]%14]),Bs(ec[_e[11]%14]),Bs(ec[_e[6]%14]),Bs(G1[_e[2]%10]),nt(gi(Ge.r/yt.r,.2,1.5),gi(Ge.g/yt.g,.2,1.5),gi(Ge.b/yt.b,.2,1.6))),teile:["haende","schuh","senkel",...ht,...mt,...gt,..._e[3]?["brille_n"]:[],..._e[16]===3?["kette_t"]:[]],pelze:["braue_n",..._e[1]&&wt!==2&&(!wt||wt===6)?["haar_n"]:_e[1]?["haar_u"]:[],..._e[4]?["bart_n"]:[]]});Kt.o.pelze.length;let ft=[...$,...q,Kt,Le];t<2&&q.forEach(x=>x.fern.castShadow=!1),ft.forEach(x=>{x.g.visible=!1,x.boden=(x.o.frau?.856:.8347)*(x.o.groesse||1),s.add(x.g),x.pelz=x.netze.find(E=>E!==x.fern&&!x.nah.includes(E)),x.haare=[...x.o.pelze||[],...x===Le?["wimper_f"]:[]].map(E=>Wd(E,x,x.o.pal[5],{teil:(x===Kt||x===Le||$.includes(x)?1:.4)*(t>1?1:t?.6:.3)})),x.haare.forEach(E=>s.add(E))});let ut={},vt=(x,E=x,ne={})=>{let fe=Nd(x,{haut:u,druckT:v,...ne});return fe.visible=!1,s.add(fe),ut[E]=fe,fe},un=G(nt(.1,.01,.22),te,te,te,te,te),Ze=new ci;s.add(Ze),Ze.visible=!1;let Xt=vt("auto","auto",{pal:un,lack:1});Ze.add(Xt),Xt.visible=!0;let V=Xt.material.userData.u.lampe.value,Zt=[[.86,1.52],[-.86,1.52],[.86,-1.42],[-.86,-1.42]].map(([x,E],ne)=>{let fe=vt("rad","rad"+ne);return fe.visible=!0,fe.position.set(x,.34,E),Ze.add(fe),fe});{let x=document.createElement("canvas");x.width=600,x.height=400;let E=x.getContext("2d");E.fillStyle="#e8e8e4",E.font="400 74px Dreh,Impact,sans-serif",E.textAlign="center",E.fillText("ULTIMATES",300,96),E.font="700 40px Inter,sans-serif",E.fillText("SZENE 7   TAKE 99",300,196),E.fillText("REGIE  M. FUCHS",300,276),E.fillText("BAHNHOF LUZERN",300,352);for(let ee of[126,222,300])E.fillRect(24,ee,552,4);let ne=new Ui(x),fe=new Pt(new cn(.29,.193),new $n({map:ne,transparent:!0,roughness:.9}));fe.visible=!1,fe.position.set(.0204,1.42,.4668),fe.rotation.y=.06,s.add(fe),ut.schrift=fe}let Mt={value:new Oe(9,8.6,8)};for(let x of["kamera","megafon","klappe","klappe_arm","blaster","stuhl","stange"])vt(x);vt("kamera","kamera2"),vt("stange","stange2");for(let x=0;x<3;x++)vt("softbox","sb"+x,{lampF:Mt.value});for(let x=0;x<4;x++)vt("fresnel","fr"+x,{lampF:Mt.value});for(let x=0;x<6;x++)vt("taube","ta"+x);let Lt=new Pt(new cn(3.6,6.6),new rn({transparent:!0,depthWrite:!1,blending:Ai,uniforms:{f:{value:new Oe}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform vec3 f;void main(){vec2 q=abs(u)-vec2(.42,.62);float d=length(max(q,0.))+min(max(q.x,q.y),0.);float a=exp(-abs(d)*7.);gl_FragColor=vec4(f*a*(1.-smoothstep(.75,1.,max(abs(u.x),abs(u.y)))),1.);}"}));Lt.rotation.x=-Rt/2,Lt.position.y=.015,Ze.add(Lt),Vd(Ze);let Se=(()=>{let x=document.createElement("canvas");x.width=1536,x.height=512;let E=x.getContext("2d"),ne=(Ie,ge)=>{E.save(),E.translate(Ie%3*512,Gi(Ie/3)*256),E.beginPath(),E.rect(0,0,512,256),E.clip(),ge(),E.restore()};ne(0,()=>{E.fillStyle="#d5121e",E.fillRect(0,0,512,256),E.fillStyle="#fff",E.fillRect(226,48,60,160),E.fillRect(176,98,160,60)}),ne(1,()=>{E.fillStyle="#1f6fd0",E.fillRect(0,0,256,256),E.fillStyle="#f6f7fa",E.fillRect(256,0,256,256)});let fe=(Ie,ge,Ue)=>{E.fillStyle="#fff",E.beginPath(),E.moveTo(Ie-Ue*.42,ge-Ue*.5),E.lineTo(Ie+Ue*.42,ge-Ue*.5),E.lineTo(Ie+Ue*.3,ge+Ue*.6),E.lineTo(Ie-Ue*.3,ge+Ue*.6),E.fill(),E.beginPath(),E.roundRect(Ie-Ue*.5,ge-Ue*.68,Ue,Ue*.2,Ue*.05),E.fill(),E.fillStyle="#b4141e",E.fillRect(Ie-Ue*.38,ge-Ue*.12,Ue*.76,Ue*.34)};ne(2,()=>{E.fillStyle="#b4141e",E.fillRect(0,0,512,256),fe(256,130,150)});let ee=(Ie,ge,Ue,it)=>{E.fillStyle=it;for(let[et,ze]of[[-90,1],[-50,.9],[-130,.9],[-12,.7],[-168,.7],[22,.42],[158,.42]]){let Je=et*Rt/180,Be=[],st=[];for(let at=0;at<13;at++){let Ct=at/12,Nt=lt(Rt*Ct**.8)*.13*ze*Ue*(1+.25*(at%2)),zt=Ie+zn(Je)*Ct*ze*Ue,kt=ge+lt(Je)*Ct*ze*Ue;Be.push([zt-lt(Je)*Nt,kt+zn(Je)*Nt]),st.push([zt+lt(Je)*Nt,kt-zn(Je)*Nt])}E.beginPath(),[...Be,...st.reverse()].forEach((at,Ct)=>Ct?E.lineTo(...at):E.moveTo(...at)),E.fill()}E.fillRect(Ie-4,ge,8,Ue*.42)};ne(3,()=>{let Ie=E.createLinearGradient(0,0,512,0);Ie.addColorStop(0,"#0d8a3c"),Ie.addColorStop(.5,"#f2c410"),Ie.addColorStop(1,"#d0141e"),E.fillStyle=Ie,E.fillRect(0,0,512,256),ee(256,160,120,"#0a2814")}),ne(4,()=>{E.fillStyle="#0d0d10",E.fillRect(0,0,512,256),E.fillStyle="#f4f2ea",E.beginPath(),E.arc(256,104,70,0,7),E.fill(),E.beginPath(),E.roundRect(214,140,84,62,12),E.fill(),E.fillStyle="#0d0d10";for(let Ie of[-1,1])E.beginPath(),E.ellipse(256+Ie*28,108,19,22,Ie*.2,0,7),E.fill();E.beginPath(),E.moveTo(256,128),E.lineTo(246,148),E.lineTo(266,148),E.fill();for(let Ie=0;Ie<5;Ie++)E.fillRect(224+Ie*15,168,4,34)}),ne(5,()=>{E.fillStyle="#3a12a0",E.fillRect(0,0,512,256),E.fillStyle="#ffd24a",E.font='900 92px "Dela Gothic One",Impact,sans-serif',E.textAlign="center",E.textBaseline="middle",E.fillText("ULTIS",256,134)});let be=new Ui(x);return be.anisotropy=8,be.colorSpace=Tn,be})(),$t=x=>{let E=new cn(1.35,.82,26,12);E.translate(.675+.012,1.3,0);let ne={ze:{value:0},wu:{value:1}},fe=new $n({map:Se.clone(),side:En,roughness:.75});fe.map.repeat.set(1/3,1/2),fe.map.offset.set(x%3/3,x<3?.5:0),fe.map.needsUpdate=!0,fe.emissive=new Oe(.1,.1,.1),fe.emissiveMap=fe.map,fe.onBeforeCompile=be=>{Object.assign(be.uniforms,ne,{sh:Vi.sh}),be.vertexShader=`uniform float ze;uniform float wu;
`+be.vertexShader.replace("#include <beginnormal_vertex>","float fx=position.x/1.35;float ph=position.x*5.2-ze*7.5;float am=.115*fx*wu;vec3 objectNormal=normalize(vec3(-am*5.2*cos(ph+position.y*1.6),-am*1.6*cos(ph+position.y*1.6),1.));").replace("#include <begin_vertex>","vec3 transformed=position+vec3(-.06*fx*fx*wu*(1.+.5*sin(ze*3.)),-.10*fx*fx+.03*fx*sin(ph*.7),am*sin(ph+position.y*1.6)+am*.4*sin(ph*2.1+position.y*4.));"),be.fragmentShader=`uniform vec3 sh[9];
`+be.fragmentShader.replace("#include <aomap_fragment>","{vec3 wn=inverseTransformDirection(normal,viewMatrix);reflectedLight.indirectDiffuse+=max(vec3(0.),sh[0]*.886+1.023*(sh[1]*wn.y+sh[2]*wn.z+sh[3]*wn.x))*material.diffuseColor*.55;}")},fe.customProgramCacheKey=()=>"fahne";let ee=new Pt(E,fe);return ee.castShadow=!0,ee.frustumCulled=!1,ee.visible=!1,ee.userData.u=ne,s.add(ee),ee},He=[0,1,2,3,4,5,0,1,2,5,1,3,4,2].map($t),je=$t(1),R=(()=>{let ne=new An,fe=new Float32Array(560*3),ee=new Float32Array(560*3),be=new Float32Array(560*2),Ie=[];for(let ze=0;ze<55;ze++)for(let Je=0;Je<10;Je++){let Be=ze*10+Je,st=ze*10+(Je+1)%10;Ie.push(Be,st,Be+10,st,st+10,Be+10)}for(let ze=0;ze<56;ze++)for(let Je=0;Je<10;Je++)be.set([ze/56,Je/10],(ze*10+Je)*2);ne.setAttribute("position",new It(fe,3)),ne.setAttribute("normal",new It(ee,3)),ne.setAttribute("uv",new It(be,2)),ne.setIndex(Ie);let ge=new Oi({color:nt(.012,.013,.016),roughness:.28,clearcoat:.6,clearcoatRoughness:.25});ge.onBeforeCompile=ze=>{Object.assign(ze.uniforms,{sh:Vi.sh}),ze.fragmentShader=`uniform vec3 sh[9];varying vec2 sU;
`+ze.fragmentShader.replace("#include <normal_fragment_maps>","{vec2 q=sU*vec2(230.,14.);q.x+=.5*mod(floor(q.y),2.);vec2 c=fract(q)-.5;normal=normalize(normal+.35*vec3(c.x,c.y,0.)*smoothstep(.1,.5,length(c)));diffuseColor.rgb*=.6+.8*(1.-smoothstep(.2,.55,length(c)));}").replace("#include <aomap_fragment>","{vec3 wn=inverseTransformDirection(normal,viewMatrix);reflectedLight.indirectDiffuse+=max(vec3(0.),sh[0]*.886+1.023*(sh[1]*wn.y+sh[2]*wn.z+sh[3]*wn.x))*material.diffuseColor*.32;}"),ze.vertexShader=`varying vec2 sU;
`+ze.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sU=uv;`)},ge.customProgramCacheKey=()=>"schlange";let Ue=new Pt(ne,ge);Ue.castShadow=!0,Ue.frustumCulled=!1,Ue.visible=!1,s.add(Ue);let it=[0,1].map(()=>{let ze=new Pt(new qr(.0034,8,6),new $i({color:nt(.9,.5,.02)}));return Ue.add(ze),ze}),et=new Pt(new Ti(.004,.0015,.05),new $i({color:nt(1.2,.02,.03)}));return Ue.add(et),{s:Ue,neu(ze,Je){let Be=ze.b,st=(jt,nn,ri,Yn)=>new F(nn,ri,Yn).applyMatrix4(Be[Wt[jt]].matrixWorld),at=lt(Je*1.3),Ct=[st("LeftArm",.1,-.16+.02*at,.04),st("LeftArm",.05,-.02,.085),st("LeftShoulder",.13,.085,.045),st("Neck",.085,.03,-.045),st("Neck",-.015,.035,-.125),st("Neck",-.115,.02,-.05),st("RightShoulder",-.13,.095,.075),st("RightShoulder",-.15,0,.17),st("RightShoulder",-.14+.02*at,-.1,.19),st("RightShoulder",-.09+.03*at,-.15+.02*lt(Je*2),.225),st("RightShoulder",-.05+.05*at,-.1+.02*lt(Je*2),.29),st("RightShoulder",-.04+.08*at,-.05+.03*lt(Je*2),.36)],Nt=new xa(Ct,!1,"centripetal"),zt=new F(0,1,0),kt=new F,an=new F,fn=new F,Vt=new F;for(let jt=0;jt<56;jt++){let nn=jt/55;Nt.getPointAt(nn,kt),Nt.getTangentAt(nn,an),fn.crossVectors(an,zt).normalize(),Vt.crossVectors(fn,an).normalize(),zt.copy(Vt);let ri=(.021*Gt(0,.35,nn)+.004)*(nn>.9?z(1,1.32,lt((nn-.9)*10*Rt)):1)*(nn>.985?.45:1)*(nn>.86&&nn<.92?.86:1),Yn=nn>.9?.72:1;for(let si=0;si<10;si++){let Fn=si/10*2*Rt,yi=zn(Fn),Ci=lt(Fn),sr=(jt*10+si)*3;for(let[ar,zr,Wi]of[[0,fn.x,Vt.x],[1,fn.y,Vt.y],[2,fn.z,Vt.z]])fe[sr+ar]=kt.getComponent(ar)+(zr*yi+Wi*Ci*Yn)*ri,ee[sr+ar]=zr*yi+Wi*Ci}jt===53&&(it[0].position.copy(kt).addScaledVector(fn,.021).addScaledVector(Vt,.01),it[1].position.copy(kt).addScaledVector(fn,-.021).addScaledVector(Vt,.01)),jt===55&&(et.position.copy(kt).addScaledVector(an,.02),et.lookAt(kt.clone().add(an)),et.visible=Je*1.6%1<.28)}ne.attributes.position.needsUpdate=ne.attributes.normal.needsUpdate=!0}}})(),y=(()=>{let E=new Uint8Array(65536),ne=[...Array(4)].map((ee,be)=>{let Ie=4<<be,ge=Array.from({length:Ie*Ie},Math.random);return(Ue,it)=>{Ue*=Ie,it*=Ie;let et=Gi(Ue),ze=Gi(it),Je=Ue-et,Be=it-ze;Je=Je*Je*(3-2*Je),Be=Be*Be*(3-2*Be);let st=(at,Ct)=>ge[at%Ie+Ct%Ie*Ie];return z(z(st(et,ze),st(et+1,ze),Je),z(st(et,ze+1),st(et+1,ze+1),Je),Be)}});for(let ee=0;ee<128;ee++)for(let be=0;be<128;be++){let Ie=be/128,ge=ee/128,Ue=1-Xn(1,Math.hypot(Ie-.5,ge-.5)*2),it=ne[0](Ie,ge)*.5+ne[1](Ie,ge)*.25+ne[2](Ie,ge)*.15+ne[3](Ie,ge)*.1,et=(ee*128+be)*4;E[et]=E[et+1]=E[et+2]=255,E[et+3]=255*gi(Gt(0,.7,Ue)*(it*1.9-.45))}let fe=new hi(E,128,128);return fe.magFilter=gn,fe.minFilter=fi,fe.generateMipmaps=!0,fe.needsUpdate=!0,fe})(),J=t?26:12,de=new Zn(new cn(1,1),new rn({transparent:!0,depthWrite:!1,uniforms:{t:{value:y},f1:{value:new Oe},f2:{value:new Oe},f3:{value:new Oe},st:{value:1}},vertexShader:"attribute vec4 d;varying vec2 u;varying float a;varying float m;varying vec3 w;void main(){vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);float q=cos(d.x),s=sin(d.x);vec2 p=mat2(q,s,-s,q)*position.xy*d.y;u=uv;a=d.z*smoothstep(.25,1.6,-c.z);m=d.w;c.xy+=p;w=vec3(uv-.5,0.);gl_Position=projectionMatrix*c;}",fragmentShader:"varying vec2 u;varying float a;varying float m;uniform sampler2D t;uniform vec3 f1;uniform vec3 f2;uniform vec3 f3;uniform float st;void main(){float k=texture2D(t,u).a*a*st;vec3 c=mix(f1,f2,m)*(.6+.8*u.y)+f3*.5;gl_FragColor=vec4(c,k);}"}),J);de.geometry.setAttribute("d",new Kn(new Float32Array(J*4),4)),de.frustumCulled=!1,de.renderOrder=5,s.add(de);let ue=new rn({transparent:!0,depthWrite:!1,blending:Ai,side:En,uniforms:{ra:{value:b},ze:Jl},vertexShader:"attribute vec3 f;varying vec3 vF;varying vec2 u;varying float k;varying vec3 vp;void main(){u=uv;vF=instanceColor;vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vec3 n=normalize(mat3(instanceMatrix)*normal);k=abs(dot(n,normalize(cameraPosition-w.xyz)));vp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"varying vec3 vF;varying vec2 u;varying float k;varying vec3 vp;uniform sampler2D ra;uniform float ze;void main(){float n=texture2D(ra,vec2(vp.x+vp.z,vp.y)*.09+vec2(ze*.02,-ze*.012)).a*.7+.55*texture2D(ra,vec2(vp.x-vp.z,vp.y)*.21+ze*.03).g;gl_FragColor=vec4(vF*pow(max(k,0.),2.2)*pow(max(u.y,0.),1.6)*n*.55,1.);}"}),Ae=new pr(.06,1,1,28,1,!0);Ae.translate(0,-.5,0);let Ee=10,w=new Zn(Ae,ue,Ee);w.instanceColor=new Kn(new Float32Array(Ee*3),3),w.frustumCulled=!1,w.renderOrder=6,s.add(w);let L=new Zn(new cn(1,1),new rn({transparent:!0,depthWrite:!1,blending:Ai,uniforms:{},vertexShader:"varying vec2 u;varying vec3 f;void main(){u=uv*2.-1.;f=instanceColor;vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);float s=length(instanceMatrix[0].xyz);c.xy+=position.xy*s;c.z+=.12;gl_Position=projectionMatrix*c;}",fragmentShader:"varying vec2 u;varying vec3 f;void main(){float d=length(u);float a=exp(-d*7.)*1.2+exp(-d*2.6)*.10*(1.-smoothstep(.7,1.,d));gl_FragColor=vec4(f*a,1.);}"}),Ee);L.instanceColor=new Kn(new Float32Array(Ee*3),3),L.frustumCulled=!1,L.renderOrder=7,s.add(L);let Q=(x,E,ne,fe)=>{let ee=new Zn(ne,E,x);return ee.geometry.setAttribute("s",new Kn(new Float32Array(Array.from({length:x*4},Math.random)),4)),ee.frustumCulled=!1,ee.renderOrder=fe,ee.visible=!1,s.add(ee),ee},se=Q(150,new rn({transparent:!0,depthWrite:!1,blending:Ai,uniforms:{t:{value:y},ze:{value:0},an:{value:0},x:{value:[new F,new F,new F,new F]}},vertexShader:"attribute vec4 s;uniform float ze;uniform float an;uniform vec3 x[4];varying vec2 u;varying float l;varying float a;void main(){u=uv;l=fract(s.x+ze*(1.5+s.y*.6));int k=int(s.z*3.999);vec3 p=x[k];float h=l*4.4*an;p.y+=h;p.x+=(s.w-.5)*(.12+l*.9)*an;p.z+=(s.y-.5)*(.12+l*.7)*an;vec4 c=viewMatrix*vec4(p,1.);float q=s.w*6.28+ze*3.*(s.y-.5);c.xy+=mat2(cos(q),sin(q),-sin(q),cos(q))*position.xy*(.35+l*1.7)*an;a=smoothstep(0.,.08,l)*(1.-l)*an;gl_Position=projectionMatrix*c;}",fragmentShader:"uniform sampler2D t;varying vec2 u;varying float l;varying float a;void main(){float k=texture2D(t,u).a;k=k*k*a;vec3 f=mix(vec3(9.,4.6,1.3),vec3(3.4,.55,.05),smoothstep(.1,.7,l));gl_FragColor=vec4(f*k,1.);}"}),new cn(1,1),8),A=Q(420,new rn({transparent:!0,depthWrite:!1,blending:Ai,uniforms:{ze:{value:0},an:{value:0},x:{value:[new F,new F]}},vertexShader:"attribute vec4 s;uniform float ze;uniform float an;uniform vec3 x[2];varying float a;varying vec2 u;vec3 ort(float l){vec3 p=x[s.z>.5?1:0];vec3 v=vec3((s.x-.5)*3.4,4.6+s.y*3.6,(s.w-.5)*3.4);float t=l*1.35;return p+v*t-vec3(0.,4.9*t*t,0.);}void main(){u=uv;float l=fract(s.w*7.3+s.x+ze*.75);vec4 c=viewMatrix*vec4(ort(l),1.),d=viewMatrix*vec4(ort(l+.018),1.);vec2 r=normalize(d.xy-c.xy+1e-5);float L=length(d.xy-c.xy)+.012;c.xy+=r*position.y*L*1.4+vec2(-r.y,r.x)*position.x*.012;a=(1.-l*l)*an*step(s.y,an);gl_Position=projectionMatrix*c;}",fragmentShader:"varying float a;varying vec2 u;void main(){gl_FragColor=vec4(vec3(9.,5.2,2.)*a*(1.-abs(u.x*2.-1.)),1.);}"}),new cn(1,1),9),k=Q(520,new rn({side:En,uniforms:{ze:{value:0},an:{value:0},li:{value:new Oe(1,1,1)},m:{value:new F}},vertexShader:"attribute vec4 s;uniform float ze;uniform vec3 m;varying vec3 f;varying float n;void main(){float l=ze*(.55+s.y*.35);vec3 p=m+vec3((s.x-.5)*13.+sin(ze*1.3+s.w*20.)*.35,8.5-mod(l+s.z*8.5,8.5),(s.w-.5)*11.+cos(ze*1.1+s.x*20.)*.35);float a=ze*(3.+s.x*5.)+s.y*9.,b=ze*(2.+s.w*4.)+s.z*9.;vec3 q=vec3(position.xy*vec2(.045,.028),0.);q=mat3(cos(b),0.,-sin(b),0.,1.,0.,sin(b),0.,cos(b))*(mat3(1.,0.,0.,0.,cos(a),sin(a),0.,-sin(a),cos(a))*q);n=abs(cos(a)*cos(b));f=s.z<.3?vec3(1.,.72,.12):s.z<.5?vec3(.9,.03,.08):s.z<.7?vec3(.1,.75,.25):s.z<.85?vec3(.1,.35,1.):vec3(.95);gl_Position=projectionMatrix*viewMatrix*vec4(p+q,1.);}",fragmentShader:"varying vec3 f;varying float n;uniform vec3 li;void main(){gl_FragColor=vec4(f*li*(.25+1.1*pow(max(n,0.),3.)),1.);}"}),new cn(1,1),2),P={t:0,b:0,s:0,sp:0,k:0,breit:1},ae=(x=0,E=5)=>{let ne=((P.s+x)%1+1)%1;return Math.exp(-ne*E)},pe=(x=0,E=4)=>{let ne=((P.s+x)/2%1+1)%1;return Math.exp(-ne*2*E)},he=new F,Ce=new F,le=new F,Fe=new on,me=new on,ye=new on,Xe=new on,Ht=new F(0,0,1),Tt=(x,E)=>{let ne=x.b[Wt[E]];return ne.updateWorldMatrix(!0,!1),ne};function _r(x,E){x.parent.getWorldQuaternion(ye),Xe.copy(ye).invert(),x.quaternion.premultiply(Xe.multiply(E).multiply(ye))}function Gs(x,E,ne=.8){let fe=Tt(x,"Head");fe.getWorldPosition(he),fe.getWorldQuaternion(Fe),Ce.copy(Ht).applyQuaternion(Fe),le.copy(E).sub(he).normalize();let ee=Ce.angleTo(le);me.setFromUnitVectors(Ce,le),ee>1.15&&(ne*=Rn(0,1-(ee-1.15)/.8)),ne*=Xn(1,.95/Rn(ee,.01));let be=new on;_r(x.b[Wt.Neck],be.clone().slerp(me,ne*.42)),Tt(x,"Head").getWorldQuaternion(Fe),Ce.copy(Ht).applyQuaternion(Fe),me.setFromUnitVectors(Ce,le),_r(x.b[Wt.Head],be.clone().slerp(me,ne*.75))}let fu={};function vi(x,E,ne,fe,ee=1,be){let Ie=Tt(x,E+"Arm"),ge=x.b[Wt[E+"ForeArm"]],Ue=x.b[Wt[E+"Hand"]],it=x.o.groesse||1,et=ge.position,ze=Ue.position,Je=et.length()*it,Be=ze.length()*it,st=new F().setFromMatrixPosition(Ie.matrixWorld),at=ne.clone().sub(st),Ct=Xn(at.length(),(Je+Be)*.995);at.normalize();let Nt=gi((Je*Je+Ct*Ct-Be*Be)/(2*Je*Ct),-1,1),zt=fe.clone().addScaledVector(at,-fe.dot(at)).normalize(),kt=st.clone().addScaledVector(at,Je*Nt).addScaledVector(zt,Je*Math.sqrt(Rn(0,1-Nt*Nt))),an=st.clone().addScaledVector(at,Ct),fn=(Vt,jt,nn)=>{Vt.parent.updateWorldMatrix(!0,!1),Vt.parent.getWorldQuaternion(Fe);let ri=jt.clone().normalize().applyQuaternion(Fe);me.setFromUnitVectors(ri,nn);let Yn=Fe.clone().invert().multiply(me).multiply(Fe);Vt.quaternion.slerp(Yn,ee),Vt.updateMatrixWorld(!0)};fn(x.b[Wt[E+"Arm"]],et,kt.clone().sub(st).normalize()),fn(ge,ze,an.clone().sub(kt).normalize()),be?(ge.getWorldQuaternion(Fe),Ue.quaternion.slerp(Fe.invert().multiply(be),ee)):Ue.quaternion.slerp(new on,ee*.7),Ue.updateMatrixWorld(!0)}let Hs=(x,E)=>g[gi(x,0,g.length/2-1)*2+E]/255,Ri=0;function Hi(x,E){if(!E){x.g.visible=!1;return}E.rap&&!P.star&&(P.star=x);let ne=x.g;ne.visible=!0;let fe=E.eng?1:P.breit;ne.position.set((E.x||0)*fe,x.boden+(E.y||0),E.z||0),ne.rotation.set(0,E.r||0,0);let ee=(P.s+(E.ab||0))*Kd*(E.te||1);Fd(x,E.c||"steh",ee,1,!!E.weg);let be=x.b,Ie=Wt,ge=E.wi??1,Ue=ae(E.n0||0,4.2),it=new Cn;be[Ie.Spine].quaternion.multiply(Fe.setFromEuler(it.set(.05*ge*Ue,.06*ge*lt(P.s*Rt/2+(E.ab||0)),.03*ge*lt(P.s*Rt)))),be[Ie.Head].quaternion.multiply(Fe.setFromEuler(it.set(.16*ge*Ue-.03,0,.04*ge*lt(P.s*Rt/2)))),E.arm&&E.arm(x);let et=E.h||["locker","locker"],ze=Gi(P.s/2+(E.ab||0)),Je=Be=>Array.isArray(Be)?Be[(ze%Be.length+Be.length)%Be.length]:Be;if(Ln(x,"L",Je(et[0])),Ln(x,"R",Je(et[1])),ne.updateMatrixWorld(!0),E.ik&&E.ik(x),E.bl!==0&&Gs(x,E.ziel||a.position,E.bl??.8),x.kopf){let Be=x.kopf.morphTargetInfluences,st=P.sp*30,at=Gi(st),Ct=st-at,Nt=(Wi,Ii)=>z(Hs(at+Wi,Ii),Hs(at+Wi+1,Ii),Ct),zt=E.rap?Nt(0,0):0,kt=E.rap?Gt(.06,.96,zt*.58+Nt(1,0)*.28+Nt(-1,0)*.14):0,an=Nt(0,1)*.56+Nt(1,1)*.28+Nt(2,1)*.16,fn=ft.indexOf(x)+1,Vt=P.t+mi(fn)*13,nn=Vt/(2.8+.9*mi(fn+4))%1,ri=Gt(0,.018,nn)*(1-Gt(.018,.052,nn)),Yn=lt(Vt*2.05+lt(Vt*.86)*.7);Be[0]=.018+.012*Yn+kt*(.61-.19*an),Be[1]=kt*(1-an)*.46,Be[2]=Xn(.9,kt*an*.48+(E.froh||0)*.68),Be[3]=P.b>=58&&P.b<60?0:ri,Be[4]=E.boese??(E.rap?.29+.14*kt:.1),Be[5]=E.hoch??.055+.045*Yn+(E.rap?.2*kt+.08*ae(0,3):0),E.mund&&E.mund(Be);let si=Tt(x,"Head"),Fn=le.copy(a.position);si.worldToLocal(Fn).normalize();let yi=Vt*1.3,Ci=Gi(yi),sr=Gt(.03,.15,yi-Ci),ar=Wi=>z(mi(Ci+Wi),mi(Ci+Wi+1),sr)-.5,zr=E.bl===0?0:.64;x.mat.userData.u.blick.value.set(gi(Fn.x*zr,-.28,.28)+.11*ar(9),gi(Fn.y*zr,-.16,.16)+.05*ar(31))}if(x.pelz&&(x.pelz.visible=!E.fern),!E.y&&!E.ik){let Be=Math.min(...["Left","Right"].map(at=>{let Ct=Tt(x,at+"Foot").matrixWorld.elements[13],Nt=Tt(x,at+"ToeBase").matrixWorld.elements[13];return Xn(Ct-.093,Nt-.045)})),st=gi(-Be,-.026,.062)*(1-Gt(.03,.085,Be));Ur(st)>5e-4&&(ne.position.y+=st,ne.updateMatrixWorld(!0))}for(let Be of["Left","Right"])Ri<14&&(he.setFromMatrixPosition(Tt(x,Be+"Foot").matrixWorld),Ce.setFromMatrixPosition(Tt(x,Be+"ToeBase").matrixWorld),Zl.value[Ri++].set(z(he.x,Ce.x,.46),z(he.z,Ce.z,.46),.155,.86*gi(1.05-Xn(he.y-.095,Ce.y-.045)*6)));return x===$[0]&&E.schlange!==0&&(R.s.visible=!0,R.neu(x,P.t)),x}let Mn=(x,E,ne,fe,ee=0,be=0,Ie=0)=>{let ge=ut[x];return ge.visible=!0,ge.position.set(E,ne,fe),ge.rotation.set(be,ee,Ie,"YXZ"),ge},cc=(x,E,ne,fe=[0,0,0],ee=[0,0,0])=>{let be=ut[x],Ie=Tt(E,ne+"Hand");Ie.getWorldQuaternion(Fe),Ie.getWorldPosition(he);let ge=Ce.set(...fe).applyQuaternion(Fe);return be.visible=!0,be.position.copy(he).add(ge),be.quaternion.copy(Fe).multiply(me.setFromEuler(new Cn(...ee,"YXZ"))),be},xi=(x,E,ne,fe=1,ee=1)=>{Ze.visible=!0,Ze.position.set(x*z(1,P.breit,.6),0,E),Ze.rotation.y=ne;let be=ee*.043*lt(P.s*Rt)**2,Ie=ee*.016*lt(P.s*Rt/2-.38);Xt.position.y=be,Xt.rotation.set(Ie,0,ee*.021*lt(P.s*Rt-.34)),V.set(fe*26,2.4+fe*2.5*ae(0,3),1),Lt.material.uniforms.f.value.copy(D[1]).multiplyScalar(.36*(.45+.8*ae(0,3)))},ei=(x,E,ne="stange",fe=0,ee=.75)=>{x.g.updateMatrixWorld(!0);let be=lt(P.s*Rt/2+fe),Ie=x.g.rotation.y,ge=le.setFromMatrixPosition(Tt(x,"Neck").matrixWorld).clone(),Ue=new F(-.26+be*.2,.1+.1*zn(P.s*Rt+fe),.26).applyAxisAngle(vn.DEFAULT_UP,Ie).add(ge);vi(x,"Right",Ue,new F(-.8,-.6,-.1).applyAxisAngle(vn.DEFAULT_UP,Ie)),Ln(x,"R","griff");let it=Fr(x,"R",he),et=ut[ne];et.visible=!0,et.position.copy(it),et.rotation.set(-.12,Ie,-be*ee,"YXZ"),E.visible=!0,E.position.copy(et.position),E.quaternion.copy(et.quaternion),E.scale.x=1,E.userData.u.ze.value=P.t,E.userData.u.wu.value=1},Ws=(x,E,ne,fe)=>{let ee=q[5];Hi(ee,{x,z:E,r:ne,c:"steh",ab:3,wi:.2,bl:0,eng:1});let be=ne,Ie=new F().setFromMatrixPosition(Tt(ee,"Head").matrixWorld),ge=ut.kamera;ge.visible=!0,ge.position.copy(Ie).add(he.set(-.17,-.02,.2).applyAxisAngle(vn.DEFAULT_UP,be)),ge.rotation.set(0,be,0),fe&&ge.lookAt(fe);let Ue=he.set(.15,-.12,.16).applyQuaternion(ge.quaternion).add(ge.position).clone(),it=he.set(-.15,-.12,.16).applyQuaternion(ge.quaternion).add(ge.position).clone();vi(ee,"Left",Ue,new F(.5,-1,0).applyAxisAngle(vn.DEFAULT_UP,be)),vi(ee,"Right",it,new F(-.5,-1,0).applyAxisAngle(vn.DEFAULT_UP,be)),Ln(ee,"L","griff"),Ln(ee,"R","griff")},yr=(x,E,ne,fe=1)=>{let ee=q[6];Hi(ee,{x,z:E,r:ne,c:"rap3",ab:9,wi:.6,bl:0,eng:1});let be=ne,Ie=new F().setFromMatrixPosition(Tt(ee,"Head").matrixWorld),ge=ut.megafon,Ue=he.set(.02,-.06,.24).applyAxisAngle(vn.DEFAULT_UP,be).add(Ie).clone();fe&&(vi(ee,"Right",Ue,new F(-.8,-.8,0).applyAxisAngle(vn.DEFAULT_UP,be)),Ln(ee,"R","griff"),ge.visible=!0,ge.position.copy(Ue).add(he.set(0,-.02,0)),ge.rotation.set(0,be,0))},qs=x=>x.forEach(([E,ne,fe],ee)=>{let be=Mn("ta"+ee,E,0,ne,fe+.4*lt(P.t*.7+ee*2),Gt(.55,.8,lt(P.t*2.3+ee*1.7)*.5+.5)*.55);be.position.y=0}),hc=()=>{Mn("sb0",-3.6,0,1.2,2.2),Mn("sb1",3.8,0,.6,-2.3)},ir=Jd({sz:s,D:ut,ding:vt,cam:a,Z:P,G:D,puls:ae,puls2:pe,welt:Tt,armIK:vi,stell:Hi,X:q,M:$,MI:Le,FL:He,stufe:t,rauchT:y,schwenk:ei,requ:Mn,lin:nt,W:te,P:G,hell:u,druckT:v,auto:xi,AU:Ze}),oe=ir.A,Xs=i.parts||[2,0,1],bt=$[Xs[0]],Qe=$[Xs[1]],_=$[Xs[2]],B=x=>$.filter(E=>E!==x),K=["zeig","hoernli","peace","offen"],X=["shaka","zeig","drei","hoernli"],H=["locker","offen","faust"],Te=(x={})=>({c:"rap1",h:[K,X],rap:1,...x}),Ne=(x={})=>({c:"rap2",h:[X,K],rap:1,...x}),Re=(x={})=>({c:"rap3",h:[K,["offen","zeig"]],rap:1,...x}),Pe=(x={})=>({c:"rap4",h:[["zeig","offen"],K],rap:1,...x}),qe=(x={})=>({c:"steh",wi:2.1,rap:1,bl:1,h:[K,X],arm:E=>{let ne=ae(0,5),fe=new Cn;E.b[Wt.LeftShoulder].quaternion.multiply(Fe.setFromEuler(fe.set(0,0,.1*ne))),E.b[Wt.RightShoulder].quaternion.multiply(Fe.setFromEuler(fe.set(0,0,-.1*ne)))},...x}),rt={blau:[[1.1,.75,.42],[.25,.75,3.6],[3.4,.22,1.5]],pink:[[.9,.55,.4],[3.6,.28,1.7],[.35,.55,3.6]],gruen:[[.5,.75,.4],[.35,2.9,.75],[.25,.9,2.8]],rot:[[1,.45,.25],[3.8,.24,.12],[.9,.24,3]],gold:[[1.5,.95,.45],[3.4,1.7,.45],[.7,.9,2.6]],kalt:[[.55,.75,1.1],[.6,1.5,3],[1.1,1.7,2.6]],violett:[[.8,.5,.6],[1.5,.28,3.8],[.2,1.6,2.9]]},Dt=()=>{let x=ir.v,E=ut.lila0,ne=.143+.0525;oe.berg(0,-2,.35),E.visible=!0,E.position.set(0,ne,-2),E.rotation.set(0,.4,0);let fe=ut.lila1;fe.visible=!0,fe.position.set(-.2,ne-.0285,-2.12),fe.rotation.set(0,1.4,.03);let ee=x(-.023+.004*lt(P.t*3),ne+.232,-2),be=ut.flasche;be.visible=!0,be.rotation.set(0,.08,-2.02-.07*lt(P.s*Rt/2),"YXZ"),be.position.copy(ee).sub(x(0,.236,0).applyEuler(be.rotation)),ir.giessen(ee,E)},We=(x,E)=>{let ne=ir.v,fe=-.12,ee=-4.6,be=ut.riese,Ie=ut.teller,ge=P.t*.4;for(let zt of[be,Ie])zt.visible=!0,zt.position.set(fe,0,ee),zt.rotation.y=ge;be.material.userData.u.lampe.value.x=z(x,E,P.k),Ie.material.userData.u.lampe.value.z=3+3*ae(0,3);let Ue=Le;oe.michelle(fe+.98,ee+.1,-1.12,"steh",2,{eng:1,wi:1.5,bl:.32,froh:.7,arm:zt=>{let kt=new Cn;zt.b[Wt.LowerBack].quaternion.multiply(Fe.setFromEuler(kt.set(.13,0,.05*lt(P.s*Rt/2))))}});let ze=P.s*Rt,Je=1.02+.12*lt(ze*.5),Be=.335+(Je-.1)*.127,st=.95+.34*lt(ze),at=(zt,kt,an)=>ne(fe+lt(zt)*(Be+an),kt,ee+zn(zt)*(Be+an));vi(Ue,"Left",at(st+.02,Je-.005,.105),ne(.4,-1,.6),1),Ln(Ue,"L","latte");let Ct=.335+(1.09-.1)*.127;vi(Ue,"Right",ne(fe+lt(1.95)*(Ct+.05),1.12,ee+zn(1.95)*(Ct+.05)),ne(1,-.8,-.5),1),Ln(Ue,"R","offen");let Nt=ut.butter;Nt.visible=!0,Nt.position.copy(at(st,Je,.026)),Nt.rotation.set(0,st,.1*lt(ze*.5),"YXZ")},we=x=>x.forEach(([E,ne])=>Hi(E,ne)),en=[{b:0,s:"u",l:"kalt",h:x=>[3.2,Gt(1.3,1.35,P.k*2)*(lt(P.t*37)>-.2?1:.2)*1,Gt(1.6,1.7,P.k*2)*(lt(P.t*31)>-.3?1:.15)*1],key:.12,rim:.6,nebel:2.4,sp:[-1.9,-17.5,0],c:x=>[z(.5,.1,x),z(.34,.62,x),z(-3.2,-5.6,x),0,1.1,-14,30],fo:9,f:()=>we([[bt,{x:0,z:z(-15.5,-10.6,P.k),c:"gang1",h:H,bl:.2}],[Qe,{x:-1.05,z:z(-16.6,-11.9,P.k),c:"gang2",ab:3,h:H,bl:.2}],[_,{x:1.05,z:z(-16.4,-11.6,P.k),c:"gang3",ab:1,h:H,bl:.2}],[q[0],{x:-2.1,z:z(-19,-14.6,P.k),c:"gang3",ab:3,bl:0}],[q[1],{x:2.1,z:z(-19.2,-14.4,P.k),c:"gang1",ab:7,bl:0}]])},{b:2,s:"u",l:"blau",h:()=>[1.6,.9,.9],key:.5,rim:.9,nebel:1.5,sp:[1.6,-9.5,0],c:x=>[z(-.36,.3,x),.13,z(-6.75,-4.25,x),0,.26,z(-8.3,-5.8,x),30],fo:1.5,dof:1.1,f:()=>we([[bt,{x:0,z:z(-8.2,-5.7,P.k),c:"gang3",bl:0}],[Qe,{x:-.95,z:z(-9.4,-7,P.k),c:"gang1",ab:2,bl:0}],[_,{x:.95,z:z(-9.2,-6.8,P.k),c:"gang2",ab:2,bl:0}]])},{b:3,s:"u",l:"pink",h:()=>[1.2,1.05,1.05],key:.9,rim:1,nebel:1,sp:[-2.5,-6.6,1.2],c:x=>[2.75,1.35,z(-7.4,-4.4,x),-.6,1.18,z(-8.2,-5.2,x),40],fo:0,dof:.6,f:()=>we([[bt,{x:.35,z:z(-8,-5.1,P.k),c:"gang2",h:H,eng:1,bl:.3}],[Qe,{x:-.7,z:z(-9,-6.1,P.k),c:"gang1",ab:2,h:H,eng:1,bl:.3}],[_,{x:-.3,z:z(-7.1,-4.1,P.k),c:"gang3",ab:1,h:H,eng:1,bl:.3}]])},{b:4,s:"p",l:"blau",h:()=>[1.9,1.15,1.15],key:.8,rim:1,nebel:1.2,sp:[-1.5,-1.8,.4],c:x=>[z(-2.4,-1.5,x),z(3.3,1.5,x),z(7.2,5.4,x),z(1.2,.4,x),1.2,-6,46],fo:7,f:()=>{we([[_,{x:.9,z:.6,c:"rap3",ab:2,h:H,r:.1}],[bt,{x:1.9,z:-1.2,c:"gang3",te:0,ab:1,h:["locker","griff"],r:-.2}],[Qe,{x:-.4,z:-2.2,c:"froh",h:H}],[q[0],{x:2.4,z:-3.4,c:"huhn",bl:.3}],[q[2],{x:-2.2,z:-4.6,c:"ta2",bl:.3}],[q[1],{x:1.2,z:-5.2,c:"rap4",ab:5,bl:.3}]]),Mn("blaster",2.3,0,.9,-.5)}},{b:5,s:"p",l:"violett",h:()=>[1.9,1.1,1.1],key:1,rim:1.2,nebel:.8,sp:[-1.4,-3.6,.4],c:x=>[z(-.35,.25,x),1.62,z(1.55,1.25,x),.95,1.6,-.35,31],fo:0,dof:1.2,f:()=>we([[_,{x:.95,z:-.3,c:"steh",ab:2,wi:2.2,h:H,eng:1,bl:.55,froh:.2}],[q[3],{x:2.1,z:-2.6,c:"rap3",ab:6,bl:0}],[q[4],{x:-.6,z:-4,c:"maus1",bl:0}]])},{b:6,s:"v",l:"gold",h:()=>[1.2,.65,.65],key:.5,rim:1,nebel:1.6,sp:[2.3,-7.8,-.2],c:x=>[z(1.8,.7,x),z(.36,.55,x),z(1.2,.6,x),-.5,.75,-4.2,P.breit<1?50:34],fo:4.4,dof:.8,f:()=>{xi(-.7,-5,.32,Gt(.2,.24,P.k)*(P.k>.3&&P.k<.36?0:1),Gt(.4,.6,P.k)*1.3),we([[Qe,{x:1.35,z:-3.7,c:"rap2",ab:4,h:H,eng:1}],[q[2],{x:-2.6,z:-7,c:"rap4",ab:2,eng:1}]])}},{b:7,s:"p",l:"rot",h:()=>[1.9,1.2,1.2],key:.9,rim:1,nebel:.6,sp:[.2,-3.4,.2],c:x=>[z(1.1,1.5,x),z(.34,.3,x),z(1.75,1.55,x),1.75,.17,.8,30],fo:()=>1.02,dof:1.1,f:()=>{Mn("blaster",1.75,.012*ae(0,8),.8,-.12).scale.setScalar(1+.03*ae(0,7)),we([[_,{x:2.55,z:-.2,c:"rap3",bl:0,eng:1}],[q[4],{x:.7,z:-1.6,c:"br2",ab:20,bl:0,eng:1}]])}},{b:7.5,s:"v",l:"kalt",h:()=>[1.1,.55*(1-P.k*.8),.55*(1-P.k*.8)],key:1.1,rim:.8,nebel:.8,sp:[-1.2,-6.4,0],c:x=>[0,1.5,1.4,0,1.48,-1,34],fo:x=>x<.72?.9:z(.9,3.2,Gt(.72,.95,x)),dof:1.2,kz:[0,0,.5],f:()=>{let x=P.k<.62?.62:Rn(0,.62-(P.k-.62)*9);Mn("klappe",.02,1.42,.46,.06),ut.schrift.visible=!0,Mn("klappe_arm",.02-.145,1.555,.46,.06).rotation.set(0,.06,x,"YXZ"),we([[bt,{x:.1,z:-1.9,c:"steh",wi:.4,h:["faust","locker"],bl:1}],[q[7],{x:.52,z:.35,r:-2.6,c:"steh",ab:3,bl:0,eng:1,ik:ne=>vi(ne,"Right",new F(.2,1.36,.47),new F(.5,-1,.2)),h:["locker","griff"]}]])}},{b:8,s:"v",l:"blau",schlag:1,feuer:[[-5.6,-9],[5.6,-9],[-4,-11.5],[4,-11.5]],h:()=>[1.05,1,1],key:1.15,rim:1.3,nebel:1.3,sp:[2.6,-6.2,-.25],c:x=>[z(2.8,.4,Gt(0,1,x)),z(3.6,1.15,Gt(0,.8,x)),z(3.4,1.6,x),z(-.3,0,x),z(2.6,1.35,Gt(0,.8,x)),-4,z(52,38,x)],fo:0,f:()=>{xi(-3.1,-6.6,.75),we([[bt,Te({x:.1,z:-2.6})],[Qe,{x:1.9,z:-4.6,c:"rap4",ab:6,h:[K,H]}],[_,{x:-1.3,z:-4.4,c:"rap3",ab:3,h:[H,K]}],[q[0],{x:3.6,z:-7.6,c:"huhn"}],[q[1],{x:-.3,z:-7.8,c:"froh",ab:1}],[q[2],{x:1.3,z:-8.6,c:"maus3"}],[q[3],{x:-5.6,z:-6.8,c:"rap4",ab:12}]])}},{b:10,s:"v",l:"blau",h:()=>[1,1,1],key:1.25,rim:1.3,nebel:.9,sp:[-1.9,-6,.3],c:x=>[z(-.75,.5,x),z(.72,.85,x),z(-.4,-.7,x),.05,1.42,-2.9,36],fo:0,dof:1,f:()=>we([[bt,Te({x:.1,z:-2.8,ab:8})],[q[2],{x:1.7,z:-6.2,c:"rap3",ab:2}],[q[0],{x:3.1,z:-7,c:"froh"}]])},{b:11,s:"v",l:"pink",h:()=>[1,1.05,1.05],key:1.15,rim:1.2,nebel:1.1,sp:[3.3,-6.9,-.6],c:x=>{let E=z(-.9,.55,x);return[-.9+lt(E)*6.2,z(.62,1.05,x),-5.2+zn(E)*6.2,-.75,.95,-5.2,40]},fo:0,f:()=>{xi(-1.9,-5.8,.9,1,1.7),we([[bt,Ne({x:.35,z:-4.2,ab:4,eng:1,r:.2})],[q[1],{x:-4.2,z:-5,c:"rap3",ab:9,eng:1}],[q[3],{x:-1.2,z:-8.6,c:"maus2",eng:1}]])}},{b:12,s:"v",l:"gold",h:()=>[1.15,.95,.95],key:1.1,rim:1.4,nebel:2,sp:[2.6,-10.6,-.2],c:x=>[z(.5,-.3,x),1.02,z(-4.2,-1.9,x),0,1.45,z(-9.4,-6.2,x),38],fo:0,f:()=>we([[bt,{x:0,z:z(-10.2,-5.1,P.k),c:"gang1",h:[K,X],rap:1}],[Qe,{x:1.35,z:z(-11.6,-6.6,P.k),c:"gang3",ab:1,h:H}],[_,{x:-1.35,z:z(-11.5,-6.5,P.k),c:"gang2",ab:2,h:H}],[q[0],{x:-2.5,z:z(-13,-8,P.k),c:"gang3",ab:3}],[q[2],{x:2.4,z:z(-13.2,-8.4,P.k),c:"gang1",ab:5}]])},{b:13,s:"v",l:"pink",h:()=>[1.05,1.15,1.15],key:1.2,rim:1.6,nebel:1.1,kz:[.1,0,-4.2],sp:[-1.9,-5.8,.4],c:x=>{let E=z(.5,-.35,x);return[.1+lt(E)*3.5,z(.5,.95,x),-4.2+zn(E)*3.5,.1,1,-4.2,38]},fo:0,f:()=>{oe.wald(dt),oe.michelle(.1,-4.2,.5-P.k*.9,"sal3",1,{eng:1,bl:.7,froh:.6}),we([[q[2],{x:-1.5,z:-6.6,c:"huhn"}],[q[4],{x:2.2,z:-6.9,c:"maus1",ab:4}]]),oe.lila(q[2]),P.star=Le}},{b:14,s:"v",l:"rot",h:()=>[.8,.95,.95],key:1.2,rim:1.5,nebel:.5,sp:[1.35,-5.2,-.2],c:x=>[z(-.28,.22,x),1.63,z(-1.55,-1.75,x),0,1.62,-2.9,30],fo:0,dof:1.5,f:()=>we([[bt,qe({x:0,z:-2.9})],[q[1],{x:-1.6,z:-6,c:"huhn"}]])},{b:15,s:"v",l:"violett",h:()=>[1,1,1],key:1,rim:1.2,nebel:1.2,sp:[1.6,-2.2,-.2],c:x=>[z(-1.6,-.6,x),z(1.5,1.7,x),z(2.6,2.2,x),.3,1.3,-4,46],fo:0,f:()=>{we([[bt,Pe({x:-.4,z:-2.7})],[Qe,{x:-1.9,z:-4.1,c:"rap3",ab:7,h:[X,H]}],[_,{x:.9,z:-4.5,c:"ta1",h:[H,K]}],[q[0],{x:2.9,z:-5.4,c:"froh"}],[q[4],{x:-3.2,z:-5.6,c:"maus1"}]]),ei(q[0],He[0],"stange",1)}},{b:16,s:"v",l:"blau",schlag:1,h:()=>[1,1,1],key:1.15,rim:1.4,nebel:1.2,sp:[-2.2,-6.5,.6],c:x=>{let E=x*4.4-.6;return[lt(E)*2.5,z(1.25,1.6,x),-5+zn(E)*2.5,0,1.36,-5,42]},fo:0,f:()=>{we([[bt,Te({x:0,z:-5,r:P.k*4.4-.6+.5,ab:12})],[Qe,{x:-2.6,z:-3.4,r:2.1,c:"rap3",ab:3,h:[K,H],eng:1}],[_,{x:2.7,z:-3.6,r:-2.2,c:"rap4",h:[K,H],eng:1}],[q[0],{x:2.9,z:-6.6,r:-1,c:"huhn",eng:1}],[q[1],{x:.4,z:-8,r:0,c:"froh",eng:1}],[q[3],{x:-3.2,z:-7.4,r:.8,c:"maus3",eng:1}]])}},{b:18,s:"v",l:"pink",h:()=>[1,1,1],key:1.1,rim:1.3,nebel:.7,sp:[2.5,-6.3,-.4],c:x=>[z(-2.9,-1.7,x),z(.34,.5,x),z(-1,-.8,x),z(-1.1,-.2,x),z(.62,.95,x),-4.4,40],fo:0,dof:1,f:()=>{xi(-2.5,-5,.42,.06,1.5),we([[bt,Ne({x:.75,z:-3.9,eng:1,ab:9})],[q[2],{x:1.9,z:-6.8,c:"rap4",ab:3,eng:1}]])}},{b:19,s:"v",l:"rot",h:()=>[.8,1.1,1.1],key:1.1,rim:1.5,nebel:.7,sp:[-1.25,-4.8,.2],c:x=>[z(.35,.05,x),z(1.5,1.62,x),z(-1.2,-1.75,x),.05,1.6,-2.9,33],fo:0,dof:1.4,f:()=>we([[bt,qe({x:.05,z:-2.9,ab:7})],[q[0],{x:1.5,z:-5.4,c:"froh"}]])},{b:20,s:"u",l:"violett",schlag:1,h:()=>[.55,1.25,1.25],key:1,rim:1.2,nebel:1,sp:[2.3,-4.4,-.3],c:x=>[0,z(1.75,1,x),z(3.6,.6,x),0,1.2,-5,z(66,54,x)],fo:0,f:()=>we([[bt,Te({x:0,z:-2.3,ab:2})],[Qe,Pe({x:-1.35,z:-2.9,ab:6})],[_,Re({x:1.35,z:-2.9,ab:4})],[q[0],{x:-2.3,z:-4.6,c:"maus3"}],[q[2],{x:.7,z:-5.2,c:"huhn"}],[q[3],{x:-.8,z:-5.4,c:"froh"}]])},{b:21,s:"u",l:"violett",h:()=>[.22,.55,.55],key:.62,rim:1.2,nebel:.5,kz:[0,0,-2],sp:[1.3,-4.6,-.2],c:x=>[z(.24,.06,x),z(.72,.64,x),z(-1.4,-1.5,x),0,.25,-2,z(29,25,x)],fo:x=>z(.74,.62,x),dof:1.3,f:()=>{we([[_,{x:.05,z:-3.5,c:"rap3",h:H,eng:1}],[bt,{x:-.85,z:-3.8,c:"rap4",ab:3,h:H,eng:1}],[Qe,{x:.95,z:-3.8,c:"rap2",ab:5,h:H,eng:1}]]),Dt()}},{b:22,s:"p",l:"gruen",h:()=>[1.9,1.2,1.2],key:1.1,rim:1.3,nebel:.9,sp:[-1.9,-3.2,.7],c:x=>{let E=z(-.7,.5,x);return[1+lt(E)*4,z(.55,1.1,x),-2.4+zn(E)*4,1,.75,-2.4,42]},fo:0,f:()=>we([[q[4],{x:1,z:-2.4,c:"br1",ab:14,bl:0,eng:1}],[bt,{x:-.4,z:-3.9,r:.4,c:"rap4",ab:3,h:[K,H],eng:1,ziel:he.set(1,.8,-2.4).clone()}],[_,{x:2.6,z:-3.4,r:-.7,c:"rap3",h:[H,X],eng:1}],[Qe,{x:.9,z:-4.6,c:"froh",h:H,eng:1}],[q[0],{x:-1.4,z:-2,r:1,c:"huhn",eng:1}],[q[1],{x:2.7,z:-1.5,r:-1.3,c:"rap4",ab:8,eng:1}]])},{b:23,s:"u",l:"kalt",h:()=>[1.2,.12,.12],key:.5,rim:1.8,nebel:1.4,sp:[-1.1,-6.4,0],c:x=>[z(.22,.05,x),1.6,z(-1.35,-1.62,x),0,1.6,-2.8,28],fo:0,dof:1.7,f:()=>we([[bt,{x:0,z:-2.8,c:"steh",wi:.6,rap:1,bl:1,h:H}]])},{b:24,s:"p",l:"pink",schlag:1,h:()=>[1.9,1.25,1.25],key:1.1,rim:1.3,nebel:1.1,sp:[2.1,-3,-.1],c:x=>[z(.75,1.9,x),z(1.7,1.2,x),z(3.6,3,x),z(1.5,1.7,x),1.25,-3,48],fo:0,f:()=>{we([[bt,Ne({x:1.65,z:-.8,ab:2,eng:1})],[Qe,Te({x:2.55,z:-1.5,ab:6,eng:1})],[_,Pe({x:.75,z:-1.6,eng:1})],[q[0],{x:-1.2,z:-3,c:"froh",eng:1}],[q[1],{x:2.6,z:-3.4,c:"rap3",eng:1}],[q[2],{x:1.5,z:-3.6,c:"huhn",eng:1}],[q[3],{x:.7,z:-5,c:"maus1",eng:1}]]),ei(q[0],He[1],"stange"),ei(q[1],He[5],"stange2",2)}},{b:26,s:"v",l:"gold",h:()=>[1.1,1.1,1.1],key:1,rim:1.2,nebel:.8,sp:[1.6,-3.2,-2.6],funken:[[-3.4,-7.4],[3.4,-7.4]],c:x=>{let E=x*.9;return[lt(E)*1.2,z(7.6,6.2,x),-4.6+zn(E)*2.4,0,.4,-5,50]},fo:0,f:()=>{xi(0,-5.6,P.k*.3+.3,1,1.6),we([[bt,{x:-2,z:-4,r:2.1,c:"rap1",h:[K,X],eng:1,bl:.9}],[Qe,{x:2.2,z:-4.6,r:-1.9,c:"rap4",h:[K,X],eng:1,bl:.9}],[_,{x:0,z:-2.2,r:3.1,c:"rap3",h:[K,X],eng:1,bl:.9}],[q[0],{x:-2.3,z:-6.8,r:1,c:"huhn",eng:1}],[q[1],{x:2.3,z:-7.4,r:-1,c:"froh",eng:1}],[q[2],{x:.3,z:-9.2,c:"maus2",eng:1}],[q[3],{x:-1.4,z:-8.9,r:.4,c:"rap4",eng:1}]])}},{b:27,s:"v",l:"rot",h:()=>[1,1.1,1.1],key:1.2,rim:1.4,nebel:.9,sp:[1.5,-4.2,-.2],c:x=>[z(-.5,.4,x),.55,z(-.2,-.5,x),0,1.55,-3,46],fo:0,f:()=>we([[Qe,Te({x:0,z:-2.8,ab:8})],[bt,{x:-1.4,z:-4,c:"froh",h:[K,X]}],[_,{x:1.2,z:-4.8,c:"hampel",ab:8,h:[K,X]}]])},{b:28,s:"p",l:"blau",schlag:1,h:()=>[2,1.1,1.1],key:1.15,rim:1.3,nebel:1.2,sp:[-1.8,-7.6,.3],c:x=>[z(.8,1.2,x),1.25,z(-2.1,1.3,x),z(1.8,1.8,x),1.35,z(-6,-3,x),42],fo:0,f:()=>we([[Qe,{x:1.9,z:z(-6.4,-1.6,P.k),c:"gang2",ab:0,h:[K,X],rap:1,eng:1}],[q[0],{x:2.3,z:-7.4,c:"rap3",ab:5}],[q[4],{x:-.9,z:-9.2,c:"rap4",ab:11}],[bt,{x:2.65,z:z(-8.6,-4.4,P.k),c:"gang1",ab:2,h:H,eng:1}]])},{b:30,s:"p",l:"blau",h:()=>[1.9,1,1],key:1.2,rim:1.4,nebel:.6,sp:[-1.3,-4.3,.3],c:x=>[z(.35,.75,x),1.57,z(.35,.1,x),1.2,1.55,-1.1,31],fo:0,dof:1.4,f:()=>we([[Qe,qe({x:1.2,z:-1.1,eng:1})],[q[2],{x:2.3,z:-4.2,c:"huhn",bl:0}]])},{b:31,s:"p",l:"violett",h:()=>[1.9,1.15,1.15],key:1.15,rim:1.2,nebel:.8,sp:[2.4,-5.4,-1.1],c:x=>[z(-1.6,-1,x),1.05,z(-1.5,-3.6,x),2.4,1.32,z(-2.6,-3.4,x),42],fo:0,f:()=>we([[Qe,Ne({x:1.95,z:-2.7,r:-1.2,eng:1,ab:4})],[_,{x:2.5,z:-4.1,r:-1.2,c:"rap3",h:[H,K],eng:1}]])},{b:32,s:"p",l:"gold",schlag:1,h:()=>[2,1.15,1.15],key:1.15,rim:1.3,nebel:1,sp:[-.9,-2.2,.3],c:x=>[z(1.9,-.6,x),z(.75,1.2,x),z(3.4,2.6,x),z(1.4,.6,x),1.3,-1.4,44],fo:0,f:()=>we([[Qe,Te({x:.8,z:-.7,ab:4})],[bt,{x:2.1,z:-1.8,c:"rap3",ab:8,h:[X,H]}],[q[1],{x:-1.9,z:-3.4,c:"ta2"}],[q[3],{x:2.4,z:-4,c:"maus3"}],[q[0],{x:.8,z:-4.6,c:"froh"}]])},{b:34,s:"p",l:"gold",h:()=>[2,1.15,1.15],key:1.25,rim:1.4,nebel:.7,sp:[-1.5,-4.4,.4],c:x=>[z(0,.42,x),1.6,z(.55,.25,x),.95,1.6,-1.2,31],fo:0,dof:1.3,f:()=>{we([[Qe,{x:.95,z:-1.2,c:"steh",wi:1.6,rap:1,bl:1,h:["zeig","latte"],eng:1}]]),oe.butterTelefon(Qe),oe.michelle(2.15,-3.6,-.35,"sal3",5,{eng:1})}},{b:35,s:"p",l:"rot",h:()=>[1.9,1.2,1.2],key:1.2,rim:1.4,nebel:.8,sp:[-1.35,-2.9,.3],c:x=>[z(.2,.7,x),z(.45,.6,x),z(.9,.5,x),1,1.5,-1.2,46],fo:0,f:()=>we([[Qe,Ne({x:1,z:-1.2,ab:12,eng:1})],[q[2],{x:2.5,z:-3,c:"rap4"}]])},{b:36,s:"u",l:"gruen",schlag:1,h:()=>[.6,1.3,1.3],key:1.1,rim:1.3,nebel:1.3,sp:[-2.2,-5.4,.4],c:x=>{let E=z(2.2,5.2,x);return[.15,1.35,-3+E,0,1.32,-3,2*Math.atan(1.35/E)*180/Rt]},fo:0,f:()=>we([[Qe,Pe({x:0,z:-3,ab:12})],[q[0],{x:1.7,z:-6,c:"maus1"}],[q[1],{x:-1.1,z:-7,c:"rap3"}],[q[4],{x:.8,z:-8,c:"huhn"}]])},{b:37,s:"v",l:"gold",h:()=>[1.15,1.05,1.05],key:1.15,rim:1.5,nebel:1,kz:[.45,0,-4.5],sp:[-2,-5.4,.4],c:x=>{let E=z(-.55,.35,x);return[lt(E)*3.4,z(.75,1.25,x),-4.6+zn(E)*3.4,.18,.98,-4.6,40]},fo:0,f:()=>{oe.wald(dt),We(0,.62)}},{b:38,s:"p",l:"pink",h:()=>[2.1,1.1,1.1],key:1.1,rim:1.2,nebel:.7,sp:[.7,-8.6,-.2],c:x=>[z(.9,.2,x),1.35,z(-3.4,-4.1,x),-.6,1.3,-6.9,42],fo:0,f:()=>we([[Qe,Re({x:-1.45,z:-6.2,r:.4,ab:16,eng:1})]])},{b:39,s:"v",l:"blau",h:()=>[.9,1,1],key:1.2,rim:1.4,nebel:.8,sp:[-1.4,-5,.2],c:x=>[z(.4,-.1,x),1.5,z(-1.1,-1.4,x),0,1.55,-2.9,32],fo:0,dof:1.4,f:()=>we([[Qe,qe({x:0,z:-2.9,ab:5})],[q[3],{x:1.6,z:-6,c:"froh"}]])},{b:40,s:"p",l:"violett",schlag:1,h:()=>[2,1.2,1.2],key:1.1,rim:1.4,nebel:1.2,sp:[-.6,-3.6,.4],c:x=>{let E=z(.9,-.7,x);return[1+lt(E)*2.9,z(1.1,1.5,x),-1.6+zn(E)*2.9,1,1.35,-1.6,44]},fo:0,f:()=>we([[Qe,Ne({x:1,z:-1.6,eng:1,ab:16})],[_,{x:2.4,z:-3.2,c:"rap4",ab:2,h:H,eng:1}],[q[0],{x:-.6,z:-5,c:"ta1",eng:1}],[q[2],{x:1.2,z:-5.6,c:"huhn",eng:1}]])},{b:41,s:"p",l:"gold",h:()=>[2,1.2,1.2],key:1.25,rim:1.5,nebel:.9,sp:[-.5,-3.4,.3],c:x=>[z(.45,.85,x),z(1.18,1.32,x),z(1.35,1.1,x),1,z(1.38,1.48,x),-1.2,42],fo:0,f:()=>{we([[Qe,{x:1,z:-1.2,c:"steh",wi:1.8,rap:1,bl:.8,h:["offen","offen"],eng:1}],[_,{x:2.3,z:-2.9,c:"rap4",ab:3,h:H,eng:1}]]),oe.butterRegen(Qe),oe.wald(Ft),oe.michelle(-.2,-3.6,.2,"sal1",9,{eng:1})}},{b:42,s:"p",l:"pink",h:()=>[2,1.25,1.25],key:1.1,rim:1.4,nebel:1.2,sp:[2.1,-2.8,-.2],c:x=>[z(1,1.75,x),z(1.9,1.2,x),z(4.4,2.5,x),1.6,1.25,-2.4,z(50,44,x)],fo:0,f:()=>{we([[Qe,Te({x:1.65,z:-.7,eng:1})],[bt,Pe({x:.75,z:-1.5,rap:0,eng:1})],[_,Re({x:2.55,z:-1.4,rap:0,eng:1})],[q[0],{x:-1.1,z:-2.9,c:"froh",eng:1}],[q[1],{x:1.2,z:-3.8,c:"maus3",eng:1}],[q[2],{x:-.6,z:-4.6,c:"huhn",eng:1}],[q[4],{x:2.4,z:-4.4,c:"rap4",eng:1}]]),ei(q[0],He[2],"stange")}},{b:44,s:"u",l:"violett",schlag:1,h:()=>[.5,1.3,1.3],key:1.1,rim:1.4,nebel:1.2,sp:[-2,-4.8,.3],c:x=>[z(-.6,.2,x),z(.8,1.25,x),z(1.8,.2,x),0,1.4,-2.8,46,z(-.16,.06,x)],fo:0,f:()=>we([[_,Ne({x:0,z:-2.7})],[bt,{x:-1.5,z:-4.2,c:"rap3",h:H}],[Qe,{x:1.4,z:-4.1,c:"rap4",ab:9,h:H}],[q[3],{x:.5,z:-6.4,c:"maus2"}]])},{b:45,s:"v",l:"pink",h:()=>[1.1,1.1,1.1],key:1.15,rim:1.5,nebel:.8,kz:[.7,0,-4.4],sp:[-1.9,-6.4,.3],c:x=>[z(-1.05,-.45,x),z(1.3,1.42,x),z(-2.65,-2.9,x),z(.3,.48,x),z(1.12,1.22,x),-4.6,36],fo:()=>1.95,dof:.8,f:()=>{oe.wald(dt),We(.5,1.05)}},{b:46,s:"u",l:"gruen",h:()=>[.5,1.1,1.1],key:1.2,rim:1.5,nebel:.7,sp:[1.2,-5.2,-.1],c:x=>[z(-.3,.2,x),1.66,z(-1.35,-1.55,x),0,1.66,-2.8,31],fo:0,dof:1.5,f:()=>we([[_,qe({x:0,z:-2.8,ab:3})]])},{b:47,s:"u",l:"rot",h:()=>[.35,.1,.1],key:.42,rim:1.6,nebel:1.2,sp:[-1.3,-5.8,.2],c:x=>[z(.35,.12,x),1.62,z(-1.6,-1.95,x),0,1.68,-2.8,28],fo:0,dof:1.7,f:()=>we([[_,{x:0,z:-2.8,c:"steh",wi:.5,rap:1,bl:1,h:H}]])},{b:48,s:"u",l:"pink",schlag:1,h:()=>[1,1.2,1.2],key:1.1,rim:1.3,nebel:1.4,sp:[2.2,-9.6,-.2],c:x=>[z(.3,-.2,x),1.15,z(-5.6,-1,x),0,1.35,z(-10,-5.4,x),42],fo:0,f:()=>we([[_,{x:0,z:z(-9.2,-4.3,P.k),c:"gang1",h:[K,X],rap:1}],[bt,{x:-1.3,z:z(-10.6,-5.7,P.k),c:"gang2",ab:1,h:H}],[Qe,{x:1.3,z:z(-10.5,-5.6,P.k),c:"gang3",ab:3,h:H}],[q[0],{x:-2.2,z:z(-12.4,-7.6,P.k),c:"gang1",ab:6}],[q[2],{x:.5,z:z(-12.6,-7.9,P.k),c:"gang3",ab:5}]])},{b:50,s:"u",l:"gold",h:()=>[.8,1.2,1.2],key:1.15,rim:1.3,nebel:.8,sp:[-1.9,-4.2,.4],c:x=>[z(.9,.2,x),.42,z(-.4,-.7,x),0,1.5,-3,48],fo:0,f:()=>we([[_,Pe({x:.1,z:-3,ab:4})],[q[4],{x:1.7,z:-5,c:"br2",ab:12,bl:0}]])},{b:51,s:"u",l:"blau",h:()=>[.7,1.2,1.2],key:1.1,rim:1.1,nebel:.6,sp:[-2.5,-6.3,1],c:x=>[2.5,1.4,z(-1.4,-2.8,x),-1.7,1.35,z(-3.8,-4.4,x),42],fo:0,f:()=>we([[_,Re({x:-1.2,z:-3.9,r:1.1,eng:1,ab:8})],[Qe,{x:-2.2,z:-5,r:1.2,c:"rap4",h:H,eng:1}]])},{b:52,s:"v",l:"rot",schlag:1,feuer:[[-5.6,-9],[5.6,-9],[-4,-11.5],[4,-11.5]],h:()=>[1,1.1,1.1],key:1.15,rim:1.4,nebel:1.2,sp:[3.2,-5.6,-.5],c:x=>{let E=z(-.55,.6,x);return[lt(E)*5,z(.75,1.5,x),-4.6+zn(E)*5,0,1.15,-4.6,42]},fo:0,f:()=>{xi(0,-6.8,.05,1,1.6),we([[_,Te({x:0,z:-3.4,ab:2,eng:1})],[bt,{x:-1.9,z:-5,c:"rap4",h:[K,H],eng:1}],[Qe,{x:1.9,z:-5.1,c:"rap3",h:[H,K],eng:1}],[q[1],{x:-3.4,z:-7,c:"froh",eng:1}]])}},{b:53,s:"v",l:"gold",h:()=>[1.05,1.15,1.15],key:1.2,rim:1.6,nebel:1.1,kz:[0,0,-4.2],sp:[-1.9,-5.8,.4],c:x=>{let E=z(-.5,.45,x);return[lt(E)*2.7,z(1.55,1.42,x),-4.2+zn(E)*2.7,0,1.3,-4.2,34]},fo:0,f:()=>{oe.wald(dt),oe.michelle(0,-4.2,-.3+P.k*.8,"sal1",5,{eng:1,bl:.7,froh:.6}),we([[q[2],{x:-1.5,z:-6.6,c:"huhn"}],[q[4],{x:2.2,z:-6.9,c:"maus1",ab:4}]]),oe.lila(q[2]),P.star=Le}},{b:54,s:"v",l:"violett",h:()=>[.9,1.1,1.1],key:1.2,rim:1.5,nebel:.6,sp:[1.2,-4.7,-.1],c:x=>[z(.25,-.15,x),z(1.6,1.68,x),z(-1.35,-1.5,x),0,1.68,-2.8,31],fo:0,dof:1.5,f:()=>we([[_,qe({x:0,z:-2.8,ab:9})],[q[0],{x:-1.7,z:-6,c:"huhn"}]])},{b:55,s:"v",l:"blau",stat:1,h:()=>[1,1.05,1.05],key:1.1,rim:1.3,nebel:.8,sp:[.95,-5,-.1],c:x=>[z(-.7,.1,x),1.5,z(-.9,-1.6,x),z(-.3,.95,Gt(.2,.8,x)),1.45,-4.6,32],fo:x=>z(1.9,3.5,Gt(.35,.65,x)),dof:1.6,f:()=>we([[_,Pe({x:-.55,z:-2.7,eng:1})],[q[3],{x:2.4,z:-7,c:"rap3",eng:1}]])},{b:56,s:"v",l:"pink",schlag:1,funken:[[-3.6,-6.8],[3.6,-6.8]],h:()=>[1.1,1.15,1.15],key:1.05,rim:1.3,nebel:1,sp:[1.5,-3.9,-.2],c:x=>[z(-2.2,1.4,x),z(.8,4.4,Gt(.2,1,x)),z(1.2,4.2,x),0,z(1.3,2.4,x),-6,z(46,52,x)],fo:0,f:()=>{we([[_,Re({x:0,z:-2.6})],[bt,Ne({x:-1.5,z:-3.2,rap:0})],[Qe,Pe({x:1.4,z:-3.1,rap:0})],[q[0],{x:-3,z:-4.6,c:"froh"}],[q[1],{x:3,z:-4.8,c:"rap4"}],[q[2],{x:-.8,z:-5.2,c:"huhn"}],[q[3],{x:.6,z:-6,c:"maus1"}],[q[4],{x:-2.2,z:-6.4,c:"maus3"}]]),ei(q[0],He[3],"stange"),ei(q[1],He[0],"stange2",2)}},...[[bt,"rot",1.62],[Qe,"blau",1.56],[_,"violett",1.7],[Kt,"gold",1.6]].map(([x,E,ne],fe)=>({b:58+fe*.5,s:fe%2?"u":"v",l:E,h:()=>fe%2?[.6,1.2,1.2]:[1,1.1,1.1],key:1,rim:1.5,nebel:.5,sp:fe===3?null:[1.3,-5,-.1],nah:fe===3,c:ee=>[z(.3,-.1,ee)*(fe%2?-1:1),ne,z(-1.3,-1.6,ee),0,ne,-2.8,31],fo:0,dof:1.5,f:()=>we([[x,{x:0,z:-2.8,c:"steh",wi:2,ab:3,h:[K,X],rap:fe<3,bl:1,froh:fe===3?.9:0,eng:1}]])})),{b:60,s:"v",l:"gold",schlag:1,konf:1,feuer:[[-5,-7.4],[5,-7.4],[-3.8,-10.5],[3.8,-10.5]],h:()=>[1.2,1.25,1.25],key:1.1,rim:1.4,nebel:.9,sp:[.75,-3.4,-.1],c:x=>[z(-1.6,1.2,x),z(.5,.9,x),z(1.4,1,x),0,1.5,-4,48],fo:0,f:()=>{we([[bt,{x:-.4,z:-2.7,c:"hampel",ab:2,h:[K,X],rap:1}],[Qe,{x:1.75,z:-3,c:"froh",h:[K,X],rap:1}],[_,{x:-1.8,z:-3.1,c:"rap1",h:[X,K],rap:1}],[q[0],{x:-3,z:-4.7,c:"froh",ab:1}],[q[1],{x:3,z:-4.9,c:"huhn"}],[q[2],{x:-.6,z:-5.2,c:"maus2"}],[q[3],{x:1.6,z:-5.8,c:"rap4"}]]),ei(q[0],He[2],"stange"),ei(q[1],He[4],"stange2",2)}},{b:62,s:"v",l:"gold",konf:1,h:()=>[1.3,1.1,1.1],key:1,rim:1.2,nebel:.8,sp:[-.2,-4.4,0],c:x=>{let E=Gt(0,1,x);return[z(.4,3.4,E),z(1.5,3.2,E),z(.6,9,E),z(0,.2,E),z(1.35,1.2,E),-3.4,z(44,52,E)]},fo:0,f:()=>{we([[bt,Ne({x:-.6,z:-2.6,eng:1,rap:0})],[Qe,Pe({x:.7,z:-2.7,eng:1,rap:0})],[_,Re({x:-1.7,z:-3.3,eng:1,rap:0})],[q[0],{x:-2.7,z:-4.6,c:"froh",eng:1}],[q[1],{x:2.3,z:-4.2,c:"huhn",eng:1}],[q[2],{x:1.2,z:-5.2,c:"maus3",eng:1}]]),Ws(.9,2.2,Rt+.25,he.set(0,1.3,-3).clone()),yr(2.6,3.6,Rt+.5),Mn("stuhl",3.5,0,3.4,Rt+.6),Mn("sb0",-2.9,0,1.8,2.5),Mn("sb1",3.7,0,.4,-2.2),Mn("fr0",-4.4,0,-1.4,1.9),Mn("fr1",4.6,0,-2.6,-1.8),Mn("fr2",-3.9,0,4,2.6),qs([[1.6,4.6,.5],[-1,5,2],[2.3,5.4,-1],[-.4,3.9,1]])}},{b:64,s:"v",l:"kalt",h:()=>[1.3,1,1],key:1,rim:1.1,nebel:.6,sp:[-.9,-3.4,.2],c:x=>[z(.3,1.5,x),z(1.35,1.65,x),z(4.6,4.2,x),z(1.9,.4,x),1.4,0,40],fo:3.2,dof:.7,f:()=>{we([[bt,{x:-.8,z:-2.9,c:"rap3",eng:1}],[Qe,{x:.5,z:-3,c:"froh",eng:1}],[_,{x:-1.9,z:-3.4,c:"rap4",eng:1}]]),Ws(P.breit<1?.75:.2,1.6,Rt+.1,he.set(-.2,1.3,-3).clone()),yr(P.breit<1?1.55:1.9,P.breit<1?1.2:1.7,Rt-.15),Mn("stuhl",2.9,0,1.2,Rt+.4),Mn("sb0",-2.7,0,.6,2.5),Mn("sb1",3.5,0,-.8,-2.1),Mn("fr0",-3.4,0,-2.6,1.7),qs([[.9,2.6,.5],[1.4,2.9,2]])}},{b:66,s:"v",l:"blau",h:x=>[1.2*(1-Gt(.75,.95,x)),.9*(1-Gt(.35,.5,x)),.9*(1-Gt(.5,.65,x))],key:.5,rim:1,nebel:1.8,nachher:1,sp:[0,-2.2,0],c:x=>[z(0,.12,x),z(1.1,.75,x),z(1.9,1.4,x),0,z(1.5,1.3,x),-9,40],fo:x=>z(4.2,3.6,x),f:()=>{we([[bt,{x:0,z:z(-4.6,-10,P.k),r:Rt,c:"gang1",bl:0,h:H}],[Qe,{x:1.2,z:z(-4.8,-10.2,P.k),r:Rt,c:"gang3",ab:1,bl:0,h:H}],[_,{x:-1.2,z:z(-4.9,-10.1,P.k),r:Rt,c:"gang2",ab:2,bl:0,h:H}]]),qs([[.9,-1.6,.6],[-.8,-1.2,-.5],[1.3,-.8,2]])}}],dt=[[-4.6,-9.4,5],[-3.1,-10,1],[3.2,-10,0],[4.7,-9.4,2],[-6.1,-8.4,3],[6.2,-8.4,1]],Ft=[[-1.9,-6.4,1],[-1.4,-8.4,5],[2.6,-7.4,2],[-2.1,-4.6,0]],_n=[[-2.2,-8.2,5],[2.2,-8.4,1],[-1.5,-9.6,2],[1.5,-9.8,0]],ke={1:0,4(){oe.wald(Ft),oe.lila(_)},5(){oe.lila(_,"Right",{x:.2,z:.3,y:-.06})},6(){oe.qualm(Gt(.5,.8,P.k))},7(){oe.lila(_,"Left")},8(){oe.wald(dt),oe.michelle(3.15,-3.7,-.35,"sal1",2),oe.lila(_),oe.qualm(.8)},10(){oe.wald(dt),oe.michelle(-1.35,-5.4,.2,"sal3",4)},11(){oe.wald(dt),oe.qualm(1),oe.faecher(q[1])},12(){oe.wald(dt),oe.michelle(2.55,z(-10.4,-5.4,P.k),-.1,"sal2",0),oe.lila(_),oe.faecher(Qe)},14(){oe.wald(dt),oe.geld(.5)},15(){oe.wald(dt),oe.michelle(3,-4.3,-.35,"sal3",10),oe.lila(_,"Left"),oe.pumpe(q[4])},16(){oe.wald(dt),oe.michelle(-3.6,-6.4,1.1,"sal1",6,{eng:1}),oe.faecher(_,"Left"),oe.pumpe(q[3])},18(){oe.wald(dt),oe.qualm(1.2),oe.geld(.6)},19(){oe.wald(dt),oe.lila(bt,"Left",{x:.21,z:.28,y:-.05})},20(){oe.wald(_n),oe.michelle(2.3,-2.8,-.45,"sal1",0),oe.lila(_),oe.faecher(Qe),oe.geld(1),oe.champ(q[3]),oe.pumpe(q[0],{schuss:1})},22(){oe.wald(Ft),oe.faecher(q[1])},24(){oe.wald(Ft),oe.geld(1,-2.6),oe.lila(_),oe.michelle(-.15,-1.75,.3,"sal3",8,{eng:1}),oe.champ(q[2]),oe.pumpe(q[3],{schuss:1})},26(){oe.geld(1,-4.5),oe.berg(-2.6,-2.9,.5),oe.qualm(1)},27(){oe.wald(dt),oe.michelle(2.5,-4.2,-.3,"sal1",4)},28(){oe.wald(Ft),oe.lila(q[0]),oe.michelle(-1.35,z(-7.4,-5.2,P.k),.3,"sal2",4)},30(){oe.butterTelefon(Qe)},31(){oe.lila(_)},32(){oe.wald(Ft),oe.michelle(-.55,-3.1,.25,"sal1",8),oe.lila(bt),oe.pumpe(q[1])},35(){oe.wald(Ft),oe.butterFaecher(Qe)},36(){oe.wald(_n),oe.pumpe(q[1])},38(){oe.butterTelefon(Qe)},39(){oe.wald(dt),oe.geld(.5)},40(){oe.wald(Ft),oe.michelle(2.55,-1.9,-.6,"sal3",0,{eng:1}),oe.lila(_,"Right")},42(){oe.wald(Ft),oe.geld(1,-2.6),oe.michelle(-.1,-1.6,.3,"sal1",2,{eng:1}),oe.champ(q[2]),oe.lila(_),oe.pumpe(q[4],{schuss:1})},44(){oe.wald(_n),oe.lila(bt),oe.michelle(1.95,-5,-.3,"sal3",6)},46(){oe.wald(_n),oe.lila(_,"Left",{x:.22,z:.27,y:-.05})},48(){oe.wald(_n),oe.michelle(-2.3,z(-10.2,-5.4,P.k),0,"sal2",8),oe.lila(bt),oe.pumpe(q[0])},50(){oe.geld(.8),oe.faecher(_)},51(){oe.lila(Qe)},52(){oe.wald(dt),oe.michelle(3.1,-4.6,-.5,"sal1",10,{eng:1}),oe.lila(bt),oe.faecher(Qe),oe.qualm(1),oe.berg(-1.5,-3.2,.3)},54(){oe.wald(dt),oe.geld(.6)},55(){oe.wald(dt)},56(){oe.wald(dt),oe.geld(1),oe.michelle(-3.1,-3.5,.4,"sal3",12),oe.lila(Qe),oe.champ(q[2]),oe.champ(q[4]),oe.pumpe(q[3],{schuss:1})},60(){oe.wald(dt),oe.geld(1),oe.michelle(-3.1,-3.3,.4,"sal1",0),oe.champ(q[2]),oe.champ(q[3]),oe.pumpe(Qe,{schuss:1}),oe.lila(_),oe.berg(.6,-1.9,-.3)},62(){oe.michelle(1.75,-3.3,-.3,"sal3",2,{eng:1}),oe.lila(bt),oe.wald([[-4.6,-9.4,5],[-3.1,-10,1],[3.2,-10,0],[4.7,-9.4,2]]),oe.berg(.6,-1.6,-.3)},64(){oe.michelle(1.35,-3.2,-.25,"steh",0,{eng:1,h:["locker","latte"]}),oe.lila(Le,"Left")}};en.forEach((x,E)=>x.e=en[E+1]?.b??lu);let xt={art:"",seit:-99,flg:0,zei:0,nah:0,pkt:0,tr:0,n:0,log:[]},Bt=["huhn","maus1","hippo","hampel","maus3","robo","maus2","br2"],_i=["hoernli","peace","shaka","drei","daumen","zeig"],Nn=x=>{let E=P.s,ne=Ur(E-Math.round(E)),fe=ne<.13?2:ne<.24?1:0;return xt.n++,xt.tr+=fe?1:0,xt.pkt+=[2,6,10][fe]*(x===xt.art&&P.s-xt.seit<3?.4:1),(x==="flagge"&&xt.art==="flagge"||x==="flagge")&&(xt.flg=(xt.flg+(xt.art==="flagge"?1:0))%6),x==="zeichen"&&(xt.zei=(xt.zei+1)%_i.length),x==="tanz"&&(xt.tz=((xt.tz??-1)+1)%Bt.length),x==="nah"&&(xt.nahT=P.s),xt.art=x,xt.seit=P.s,fe},Mr=0,ti=1;function rr(x){let E=Kt;if(Mr=0,x.nah)return;if(!x.sp){Hi(E,null);return}let[ne,fe,ee]=x.sp,be=P.s-xt.seit,Ie=be<8?xt.art:"",ge={x:ne,z:fe,r:ee,c:"rap4",ab:5,h:H,froh:.35,wi:1};if(Ie==="tanz"&&(ge={...ge,c:Bt[xt.tz||0],ab:0,h:H,froh:.9,bl:.5}),Ie==="zeichen"&&(ge={...ge,c:["rap3","rap1","rap4"][xt.zei%3],h:[_i[xt.zei],_i[xt.zei]],boese:.8,froh:0}),Ie==="flagge"&&(ge={...ge,c:"froh",froh:.9}),!x.nachher){let et=P.breit,ze=x.c(.5),Je=ze[0]*(et<1&&Ur(ze[0])>1.6?z(1,et,.5):1),Be=ze[3]*z(1,et,.6)-Je,st=ze[5]-ze[2],at=Rn(.001,Math.hypot(Be,st)),Ct=-st/at,Nt=Be/at,zt=ne*et-Je,kt=fe-ze[2],an=(zt*Be+kt*st)/at,fn=zt*Ct+kt*Nt,Vt=an*Math.tan(ze[6]*Rt/360)*a.aspect,jt=fn;if(Vt>.35){let Fn=Rn(.12,Vt-.32);jt=gi(fn,-Fn,Fn),Ur(jt)<Xn(.55,Fn*.65)&&(jt=(fn<0?-1:1)*Xn(.7,Fn*.7))}ge.x=ne*et+(jt-fn)*Ct,ge.z=fe+(jt-fn)*Nt,ge.eng=1;let nn=he.set(ge.x,1.4,ge.z).applyMatrix4(a.matrixWorldInverse),ri=Rn(.1,-nn.z*Math.tan(a.fov*Rt/360)*a.aspect-.23),Yn=Rn(0,Ur(nn.x)-ri),si=-Math.sign(nn.x)*Yn*Gt(0,.28,Yn)*Gt(.45,1.1,-nn.z);le.set(1,0,0).transformDirection(a.matrixWorld),ge.x+=le.x*si,ge.z+=le.z*si}let Ue=xt.nahT!==void 0?P.s-xt.nahT:99,it=Ue<7?Gt(0,.8,Ue)*(1-Gt(5.6,6.6,Ue)):0;if(it>0){a.updateMatrixWorld();let et=Math.tan(a.fov*Rt/360),ze=.92/et*.36+.36;Mr=it,ti=ze;let Je=0,Be=he.set(Je,-.06,-ze).applyMatrix4(a.matrixWorld),st=Rn(-.75,Xn(.55,Be.y-1.62*(E.o.groesse||1))),at=Be.x,Ct=Be.z;ge.x=z(ge.eng?ge.x:ge.x*P.breit,at,it),ge.z=z(ge.z,Ct,it),ge.y=st*it,ge.eng=1,ge.r=z(ge.r,Math.atan2(a.position.x-at,a.position.z-Ct),it),ge.bl=1,ge.froh=.55,ge.c="steh",ge.wi=1.6,ge.te=1.4;let Nt=xt.art==="zeichen"?_i[xt.zei]:"peace";ge.h=[Nt,Nt],ge.mund=zt=>{zt[0]=.35*it*(.5+.5*lt(P.s*Rt)),zt[5]=.8*it},ge.geste=zt=>{let kt=a.getWorldQuaternion(new on);for(let an of[-1,1]){let fn=an>0?"L":"R",Vt=new F(an*(Xn(.3,et*a.aspect*ze*.61)+.009*lt(P.s*Rt)),-.177+.02*zn(P.s*Rt),-ze+.12).applyMatrix4(a.matrixWorld),jt=new F(an*.72,-1,0).applyQuaternion(kt),nn=kt.clone().multiply(new on().setFromEuler(new Cn(.12,-an*.32,-an*.16)));vi(zt,an>0?"Left":"Right",Vt,jt,it,Yl(fn,nn))}}}if(Hi(E,ge),it>0){let et=Tt(E,"Head").getWorldPosition(he),ze=Ce.set(0,.11*ti*Math.tan(a.fov*Rt/360),-ti).applyMatrix4(a.matrixWorld);E.g.position.addScaledVector(ze.sub(et),it),E.g.updateMatrixWorld(!0),ge.geste(E)}if(Ie==="flagge"){let et=He[xt.flg];ei(E,et,"stange2",0,it>0?.35:.8)}}let Ut=new yn(4,4,{type:Vn,generateMipmaps:!0,minFilter:fi,magFilter:gn}),Yt=new Bn;function ni(){Yt.fov=a.fov,Yt.aspect=a.aspect,Yt.near=a.near,Yt.far=60;let x=a.matrixWorld,E=he.setFromMatrixPosition(x),ne=Ce.set(0,0,-1).transformDirection(x),fe=le.set(0,1,0).transformDirection(x);Yt.position.set(E.x,-E.y,E.z);let ee=new F(E.x+ne.x,-(E.y+ne.y),E.z+ne.z);Yt.up.set(fe.x,-fe.y,fe.z),Yt.lookAt(ee),Yt.updateProjectionMatrix(),Yt.updateMatrixWorld();let be=new li(new F(0,1,0),-.004).applyMatrix4(Yt.matrixWorldInverse),Ie=new _t(be.normal.x,be.normal.y,be.normal.z,be.constant),ge=Yt.projectionMatrix,Ue=new _t((Math.sign(Ie.x)+ge.elements[8])/ge.elements[0],(Math.sign(Ie.y)+ge.elements[9])/ge.elements[5],-1,(1+ge.elements[10])/ge.elements[14]);Ie.multiplyScalar(2/Ie.dot(Ue)),ge.elements[2]=Ie.x,ge.elements[6]=Ie.y,ge.elements[10]=Ie.z+1,ge.elements[14]=Ie.w,Yt.projectionMatrixInverse.copy(ge).invert(),nr.an.value=0,nr.bild.value=null;let it=ft.flatMap(ze=>[ze.pelz,...ze.haare]).filter(ze=>ze?.visible);it.forEach(ze=>ze.visible=!1),tn(0);let et=de.visible;de.visible=!1,n.shadowMap.autoUpdate=!0,n.setRenderTarget(Ut),n.clear(),n.render(s,Yt),n.shadowMap.autoUpdate=!1,de.visible=et,it.forEach(ze=>ze.visible=!0),tn(1),nr.an.value=1,nr.bild.value=Ut.texture}let tn=x=>{for(let E of ft)if(E.nah.length){let ne=E.g.position.distanceTo(a.position)*Math.tan(a.fov*Rt/360),fe=x&&(ne<(t>1?1.75:t?1.25:.85)||E===P.star&&ne<(t>1?2.2:1.5));E.nah.forEach(ee=>ee.visible=fe),E.fern.visible=!fe}},bn=new Ds(n),ii=new Nr(t>1?128:64,{type:Vn}),Ys=new mr(.1,120,ii),du=null,pu=x=>{let E=[];s.traverse(ne=>{ne.isMesh&&ne.visible&&!Object.values(N).includes(ne)&&ne.parent&&(E.push(ne),ne.visible=!1)}),x(),E.forEach(ne=>ne.visible=!0)};function fp(){pu(()=>{nr.an.value=0,Ys.position.set(0,1.3,-3),Ys.update(n,s);let x=bn.fromCubemap(ii.texture);du?.dispose(),du=x,s.environment=x.texture})}pu(()=>{for(let x in N)j(x),W[x]=h.sh?.[x]||Y(x,1.35,x==="v"?-3.5:-3)}),l(),ka.value=1;let mu=[0,0],Zs=1;function gu(x,E,ne){mu=[x,E,ne],n.setPixelRatio(1);let fe=Rn(2,Gi(x*ne*Zs)&-2),ee=Rn(2,Gi(E*ne*Zs)&-2);n.setSize(fe,ee,!1),r.groesse(fe,ee),a.aspect=x/E;let be=t>1?2:3;Ut.setSize(Rn(2,Gi(fe/be)),Rn(2,Gi(ee/be))),nr.groesse.value.set(fe,ee),P.breit=x/E<1?.62:x/E<1.4?.82:1}let vu=-1,t_=!0,dp=0,qa=new Oe,uc=new Oe,fc=new Oe;function pp(x,E=x){let ne=gi((x-ou)/Ql,0,lu-1e-4);P.sp=x,P.t=E,P.b=ne,P.s=ne*4,C(E),Jl.value=Vi.zeit.value=E;let fe=en.length-1;for(;fe>0&&en[fe].b>ne;)fe--;let ee=en[fe];P.k=(ne-ee.b)/(ee.e-ee.b);let be=P.k,Ie=fe!==vu;vu=fe,Ri=0,P.star=null,Ie&&j(ee.s);let ge=rt[ee.l],Ue=ee.h(be),it=ne>=8&&ne<60&&ne!==23||ne>=60&&ne<66?1:.25,et=(ee.h===void 0,1);D[0].setRGB(...ge[0]).multiplyScalar(Ue[0]*(1+.08*it*ae(0,3))),D[1].setRGB(...ge[1]).multiplyScalar(Ue[1]*z(1,.42+1.15*pe(0,2.4),it*.85)),D[2].setRGB(...ge[2]).multiplyScalar(Ue[2]*z(1,.42+1.15*pe(1,2.4),it*.85)),ka.value=ee.nachher?1-Gt(.7,.95,be):1;let ze=Vi.sh.value,Je=W[ee.s];for(let Ve=0;Ve<9;Ve++){let Sn=0,Mi=0,or=0;for(let qi=0;qi<3;qi++){let pc=Je[qi][Ve];Sn+=pc[0]*D[qi].r,Mi+=pc[1]*D[qi].g,or+=pc[2]*D[qi].b}ze[Ve].set(Sn,Mi,or)}ft.forEach(Ve=>{Ve.g.visible=!1});for(let Ve in ut)ut[Ve].parent===s&&(ut[Ve].visible=!1);He.forEach(Ve=>Ve.visible=!1),je.visible=!1,Ze.visible=!1,R.s.visible=!1,Zl.value.forEach(Ve=>Ve.w=0),ir.vorher();let Be=ee.c(be),st=ee.schlag?1:.6,at=.011*(ee.dof?.55:1),Ct=E*1.1,Nt=Be[0]*(P.breit<1&&Ur(Be[0])>1.6?z(1,P.breit,.5):1);a.position.set(Nt+Ga(Ct,1)*at,Be[1]+Ga(Ct,2)*at*.8,Be[2]+Ga(Ct,3)*at),a.up.set(lt(Be[7]||0),zn(Be[7]||0),0),he.set(Be[3]*z(1,P.breit,.6)+Ga(Ct*.9,4)*at*1.6,Be[4]+Ga(Ct*.9,5)*at*1.4,Be[5]),a.lookAt(he);let zt=Math.tan(Be[6]*Rt/360),kt=a.aspect,an=kt>=1.5?zt:kt<.8?zt*(ee.dof>1.1?1.26:1.1):zt*1.06;if(a.fov=Xn(88,2*Math.atan(an)*180/Rt*(1-.022*st*it*ae(0,6))),a.updateProjectionMatrix(),a.updateMatrixWorld(!0),ee.f(be),ke[ee.b]?.(be),a.aspect<1&&P.star&&!ee.stat&&!ee.nachher){let Ve=he.setFromMatrixPosition(Tt(P.star,"Head").matrixWorld).applyMatrix4(a.matrixWorldInverse),Sn=Ve.x/Rn(.2,-Ve.z),Mi=Math.tan(a.fov*Rt/360)*a.aspect*(ee.dof?.14:.5);Ve.z<-.3&&Ur(Sn)>Mi&&(a.rotateY(-(Math.atan(Sn)-Math.atan(Math.sign(Sn)*Mi))),a.updateMatrixWorld(!0))}rr(ee),ir.nachher(),ft.forEach(Ve=>qd(Ve,a,r.h,t>1?1:.7));let fn=[...$,Le,Kt].filter(Ve=>Ve.g.visible)[0],Vt=ee.nah?Kt:P.star||[bt,Qe,_].find(Ve=>Ve.g.visible)||fn,jt=ee.kz?he.set(...ee.kz):Vt?Vt.g.position:he.set(0,.8,-3),nn=Ce.copy(a.position).sub(jt).setY(0).normalize(),ri=le.set(nn.z,0,-nn.x),Yn=ee.s==="p"?-1:1;if(m.target.position.set(jt.x,1.15,jt.z),m.position.copy(m.target.position).addScaledVector(nn,2.7).addScaledVector(ri,1.9*Yn).setY(2.75),m.intensity=61*(ee.key??1)*(ee.dof>1?.87:1),m.color.setRGB(1,.86,.72),m.angle=.62,S.target.position.set(jt.x,1.3,jt.z),S.position.copy(S.target.position).addScaledVector(nn,-2.9).addScaledVector(ri,2.5*Yn).setY(2.7),S.color.copy(D[1]).multiplyScalar(1/Rn(.001,Rn(D[1].r,D[1].g,D[1].b))),S.intensity=85*(ee.rim??1)*z(.75,1.25,pe(0,2.4)*it)*Xn(1,Ue[1]+.15),U.target.position.copy(S.target.position),U.position.copy(U.target.position).addScaledVector(nn,-2.7).addScaledVector(ri,-2.6*Yn).setY(2.4),U.color.copy(D[2]).multiplyScalar(1/Rn(.001,Rn(D[2].r,D[2].g,D[2].b))),U.intensity=85*(ee.rim??1)*z(.75,1.25,pe(1,2.4)*it)*Xn(1,Ue[2]+.15),ee.nachher){let Ve=1-Gt(.7,.95,be);m.intensity*=Ve,S.intensity*=Ve,U.intensity*=Ve}s.environmentIntensity=.75;let si=ee.nebel??1,Fn=qa.copy(D[0]).multiplyScalar(.3).add(uc.copy(D[1]).multiplyScalar(.13)).add(fc.copy(D[2]).multiplyScalar(.13)),yi=ee.s==="v"?.045:ee.s==="p"?.055:.075;nu.value.set(Fn.r*yi*1.4,Fn.g*yi*1.4,Fn.b*yi*1.5,.012+.01*si),s.background.setRGB(Fn.r*yi*.55+6e-4,Fn.g*yi*.55+8e-4,Fn.b*yi*.6+.0018);let Ci=de.material.uniforms;Ci.f1.value.copy(D[1]).multiplyScalar(.055),Ci.f2.value.copy(D[2]).multiplyScalar(.055),Ci.f3.value.copy(D[0]).multiplyScalar(.018),Ci.st.value=Xn(1,.34*si);let sr=new ot,ar=de.geometry.attributes.d,zr=ee.s==="v"?9:3;for(let Ve=0;Ve<J;Ve++){let Sn=(mi(Ve+1)+E*.011*(1+mi(Ve+9)))%1;sr.makeTranslation((Sn-.5)*zr*2.2,mi(Ve+5)*(ee.s==="v"?1.5:1.1)+.15,-1.5-mi(Ve+3)*(ee.s==="v"?12:11)),de.setMatrixAt(Ve,sr),ar.setXYZW(Ve,mi(Ve+7)*6+E*.05*(mi(Ve+2)-.5),2.4+mi(Ve+4)*2.6,lt(Sn*Rt)*(.5+.5*mi(Ve+6)),mi(Ve+8))}ar.needsUpdate=de.instanceMatrix.needsUpdate=!0;let Wi=ee.s==="v"?[[-7,9,-13,0],[7,9,-13,1],[-3.5,10.4,-13.2,1],[3.5,10.4,-13.2,0],[-11,7,-9,0],[11,7,-9,1]]:ee.s==="p"?[[-1.9,4.2,-3,0],[1.9,4.2,-3,1],[-1.9,4.2,-8.6,1],[1.9,4.2,-8.6,0]]:[[-1.35,2.85,-2.8,0],[1.35,2.85,-2.8,1],[-1.35,2.85,-6.5,1],[1.35,2.85,-6.5,0]],Ii=new vn;for(let Ve=0;Ve<Ee;Ve++){let Sn=Wi[Ve];if(!Sn){w.setMatrixAt(Ve,sr.makeScale(0,0,0)),L.setMatrixAt(Ve,sr);continue}let Mi=D[1+Sn[3]],or=ee.s==="v"?1:.35;Ii.position.set(Sn[0],Sn[1],Sn[2]),Ii.rotation.set((ee.s==="v"?-.75:-.12)+.28*or*lt(P.s*Rt/4+Ve),0,.45*or*lt(P.s*Rt/4*1.5+Ve*1.9)-(Sn[0]>0?.25:-.25)*(ee.s==="v"?1:.2));let qi=ee.s==="v"?13:3.6;Ii.scale.set(qi*.16,qi,qi*.16),Ii.updateMatrix(),w.setMatrixAt(Ve,Ii.matrix),w.setColorAt(Ve,qa.copy(Mi).multiplyScalar((ee.s==="v"?.28:.1)*si)),Ii.scale.setScalar(ee.s==="v"?1.5:.001),Ii.updateMatrix(),L.setMatrixAt(Ve,Ii.matrix),L.setColorAt(Ve,qa.copy(Mi).multiplyScalar(2.6))}for(let Ve of[w,L])Ve.instanceMatrix.needsUpdate=!0,Ve.instanceColor.needsUpdate=!0;let dc=ee.feuer?Rn(Math.exp(-((ne-ee.b)*4)%4*1.1),0)*(ne-ee.b<4?1:0):0;if(se.visible=dc>.02,se.visible){let Ve=se.material.uniforms;Ve.ze.value=E,Ve.an.value=dc,ee.feuer.forEach(([Sn,Mi],or)=>Ve.x.value[or].set(Sn*z(1,P.breit,.5),0,Mi)),S.intensity+=dc*60}if(A.visible=!!ee.funken||ee.b===62,A.visible){let Ve=A.material.uniforms;Ve.ze.value=E,Ve.an.value=ee.b===62?1-Gt(.1,.3,be):1,(ee.funken||[[-4,-7],[4,-7]]).forEach(([Sn,Mi],or)=>Ve.x.value[or].set(Sn*z(1,P.breit,.5),0,Mi))}k.visible=!!ee.konf,k.visible&&(k.material.uniforms.ze.value=(ne-60)*Ql,k.material.uniforms.li.value.copy(D[1]).add(D[2]).multiplyScalar(.1).add(qa.setRGB(.5,.45,.4)),k.material.uniforms.m.value.set(0,0,-3.2)),Mt.value.setRGB(9,8.4,7.6),Ie&&fp(),t>1||Ie||!(dp++&1)?ni():tn(1);let mp=ne<.6?1-Gt(.02,.5,ne):ne>67.2?Gt(67.25,67.95,ne):0,gp=typeof ee.fo=="function"?ee.fo(be):ee.fo||(Vt?Rn(.4,he.setFromMatrixPosition(Tt(Vt,"Head").matrixWorld).sub(a.position).dot(Ce.set(0,0,-1).transformDirection(a.matrixWorld))-.07):4);uc.setRGB(...ge[2]).multiplyScalar(.1),fc.setRGB(1.03,1,.955);let vp=z(gp,ti-.05,Gt(.35,.8,Mr));return r.male(s,a,{zeit:E,fokus:vp,dof:(ee.dof??.19)*.66,belich:1.16,schatten:uc,lichter:fc,schwarz:mp,weiss:0,bloom:.055,streif:.17,rand:.68,satt:1.035,ab:.29,balken:i.balken?i.balken():0}),fe}return{SH:W,male:pp,groesse:gu,setzSkala(x){Ur(x-Zs)>.01&&(Zs=x,gu(...mu))},skala:()=>Zs,druck:Nn,SP:xt,Z:P,SZ:en,ENDE:ou+lu*Ql,TAKT:Ql,V0:ou,r:n,cam:a,sz:s,teile:x=>{bt=$[x[0]],Qe=$[x[1]],_=$[x[2]]},ALLE:ft,D:ut}}var jd=new Map,ln=i=>document.getElementById(i),Wa=(i,e)=>{try{return e===void 0?jd.get(i)??(i==="stadt"||i==="lattesound"?localStorage.getItem(i):null):jd.set(i,e)}catch{return null}},ac=i=>{try{return JSON.parse(Wa(i)||"null")}catch{return null}},uu=new URLSearchParams(location.search),tc=ac("stadt")||{},H1=String(ac("latte-name")||"").slice(0,14)||"Du",Qd={michelle:[1,9,2,0,0,0,10,9,10,4,10,1,0,0,0,0,0],latte:[0,8,1,0,4,1,4,1,4,3,4,0,2,1,0,0,0],jade:[0,1,0,3,0,0,0,3,7,3,1,0,1,0,0,0,0],gaggi:[0,0,3,1,3,0,0,0,3,1,10,3,7,0,0,0,0],anwalt:[1,3,0,0,0,0,0,2,10,0,10,1,1,0,0,0,0],samshel:[0,4,6,0,0,2,5,1,9,0,1,3,6,1,0,0,0],sevderus:[1,4,3,0,0,4,0,4,0,2,0,13,3,0,0,0,0],becher:[0,13,0,2,0,9,3,0,3,1,1,0,2,0,0,0,0],benno:[0,2,5,0,0,6,3,5,1,0,1,0,0,1,0,0,0]},W1=Array.isArray(tc.ich)&&tc.ich.length>=14?tc.ich:Qd[tc.figur]||Qd.latte,oc=matchMedia("(pointer:coarse)").matches,q1=navigator.deviceMemory&&navigator.deviceMemory<4||navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4&&oc,ic=uu.has("q")?+uu.get("q"):q1?0:oc?1:2,St=null,On=null,Ha=null,ks=null,rp=0,Vs=!1;var lc=!1,sp=null,rc=()=>Wa("lattesound")!=="off",X1=ln("film"),Y1=()=>Math.min(devicePixelRatio||1,ic>1||ic?1.5:1.1),ap=()=>{St&&St.groesse(innerWidth,innerHeight,Y1())},ep=i=>{ln("los").textContent=i},cu=i=>new Promise(e=>setTimeout(e,i));async function Z1(){let i=fetch("../lied.mp3").then(a=>{if(!a.ok)throw new Error("lied "+a.status);return a.arrayBuffer()}).then(async a=>{let o=window.OfflineAudioContext||window.webkitOfflineAudioContext;try{Ha=await new o(2,44100,44100).decodeAudioData(a.slice(0))}catch{}return a}).catch(()=>null);St=await $d({leinwand:X1,weg:"./",stufe:ic,figur:W1,fort:a=>{ln("bal").style.width=Math.round(a*70)+"%"}}),ap();let e=[.5,4.5,8.6,21.5,26.5,34.5,37.5,60.5,62.8,56.7];ep("Licht wird eingerichtet"),await cu(40);for(let[a,o]of e.entries())St.male(St.V0+o*St.TAKT,0),St.r.info.reset(),ln("bal").style.width=70+Math.round((a+1)/e.length*26)+"%",await cu(30);let t=St.r.getContext(),n=new Uint8Array(4),r=()=>{let a=performance.now();for(let o=0;o<2;o++)St.male(St.V0+56.72*St.TAKT,0);return t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,n),St.r.info.reset(),(performance.now()-a)/2};r();let s=r();oc&&s>26&&St.setzSkala(s>70?.5:s>42?.66:.8),window.__lied=await Promise.race([i,cu(9e3)]),St.male(St.V0+(ic>1?20.4:56.75)*St.TAKT,0),St.r.info.reset(),ln("bal").style.width="100%",document.body.classList.add("bereit"),ln("los").disabled=!1,ep("Action!")}var sc=0,J1=()=>{if(!Vs)return 0;let i=(performance.now()-sc)/1e3;if(On&&ks&&On.state==="running"){let e=Math.max(0,On.currentTime-rp-(On.outputLatency||0));return Math.abs(e-i)>.05&&(sc=performance.now()-e*1e3),e}return i};function K1(i){if(!Ha||!On)return;try{ks?.stop()}catch{}ks=On.createBufferSource(),ks.buffer=Ha;let e=On.createGain();e.gain.value=rc()?.9:0,ks.connect(e).connect(On.destination),St.klang=e,rp=On.currentTime+.06-i,ks.start(On.currentTime+.06,i)}function op(i=0){if(St){sc=performance.now()-i*1e3,Vs=!0,lc=!1,Object.assign(St.SP,{art:"",seit:-99,pkt:0,tr:0,n:0,nahT:void 0}),document.body.className="bereit spielt",lp(0);try{On??(On=new(window.AudioContext||window.webkitAudioContext));let e=()=>K1((performance.now()-sc)/1e3),t=On.resume();Ha?On.state==="running"?e():(t||Promise.resolve()).then(e,()=>{}):window.__lied&&On.decodeAudioData(window.__lied.slice(0)).then(n=>{Ha=n,e()},()=>{})}catch{}try{navigator.wakeLock?.request("screen").then(e=>sp=e,()=>{})}catch{}}}var $1=0,lp=i=>{$1=i,ln("fame").textContent=Math.round(i)},cp=(i,e)=>{if(e?.preventDefault(),!Vs||lc)return;let t=St.druck(i),n=document.querySelector('[data-a="'+i+'"]');lp(St.SP.pkt),n.classList.remove("gut","spitze"),n.offsetWidth,t&&n.classList.add(t>1?"spitze":"gut"),navigator.vibrate?.(t>1?18:8);let r=document.createElement("i");r.className="plus"+(t>1?" top":""),r.textContent=t>1?"Im Takt!":t?"+6":"+2",n.append(r),setTimeout(()=>r.remove(),700)};document.querySelectorAll("[data-a]").forEach(i=>i.addEventListener("pointerdown",e=>cp(i.dataset.a,e)));addEventListener("keydown",i=>{let e={1:"tanz",2:"flagge",3:"zeichen",4:"nah"}[i.key];e&&!i.repeat&&cp(e),i.key==="Escape"&&(location.href="../")});ln("szene").value=uu.get("b")||"0";ln("szene").selectedIndex<0&&(ln("szene").value="0");ln("los").onclick=()=>{let i=Number(ln("szene").value);op(i?i*St.TAKT+St.V0:0)};ln("zu").onclick=()=>location.href="../";ln("ton").onclick=()=>{Wa("lattesound",rc()?"off":"on"),hp(),St?.klang&&(St.klang.gain.value=rc()?.9:0)};var hp=()=>ln("ton").classList.toggle("aus",!rc());hp();ln("nochmal").onclick=()=>op(0);ln("heim").onclick=()=>location.href="../";var j1=[[0,"Statist"],[250,"Komparse"],[600,"Nebenrolle"],[1100,"Publikumsliebling"],[1800,"Hauptrolle"],[2600,"Superstar"]];function Q1(){lc=!0,Vs=!1;try{sp?.release()}catch{}let i=Math.round(St.SP.pkt),e=j1.findLast(r=>i>=r[0])[1],t=ac("dreh")||{},n=Math.max(t.b||0,i);Wa("dreh",JSON.stringify({n:(t.n||0)+1,b:n})),document.body.className="bereit ende",ln("rolle").textContent=e,ln("wer").textContent=H1,ln("pkt").textContent=i,ln("neu").hidden=!(i>(t.b||0)&&i>0)}var tp=0,hu=0,nc=0,np=0;function up(i){if(requestAnimationFrame(up),!St)return;let e=i-tp;if(tp=i,!document.hidden){if(Vs){let t=J1();if(t>=St.ENDE-.05)return Q1();St.male(t,t),St.r.info.reset();let n=(St.Z.s%1+1)%1;document.documentElement.style.setProperty("--t",n.toFixed(3));let r=Math.floor(t*25);if(r!==np){np=r;let s=a=>String(Math.floor(a)).padStart(2,"0");ln("tc").textContent="00:"+s(t/60)+":"+s(t%60)+":"+s(r%25)}if(ln("titel").classList.toggle("an",St.Z.b>.7&&St.Z.b<2),e<200&&(hu+=e,nc++),nc>=30){let s=hu/nc;nc=hu=0;let a=St.skala();s>30&&a>.5?St.setzSkala(Math.max(.5,a*(s>45?.78:.88))):s<18.5&&a<1&&St.setzSkala(Math.min(1,a*1.08))}}else if(!oc&&!lc&&document.body.classList.contains("bereit")){let t=St.V0+(20.4+i*12e-5%1.4)*St.TAKT;St.male(t,i/1e3),St.r.info.reset()}}}addEventListener("resize",ap);document.addEventListener("visibilitychange",()=>{!On||!Vs||(document.hidden?On.suspend():On.resume())});var e_=(()=>{try{let i=document.createElement("canvas").getContext("webgl2");return!!i&&!!i.getExtension("EXT_color_buffer_float")||!!i&&!!i.getExtension("EXT_color_buffer_half_float")}catch{return!1}})();e_?Z1().then(()=>requestAnimationFrame(up)).catch(i=>{console.error(i),ip(i)}):ip("WebGL2 fehlt");function ip(i){let e=document.createElement("p");e.style.cssText="margin:0;opacity:.6;font-size:12px;text-align:center;max-width:300px;overflow-wrap:anywhere",e.textContent=String(i?.message||i||"").slice(0,160),ln("vorn").append(e),ln("los").textContent="Geht auf diesem Ger\xE4t nicht";let t=ac("dreh")||{};Wa("dreh",JSON.stringify({n:(t.n||0)+1,b:t.b||0})),ln("los").disabled=!1,ln("los").onclick=()=>location.href="../"}window.DF=()=>St;})();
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
