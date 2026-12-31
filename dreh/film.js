(()=>{var hf=0,Qc=1,uf=2;var Xr=1,ff=2,Ps=3,Qi=0,Bn=1,wn=2,Yr=0,Ls=1,ni=2,eh=3,th=4,df=5;var Zr=100,pf=101,mf=102,gf=103,vf=104,xf=200,_f=201,yf=202,bf=203,nh=204,ih=205,Mf=206,Sf=207,wf=208,Tf=209,Af=210,Ef=211,Rf=212,Cf=213,If=214,Eo=0,Ro=1,Co=2,bs=3,Io=4,Po=5,Lo=6,Do=7,rh=0,Pf=1,Lf=2,Ai=0,sh=1,ah=2,oh=3,lh=4,ch=5,hh=6,uh=7,qc="attached",Df="detached",fh=300,vr=301,Pr=302,Ra=303,Ca=304,Ms=1e3,Ji=1001,Fo=1002,cn=1003,rl=1004;var dh=1005;var pn=1006,Ff=1007;var pi=1008;var ii=1009,ph=1010,mh=1011,Ds=1012,sl=1013,mi=1014,Un=1015,kn=1016,al=1017,ol=1018,Jr=1020,gh=35902,vh=35899,xh=1021,_h=1022,ri=1023,Ki=1026,er=1027,ll=1028,cl=1029,Lr=1030,hl=1031;var ul=1033,Ia=33776,Pa=33777,La=33778,Da=33779,fl=35840,dl=35841,pl=35842,ml=35843,gl=36196,vl=37492,xl=37496,_l=37488,yl=37489,Fa=37490,bl=37491,Ml=37808,Sl=37809,wl=37810,Tl=37811,Al=37812,El=37813,Rl=37814,Cl=37815,Il=37816,Pl=37817,Ll=37818,Dl=37819,Fl=37820,Nl=37821,Ul=36492,zl=36494,Ol=36495,Bl=36283,kl=36284,Na=36285,Vl=36286;var la=2300,No=2301,wo=2302,Xc=2303,Yc=2400,Zc=2401,Jc=2402;var Nf=3200;var Gl=0,Uf=1,xr="",Rn="srgb",Tr="srgb-linear",ca="linear",Kt="srgb";var To=7680;var zf=519,Of=512,Bf=513,kf=514,yh=515,Vf=516,Gf=517,bh=518,Mh=519,Hf=35044;var Sh="300 es",Si=2e3,Ss=2001;function Rp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Cp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Cp.Float16Array=Float16Array);function Ip(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wf(){let i=ws("canvas");return i.style.display="block",i}var Au={},Ts=null;function wh(...i){let e="THREE."+i.shift();Ts?Ts("log",e,...i):console.log(e,...i)}function qf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function rt(...i){i=qf(i);let e="THREE."+i.shift();if(Ts)Ts("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ct(...i){i=qf(i);let e="THREE."+i.shift();if(Ts)Ts("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function wi(...i){let e=i.join(" ");e in Au||(Au[e]=!0,rt(...i))}function Xf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Yf={[Eo]:Eo,[Co]:Lo,[Io]:Io,[bs]:Po,[Ro]:Ro,[Lo]:Co,[Do]:Do,[Po]:bs},$i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Eu=1234567,aa=Math.PI/180,Hr=180/Math.PI;function Kr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gn[i&255]+Gn[i>>8&255]+Gn[i>>16&255]+Gn[i>>24&255]+"-"+Gn[e&255]+Gn[e>>8&255]+"-"+Gn[e>>16&15|64]+Gn[e>>24&255]+"-"+Gn[t&63|128]+Gn[t>>8&255]+"-"+Gn[t>>16&255]+Gn[t>>24&255]+Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]).toLowerCase()}function Rt(i,e,t){return Math.max(e,Math.min(t,i))}function Th(i,e){return(i%e+e)%e}function Pp(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Lp(i,e,t){return i!==e?(t-i)/(e-i):0}function oa(i,e,t){return(1-t)*i+t*e}function Dp(i,e,t,n){return oa(i,e,1-Math.exp(-t*n))}function Fp(i,e=1){return e-Math.abs(Th(i,e*2)-e)}function Np(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Up(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function zp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Op(i,e){return i+Math.random()*(e-i)}function Bp(i){return i*(.5-Math.random())}function kp(i){i!==void 0&&(Eu=i);let e=Eu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vp(i){return i*aa}function Gp(i){return i*Hr}function Hp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Wp(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ua(i){return Math.pow(2,Math.floor(Math.log2(i)))}function qp(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),f=s((e-n)/2),u=a((e-n)/2),d=s((n-e)/2),v=a((n-e)/2);switch(r){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*v,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*v,o*c);break;case"ZYZ":i.set(l*v,l*d,o*h,o*c);break;default:rt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ah(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ah(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Jf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ah(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Fs={DEG2RAD:aa,RAD2DEG:Hr,generateUUID:Kr,clamp:Rt,euclideanModulo:Th,mapLinear:Pp,inverseLerp:Lp,lerp:oa,damp:Dp,pingpong:Fp,smoothstep:Np,smootherstep:Up,randInt:zp,randFloat:Op,randFloatSpread:Bp,seededRandom:kp,degToRad:Vp,radToDeg:Gp,isPowerOfTwo:Hp,ceilPowerOfTwo:Wp,floorPowerOfTwo:Ua,setQuaternionFromProperEuler:qp,normalize:Jf,denormalize:Zf},Lh=class Lh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lh.prototype.isVector2=!0;var je=Lh,hn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],f=n[r+3],u=s[a+0],d=s[a+1],v=s[a+2],b=s[a+3];if(f!==b||l!==u||c!==d||h!==v){let m=l*u+c*d+h*v+f*b;m<0&&(u=-u,d=-d,v=-v,b=-b,m=-m);let g=1-o;if(m<.9995){let M=Math.acos(m),D=Math.sin(M);g=Math.sin(g*M)/D,o=Math.sin(o*M)/D,l=l*g+u*o,c=c*g+d*o,h=h*g+v*o,f=f*g+b*o}else{l=l*g+u*o,c=c*g+d*o,h=h*g+v*o,f=f*g+b*o;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],f=s[a],u=s[a+1],d=s[a+2],v=s[a+3];return e[t]=o*v+h*f+l*d-c*u,e[t+1]=l*v+h*u+c*f-o*d,e[t+2]=c*v+h*d+o*u-l*f,e[t+3]=h*v-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),f=o(s/2),u=l(n/2),d=l(r/2),v=l(s/2);switch(a){case"XYZ":this._x=u*h*f+c*d*v,this._y=c*d*f-u*h*v,this._z=c*h*v+u*d*f,this._w=c*h*f-u*d*v;break;case"YXZ":this._x=u*h*f+c*d*v,this._y=c*d*f-u*h*v,this._z=c*h*v-u*d*f,this._w=c*h*f+u*d*v;break;case"ZXY":this._x=u*h*f-c*d*v,this._y=c*d*f+u*h*v,this._z=c*h*v+u*d*f,this._w=c*h*f-u*d*v;break;case"ZYX":this._x=u*h*f-c*d*v,this._y=c*d*f+u*h*v,this._z=c*h*v-u*d*f,this._w=c*h*f+u*d*v;break;case"YZX":this._x=u*h*f+c*d*v,this._y=c*d*f+u*h*v,this._z=c*h*v-u*d*f,this._w=c*h*f-u*d*v;break;case"XZY":this._x=u*h*f-c*d*v,this._y=c*d*f-u*h*v,this._z=c*h*v+u*d*f,this._w=c*h*f+u*d*v;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Dh=class Dh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ru.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ru.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),h=2*(o*t-s*r),f=2*(s*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-s*f,this.z=r+l*f+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xc.copy(this).projectOnVector(e),this.sub(xc)}reflect(e){return this.sub(xc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Dh.prototype.isVector3=!0;var U=Dh,xc=new U,Ru=new hn,Fh=class Fh{constructor(e,t,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],v=n[8],b=r[0],m=r[3],g=r[6],M=r[1],D=r[4],C=r[7],I=r[2],w=r[5],p=r[8];return s[0]=a*b+o*M+l*I,s[3]=a*m+o*D+l*w,s[6]=a*g+o*C+l*p,s[1]=c*b+h*M+f*I,s[4]=c*m+h*D+f*w,s[7]=c*g+h*C+f*p,s[2]=u*b+d*M+v*I,s[5]=u*m+d*D+v*w,s[8]=u*g+d*C+v*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*s,d=c*s-a*l,v=t*f+n*u+r*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/v;return e[0]=f*b,e[1]=(r*c-h*n)*b,e[2]=(o*n-r*a)*b,e[3]=u*b,e[4]=(h*t-r*l)*b,e[5]=(r*s-o*t)*b,e[6]=d*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*s)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_c.makeScale(e,t)),this}rotate(e){return wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_c.makeRotation(-e)),this}translate(e,t){return wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_c.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Fh.prototype.isMatrix3=!0;var mt=Fh,_c=new mt,Cu=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Iu=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xp(){let i={enabled:!0,workingColorSpace:Tr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Kt&&(r.r=pr(r.r),r.g=pr(r.g),r.b=pr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Kt&&(r.r=ys(r.r),r.g=ys(r.g),r.b=ys(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===xr?ca:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Tr]:{primaries:e,whitePoint:n,transfer:ca,toXYZ:Cu,fromXYZ:Iu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:e,whitePoint:n,transfer:Kt,toXYZ:Cu,fromXYZ:Iu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),i}var Ot=Xp();function pr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ss,Uo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ss===void 0&&(ss=ws("canvas")),ss.width=e.width,ss.height=e.height;let r=ss.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ss}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ws("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=pr(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pr(t[n]/255)*255):t[n]=pr(t[n]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yp=0,As=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Kr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(yc(r[a].image)):s.push(yc(r[a]))}else s=yc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function yc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Uo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}var Zp=0,bc=new U,Wn=class i extends $i{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ji,r=Ji,s=pn,a=pi,o=ri,l=ii,c=i.DEFAULT_ANISOTROPY,h=xr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Kr(),this.name="",this.source=new As(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bc).x}get height(){return this.source.getSize(bc).y}get depth(){return this.source.getSize(bc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ms:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case Fo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ms:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case Fo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=fh;Wn.DEFAULT_ANISOTROPY=1;var Nh=class Nh{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Rt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],v=l[9],b=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-b)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+b)<.1&&Math.abs(v+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let D=(c+1)/2,C=(d+1)/2,I=(g+1)/2,w=(h+u)/4,p=(f+b)/4,S=(v+m)/4;return D>C&&D>I?D<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(D),r=w/n,s=p/n):C>I?C<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(C),n=w/r,s=S/r):I<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(I),n=p/s,r=S/s),this.set(n,r,s,t),this}let M=Math.sqrt((m-v)*(m-v)+(f-b)*(f-b)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-v)/M,this.y=(f-b)/M,this.z=(u-h)/M,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this.w=Rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this.w=Rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Nh.prototype.isVector4=!0;var xt=Nh,zo=class extends $i{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Wn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new As(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends zo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ha=class extends Wn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oo=class extends Wn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var il=class il{constructor(e,t,n,r,s,a,o,l,c,h,f,u,d,v,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,h,f,u,d,v,b,m)}set(e,t,n,r,s,a,o,l,c,h,f,u,d,v,b,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=v,g[11]=b,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new il().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/as.setFromMatrixColumn(e,0).length(),s=1/as.setFromMatrixColumn(e,1).length(),a=1/as.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let u=a*h,d=a*f,v=o*h,b=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+v*c,t[5]=u-b*c,t[9]=-o*l,t[2]=b-u*c,t[6]=v+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,v=c*h,b=c*f;t[0]=u+b*o,t[4]=v*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-v,t[6]=b+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,v=c*h,b=c*f;t[0]=u-b*o,t[4]=-a*f,t[8]=v+d*o,t[1]=d+v*o,t[5]=a*h,t[9]=b-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,v=o*h,b=o*f;t[0]=l*h,t[4]=v*c-d,t[8]=u*c+b,t[1]=l*f,t[5]=b*c+u,t[9]=d*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,v=o*l,b=o*c;t[0]=l*h,t[4]=b-u*f,t[8]=v*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+v,t[10]=u-b*f}else if(e.order==="XZY"){let u=a*l,d=a*c,v=o*l,b=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+b,t[5]=a*h,t[9]=d*f-v,t[2]=v*f-d,t[6]=o*h,t[10]=b*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jp,e,Kp)}lookAt(e,t,n){let r=this.elements;return li.subVectors(e,t),li.lengthSq()===0&&(li.z=1),li.normalize(),br.crossVectors(n,li),br.lengthSq()===0&&(Math.abs(n.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),br.crossVectors(n,li)),br.normalize(),Ka.crossVectors(li,br),r[0]=br.x,r[4]=Ka.x,r[8]=li.x,r[1]=br.y,r[5]=Ka.y,r[9]=li.y,r[2]=br.z,r[6]=Ka.z,r[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],v=n[2],b=n[6],m=n[10],g=n[14],M=n[3],D=n[7],C=n[11],I=n[15],w=r[0],p=r[4],S=r[8],O=r[12],P=r[1],q=r[5],K=r[9],B=r[13],Z=r[2],te=r[6],he=r[10],H=r[14],re=r[3],$=r[7],ie=r[11],we=r[15];return s[0]=a*w+o*P+l*Z+c*re,s[4]=a*p+o*q+l*te+c*$,s[8]=a*S+o*K+l*he+c*ie,s[12]=a*O+o*B+l*H+c*we,s[1]=h*w+f*P+u*Z+d*re,s[5]=h*p+f*q+u*te+d*$,s[9]=h*S+f*K+u*he+d*ie,s[13]=h*O+f*B+u*H+d*we,s[2]=v*w+b*P+m*Z+g*re,s[6]=v*p+b*q+m*te+g*$,s[10]=v*S+b*K+m*he+g*ie,s[14]=v*O+b*B+m*H+g*we,s[3]=M*w+D*P+C*Z+I*re,s[7]=M*p+D*q+C*te+I*$,s[11]=M*S+D*K+C*he+I*ie,s[15]=M*O+D*B+C*H+I*we,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],v=e[3],b=e[7],m=e[11],g=e[15],M=l*d-c*u,D=o*d-c*f,C=o*u-l*f,I=a*d-c*h,w=a*u-l*h,p=a*f-o*h;return t*(b*M-m*D+g*C)-n*(v*M-m*I+g*w)+r*(v*D-b*I+g*p)-s*(v*C-b*w+m*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(s*h-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],v=e[12],b=e[13],m=e[14],g=e[15],M=t*o-n*a,D=t*l-r*a,C=t*c-s*a,I=n*l-r*o,w=n*c-s*o,p=r*c-s*l,S=h*b-f*v,O=h*m-u*v,P=h*g-d*v,q=f*m-u*b,K=f*g-d*b,B=u*g-d*m,Z=M*B-D*K+C*q+I*P-w*O+p*S;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let te=1/Z;return e[0]=(o*B-l*K+c*q)*te,e[1]=(r*K-n*B-s*q)*te,e[2]=(b*p-m*w+g*I)*te,e[3]=(u*w-f*p-d*I)*te,e[4]=(l*P-a*B-c*O)*te,e[5]=(t*B-r*P+s*O)*te,e[6]=(m*C-v*p-g*D)*te,e[7]=(h*p-u*C+d*D)*te,e[8]=(a*K-o*P+c*S)*te,e[9]=(n*P-t*K-s*S)*te,e[10]=(v*w-b*C+g*M)*te,e[11]=(f*C-h*w-d*M)*te,e[12]=(o*O-a*q-l*S)*te,e[13]=(t*q-n*O+r*S)*te,e[14]=(b*D-v*I-m*M)*te,e[15]=(h*I-f*D+u*M)*te,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,f=o+o,u=s*c,d=s*h,v=s*f,b=a*h,m=a*f,g=o*f,M=l*c,D=l*h,C=l*f,I=n.x,w=n.y,p=n.z;return r[0]=(1-(b+g))*I,r[1]=(d+C)*I,r[2]=(v-D)*I,r[3]=0,r[4]=(d-C)*w,r[5]=(1-(u+g))*w,r[6]=(m+M)*w,r[7]=0,r[8]=(v+D)*p,r[9]=(m-M)*p,r[10]=(1-(u+b))*p,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=as.set(r[0],r[1],r[2]).length(),o=as.set(r[4],r[5],r[6]).length(),l=as.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Li.copy(this);let c=1/a,h=1/o,f=1/l;return Li.elements[0]*=c,Li.elements[1]*=c,Li.elements[2]*=c,Li.elements[4]*=h,Li.elements[5]*=h,Li.elements[6]*=h,Li.elements[8]*=f,Li.elements[9]*=f,Li.elements[10]*=f,t.setFromRotationMatrix(Li),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=Si,l=!1){let c=this.elements,h=2*s/(t-e),f=2*s/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),v,b;if(l)v=s/(a-s),b=a*s/(a-s);else if(o===Si)v=-(a+s)/(a-s),b=-2*a*s/(a-s);else if(o===Ss)v=-a/(a-s),b=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Si,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-r),u=-(t+e)/(t-e),d=-(n+r)/(n-r),v,b;if(l)v=1/(a-s),b=a/(a-s);else if(o===Si)v=-2/(a-s),b=-(a+s)/(a-s);else if(o===Ss)v=-1/(a-s),b=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=v,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};il.prototype.isMatrix4=!0;var ot=il,as=new U,Li=new ot,Jp=new U(0,0,0),Kp=new U(1,1,1),br=new U,Ka=new U,li=new U,Pu=new ot,Lu=new hn,Ln=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],f=r[2],u=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Rt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lu.setFromEuler(this),this.setFromQuaternion(Lu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var ua=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$p=0,Du=new U,os=new hn,cr=new ot,$a=new U,js=new U,jp=new U,Qp=new hn,Fu=new U(1,0,0),Nu=new U(0,1,0),Uu=new U(0,0,1),zu={type:"added"},em={type:"removed"},ls={type:"childadded",child:null},Mc={type:"childremoved",child:null},Sc=!0,wc=!0,xn=class i extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=Kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Ln,n=new hn,r=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ot},normalMatrix:{value:new mt}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=Sc,this.matrixWorldAutoUpdate=wc,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.multiply(os),this}rotateOnWorldAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.premultiply(os),this}rotateX(e){return this.rotateOnAxis(Fu,e)}rotateY(e){return this.rotateOnAxis(Nu,e)}rotateZ(e){return this.rotateOnAxis(Uu,e)}translateOnAxis(e,t){return Du.copy(e).applyQuaternion(this.quaternion),this.position.add(Du.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fu,e)}translateY(e){return this.translateOnAxis(Nu,e)}translateZ(e){return this.translateOnAxis(Uu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(cr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$a.copy(e):$a.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cr.lookAt(js,$a,this.up):cr.lookAt($a,js,this.up),this.quaternion.setFromRotationMatrix(cr),r&&(cr.extractRotation(r.matrixWorld),os.setFromRotationMatrix(cr),this.quaternion.premultiply(os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zu),ls.child=e,this.dispatchEvent(ls),ls.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(em),Mc.child=e,this.dispatchEvent(Mc),Mc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),cr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),cr.multiply(e.parent.matrixWorld)),e.applyMatrix4(cr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zu),ls.child=e,this.dispatchEvent(ls),ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,e,jp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,Qp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wc=e}};xn.DEFAULT_UP=new U(0,1,0);var ui=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},tm={type:"move"},Es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),g=this._getHandJoint(c,b);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,v=.005;c.inputState.pinching&&u>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tm)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ui;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Or={h:0,s:0,l:0};function Tc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ot.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ot.workingColorSpace){if(e=Th(e,1),t=Rt(t,0,1),n=Rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Tc(a,s,e+1/3),this.g=Tc(a,s,e),this.b=Tc(a,s,e-1/3)}return Ot.colorSpaceToWorking(this,r),this}setStyle(e,t=Rn){function n(s){s!==void 0&&parseFloat(s)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rn){let n=Kf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}copyLinearToSRGB(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rn){return Ot.workingToColorSpace(Hn.copy(this),e),Math.round(Rt(Hn.r*255,0,255))*65536+Math.round(Rt(Hn.g*255,0,255))*256+Math.round(Rt(Hn.b*255,0,255))}getHexString(e=Rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ot.workingColorSpace){Ot.workingToColorSpace(Hn.copy(this),t);let n=Hn.r,r=Hn.g,s=Hn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ot.workingColorSpace){return Ot.workingToColorSpace(Hn.copy(this),t),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=Rn){Ot.workingToColorSpace(Hn.copy(this),e);let t=Hn.r,n=Hn.g,r=Hn.b;return e!==Rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(Or),Di.s===0&&(Di.h=Or.h),Or.s===0&&(Or.h=Di.h);let n=oa(Di.h,Or.h,t),r=oa(Di.s,Or.s,t),s=oa(Di.l,Or.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new Be;Be.NAMES=Kf;var Wr=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fi=new U,hr=new U,Ac=new U,ur=new U,cs=new U,hs=new U,Ou=new U,Ec=new U,Rc=new U,Cc=new U,Ic=new xt,Pc=new xt,Lc=new xt,fa=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Fi.subVectors(e,t),r.cross(Fi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Fi.subVectors(r,t),hr.subVectors(n,t),Ac.subVectors(e,t);let a=Fi.dot(Fi),o=Fi.dot(hr),l=Fi.dot(Ac),c=hr.dot(hr),h=hr.dot(Ac),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,v=(a*h-o*l)*u;return s.set(1-d-v,v,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ur)===null?!1:ur.x>=0&&ur.y>=0&&ur.x+ur.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,ur)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ur.x),l.addScaledVector(a,ur.y),l.addScaledVector(o,ur.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Ic.setScalar(0),Pc.setScalar(0),Lc.setScalar(0),Ic.fromBufferAttribute(e,t),Pc.fromBufferAttribute(e,n),Lc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ic,s.x),a.addScaledVector(Pc,s.y),a.addScaledVector(Lc,s.z),a}static isFrontFacing(e,t,n,r){return Fi.subVectors(n,t),hr.subVectors(e,t),Fi.cross(hr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fi.subVectors(this.c,this.b),hr.subVectors(this.a,this.b),Fi.cross(hr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;cs.subVectors(r,n),hs.subVectors(s,n),Ec.subVectors(e,n);let l=cs.dot(Ec),c=hs.dot(Ec);if(l<=0&&c<=0)return t.copy(n);Rc.subVectors(e,r);let h=cs.dot(Rc),f=hs.dot(Rc);if(h>=0&&f<=h)return t.copy(r);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(cs,a);Cc.subVectors(e,s);let d=cs.dot(Cc),v=hs.dot(Cc);if(v>=0&&d<=v)return t.copy(s);let b=d*c-l*v;if(b<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(hs,o);let m=h*v-d*f;if(m<=0&&f-h>=0&&d-v>=0)return Ou.subVectors(s,r),o=(f-h)/(f-h+(d-v)),t.copy(r).addScaledVector(Ou,o);let g=1/(m+b+u);return a=b*g,o=u*g,t.copy(n).addScaledVector(cs,a).addScaledVector(hs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ui=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ni):Ni.fromBufferAttribute(s,a),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ja.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(e.matrixWorld),this.union(ja)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Qs),Qa.subVectors(this.max,Qs),us.subVectors(e.a,Qs),fs.subVectors(e.b,Qs),ds.subVectors(e.c,Qs),!Dc(nm,us,fs,ds,Qa)))return!1;Mr.subVectors(fs,us),Sr.subVectors(ds,fs),Br.subVectors(us,ds);let t=[0,-Mr.z,Mr.y,0,-Sr.z,Sr.y,0,-Br.z,Br.y,Mr.z,0,-Mr.x,Sr.z,0,-Sr.x,Br.z,0,-Br.x,-Mr.y,Mr.x,0,-Sr.y,Sr.x,0,-Br.y,Br.x,0];return Dc(t,us,fs,ds,Qa)?(eo.crossVectors(Mr,Sr),t=[eo.x,eo.y,eo.z],Dc(t,us,fs,ds,Qa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fr=[new U,new U,new U,new U,new U,new U,new U,new U],Ni=new U,ja=new Ui,us=new U,fs=new U,ds=new U,Mr=new U,Sr=new U,Br=new U,Qs=new U,Qa=new U,eo=new U,kr=new U,nm=[1,0,0,0,1,0,0,0,1];function Dc(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){kr.fromArray(i,s);let o=r.x*Math.abs(kr.x)+r.y*Math.abs(kr.y)+r.z*Math.abs(kr.z),l=e.dot(kr),c=t.dot(kr),h=n.dot(kr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var En=new U,to=new je,im=0,Pt=class extends $i{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:im++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hf,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=e!==void 0?Ah(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXY(t,to.x,to.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix3(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jf(e,this.array)}};var da=class extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var pa=class extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var sn=class extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},rm=new Ui,ea=new U,Fc=new U,Qn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):rm.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ea.subVectors(e,this.center);let t=ea.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ea,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ea.copy(e.center).add(Fc)),this.expandByPoint(ea.copy(e.center).sub(Fc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sm=0,Mi=new ot,Nc=new xn,ps=new U,ci=new Ui,ta=new Ui,Yi=new U,no=new U,io=new U,Sn=class i extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rp(e)?pa:da)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new mt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,t,n){return Mi.makeTranslation(e,t,n),this.applyMatrix4(Mi),this}scale(e,t,n){return Mi.makeScale(e,t,n),this.applyMatrix4(Mi),this}lookAt(e){return Nc.lookAt(e),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new sn(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];ci.setFromBufferAttribute(s),this.morphTargetsRelative?(no.addVectors(this.boundingBox.min,ci.min),io.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(no),this.boundingBox.expandByPoint(io)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(ci.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ta.setFromBufferAttribute(o),this.morphTargetsRelative?(no.addVectors(ci.min,ta.min),io.addVectors(ci.max,ta.max),ci.expandByPoint(no),ci.expandByPoint(io)):(ci.expandByPoint(ta.min),ci.expandByPoint(ta.max))}ci.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Yi.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Yi));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Yi.fromBufferAttribute(o,c),l&&(ps.fromBufferAttribute(e,c),Yi.add(ps)),r=Math.max(r,n.distanceToSquared(Yi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let O=0;O<n.count;O++)o[O]=new U,l[O]=new U;let h=new U,f=new U,u=new U,d=new je,v=new je,b=new je,m=new U,g=new U;function M(O,P,q){c[O]=c[P]=c[q]=1,h.fromBufferAttribute(n,O),f.fromBufferAttribute(n,P),u.fromBufferAttribute(n,q),d.fromBufferAttribute(s,O),v.fromBufferAttribute(s,P),b.fromBufferAttribute(s,q),f.sub(h),u.sub(h),v.sub(d),b.sub(d);let K=1/(v.x*b.y-b.x*v.y);isFinite(K)&&(m.copy(f).multiplyScalar(b.y).addScaledVector(u,-v.y).multiplyScalar(K),g.copy(u).multiplyScalar(v.x).addScaledVector(f,-b.x).multiplyScalar(K),o[O].add(m),o[P].add(m),o[q].add(m),l[O].add(g),l[P].add(g),l[q].add(g))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let O=0,P=D.length;O<P;++O){let q=D[O],K=q.start,B=q.count;for(let Z=K,te=Math.min(e.count,K+B);Z<te;Z+=3)M(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}let C=new U,I=new U,w=new U,p=new U;function S(O){w.fromBufferAttribute(r,O),p.copy(w);let P=o[O];C.copy(P),C.sub(w.multiplyScalar(w.dot(P))).normalize(),C.lengthSq()===0&&(Math.abs(p.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(p,C).normalize()),I.crossVectors(p,P);let K=I.dot(l[O])<0?-1:1;a.setXYZW(O,C.x,C.y,C.z,K)}for(let O=0,P=n.count;O<P;++O)c[O]&&S(O);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let r=new U,s=new U,a=new U,o=new U,l=new U,c=new U,h=new U,f=new U;if(e)for(let u=0,d=e.count;u<d;u+=3){let v=e.getX(u+0),b=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yi.fromBufferAttribute(e,t),Yi.normalize(),e.setXYZ(t,Yi.x,Yi.y,Yi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,v=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?d=l[b]*o.data.stride+o.offset:d=l[b]*h;for(let g=0;g<h;g++)u[v++]=c[d++]}return new Pt(u,h,f)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],f=s[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Uc=new U,am=new U,om=new mt,hi=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Uc.subVectors(n,t).cross(am.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Uc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||om.getNormalMatrix(e),r=this.coplanarPoint(Uc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},lm=0,Ar=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Kr(),this.name="",this.type="Material",this.blending=Ls,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nh,this.blendDst=ih,this.blendEquation=Zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=To,this.stencilZFail=To,this.stencilZPass=To,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new hi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new je().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var dr=new U,zc=new U,ro=new U,so=new U,ma=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,dr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=dr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(dr.copy(this.origin).addScaledVector(this.direction,t),dr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){zc.copy(e).add(t).multiplyScalar(.5),ro.copy(t).sub(e).normalize(),so.copy(this.origin).sub(zc);let s=e.distanceTo(t)*.5,a=-this.direction.dot(ro),o=so.dot(this.direction),l=-so.dot(ro),c=so.lengthSq(),h=Math.abs(1-a*a),f,u,d,v;if(h>0)if(f=a*l-o,u=a*o-l,v=s*h,f>=0)if(u>=-v)if(u<=v){let b=1/h;f*=b,u*=b,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-v?(f=Math.max(0,-(-a*s+o)),u=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c):u<=v?(f=0,u=Math.min(Math.max(-s,-l),s),d=u*(u+2*l)+c):(f=Math.max(0,-(a*s+o)),u=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c);else u=a>0?-s:s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(zc).addScaledVector(ro,u),d}intersectSphere(e,t){if(e.radius<0)return null;dr.subVectors(e.center,this.origin);let n=dr.dot(this.direction),r=dr.dot(dr)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,dr)!==null}intersectTriangle(e,t,n,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,v=t.x-a.x,b=t.y-a.y,m=t.z-a.z,g=n.x-a.x,M=n.y-a.y,D=n.z-a.z,C=Math.abs(l),I=Math.abs(c),w=Math.abs(h),p,S,O,P,q,K,B,Z,te,he,H,re;if(C>=I&&C>=w?(O=l,K=f,te=v,re=g,l>=0?(p=c,S=h,P=u,q=d,B=b,Z=m,he=M,H=D):(p=h,S=c,P=d,q=u,B=m,Z=b,he=D,H=M)):I>=w?(O=c,K=u,te=b,re=M,c>=0?(p=h,S=l,P=d,q=f,B=m,Z=v,he=D,H=g):(p=l,S=h,P=f,q=d,B=v,Z=m,he=g,H=D)):(O=h,K=d,te=m,re=D,h>=0?(p=l,S=c,P=f,q=u,B=v,Z=b,he=g,H=M):(p=c,S=l,P=u,q=f,B=b,Z=v,he=M,H=g)),O===0)return null;let $=p/O,ie=S/O,we=1/O,me=P-$*K,Je=q-ie*K,oe=B-$*te,Ae=Z-ie*te,Ue=he-$*re,Y=H-ie*re,be=Ue*Ae-Y*oe,ke=me*Y-Je*Ue,qt=oe*Je-Ae*me;if(r){if(be<0||ke<0||qt<0)return null}else if((be<0||ke<0||qt<0)&&(be>0||ke>0||qt>0))return null;let qe=be+ke+qt;if(qe===0)return null;let _t=we*(be*K+ke*te+qt*re);return(qe>0?_t<0:_t>0)?null:this.at(_t/qe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ji=class extends Ar{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Bu=new ot,Vr=new ma,ao=new Qn,ku=new U,oo=new U,lo=new U,co=new U,Vu=new U,Gu=new U,Hu=new U,ho=new je,uo=new je,fo=new je,Oc=new xt,po=new xt,Wu=new U,mo=new U,Mt=class extends xn{constructor(e=new Sn,t=new ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(a&&l){po.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Oc.fromBufferAttribute(a[c],t),o?po.addScaledVector(Oc,f):po.addScaledVector(Oc.sub(n),f))}n.add(po)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(s),Vr.copy(e.ray).recast(e.near),!(ao.containsPoint(Vr.origin)===!1&&(Vr.intersectSphere(ao,ku)===null||Vr.origin.distanceToSquared(ku)>(e.far-e.near)**2))&&(Bu.copy(s).invert(),Vr.copy(e.ray).applyMatrix4(Bu),!(n.boundingBox!==null&&Vr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Vr)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,b=u.length;v<b;v++){let m=u[v],g=a[m.materialIndex],M=Math.max(m.start,d.start),D=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let C=M,I=D;C<I;C+=3){let w=o.getX(C),p=o.getX(C+1),S=o.getX(C+2);r=go(this,g,e,n,c,h,f,w,p,S),r&&(r.faceIndex=Math.floor(C/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let v=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let m=v,g=b;m<g;m+=3){let M=o.getX(m),D=o.getX(m+1),C=o.getX(m+2);r=go(this,a,e,n,c,h,f,M,D,C),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,b=u.length;v<b;v++){let m=u[v],g=a[m.materialIndex],M=Math.max(m.start,d.start),D=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let C=M,I=D;C<I;C+=3){let w=C,p=C+1,S=C+2;r=go(this,g,e,n,c,h,f,w,p,S),r&&(r.faceIndex=Math.floor(C/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let v=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let m=v,g=b;m<g;m+=3){let M=m,D=m+1,C=m+2;r=go(this,a,e,n,c,h,f,M,D,C),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function cm(i,e,t,n,r,s,a,o){let l;if(e.side===Bn?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===Qi,o),l===null)return null;mo.copy(o),mo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(mo);return c<t.near||c>t.far?null:{distance:c,point:mo.clone(),object:i}}function go(i,e,t,n,r,s,a,o,l,c){i.getVertexAttribute("position",o,oo),i.getVertexAttribute("position",l,lo),i.getVertexAttribute("position",c,co);let h=cm(i,e,t,n,oo,lo,co,Wu);if(h){let f=new U;fa.getBarycoord(Wu,oo,lo,co,f),r&&(i.getVertexAttribute("uv",o,ho),i.getVertexAttribute("uv",l,uo),i.getVertexAttribute("uv",c,fo),h.uv=new je().addScaledVector(ho,f.x).addScaledVector(uo,f.y).addScaledVector(fo,f.z)),s&&(i.getVertexAttribute("uv1",o,ho),i.getVertexAttribute("uv1",l,uo),i.getVertexAttribute("uv1",c,fo),h.uv1=new je().addScaledVector(ho,f.x).addScaledVector(uo,f.y).addScaledVector(fo,f.z)),a&&(i.getVertexAttribute("normal",o,Vu),i.getVertexAttribute("normal",l,Gu),i.getVertexAttribute("normal",c,Hu),h.normal=new U().addScaledVector(Vu,f.x).addScaledVector(Gu,f.y).addScaledVector(Hu,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};fa.getNormal(oo,lo,co,u.normal),h.face=u,h.barycoord=f}return h}var na=new xt,qu=new xt,Xu=new xt,Yu=new xt,ia=new xt,vo=new U,Bc=new Qn,Zu=new ot,kc=new ma,ga=class extends Mt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qc,this.bindMatrix=new ot,this.bindMatrixInverse=new ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ui),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,vo),this.boundingBox.expandByPoint(vo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,vo),this.boundingSphere.expandByPoint(vo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bc.copy(this.boundingSphere),Bc.applyMatrix4(r),e.ray.intersectsSphere(Bc)!==!1&&(Zu.copy(r).invert(),kc.copy(e.ray).applyMatrix4(Zu),!(this.boundingBox!==null&&kc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,kc)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(ia.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ia),n.x=ia.x,n.y=ia.y,n.z=ia.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new xt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===qc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Df?this.bindMatrixInverse.copy(this.bindMatrix).invert():rt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;qu.fromBufferAttribute(r.attributes.skinIndex,e),Xu.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(na.copy(t),t.set(0,0,0,0)):(na.set(t.x,t.y,t.z,1),t.set(0,0,0)),na.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=Xu.getComponent(s);if(a!==0){let o=qu.getComponent(s);Yu.copy(na).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Yu,a)}}return t.isVector4&&(t.w=na.w),t.applyMatrix4(this.bindMatrixInverse)}},Rs=class extends xn{constructor(){super(),this.isBone=!0,this.type="Bone"}},fi=class extends Wn{constructor(e=null,t=1,n=1,r,s,a,o,l,c=cn,h=cn,f,u){super(null,a,o,l,c,h,r,s,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ju=new ot,hm=new ot,va=class i{constructor(e=[],t=[]){this.uuid=Kr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){rt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new ot)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ot;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:hm;Ju.multiplyMatrices(o,t[s]),Ju.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new fi(t,e,e,ri,Un);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(rt("Skeleton: No bone found with UUID:",s),a=new Rs),this.bones.push(a),this.boneInverses.push(new ot().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},ei=class extends Pt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ms=new ot,Ku=new ot,xo=[],$u=new Ui,um=new ot,ra=new Mt,sa=new Qn,$n=class extends Mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ei(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,um)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ms),$u.copy(e.boundingBox).applyMatrix4(ms),this.boundingBox.union($u)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ms),sa.copy(e.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(sa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ra.geometry=this.geometry,ra.material=this.material,ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sa.copy(this.boundingSphere),sa.applyMatrix4(n),e.ray.intersectsSphere(sa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ms),Ku.multiplyMatrices(n,ms),ra.matrixWorld=Ku,ra.raycast(e,xo);for(let a=0,o=xo.length;a<o;a++){let l=xo[a];l.instanceId=s,l.object=this,t.push(l)}xo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ei(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new fi(new Float32Array(r*this.count),r,this.count,ll,Un));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Gr=new Qn,fm=new je(.5,.5),_o=new U,Er=class{constructor(e=new hi,t=new hi,n=new hi,r=new hi,s=new hi,a=new hi){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Si,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],f=s[5],u=s[6],d=s[7],v=s[8],b=s[9],m=s[10],g=s[11],M=s[12],D=s[13],C=s[14],I=s[15];if(r[0].setComponents(c-a,d-h,g-v,I-M).normalize(),r[1].setComponents(c+a,d+h,g+v,I+M).normalize(),r[2].setComponents(c+o,d+f,g+b,I+D).normalize(),r[3].setComponents(c-o,d-f,g-b,I-D).normalize(),n)r[4].setComponents(l,u,m,C).normalize(),r[5].setComponents(c-l,d-u,g-m,I-C).normalize();else if(r[4].setComponents(c-l,d-u,g-m,I-C).normalize(),t===Si)r[5].setComponents(c+l,d+u,g+m,I+C).normalize();else if(t===Ss)r[5].setComponents(l,u,m,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gr)}intersectsSprite(e){Gr.center.set(0,0,0);let t=fm.distanceTo(e.center);return Gr.radius=.7071067811865476+t,Gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(_o.x=r.normal.x>0?e.max.x:e.min.x,_o.y=r.normal.y>0?e.max.y:e.min.y,_o.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_o)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ju=new ot,Bo=class i{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];ju.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Er),n[r].setFromProjectionMatrix(ju,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Er),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var xa=class extends Wn{constructor(e=[],t=vr,n,r,s,a,o,l,c,h){super(e,t,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zi=class extends Wn{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Oi=class extends Wn{constructor(e,t,n=mi,r,s,a,o=cn,l=cn,c,h=Ki,f=1){if(h!==Ki&&h!==er)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new As(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},_a=class extends Oi{constructor(e,t=mi,n=vr,r,s,a=cn,o=cn,l,c=Ki){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,r,s,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ya=class extends Wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ti=class i extends Sn{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;v("z","y","x",-1,-1,n,t,e,a,s,0),v("z","y","x",1,-1,n,t,-e,a,s,1),v("x","z","y",1,1,e,n,t,r,a,2),v("x","z","y",1,-1,e,n,-t,r,a,3),v("x","y","z",1,-1,e,t,n,r,s,4),v("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new sn(c,3)),this.setAttribute("normal",new sn(h,3)),this.setAttribute("uv",new sn(f,2));function v(b,m,g,M,D,C,I,w,p,S,O){let P=C/p,q=I/S,K=C/2,B=I/2,Z=w/2,te=p+1,he=S+1,H=0,re=0,$=new U;for(let ie=0;ie<he;ie++){let we=ie*q-B;for(let me=0;me<te;me++){let Je=me*P-K;$[b]=Je*M,$[m]=we*D,$[g]=Z,c.push($.x,$.y,$.z),$[b]=0,$[m]=0,$[g]=w>0?1:-1,h.push($.x,$.y,$.z),f.push(me/p),f.push(1-ie/S),H+=1}}for(let ie=0;ie<S;ie++)for(let we=0;we<p;we++){let me=u+we+te*ie,Je=u+we+te*(ie+1),oe=u+(we+1)+te*(ie+1),Ae=u+(we+1)+te*ie;l.push(me,Je,Ae),l.push(Je,oe,Ae),re+=6}o.addGroup(d,re,O),d+=re,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var mr=class i extends Sn{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],f=[],u=[],d=[],v=0,b=[],m=n/2,g=0;M(),a===!1&&(e>0&&D(!0),t>0&&D(!1)),this.setIndex(h),this.setAttribute("position",new sn(f,3)),this.setAttribute("normal",new sn(u,3)),this.setAttribute("uv",new sn(d,2));function M(){let C=new U,I=new U,w=0,p=(t-e)/n;for(let S=0;S<=s;S++){let O=[],P=S/s,q=P*(t-e)+e;for(let K=0;K<=r;K++){let B=K/r,Z=B*l+o,te=Math.sin(Z),he=Math.cos(Z);I.x=q*te,I.y=-P*n+m,I.z=q*he,f.push(I.x,I.y,I.z),C.set(te,p,he).normalize(),u.push(C.x,C.y,C.z),d.push(B,1-P),O.push(v++)}b.push(O)}for(let S=0;S<r;S++)for(let O=0;O<s;O++){let P=b[O][S],q=b[O+1][S],K=b[O+1][S+1],B=b[O][S+1];(e>0||O!==0)&&(h.push(P,q,B),w+=3),(t>0||O!==s-1)&&(h.push(q,K,B),w+=3)}c.addGroup(g,w,0),g+=w}function D(C){let I=v,w=new je,p=new U,S=0,O=C===!0?e:t,P=C===!0?1:-1;for(let K=1;K<=r;K++)f.push(0,m*P,0),u.push(0,P,0),d.push(.5,.5),v++;let q=v;for(let K=0;K<=r;K++){let Z=K/r*l+o,te=Math.cos(Z),he=Math.sin(Z);p.x=O*he,p.y=m*P,p.z=O*te,f.push(p.x,p.y,p.z),u.push(0,P,0),w.x=te*.5+.5,w.y=he*.5*P+.5,d.push(w.x,w.y),v++}for(let K=0;K<r;K++){let B=I+K,Z=q+K;C===!0?h.push(Z,Z+1,B):h.push(Z+1,Z,B),S+=3}c.addGroup(g,S,C===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ko=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){rt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let h=n[r],u=n[r+1]-h,d=(a-h)/u;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new je:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],s=[],a=[],o=new U,l=new ot;for(let d=0;d<=e;d++){let v=d/e;r[d]=this.getTangentAt(v,new U)}s[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),f=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(Rt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,v))}a[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(Rt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let v=1;v<=e;v++)s[v].applyMatrix4(l.makeRotationAxis(r[v],d*v)),a[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function Eh(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,f){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,r(a,o,u,d)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var Qu=new U,ef=new U,Vc=new Eh,Gc=new Eh,Hc=new Eh,ba=class extends ko{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(ef.subVectors(r[0],r[1]).add(r[0]),c=ef);let f=r[o%s],u=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(Qu.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Qu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(f),d),b=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);b<1e-4&&(b=1),v<1e-4&&(v=b),m<1e-4&&(m=b),Vc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,v,b,m),Gc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,v,b,m),Hc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,v,b,m)}else this.curveType==="catmullrom"&&(Vc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Gc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Hc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Vc.calc(l),Gc.calc(l),Hc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var tn=class i extends Sn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,f=e/o,u=t/l,d=[],v=[],b=[],m=[];for(let g=0;g<h;g++){let M=g*u-a;for(let D=0;D<c;D++){let C=D*f-s;v.push(C,-M,0),b.push(0,0,1),m.push(D/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){let D=M+c*g,C=M+c*(g+1),I=M+1+c*(g+1),w=M+1+c*g;d.push(D,C,w),d.push(C,I,w)}this.setIndex(d),this.setAttribute("position",new sn(v,3)),this.setAttribute("normal",new sn(b,3)),this.setAttribute("uv",new sn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var qr=class i extends Sn{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new U,u=new U,d=[],v=[],b=[],m=[];for(let g=0;g<=n;g++){let M=[],D=g/n,C=a+D*o,I=e*Math.cos(C),w=Math.sqrt(e*e-I*I),p=0;g===0&&a===0?p=.5/t:g===n&&l===Math.PI&&(p=-.5/t);for(let S=0;S<=t;S++){let O=S/t,P=r+O*s;f.x=-w*Math.cos(P),f.y=I,f.z=w*Math.sin(P),v.push(f.x,f.y,f.z),u.copy(f).normalize(),b.push(u.x,u.y,u.z),m.push(O+p,1-D),M.push(c++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<t;M++){let D=h[g][M+1],C=h[g][M],I=h[g+1][M],w=h[g+1][M+1];(g!==0||a>0)&&d.push(D,C,w),(g!==n-1||l<Math.PI)&&d.push(C,I,w)}this.setIndex(d),this.setAttribute("position",new sn(v,3)),this.setAttribute("normal",new sn(b,3)),this.setAttribute("uv",new sn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ma=class i extends Sn{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],h=[],f=[],u=new U,d=new U,v=new U;for(let b=0;b<=n;b++){let m=a+b/n*o;for(let g=0;g<=r;g++){let M=g/r*s;d.x=(e+t*Math.cos(m))*Math.cos(M),d.y=(e+t*Math.cos(m))*Math.sin(M),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),v.subVectors(d,u).normalize(),h.push(v.x,v.y,v.z),f.push(g/r),f.push(b/n)}}for(let b=1;b<=n;b++)for(let m=1;m<=r;m++){let g=(r+1)*b+m-1,M=(r+1)*(b-1)+m-1,D=(r+1)*(b-1)+m,C=(r+1)*b+m;l.push(g,M,C),l.push(M,D,C)}this.setIndex(l),this.setAttribute("position",new sn(c,3)),this.setAttribute("normal",new sn(h,3)),this.setAttribute("uv",new sn(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function $r(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(tf(r))r.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(tf(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function qn(i){let e={};for(let t=0;t<i.length;t++){let n=$r(i[t]);for(let r in n)e[r]=n[r]}return e}function tf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function dm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Rh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ot.workingColorSpace}var $f={clone:$r,merge:qn},pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yt=class extends Ar{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pm,this.fragmentShader=mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$r(e.uniforms),this.uniformsGroups=dm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Be().setHex(r.value);break;case"v2":this.uniforms[n].value=new je().fromArray(r.value);break;case"v3":this.uniforms[n].value=new U().fromArray(r.value);break;case"v4":this.uniforms[n].value=new xt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new mt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new ot().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Vo=class extends Yt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ti=class extends Ar{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gl,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bi=class extends ti{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new je(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Rt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return wi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){wi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Go=class extends Ar{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ho=class extends Ar{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function yo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Rr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wo=class extends Rr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zc:s=e,o=2*t-n;break;case Jc:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zc:a=e,l=2*n-t;break;case Jc:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,v=(n-t)/(r-t),b=v*v,m=b*v,g=-u*m+2*u*b-u*v,M=(1+u)*m+(-1.5-2*u)*b+(-.5+u)*v+1,D=(-1-d)*m+(1.5+d)*b+.5*v,C=d*m-d*b;for(let I=0;I!==o;++I)s[I]=g*a[h+I]+M*a[c+I]+D*a[l+I]+C*a[f+I];return s}},qo=class extends Rr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(r-t),f=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*f+a[l+u]*h;return s}},Xo=class extends Rr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Yo=class extends Rr{interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let v=(n-t)/(r-t),b=1-v;for(let m=0;m!==o;++m)s[m]=a[c+m]*b+a[l+m]*v;return s}let u=o*2,d=e-1;for(let v=0;v!==o;++v){let b=a[c+v],m=a[l+v],g=d*u+v*2,M=f[g],D=f[g+1],C=e*u+v*2,I=h[C],w=h[C+1],p=vm(n,t,M,I,r);s[v]=jf(p,b,D,w,m)}return s}};function jf(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function gm(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function vm(i,e,t,n,r){let s=(i-e)/(r-e);for(let a=0;a<8;a++){let o=jf(s,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let l=gm(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var di=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gs(t,this.TimeBufferType),this.values=gs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gs(e.times,Array),values:gs(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),yo(e.settings)&&(n.settings={inTangents:gs(e.settings.inTangents,Array),outTangents:gs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Yo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case la:t=this.InterpolantFactoryMethodDiscrete;break;case No:t=this.InterpolantFactoryMethodLinear;break;case wo:t=this.InterpolantFactoryMethodSmooth;break;case Xc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return rt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return la;case this.InterpolantFactoryMethodLinear:return No;case this.InterpolantFactoryMethodSmooth:return wo;case this.InterpolantFactoryMethodBezier:return Xc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;yo(this.settings)&&(nf(this.settings.inTangents,e),nf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;yo(this.settings)&&(rf(this.settings.inTangents,e),rf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(ct("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ct("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ct("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Ip(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){ct("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===wo,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(r)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let v=0;v!==n;++v){let b=t[f+v];if(b!==t[u+v]||b!==t[d+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,yo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function nf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function rf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}di.prototype.ValueTypeName="";di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=No;var Cr=class extends di{constructor(e,t,n){super(e,t,n)}};Cr.prototype.ValueTypeName="bool";Cr.prototype.ValueBufferType=Array;Cr.prototype.DefaultInterpolation=la;Cr.prototype.InterpolantFactoryMethodLinear=void 0;Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Zo=class extends di{constructor(e,t,n,r){super(e,t,n,r)}};Zo.prototype.ValueTypeName="color";var Jo=class extends di{constructor(e,t,n,r){super(e,t,n,r)}};Jo.prototype.ValueTypeName="number";var Ko=class extends Rr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)hn.slerpFlat(s,0,a,c-o,a,c,l);return s}},Sa=class extends di{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ko(this.times,this.values,this.getValueSize(),e)}};Sa.prototype.ValueTypeName="quaternion";Sa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ir=class extends di{constructor(e,t,n){super(e,t,n)}};Ir.prototype.ValueTypeName="string";Ir.prototype.ValueBufferType=Array;Ir.prototype.DefaultInterpolation=la;Ir.prototype.InterpolantFactoryMethodLinear=void 0;Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends di{constructor(e,t,n,r){super(e,t,n,r)}};$o.prototype.ValueTypeName="vector";var Ao={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(sf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!sf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function sf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var jo=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],v=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qf=new jo,Cs=class{constructor(e){this.manager=e!==void 0?e:Qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Cs.DEFAULT_MATERIAL_NAME="__DEFAULT";var vs=new WeakMap,Qo=class extends Cs{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Ao.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let f=vs.get(a);f===void 0&&(f=[],vs.set(a,f)),f.push({onLoad:t,onError:r})}return a}let o=ws("img");function l(){h(),t&&t(this);let f=vs.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}vs.delete(this),s.manager.itemEnd(e)}function c(f){h(),r&&r(f),Ao.remove(`image:${e}`);let u=vs.get(this)||[];for(let d=0;d<u.length;d++){let v=u[d];v.onError&&v.onError(f)}vs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ao.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var wa=class extends Cs{constructor(e){super(e)}load(e,t,n,r){let s=new Wn,a=new Qo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},el=class extends xn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Wc=new ot,af=new U,of=new U,tl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Er,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;af.setFromMatrixPosition(e.matrixWorld),t.position.copy(af),of.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(of),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Wc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Wc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Ss||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Wc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bo=new U,Mo=new hn,Zi=new U,Ta=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bo,Mo,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bo,Mo,Zi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(bo,Mo,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bo,Mo,Zi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},wr=new U,lf=new je,cf=new je,On=class extends Ta{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(aa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wr.x,wr.y).multiplyScalar(-e/wr.z),wr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wr.x,wr.y).multiplyScalar(-e/wr.z)}getViewSize(e,t){return this.getViewBounds(e,lf,cf),t.subVectors(cf,lf)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(aa*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Kc=class extends tl{constructor(){super(new On(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Hr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Aa=class extends el{constructor(e,t,n=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Kc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}};var Is=class extends Ta{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ea=class extends Sn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var xs=-90,_s=1,gr=class extends xn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new On(xs,_s,e,t);r.layers=this.layers,this.add(r);let s=new On(xs,_s,e,t);s.layers=this.layers,this.add(s);let a=new On(xs,_s,e,t);a.layers=this.layers,this.add(a);let o=new On(xs,_s,e,t);o.layers=this.layers,this.add(o);let l=new On(xs,_s,e,t);l.layers=this.layers,this.add(l);let c=new On(xs,_s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Si)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},nl=class extends On{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ch="\\[\\]\\.:\\/",xm=new RegExp("["+Ch+"]","g"),Ih="[^"+Ch+"]",_m="[^"+Ch.replace("\\.","")+"]",ym=/((?:WC+[\/:])*)/.source.replace("WC",Ih),bm=/(WCOD+)?/.source.replace("WCOD",_m),Mm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ih),Sm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ih),wm=new RegExp("^"+ym+bm+Mm+Sm+"$"),Tm=["material","materials","bones","map"],So=["__proto__","constructor","prototype"],$c=class{constructor(e,t,n){let r=n||ln.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ln=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xm,"")}static parseTrackName(e){let t=wm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Tm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(So.includes(n)||So.includes(t.objectIndex)||So.includes(r)||So.includes(s)){ct("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;ct("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){ct("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ln.Composite=$c;ln.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ln.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ln.prototype.GetterByBindingType=[ln.prototype._getValue_direct,ln.prototype._getValue_array,ln.prototype._getValue_arrayElement,ln.prototype._getValue_toArray];ln.prototype.SetterByBindingTypeAndVersioning=[[ln.prototype._setValue_direct,ln.prototype._setValue_direct_setNeedsUpdate,ln.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_array,ln.prototype._setValue_array_setNeedsUpdate,ln.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_arrayElement,ln.prototype._setValue_arrayElement_setNeedsUpdate,ln.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_fromArray,ln.prototype._setValue_fromArray_setNeedsUpdate,ln.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var p_=new Float32Array(1);var Uh=class Uh{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};Uh.prototype.isMatrix2=!0;var jc=Uh;function Ph(i,e,t,n){let r=Am(n);switch(t){case xh:return i*e;case ll:return i*e/r.components*r.byteLength;case cl:return i*e/r.components*r.byteLength;case Lr:return i*e*2/r.components*r.byteLength;case hl:return i*e*2/r.components*r.byteLength;case _h:return i*e*3/r.components*r.byteLength;case ri:return i*e*4/r.components*r.byteLength;case ul:return i*e*4/r.components*r.byteLength;case Ia:case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case La:case Da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dl:case ml:return Math.max(i,16)*Math.max(e,8)/4;case fl:case pl:return Math.max(i,8)*Math.max(e,8)/2;case gl:case vl:case _l:case yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xl:case Fa:case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case wl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ul:case zl:case Ol:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Bl:case kl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Na:case Vl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Am(i){switch(i){case ii:case ph:return{byteLength:1,components:1};case Ds:case mh:case kn:return{byteLength:2,components:1};case al:case ol:return{byteLength:2,components:4};case mi:case sl:case Un:return{byteLength:4,components:1};case gh:case vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function bd(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Rm(i){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let v;if(h instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)v=i.HALF_FLOAT;else if(h instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=i.SHORT;else if(h instanceof Uint32Array)v=i.UNSIGNED_INT;else if(h instanceof Int32Array)v=i.INT;else if(h instanceof Int8Array)v=i.BYTE;else if(h instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(r);let d=0;for(let v=1;v<u.length;v++){let b=u[d],m=u[v];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++d,u[d]=m)}u.length=d+1;for(let v=0,b=u.length;v<b;v++){let m=u[v];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:s,remove:a,update:o}}var Cm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Im=`#ifdef USE_ALPHAHASH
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
#endif`,Pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nm=`#ifdef USE_AOMAP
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
#endif`,Um=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zm=`#ifdef USE_BATCHING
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
#endif`,Om=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gm=`#ifdef USE_IRIDESCENCE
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
#endif`,Hm=`#ifdef USE_BUMPMAP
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
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jm=`#define PI 3.141592653589793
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
} // validated`,Qm=`vec3 transformedNormal = objectNormal;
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
#endif`,e0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,t0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,r0="gl_FragColor = linearToOutputTexel( gl_FragColor );",s0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,a0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m0=`#ifdef USE_GRADIENTMAP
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
}`,g0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,v0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,y0=`#ifdef USE_ANISOTROPY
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
#endif`,b0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,M0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,S0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,w0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T0=`PhysicalMaterial material;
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
#endif`,A0=`uniform sampler2D dfgLUT;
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
}`,E0=`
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
#endif`,R0=`#if defined( RE_IndirectDiffuse )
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
#endif`,C0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,P0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,N0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,U0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,O0=`#if defined( USE_POINTS_UV )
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
#endif`,B0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G0=`#if defined( USE_MORPHCOLORS )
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
#endif`,H0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W0=`#ifdef USE_MORPHTARGETS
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
#endif`,q0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Y0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$0=`#ifdef USE_NORMALMAP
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
#endif`,j0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Q0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ng=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ig=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ag=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,og=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dg=`float getShadowMask() {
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
}`,pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mg=`#ifdef USE_SKINNING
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
#endif`,gg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vg=`#ifdef USE_SKINNING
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
#endif`,xg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_g=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mg=`#ifdef USE_TRANSMISSION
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
#endif`,Sg=`#ifdef USE_TRANSMISSION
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cg=`uniform sampler2D t2D;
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
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pg=`uniform float backgroundBlurriness;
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
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`#include <common>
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
}`,Ng=`#if DEPTH_PACKING == 3200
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
}`,Ug=`#define DISTANCE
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
}`,zg=`#define DISTANCE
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
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`uniform float scale;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Wg=`#define LAMBERT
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
}`,qg=`#define LAMBERT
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
}`,Xg=`#define MATCAP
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
}`,Yg=`#define MATCAP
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
}`,Zg=`#define NORMAL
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
}`,Jg=`#define NORMAL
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
}`,Kg=`#define PHONG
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
}`,$g=`#define PHONG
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
}`,jg=`#define STANDARD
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
}`,Qg=`#define STANDARD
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
}`,ev=`#define TOON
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
}`,tv=`#define TOON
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
}`,nv=`uniform float size;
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
}`,iv=`uniform vec3 diffuse;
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
}`,rv=`#include <common>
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
}`,sv=`uniform vec3 color;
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
}`,av=`uniform float rotation;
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
}`,ov=`uniform vec3 diffuse;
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
}`,Ct={alphahash_fragment:Cm,alphahash_pars_fragment:Im,alphamap_fragment:Pm,alphamap_pars_fragment:Lm,alphatest_fragment:Dm,alphatest_pars_fragment:Fm,aomap_fragment:Nm,aomap_pars_fragment:Um,batching_pars_vertex:zm,batching_vertex:Om,begin_vertex:Bm,beginnormal_vertex:km,bsdfs:Vm,iridescence_fragment:Gm,bumpmap_pars_fragment:Hm,clipping_planes_fragment:Wm,clipping_planes_pars_fragment:qm,clipping_planes_pars_vertex:Xm,clipping_planes_vertex:Ym,color_fragment:Zm,color_pars_fragment:Jm,color_pars_vertex:Km,color_vertex:$m,common:jm,defaultnormal_vertex:Qm,displacementmap_pars_vertex:e0,displacementmap_vertex:t0,emissivemap_fragment:n0,emissivemap_pars_fragment:i0,colorspace_fragment:r0,colorspace_pars_fragment:s0,envmap_fragment:a0,envmap_common_pars_fragment:o0,envmap_pars_fragment:l0,envmap_pars_vertex:c0,envmap_physical_pars_fragment:y0,envmap_vertex:h0,fog_vertex:u0,fog_pars_vertex:f0,fog_fragment:d0,fog_pars_fragment:p0,gradientmap_pars_fragment:m0,lightmap_pars_fragment:g0,lights_lambert_fragment:v0,lights_lambert_pars_fragment:x0,lights_pars_begin:_0,lights_toon_fragment:b0,lights_toon_pars_fragment:M0,lights_phong_fragment:S0,lights_phong_pars_fragment:w0,lights_physical_fragment:T0,lights_physical_pars_fragment:A0,lights_fragment_begin:E0,lights_fragment_maps:R0,lights_fragment_end:C0,lightprobes_pars_fragment:I0,logdepthbuf_fragment:P0,logdepthbuf_pars_fragment:L0,logdepthbuf_pars_vertex:D0,logdepthbuf_vertex:F0,map_fragment:N0,map_pars_fragment:U0,map_particle_fragment:z0,map_particle_pars_fragment:O0,metalnessmap_fragment:B0,metalnessmap_pars_fragment:k0,morphinstance_vertex:V0,morphcolor_vertex:G0,morphnormal_vertex:H0,morphtarget_pars_vertex:W0,morphtarget_vertex:q0,normal_fragment_begin:X0,normal_fragment_maps:Y0,normal_pars_fragment:Z0,normal_pars_vertex:J0,normal_vertex:K0,normalmap_pars_fragment:$0,clearcoat_normal_fragment_begin:j0,clearcoat_normal_fragment_maps:Q0,clearcoat_pars_fragment:eg,iridescence_pars_fragment:tg,opaque_fragment:ng,packing:ig,premultiplied_alpha_fragment:rg,project_vertex:sg,dithering_fragment:ag,dithering_pars_fragment:og,roughnessmap_fragment:lg,roughnessmap_pars_fragment:cg,shadowmap_pars_fragment:hg,shadowmap_pars_vertex:ug,shadowmap_vertex:fg,shadowmask_pars_fragment:dg,skinbase_vertex:pg,skinning_pars_vertex:mg,skinning_vertex:gg,skinnormal_vertex:vg,specularmap_fragment:xg,specularmap_pars_fragment:_g,tonemapping_fragment:yg,tonemapping_pars_fragment:bg,transmission_fragment:Mg,transmission_pars_fragment:Sg,uv_pars_fragment:wg,uv_pars_vertex:Tg,uv_vertex:Ag,worldpos_vertex:Eg,background_vert:Rg,background_frag:Cg,backgroundCube_vert:Ig,backgroundCube_frag:Pg,cube_vert:Lg,cube_frag:Dg,depth_vert:Fg,depth_frag:Ng,distance_vert:Ug,distance_frag:zg,equirect_vert:Og,equirect_frag:Bg,linedashed_vert:kg,linedashed_frag:Vg,meshbasic_vert:Gg,meshbasic_frag:Hg,meshlambert_vert:Wg,meshlambert_frag:qg,meshmatcap_vert:Xg,meshmatcap_frag:Yg,meshnormal_vert:Zg,meshnormal_frag:Jg,meshphong_vert:Kg,meshphong_frag:$g,meshphysical_vert:jg,meshphysical_frag:Qg,meshtoon_vert:ev,meshtoon_frag:tv,points_vert:nv,points_frag:iv,shadow_vert:rv,shadow_frag:sv,sprite_vert:av,sprite_frag:ov},Dr=class extends Mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new xa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ti(5,5,5),s=new Yt({name:"CubemapFromEquirect",uniforms:$r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:Yr});s.uniforms.tEquirect.value=t;let a=new Mt(r,s),o=t.minFilter;return t.minFilter===pi&&(t.minFilter=pn),new gr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},ql=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new gr(1,10,null),this._boxMesh=new Mt(new Ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===vr||e.mapping===Pr?(this._cubemapMaterial===null&&(this._cubemapMaterial=td(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ed(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=td(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ed(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Xl(i,e,t){return new Dr(i,{minFilter:pi,generateMipmaps:e,type:kn,colorSpace:Tr,depthBuffer:t})}function zs(i,e,t){return new Yt({name:i,uniforms:e,vertexShader:Ct.cube_vert,fragmentShader:t,side:Bn,blending:Yr,depthTest:!1,depthWrite:!1})}function ed(i){return zs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function td(i){return zs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var lv=256,nd=256,cv=512,Bh=class{constructor(e){this._cubeMapGenerator=new ql(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Ua(6/s),16),lv),o=Math.min(2*a,nd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Xl(a,!1,!1),n.texture.minFilter=pn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=hv());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===vr||e.mapping===Pr?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Ua(r),nd),cv);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xl(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function hv(){return zs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ze={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},nr={basic:{uniforms:qn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:Ct.meshbasic_vert,fragmentShader:Ct.meshbasic_frag},lambert:{uniforms:qn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:Ct.meshlambert_vert,fragmentShader:Ct.meshlambert_frag},phong:{uniforms:qn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphong_vert,fragmentShader:Ct.meshphong_frag},standard:{uniforms:qn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag},toon:{uniforms:qn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new Be(0)}}]),vertexShader:Ct.meshtoon_vert,fragmentShader:Ct.meshtoon_frag},matcap:{uniforms:qn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:Ct.meshmatcap_vert,fragmentShader:Ct.meshmatcap_frag},points:{uniforms:qn([ze.points,ze.fog]),vertexShader:Ct.points_vert,fragmentShader:Ct.points_frag},dashed:{uniforms:qn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ct.linedashed_vert,fragmentShader:Ct.linedashed_frag},depth:{uniforms:qn([ze.common,ze.displacementmap]),vertexShader:Ct.depth_vert,fragmentShader:Ct.depth_frag},normal:{uniforms:qn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:Ct.meshnormal_vert,fragmentShader:Ct.meshnormal_frag},sprite:{uniforms:qn([ze.sprite,ze.fog]),vertexShader:Ct.sprite_vert,fragmentShader:Ct.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ct.background_vert,fragmentShader:Ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:Ct.backgroundCube_vert,fragmentShader:Ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ct.cube_vert,fragmentShader:Ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ct.equirect_vert,fragmentShader:Ct.equirect_frag},distance:{uniforms:qn([ze.common,ze.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ct.distance_vert,fragmentShader:Ct.distance_frag},shadow:{uniforms:qn([ze.lights,ze.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Ct.shadow_vert,fragmentShader:Ct.shadow_frag}};nr.physical={uniforms:qn([nr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag};var Hl={r:0,b:0,g:0},uv=new ot,Md=new mt;Md.set(-1,0,0,0,1,0,0,0,1);function fv(i,e,t,n,r,s){let a=new Be(0),o=r===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,v=null;function b(I){let w=I.isScene===!0?I.background:null;if(w&&w.isTexture){let p=w.mapping;(p===vr||p===Pr||p===Ra||p===Ca)&&I.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(I):w=e.get(w)}return w}function m(I){let w=I.background,p=d.get(I);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(I,p));let S=I.backgroundBlurriness;if(p.texture!==w||p.version!==w.pmremVersion||p.blurriness!==S){let O=w.image;if(!(O&&(w.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;v===null&&(v=new Bh(i)),p.renderTarget=v.fromTexture(w,S,p.renderTarget),p.texture!==w&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),w.addEventListener("dispose",p.onTextureDispose),p.texture=w),p.version=w.pmremVersion,p.blurriness=S}return p.renderTarget.texture}function g(I){let w=!1,p=b(I);p===null?D(a,o):p&&p.isColor&&(D(p,1),w=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(I,w){let p=b(w);p&&p.isCubeTexture?(c===void 0&&(c=new Mt(new Ti(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:$r(nr.backgroundCube.uniforms),vertexShader:nr.backgroundCube.vertexShader,fragmentShader:nr.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,O,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(uv.makeRotationFromEuler(w.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Md),c.material.toneMapped=Ot.getTransfer(p.colorSpace)!==Kt,(h!==p||f!==p.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,f=p.version,u=i.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Mt(new tn(2,2),new Yt({name:"BackgroundMaterial",uniforms:$r(nr.background.uniforms),vertexShader:nr.background.vertexShader,fragmentShader:nr.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Ot.getTransfer(p.colorSpace)!==Kt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||f!==p.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,f=p.version,u=i.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function D(I,w){I.getRGB(Hl,Rh(i)),t.buffers.color.setClear(Hl.r,Hl.g,Hl.b,w,s)}function C(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(I,w=1){a.set(I),o=w,D(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(I){o=I,D(a,o)},render:g,addToRenderList:M,dispose:C}}function dv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null),s=r,a=!1;function o(q,K,B,Z,te){let he=!1,H=f(q,Z,B,K);s!==H&&(s=H,c(s.object)),he=d(q,Z,B,te),he&&v(q,Z,B,te),te!==null&&e.update(te,i.ELEMENT_ARRAY_BUFFER),(he||a)&&(a=!1,C(q,K,B,Z),te!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(te).buffer))}function l(){return i.createVertexArray()}function c(q){return i.bindVertexArray(q)}function h(q){return i.deleteVertexArray(q)}function f(q,K,B,Z){let te=Z.wireframe===!0,he=n[K.id];he===void 0&&(he={},n[K.id]=he);let H=q.isInstancedMesh===!0?q.id:0,re=he[H];re===void 0&&(re={},he[H]=re);let $=re[B.id];$===void 0&&($={},re[B.id]=$);let ie=$[te];return ie===void 0&&(ie=u(l()),$[te]=ie),ie}function u(q){let K=[],B=[],Z=[];for(let te=0;te<t;te++)K[te]=0,B[te]=0,Z[te]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:B,attributeDivisors:Z,object:q,attributes:{},index:null}}function d(q,K,B,Z){let te=s.attributes,he=K.attributes,H=0,re=B.getAttributes();for(let $ in re)if(re[$].location>=0){let we=te[$],me=he[$];if(me===void 0&&($==="instanceMatrix"&&q.instanceMatrix&&(me=q.instanceMatrix),$==="instanceColor"&&q.instanceColor&&(me=q.instanceColor)),we===void 0||we.attribute!==me||me&&we.data!==me.data)return!0;H++}return s.attributesNum!==H||s.index!==Z}function v(q,K,B,Z){let te={},he=K.attributes,H=0,re=B.getAttributes();for(let $ in re)if(re[$].location>=0){let we=he[$];we===void 0&&($==="instanceMatrix"&&q.instanceMatrix&&(we=q.instanceMatrix),$==="instanceColor"&&q.instanceColor&&(we=q.instanceColor));let me={};me.attribute=we,we&&we.data&&(me.data=we.data),te[$]=me,H++}s.attributes=te,s.attributesNum=H,s.index=Z}function b(){let q=s.newAttributes;for(let K=0,B=q.length;K<B;K++)q[K]=0}function m(q){g(q,0)}function g(q,K){let B=s.newAttributes,Z=s.enabledAttributes,te=s.attributeDivisors;B[q]=1,Z[q]===0&&(i.enableVertexAttribArray(q),Z[q]=1),te[q]!==K&&(i.vertexAttribDivisor(q,K),te[q]=K)}function M(){let q=s.newAttributes,K=s.enabledAttributes;for(let B=0,Z=K.length;B<Z;B++)K[B]!==q[B]&&(i.disableVertexAttribArray(B),K[B]=0)}function D(q,K,B,Z,te,he,H){H===!0?i.vertexAttribIPointer(q,K,B,te,he):i.vertexAttribPointer(q,K,B,Z,te,he)}function C(q,K,B,Z){b();let te=Z.attributes,he=B.getAttributes(),H=K.defaultAttributeValues;for(let re in he){let $=he[re];if($.location>=0){let ie=te[re];if(ie===void 0&&(re==="instanceMatrix"&&q.instanceMatrix&&(ie=q.instanceMatrix),re==="instanceColor"&&q.instanceColor&&(ie=q.instanceColor)),ie!==void 0){let we=ie.normalized,me=ie.itemSize,Je=e.get(ie);if(Je===void 0)continue;let oe=Je.buffer,Ae=Je.type,Ue=Je.bytesPerElement,Y=Ae===i.INT||Ae===i.UNSIGNED_INT||ie.gpuType===sl;if(ie.isInterleavedBufferAttribute){let be=ie.data,ke=be.isInterleavedBuffer===!0?be.stride:be.itemSize,qt=ie.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let qe=0;qe<$.locationSize;qe++)g($.location+qe,be.meshPerAttribute);q.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let qe=0;qe<$.locationSize;qe++)m($.location+qe);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let qe=0;qe<$.locationSize;qe++)D($.location+qe,me/$.locationSize,Ae,we,ke*Ue,(qt+me/$.locationSize*qe)*Ue,Y)}else{if(ie.isInstancedBufferAttribute){for(let be=0;be<$.locationSize;be++)g($.location+be,ie.meshPerAttribute);q.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let be=0;be<$.locationSize;be++)m($.location+be);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let be=0;be<$.locationSize;be++)D($.location+be,me/$.locationSize,Ae,we,me*Ue,me/$.locationSize*be*Ue,Y)}}else if(H!==void 0){let we=H[re];if(we!==void 0)switch(we.length){case 2:i.vertexAttrib2fv($.location,we);break;case 3:i.vertexAttrib3fv($.location,we);break;case 4:i.vertexAttrib4fv($.location,we);break;default:i.vertexAttrib1fv($.location,we)}}}}M()}function I(){O();for(let q in n){let K=n[q];for(let B in K){let Z=K[B];for(let te in Z){let he=Z[te];for(let H in he)h(he[H].object),delete he[H];delete Z[te]}}delete n[q]}}function w(q){if(n[q.id]===void 0)return;let K=n[q.id];for(let B in K){let Z=K[B];for(let te in Z){let he=Z[te];for(let H in he)h(he[H].object),delete he[H];delete Z[te]}}delete n[q.id]}function p(q){for(let K in n){let B=n[K];for(let Z in B){let te=B[Z];if(te[q.id]===void 0)continue;let he=te[q.id];for(let H in he)h(he[H].object),delete he[H];delete te[q.id]}}}function S(q){for(let K in n){let B=n[K],Z=q.isInstancedMesh===!0?q.id:0,te=B[Z];if(te!==void 0){for(let he in te){let H=te[he];for(let re in H)h(H[re].object),delete H[re];delete te[he]}delete B[Z],Object.keys(B).length===0&&delete n[K]}}}function O(){P(),a=!0,s!==r&&(s=r,c(s.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:O,resetDefaultState:P,dispose:I,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:p,initAttributes:b,enableAttribute:m,disableUnusedAttributes:M}}function pv(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function mv(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(p){return!(p!==ri&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let S=p===kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==ii&&p!==Un&&!S&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(rt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),D=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:v,maxTextureSize:b,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:D,maxFragmentUniforms:C,maxSamples:I,samples:w}}function gv(i){let e=this,t=null,n=0,r=!1,s=!1,a=new hi,o=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||r;return r=u,n=f.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let v=f.clippingPlanes,b=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!r||v===null||v.length===0||s&&!m)s?h(null):c();else{let M=s?0:n,D=M*4,C=g.clippingState||null;l.value=C,C=h(v,u,D,d);for(let I=0;I!==D;++I)C[I]=t[I];g.clippingState=C,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,v){let b=f!==null?f.length:0,m=null;if(b!==0){if(m=l.value,v!==!0||m===null){let g=d+b*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let D=0,C=d;D!==b;++D,C+=4)a.copy(f[D]).applyMatrix4(M,o),a.normal.toArray(m,C),m[C+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var id=256,vv=3,xv=20,Sd=256,wd=16,_v=3,yv=new U,bv=new Be,Us=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ql(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=yv}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,v=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(bv));let m=new gr(n,r,h);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=v,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(id,Ua(e))}_fromTexture(e,t){e.mapping===vr||e.mapping===Pr?this._setSize(e.image.length===0?id:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Xl(e,!1,!1),n=Math.log2(e)-vv;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Mv(),this._integrationMaterial=Sv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/wd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-_v)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Sd*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=wv());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function Mv(){return zs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sd}u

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
	`)}function Sv(){return zs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wd}},`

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
	`)}function wv(){return zs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xv}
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
	`)}function Tv(i){let e=new WeakMap,t=new WeakMap,n=null;function r(u,d=!1){return u==null?null:d?a(u):s(u)}function s(u){if(u&&u.isTexture){let d=u.mapping;if(d===Ra||d===Ca)if(e.has(u)){let v=e.get(u).texture;return o(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let b=new Dr(v.height);return b.fromEquirectangularTexture(i,u),e.set(u,b),u.addEventListener("dispose",c),o(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,v=d===Ra||d===Ca,b=d===vr||d===Pr;if(v||b){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Us(i)),m=v?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return v&&M&&M.height>0||b&&M&&l(M)?(n===null&&(n=new Us(i)),m=v?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===Ra?u.mapping=vr:d===Ca&&(u.mapping=Pr),u}function l(u){let d=0,v=6;for(let b=0;b<v;b++)u[b]!==void 0&&d++;return d===v}function c(u){let d=u.target;d.removeEventListener("dispose",c);let v=e.get(d);v!==void 0&&(e.delete(d),v.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let v=t.get(d);v!==void 0&&(t.delete(d),v.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function Av(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&wi("WebGLRenderer: "+n+" extension not supported."),r}}}function Ev(i,e,t,n){let r={},s=new WeakMap,a=new FinalizationRegistry(v=>delete r[v]);function o(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(let m in v.attributes)e.remove(v.attributes[m]);v.removeEventListener("dispose",o),delete r[v.id],a.unregister(v);let b=s.get(v);b&&(e.remove(b),s.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,b){return r[b.id]!==void 0||(b.addEventListener("dispose",o),r[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(v){let b=v.attributes;for(let m in b)e.update(b[m],i.ARRAY_BUFFER)}function f(v){let b=v.index,m=v.attributes.position,g=0;if(m===void 0)return;let M=b!==null?b.count:m.count-1,D=m.count>=65535?pa:da,C=new D(Math.ceil(M/3)*6,1),I=C.array;if(b!==null){let p=b.array;g=b.version;for(let S=0,O=0;S<M;S+=3){let P=p[S+0],q=p[S+1],K=p[S+2];I[O++]=P,I[O++]=q,I[O++]=q,I[O++]=K,I[O++]=K,I[O++]=P}}else{g=m.version;for(let p=0,S=0;p<M;p+=3){let O=p+0,P=p+1,q=p+2;I[S++]=O,I[S++]=P,I[S++]=P,I[S++]=q,I[S++]=q,I[S++]=O}}C.version=g;let w=s.get(v);w&&e.remove(w),s.set(v,C)}function u(v){let b=s.get(v);if(b){let m=v.index;m!==null&&b.version<m.version&&f(v)}else f(v);return s.get(v)}function d(){for(let v in r){let b=r[v].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Rv(i,e,t){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,s,f*a),t.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,s,f*a,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,f,0,d);let b=0;for(let m=0;m<d;m++)b+=u[m];t.update(b,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Cv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:ct("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Iv(i,e,t){let n=new WeakMap,r=new xt;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let O=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",O)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],D=0;d===!0&&(D=1),v===!0&&(D=2),b===!0&&(D=3);let C=o.attributes.position.count*D,I=1;C>e.maxTextureSize&&(I=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);let w=new Float32Array(C*I*4*f),p=new ha(w,C,I,f);p.type=Un,p.needsUpdate=!0;let S=D*4;for(let P=0;P<f;P++){let q=m[P],K=g[P],B=M[P],Z=C*I*4*P;for(let te=0;te<q.count;te++){let he=te*S;d===!0&&(r.fromBufferAttribute(q,te),w[Z+he+0]=r.x,w[Z+he+1]=r.y,w[Z+he+2]=r.z,w[Z+he+3]=0),v===!0&&(r.fromBufferAttribute(K,te),w[Z+he+4]=r.x,w[Z+he+5]=r.y,w[Z+he+6]=r.z,w[Z+he+7]=0),b===!0&&(r.fromBufferAttribute(B,te),w[Z+he+8]=r.x,w[Z+he+9]=r.y,w[Z+he+10]=r.z,w[Z+he+11]=B.itemSize===4?r.w:1)}}u={count:f,texture:p,size:new je(C,I)},n.set(o,u),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let b=0;b<c.length;b++)d+=c[b];let v=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function Pv(i,e,t,n,r){let s=new WeakMap;function a(c){let h=r.render.frame,f=c.geometry,u=e.get(c,f);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Lv={[sh]:"LINEAR_TONE_MAPPING",[ah]:"REINHARD_TONE_MAPPING",[oh]:"CINEON_TONE_MAPPING",[lh]:"ACES_FILMIC_TONE_MAPPING",[hh]:"AGX_TONE_MAPPING",[uh]:"NEUTRAL_TONE_MAPPING",[ch]:"CUSTOM_TONE_MAPPING"};function Dv(i,e,t,n,r,s){let a=new Mn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Sn;h.setAttribute("position",new sn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new sn([0,2,0,0,2,0],2));let f=new Vo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Mt(h,f),d=new Is(-1,1,1,-1,0,1),v=null,b=null,m=!1,g,M=null,D=[],C=!1,I=performance.now();this.setSize=function(w,p){a.setSize(w,p),o!==null&&o.setSize(w,p),l!==null&&l.setSize(w,p);for(let S=0;S<D.length;S++){let O=D[S];O.setSize&&O.setSize(w,p)}},this.setEffects=function(w){D=w,C=D.length>0&&D[0].isRenderPass===!0;let p=a.width,S=a.height;D.length>0&&o===null&&(o=new Mn(p,S,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new Mn(p,S,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let O=r===!0&&D.some(P=>P.needsDepthTexture===!0);O!==(a.depthTexture!==null)&&(O===!0&&c===null&&(c=new Oi(p,S),s===!0&&(c.format=er,c.type=Jr)),a.dispose(),a.depthTexture=O?c:null,a.resolveDepthBuffer=O,a.storeMultisampledDepthBuffer=O);for(let P=0;P<D.length;P++){let q=D[P];q.setSize&&q.setSize(p,S),O&&q.needsDepthTexture===!0&&q.setDepthTexture&&q.setDepthTexture(c)}},this.begin=function(w,p){if(m||w.toneMapping===Ai&&D.length===0)return!1;if(M=p,p!==null){let S=p.width,O=p.height;(a.width!==S||a.height!==O)&&this.setSize(S,O)}return C===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=Ai,!0},this.hasRenderPass=function(){return C},this.end=function(w){w.toneMapping=g,m=!0;let p=performance.now(),S=(p-I)/1e3;I=p;let O=a,P=o;for(let q=0;q<D.length;q++){let K=D[q];K.enabled!==!1&&(K.render(w,P,O,S),K.needsSwap!==!1&&(O=P,P=P===o?l:o))}if(v!==w.outputColorSpace||b!==w.toneMapping){v=w.outputColorSpace,b=w.toneMapping,f.defines={},Ot.getTransfer(v)===Kt&&(f.defines.SRGB_TRANSFER="");let q=Lv[b];q&&(f.defines[q]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=O.texture,w.setRenderTarget(M),w.render(u,d),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Td=new Wn,Ad=new Oi(1,1),Ed=new _a(1),Rd=new ha,Cd=new Oo,Id=new xa,rd=[],sd=[],ad=new Float32Array(16),od=new Float32Array(9),ld=new Float32Array(4);function Os(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=rd[r];if(s===void 0&&(s=new Float32Array(r),rd[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Dn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Fn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Zl(i,e){let t=sd[e];t===void 0&&(t=new Int32Array(e),sd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Fv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;i.uniform2fv(this.addr,e),Fn(t,e)}}function Uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dn(t,e))return;i.uniform3fv(this.addr,e),Fn(t,e)}}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;i.uniform4fv(this.addr,e),Fn(t,e)}}function Ov(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Fn(t,e)}else{if(Dn(t,n))return;ld.set(n),i.uniformMatrix2fv(this.addr,!1,ld),Fn(t,n)}}function Bv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Fn(t,e)}else{if(Dn(t,n))return;od.set(n),i.uniformMatrix3fv(this.addr,!1,od),Fn(t,n)}}function kv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Fn(t,e)}else{if(Dn(t,n))return;ad.set(n),i.uniformMatrix4fv(this.addr,!1,ad),Fn(t,n)}}function Vv(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;i.uniform2iv(this.addr,e),Fn(t,e)}}function Hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dn(t,e))return;i.uniform3iv(this.addr,e),Fn(t,e)}}function Wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;i.uniform4iv(this.addr,e),Fn(t,e)}}function qv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;i.uniform2uiv(this.addr,e),Fn(t,e)}}function Yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dn(t,e))return;i.uniform3uiv(this.addr,e),Fn(t,e)}}function Zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;i.uniform4uiv(this.addr,e),Fn(t,e)}}function Jl(i){return i.version===0&&(i.compareFunction=Mh,i.needsUpdate=!0),i}function Jv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Jl(Ad):s=Td,t.setTexture2D(e||s,r)}function Kv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Cd,r)}function $v(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Jl(Ed):s=Id,t.setTextureCube(e||s,r)}function jv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Rd,r)}function Qv(i){switch(i){case 5126:return Fv;case 35664:return Nv;case 35665:return Uv;case 35666:return zv;case 35674:return Ov;case 35675:return Bv;case 35676:return kv;case 5124:case 35670:return Vv;case 35667:case 35671:return Gv;case 35668:case 35672:return Hv;case 35669:case 35673:return Wv;case 5125:return qv;case 36294:return Xv;case 36295:return Yv;case 36296:return Zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Jv;case 35679:case 36299:case 36307:return Kv;case 35680:case 36300:case 36308:case 36293:return $v;case 36289:case 36303:case 36311:case 36292:return jv}}function ex(i,e){i.uniform1fv(this.addr,e)}function tx(i,e){let t=Os(e,this.size,2);i.uniform2fv(this.addr,t)}function nx(i,e){let t=Os(e,this.size,3);i.uniform3fv(this.addr,t)}function ix(i,e){let t=Os(e,this.size,4);i.uniform4fv(this.addr,t)}function rx(i,e){let t=Os(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function sx(i,e){let t=Os(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ax(i,e){let t=Os(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ox(i,e){i.uniform1iv(this.addr,e)}function lx(i,e){i.uniform2iv(this.addr,e)}function cx(i,e){i.uniform3iv(this.addr,e)}function hx(i,e){i.uniform4iv(this.addr,e)}function ux(i,e){i.uniform1uiv(this.addr,e)}function fx(i,e){i.uniform2uiv(this.addr,e)}function dx(i,e){i.uniform3uiv(this.addr,e)}function px(i,e){i.uniform4uiv(this.addr,e)}function mx(i,e,t){let n=this.cache,r=e.length,s=Zl(t,r);Dn(n,s)||(i.uniform1iv(this.addr,s),Fn(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=Jl(Ad):a=Td;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function gx(i,e,t){let n=this.cache,r=e.length,s=Zl(t,r);Dn(n,s)||(i.uniform1iv(this.addr,s),Fn(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Cd,s[a])}function vx(i,e,t){let n=this.cache,r=e.length,s=Zl(t,r);Dn(n,s)||(i.uniform1iv(this.addr,s),Fn(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Jl(Ed):a=Id;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function xx(i,e,t){let n=this.cache,r=e.length,s=Zl(t,r);Dn(n,s)||(i.uniform1iv(this.addr,s),Fn(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Rd,s[a])}function _x(i){switch(i){case 5126:return ex;case 35664:return tx;case 35665:return nx;case 35666:return ix;case 35674:return rx;case 35675:return sx;case 35676:return ax;case 5124:case 35670:return ox;case 35667:case 35671:return lx;case 35668:case 35672:return cx;case 35669:case 35673:return hx;case 5125:return ux;case 36294:return fx;case 36295:return dx;case 36296:return px;case 35678:case 36198:case 36298:case 36306:case 35682:return mx;case 35679:case 36299:case 36307:return gx;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return xx}}var kh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Qv(t.type)}},Vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_x(t.type)}},Gh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},zh=/(\w+)(\])?(\[|\.)?/g;function cd(i,e){i.seq.push(e),i.map[e.id]=e}function yx(i,e,t){let n=i.name,r=n.length;for(zh.lastIndex=0;;){let s=zh.exec(n),a=zh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){cd(t,c===void 0?new kh(o,i,e):new Vh(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Gh(o),cd(t,f)),t=f}}}var Ns=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);yx(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function hd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var bx=37297,Mx=0;function Sx(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ud=new mt;function wx(i){Ot._getMatrix(ud,Ot.workingColorSpace,i);let e=`mat3( ${ud.elements.map(t=>t.toFixed(4))} )`;switch(Ot.getTransfer(i)){case ca:return[e,"LinearTransferOETF"];case Kt:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function fd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Sx(i.getShaderSource(e),o)}else return s}function Tx(i,e){let t=wx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ax={[sh]:"Linear",[ah]:"Reinhard",[oh]:"Cineon",[lh]:"ACESFilmic",[hh]:"AgX",[uh]:"Neutral",[ch]:"Custom"};function Ex(i,e){let t=Ax[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Wl=new U;function Rx(){Ot.getLuminanceCoefficients(Wl);let i=Wl.x.toFixed(4),e=Wl.y.toFixed(4),t=Wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function Ix(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Px(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Oa(i){return i!==""}function dd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function pd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Lx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hh(i){return i.replace(Lx,Dx)}function Dx(i,e){let t=Ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Hh(t)}var Fx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function md(i){return i.replace(Fx,Nx)}function Nx(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function gd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Ux={[Xr]:"SHADOWMAP_TYPE_PCF",[Ps]:"SHADOWMAP_TYPE_VSM"};function zx(i){return Ux[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ox={[Pr]:"ENVMAP_MODE_REFRACTION"};function Bx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ox[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var kx={[rh]:"ENVMAP_BLENDING_MULTIPLY",[Pf]:"ENVMAP_BLENDING_MIX",[Lf]:"ENVMAP_BLENDING_ADD"};function Vx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":kx[i.combine]||"ENVMAP_BLENDING_NONE"}function Gx(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=zx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Bx(t),f=Vx(t),u=Cx(t),d=Ix(s),v=r.createProgram(),b,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Oa).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Oa).join(`
`),m.length>0&&(m+=`
`)):(b=[gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),m=[gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?Ct.tonemapping_pars_fragment:"",t.toneMapping!==Ai?Ex("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ct.colorspace_pars_fragment,Tx("linearToOutputTexel",t.outputColorSpace),Rx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oa).join(`
`)),a=Hh(a),a=dd(a,t),a=pd(a,t),o=Hh(o),o=dd(o,t),o=pd(o,t),a=md(a),o=md(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===Sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+b+a,D=g+m+o,C=hd(r,r.VERTEX_SHADER,M),I=hd(r,r.FRAGMENT_SHADER,D);r.attachShader(v,C),r.attachShader(v,I),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function w(P){if(i.debug.checkShaderErrors){let q=r.getProgramInfoLog(v)||"",K=r.getShaderInfoLog(C)||"",B=r.getShaderInfoLog(I)||"",Z=q.trim(),te=K.trim(),he=B.trim(),H=!0,re=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,C,I);else{let $=fd(r,C,"vertex"),ie=fd(r,I,"fragment");ct("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+Z+`
`+$+`
`+ie)}else Z!==""?rt("WebGLProgram: Program Info Log:",Z):(te===""||he==="")&&(re=!1);re&&(P.diagnostics={runnable:H,programLog:Z,vertexShader:{log:te,prefix:b},fragmentShader:{log:he,prefix:m}})}r.deleteShader(C),r.deleteShader(I),p=new Ns(r,v),S=Px(r,v)}let p;this.getUniforms=function(){return p===void 0&&w(this),p};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=r.getProgramParameter(v,bx)),O},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Mx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=I,this}var Hx=0,Wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new qh(e),t.set(e,n)),n}},qh=class{constructor(e){this.id=Hx++,this.code=e,this.usedTimes=0}};function Wx(i){return i===Lr||i===Fa||i===Na}function qx(i,e,t,n,r,s){let a=new ua,o=new Wh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function v(p,S,O,P,q,K){let B=P.fog,Z=q.geometry,te=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?P.environment:null,he=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,H=e.get(p.envMap||te,he),re=u[p.type],$=n.precision;p.precision!==null&&($=n.getMaxPrecision(p.precision),$!==p.precision&&rt("WebGLProgram.getParameters:",p.precision,"not supported, using",$,"instead."));let ie=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,we=ie!==void 0?ie.length:0,me=0;Z.morphAttributes.position!==void 0&&(me=1),Z.morphAttributes.normal!==void 0&&(me=2),Z.morphAttributes.color!==void 0&&(me=3);let Je,oe,Ae,Ue;if(re){let ve=nr[re];Je=ve.vertexShader,oe=ve.fragmentShader}else{Je=p.vertexShader,oe=p.fragmentShader;let ve=o.getVertexShaderStage(p),Ze=o.getFragmentShaderStage(p);o.update(p,ve,Ze),Ae=ve.id,Ue=Ze.id}let Y=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),ke=q.isInstancedMesh===!0,qt=q.isBatchedMesh===!0,qe=!!p.map,_t=!!p.matcap,Lt=!!H,lt=Lt&&H.isPMREMTexture===!0,ht=!!p.aoMap,gt=!!p.lightMap,un=!!p.bumpMap&&p.wireframe===!1,st=!!p.normalMap,Ft=!!p.displacementMap,tt=!!p.emissiveMap,Vt=!!p.metalnessMap,dt=!!p.roughnessMap,Dt=p.anisotropy>0,k=p.clearcoat>0,Xt=p.diffuseRoughness>0,At=p.dispersion>0,Nt=p.retroreflectivity>0,Ee=p.iridescence>0,$t=p.sheen>0,nt=p.transmission>0,We=Dt&&!!p.anisotropyMap,R=k&&!!p.clearcoatMap,_=k&&!!p.clearcoatNormalMap,J=k&&!!p.clearcoatRoughnessMap,_e=Xt&&!!p.diffuseRoughnessMap,le=Ee&&!!p.iridescenceMap,Ce=Ee&&!!p.iridescenceThicknessMap,Pe=$t&&!!p.sheenColorMap,A=$t&&!!p.sheenRoughnessMap,L=!!p.specularMap,ee=!!p.specularColorMap,ce=!!p.specularIntensityMap,E=nt&&!!p.transmissionMap,G=nt&&!!p.thicknessMap,j=!!p.gradientMap,F=!!p.alphaMap,ge=p.alphaTest>0,xe=!!p.alphaHash,Se=!!p.extensions,se=Ai;p.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(se=i.toneMapping);let Xe=lt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,fe={shaderID:re,shaderType:p.type,shaderName:p.name,vertexShader:Je,fragmentShader:oe,defines:p.defines,customVertexShaderID:Ae,customFragmentShaderID:Ue,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:$,batching:qt,batchingColor:qt&&q._colorsTexture!==null,instancing:ke,instancingColor:ke&&q.instanceColor!==null,instancingMorph:ke&&q.morphTexture!==null,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Ot.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:qe,matcap:_t,envMap:Lt,envMapMode:Lt&&H.mapping,envMapPMREM:lt,envMapMaxLod:lt?Xe.length-1:null,envMapSize:lt?Xe[0].width:null,aoMap:ht,lightMap:gt,bumpMap:un,normalMap:st,displacementMap:Ft,emissiveMap:tt,normalMapObjectSpace:st&&p.normalMapType===Uf,normalMapTangentSpace:st&&p.normalMapType===Gl,packedNormalMap:st&&p.normalMapType===Gl&&Wx(p.normalMap.format),metalnessMap:Vt,roughnessMap:dt,anisotropy:Dt,anisotropyMap:We,clearcoat:k,clearcoatMap:R,clearcoatNormalMap:_,clearcoatRoughnessMap:J,diffuseRoughness:Xt,diffuseRoughnessMap:_e,dispersion:At,retroreflection:Nt,iridescence:Ee,iridescenceMap:le,iridescenceThicknessMap:Ce,sheen:$t,sheenColorMap:Pe,sheenRoughnessMap:A,specularMap:L,specularColorMap:ee,specularIntensityMap:ce,transmission:nt,transmissionMap:E,thicknessMap:G,gradientMap:j,opaque:p.transparent===!1&&p.blending===Ls&&p.alphaToCoverage===!1,alphaMap:F,alphaTest:ge,alphaHash:xe,combine:p.combine,mapUv:qe&&d(p.map.channel),aoMapUv:ht&&d(p.aoMap.channel),lightMapUv:gt&&d(p.lightMap.channel),bumpMapUv:un&&d(p.bumpMap.channel),normalMapUv:st&&d(p.normalMap.channel),displacementMapUv:Ft&&d(p.displacementMap.channel),emissiveMapUv:tt&&d(p.emissiveMap.channel),metalnessMapUv:Vt&&d(p.metalnessMap.channel),roughnessMapUv:dt&&d(p.roughnessMap.channel),anisotropyMapUv:We&&d(p.anisotropyMap.channel),clearcoatMapUv:R&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:_&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:le&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:A&&d(p.sheenRoughnessMap.channel),specularMapUv:L&&d(p.specularMap.channel),specularColorMapUv:ee&&d(p.specularColorMap.channel),specularIntensityMapUv:ce&&d(p.specularIntensityMap.channel),transmissionMapUv:E&&d(p.transmissionMap.channel),thicknessMapUv:G&&d(p.thicknessMap.channel),alphaMapUv:F&&d(p.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(st||Dt),vertexNormals:!!Z.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!Z.attributes.uv&&(qe||F),fog:!!B,useFog:p.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||Z.attributes.normal===void 0&&st===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:be,skinning:q.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:me,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:K.filter(ve=>ve.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:qe&&p.map.isVideoTexture===!0&&Ot.getTransfer(p.map.colorSpace)===Kt,decodeVideoTextureEmissive:tt&&p.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(p.emissiveMap.colorSpace)===Kt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===wn,flipSided:p.side===Bn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Se&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&p.extensions.multiDraw===!0||qt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return fe.vertexUv1s=l.has(1),fe.vertexUv2s=l.has(2),fe.vertexUv3s=l.has(3),l.clear(),fe}function b(p){let S=[];if(p.shaderID?S.push(p.shaderID):(S.push(p.customVertexShaderID),S.push(p.customFragmentShaderID)),p.defines!==void 0)for(let O in p.defines)S.push(O),S.push(p.defines[O]);return p.isRawShaderMaterial===!1&&(m(S,p),g(S,p)),S.push(p.customProgramCacheKey),S.join()}function m(p,S){p.push(S.precision),p.push(S.outputColorSpace),p.push(S.envMapMode),p.push(S.envMapPMREM),p.push(S.envMapMaxLod),p.push(S.envMapSize),p.push(S.mapUv),p.push(S.alphaMapUv),p.push(S.lightMapUv),p.push(S.aoMapUv),p.push(S.bumpMapUv),p.push(S.normalMapUv),p.push(S.displacementMapUv),p.push(S.emissiveMapUv),p.push(S.metalnessMapUv),p.push(S.roughnessMapUv),p.push(S.anisotropyMapUv),p.push(S.clearcoatMapUv),p.push(S.clearcoatNormalMapUv),p.push(S.clearcoatRoughnessMapUv),p.push(S.diffuseRoughnessMapUv),p.push(S.iridescenceMapUv),p.push(S.iridescenceThicknessMapUv),p.push(S.sheenColorMapUv),p.push(S.sheenRoughnessMapUv),p.push(S.specularMapUv),p.push(S.specularColorMapUv),p.push(S.specularIntensityMapUv),p.push(S.transmissionMapUv),p.push(S.thicknessMapUv),p.push(S.combine),p.push(S.fogExp2),p.push(S.sizeAttenuation),p.push(S.morphTargetsCount),p.push(S.numSunLights),p.push(S.numDirLights),p.push(S.numPointLights),p.push(S.numSpotLights),p.push(S.numSpotLightMaps),p.push(S.numHemiLights),p.push(S.numRectAreaLights),p.push(S.numSunLightShadows),p.push(S.numDirLightShadows),p.push(S.numPointLightShadows),p.push(S.numSpotLightShadows),p.push(S.numSpotLightShadowsWithMaps),p.push(S.numLightProbeGrids),p.push(S.shadowMapType),p.push(S.toneMapping),p.push(S.numClippingPlanes),p.push(S.numClipIntersection),p.push(S.depthPacking)}function g(p,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function M(p){let S=u[p.type],O;if(S){let P=nr[S];O=$f.clone(P.uniforms)}else O=p.uniforms;return O}function D(p,S){let O=h.get(S);return O!==void 0?++O.usedTimes:(O=new Gx(i,S,p,r),c.push(O),h.set(S,O)),O}function C(p){if(--p.usedTimes===0){let S=c.indexOf(p);c[S]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function I(p){o.remove(p)}function w(){o.dispose()}return{getParameters:v,getProgramCacheKey:b,getUniforms:M,acquireProgram:D,releaseProgram:C,releaseShaderCache:I,programs:c,dispose:w}}function Xx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Yx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function vd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function xd(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,v,b,m,g){let M=i[e];return M===void 0?(M={id:u.id,object:u,geometry:d,material:v,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:m,group:g},i[e]=M):(M.id=u.id,M.object=u,M.geometry=d,M.material=v,M.materialVariant=a(u),M.groupOrder=b,M.renderOrder=u.renderOrder,M.z=m,M.group=g),e++,M}function l(u,d,v,b,m,g,M){M.reversedDepth===!0&&(m=-m);let D=o(u,d,v,b,m,g);v.transmission>0?n.push(D):v.transparent===!0?r.push(D):t.push(D)}function c(u,d,v,b,m,g){let M=o(u,d,v,b,m,g);v.transmission>0?n.unshift(M):v.transparent===!0?r.unshift(M):t.unshift(M)}function h(u,d){t.length>1&&t.sort(u||Yx),n.length>1&&n.sort(d||vd),r.length>1&&r.sort(d||vd)}function f(){for(let u=e,d=i.length;u<d;u++){let v=i[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:f,sort:h}}function Zx(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new xd,i.set(n,[a])):r>=s.length?(a=new xd,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Jx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Be};break;case"SpotLight":t={position:new U,direction:new U,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Kx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var $x=0;function jx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Qx(i){let e=new Jx,t=Kx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new U,s=new ot,a=new ot;function o(c){let h=0,f=0,u=0,d=0,v=0,b=0,m=0,g=0,M=0,D=0,C=0,I=0,w=0,p=0,S=0,O=0;c.sort(jx);for(let q=0,K=c.length;q<K;q++){let B=c[q],Z=B.color,te=B.intensity,he=B.distance,H=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===Lr?H=B.shadow.map.texture:H=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)h+=Z.r*te,f+=Z.g*te,u+=Z.b*te;else if(B.isSunLight){let re=e.get(B);if(re.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let $=B.shadow,ie=t.get(B);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[v]=ie,n.sunShadowMap[v]=H;let we=$.getViewportCount();for(let me=0;me<we;me++)n.sunShadowMatrix[b+me]=$.getMatrix(me),n.sunShadowCascade[b+me]=$._cascadeData[me];b+=we,v++}n.sun[d]=re,d++}else if(B.isDirectionalLight){let re=e.get(B);if(re.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let $=B.shadow,ie=t.get(B);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,n.directionalShadow[m]=ie,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=B.shadow.matrix,I++}n.directional[m]=re,m++}else if(B.isSpotLight){let re=e.get(B);re.position.setFromMatrixPosition(B.matrixWorld),re.color.copy(Z).multiplyScalar(te),re.distance=he,re.coneCos=Math.cos(B.angle),re.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),re.decay=B.decay,n.spot[M]=re;let $=B.shadow;if(B.map&&(n.spotLightMap[S]=B.map,S++,$.updateMatrices(B),B.castShadow&&O++),n.spotLightMatrix[M]=$.matrix,B.castShadow){let ie=t.get(B);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,n.spotShadow[M]=ie,n.spotShadowMap[M]=H,p++}M++}else if(B.isRectAreaLight){let re=e.get(B);re.color.copy(Z).multiplyScalar(te),re.halfWidth.set(B.width*.5,0,0),re.halfHeight.set(0,B.height*.5,0),n.rectArea[D]=re,D++}else if(B.isPointLight){let re=e.get(B);if(re.color.copy(B.color).multiplyScalar(B.intensity),re.distance=B.distance,re.decay=B.decay,B.castShadow){let $=B.shadow,ie=t.get(B);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,ie.shadowCameraNear=$.camera.near,ie.shadowCameraFar=$.camera.far,n.pointShadow[g]=ie,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=B.shadow.matrix,w++}n.point[g]=re,g++}else if(B.isHemisphereLight){let re=e.get(B);re.skyColor.copy(B.color).multiplyScalar(te),re.groundColor.copy(B.groundColor).multiplyScalar(te),n.hemi[C]=re,C++}}D>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let P=n.hash;(P.sunLength!==d||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==M||P.rectAreaLength!==D||P.hemiLength!==C||P.numSunShadows!==v||P.numDirectionalShadows!==I||P.numPointShadows!==w||P.numSpotShadows!==p||P.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=m,n.spot.length=M,n.rectArea.length=D,n.point.length=g,n.hemi.length=C,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+S-O,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=O,P.sunLength=d,P.directionalLength=m,P.pointLength=g,P.spotLength=M,P.rectAreaLength=D,P.hemiLength=C,P.numSunShadows=v,P.numDirectionalShadows=I,P.numPointShadows=w,P.numSpotShadows=p,P.numSpotMaps=S,n.version=$x++)}function l(c,h){let f=0,u=0,d=0,v=0,b=0,m=0,g=h.matrixWorldInverse;for(let M=0,D=c.length;M<D;M++){let C=c[M];if(C.isSunLight){let I=n.sun[f];I.direction.setFromMatrixPosition(C.matrixWorld),I.direction.transformDirection(g),f++}else if(C.isDirectionalLight){let I=n.directional[u];I.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(g),u++}else if(C.isSpotLight){let I=n.spot[v];I.position.setFromMatrixPosition(C.matrixWorld),I.position.applyMatrix4(g),I.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(g),v++}else if(C.isRectAreaLight){let I=n.rectArea[b];I.position.setFromMatrixPosition(C.matrixWorld),I.position.applyMatrix4(g),a.identity(),s.copy(C.matrixWorld),s.premultiply(g),a.extractRotation(s),I.halfWidth.set(C.width*.5,0,0),I.halfHeight.set(0,C.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),b++}else if(C.isPointLight){let I=n.point[d];I.position.setFromMatrixPosition(C.matrixWorld),I.position.applyMatrix4(g),d++}else if(C.isHemisphereLight){let I=n.hemi[m];I.direction.setFromMatrixPosition(C.matrixWorld),I.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function _d(i){let e=new Qx(i),t=[],n=[],r=[];function s(f){h.camera=f,t.length=0,n.length=0,r.length=0}function a(f){f.isLightProbeGrid?r.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),r.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function e1(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new _d(i),e.set(r,[o])):s>=a.length?(o=new _d(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var t1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n1=`uniform sampler2D shadow_pass;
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
}`,i1=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],r1=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],yd=new ot,za=new U,Oh=new U;function s1(i,e,t){let n=new Er,r=new je,s=new je,a=new xt,o=new Go,l=new Ho,c={},h=t.maxTextureSize,f={[Qi]:Bn,[Bn]:Qi,[wn]:wn},u=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:t1,fragmentShader:n1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let v=new Sn;v.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Mt(v,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xr;let g=this.type;this.render=function(w,p,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===ff&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xr);let O=i.getRenderTarget(),P=i.getActiveCubeFace(),q=i.getActiveMipmapLevel(),K=i.state;K.setBlending(Yr),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let B=g!==this.type;B&&p.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(te=>te.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,te=w.length;Z<te;Z++){let he=w[Z],H=he.shadow;if(H===void 0){rt("WebGLShadowMap:",he,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let re=H.getFrameExtents();r.multiply(re),s.copy(H.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/re.x),r.x=s.x*re.x,H.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/re.y),r.y=s.y*re.y,H.mapSize.y=s.y));let $=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=$,H.map===null||B===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ps){if(he.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Mn(r.x,r.y,{format:Lr,type:kn,minFilter:pn,magFilter:pn,generateMipmaps:!1}),H.map.texture.name=he.name+".shadowMap",H.map.depthTexture=new Oi(r.x,r.y,Un),H.map.depthTexture.name=he.name+".shadowMapDepth",H.map.depthTexture.format=Ki,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=cn,H.map.depthTexture.magFilter=cn}else he.isPointLight?(H.map=new Dr(r.x),H.map.depthTexture=new _a(r.x,mi)):(H.map=new Mn(r.x,r.y),H.map.depthTexture=new Oi(r.x,r.y,mi)),H.map.depthTexture.name=he.name+".shadowMap",H.map.depthTexture.format=Ki,this.type===Xr?(H.map.depthTexture.compareFunction=$?bh:yh,H.map.depthTexture.minFilter=pn,H.map.depthTexture.magFilter=pn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=cn,H.map.depthTexture.magFilter=cn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==r.x||H.map.height!==r.y)&&H.map.setSize(r.x,r.y);let ie=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();he.isPointLight!==!0&&H.updateMatrices(he,S);let we=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let me=0;me<ie;me++){let Je=H.getCamera(me);if(he.isPointLight){let oe=H.camera,Ae=H.matrix,Ue=he.distance||oe.far;Ue!==oe.far&&(oe.far=Ue,oe.updateProjectionMatrix()),za.setFromMatrixPosition(he.matrixWorld),oe.position.copy(za),Oh.copy(oe.position),Oh.add(i1[me]),oe.up.copy(r1[me]),oe.lookAt(Oh),oe.updateMatrixWorld(),Ae.makeTranslation(-za.x,-za.y,-za.z),yd.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),H._frustum.setFromProjectionMatrix(yd,oe.coordinateSystem,oe.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,me),i.clear();else{me===0&&(i.setRenderTarget(H.map),i.clear());let oe=H.getViewport(me);a.set(s.x*oe.x,s.y*oe.y,s.x*oe.z,s.y*oe.w),K.viewport(a)}n=H.getFrustum(me),C(p,S,Je,he,we,this.type)}H.isPointLightShadow!==!0&&this.type===Ps&&M(H,S),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(O,P,q)};function M(w,p){let S=e.update(b);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Mn(r.x,r.y,{format:Lr,type:kn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(p,null,S,u,b,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(p,null,S,d,b,null)}function D(w,p,S,O){let P=null,q=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(q!==void 0)P=q;else if(P=S.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let K=P.uuid,B=p.uuid,Z=c[K];Z===void 0&&(Z={},c[K]=Z);let te=Z[B];te===void 0&&(te=P.clone(),Z[B]=te,p.addEventListener("dispose",I)),P=te}if(P.visible=p.visible,P.wireframe=p.wireframe,O===Ps?P.side=p.shadowSide!==null?p.shadowSide:p.side:P.side=p.shadowSide!==null?p.shadowSide:f[p.side],P.alphaMap=p.alphaMap,P.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,P.map=p.map,P.clipShadows=p.clipShadows,P.clippingPlanes=p.clippingPlanes,P.clipIntersection=p.clipIntersection,P.displacementMap=p.displacementMap,P.displacementScale=p.displacementScale,P.displacementBias=p.displacementBias,P.wireframeLinewidth=p.wireframeLinewidth,P.linewidth=p.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let K=i.properties.get(P);K.light=S}return P}function C(w,p,S,O,P,q){if(w.visible===!1)return;if(w.layers.test(P)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&q===Ps)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let Z=e.update(w),te=w.material;if(Array.isArray(te)){let he=Z.groups;for(let H=0,re=he.length;H<re;H++){let $=he[H],ie=te[$.materialIndex];if(ie&&ie.visible){let we=D(w,ie,O,q);w.onBeforeShadow(i,w,p,S,Z,we,$),i.renderBufferDirect(S,null,Z,we,w,$),w.onAfterShadow(i,w,p,S,Z,we,$)}}}else if(te.visible){let he=D(w,te,O,q);w.onBeforeShadow(i,w,p,S,Z,he,null),i.renderBufferDirect(S,null,Z,he,w,null),w.onAfterShadow(i,w,p,S,Z,he,null)}}let B=w.children;for(let Z=0,te=B.length;Z<te;Z++)C(B[Z],p,S,O,P,q)}function I(w){w.target.removeEventListener("dispose",I);for(let S in c){let O=c[S],P=w.target.uuid;P in O&&(O[P].dispose(),delete O[P])}}}function a1(i,e){function t(){let E=!1,G=new xt,j=null,F=new xt(0,0,0,0);return{setMask:function(ge){j!==ge&&!E&&(i.colorMask(ge,ge,ge,ge),j=ge)},setLocked:function(ge){E=ge},setClear:function(ge,xe,Se,se,Xe){Xe===!0&&(ge*=se,xe*=se,Se*=se),G.set(ge,xe,Se,se),F.equals(G)===!1&&(i.clearColor(ge,xe,Se,se),F.copy(G))},reset:function(){E=!1,j=null,F.set(-1,0,0,0)}}}function n(){let E=!1,G=!1,j=null,F=null,ge=null;return{setReversed:function(xe){if(G!==xe){let Se=e.get("EXT_clip_control");xe?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),G=xe;let se=ge;ge=null,this.setClear(se)}},getReversed:function(){return G},setTest:function(xe){xe?be(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(xe){j!==xe&&!E&&(i.depthMask(xe),j=xe)},setFunc:function(xe){if(G&&(xe=Yf[xe]),F!==xe){switch(xe){case Eo:i.depthFunc(i.NEVER);break;case Ro:i.depthFunc(i.ALWAYS);break;case Co:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case Io:i.depthFunc(i.EQUAL);break;case Po:i.depthFunc(i.GEQUAL);break;case Lo:i.depthFunc(i.GREATER);break;case Do:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}F=xe}},setLocked:function(xe){E=xe},setClear:function(xe){ge!==xe&&(ge=xe,G&&(xe=1-xe),i.clearDepth(xe))},reset:function(){E=!1,j=null,F=null,ge=null,G=!1}}}function r(){let E=!1,G=null,j=null,F=null,ge=null,xe=null,Se=null,se=null,Xe=null;return{setTest:function(fe){E||(fe?be(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(fe){G!==fe&&!E&&(i.stencilMask(fe),G=fe)},setFunc:function(fe,ve,Ze){(j!==fe||F!==ve||ge!==Ze)&&(i.stencilFunc(fe,ve,Ze),j=fe,F=ve,ge=Ze)},setOp:function(fe,ve,Ze){(xe!==fe||Se!==ve||se!==Ze)&&(i.stencilOp(fe,ve,Ze),xe=fe,Se=ve,se=Ze)},setLocked:function(fe){E=fe},setClear:function(fe){Xe!==fe&&(i.clearStencil(fe),Xe=fe)},reset:function(){E=!1,G=null,j=null,F=null,ge=null,xe=null,Se=null,se=null,Xe=null}}}let s=new t,a=new n,o=new r,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,v=[],b=null,m=!1,g=null,M=null,D=null,C=null,I=null,w=null,p=null,S=new Be(0,0,0),O=0,P=!1,q=null,K=null,B=null,Z=null,te=null,he=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,re=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec($)[1]),H=re>=1):$.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),H=re>=2);let ie=null,we={},me=i.getParameter(i.SCISSOR_BOX),Je=i.getParameter(i.VIEWPORT),oe=new xt().fromArray(me),Ae=new xt().fromArray(Je);function Ue(E,G,j,F){let ge=new Uint8Array(4),xe=i.createTexture();i.bindTexture(E,xe),i.texParameteri(E,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(E,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Se=0;Se<j;Se++)E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY?i.texImage3D(G,0,i.RGBA,1,1,F,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(G+Se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return xe}let Y={};Y[i.TEXTURE_2D]=Ue(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=Ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=Ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=Ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),be(i.DEPTH_TEST),a.setFunc(bs),st(!1),Ft(Qc),be(i.CULL_FACE),gt(Yr);function be(E){h[E]!==!0&&(i.enable(E),h[E]=!0)}function ke(E){h[E]!==!1&&(i.disable(E),h[E]=!1)}function qt(E,G){return E===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===G&&u[i.READ_FRAMEBUFFER]===G?!1:(i.bindFramebuffer(i.FRAMEBUFFER,G),u[i.DRAW_FRAMEBUFFER]=G,u[i.READ_FRAMEBUFFER]=G,!0):u[E]===G?!1:(i.bindFramebuffer(E,G),u[E]=G,!0)}function qe(E){return E===i.FRAMEBUFFER&&(E=i.DRAW_FRAMEBUFFER),u[E]||null}function _t(E,G){let j=v,F=!1;if(E){j=d.get(G),j===void 0&&(j=[],d.set(G,j));let ge=E.textures;if(j.length!==ge.length||j[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,Se=ge.length;xe<Se;xe++)j[xe]=i.COLOR_ATTACHMENT0+xe;j.length=ge.length,F=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,F=!0);F&&i.drawBuffers(j)}function Lt(E){return b!==E?(i.useProgram(E),b=E,!0):!1}let lt={[Zr]:i.FUNC_ADD,[pf]:i.FUNC_SUBTRACT,[mf]:i.FUNC_REVERSE_SUBTRACT};lt[gf]=i.MIN,lt[vf]=i.MAX;let ht={[xf]:i.ZERO,[_f]:i.ONE,[yf]:i.SRC_COLOR,[nh]:i.SRC_ALPHA,[Af]:i.SRC_ALPHA_SATURATE,[wf]:i.DST_COLOR,[Mf]:i.DST_ALPHA,[bf]:i.ONE_MINUS_SRC_COLOR,[ih]:i.ONE_MINUS_SRC_ALPHA,[Tf]:i.ONE_MINUS_DST_COLOR,[Sf]:i.ONE_MINUS_DST_ALPHA,[Ef]:i.CONSTANT_COLOR,[Rf]:i.ONE_MINUS_CONSTANT_COLOR,[Cf]:i.CONSTANT_ALPHA,[If]:i.ONE_MINUS_CONSTANT_ALPHA};function gt(E,G,j,F,ge,xe,Se,se,Xe,fe){if(E===Yr){m===!0&&(ke(i.BLEND),m=!1);return}if(m===!1&&(be(i.BLEND),m=!0),E!==df){if(E!==g||fe!==P){if((M!==Zr||I!==Zr)&&(i.blendEquation(i.FUNC_ADD),M=Zr,I=Zr),fe)switch(E){case Ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ni:i.blendFunc(i.ONE,i.ONE);break;case eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case th:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ct("WebGLState: Invalid blending: ",E);break}else switch(E){case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case eh:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case th:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",E);break}D=null,C=null,w=null,p=null,S.set(0,0,0),O=0,g=E,P=fe}return}ge=ge||G,xe=xe||j,Se=Se||F,(G!==M||ge!==I)&&(i.blendEquationSeparate(lt[G],lt[ge]),M=G,I=ge),(j!==D||F!==C||xe!==w||Se!==p)&&(i.blendFuncSeparate(ht[j],ht[F],ht[xe],ht[Se]),D=j,C=F,w=xe,p=Se),(se.equals(S)===!1||Xe!==O)&&(i.blendColor(se.r,se.g,se.b,Xe),S.copy(se),O=Xe),g=E,P=!1}function un(E,G){E.side===wn?ke(i.CULL_FACE):be(i.CULL_FACE);let j=E.side===Bn;G&&(j=!j),st(j),E.blending===Ls&&E.transparent===!1?gt(Yr):gt(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),a.setFunc(E.depthFunc),a.setTest(E.depthTest),a.setMask(E.depthWrite),s.setMask(E.colorWrite);let F=E.stencilWrite;o.setTest(F),F&&(o.setMask(E.stencilWriteMask),o.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),o.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),Vt(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?be(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(E){q!==E&&(E?i.frontFace(i.CW):i.frontFace(i.CCW),q=E)}function Ft(E){E!==hf?(be(i.CULL_FACE),E!==K&&(E===Qc?i.cullFace(i.BACK):E===uf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),K=E}function tt(E){E!==B&&(H&&i.lineWidth(E),B=E)}function Vt(E,G,j){E?(be(i.POLYGON_OFFSET_FILL),(Z!==G||te!==j)&&(Z=G,te=j,a.getReversed()&&(G=-G,j=-j),i.polygonOffset(G,j))):ke(i.POLYGON_OFFSET_FILL)}function dt(E){E?be(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function Dt(E){E===void 0&&(E=i.TEXTURE0+he-1),ie!==E&&(i.activeTexture(E),ie=E)}function k(E,G,j){j===void 0&&(ie===null?j=i.TEXTURE0+he-1:j=ie);let F=we[j];F===void 0&&(F={type:void 0,texture:void 0},we[j]=F),(F.type!==E||F.texture!==G)&&(ie!==j&&(i.activeTexture(j),ie=j),i.bindTexture(E,G||Y[E]),F.type=E,F.texture=G)}function Xt(){let E=we[ie];E!==void 0&&E.type!==void 0&&(i.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function At(){try{i.compressedTexImage2D(...arguments)}catch(E){ct("WebGLState:",E)}}function Nt(){try{i.compressedTexImage3D(...arguments)}catch(E){ct("WebGLState:",E)}}function Ee(){try{i.texSubImage2D(...arguments)}catch(E){ct("WebGLState:",E)}}function $t(){try{i.texSubImage3D(...arguments)}catch(E){ct("WebGLState:",E)}}function nt(){try{i.compressedTexSubImage2D(...arguments)}catch(E){ct("WebGLState:",E)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(E){ct("WebGLState:",E)}}function R(){try{i.texStorage2D(...arguments)}catch(E){ct("WebGLState:",E)}}function _(){try{i.texStorage3D(...arguments)}catch(E){ct("WebGLState:",E)}}function J(){try{i.texImage2D(...arguments)}catch(E){ct("WebGLState:",E)}}function _e(){try{i.texImage3D(...arguments)}catch(E){ct("WebGLState:",E)}}function le(E){return f[E]!==void 0?f[E]:i.getParameter(E)}function Ce(E,G){f[E]!==G&&(i.pixelStorei(E,G),f[E]=G)}function Pe(E){oe.equals(E)===!1&&(i.scissor(E.x,E.y,E.z,E.w),oe.copy(E))}function A(E){Ae.equals(E)===!1&&(i.viewport(E.x,E.y,E.z,E.w),Ae.copy(E))}function L(E,G){let j=c.get(G);j===void 0&&(j=new WeakMap,c.set(G,j));let F=j.get(E);F===void 0&&(F=i.getUniformBlockIndex(G,E.name),i.uniformBlockBinding(G,F,F),j.set(E,F))}function ee(E,G,j){let ge=c.get(G).get(E);l[ge]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,ge,j),l[ge]=j)}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},ie=null,we={},u={},l={},d=new WeakMap,v=[],b=null,m=!1,g=null,M=null,D=null,C=null,I=null,w=null,p=null,S=new Be(0,0,0),O=0,P=!1,q=null,K=null,B=null,Z=null,te=null,oe.set(0,0,i.canvas.width,i.canvas.height),Ae.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:be,disable:ke,bindFramebuffer:qt,getBoundFramebuffer:qe,drawBuffers:_t,useProgram:Lt,setBlending:gt,setMaterial:un,setFlipSided:st,setCullFace:Ft,setLineWidth:tt,setPolygonOffset:Vt,setScissorTest:dt,activeTexture:Dt,bindTexture:k,unbindTexture:Xt,compressedTexImage2D:At,compressedTexImage3D:Nt,texImage2D:J,texImage3D:_e,pixelStorei:Ce,getParameter:le,updateUBOMapping:L,uniformBlockBinding:ee,texStorage2D:R,texStorage3D:_,texSubImage2D:Ee,texSubImage3D:$t,compressedTexSubImage2D:nt,compressedTexSubImage3D:We,scissor:Pe,viewport:A,reset:ce}}function o1(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new je,h=new WeakMap,f=new Set,u,d=new WeakMap,v=new Set,b=new FinalizationRegistry(R=>v.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,_){return m?new OffscreenCanvas(R,_):ws("canvas")}function M(R,_,J){let _e=1,le=We(R);if((le.width>J||le.height>J)&&(_e=J/Math.max(le.width,le.height)),_e<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Ce=Math.floor(_e*le.width),Pe=Math.floor(_e*le.height);u===void 0&&(u=g(Ce,Pe));let A=_?g(Ce,Pe):u;return A.width=Ce,A.height=Pe,A.getContext("2d").drawImage(R,0,0,Ce,Pe),rt("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Ce+"x"+Pe+")."),A}else return"data"in R&&rt("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),R;return R}function D(R){return R.type===Un&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function C(R){i.generateMipmap(R)}function I(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(R,_,J,_e,le,Ce=!1){if(R!==null){if(i[R]!==void 0)return i[R];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Pe;_e&&(Pe=e.get("EXT_texture_norm16"),Pe||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let A=_;if(_===i.RED&&(J===i.FLOAT&&(A=i.R32F),J===i.HALF_FLOAT&&(A=i.R16F),J===i.UNSIGNED_BYTE&&(A=i.R8),J===i.UNSIGNED_SHORT&&Pe&&(A=Pe.R16_EXT),J===i.SHORT&&Pe&&(A=Pe.R16_SNORM_EXT)),_===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(A=i.R8UI),J===i.UNSIGNED_SHORT&&(A=i.R16UI),J===i.UNSIGNED_INT&&(A=i.R32UI),J===i.BYTE&&(A=i.R8I),J===i.SHORT&&(A=i.R16I),J===i.INT&&(A=i.R32I)),_===i.RG&&(J===i.FLOAT&&(A=i.RG32F),J===i.HALF_FLOAT&&(A=i.RG16F),J===i.UNSIGNED_BYTE&&(A=i.RG8),J===i.UNSIGNED_SHORT&&Pe&&(A=Pe.RG16_EXT),J===i.SHORT&&Pe&&(A=Pe.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(A=i.RG8UI),J===i.UNSIGNED_SHORT&&(A=i.RG16UI),J===i.UNSIGNED_INT&&(A=i.RG32UI),J===i.BYTE&&(A=i.RG8I),J===i.SHORT&&(A=i.RG16I),J===i.INT&&(A=i.RG32I)),_===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(A=i.RGB8UI),J===i.UNSIGNED_SHORT&&(A=i.RGB16UI),J===i.UNSIGNED_INT&&(A=i.RGB32UI),J===i.BYTE&&(A=i.RGB8I),J===i.SHORT&&(A=i.RGB16I),J===i.INT&&(A=i.RGB32I)),_===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(A=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(A=i.RGBA16UI),J===i.UNSIGNED_INT&&(A=i.RGBA32UI),J===i.BYTE&&(A=i.RGBA8I),J===i.SHORT&&(A=i.RGBA16I),J===i.INT&&(A=i.RGBA32I)),_===i.RGB&&(J===i.UNSIGNED_SHORT&&Pe&&(A=Pe.RGB16_EXT),J===i.SHORT&&Pe&&(A=Pe.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(A=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(A=i.R11F_G11F_B10F)),_===i.RGBA){let L=Ce?ca:Ot.getTransfer(le);J===i.FLOAT&&(A=i.RGBA32F),J===i.HALF_FLOAT&&(A=i.RGBA16F),J===i.UNSIGNED_BYTE&&(A=L===Kt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Pe&&(A=Pe.RGBA16_EXT),J===i.SHORT&&Pe&&(A=Pe.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(A=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(A=i.RGB5_A1)}return(A===i.R16F||A===i.R32F||A===i.RG16F||A===i.RG32F||A===i.RGBA16F||A===i.RGBA32F)&&e.get("EXT_color_buffer_float"),A}function p(R,_){let J;return R?_===null||_===mi||_===Jr?J=i.DEPTH24_STENCIL8:_===Un?J=i.DEPTH32F_STENCIL8:_===Ds&&(J=i.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===mi||_===Jr?J=i.DEPTH_COMPONENT24:_===Un?J=i.DEPTH_COMPONENT32F:_===Ds&&(J=i.DEPTH_COMPONENT16),J}function S(R,_){return D(R)===!0||R.isFramebufferTexture&&R.minFilter!==cn&&R.minFilter!==pn?Math.log2(Math.max(_.width,_.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?_.mipmaps.length:1}function O(R){let _=new WeakRef(R);n.get(R).__ref=_,v.add(_),b.register(R,_,_)}function P(R){let _=n.get(R).__ref;_!==void 0&&(v.delete(_),b.unregister(_))}function q(R){B(R.target)}function K(R){Z(R.target)}function B(R){R.removeEventListener("dispose",q),P(R),he(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function Z(R){R.removeEventListener("dispose",K),P(R),re(R)}function te(){for(let R of v){let _=R.deref();_!==void 0&&(_.isRenderTarget===!0?Z(_):B(_))}v.clear(),f.clear()}function he(R){let _=n.get(R);if(_.__webglInit===void 0)return;let J=R.source,_e=d.get(J);if(_e){let le=_e[_.__cacheKey];le.usedTimes--,le.usedTimes===0&&H(R),Object.keys(_e).length===0&&d.delete(J)}n.remove(R)}function H(R){let _=n.get(R);i.deleteTexture(_.__webglTexture);let J=R.source,_e=d.get(J);delete _e[_.__cacheKey],a.memory.textures--}function re(R){let _=n.get(R);_.__depthDisposeCallback&&_.__depthDisposeCallback();let J=R.depthTexture;if(J&&J.renderTarget===R&&B(J),R.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(_.__webglFramebuffer[le]))for(let Ce=0;Ce<_.__webglFramebuffer[le].length;Ce++)i.deleteFramebuffer(_.__webglFramebuffer[le][Ce]);else i.deleteFramebuffer(_.__webglFramebuffer[le]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[le])}else{if(Array.isArray(_.__webglFramebuffer))for(let le=0;le<_.__webglFramebuffer.length;le++)i.deleteFramebuffer(_.__webglFramebuffer[le]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let le=0;le<_.__webglColorRenderbuffer.length;le++)_.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[le]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let _e=R.textures;for(let le=0,Ce=_e.length;le<Ce;le++){let Pe=n.get(_e[le]);Pe.__webglTexture&&(i.deleteTexture(Pe.__webglTexture),a.memory.textures--),n.remove(_e[le])}n.remove(R)}let $=0;function ie(){$=0}function we(){return $}function me(R){$=R}function Je(){let R=$;return R>=r.maxTextures&&rt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),$+=1,R}function oe(R){let _=[];return _.push(R.wrapS),_.push(R.wrapT),_.push(R.wrapR||0),_.push(R.magFilter),_.push(R.minFilter),_.push(R.anisotropy),_.push(R.internalFormat),_.push(R.format),_.push(R.type),_.push(R.generateMipmaps),_.push(R.mipmapsAutoUpdate),_.push(R.premultiplyAlpha),_.push(R.flipY),_.push(R.unpackAlignment),_.push(R.colorSpace),_.join()}function Ae(R,_){let J=n.get(R);if(R.isVideoTexture&&$t(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&J.__version!==R.version){let _e=R.image;if(_e===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(J,R,_);return}}else R.isExternalTexture&&(J.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+_)}function Ue(R,_){let J=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&J.__version!==R.version){gt(J,R,_);return}else R.isExternalTexture&&(J.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+_)}function Y(R,_){let J=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&J.__version!==R.version){gt(J,R,_);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+_)}function be(R,_){let J=n.get(R);if(R.version>0&&J.__version!==R.version){un(J,R,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+_)}let ke={[Ms]:i.REPEAT,[Ji]:i.CLAMP_TO_EDGE,[Fo]:i.MIRRORED_REPEAT},qt={[cn]:i.NEAREST,[rl]:i.NEAREST_MIPMAP_NEAREST,[dh]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[Ff]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},qe={[Of]:i.NEVER,[Mh]:i.ALWAYS,[Bf]:i.LESS,[yh]:i.LEQUAL,[kf]:i.EQUAL,[bh]:i.GEQUAL,[Vf]:i.GREATER,[Gf]:i.NOTEQUAL};function _t(R,_){let J=_.magFilter,_e=_.minFilter;if(_.type===Un&&_.format!==Ki&&_.format!==er&&e.has("OES_texture_float_linear")===!1&&((J!==cn||_e!==cn&&_e!==rl)&&wi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=cn,_e=_e!==cn&&_e!==pn&&_.mipmaps.length>0?rl:cn),i.texParameteri(R,i.TEXTURE_WRAP_S,ke[_.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ke[_.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ke[_.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,qt[J]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,qt[_e]),_.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,qe[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===cn||_.minFilter!==dh&&_.minFilter!==pi||_.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let le=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Lt(R,_){let J=!1;R.__webglInit===void 0&&(R.__webglInit=!0,_.addEventListener("dispose",q),O(_));let _e=_.source,le=d.get(_e);le===void 0&&(le={},d.set(_e,le));let Ce=oe(_);if(Ce!==R.__cacheKey){le[Ce]===void 0&&(le[Ce]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),le[Ce].usedTimes++;let Pe=le[R.__cacheKey];Pe!==void 0&&(le[R.__cacheKey].usedTimes--,Pe.usedTimes===0&&H(_)),R.__cacheKey=Ce,R.__webglTexture=le[Ce].texture}return J}function lt(R,_,J){return Math.floor(Math.floor(R/J)/_)}function ht(R,_,J,_e){let Ce=R.updateRanges;if(Ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,J,_e,_.data);else{Ce.sort((ce,E)=>ce.start-E.start);let Pe=0;for(let ce=1;ce<Ce.length;ce++){let E=Ce[Pe],G=Ce[ce],j=E.start+E.count,F=lt(G.start,_.width,4),ge=lt(E.start,_.width,4);G.start<=j+1&&F===ge&&lt(G.start+G.count-1,_.width,4)===F?E.count=Math.max(E.count,G.start+G.count-E.start):(++Pe,Ce[Pe]=G)}Ce.length=Pe+1;let A=t.getParameter(i.UNPACK_ROW_LENGTH),L=t.getParameter(i.UNPACK_SKIP_PIXELS),ee=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let ce=0,E=Ce.length;ce<E;ce++){let G=Ce[ce],j=Math.floor(G.start/4),F=Math.ceil(G.count/4),ge=j%_.width,xe=Math.floor(j/_.width),Se=F,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe),t.texSubImage2D(i.TEXTURE_2D,0,ge,xe,Se,se,J,_e,_.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,A),t.pixelStorei(i.UNPACK_SKIP_PIXELS,L),t.pixelStorei(i.UNPACK_SKIP_ROWS,ee)}}function gt(R,_,J){let _e=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(_e=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(_e=i.TEXTURE_3D);let le=Lt(R,_),Ce=_.source;t.bindTexture(_e,R.__webglTexture,i.TEXTURE0+J);let Pe=n.get(Ce);if(Ce.version!==Pe.__version||le===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let se=Ot.getPrimaries(Ot.workingColorSpace),Xe=_.colorSpace===xr?null:Ot.getPrimaries(_.colorSpace),fe=_.colorSpace===xr||se===Xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let L=M(_.image,!1,r.maxTextureSize);L=nt(_,L);let ee=s.convert(_.format,_.colorSpace),ce=s.convert(_.type),E=w(_.internalFormat,ee,ce,_.normalized,_.colorSpace,_.isVideoTexture);_t(_e,_);let G,j=_.mipmaps,F=_.isVideoTexture!==!0,ge=Pe.__version===void 0||le===!0,xe=Ce.dataReady,Se=S(_,L);if(_.isDepthTexture)E=p(_.format===er,_.type),ge&&(F?t.texStorage2D(i.TEXTURE_2D,1,E,L.width,L.height):t.texImage2D(i.TEXTURE_2D,0,E,L.width,L.height,0,ee,ce,null));else if(_.isDataTexture)if(j.length>0){F&&ge&&t.texStorage2D(i.TEXTURE_2D,Se,E,j[0].width,j[0].height);for(let se=0,Xe=j.length;se<Xe;se++)G=j[se],F?xe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,G.width,G.height,ee,ce,G.data):t.texImage2D(i.TEXTURE_2D,se,E,G.width,G.height,0,ee,ce,G.data);_.generateMipmaps=!1}else F?(ge&&t.texStorage2D(i.TEXTURE_2D,Se,E,L.width,L.height),xe&&ht(_,L,ee,ce)):t.texImage2D(i.TEXTURE_2D,0,E,L.width,L.height,0,ee,ce,L.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){F&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,E,j[0].width,j[0].height,L.depth);for(let se=0,Xe=j.length;se<Xe;se++)if(G=j[se],_.format!==ri)if(ee!==null)if(F){if(xe)if(_.layerUpdates.size>0){let fe=Ph(G.width,G.height,_.format,_.type);for(let ve of _.layerUpdates){let Ze=G.data.subarray(ve*fe/G.data.BYTES_PER_ELEMENT,(ve+1)*fe/G.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,ve,G.width,G.height,1,ee,Ze)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,G.width,G.height,L.depth,ee,G.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,E,G.width,G.height,L.depth,0,G.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,G.width,G.height,L.depth,ee,ce,G.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,E,G.width,G.height,L.depth,0,ee,ce,G.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{F&&ge&&t.texStorage2D(i.TEXTURE_2D,Se,E,j[0].width,j[0].height);for(let se=0,Xe=j.length;se<Xe;se++)G=j[se],_.format!==ri?ee!==null?F?xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,G.width,G.height,ee,G.data):t.compressedTexImage2D(i.TEXTURE_2D,se,E,G.width,G.height,0,G.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?xe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,G.width,G.height,ee,ce,G.data):t.texImage2D(i.TEXTURE_2D,se,E,G.width,G.height,0,ee,ce,G.data)}else if(_.isDataArrayTexture)if(F){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,E,L.width,L.height,L.depth),xe)if(_.layerUpdates.size>0){let se=Ph(L.width,L.height,_.format,_.type);for(let Xe of _.layerUpdates){let fe=L.data.subarray(Xe*se/L.data.BYTES_PER_ELEMENT,(Xe+1)*se/L.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xe,L.width,L.height,1,ee,ce,fe)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,L.width,L.height,L.depth,ee,ce,L.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,E,L.width,L.height,L.depth,0,ee,ce,L.data);else if(_.isData3DTexture)F?(ge&&t.texStorage3D(i.TEXTURE_3D,Se,E,L.width,L.height,L.depth),xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,L.width,L.height,L.depth,ee,ce,L.data)):t.texImage3D(i.TEXTURE_3D,0,E,L.width,L.height,L.depth,0,ee,ce,L.data);else if(_.isFramebufferTexture){if(ge)if(F)t.texStorage2D(i.TEXTURE_2D,Se,E,L.width,L.height);else{let se=L.width,Xe=L.height;for(let fe=0;fe<Se;fe++)t.texImage2D(i.TEXTURE_2D,fe,E,se,Xe,0,ee,ce,null),se>>=1,Xe>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let se=i.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),L.hasAttribute("drawable")||L.setAttribute("drawable",""),L.parentNode!==se){se.appendChild(L),f.add(_),se.onpaint=Ze=>{let Ht=Ze.changedElements;for(let nn of f)Ht.includes(nn.image)&&(nn.needsUpdate=!0)},se.requestPaint();return}let Xe;try{Xe=se.getElementImageDefaultSize(L)}catch(Ze){if(Ze.name!=="InvalidStateError")throw Ze;se.requestPaint();return}let fe=Math.ceil(Xe.width),ve=Math.ceil(Xe.height);if(fe===0||ve===0)return;(ge||R.__width!==fe||R.__height!==ve)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,fe,ve,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=fe,R.__height=ve),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,L,{width:fe,height:ve}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(j.length>0){if(F&&ge){let se=We(j[0]);t.texStorage2D(i.TEXTURE_2D,Se,E,se.width,se.height)}for(let se=0,Xe=j.length;se<Xe;se++)G=j[se],F?xe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ee,ce,G):t.texImage2D(i.TEXTURE_2D,se,E,ee,ce,G);_.generateMipmaps=!1}else if(F){if(ge){let se=We(L);t.texStorage2D(i.TEXTURE_2D,Se,E,se.width,se.height)}xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ee,ce,L)}else t.texImage2D(i.TEXTURE_2D,0,E,ee,ce,L);D(_)&&_.mipmapsAutoUpdate===!0&&C(_e),Pe.__version=Ce.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function un(R,_,J){if(_.image.length!==6)return;let _e=Lt(R,_),le=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+J);let Ce=n.get(le);if(le.version!==Ce.__version||_e===!0){t.activeTexture(i.TEXTURE0+J);let Pe=Ot.getPrimaries(Ot.workingColorSpace),A=_.colorSpace===xr?null:Ot.getPrimaries(_.colorSpace),L=_.colorSpace===xr||Pe===A?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,L);let ee=_.isCompressedTexture||_.image[0].isCompressedTexture,ce=_.image[0]&&_.image[0].isDataTexture,E=[];for(let ve=0;ve<6;ve++)!ee&&!ce?E[ve]=M(_.image[ve],!0,r.maxCubemapSize):E[ve]=ce?_.image[ve].image:_.image[ve],E[ve]=nt(_,E[ve]);let G=E[0],j=s.convert(_.format,_.colorSpace),F=s.convert(_.type),ge=w(_.internalFormat,j,F,_.normalized,_.colorSpace),xe=_.isVideoTexture!==!0,Se=Ce.__version===void 0||_e===!0,se=le.dataReady,Xe=S(_,G);_t(i.TEXTURE_CUBE_MAP,_);let fe;if(_.isDepthTexture){if(ge=p(_.format===er,_.type),Se)if(xe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ge,G.width,G.height);else for(let ve=0;ve<6;ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ge,G.width,G.height,0,j,F,null)}else if(ee){xe&&Se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,ge,G.width,G.height);for(let ve=0;ve<6;ve++){fe=E[ve].mipmaps;for(let Ze=0;Ze<fe.length;Ze++){let Ht=fe[Ze];_.format!==ri?j!==null?xe?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze,0,0,Ht.width,Ht.height,j,Ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze,ge,Ht.width,Ht.height,0,Ht.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze,0,0,Ht.width,Ht.height,j,F,Ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze,ge,Ht.width,Ht.height,0,j,F,Ht.data)}}}else{if(fe=_.mipmaps,xe&&Se){fe.length>0&&Xe++;let ve=We(E[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,ge,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(ce){xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,E[ve].width,E[ve].height,j,F,E[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ge,E[ve].width,E[ve].height,0,j,F,E[ve].data);for(let Ze=0;Ze<fe.length;Ze++){let nn=fe[Ze].image[ve].image;xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze+1,0,0,nn.width,nn.height,j,F,nn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze+1,ge,nn.width,nn.height,0,j,F,nn.data)}}else{xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,j,F,E[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ge,j,F,E[ve]);for(let Ze=0;Ze<fe.length;Ze++){let Ht=fe[Ze];xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze+1,0,0,j,F,Ht.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze+1,ge,j,F,Ht.image[ve])}}}D(_)&&_.mipmapsAutoUpdate===!0&&C(i.TEXTURE_CUBE_MAP),Ce.__version=le.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function st(R,_,J,_e,le,Ce){let Pe=s.convert(J.format,J.colorSpace),A=s.convert(J.type),L=w(J.internalFormat,Pe,A,J.normalized,J.colorSpace),ee=n.get(_),ce=n.get(J);if(ce.__renderTarget=_,!ee.__hasExternalTextures){let E=Math.max(1,_.width>>Ce),G=Math.max(1,_.height>>Ce);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,Ce,L,E,G,_.depth,0,Pe,A,null):t.texImage2D(le,Ce,L,E,G,0,Pe,A,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Ee(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,le,ce.__webglTexture,0,Nt(_)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_e,le,ce.__webglTexture,Ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(R,_,J){if(i.bindRenderbuffer(i.RENDERBUFFER,R),_.depthBuffer){let _e=_.depthTexture,le=_e&&_e.isDepthTexture?_e.type:null,Ce=p(_.stencilBuffer,le),Pe=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ee(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt(_),Ce,_.width,_.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt(_),Ce,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Ce,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,R)}else{let _e=_.textures;for(let le=0;le<_e.length;le++){let Ce=_e[le],Pe=s.convert(Ce.format,Ce.colorSpace),A=s.convert(Ce.type),L=w(Ce.internalFormat,Pe,A,Ce.normalized,Ce.colorSpace);Ee(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt(_),L,_.width,_.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt(_),L,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,L,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function tt(R,_,J){let _e=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(_.depthTexture);le.__renderTarget=_;let Ce=_e?_.depthTexture.image[0]:_.depthTexture.image;(!le.__webglTexture||Ce.width!==_.width||Ce.height!==_.height)&&(Ce.width=_.width,Ce.height=_.height,_.depthTexture.needsUpdate=!0),_e?be(_.depthTexture,0):Ae(_.depthTexture,0);let Pe=le.__webglTexture,A=Nt(_),L=_e?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,ee=_.depthTexture.format===er?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===Ki)Ee(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,L,Pe,0,A):i.framebufferTexture2D(i.FRAMEBUFFER,ee,L,Pe,0);else if(_.depthTexture.format===er)Ee(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,L,Pe,0,A):i.framebufferTexture2D(i.FRAMEBUFFER,ee,L,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Vt(R){let _=n.get(R),J=R.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==R.depthTexture){let _e=R.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),_e){let le=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,_e.removeEventListener("dispose",le)};_e.addEventListener("dispose",le),_.__depthDisposeCallback=le}_.__boundDepthTexture=_e}if(R.depthTexture&&!_.__autoAllocateDepthBuffer)if(J)for(let _e=0;_e<6;_e++)tt(_.__webglFramebuffer[_e],R,_e);else R.texture.mipmaps.length>0?tt(_.__webglFramebuffer[0],R,0):tt(_.__webglFramebuffer,R,0);else if(J){_.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[_e]),_.__webglDepthbuffer[_e]===void 0)_.__webglDepthbuffer[_e]=i.createRenderbuffer(),Ft(_.__webglDepthbuffer[_e],R,!1);else{let le=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=_.__webglDepthbuffer[_e];i.bindRenderbuffer(i.RENDERBUFFER,Ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,Ce)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Ft(_.__webglDepthbuffer,R,!1);else{let le=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,Ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(R,_,J){let _e=n.get(R);_!==void 0&&st(_e.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Vt(R)}function Dt(R){let _=R.texture,J=n.get(R),_e=n.get(_);R.addEventListener("dispose",K),O(R);let le=R.textures,Ce=R.isWebGLCubeRenderTarget===!0,Pe=le.length>1;if(Pe||(_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture()),_e.__version=_.version,a.memory.textures++),Ce){J.__webglFramebuffer=[];for(let A=0;A<6;A++)if(_.mipmaps.length>0){J.__webglFramebuffer[A]=[];for(let L=0;L<_.mipmaps.length;L++)J.__webglFramebuffer[A][L]=i.createFramebuffer()}else J.__webglFramebuffer[A]=i.createFramebuffer()}else{if(_.mipmaps.length>0){J.__webglFramebuffer=[];for(let A=0;A<_.mipmaps.length;A++)J.__webglFramebuffer[A]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let A=0,L=le.length;A<L;A++){let ee=n.get(le[A]);ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Ee(R)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let A=0;A<le.length;A++){let L=le[A];J.__webglColorRenderbuffer[A]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[A]);let ee=s.convert(L.format,L.colorSpace),ce=s.convert(L.type),E=w(L.internalFormat,ee,ce,L.normalized,L.colorSpace,R.isXRRenderTarget===!0),G=Nt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,G,E,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+A,i.RENDERBUFFER,J.__webglColorRenderbuffer[A])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),Ft(J.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ce){t.bindTexture(i.TEXTURE_CUBE_MAP,_e.__webglTexture),_t(i.TEXTURE_CUBE_MAP,_);for(let A=0;A<6;A++)if(_.mipmaps.length>0)for(let L=0;L<_.mipmaps.length;L++)st(J.__webglFramebuffer[A][L],R,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+A,L);else st(J.__webglFramebuffer[A],R,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+A,0);D(_)?C(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let A=0,L=le.length;A<L;A++){let ee=le[A],ce=n.get(ee),E=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(E=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(E,ce.__webglTexture),_t(E,ee),st(J.__webglFramebuffer,R,ee,i.COLOR_ATTACHMENT0+A,E,0),D(ee)&&C(E)}t.unbindTexture()}else{let A=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(A=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(A,_e.__webglTexture),_t(A,_),_.mipmaps.length>0)for(let L=0;L<_.mipmaps.length;L++)st(J.__webglFramebuffer[L],R,_,i.COLOR_ATTACHMENT0,A,L);else st(J.__webglFramebuffer,R,_,i.COLOR_ATTACHMENT0,A,0);D(_)?C(A):_.mipmaps.length>0&&i.texParameteri(A,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Vt(R)}function k(R){let _=R.textures;for(let J=0,_e=_.length;J<_e;J++){let le=_[J];if(D(le)&&le.mipmapsAutoUpdate===!0){let Ce=I(R),Pe=n.get(le).__webglTexture;t.bindTexture(Ce,Pe),C(Ce),t.unbindTexture()}}}let Xt=[];function At(R){if(R.samples>0){if(Ee(R)===!1){let _=R.textures,J=R.width,_e=R.height,le=i.COLOR_BUFFER_BIT,Ce=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(R),A=_.length>1;if(A)for(let ee=0;ee<_.length;ee++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let ee=0;ee<_.length;ee++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),A){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[ee]);let ce=n.get(_[ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ce,0)}i.blitFramebuffer(0,0,J,_e,0,0,J,_e,le,i.NEAREST),l===!0&&(Xt.length=0,Xt.push(i.COLOR_ATTACHMENT0+ee),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Xt.push(Ce),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),A)for(let ee=0;ee<_.length;ee++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[ee]);let ce=n.get(_[ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.TEXTURE_2D,ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let _=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Nt(R){return Math.min(r.maxSamples,R.samples)}function Ee(R){let _=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function $t(R){let _=a.render.frame;h.get(R)!==_&&(h.set(R,_),R.update())}function nt(R,_){let J=R.colorSpace,_e=R.format,le=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||J!==Tr&&J!==xr&&(Ot.getTransfer(J)===Kt?(_e!==ri||le!==ii)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",J)),_}function We(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Je,this.resetTextureUnits=ie,this.getTextureUnits=we,this.setTextureUnits=me,this.setTexture2D=Ae,this.setTexture2DArray=Ue,this.setTexture3D=Y,this.setTextureCube=be,this.rebindTextures=dt,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=Ee,this.dispose=te}function l1(i,e){function t(n,r=xr){let s,a=Ot.getTransfer(r);if(n===ii)return i.UNSIGNED_BYTE;if(n===al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ph)return i.BYTE;if(n===mh)return i.SHORT;if(n===Ds)return i.UNSIGNED_SHORT;if(n===sl)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===kn)return i.HALF_FLOAT;if(n===xh)return i.ALPHA;if(n===_h)return i.RGB;if(n===ri)return i.RGBA;if(n===Ki)return i.DEPTH_COMPONENT;if(n===er)return i.DEPTH_STENCIL;if(n===ll)return i.RED;if(n===cl)return i.RED_INTEGER;if(n===Lr)return i.RG;if(n===hl)return i.RG_INTEGER;if(n===ul)return i.RGBA_INTEGER;if(n===Ia||n===Pa||n===La||n===Da)if(a===Kt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ia)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===La)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Da)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ia)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===La)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Da)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fl||n===dl||n===pl||n===ml)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===fl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ml)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gl||n===vl||n===xl||n===_l||n===yl||n===Fa||n===bl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===gl||n===vl)return a===Kt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===xl)return a===Kt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===_l)return s.COMPRESSED_R11_EAC;if(n===yl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Fa)return s.COMPRESSED_RG11_EAC;if(n===bl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ml||n===Sl||n===wl||n===Tl||n===Al||n===El||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Fl||n===Nl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ml)return a===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sl)return a===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wl)return a===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tl)return a===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Al)return a===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===El)return a===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rl)return a===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cl)return a===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Il)return a===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pl)return a===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ll)return a===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dl)return a===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fl)return a===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nl)return a===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ul||n===zl||n===Ol)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ul)return a===Kt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ol)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bl||n===kl||n===Na||n===Vl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Bl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===kl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Na)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Jr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var c1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h1=`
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

}`,Xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ya(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Yt({vertexShader:c1,fragmentShader:h1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yh=class extends $i{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,v=null,b=typeof XRWebGLBinding<"u",m=new Xh,g={},M=t.getContextAttributes(),D=null,C=null,I=[],w=[],p=new je,S=null,O=null,P=new On;P.viewport=new xt;let q=new On;q.viewport=new xt;let K=[P,q],B=new nl,Z=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let Ae=I[oe];return Ae===void 0&&(Ae=new Es,I[oe]=Ae),Ae.getTargetRaySpace()},this.getControllerGrip=function(oe){let Ae=I[oe];return Ae===void 0&&(Ae=new Es,I[oe]=Ae),Ae.getGripSpace()},this.getHand=function(oe){let Ae=I[oe];return Ae===void 0&&(Ae=new Es,I[oe]=Ae),Ae.getHandSpace()};function he(oe){let Ae=w.indexOf(oe.inputSource);if(Ae===-1)return;let Ue=I[Ae];Ue!==void 0&&(Ue.update(oe.inputSource,oe.frame,c||a),Ue.dispatchEvent({type:oe.type,data:oe.inputSource}))}function H(){r.removeEventListener("select",he),r.removeEventListener("selectstart",he),r.removeEventListener("selectend",he),r.removeEventListener("squeeze",he),r.removeEventListener("squeezestart",he),r.removeEventListener("squeezeend",he),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",re);for(let oe=0;oe<I.length;oe++){let Ae=w[oe];Ae!==null&&(w[oe]=null,I[oe].disconnect(Ae))}Z=null,te=null,m.reset();for(let oe in g)delete g[oe];if(e.setRenderTarget(D),d=null,u=null,f=null,r=null,C=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(p.width,p.height,!1),O!==null){let oe=O.camera;oe.fov=O.fov,oe.zoom=O.zoom,oe.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){s=oe,n.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){o=oe,n.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(oe){c=oe},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(oe){if(r=oe,r!==null){if(D=e.getRenderTarget(),r.addEventListener("select",he),r.addEventListener("selectstart",he),r.addEventListener("selectend",he),r.addEventListener("squeeze",he),r.addEventListener("squeezestart",he),r.addEventListener("squeezeend",he),r.addEventListener("end",H),r.addEventListener("inputsourceschange",re),M.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(p),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ue=null,Y=null,be=null;M.depth&&(be=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ue=M.stencil?er:Ki,Y=M.stencil?Jr:mi);let ke={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(ke),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),C=new Mn(u.textureWidth,u.textureHeight,{format:ri,type:ii,depthTexture:new Oi(u.textureWidth,u.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,Ue),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ue={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Ue),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),C=new Mn(d.framebufferWidth,d.framebufferHeight,{format:ri,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Je.setContext(r),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function re(oe){for(let Ae=0;Ae<oe.removed.length;Ae++){let Ue=oe.removed[Ae],Y=w.indexOf(Ue);Y>=0&&(w[Y]=null,I[Y].disconnect(Ue))}for(let Ae=0;Ae<oe.added.length;Ae++){let Ue=oe.added[Ae],Y=w.indexOf(Ue);if(Y===-1){for(let ke=0;ke<I.length;ke++)if(ke>=w.length){w.push(Ue),Y=ke;break}else if(w[ke]===null){w[ke]=Ue,Y=ke;break}if(Y===-1)break}let be=I[Y];be&&be.connect(Ue)}}function $(oe,Ae){Ae===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(Ae.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(r===null)return;let Ae=oe.near,Ue=oe.far;m.texture!==null&&(m.depthNear>0&&(Ae=m.depthNear),m.depthFar>0&&(Ue=m.depthFar)),B.near=q.near=P.near=Ae,B.far=q.far=P.far=Ue,(Z!==B.near||te!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),Z=B.near,te=B.far),B.layers.mask=oe.layers.mask|6,P.layers.mask=B.layers.mask&-5,q.layers.mask=B.layers.mask&-3;let Y=oe.parent,be=B.cameras;$(B,Y);for(let ke=0;ke<be.length;ke++)$(be[ke],Y);B.projectionMatrix.copy(P.projectionMatrix),B.projectionMatrixInverse.copy(P.projectionMatrixInverse),O===null&&oe.isPerspectiveCamera&&(O={camera:oe,fov:oe.fov,zoom:oe.zoom}),ie(oe,B,Y)};function ie(oe,Ae,Ue){Ue===null?oe.matrix.copy(Ae.matrixWorld):(oe.matrix.copy(Ue.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(Ae.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(Ae.projectionMatrix),oe.projectionMatrixInverse.copy(Ae.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=Hr*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(oe){l=oe,u!==null&&(u.fixedFoveation=oe),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=oe)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(oe){return g[oe]};let we=null;function me(oe,Ae){if(h=Ae.getViewerPose(c||a),v=Ae,h!==null){let Ue=h.views;d!==null&&(e.setRenderTargetFramebuffer(C,d.framebuffer),e.setRenderTarget(C));let Y=!1;Ue.length!==B.cameras.length&&(B.cameras.length=0,Y=!0);for(let qe=0;qe<Ue.length;qe++){let _t=Ue[qe],Lt=null;if(d!==null)Lt=d.getViewport(_t);else{let ht=f.getViewSubImage(u,_t);Lt=ht.viewport,qe===0&&(e.setRenderTargetTextures(C,ht.colorTexture,ht.depthStencilTexture),e.setRenderTarget(C))}let lt=K[qe];lt===void 0&&(lt=new On,lt.layers.enable(qe),lt.viewport=new xt,K[qe]=lt),lt.matrix.fromArray(_t.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(_t.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),qe===0&&(B.matrix.copy(lt.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Y===!0&&B.cameras.push(lt)}let be=r.enabledFeatures;if(be&&be.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){f=n.getBinding();let qe=f.getDepthInformation(Ue[0]);qe&&qe.isValid&&qe.texture&&m.init(qe,r.renderState)}if(be&&be.includes("camera-access")&&b){e.state.unbindTexture(),f=n.getBinding();for(let qe=0;qe<Ue.length;qe++){let _t=Ue[qe].camera;if(_t){let Lt=g[_t];Lt||(Lt=new ya,g[_t]=Lt);let lt=f.getCameraImage(_t);Lt.sourceTexture=lt}}}}for(let Ue=0;Ue<I.length;Ue++){let Y=w[Ue],be=I[Ue];Y!==null&&be!==void 0&&be.update(Y,Ae,c||a)}we&&we(oe,Ae),Ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ae}),v=null}let Je=new bd;Je.setAnimationLoop(me),this.setAnimationLoop=function(oe){we=oe},this.dispose=function(){}}},u1=new ot,Pd=new mt;Pd.set(-1,0,0,0,1,0,0,0,1);function f1(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Rh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,M,D,C){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),f(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,C)):g.isMeshMatcapMaterial?(s(m,g),v(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),b(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,M,D):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Bn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Bn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=e.get(g),D=M.envMap,C=M.envMapRotation;D&&(m.envMap.value=D,m.envMapRotation.value.setFromMatrix4(u1.makeRotationFromEuler(C)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Pd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,D){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=D*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Bn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,g){g.matcap&&(m.matcap.value=g.matcap)}function b(m,g){let M=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function d1(i,e,t,n){let r={},s={};function a(M,D){let C=D.program;n.uniformBlockBinding(M,C,r[M.id])}function o(M,D){let C=r[M.id];C===void 0&&(v(M),C=l(M),r[M.id]=C,M.addEventListener("dispose",m));let I=D.program;n.updateUBOMapping(M,I);let w=e.render.frame;s[M.id]!==w&&(c(M),s[M.id]=w)}function l(M){let D=i.createBuffer(),C=M.__size,I=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,D),i.bufferData(i.UNIFORM_BUFFER,C,I),i.bindBuffer(i.UNIFORM_BUFFER,null),D}function c(M){let D=r[M.id],C=M.uniforms,I=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,D);for(let w=0,p=C.length;w<p;w++){let S=C[w];if(Array.isArray(S))for(let O=0,P=S.length;O<P;O++)h(S[O],w,O,I);else h(S,w,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,D,C,I){if(u(M,D,C,I)===!0){let w=M.__offset,p=M.value;if(Array.isArray(p)){let S=0;for(let O=0;O<p.length;O++){let P=p[O],q=b(P,!0);f(P,M.__data,S),S+=q.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,M.__data)}}function f(M,D,C){typeof M=="number"||typeof M=="boolean"?D[C]=M:M.isMatrix3?(D[C]=M.elements[0],D[C+1]=M.elements[1],D[C+2]=M.elements[2],D[C+3]=0,D[C+4]=M.elements[3],D[C+5]=M.elements[4],D[C+6]=M.elements[5],D[C+7]=0,D[C+8]=M.elements[6],D[C+9]=M.elements[7],D[C+10]=M.elements[8],D[C+11]=0):ArrayBuffer.isView(M)?D.set(M.subarray(0,D.length-C),C):M.toArray(D,C)}function u(M,D,C,I){let w=M.value,p=D+"_"+C;if(Array.isArray(w)){I[p]===void 0&&(I[p]=[]);let S=I[p],O=!1;for(let P=0;P<w.length;P++)d(w[P],S,P)===!0&&(O=!0);return O}return d(w,I,p)}function d(M,D,C){if(D[C]===void 0)return typeof M=="number"||typeof M=="boolean"?D[C]=M:ArrayBuffer.isView(M)?D[C]=M.slice():D[C]=M.clone(),!0;{let I=D[C];if(typeof M=="number"||typeof M=="boolean"){if(I!==M)return D[C]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(I.equals(M)===!1)return I.copy(M),!0}}return!1}function v(M){let D=M.uniforms,C=0,I=16;for(let p=0,S=D.length;p<S;p++){let O=Array.isArray(D[p])?D[p]:[D[p]];for(let P=0,q=O.length;P<q;P++){let K=O[P],B=Array.isArray(K.value)?K.value:[K.value],Z=Array.isArray(D[p])||Array.isArray(K.value),te=C;for(let H=0,re=B.length;H<re;H++){let $=B[H],ie=b($,Z),we=C%I,me=we%ie.boundary,Je=we+me;C+=me,Je!==0&&I-Je<ie.storage&&(C+=I-Je),H===0&&(te=C),C+=ie.storage}let he=K.type==="int"?Int32Array:K.type==="uint"?Uint32Array:Float32Array;K.__data=new he((C-te)/Float32Array.BYTES_PER_ELEMENT),K.__offset=te}}let w=C%I;return w>0&&(C+=I-w),M.__size=C,M.__cache={},this}function b(M,D){let C={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(C.boundary=4,C.storage=4):M.isVector2?(C.boundary=8,C.storage=8):M.isVector3||M.isColor?(C.boundary=16,C.storage=12):M.isVector4?(C.boundary=16,C.storage=16):M.isMatrix3?(C.boundary=16,C.storage=48):M.isMatrix4?(C.boundary=16,C.storage=64):M.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(C.boundary=16,C.storage=M.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",M),D===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function m(M){let D=M.target;D.removeEventListener("dispose",m),i.deleteBuffer(r[D.id]),delete r[D.id],delete s[D.id]}function g(){for(let M in r)i.deleteBuffer(r[M]);r={},s={}}return{bind:a,update:o,dispose:g}}var p1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),tr=null;function m1(){return tr===null&&(tr=new fi(p1,16,16,Lr,kn),tr.name="DFG_LUT",tr.minFilter=pn,tr.magFilter=pn,tr.wrapS=Ji,tr.wrapT=Ji,tr.generateMipmaps=!1,tr.needsUpdate=!0),tr}var Yl=class{constructor(e={}){let{canvas:t=Wf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=ii}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let b=d,m=new Set([ul,hl,cl]),g=new Set([ii,mi,Ds,Jr,al,ol]),M=new Uint32Array(4),D=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,w=null,p=[],S=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,q=!1,K=null,B=null,Z=null,te=null;this._outputColorSpace=Rn;let he=0,H=0,re=null,$=-1,ie=null,we=new xt,me=new xt,Je=null,oe=new Be(0),Ae=0,Ue=t.width,Y=t.height,be=1,ke=null,qt=null,qe=new xt(0,0,Ue,Y),_t=new xt(0,0,Ue,Y),Lt=!1,lt=new Er,ht=new Bo,gt=!1,un=!1,st=new ot,Ft=new U,tt=new xt,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function Dt(){return re===null?be:1}let k=n;function Xt(y,N){return t.getContext(y,N)}let At,Nt,Ee,$t,nt,We,R,_,J,_e,le,Ce,Pe,A,L,ee,ce,E,G,j,F,ge,xe;try{let y={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",ve,!1),k===null){let N="webgl2";if(k=Xt(N,y),k===null)throw Xt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Se()}catch(y){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),ct("WebGLRenderer: "+y.message),y}function Se(){At=new Av(k),At.init(),F=new l1(k,At),Nt=new mv(k,At,e,F),Ee=new a1(k,At),Nt.reversedDepthBuffer&&u&&Ee.buffers.depth.setReversed(!0),B=k.createFramebuffer(),Z=k.createFramebuffer(),te=k.createFramebuffer(),$t=new Cv(k),nt=new Xx,We=new o1(k,At,Ee,nt,Nt,F,$t),R=new Tv(P),_=new Rm(k),ge=new dv(k,_),J=new Ev(k,_,$t,ge),_e=new Pv(k,J,_,ge,$t),E=new Iv(k,Nt,We),L=new gv(nt),le=new qx(P,R,At,Nt,ge,L),Ce=new f1(P,nt),Pe=new Zx,A=new e1(At),ce=new fv(P,R,Ee,_e,v,l),ee=new s1(P,_e,Nt),xe=new d1(k,$t,Nt,Ee),G=new pv(k,At,$t),j=new Rv(k,At,$t),$t.programs=le.programs,P.capabilities=Nt,P.extensions=At,P.properties=nt,P.renderLists=Pe,P.shadowMap=ee,P.state=Ee,P.info=$t}b!==ii&&(O=new Dv(b,t.width,t.height,o,r,s));let se=new Yh(P,k);this.xr=se,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let y=At.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=At.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(y){y===void 0||y===be||(be=y,this.setSize(Ue,Y,!1))},this.getSize=function(y){return y.set(Ue,Y)},this.setSize=function(y,N,W=!0){if(se.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ue=y,Y=N,t.width=Math.floor(y*be),t.height=Math.floor(N*be),W===!0&&(t.style.width=y+"px",t.style.height=N+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(Ue*be,Y*be).floor()},this.setDrawingBufferSize=function(y,N,W){Ue=y,Y=N,be=W,t.width=Math.floor(y*W),t.height=Math.floor(N*W),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,y,N)},this.setEffects=function(y){if(b===ii){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let N=0;N<y.length;N++)if(y[N].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(we)},this.getViewport=function(y){return y.copy(qe)},this.setViewport=function(y,N,W,z){y.isVector4?qe.set(y.x,y.y,y.z,y.w):qe.set(y,N,W,z),Ee.viewport(we.copy(qe).multiplyScalar(Dt()).round())},this.getScissor=function(y){return y.copy(_t)},this.setScissor=function(y,N,W,z){y.isVector4?_t.set(y.x,y.y,y.z,y.w):_t.set(y,N,W,z),Ee.scissor(me.copy(_t).multiplyScalar(Dt()).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(y){Ee.setScissorTest(Lt=y)},this.setOpaqueSort=function(y){ke=y},this.setTransparentSort=function(y){qt=y},this.getClearColor=function(y){return y.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor(...arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha(...arguments)},this.clear=function(y=!0,N=!0,W=!0){let z=0;if(y){let Q=!1;if(re!==null){let ye=re.texture.format;Q=m.has(ye)}if(Q){let ye=re.texture.type,De=g.has(ye),de=ce.getClearColor(),Fe=ce.getClearAlpha(),He=de.r,Qe=de.g,pt=de.b;De?(M[0]=He,M[1]=Qe,M[2]=pt,M[3]=Fe,k.clearBufferuiv(k.COLOR,0,M)):(D[0]=He,D[1]=Qe,D[2]=pt,D[3]=Fe,k.clearBufferiv(k.COLOR,0,D))}else z|=k.COLOR_BUFFER_BIT}N&&(z|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&k.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),K=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),O!==null&&O.dispose(),ce.dispose(),Pe.dispose(),A.dispose(),We.dispose(),nt.dispose(),R.dispose(),_e.dispose(),J.dispose(),ge.dispose(),xe.dispose(),le.dispose(),se.dispose(),se.removeEventListener("sessionstart",dc),se.removeEventListener("sessionend",Ri),Wi.stop()};function Xe(y){y.preventDefault(),wh("WebGLRenderer: Context Lost."),q=!0}function fe(){wh("WebGLRenderer: Context Restored."),q=!1;let y=$t.autoReset,N=ee.enabled,W=ee.autoUpdate,z=ee.needsUpdate,Q=ee.type;Se(),$t.autoReset=y,ee.enabled=N,ee.autoUpdate=W,ee.needsUpdate=z,ee.type=Q}function ve(y){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Ze(y){let N=y.target;N.removeEventListener("dispose",Ze),Ht(N)}function Ht(y){nn(y),nt.remove(y)}function nn(y){let N=nt.get(y).programs;N!==void 0&&(N.forEach(function(W){le.releaseProgram(W)}),(y.isShaderMaterial||y.isNodeMaterial)&&le.releaseShaderCache(y))}this.renderBufferDirect=function(y,N,W,z,Q,ye){N===null&&(N=Vt);let De=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,de=Ks(y,N,W,z,Q);Ee.setMaterial(z,De);let Fe=W.index,He=1;if(z.wireframe===!0){if(Fe=J.getWireframeAttribute(W),Fe===void 0)return;He=2}let Qe=W.drawRange,pt=W.attributes.position,Ve=Qe.start*He,Et=(Qe.start+Qe.count)*He;ye!==null&&(Ve=Math.max(Ve,ye.start*He),Et=Math.min(Et,(ye.start+ye.count)*He)),Fe!==null?(Ve=Math.max(Ve,0),Et=Math.min(Et,Fe.count)):pt!=null&&(Ve=Math.max(Ve,0),Et=Math.min(Et,pt.count));let fn=Et-Ve;if(fn<0||fn===1/0)return;ge.setup(Q,z,de,W,Fe);let jt,Ne=G;if(Fe!==null&&(jt=_.get(Fe),Ne=j,Ne.setIndex(jt)),Q.isMesh)z.wireframe===!0?(Ee.setLineWidth(z.wireframeLinewidth*Dt()),Ne.setMode(k.LINES)):Ne.setMode(k.TRIANGLES);else if(Q.isLine){let gn=z.linewidth;gn===void 0&&(gn=1),Ee.setLineWidth(gn*Dt()),Q.isLineSegments?Ne.setMode(k.LINES):Q.isLineLoop?Ne.setMode(k.LINE_LOOP):Ne.setMode(k.LINE_STRIP)}else Q.isPoints?Ne.setMode(k.POINTS):Q.isSprite&&Ne.setMode(k.TRIANGLES);if(Q.isBatchedMesh)if(At.get("WEBGL_multi_draw"))Ne.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let gn=Q._multiDrawStarts,Le=Q._multiDrawCounts,on=Q._multiDrawCount,Ut=Fe?_.get(Fe).bytesPerElement:1,rr=nt.get(z).currentProgram.getUniforms();for(let $e=0;$e<on;$e++)rr.setValue(k,"_gl_DrawID",$e),Ne.render(gn[$e]/Ut,Le[$e])}else if(Q.isInstancedMesh)Ne.renderInstances(Ve,fn,Q.count);else if(W.isInstancedBufferGeometry){let gn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Le=Math.min(W.instanceCount,gn);Ne.renderInstances(Ve,fn,Le)}else Ne.render(Ve,fn)};function rn(y,N,W,z){K!==null&&y.isNodeMaterial&&K.setObject(z,y),gt===!0&&L.setState(y,W,!1),y.transparent===!0&&y.side===wn&&y.forceSinglePass===!1?(y.side=Bn,y.needsUpdate=!0,si(y,N,z),y.side=Qi,y.needsUpdate=!0,si(y,N,z),y.side=wn):si(y,N,z)}this.compile=function(y,N,W=null){W===null&&(W=y),K!==null&&K.renderStart(y,N,W),w=A.get(W),w.init(N),S.push(w),W.traverseVisible(function(Q){Q.isLight&&Q.layers.test(N.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),y!==W&&y.traverseVisible(function(Q){Q.isLight&&Q.layers.test(N.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),w.setupLights(),K!==null&&K.updateLights(w.state.lightsArray),un=this.localClippingEnabled,gt=L.init(this.clippingPlanes,un),gt===!0&&L.setGlobalState(this.clippingPlanes,N),K!==null&&ee.render(w.state.shadowsArray,W,N);let z=new Set;return y.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let ye=Q.material;if(ye)if(Array.isArray(ye))for(let De=0;De<ye.length;De++){let de=ye[De];rn(de,W,N,Q),z.add(de)}else rn(ye,W,N,Q),z.add(ye)}),w=S.pop(),K!==null&&K.renderEnd(),z},this.compileAsync=function(y,N,W=null){let z=this.compile(y,N,W);return new Promise(Q=>{function ye(){if(z.forEach(function(De){let Fe=nt.get(De).currentProgram;(Fe===void 0||Fe.isReady())&&z.delete(De)}),z.size===0){Q(y);return}setTimeout(ye,10)}At.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let is=null;function fc(y){is&&is(y)}function dc(){Wi.stop()}function Ri(){Wi.start()}let Wi=new bd;Wi.setAnimationLoop(fc),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(y){is=y,se.setAnimationLoop(y),y===null?Wi.stop():Wi.start()},se.addEventListener("sessionstart",dc),se.addEventListener("sessionend",Ri),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;K!==null&&K.renderStart(y,N);let W=se.enabled===!0&&se.isPresenting===!0,z=O!==null&&(re===null||W)&&O.begin(P,re);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(N),N=se.getCamera()),y.isScene===!0&&y.onBeforeRender(P,y,N,re),w=A.get(y,S.length),w.init(N),w.state.textureUnits=We.getTextureUnits(),S.push(w),st.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ht.setFromArrayCamera(N):lt.setFromProjectionMatrix(st,Si,N.reversedDepth),un=this.localClippingEnabled,gt=L.init(this.clippingPlanes,un),I=Pe.get(y,p.length),I.init(),p.push(I),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let De=P.xr.getDepthSensingMesh();De!==null&&Nr(De,N,-1/0,P.sortObjects)}Nr(y,N,0,P.sortObjects),I.finish(),K!==null&&K.updateLights(w.state.lightsArray),P.sortObjects===!0&&I.sort(ke,qt),dt=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,dt&&ce.addToRenderList(I,y),this.info.autoReset===!0&&this.info.reset(),gt===!0&&L.beginShadows();let Q=w.state.shadowsArray;if(ee.render(Q,y,N),gt===!0&&L.endShadows(),(z&&O.hasRenderPass())===!1){let De=I.opaque,de=I.transmissive;if(w.setupLights(),N.isArrayCamera){let Fe=N.cameras;if(de.length>0)for(let He=0,Qe=Fe.length;He<Qe;He++){let pt=Fe[He];Ys(De,de,y,pt)}dt&&ce.render(y);for(let He=0,Qe=Fe.length;He<Qe;He++){let pt=Fe[He];Ya(I,y,pt,pt.viewport)}}else de.length>0&&Ys(De,de,y,N),dt&&ce.render(y),Ya(I,y,N)}re!==null&&H===0&&(We.updateMultisampleRenderTarget(re),We.updateRenderTargetMipmap(re)),z&&O.end(P),y.isScene===!0&&y.onAfterRender(P,y,N),ge.resetDefaultState(),$=-1,ie=null,S.pop(),S.length>0?(w=S[S.length-1],We.setTextureUnits(w.state.textureUnits),gt===!0&&L.setGlobalState(P.clippingPlanes,w.state.camera)):w=null,p.pop(),p.length>0?I=p[p.length-1]:I=null,K!==null&&K.renderEnd()};function Nr(y,N,W,z){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)W=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(N);else if(y.isLight)w.pushLight(y),y.castShadow&&w.pushShadow(y);else if(y.isSprite){let De=N.isArrayCamera?ht:lt;if(!y.frustumCulled||y.intersectsFrustum(De)){z&&tt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(st);let de=_e.update(y),Fe=y.material;Fe.visible&&I.push(y,de,Fe,W,tt.z,null,N)}}else if(y.isMesh||y.isLine||y.isPoints){let De=N.isArrayCamera?ht:lt;if(!y.frustumCulled||y.intersectsFrustum(De)){let de=_e.update(y),Fe=y.material;if(z&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),tt.copy(y.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),tt.copy(de.boundingSphere.center)),tt.applyMatrix4(y.matrixWorld).applyMatrix4(st)),Array.isArray(Fe)){let He=de.groups;for(let Qe=0,pt=He.length;Qe<pt;Qe++){let Ve=He[Qe],Et=Fe[Ve.materialIndex];Et&&Et.visible&&I.push(y,de,Et,W,tt.z,Ve,N)}}else Fe.visible&&I.push(y,de,Fe,W,tt.z,null,N)}}}let ye=y.children;for(let De=0,de=ye.length;De<de;De++)Nr(ye[De],N,W,z)}function Ya(y,N,W,z){let{opaque:Q,transmissive:ye,transparent:De}=y;w.setupLightsView(W),gt===!0&&L.setGlobalState(P.clippingPlanes,W),z&&Ee.viewport(we.copy(z)),Q.length>0&&qi(Q,N,W),ye.length>0&&qi(ye,N,W),De.length>0&&qi(De,N,W),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Ys(y,N,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[z.id]===void 0){let Ve=At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[z.id]=new Mn(1,1,{generateMipmaps:!0,type:Ve?kn:ii,minFilter:pi,samples:Math.max(4,Nt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ot.workingColorSpace})}let ye=w.state.transmissionRenderTarget[z.id],De=z.viewport||we;ye.setSize(De.z*P.transmissionResolutionScale,De.w*P.transmissionResolutionScale);let de=P.getRenderTarget(),Fe=P.getActiveCubeFace(),He=P.getActiveMipmapLevel();P.setRenderTarget(ye),P.getClearColor(oe),Ae=P.getClearAlpha(),Ae<1&&P.setClearColor(16777215,.5),P.clear(),dt&&ce.render(W);let Qe=P.toneMapping;P.toneMapping=Ai;let pt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),w.setupLightsView(z),gt===!0&&L.setGlobalState(P.clippingPlanes,z),qi(y,W,z),We.updateMultisampleRenderTarget(ye),We.updateRenderTargetMipmap(ye),At.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let Et=0,fn=N.length;Et<fn;Et++){let jt=N[Et],{object:Ne,geometry:gn,material:Le,group:on}=jt;if(Le.side===wn&&Ne.layers.test(z.layers)){let Ut=Le.side;Le.side=Bn,Le.needsUpdate=!0,Tn(Ne,W,z,gn,Le,on),Le.side=Ut,Le.needsUpdate=!0,Ve=!0}}Ve===!0&&(We.updateMultisampleRenderTarget(ye),We.updateRenderTargetMipmap(ye))}P.setRenderTarget(de,Fe,He),P.setClearColor(oe,Ae),pt!==void 0&&(z.viewport=pt),P.toneMapping=Qe}function qi(y,N,W){let z=N.isScene===!0?N.overrideMaterial:null;for(let Q=0,ye=y.length;Q<ye;Q++){let De=y[Q],{object:de,geometry:Fe,group:He}=De,Qe=De.material;Qe.allowOverride===!0&&z!==null&&(Qe=z),de.layers.test(W.layers)&&Tn(de,N,W,Fe,Qe,He)}}function Tn(y,N,W,z,Q,ye){K!==null&&Q.isNodeMaterial&&K.setObject(y,Q),y.onBeforeRender(P,N,W,z,Q,ye),y.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),Q.onBeforeRender(P,N,W,z,y,ye),Q.transparent===!0&&Q.side===wn&&Q.forceSinglePass===!1?(Q.side=Bn,Q.needsUpdate=!0,P.renderBufferDirect(W,N,z,Q,y,ye),Q.side=Qi,Q.needsUpdate=!0,P.renderBufferDirect(W,N,z,Q,y,ye),Q.side=wn):P.renderBufferDirect(W,N,z,Q,y,ye),y.onAfterRender(P,N,W,z,Q,ye)}function pc(y){let N=0;for(let W of y)W.texture!==null&&N++;return N}function si(y,N,W){N.isScene!==!0&&(N=Vt);let z=nt.get(y),Q=w.state.lights,ye=w.state.shadowsArray,De=Q.state.version,de=le.getParameters(y,Q.state,ye,N,W,w.state.lightProbeGridArray),Fe=le.getProgramCacheKey(de),He=z.programs;z.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;let Qe=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;z.envMap=R.get(y.envMap||z.environment,Qe),z.envMapRotation=z.environment!==null&&y.envMap===null?N.environmentRotation:y.envMapRotation,He===void 0&&(y.addEventListener("dispose",Ze),He=new Map,z.programs=He,z.programVariants=new Map);let pt=He.get(Fe);if(pt!==void 0){if(z.currentProgram===pt&&z.lightsStateVersion===De)return Js(y,de),pt}else de.uniforms=le.getUniforms(y),K!==null&&y.isNodeMaterial&&K.build(y,W,de),y.onBeforeCompile(de,P),pt=le.acquireProgram(de,Fe),He.set(Fe,pt),z.uniforms=de.uniforms;let Ve=z.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ve.clippingPlanes=L.uniform),Js(y,de),z.needsLights=yr(y),z.lightsStateVersion=De,z.needsLights&&(Ve.ambientLightColor.value=Q.state.ambient,Ve.sunLights.value=Q.state.sun,Ve.sunLightShadows.value=Q.state.sunShadow,Ve.directionalLights.value=Q.state.directional,Ve.directionalLightShadows.value=Q.state.directionalShadow,Ve.spotLights.value=Q.state.spot,Ve.spotLightShadows.value=Q.state.spotShadow,Ve.rectAreaLights.value=Q.state.rectArea,Ve.ltc_1.value=Q.state.rectAreaLTC1,Ve.ltc_2.value=Q.state.rectAreaLTC2,Ve.pointLights.value=Q.state.point,Ve.pointLightShadows.value=Q.state.pointShadow,Ve.hemisphereLights.value=Q.state.hemi,Ve.sunShadowMatrix.value=Q.state.sunShadowMatrix,Ve.sunShadowCascade.value=Q.state.sunShadowCascade,Ve.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ve.spotLightMatrix.value=Q.state.spotLightMatrix,Ve.spotLightMap.value=Q.state.spotLightMap,Ve.pointShadowMatrix.value=Q.state.pointShadowMatrix),z.numLightProbeGrids=pc(w.state.lightProbeGridArray),z.currentProgram=pt,z.uniformsList=null,pt}function vi(y,N,W,z,Q){let ye=nt.get(y),De=ye.currentProgram.id+","+z+","+Q,de=ye.programVariants.get(De);return de===void 0?(de=si(y,N,W),ye.programVariants.set(De,de)):(ye.currentProgram=de,ye.uniformsList=null,ye.outputColorSpace=z,ye.toneMapping=Q),de}function Zs(y){if(y.uniformsList===null){let N=y.currentProgram.getUniforms();y.uniformsList=Ns.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function Js(y,N){let W=nt.get(y);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function Ks(y,N,W,z,Q){N.isScene!==!0&&(N=Vt),We.resetTextureUnits();let ye=N.fog,De=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,de=re===null?P.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Ot.workingColorSpace,Fe=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,He=R.get(z.envMap||De,Fe),Qe=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pt=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ve=!!W.morphAttributes.position,Et=!!W.morphAttributes.normal,fn=!!W.morphAttributes.color,jt=Ai;z.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(jt=P.toneMapping);let Ne=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,gn=Ne!==void 0?Ne.length:0,Le=nt.get(z),on=w.state.lights;if(gt===!0&&(un===!0||y!==ie)){let Qt=y===ie&&z.id===$;L.setState(z,y,Qt)}let Ut=!1,rr=!1;z.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==on.state.version||Q.isBatchedMesh&&Le.batching===!1||!Q.isBatchedMesh&&Le.batching===!0||Q.isBatchedMesh&&Le.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Le.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Le.instancing===!1||!Q.isInstancedMesh&&Le.instancing===!0||Q.isSkinnedMesh&&Le.skinning===!1||!Q.isSkinnedMesh&&Le.skinning===!0||Q.isInstancedMesh&&Le.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Le.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Le.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Le.instancingMorph===!1&&Q.morphTexture!==null||Le.envMap!==He||z.fog===!0&&Le.fog!==ye||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==L.numPlanes||Le.numIntersection!==L.numIntersection)||Le.vertexAlphas!==Qe||Le.vertexTangents!==pt||Le.morphTargets!==Ve||Le.morphNormals!==Et||Le.morphColors!==fn||Le.morphTargetsCount!==gn||Le.numLightProbeGrids!==pc(w.state.lightProbeGridArray)?Ut=!0:(Le.outputColorSpace!==de||Le.toneMapping!==jt)&&(rr=!0):(Ut=!0,Le.__version=z.version);let $e=Le.currentProgram;(Ut===!0||rr===!0)&&($e=rr===!0?vi(z,N,Q,de,jt):si(z,N,Q),K&&z.isNodeMaterial&&K.onUpdateProgram(z,$e,Le));let Ur=!1,xi=!1,sr=!1,bt=$e.getUniforms(),dn=Le.uniforms;if(Ee.useProgram($e.program)&&(Ur=!0,xi=!0,sr=!0),z.id!==$&&($=z.id,xi=!0),Ur||ie!==y){Ee.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),bt.setValue(k,"projectionMatrix",y.projectionMatrix),bt.setValue(k,"viewMatrix",y.matrixWorldInverse);let Wt=bt.map.cameraPosition;Wt!==void 0&&Wt.setValue(k,Ft.setFromMatrixPosition(y.matrixWorld)),Nt.logarithmicDepthBuffer&&bt.setValue(k,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&bt.setValue(k,"isOrthographic",y.isOrthographicCamera===!0),ie!==y&&(ie=y,xi=!0,sr=!0)}if(Le.needsLights&&(on.state.sunShadowMap.length>0&&bt.setValue(k,"sunShadowMap",on.state.sunShadowMap,We),on.state.directionalShadowMap.length>0&&bt.setValue(k,"directionalShadowMap",on.state.directionalShadowMap,We),on.state.spotShadowMap.length>0&&bt.setValue(k,"spotShadowMap",on.state.spotShadowMap,We),on.state.pointShadowMap.length>0&&bt.setValue(k,"pointShadowMap",on.state.pointShadowMap,We)),Q.isSkinnedMesh){bt.setOptional(k,Q,"bindMatrix"),bt.setOptional(k,Q,"bindMatrixInverse");let Qt=Q.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),bt.setValue(k,"boneTexture",Qt.boneTexture,We))}Q.isBatchedMesh&&(bt.setOptional(k,Q,"batchingTexture"),bt.setValue(k,"batchingTexture",Q._matricesTexture,We),bt.setOptional(k,Q,"batchingIdTexture"),bt.setValue(k,"batchingIdTexture",Q._indirectTexture,We),bt.setOptional(k,Q,"batchingColorTexture"),Q._colorsTexture!==null&&bt.setValue(k,"batchingColorTexture",Q._colorsTexture,We));let ai=W.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&E.update(Q,W,$e),(xi||Le.receiveShadow!==Q.receiveShadow)&&(Le.receiveShadow=Q.receiveShadow,bt.setValue(k,"receiveShadow",Q.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&(dn.envMapIntensity.value=N.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=m1()),xi){if(bt.setValue(k,"toneMappingExposure",P.toneMappingExposure),Le.needsLights&&vu(dn,sr),ye&&z.fog===!0&&Ce.refreshFogUniforms(dn,ye),Ce.refreshMaterialUniforms(dn,z,be,Y,w.state.transmissionRenderTarget[y.id]),Le.needsLights&&Le.numLightProbeGrids>0){let Qt=C,Wt=0;for(let _i of w.state.lightProbeGridArray)_i.texture!==null&&(Qt.textures[Wt]=_i.texture,Qt.min[Wt]=_i.boundingBox.min,Qt.max[Wt]=_i.boundingBox.max,Qt.resolution[Wt]=_i.resolution,Qt.intensity[Wt]=_i.intensity,Wt++);for(let _i in Qt)Qt[_i].length=Wt;dn.probesSH.value=Qt.textures,dn.probesMin.value=Qt.min,dn.probesMax.value=Qt.max,dn.probesResolution.value=Qt.resolution,dn.probesIntensity.value=Qt.intensity}Ns.upload(k,Zs(Le),dn,We)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ns.upload(k,Zs(Le),dn,We),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&bt.setValue(k,"center",Q.center),bt.setValue(k,"modelViewMatrix",Q.modelViewMatrix),bt.setValue(k,"normalMatrix",Q.normalMatrix),bt.setValue(k,"modelMatrix",Q.matrixWorld),z.uniformsGroups!==void 0){let Qt=z.uniformsGroups;for(let Wt=0,_i=Qt.length;Wt<_i;Wt++){let rs=Qt[Wt];xe.update(rs,$e),xe.bind(rs,$e)}}return $e}function vu(y,N){y.ambientLightColor.needsUpdate=N,y.sunLights.needsUpdate=N,y.sunLightShadows.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function yr(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return he},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(y,N,W){let z=nt.get(y);z.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),nt.get(y.texture).__webglTexture=N,nt.get(y.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,N){let W=nt.get(y);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(y,N=0,W=0){re=y,he=N,H=W;let z=null,Q=!1,ye=!1;if(y){let de=nt.get(y);if(de.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(k.FRAMEBUFFER,de.__webglFramebuffer),we.copy(y.viewport),me.copy(y.scissor),Je=y.scissorTest,Ee.viewport(we),Ee.scissor(me),Ee.setScissorTest(Je),$=-1;return}else if(de.__webglFramebuffer===void 0)We.setupRenderTarget(y);else if(de.__hasExternalTextures)We.rebindTextures(y,nt.get(y.texture).__webglTexture,nt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Qe=y.depthTexture;if(de.__boundDepthTexture!==Qe){if(Qe!==null&&nt.has(Qe)&&(y.width!==Qe.image.width||y.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(y)}}let Fe=y.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(ye=!0);let He=nt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(He[N])?z=He[N][W]:z=He[N],Q=!0):y.samples>0&&We.useMultisampledRTT(y)===!1?z=nt.get(y).__webglMultisampledFramebuffer:Array.isArray(He)?z=He[W]:z=He,we.copy(y.viewport),me.copy(y.scissor),Je=y.scissorTest}else we.copy(qe).multiplyScalar(be).round(),me.copy(_t).multiplyScalar(be).round(),Je=Lt;if(W!==0&&(z=B),Ee.bindFramebuffer(k.FRAMEBUFFER,z)&&Ee.drawBuffers(y,z),Ee.viewport(we),Ee.scissor(me),Ee.setScissorTest(Je),Q){let de=nt.get(y.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+N,de.__webglTexture,W)}else if(ye){let de=N;for(let Fe=0;Fe<y.textures.length;Fe++){let He=nt.get(y.textures[Fe]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Fe,He.__webglTexture,W,de)}}else if(y!==null&&W!==0){let de=nt.get(y.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,de.__webglTexture,W)}$=-1};function ae(y){let N=nt.get(y);return(N.__readFormat!==y.format||N.__readType!==y.type)&&(N.__readFormat=y.format,N.__readType=y.type,N.__formatReadable=Nt.textureFormatReadable(y.format),N.__typeReadable=Nt.textureTypeReadable(y.type)),N}this.readRenderTargetPixels=function(y,N,W,z,Q,ye,De,de=0){if(!(y&&y.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=nt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&De!==void 0&&(Fe=Fe[De]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe){let He=Ee.getBoundFramebuffer(k.READ_FRAMEBUFFER);Ee.bindFramebuffer(k.READ_FRAMEBUFFER,Fe);try{let Qe=y.textures[de],pt=Qe.format,Ve=Qe.type;y.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+de);let Et=ae(Qe);if(Et.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Et.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=y.width-z&&W>=0&&W<=y.height-Q&&k.readPixels(N,W,z,Q,F.convert(pt),F.convert(Ve),ye)}finally{Ee.bindFramebuffer(k.READ_FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(y,N,W,z,Q,ye,De,de=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=nt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&De!==void 0&&(Fe=Fe[De]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe)if(N>=0&&N<=y.width-z&&W>=0&&W<=y.height-Q){let He=Ee.getBoundFramebuffer(k.READ_FRAMEBUFFER);Ee.bindFramebuffer(k.READ_FRAMEBUFFER,Fe);let Qe=y.textures[de],pt=Qe.format,Ve=Qe.type;y.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+de);let Et=ae(Qe);if(Et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fn=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,fn),k.bufferData(k.PIXEL_PACK_BUFFER,ye.byteLength,k.STREAM_READ),k.readPixels(N,W,z,Q,F.convert(pt),F.convert(Ve),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),Ee.bindFramebuffer(k.READ_FRAMEBUFFER,He);let jt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Xf(k,jt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,fn),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ye),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(fn),k.deleteSync(jt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,N=null,W=0){let z=Math.pow(2,-W),Q=Math.floor(y.image.width*z),ye=Math.floor(y.image.height*z),De=N!==null?N.x:0,de=N!==null?N.y:0;We.setTexture2D(y,0),Ee.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,W,0,0,De,de,Q,ye),Ee.unbindTexture()},this.copyTextureToTexture=function(y,N,W=null,z=null,Q=0,ye=0){let De,de,Fe,He,Qe,pt,Ve,Et,fn,jt=y.isCompressedTexture?y.mipmaps[ye]:y.image;if(W!==null)De=W.max.x-W.min.x,de=W.max.y-W.min.y,Fe=W.isBox3?W.max.z-W.min.z:1,He=W.min.x,Qe=W.min.y,pt=W.isBox3?W.min.z:0;else{let bt=Math.pow(2,-Q);De=Math.floor(y.width*bt),de=Math.floor(y.height*bt),y.isDataArrayTexture?Fe=jt.depth:y.isData3DTexture?Fe=Math.floor(jt.depth*bt):Fe=1,He=0,Qe=0,pt=0}z!==null?(Ve=z.x,Et=z.y,fn=z.z):(Ve=0,Et=0,fn=0);let Ne=F.convert(N.format),gn=F.convert(N.type),Le;N.isData3DTexture?(We.setTexture3D(N,0),Le=k.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(We.setTexture2DArray(N,0),Le=k.TEXTURE_2D_ARRAY):(We.setTexture2D(N,0),Le=k.TEXTURE_2D),Ee.activeTexture(k.TEXTURE0),Ee.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,N.flipY),Ee.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),Ee.pixelStorei(k.UNPACK_ALIGNMENT,N.unpackAlignment);let on=Ee.getParameter(k.UNPACK_ROW_LENGTH),Ut=Ee.getParameter(k.UNPACK_IMAGE_HEIGHT),rr=Ee.getParameter(k.UNPACK_SKIP_PIXELS),$e=Ee.getParameter(k.UNPACK_SKIP_ROWS),Ur=Ee.getParameter(k.UNPACK_SKIP_IMAGES);Ee.pixelStorei(k.UNPACK_ROW_LENGTH,jt.width),Ee.pixelStorei(k.UNPACK_IMAGE_HEIGHT,jt.height),Ee.pixelStorei(k.UNPACK_SKIP_PIXELS,He),Ee.pixelStorei(k.UNPACK_SKIP_ROWS,Qe),Ee.pixelStorei(k.UNPACK_SKIP_IMAGES,pt);let xi=y.isDataArrayTexture||y.isData3DTexture,sr=N.isDataArrayTexture||N.isData3DTexture;if(y.isDepthTexture){let bt=nt.get(y),dn=nt.get(N),ai=nt.get(bt.__renderTarget),Qt=nt.get(dn.__renderTarget);Ee.bindFramebuffer(k.READ_FRAMEBUFFER,ai.__webglFramebuffer),Ee.bindFramebuffer(k.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let Wt=0;Wt<Fe;Wt++)xi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,nt.get(y).__webglTexture,Q,pt+Wt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,nt.get(N).__webglTexture,ye,fn+Wt)),k.blitFramebuffer(He,Qe,He+De,Qe+de,Ve,Et,Ve+De,Et+de,k.DEPTH_BUFFER_BIT,k.NEAREST);Ee.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Q!==0||y.isRenderTargetTexture||nt.has(y)){let bt=nt.get(y),dn=nt.get(N);Ee.bindFramebuffer(k.READ_FRAMEBUFFER,Z),Ee.bindFramebuffer(k.DRAW_FRAMEBUFFER,te);for(let ai=0;ai<Fe;ai++)xi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,bt.__webglTexture,Q,pt+ai):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,bt.__webglTexture,Q),sr?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,dn.__webglTexture,ye,fn+ai):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,dn.__webglTexture,ye),Q!==0?k.blitFramebuffer(He,Qe,He+De,Qe+de,Ve,Et,Ve+De,Et+de,k.COLOR_BUFFER_BIT,k.NEAREST):sr?k.copyTexSubImage3D(Le,ye,Ve,Et,fn+ai,He,Qe,De,de):k.copyTexSubImage2D(Le,ye,Ve,Et,He,Qe,De,de);Ee.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else sr?y.isDataTexture||y.isData3DTexture?k.texSubImage3D(Le,ye,Ve,Et,fn,De,de,Fe,Ne,gn,jt.data):N.isCompressedArrayTexture?k.compressedTexSubImage3D(Le,ye,Ve,Et,fn,jt.width,jt.height,Fe,Ne,jt.data):k.texSubImage3D(Le,ye,Ve,Et,fn,De,de,Fe,Ne,gn,jt):y.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ye,Ve,Et,De,de,Ne,gn,jt.data):y.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ye,Ve,Et,jt.width,jt.height,Ne,jt.data):k.texSubImage2D(k.TEXTURE_2D,ye,Ve,Et,De,de,Ne,gn,jt);Ee.pixelStorei(k.UNPACK_ROW_LENGTH,on),Ee.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ut),Ee.pixelStorei(k.UNPACK_SKIP_PIXELS,rr),Ee.pixelStorei(k.UNPACK_SKIP_ROWS,$e),Ee.pixelStorei(k.UNPACK_SKIP_IMAGES,Ur),ye===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&k.generateMipmap(Le),Ee.unbindTexture()},this.initRenderTarget=function(y){nt.get(y).__webglFramebuffer===void 0&&We.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?We.setTextureCube(y,0):y.isData3DTexture?We.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?We.setTexture2DArray(y,0):We.setTexture2D(y,0),Ee.unbindTexture()},this.resetState=function(){he=0,H=0,re=null,Ee.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ot._getUnpackColorSpace()}};function Ld(i,e){let t={takt:{value:0},warm:{value:new Be},kalt:{value:new Be},pegel:{value:0}},n=new Yt({uniforms:t,transparent:!0,blending:ni,depthWrite:!1,side:wn,forceSinglePass:!0,vertexShader:`
    attribute vec3 ende;
    attribute vec4 stil;
    varying vec4 lampe;
    varying vec2 ko;
    void main(){
      vec3 a=(modelViewMatrix*vec4(position,1.)).xyz;
      vec3 b=(modelViewMatrix*vec4(ende,1.)).xyz;
      vec3 p=mix(a,b,uv.y);
      vec3 seite=normalize(cross(b-a,a)+vec3(1.e-6));
      p+=seite*uv.x*stil.x;
      lampe=vec4(stil.yzw,-p.z);
      ko=uv;
      gl_Position=projectionMatrix*vec4(p,1.);
    }`,fragmentShader:`
    uniform vec3 warm,kalt;
    uniform float takt,pegel;
    varying vec4 lampe;
    varying vec2 ko;
    void main(){
      float d=abs(ko.x),w=max(.026,.55*fwidth(ko.x));
      float kern=(1.-smoothstep(.067-w,.067+w,d))*min(1.,.10/w);
      float lauf=.5+.5*cos(6.283185*(lampe.y+.26*ko.y-takt*.25));
      float reihe=ko.y*lampe.z;
      float raster=1.-.63*(1.-smoothstep(.0,.085,abs(fract(reihe)-.5)))*(1.-smoothstep(.06,.44,fwidth(reihe)));
      vec3 farbe=mix(kalt,warm,lampe.x);
      vec3 led=(farbe+vec3(.16,.11,.07))*kern*raster*4.6;
      vec3 hof=farbe*exp2(-d*6.8)*.29*(1.-d);
      gl_FragColor=vec4((led+hof)*pegel*(.24+lauf*lauf*.86)*smoothstep(.4,1.7,lampe.w),1.);
    }`}),r=o=>{let l=[],c=[],h=[],f=[],u=[];o((m,g,M,D,C,I=1)=>{let w=l.length/3;for(let p=0;p<4;p++)l.push(...m),c.push(...g),h.push(p%2?1:-1,p>>1),f.push(M,D,C,I);u.push(w,w+1,w+2,w+1,w+3,w+2)});let v=new Sn;for(let[m,g,M]of[["position",l,3],["ende",c,3],["uv",h,2],["stil",f,4]])v.setAttribute(m,new sn(g,M));v.setIndex(u);let b=new Mt(v,n);return b.frustumCulled=!1,b.visible=!1,b.renderOrder=2,i.add(b),b},s={u:r(o=>{for(let l=0;l<11;l++)for(let c of[-1,1]){let h=1.6-l*2.45,f=c>0?1:0;o([c*3.29,.18,h],[c*3.29,2.47,h],.18,f,l*.17,16),o([c*3.29,2.47,h],[c*2.78,2.86,h],.18,f,l*.17+.26),o([c*2.78,2.86,h],[c*.54,2.86,h],.16,f,l*.17+.52,18),o([c*3.24,.06,h],[c*3.24,.06,h-2.31],.16,1-f,l*.17)}}),p:r(o=>{for(let l=0;l<12;l++){let c=3.8-l*1.62;o([-3.12,.038,c],[-3.12,.038,c-1.48],.14,1,l*.09,10),o([3.2,.038,c],[3.2,.038,c-1.48],.14,0,l*.09,10);for(let h of[-1,1])o([h*2.75,4.03,c],[h*2.75,4.03,c-1.36],.25,h>0?0:1,l*.16)}}),v:r(o=>{for(let l=0;l<23;l++){let c=(l-11)*.67,h=1.45+2.25*Math.abs(Math.sin(l*.48))+.85*Math.cos(l*2.3),f=-12.42+.025*c*c;Math.abs(c)<1.5||(o([c,.08,f],[c,h,f],.37,c<0?1:0,Math.abs(l-11)*.083,Math.ceil(6*h)),o([c+.14,.08,f],[c+.14,h*.63,f],.134,c<0?0:1,l*.07,9))}for(let l of[-1,1])for(let c=0;c<7;c++){let h=-9.9+c*1.4;o([l*7.08,.04,h],[l*7.08,.04,h+1.26],.32,l>0?1:0,c*.13,8)}})},a=new Mt(new tn(6.94,5.14),new Yt({uniforms:t,vertexShader:`
      varying vec2 uv0;
      void main(){
        uv0=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 uv0;
      uniform float takt,pegel;
      uniform vec3 warm,kalt;
      float gipfel(float x){
        return .21+.24*abs(sin(4.3*x+.3))+.072*sin(19.*x)
             +.04*abs(sin(57.*x))+.016*sin(110.*x+.4);
      }
      void main(){
        vec2 uv=uv0, pixel=uv*vec2(212.,156.);
        float fokus=1.-smoothstep(.19,1.04,max(fwidth(pixel.x),fwidth(pixel.y)));
        vec2 p=mix(uv,(floor(pixel)+.5)/vec2(212.,156.),fokus);
        float x=p.x+.032*sin(takt*.14);
        float horizon=gipfel(x);
        float puls=.5+.5*cos(takt*3.14159);
        float sonne=length((p-vec2(.5+.14*sin(takt*.105),.55+.04*sin(takt*.13)))*vec2(1.35,1.));
        vec3 himmel=mix(kalt*.39,vec3(.003,.008,.021),smoothstep(.29,1.05,p.y));
        vec3 schein=mix(vec3(1.,.31,.045),warm,.61);
        himmel+=schein*(.31+.14*puls)*exp(-6.*max(0.,sonne-.19));
        float band=smoothstep(.0,.05,abs(fract(p.y*22.-takt*.05)-.5));
        himmel+=mix(schein,vec3(1.,.70,.4),.5*p.y)*1.96*(1.-smoothstep(.201,.208,sonne))*band;
        float tal=p.y-horizon;
        vec3 stein=kalt*(.036+.19*exp(-abs(tal)*12.));
        vec3 bild=mix(stein,himmel,smoothstep(-.004,.006,tal));
        bild+=vec3(.76,.9,1.)*exp(-110.*abs(tal))*.75;
        float grat=gipfel(x*1.44+.26+.025*sin(takt*.19))*.69;
        bild=mix(.03*warm+vec3(.007,.003,.011),bild,smoothstep(grat-.003,grat+.004,p.y));
        bild+=warm*.65*exp(-90.*abs(p.y-grat));
        vec2 punkt=fract(pixel)-.5;
        float raster=1.-smoothstep(.31,.49,length(punkt));
        float fugen=min(abs(fract(uv.x*8.)-.5),abs(fract(uv.y*6.)-.5));
        bild*=mix(1.,.12+1.62*raster,fokus)*mix(.72,1.,smoothstep(.0,.019,fugen));
        gl_FragColor=vec4(bild*pegel+vec3(.005,.007,.013),1.);
      }`}));return a.position.set(0,2.61,-13.32),a.visible=!1,i.add(a),(o,l,c)=>{a.visible=o.s==="v";for(let[h,f]of Object.entries(s))f.visible=h===o.s;t.takt.value=l,t.pegel.value=(o.s==="v"?1.22:.63)*c;for(let[h,f]of[[1,t.warm.value],[2,t.kalt.value]])f.copy(e[h]),f.multiplyScalar(1/Math.max(1,f.r,f.g,f.b))}}var gi=Uint8Array,Bs=Uint16Array,g1=Int32Array,Dd=new gi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Fd=new gi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),v1=new gi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Nd=function(i,e){for(var t=new Bs(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new g1(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},Ud=Nd(Dd,2),zd=Ud.b,x1=Ud.r;zd[28]=258,x1[258]=28;var Od=Nd(Fd,0),_1=Od.b,UM=Od.r,Kh=new Bs(32768);for(Jt=0;Jt<32768;++Jt)_r=(Jt&43690)>>1|(Jt&21845)<<1,_r=(_r&52428)>>2|(_r&13107)<<2,_r=(_r&61680)>>4|(_r&3855)<<4,Kh[Jt]=((_r&65280)>>8|(_r&255)<<8)>>1;var _r,Jt,Ba=(function(i,e,t){for(var n=i.length,r=0,s=new Bs(e);r<n;++r)i[r]&&++s[i[r]-1];var a=new Bs(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new Bs(1<<e);var l=15-e;for(r=0;r<n;++r)if(i[r])for(var c=r<<4|i[r],h=e-i[r],f=a[i[r]-1]++<<h,u=f|(1<<h)-1;f<=u;++f)o[Kh[f]>>l]=c}else for(o=new Bs(n),r=0;r<n;++r)i[r]&&(o[r]=Kh[a[i[r]-1]++]>>15-i[r]);return o}),ka=new gi(288);for(Jt=0;Jt<144;++Jt)ka[Jt]=8;var Jt;for(Jt=144;Jt<256;++Jt)ka[Jt]=9;var Jt;for(Jt=256;Jt<280;++Jt)ka[Jt]=7;var Jt;for(Jt=280;Jt<288;++Jt)ka[Jt]=8;var Jt,Bd=new gi(32);for(Jt=0;Jt<32;++Jt)Bd[Jt]=5;var Jt;var y1=Ba(ka,9,1);var b1=Ba(Bd,5,1),Zh=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},ki=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Jh=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},M1=function(i){return(i+7)/8|0},S1=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new gi(i.subarray(e,t))};var w1=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Vi=function(i,e,t){var n=new Error(e||w1[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Vi),!t)throw n;return n},T1=function(i,e,t,n){var r=i.length,s=n?n.length:0,a=r*8,o=!t,l=e.i,c=o||l!=2,h=e.f||0,f=e.p||0,u=e.b||0,d=e.l,v=e.d,b=e.m,m=e.n;if(!r||h&&!d)return o?new gi(0):t.subarray(0,e.b||0);o&&(t=new gi(r*3));var g=function(qe){var _t=t.length;if(qe>_t){var Lt=new gi(Math.max(_t*2,qe));Lt.set(t),t=Lt}};do{if(!d){h=ki(i,f,1);var M=ki(i,f+1,3);if(f+=3,M)if(M==1)d=y1,v=b1,b=9,m=5;else if(M==2){var w=ki(i,f,31)+257,p=ki(i,f+10,15)+4,S=w+ki(i,f+5,31)+1;f+=14;for(var O=new gi(S),P=new gi(19),q=0;q<p;++q)P[v1[q]]=ki(i,f+q*3,7);f+=p*3;for(var K=Zh(P),B=(1<<K)-1,Z=Ba(P,K,1),q=0;q<S;){var te=Z[ki(i,f,B)];f+=te&15;var D=te>>4;if(D<16)O[q++]=D;else{var he=0,H=0;for(D==16?(H=3+ki(i,f,3),f+=2,he=O[q-1]):D==17?(H=3+ki(i,f,7),f+=3):D==18&&(H=11+ki(i,f,127),f+=7);H--;)O[q++]=he}}var re=O.subarray(0,w),$=O.subarray(w);b=Zh(re),m=Zh($),d=Ba(re,b,1),v=Ba($,m,1)}else Vi(1);else{var D=M1(f)+4,C=i[D-4]|i[D-3]<<8,I=D+C;if(I>r){l&&Vi(0);break}c&&g(u+C),t.set(i.subarray(D,Math.min(I,D+t.length-u)),u),e.b=u+=C,e.p=f=I*8,e.f=h;continue}if(f>a){l&&Vi(0);break}}c&&g(u+131072);for(var ie=(1<<b)-1,we=(1<<m)-1,me=f;;me=f){var he=d[Jh(i,f)&ie],Je=he>>4;if(f+=he&15,f>a){l&&Vi(0);break}if(he||Vi(2),Je<256)t[u++]=Je;else if(Je==256){me=f,d=null;break}else{var oe=Je-254;if(Je>264){var q=Je-257,Ae=Dd[q];oe=ki(i,f,(1<<Ae)-1)+zd[q],f+=Ae}var Ue=v[Jh(i,f)&we],Y=Ue>>4;Ue||Vi(3),f+=Ue&15;var $=_1[Y];if(Y>3){var Ae=Fd[Y];$+=Jh(i,f)&(1<<Ae)-1,f+=Ae}if(f>a){l&&Vi(0);break}c&&g(u+131072);var be=u+oe;if(u<$){var ke=s-$,qt=Math.min($,be);for(ke+u<0&&Vi(3);u<qt;++u)t[u]=n[ke+u]}for(;u<be;++u)t[u]=t[u-$]}}e.l=d,e.p=me,e.b=u,e.f=h,d&&(h=1,e.m=b,e.d=v,e.n=m)}while(!h&&(c||u<t.length));return u!=t.length&&o?S1(t,0,u):t.subarray(0,u)};var A1=new gi(0);var E1=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&Vi(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},R1=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function Va(i,e){var t=E1(i),n=i.length-t-8,r=R1(i);return(n<0||r>n*1032)&&Vi(6,"invalid gzip data"),T1(i.subarray(t,-8),{i:2},e&&e.out||new gi(r),e&&e.dictionary)}var C1=typeof TextDecoder<"u"&&new TextDecoder,I1=0;try{C1.decode(A1,{stream:!0}),I1=1}catch{}var P1=1/4096,an=null,Vd=null,es=null,$h=null,Bt={};async function Gd(i,e,t){let n=async(r,s)=>{let a=await fetch(i+r);if(!a.ok)throw new Error(r);let o=s?await a.arrayBuffer():await a.json();if(s&&r.endsWith(".gz")){let l=t(new Uint8Array(o));o=l.buffer.slice(l.byteOffset,l.byteOffset+l.byteLength)}return e?.(r),o};[an,Vd,es,$h]=await Promise.all([n("teile.json"),n(t?"teile.bin.gz":"teile.bin",1),n("clips.json"),n(t?"clips.bin.gz":"clips.bin",1)]),an.knochen.forEach((r,s)=>Bt[r]=s);{let[r,s]=await Promise.all([n("frau.json"),n(t?"frau.bin.gz":"frau.bin",1)]);for(let c in r.teile)an.teile[c]={...r.teile[c],D:s};let a=(c,h,f)=>Math.hypot(...[0,1,2].map(u=>c[Bt[h]][u]-c[Bt[f]][u])),o=c=>a(c,"LeftUpLeg","LeftLeg")+a(c,"LeftLeg","LeftFoot"),l=o(r.gelenk)/o(an.gelenk);an.frau={gelenk:r.gelenk,ende:r.ende,schritt:l,hub:r.gelenk[Bt.LeftToeBase][1]-an.gelenk[Bt.LeftToeBase][1]*l}}for(let r of Object.values(es.c))r.Q=new Int16Array($h,r.q,r.n*es.k.length*4),r.X=new Int16Array($h,r.x,r.n*3),r.d=(r.n-1)/es.fps}var kd=i=>(e,t,n)=>new e(i.D||Vd,t,n),Gi={sh:{value:Array.from({length:9},()=>new U)},spiegel:{value:1},nass:{value:0},zeit:{value:0}},L1=`uniform float zeit;attribute vec4 fa;attribute vec4 pa;attribute vec2 uw;varying vec3 vR;varying vec4 vFa;flat varying vec4 vPa;varying vec2 vUw;varying float vAo;varying vec3 vNr;
#ifdef PELZ
attribute vec4 pz;attribute vec4 pd;varying vec2 vPz;
#endif
`,D1=`varying vec3 vR;varying vec4 vFa;flat varying vec4 vPa;varying vec2 vUw;varying float vAo;varying vec3 vNr;uniform vec3 pal[8];uniform sampler2D hautT;uniform sampler2D druckT;uniform vec2 druck;uniform vec3 auge;uniform vec2 blick;uniform float zeit;uniform vec3 sh[9];uniform float hautD;uniform vec3 iris;uniform float gold;uniform vec3 lampe;uniform vec3 lampF;uniform float eis;vec3 gId=vec3(0.);float gNah=0.;float gSt=0.;float gBu=0.;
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
`;function F1(i,e,t){Object.assign(i.uniforms,e),i.vertexShader=(t?`#define PELZ
`:"")+L1+i.vertexShader.replace("#include <begin_vertex>",`vR=position;vec3 transformed=vec3(position);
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
vFa=fa;vPa=pa;vUw=uw*`+P1.toFixed(9)+";vAo=pa.z/255.;"),i.fragmentShader=(t?`#define PELZ
`:"")+D1+i.fragmentShader.replace("#include <color_fragment>",`
  float borte=0.;float typ=vPa.x;int zone=int(vPa.y+.5);vec3 gr=zone==0?vec3(1.):pal[zone];vec3 tf=vFa.rgb*gr;float feucht=0.;float haarA=1.;float aoF=vAo;float px=length(fwidth(vR));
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
    tf*=mix(vec3(1.),vec3(.72,.64,.63),lid);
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
    float glanz=length((q-vec2(-.14,.11))*vec2(.87,1.2));
    gSt=(1.-smoothstep(.055,.113+w,glanz))*(1.-smoothstep(.002,.007,px));
  }
  else if(typ>8.5&&typ<9.5){tf=mix(tf,vec3(1.,.70,.22),gold*step(.0,vR.z));if(gold>.5){vec3 q=vR*760.;gId=vec3(h1(floor(q)),h1(floor(q)+3.7),h1(floor(q)+9.1))-.5;gNah=.9;gSt=step(.35,h1(floor(q)+1.3))*(1.-smoothstep(.001,.005,px));tf=mix(tf,vec3(.92,.95,1.),gSt*.55);}}
  // Auf dem unverformten Schnittmuster bleiben Borten und Eins\xE4tze beim Tanz fest.

  if(druck.y>.5 && (zone==1||zone==3||zone==4)){
    float x=abs(vR.x), y=vR.y, aa=clamp(px,.001,.018);
    vec3 navy=vec3(.008,.032,.096), goldrand=vec3(1.,.60,.115);
    float panel;
    vec3 farbe;
    if(druck.y<1.5){
      panel=max(x-.121, .19+.76*x-y);
      farbe=vec3(.013,.235,.52);
    }else if(druck.y<2.5){
      panel=abs(y+.92*vR.x-.08)-.118;
      farbe=vec3(.83,.013,.235);
    }else{
      panel=.046-abs(x-.13-.032*cos(y*17.));
      farbe=mix(vec3(.033,.55,.61),vec3(.36,.064,.68),smoothstep(-.4,.39,y));
    }
    if(zone==4)panel=.105-x;
    if(zone==3)panel=abs(y+.57)-.035;
    float rand=min(abs(panel),abs(abs(y-.028)-.031));
    borte=1.-smoothstep(.006,.009+aa,rand);
    float stoff=smoothstep(-aa,aa,panel);
    tf=mix(navy,farbe,stoff);
    float naht=1.-smoothstep(.002,.004+aa,abs(rand-.018));
    tf=mix(tf,goldrand,max(borte,naht*.65));
    float stein=1.-smoothstep(.003,.006+aa,length(mod(vR.xy,.033)-.0165));
    tf+=stein*stoff*.26*(1.-smoothstep(.004,.013,px));
  }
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
`).replace("#include <metalnessmap_fragment>","float metalnessFactor=typ>9.5&&typ<10.5?1.:typ>8.5&&typ<9.5?gold*.95:typ>20.5&&typ<21.5?.88:typ>21.5&&typ<22.5?.96:0.;if(typ>17.5&&typ<18.5){roughnessFactor=.24;metalnessFactor=.55;}metalnessFactor=mix(metalnessFactor,.77,borte);roughnessFactor=mix(roughnessFactor,.23,borte);").replace("#include <emissivemap_fragment>","if(typ>7.5&&typ<8.5)totalEmissiveRadiance+=vec3(1.5,1.6,1.85)*gSt;else if(typ>15.5&&typ<16.5)totalEmissiveRadiance+=tf*lampe.z*2.5;else if(typ>16.5&&typ<17.5)totalEmissiveRadiance+=lampF;else if(typ>18.5&&typ<19.5)totalEmissiveRadiance+=tf*lampe.x;else if(typ>19.5&&typ<20.5)totalEmissiveRadiance+=tf*lampe.y;else if(typ>24.5&&typ<25.5)totalEmissiveRadiance+=tf*.10;").replace("#include <normal_fragment_maps>",`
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
    // Weicher Aufheller nahe der Kamera. Streulicht f\xE4llt seitlich warm aus.
    float weich=smoothstep(-.25,.88,dot(normal,normalize(vec3(.38,.28,.92))));
    reflectedLight.indirectDiffuse+=material.diffuseColor*ao*(vec3(.115,.126,.163)*weich+vec3(.17,.052,.022)*rand);
    reflectedLight.directDiffuse*=vec3(.97,.968,.97);
    reflectedLight.directSpecular*=.68+.38*feucht;
    reflectedLight.indirectSpecular*=.62+.48*feucht;}
  else if(typ>.5&&typ<3.5||typ>5.5&&typ<6.5){reflectedLight.indirectDiffuse+=e*rand*.10*ao*(.3+tf);}
#ifndef PELZ
  else if(typ>20.5&&typ<22.5){float fl=dot(geometryViewDir,normalize(gId+1e-3))*9.+gId.x*31.+zeit*.55;float bl=pow(max(0.,sin(fl*6.2831)),typ<21.5?70.:46.)*step(.35,gId.z+.5);reflectedLight.directSpecular+=(typ<21.5?tf*3.+1.2:vec3(2.4))*bl*(typ<21.5?1.:max(gSt,1.-gNah))*(e*.8+vec3(.18));reflectedLight.indirectDiffuse+=e*tf*.19*ao;}
  else if(typ>22.5&&typ<24.5){float k=typ<23.5?1.:gBu;reflectedLight.indirectDiffuse+=e*tf*.16*k;reflectedLight.directDiffuse+=reflectedLight.directDiffuse*vec3(.12,.05,.0)*k;}
#endif
}
`)}var N1=new Set;function iu(i,e){let t=new Bi({roughness:.8,metalness:0,envMapIntensity:1,side:Qi,specularIntensity:.8});e&&(t.transparent=!0,t.depthWrite=!1,t.polygonOffset=!0,t.polygonOffsetFactor=-1,t.polygonOffsetUnits=-2);let n={blick:{value:new je},pal:{value:i.pal},hautT:{value:i.haut},druckT:{value:i.druckT},druck:{value:new je(i.druck??-1,0)},auge:{value:i.auge||new U(.029,.8225,.13)},zeit:Gi.zeit,sh:Gi.sh,hautD:{value:0},iris:{value:i.iris||new Be(.12,.055,.02)},gold:{value:i.gold||0},eis:{value:i.eis??1},lampe:{value:i.lampe||new U(6,3,1)},lampF:{value:i.lampF||new Be(8,7.6,7)}};return t.onBeforeCompile=r=>F1(r,n,e),t.customProgramCacheKey=()=>e?"pelz":"stoff",t.userData.u=n,N1.add(t),t}function U1(i,e={}){let t=0,n=0;for(let g of i)t+=an.teile[g].n,n+=an.teile[g].f;let r=new Float32Array(t*3),s=new Int8Array(t*4),a=new Uint8Array(t*4),o=new Uint8Array(t*4),l=new Uint8Array(t*4),c=new Uint8Array(t*4),h=new Int16Array(t*2),f=t>65535?new Uint32Array(n*3):new Uint16Array(n*3),u=0,d=0,v=e.pelz&&new Int16Array(t*4),b=e.pelz&&new Uint8Array(t*4);for(let g of i){let M=an.teile[g],D=kd(M);{let I=D(Int16Array,M.p,M.n*4);for(let w=0;w<M.n;w++)for(let p=0;p<3;p++)r[(u+w)*3+p]=I[w*4+p]*M.s}if(s.set(D(Int8Array,M.nr,M.n*4),u*4),a.set(D(Uint8Array,M.bi,M.n*4),u*4),o.set(D(Uint8Array,M.bg,M.n*4),u*4),l.set(D(Uint8Array,M.fa,M.n*4),u*4),c.set(D(Uint8Array,M.pa,M.n*4),u*4),h.set(D(Int16Array,M.uv,M.n*2),u*2),v&&(v.set(D(Int16Array,M.pz,M.n*4),u*4),b.set(D(Uint8Array,M.pd,M.n*4),u*4)),g.startsWith("kappe_"))for(let I=3*u;I<3*(u+M.n);I+=3){let w=Fs.smoothstep(r[I+2],.055,.19);r[I+1]+=.007+.022*w,g!=="kappe_f"&&(r[I]*=1.05,r[I+2]=.05+1.095*(r[I+2]-.05))}if(/^(kette_|panzer_)/.test(g))for(let I=3*u;I<3*(u+M.n);I+=3){let w=Fs.smoothstep(r[I+2],.015,.105);r[I+2]+=w*(g.startsWith("panzer")?.017:.013);let p=Fs.smoothstep(r[I+1],.6,.655);r[I+2]+=.027*p*Fs.smoothstep(r[I+2],0,.062),r[I]*=1.045+p*.06}let C=M.n<65536?D(Uint16Array,M.i,M.f*3):D(Uint32Array,M.i,M.f*3);for(let I=0;I<C.length;I++)f[d+I]=C[I]+u;u+=M.n,d+=C.length}let m=new Sn;if(m.setAttribute("position",new Pt(r,3)),m.setAttribute("normal",new Pt(s,4,!0)),m.setAttribute("skinIndex",new Pt(a,4)),m.setAttribute("skinWeight",new Pt(o,4,!0)),m.setAttribute("fa",new Pt(l,4,!0)),m.setAttribute("pa",new Pt(c,4)),m.setAttribute("uw",new Pt(h,2)),m.setIndex(new Pt(f,1)),v){let g=new Float32Array(t*4);for(let M=0;M<t*4;M++)g[M]=M%4===3?v[M]/32767:v[M]/32767*.06;m.setAttribute("pz",new Pt(g,4)),m.setAttribute("pd",new Pt(b,4,!0))}if(e.morph){let g=[],M=[];for(let D=0;D<6;D++){let C=new Float32Array(t*3),I=new Float32Array(t*3),w=0;for(let p of i){let S=an.teile[p],O=kd(S);if(S.mo){let[P,q]=Object.values(S.mo)[D],K=O(Int16Array,P,S.n*4),B=O(Int8Array,q,S.n*4);for(let Z=0;Z<S.n;Z++)for(let te=0;te<3;te++)C[(w+Z)*3+te]=K[Z*4+te]/32767*.06,I[(w+Z)*3+te]=B[Z*4+te]/127}w+=S.n}g.push(new Pt(C,3)),M.push(new Pt(I,3))}m.morphAttributes.position=g,m.morphAttributes.normal=M,m.morphTargetsRelative=!0}return m.boundingSphere=new Qn(new U(0,.05,0),1.3),m}var jh=new Map,Ga=(i,e)=>{let t=i.join()+JSON.stringify(e||0);return jh.has(t)||jh.set(t,U1(i,e)),jh.get(t)};function z1(i=an.gelenk){let e=an.knochen.map((t,n)=>{let r=new Rs;r.name=t;let s=an.eltern[n],a=i[n],o=s<0?[0,0,0]:i[s];return r.position.set(a[0]-o[0],a[1]-o[1],a[2]-o[2]),r});return e.forEach((t,n)=>{let r=an.eltern[n];r>=0&&e[r].add(t)}),e}var Qh=new Map;function ns(i){let e=new ui,t=i.frau?an.frau.gelenk:an.gelenk,n=z1(t);e.add(n[0]),n[0].updateMatrixWorld(!0),Qh.has(t)||Qh.set(t,n.map(d=>d.matrixWorld.clone().invert()));let r=Qh.get(t),s=new va(n,r),a=iu(i),o=[],l=(d,v,b=!0)=>{let m=new ga(d,v);return m.bindMode="attached",m.bind(s,new ot),m.frustumCulled=!1,m.castShadow=b,m.receiveShadow=!0,e.add(m),o.push(m),m},c=null,h=[],f=d=>an.teile[d+"_g"]?d+"_g":d;i.morph&&(c=l(Ga(["kopf_"+i.kopf],{morph:1}),a,!1),c.morphTargetInfluences=[0,0,0,0,0,0],h=[c,l(Ga(i.teile),a,!1)]);let u=l(Ga([f("kopf_"+i.kopf),...i.teile.map(f)]),a);if(i.pelze?.length){let d=iu(i,1),v=l(Ga(i.pelze,{pelz:1,morph:i.morph}),d,!1);c&&(v.morphTargetInfluences=c.morphTargetInfluences)}return e.scale.setScalar(i.groesse||1),{g:e,b:n,INV:r,nah:h,fern:u,schritt:i.frau?an.frau.schritt:1,hub:i.frau?an.frau.hub:0,kopf:c,sk:s,netze:o,mat:a,o:i,KI:Bt,basis:n.map(d=>d.position.clone())}}function Hd(i,e={}){let t=e.mat||iu({pal:e.pal||Array.from({length:8},()=>new Be(1,1,1)),haut:e.haut,druckT:e.druckT,druck:-1,...e});e.lack&&(t.clearcoat=1,t.clearcoatRoughness=.03);let n=new Mt(Ga([i]),t);return n.castShadow=n.receiveShadow=!0,n}var ts=new hn,Kl=new hn,Qr=new U;function Wd(i,e,t,n=1,r=!0){let s=es.c[e],a=es.k.length,o=t*es.fps;o=(o%(s.n-1)+(s.n-1))%(s.n-1);let l=Math.floor(o),c=o-l;for(let d=0;d<a;d++){let v=(l*a+d)*4,b=((l+1)*a+d)*4;ts.set(s.Q[v],s.Q[v+1],s.Q[v+2],s.Q[v+3]).normalize(),Kl.set(s.Q[b],s.Q[b+1],s.Q[b+2],s.Q[b+3]).normalize(),ts.slerp(Kl,c);let m=i.b[d].quaternion;n>=1?m.copy(ts):m.slerp(ts,n)}let h=s.X,f=8/32767;Qr.set((h[l*3]*(1-c)+h[l*3+3]*c)*f,(h[l*3+1]*(1-c)+h[l*3+4]*c)*f,(h[l*3+2]*(1-c)+h[l*3+5]*c)*f),r||(Qr.x=Qr.z=0),Qr.multiplyScalar(i.schritt),Qr.y+=i.hub;let u=i.b[0].position;return n>=1?u.copy(Qr):u.lerp(Qr,n),s.d}var eu={};function qd(i,e){if(!eu[i]){let t=new U(...an.gelenk[Bt[i==="L"?"LeftHand":"RightHand"]]),n=o=>new U(...an.gelenk[Bt[o+"."+i]]).sub(t),r=n("finger3-3").normalize(),s=n("finger1-3").multiplyScalar(i==="L"?-1:1),a=new U().crossVectors(s,r).normalize();eu[i]=new hn().setFromRotationMatrix(new ot().makeBasis(s.crossVectors(r,a),r,a)).invert()}return e.multiply(eu[i])}var Xd={faust:[.75,1,1,1,1],offen:[.05,.06,.06,.08,.1],locker:[.3,.35,.42,.5,.55],zeig:[.7,.02,1,1,1],hoernli:[.8,.03,1,1,.03],drei:[.9,.03,.03,.03,1],peace:[.9,.03,.03,1,1],griff:[.55,.72,.75,.78,.8],shaka:[0,1,1,1,.02],daumen:[-.15,1,1,1,1],latte:[.35,.55,.58,.6,.65]},OM=Object.keys(Xd),tu={};function O1(i){if(tu[i])return tu[i];let e=l=>new U(...an.gelenk[Bt[l]]),t=l=>new U(...an.ende[Bt[l]]),n=e(i==="L"?"LeftHand":"RightHand"),r=e("finger2-1."+i).sub(n),s=e("finger5-1."+i).sub(n),a=new U().crossVectors(r,s).normalize();i==="L"&&a.negate();let o={};for(let l=1;l<6;l++)for(let c=1;c<4;c++){let h="finger"+l+"-"+c+"."+i,f=t(h).sub(e(h)).normalize(),u=new U().crossVectors(f,a).normalize();if(l===1){let d=r.clone().add(s).normalize();u.crossVectors(f,d.clone().addScaledVector(a,-.35)).normalize().negate()}o[l+"-"+c]=u}return tu[i]=o}function Cn(i,e,t,n=1){let r=typeof t=="string"?Xd[t]:t,s=O1(e);for(let a=1;a<6;a++)for(let o=1;o<4;o++){let l=i.b[Bt["finger"+a+"-"+o+"."+e]],c=r[a-1]*(a===1?[.5,.7,.8][o-1]:[1.35,1.75,1.15][o-1]);ts.setFromAxisAngle(s[a+"-"+o],-c),a>1&&o===1&&(t==="peace"||t==="offen"||t==="drei")&&(Kl.setFromAxisAngle(new U(0,e==="L"?1:-1,0),(3-a)*.08),ts.premultiply(Kl)),l.quaternion.slerp(ts,n)}}var nu={},BM=new U;function Fr(i,e,t=new U){if(!nu[e]){let r=c=>new U(...an.gelenk[Bt[c]]),s=r(e==="L"?"LeftHand":"RightHand"),a=r("finger2-1."+e).sub(s),o=r("finger5-1."+e).sub(s),l=new U().crossVectors(a,o).normalize();e==="L"&&l.negate(),nu[e]=a.add(o).multiplyScalar(.5*.92).addScaledVector(l,-.03)}let n=i.b[Bt[e==="L"?"LeftHand":"RightHand"]];return n.updateWorldMatrix(!0,!1),t.copy(nu[e]).applyMatrix4(n.matrixWorld)}var ru={value:[new Be,new Be,new Be]},su={value:Array.from({length:4},()=>new xt)},ir={bild:{value:null},an:{value:0},groesse:{value:new je(1,1)}},$l={value:Array.from({length:14},()=>new xt(0,0,0,0))},au={value:new xt(.02,.025,.04,.018)},jl={value:0},ks={value:1};function Zd(i=512){let e=a=>{let o=new Float32Array(a*a);for(let l=0;l<a*a;l++)o[l]=Math.random();return(l,c)=>{l*=a,c*=a;let h=Math.floor(l),f=Math.floor(c),u=l-h,d=c-f;u=u*u*(3-2*u),d=d*d*(3-2*d);let v=(b,m)=>o[(b%a+a)%a+(m%a+a)%a*a];return(v(h,f)*(1-u)+v(h+1,f)*u)*(1-d)+(v(h,f+1)*(1-u)+v(h+1,f+1)*u)*d}},t=[4,8,16,32,64,128,256].map(e),n=new Uint8Array(i*i*4),r=(a,o,l,c)=>{let h=0,f=0;for(let u=l;u<c;u++){let d=.55**(u-l);h+=t[u](a,o)*d,f+=d}return h/f};for(let a=0;a<i;a++)for(let o=0;o<i;o++){let l=o/i,c=a/i,h=(a*i+o)*4;n[h]=255*r(l,c,4,7),n[h+1]=255*r(l,c,2,6);let f=Math.abs(r(l+.02*t[4](l,c),c,1,5)-.5)*2;n[h+2]=255*Math.min(1,f*7),n[h+3]=255*r(l,c,0,3)}let s=new fi(n,i,i);return s.wrapS=s.wrapT=Ms,s.magFilter=pn,s.minFilter=pi,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s}async function B1(i,e,t){let n=document.createElement("canvas");n.width=n.height=t;let r=n.getContext("2d",{willReadFrequently:!0}),s=new Uint8Array(t*t*4);for(let o=0;o<3;o++){let l=await createImageBitmap(await(await fetch(i+"licht_"+e+o+".webp")).blob());r.drawImage(l,0,0,t,t),l.close();let c=r.getImageData(0,0,t,t).data;for(let h=0;h<t;h++){let f=(t-1-h)*t*4,u=h*t*4;for(let d=0;d<t;d++)s[u+d*4+o]=c[f+d*4]}}let a=new fi(s,t,t);return a.magFilter=pn,a.minFilter=pi,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a}var k1="attribute vec2 au;attribute vec2 al;attribute vec4 ac;attribute vec2 am;varying vec2 vAu;varying vec2 vAl;varying vec4 vAc;flat varying vec2 vAm;varying vec3 vW;varying vec3 vWn;",V1=`varying vec2 vAu;varying vec2 vAl;varying vec4 vAc;flat varying vec2 vAm;varying vec3 vW;varying vec3 vWn;uniform sampler2D lk;uniform vec3 lkM;uniform vec3 gr[3];uniform sampler2D ra;uniform sampler2D at;uniform sampler2D sp;uniform float spAn;uniform vec2 spG;uniform vec4 fuss[14];uniform vec4 kegel[4];uniform vec4 dunst;uniform float zeit;uniform float led;uniform float naess;
vec4 R(vec2 p){return texture2D(ra,p);}
vec2 wuv(){vec3 a=abs(vWn);return a.y>.6?vW.xz:a.x>a.z?vec2(vW.z,vW.y):vW.xy;}
`;async function Jd(i,e,t,n){let{gunzipSync:r}=n,s=r(new Uint8Array(await(await fetch(i+"satz_"+e+".bin.gz")).arrayBuffer())).buffer,a=t[e],o=a.n,l=new Sn,c=new Int16Array(s,a.p,o*4),h=new Float32Array(o*3);for(let v=0;v<o;v++)for(let b=0;b<3;b++)h[v*3+b]=c[v*4+b]*a.s;l.setAttribute("position",new Pt(h,3)),l.setAttribute("normal",new Pt(new Int8Array(s,a.nr,o*4),4,!0)),l.setAttribute("au",new Pt(new Float32Array(s,a.u,o*2),2)),l.setAttribute("al",new Pt(new Uint16Array(s,a.l,o*2),2,!0)),l.setAttribute("ac",new Pt(new Uint8Array(s,a.c,o*4),4,!0)),l.setAttribute("am",new Pt(new Uint8Array(s,a.m,o*2),2)),l.setIndex(new Pt(new Uint32Array(s,a.i,a.f*3),1));let f=new ti({roughness:.8,metalness:0,envMapIntensity:.8}),u={lk:{value:await B1(i,e,n.N)},lkM:{value:new U(...a.M)},gr:ru,ra:{value:n.ra},at:{value:n.at},sp:ir.bild,spAn:ir.an,spG:ir.groesse,fuss:$l,kegel:su,dunst:au,zeit:jl,led:ks,naess:{value:n.naess??1}};f.onBeforeCompile=v=>{Object.assign(v.uniforms,u),v.vertexShader=k1+`
`+v.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vAu=au;vAl=al;vAc=ac;vAm=am;vW=(modelMatrix*vec4(transformed,1.)).xyz;vWn=normal;`),v.fragmentShader=V1+`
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
  if((M==1||M==9)&&vWn.y>.65){
    for(int j=0;j<4;j++){
      vec4 spot=kegel[j];
      vec2 delta=vW.xz-spot.xy;
      float d2=dot(delta,delta)*spot.z;
      vec3 licht=gr[1+(j%2)]*spot.w;
      E+=licht*(.62*exp(-d2*1.84)+.11*exp(-d2*.4));
    }
  }
  reflectedLight.directDiffuse*=sch;
  reflectedLight.directSpecular*=sch;
  reflectedLight.indirectDiffuse+=E*material.diffuseColor*sch;reflectedLight.indirectSpecular*=min(1.,dot(E,vec3(.5))+.05)*sch;
  if(spi>0.&&spAn>.5){vec2 s=gl_FragCoord.xy/spG;s.x=1.-s.x;vec2 vz=(vec2(r1.g,r1.r)-.5)*.018+(vec2(R(w*.9).g,R(w*.9+.5).g)-.5)*.012;float ra_=.48+ro*4.6;vec3 sb=textureLod(sp,s+vz*vec2(.6,1.6),ra_).rgb*.6+textureLod(sp,s+vz*vec2(.6,1.6)+vec2(0.,.012),ra_+1.).rgb*.4;float co=saturate(dot(geometryNormal,geometryViewDir));float fr=.035+.965*pow(1.-co,4.2);reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,vec3(0.),spi);totalEmissiveRadiance+=sb*fr*spi*sch*mix(.78,1.32,nass);}}`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
  {float de=length(vW-cameraPosition);float a=1.-exp(-de*dunst.w*(.7+.6*R(vW.xz*.03+zeit*.01).a));gl_FragColor.rgb=mix(gl_FragColor.rgb,dunst.rgb,a);}`)},f.customProgramCacheKey=()=>"satz",f.transparent=!1,f.polygonOffset=!1;let d=new Mt(l,f);return d.receiveShadow=!0,d.matrixAutoUpdate=!1,d.name=e,d}function Kd(i){function e(o,l,c,h,f,u,d,v=512){let b=document.createElement("canvas");b.width=v,b.height=Math.ceil(v*c/l),d(b.getContext("2d"),v,b.height);let m=new zi(b);m.colorSpace=Rn;let g=new Mt(new tn(l,c),new ji({map:m,alphaTest:.45}));return g.position.set(h,f,u),o.add(g),g}function t(o,l,c,h,f){o.fillStyle=h,o.fillRect(0,0,l,c),o.strokeStyle=f,o.lineWidth=2,o.strokeRect(4,4,l-8,c-8),o.textBaseline="middle",o.textAlign="center"}e(i.v,8.45,1.24,0,10.05,-13.53,(o,l,c)=>{let h=o.createLinearGradient(0,0,0,c);h.addColorStop(0,"#977042"),h.addColorStop(.42,"#ffeab0"),h.addColorStop(1,"#bf8338"),t(o,l,c,"#191923","#916539"),o.fillStyle=h,o.font="bold 76px serif";for(let[f,u]of[..."LUZERN"].entries())o.fillText(u,l/2+(f-2.5)*110,c*.55);for(let f of[90,l-90])o.beginPath(),o.arc(f,c/2,9,0,Math.PI*2),o.fill()},768),e(i.u,2.46,.41,0,2.49,-8.4,(o,l,c)=>{t(o,l,c,"#06132c","#748595"),o.fillStyle="#fefbdf",o.font="bold 34px sans-serif",o.fillText("\u2191   Gleise   1 \u2013 7",l*.35,c/2+2),o.fillStyle="#ffcf70",o.fillText("See  \u2192",l*.81,c/2+2),o.fillStyle="#8192ab",o.fillRect(l*.63,10,2,c-20)});let n=new ti({metalness:.36,roughness:.43,color:4215402});function r(o,l,c,h,f){let u=new Mt(new Ti(.033,f,.055),n);u.position.set(l,c,h),o.add(u)}r(i.u,-.91,2.805,-8.4,.25),r(i.u,.91,2.805,-8.4,.25),r(i.p,-1.48,3.93,-5.68,1.02);let s=e(i.p,.91,.91,-1.48,3.04,-5.68,(o,l)=>{let c=(h,f)=>{o.fillStyle=f,o.beginPath(),o.arc(0,0,h,0,2*Math.PI),o.fill()};o.translate(l/2,l/2),c(125,"#091021"),c(119,"#807f75"),c(113,"#f2e7c8");for(let h=0;h<60;h++)o.fillStyle="#122033",o.fillRect(-1.5,-105,3,h%5?7:17),o.rotate(Math.PI/30);o.font="bold 26px sans-serif",o.textAlign="center",o.textBaseline="middle";for(let h=1;h<=12;h++)o.fillText(h,72*Math.sin(h*Math.PI/6),-72*Math.cos(h*Math.PI/6));for(let[h,f]of[[-.86,54],[.85,85]])o.save(),o.rotate(h),o.fillRect(-4,-f,8,f+9),o.restore();c(8,"#122033")},256),a=new Mt(new tn(.009,.41).translate(0,.14,.004),new ji({color:9327402}));return s.add(a),o=>{a.rotation.z=-o*Math.PI/30}}function $d(i){let e=new Mt(new tn(3.8,6.8),new Yt({depthWrite:!1,transparent:!0,vertexShader:"varying vec2 st;void main(){st=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st;
      void main(){
        vec2 a=abs(st);
        float kern=length(max(a-vec2(.77,1.85),0.));
        vec2 d=vec2(a.x-.86,abs(st.y+.05)-1.47);
        float reifen=exp(-dot(d,d)*34.);
        float w=.70*(1.-smoothstep(.0,.85,kern))+.39*reifen;
        gl_FragColor=vec4(.002,.002,.007,min(w,.96));
      }`}));e.position.y=.008,e.rotation.x=-Math.PI/2,e.renderOrder=2,i.add(e)}var H1="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",ou=new Mt(new tn(2,2)),jd=new Wr,W1=new Is(-1,1,1,-1,0,1);jd.add(ou);ou.frustumCulled=!1;var Vs=(i,e,t={})=>new Yt({vertexShader:H1,fragmentShader:"varying vec2 u;"+i,uniforms:e,depthTest:!1,depthWrite:!1,defines:t}),Ql=class{constructor(e,t){this.r=e,this.o=t,this.w=this.h=0;let n={type:kn,minFilter:pn,magFilter:pn,depthBuffer:!1};this.haupt=new Mn(4,4,{type:kn,samples:t.msaa,depthBuffer:!0,depthTexture:new Oi(4,4,mi)}),this.halb=new Mn(4,4,n),this.halb2=new Mn(4,4,n),this.mips=Array.from({length:6},()=>new Mn(4,4,n)),this.hoch=Array.from({length:5},()=>new Mn(4,4,n)),this.st=[0,1].map(()=>new Mn(4,4,n)),this.mRunter=Vs("uniform sampler2D t;uniform vec2 p;uniform float s;void main(){vec3 c=vec3(0.);float g=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){float w=(i==0?2.:1.)*(j==0?2.:1.);vec3 q=min(texture2D(t,u+vec2(i,j)*p*1.2).rgb,vec3(60.));if(!(q.r+q.g+q.b>=0.))q=vec3(0.);if(s>0.){float l=max(q.r,max(q.g,q.b));q*=smoothstep(s,s*2.6,l);w/=1.+l*.25;}c+=q*w;g+=w;}gl_FragColor=vec4(c/g,1.);}",{t:{value:null},p:{value:new je},s:{value:0}}),this.mHoch=Vs("uniform sampler2D a;uniform sampler2D b;uniform vec2 p;void main(){vec3 c=vec3(0.);c+=texture2D(b,u+vec2(-1.,-1.)*p).rgb+texture2D(b,u+vec2(1.,-1.)*p).rgb+texture2D(b,u+vec2(-1.,1.)*p).rgb+texture2D(b,u+vec2(1.,1.)*p).rgb;c+=2.*(texture2D(b,u+vec2(0.,-1.)*p).rgb+texture2D(b,u+vec2(0.,1.)*p).rgb+texture2D(b,u+vec2(-1.,0.)*p).rgb+texture2D(b,u+vec2(1.,0.)*p).rgb)+4.*texture2D(b,u).rgb;gl_FragColor=vec4(texture2D(a,u).rgb*.55+c/16.,1.);}",{a:{value:null},b:{value:null},p:{value:new je}}),this.mStreif=Vs("uniform sampler2D t;uniform vec2 p;void main(){vec3 c=vec3(0.);float g=0.;for(int i=-9;i<=9;i++){float w=exp(-abs(float(i))*.22);vec3 q=texture2D(t,u+float(i)*p).rgb;c+=max(q-.6,0.)*w;g+=w;}gl_FragColor=vec4(c/g,1.);}",{t:{value:null},p:{value:new je}}),this.mCoc=Vs("uniform sampler2D t;uniform sampler2D d;uniform vec2 kam;uniform vec4 f;uniform vec2 p;float L(float z){float n=z*2.-1.;return 2.*kam.x*kam.y/(kam.y+kam.x-n*(kam.y-kam.x));}void main(){float z=L(texture2D(d,u).r);float dz=z-f.x;dz=sign(dz)*max(0.,abs(dz)-.10-.02*f.x);float c=dz/z*f.y;c=clamp(c,-f.w,f.z);vec3 q=vec3(0.);float g=0.;for(int i=0;i<4;i++){vec3 k=min(texture2D(t,u+(vec2(i&1,i>>1)-.5)*p).rgb,vec3(7.));if(!(k.r+k.g+k.b>=0.))k=vec3(0.);float w=1./(1.+max(k.r,max(k.g,k.b)));q+=k*w;g+=w;}gl_FragColor=vec4(q/g,c);}",{t:{value:null},d:{value:null},kam:{value:new je},f:{value:new xt},p:{value:new je}}),this.mDof=Vs("uniform sampler2D t;uniform vec2 a;uniform float zufall;void main(){vec4 m=texture2D(t,u);vec3 c=m.rgb;float g=1.;float r0=abs(m.a);float an=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5)*6.283*zufall;if(r0<.24){gl_FragColor=vec4(c,0.);return;}float mr=max(r0,.0);for(int i=0;i<4;i++){float q=1.5708*float(i);mr=max(mr,-texture2D(t,u+vec2(cos(q),sin(q))*a*5.).a);}for(int i=0;i<N;i++){float k=sqrt((float(i)+.5)/float(N))*mr;float q=float(i)*2.39996+an;vec4 s=texture2D(t,u+vec2(cos(q),sin(q))*a*k);float sr=s.a>m.a?min(abs(s.a),r0*1.6+.4):abs(s.a);float w=smoothstep(k-1.,k+.6,sr);c+=mix(c/g,s.rgb,w);g+=1.;}gl_FragColor=vec4(c/g,max(r0,mr*.0+r0));}",{t:{value:null},a:{value:new je},zufall:{value:1}},{N:t.dof||16}),this.mEnd=Vs(`uniform sampler2D t;uniform sampler2D bl;uniform sampler2D st;uniform sampler2D un;uniform sampler2D coc;uniform float dofAn;uniform float zeit;uniform float belich;uniform vec4 stil;uniform vec3 schatten;uniform vec3 lichter;uniform float balken;uniform float schwarz;uniform vec2 gr;uniform float weiss;uniform float ab;
float z(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 agx(vec3 v){const mat3 a=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);v=a*v;v=clamp(log2(max(v,vec3(1e-6))),-12.47393,4.026069);v=(v+12.47393)/16.5;vec3 x2=v*v,x4=x2*x2;v=15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232;float l=dot(v,vec3(.2126,.7152,.0722));v=pow(max(v,vec3(0.)),vec3(1.22));v=l+1.18*(v-l);const mat3 b=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);v=b*v;return pow(max(v,vec3(0.)),vec3(2.2));}
vec3 hol(vec2 q){vec3 c=texture2D(t,q).rgb;if(!(c.r+c.g+c.b>=0.))c=vec3(0.);if(dofAn>.5){vec4 b=texture2D(un,q);float k=smoothstep(.35,1.6,max(abs(texture2D(coc,q).a),b.a));c=mix(c,b.rgb,k);}return c;}
void main(){vec2 q=u;vec2 m=q-.5;vec2 mq=gr.x>gr.y?m*vec2(1.,gr.y/gr.x):m*vec2(.72,.66);float r2=dot(mq,mq);vec2 v=m*r2*ab*.02;vec3 c=hol(q);if(ab>0.){c.r=mix(c.r,hol(q+v).r,1.);c.b=hol(q-v).b;}
c+=texture2D(bl,q).rgb*stil.x;c+=texture2D(st,q).rgb*vec3(.35,.6,1.25)*stil.y;c*=belich;c*=1.-smoothstep(.10,.75,r2*1.9)*stil.z;// K\xFChler Schwarzpunkt, weiche Lichter und gezielte Farbs\xE4ttigung in den Mittelt\xF6nen.
float y=dot(c,vec3(.2126,.7152,.0722));
c*=mix(vec3(.77,.88,1.04),vec3(1.02,1.,.96),smoothstep(.01,.34,y));
c=agx(c);
c=max(vec3(0.),(c-.008)*1.044);
float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,stil.w);c+=schatten*(1.-smoothstep(0.,.42,l))*.10*smoothstep(-.02,.10,l);c*=mix(vec3(1.),lichter,smoothstep(.25,.9,l));c=mix(c,vec3(1.),weiss);c=pow(max(c,0.),vec3(1./2.2));float k=z(floor(gl_FragCoord.xy)+fract(zeit*7.13)*91.7)-.5;c+=k*.010*(1.-l*.6);float b=step(abs(q.y-.5),.5-balken);c*=b*(1.-schwarz);gl_FragColor=vec4(c,1.);}`,{t:{value:null},bl:{value:null},st:{value:null},un:{value:null},coc:{value:null},dofAn:{value:0},zeit:{value:0},belich:{value:1},stil:{value:new xt(.1,.5,.8,1.1)},schatten:{value:new Be(0,0,0)},lichter:{value:new Be(1,1,1)},balken:{value:0},schwarz:{value:0},gr:{value:new je(1,1)},weiss:{value:0},ab:{value:1}})}groesse(e,t){if(e===this.w&&t===this.h)return;this.w=e,this.h=t,this.haupt.setSize(e,t);let n=e>>1,r=t>>1;this.halb.setSize(n,r),this.halb2.setSize(n,r);let s=n,a=r;this.mips.forEach((o,l)=>{o.setSize(Math.max(2,s),Math.max(2,a)),l<5&&this.hoch[l].setSize(Math.max(2,s),Math.max(2,a)),s>>=1,a>>=1}),this.st.forEach(o=>o.setSize(Math.max(2,n>>1),Math.max(2,r>>2))),this.mEnd.uniforms.gr.value.set(e,t)}zieh(e,t){ou.material=e,this.r.setRenderTarget(t),this.r.render(jd,W1)}male(e,t,n){let r=this.r,s=this.mEnd.uniforms;r.setRenderTarget(this.haupt),r.clear(),r.render(e,t);let a=this.mRunter.uniforms,o=this.haupt.texture,l=this.w,c=this.h;this.mips.forEach((d,v)=>{a.t.value=o,a.p.value.set(1/l,1/c),a.s.value=v?0:.9,this.zieh(this.mRunter,d),o=d.texture,l=d.width,c=d.height});let h=this.mips[5].texture,f=this.mHoch.uniforms;for(let d=4;d>=0;d--)f.a.value=this.mips[d].texture,f.b.value=h,f.p.value.set(1/this.mips[d+1].width,1/this.mips[d+1].height),this.zieh(this.mHoch,this.hoch[d]),h=this.hoch[d].texture;let u=this.mStreif.uniforms;if(u.t.value=this.mips[1].texture,u.p.value.set(2.2/this.st[0].width,0),this.zieh(this.mStreif,this.st[0]),u.t.value=this.st[0].texture,u.p.value.set(7/this.st[0].width,0),this.zieh(this.mStreif,this.st[1]),s.dofAn.value=0,this.o.dof&&n.dof>0){let d=this.mCoc.uniforms;d.t.value=this.haupt.texture,d.d.value=this.haupt.depthTexture,d.kam.value.set(t.near,t.far);let v=this.h/2/420;d.f.value.set(n.fokus,n.dof*v*22,Math.min(11,9*v+2),Math.min(13,11*v+2)),d.p.value.set(1/this.w,1/this.h),this.zieh(this.mCoc,this.halb);let b=this.mDof.uniforms;b.t.value=this.halb.texture,b.a.value.set(1/this.halb.width,1/this.halb.height),this.zieh(this.mDof,this.halb2),s.un.value=this.halb2.texture,s.coc.value=this.halb.texture,s.dofAn.value=1}s.t.value=this.haupt.texture,s.bl.value=this.hoch[0].texture,s.st.value=this.st[1].texture,s.zeit.value=n.zeit,s.belich.value=n.belich,s.balken.value=n.balken||0,s.schwarz.value=n.schwarz||0,s.weiss.value=n.weiss||0,s.ab.value=n.ab??1,s.schatten.value.copy(n.schatten),s.lichter.value.copy(n.lichter),s.stil.value.set(n.bloom??.1,n.streif??.4,n.rand??.75,n.satt??1.1),this.zieh(this.mEnd,null)}};var ec=null;async function hu(i,e,t,n="haare"){let[r,s]=await Promise.all([fetch(i+n+".json").then(o=>o.json()),fetch(i+n+(t?".bin.gz":".bin")).then(o=>o.arrayBuffer())]),a=s;if(t){let o=t(new Uint8Array(s));a=o.buffer.slice(o.byteOffset,o.byteOffset+o.byteLength)}ec??(ec={});for(let o in r)ec[o]={...r[o],D:a};e?.(n)}var q1=i=>()=>(i=i*1664525+1013904223>>>0,i/4294967296),lu=new Map;function X1(i,e){let t=i+e;if(lu.has(t))return lu.get(t);let n=ec[i],r=n.D,s=n.K,a=Math.floor(n.n*e),o=q1(i.length*977+n.n),l=n.m,c=new Int16Array(r,n.p,n.n*3),h=new Uint8Array(r,n.l,n.n),f=new Int16Array(r,n.q,n.g*3),u=new Int16Array(r,n.o,n.g*(s-1)*3),d=n.j!==void 0?new Uint8Array(r,n.j,n.n):null,v=n.mo!==void 0?new Int8Array(r,n.mo,n.n*18):null,b=2048,m=(H,re=Un)=>{let $=Math.ceil(H/b),ie=new Float32Array(b*$*4),we=new fi(ie,b,$,ri,re);return we.needsUpdate=!0,we.magFilter=we.minFilter=cn,[ie,we]},[g,M]=m(a*s),[D,C]=v?m(a*6):[null,null],I=.25/32767,w=.6/32767,p=.016,S=new Map,O=new Float32Array(n.g*3);for(let H=0;H<n.g;H++){for(let $=0;$<3;$++)O[H*3+$]=f[H*3+$]*I+l[$];let re=`${Math.floor(O[H*3]/p)},${Math.floor(O[H*3+1]/p)},${Math.floor(O[H*3+2]/p)}`;(S.get(re)||S.set(re,[]).get(re)).push(H)}let P=1-n.b,q=new Float32Array(3);for(let H=0;H<a;H++){let re=c[H*3]*I+l[0],$=c[H*3+1]*I+l[1],ie=c[H*3+2]*I+l[2],we=h[H]/255,me=[[-1,9],[-1,9],[-1,9]],Je=Math.floor(re/p),oe=Math.floor($/p),Ae=Math.floor(ie/p);for(let ht=-1;ht<2;ht++)for(let gt=-1;gt<2;gt++)for(let un=-1;un<2;un++){let st=S.get(`${Je+ht},${oe+gt},${Ae+un}`);if(st)for(let Ft of st){let tt=(O[Ft*3]-re)**2+(O[Ft*3+1]-$)**2+(O[Ft*3+2]-ie)**2;tt<me[0][1]?me=[[Ft,tt],me[0],me[1]]:tt<me[1][1]?me=[me[0],[Ft,tt],me[1]]:tt<me[2][1]&&(me[2]=[Ft,tt])}}me[0][0]<0&&(me[0][0]=0),me=me.filter(ht=>ht[0]>=0);let Ue=0,Y=me.map(ht=>{let gt=1/(ht[1]+4e-6);return Ue+=gt,gt}),be=me[0][0],ke=be*7919%997/997,qt=o(),qe=o()-.5,_t=o()-.5,Lt=o()-.5,lt=o()<(n.f??.05);for(let ht=0;ht<s;ht++){let gt=(H*s+ht)*4,un=ht/(s-1),st=0,Ft=0,tt=0;if(ht){for(let Nt=0;Nt<me.length;Nt++){let Ee=(me[Nt][0]*(s-1)+ht-1)*3,$t=Y[Nt]/Ue*w;st+=u[Ee]*$t,Ft+=u[Ee+1]*$t,tt+=u[Ee+2]*$t}let Vt=(be*(s-1)+ht-1)*3,dt=Math.hypot(st,Ft,tt),Dt=Math.min(1,un/.4),k=lt?0:P*Dt*Dt*(3-2*Dt),Xt=(lt?.5:.3*n.b+.03)*dt*un,At=n.r??.28;st=st*we+qe*Xt,Ft=Ft*we+_t*Xt,tt=tt*we+Lt*Xt,st+=(O[be*3]+u[Vt]*w*we+(re-O[be*3])*At-re-st)*k,Ft+=(O[be*3+1]+u[Vt+1]*w*we+($-O[be*3+1])*At-$-Ft)*k,tt+=(O[be*3+2]+u[Vt+2]*w*we+(ie-O[be*3+2])*At-ie-tt)*k}g[gt]=re+st,g[gt+1]=$+Ft,g[gt+2]=ie+tt,g[gt+3]=ht===0?qt:ht===1?d?d[H]/255:0:ht===2?ke:we}if(D)for(let ht=0;ht<6;ht++)for(let gt=0;gt<3;gt++)D[(H*6+ht)*4+gt]=v[(ht*n.n+H)*3+gt]/127*.03}let K=Math.max(4,Math.min(14,Math.round((s-1)*2+(n.locke[1]||0)*3))),B=new Ea,Z=new Float32Array((K+1)*2*3),te=[];for(let H=0;H<=K;H++)Z.set([H/K,-1,0,H/K,1,0],H*6),H<K&&te.push(H*2,H*2+1,H*2+2,H*2+1,H*2+3,H*2+2);B.setAttribute("position",new Pt(Z,3)),B.setAttribute("normal",new Pt(new Float32Array(Z.length).fill(.577),3)),B.setIndex(te),B.instanceCount=a,B.boundingSphere=new Qn(new U,1e4);let he={g:B,tp:M,tm:C,n:a,e:n};return lu.set(t,he),he}var Y1=`uniform highp sampler2D tP;uniform highp sampler2D tM;uniform float mo[6];uniform int K_;uniform mat4 HK;uniform mat4 HJ;uniform mat4 HB;uniform vec4 stil;uniform vec2 pxh;uniform vec4 sway;uniform float lang;uniform vec3 mit;varying vec3 vT;varying vec4 vH;varying vec3 vAus;varying float vW;
vec4 pk(int i,int k){int j=i*K_+k;return texelFetch(tP,ivec2(j%2048,j/2048),0);}
vec3 kurve(int i,float t,out vec3 ta){float u=t*float(K_-1);int k=min(int(u),K_-2);float f=u-float(k);vec3 b=pk(i,k).xyz,c=pk(i,k+1).xyz,a=k>0?pk(i,k-1).xyz:b*2.-c,d=k<K_-2?pk(i,k+2).xyz:c*2.-b;ta=.5*((c-a)+2.*(2.*a-5.*b+4.*c-d)*f+3.*(3.*b-3.*c+d-a)*f*f);return .5*(2.*b+(c-a)*f+(2.*a-5.*b+4.*c-d)*f*f+(3.*b-3.*c+d-a)*f*f*f);}
`,Z1=`varying vec3 vT;varying vec4 vH;varying vec3 vAus;varying float vW;uniform vec3 farbe;uniform float dunkel;uniform float dichte;uniform vec3 sh[9];
float gau(float b,float x){return exp(-.5*x*x/(b*b))/(sqrt(6.2831853)*b);}
vec3 hF;float hAo;
vec3 haarS(vec3 L,vec3 V,vec3 T,vec3 C,float schat){float tl=clamp(dot(T,L),-1.,1.),tv=clamp(dot(T,V),-1.,1.),lv=dot(L,V);float cd=cos(.5*abs(asin(tv)-asin(tl)));vec3 Lp=L-tl*T,Vp=V-tv*T;float cp=dot(Lp,Vp)*inversesqrt(dot(Lp,Lp)*dot(Vp,Vp)+1e-4),ch=sqrt(clamp(.5+.5*cp,0.,1.)),su=tl+tv;vec3 S=vec3(0.);float b=.20;
 S+=gau(b*1.0,su+.07)*.25*ch*(.046+.954*pow(1.-sqrt(clamp(.5+.5*lv,0.,1.)),5.))*1.6;
 float n_=1.19/cd+.36*cd;float a=1./n_;float h=ch*(1.+a*(.6-.8*cp));float f=.046+.954*pow(1.-cd*sqrt(clamp(1.-h*h,0.,1.)),5.);vec3 Tp=pow(C,vec3(.5*sqrt(max(1.-(h*a)*(h*a),0.))/cd));S+=gau(b*.5,su-.035)*exp(-3.65*cp-3.98)*(1.-f)*(1.-f)*Tp*schat;
 f=.046+.954*pow(1.-cd*.5,5.);Tp=pow(C,vec3(.8/cd));S+=gau(b*2.,su-.14)*exp(17.*cp-16.78)*(1.-f)*(1.-f)*f*Tp*2.2;
 vec3 n=normalize(V-T*tv);float w=(dot(normalize(mix(n,vAus,.55)),L)+1.)/(4.*3.14159);w*=w*6.;float lu=dot(C,vec3(.3,.59,.11));S+=sqrt(C)*w*pow(C/max(lu,1e-3),vec3(1.-schat*.5))*.40;return S;}
`;function Qd(i,e,t,n={}){let r=X1(i,n.teil??1),s=r.e,a=new Bi({side:wn,roughness:.5,metalness:0,envMapIntensity:0}),o={tP:{value:r.tp},tM:{value:r.tm||r.tp},mo:{value:[0,0,0,0,0,0]},K_:{value:s.K},HK:{value:new ot},HJ:{value:new ot},HB:{value:new ot},stil:{value:new xt(s.w/1e3,s.locke[0],s.locke[1],s.b)},pxh:{value:new je(1,1)},sway:{value:new xt},lang:{value:s.brust||0},mit:{value:new U(s.m[0],s.m[1]-.02,s.m[2]-.02)},farbe:{value:t},dunkel:{value:s.d},dichte:{value:s.s??1.5},sh:Gi.sh};a.onBeforeCompile=c=>{Object.assign(c.uniforms,o);let h=r.tm?"for(int k=0;k<6;k++)if(abs(mo[k])>.003){int j=i_*6+k;p0+=mo[k]*texelFetch(tM,ivec2(j%2048,j/2048),0).xyz;}":"";c.vertexShader=Y1+c.vertexShader.replace("#include <beginnormal_vertex>",`int i_=gl_InstanceID;float t_=position.x;vec3 ta;vec3 wu=pk(i_,0).xyz;vec3 p0=kurve(i_,t_,ta);float rn=pk(i_,0).w,ki=pk(i_,1).w,hs=pk(i_,2).w;
 if(stil.y>0.){vec3 ac=normalize(pk(i_,K_-1).xyz-wu+vec3(1e-5)),qa=normalize(cross(ac,vec3(.31,.2,.93))),qb=cross(ac,qa);float ph=6.2831*(hs*7.+rn*.035+t_*stil.z*(.8+.4*fract(hs*13.)))*(fract(hs*31.)>.5?1.:-1.),am=stil.y*smoothstep(0.,.30,t_)*(.7+.6*fract(hs*17.))*(.86+.28*rn);p0+=am*(cos(ph)*qa+sin(ph)*qb);ta+=am*6.2831*stil.z*(-sin(ph)*qa+cos(ph)*qb);}
 ${h}
 mat4 M=HK*(1.-ki)+HJ*ki;if(lang>0.){float w=smoothstep(.12,.62,t_)*lang;M=M*(1.-w)+HB*w;}vec4 wp=M*vec4(p0,1.);vec3 wt=mat3(M)*ta;if(lang>0.){float s=t_*t_;wp.xyz+=sway.xyz*s;wt+=2.*t_*sway.xyz;}vec3 aus=normalize(mat3(HK)*(wu-mit));vec3 ob=wp.xyz;vec4 vp=viewMatrix*wp;vec3 vt=normalize(mat3(viewMatrix)*wt+vec3(1e-6));vec3 se=cross(vt,normalize(vp.xyz));se=normalize(se+vec3(1e-6));float pp=-vp.z*pxh.x,wb=stil.x*(1.-.65*t_*t_)*(.8+.4*rn),br=max(wb,pp*pxh.y);vW=wb/br;vT=vt;vH=vec4(t_,rn,hs,1.);vAus=mat3(viewMatrix)*aus;vec3 objectNormal=aus;`).replace("#include <begin_vertex>","vec3 transformed=ob;").replace("#include <project_vertex>","vec4 mvPosition=vp;mvPosition.xyz+=se*position.y*br*.5;gl_Position=projectionMatrix*mvPosition;"),c.fragmentShader=Z1+c.fragmentShader.replace("#include <color_fragment>","hF=farbe*(.79+.35*vH.y+.26*(vH.z-.5))*dunkel;hF=clamp(mix(hF,hF*vec3(1.28,1.02,.84),vH.x*vH.x*.5),vec3(.0016),vec3(.93));hAo=mix(.16,1.,smoothstep(.0,.85,vH.x));diffuseColor.rgb=hF;").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vAus);vec3 nonPerturbedNormal=normal;float faceDirection=1.;").replace("#include <normal_fragment_maps>","").replace("#include <lights_physical_pars_fragment>",`#include <lights_physical_pars_fragment>
void RE_Direct_Haar(const in IncidentLight directLight,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in PhysicalMaterial material,inout ReflectedLight reflectedLight){vec3 L=directLight.direction;float no=dot(normalize(vAus),L),vor=smoothstep(-.6,.30,no),tief=exp(-(1.-vH.x)*dichte/max(.30,no*.8+.25))*vor;reflectedLight.directDiffuse+=directLight.color*haarS(L,geometryViewDir,normalize(vT),hF,tief)*tief;}
#undef RE_Direct
#define RE_Direct RE_Direct_Haar
`).replace("#include <aomap_fragment>","{vec3 wn=inverseTransformDirection(normalize(vAus),viewMatrix);vec3 e=max(vec3(0.),sh[0]*.886227+2.*.511664*(sh[1]*wn.y+sh[2]*wn.z+sh[3]*wn.x)+2.*.429043*(sh[4]*wn.x*wn.y+sh[5]*wn.y*wn.z+sh[7]*wn.x*wn.z)+sh[6]*(.743125*wn.z*wn.z-.247708)+.429043*sh[8]*(wn.x*wn.x-wn.y*wn.y));vec3 vd=normalize(vViewPosition);float gl=sqrt(max(0.,1.-pow(dot(normalize(vT),vd),2.)));reflectedLight.indirectDiffuse=e*(sqrt(hF)*hF*.55+hF*.25+.010*gl)*hAo;reflectedLight.indirectSpecular=vec3(0.);}")},a.customProgramCacheKey=()=>"haar"+(r.tm?1:0);let l=new Mt(r.g.clone(),a);return l.geometry.instanceCount=r.n,l.frustumCulled=!1,l.receiveShadow=!0,l.castShadow=!1,l.matrixAutoUpdate=!1,l.renderOrder=1,l.userData={u:o,q:r},l}var cu=new U,Ha=new U;function J1(i,e,t,n){var o;let r=(o=i.userData).feder??(o.feder={punkt:new U,weg:new U,v:new U,t:-1}),s=t.sp-r.t,a=cu.set(0,.075,-.075).applyMatrix4(n.matrixWorld);r.sz!==t.schnitt||s<0||s>.16?(r.weg.setScalar(0),r.v.setScalar(0)):s>0&&(r.weg.x+=.66*(r.punkt.x-a.x),r.weg.z+=.45*(r.punkt.z-a.z),r.v.addScaledVector(r.weg,-s*115).multiplyScalar(1/(1+s*12+115*s*s)),r.weg.addScaledVector(r.v,s).clampLength(0,.071)),r.punkt.copy(a),r.t=t.sp,r.sz=t.schnitt,e.sway.value.set(r.weg.x,r.weg.lengthSq()*1.1,r.weg.z,0)}function ep(i,e,t,n=1,r){for(let s of i.haare||[]){if(s.visible=i.g.visible,!s.visible)continue;let{u:a,q:o}=s.userData,l=i.b;Ha.setFromMatrixPosition(l[Bt.Head].matrixWorld).applyMatrix4(e.matrixWorldInverse);let c=-Ha.z/e.projectionMatrix.elements[5],h=a.lang.value?.75:.32;if(Ha.z>h||Math.abs(Ha.x)>c*e.aspect+h||Math.abs(Ha.y)>c+h){s.visible=!1;continue}let f=(b,m)=>{l[m].updateWorldMatrix(!0,!1),b.multiplyMatrices(l[m].matrixWorld,i.INV[m])};if(f(a.HK.value,Bt.Head),f(a.HJ.value,Bt.jaw),a.lang.value&&(f(a.HB.value,Bt.Spine1),r&&J1(s,a,r,l[Bt.Head])),i.kopf)for(let b=0;b<6;b++)a.mo.value[b]=i.kopf.morphTargetInfluences[b];cu.setFromMatrixPosition(l[Bt.Head].matrixWorld);let u=Math.max(.15,cu.distanceTo(e.position)),d=2*Math.tan(e.fov*Math.PI/360)/t;a.pxh.value.set(d,a.lang.value?.93:.8);let v=a.stil.value.x/(d*u);s.geometry.instanceCount=Math.max(60,Math.floor(o.n*Math.min(1,Math.max(.035,v*3.6*n))))}}var{sin:en,cos:Wa,PI:Nn,abs:$1,min:WM,max:qM,floor:tp}=Math,np=(i,e=0,t=1)=>i<e?e:i>t?t:i,j1=(i,e,t)=>i+(e-i)*t,tc=(i,e,t)=>(t=np((t-i)/(e-i)),t*t*(3-2*t)),_n=i=>{let e=en(i*127.1+311.7)*43758.5453;return e-tp(e)},uu=new U(0,1,0);function ip(i){let{sz:e,D:t,ding:n,cam:r,Z:s,G:a,puls:o,puls2:l,welt:c,armIK:h,stell:f,X:u,M:d,MI:v,FL:b,stufe:m,rauchT:g,schwenk:M,requ:D,lin:C,W:I,P:w,hell:p,druckT:S,auto:O,AU:P}=i,q=(()=>{let A=document.createElement("canvas");A.width=512,A.height=232;let L=A.getContext("2d"),ee=L.createLinearGradient(0,0,512,232);ee.addColorStop(0,"#cfe6d2"),ee.addColorStop(.5,"#e9efd8"),ee.addColorStop(1,"#bfdcc6"),L.fillStyle=ee,L.fillRect(0,0,512,232),L.strokeStyle="#3f8a5c",L.lineWidth=1;for(let F=0;F<26;F++){L.globalAlpha=.35,L.beginPath();for(let ge=0;ge<=512;ge+=8){let xe=116+en(ge*.03+F*.24)*(20+F*3.4);ge?L.lineTo(ge,xe):L.moveTo(ge,xe)}L.stroke()}L.globalAlpha=1,L.lineWidth=8,L.strokeStyle="#22603c",L.strokeRect(12,12,488,208),L.lineWidth=2,L.strokeRect(22,22,468,188),L.fillStyle="#f3f6e8",L.beginPath(),L.ellipse(256,116,74,84,0,0,7),L.fill(),L.stroke(),L.fillStyle="#22603c";let ce=256,E=118,G=78;L.beginPath(),L.moveTo(ce-G*.42,E-G*.5),L.lineTo(ce+G*.42,E-G*.5),L.lineTo(ce+G*.3,E+G*.62),L.lineTo(ce-G*.3,E+G*.62),L.fill(),L.beginPath(),L.roundRect(ce-G*.5,E-G*.7,G,G*.2,4),L.fill(),L.fillStyle="#e9efd8",L.fillRect(ce-G*.38,E-G*.12,G*.76,G*.34),L.fillStyle="#22603c",L.font='900 60px "Dela Gothic One",Impact,sans-serif',L.textAlign="center";for(let F of[88,424])L.fillText("100",F,92);L.font='900 26px "Dela Gothic One",Impact,sans-serif';for(let F of[88,424])L.fillText("LATTE",F,186);let j=new zi(A);return j.colorSpace=Rn,j.anisotropy=8,j})(),K=(A,L="bild")=>(A.onBeforeCompile=ee=>{ee.uniforms.sh=Gi.sh,ee.fragmentShader=`uniform vec3 sh[9];
`+ee.fragmentShader.replace("#include <aomap_fragment>","{vec3 wn=inverseTransformDirection(normal,viewMatrix);reflectedLight.indirectDiffuse+=max(vec3(0.),sh[0]*.886+1.023*(sh[1]*wn.y+sh[2]*wn.z+sh[3]*wn.x))*material.diffuseColor*.32;}")},A.customProgramCacheKey=()=>L,A),B=(A,L,ee,ce)=>{let E=new $n(ee,L,A);return E.geometry.setAttribute("s",new ei(new Float32Array(Array.from({length:A*4},(G,j)=>_n(j*1.37+A))),4)),E.frustumCulled=!1,E.renderOrder=ce,E.visible=!1,e.add(E),E},Z=B(m?300:130,new Yt({side:wn,uniforms:{ze:{value:0},t:{value:q},li:{value:new Be},m:{value:new U},an:{value:1}},vertexShader:"attribute vec4 s;uniform float ze;uniform float an;uniform vec3 m;varying vec2 u;varying float n;varying float sh;void main(){u=uv;float l=ze*(.62+s.y*.36);vec3 p=m+vec3((s.x-.5)*11.+sin(ze*1.5+s.w*20.)*.32,5.2-mod(l+s.z*5.4,5.4),(s.w-.5)*9.+cos(ze*1.2+s.x*20.)*.32);float a=ze*(1.6+s.x*3.4)+s.y*9.,b=ze*(1.+s.w*2.4)+s.z*9.;vec3 q=vec3(position.xy*vec2(.235,.107),0.);q.z=.016*cos(position.x*3.1416*1.4+ze*6.*(s.y-.3)+s.x*6.);q=mat3(cos(b),0.,-sin(b),0.,1.,0.,sin(b),0.,cos(b))*(mat3(1.,0.,0.,0.,cos(a),sin(a),0.,-sin(a),cos(a))*q);n=abs(cos(a)*cos(b));sh=.6+.4*sin(position.x*5.+a);gl_Position=projectionMatrix*viewMatrix*vec4(p+q*step(s.z*.999,an),1.);}",fragmentShader:"varying vec2 u;varying float n;varying float sh;uniform sampler2D t;uniform vec3 li;void main(){vec3 c=texture2D(t,u).rgb;gl_FragColor=vec4(c*li*(.55+1.25*pow(max(n,0.),1.6))*sh,1.);}"}),new tn(1,1,5,1),2),te=(()=>{let A=[],L=[],ee=[];for(let G=0;G<9;G++){let j=(G/8-.5)*1.75,F=(G-9/2)*.0016;for(let ge=0;ge<=6;ge++)for(let xe of[-1,1]){let Se=.012+ge/6*.15,se=xe*.0345,Xe=.01*en(ge/6*Nn),fe=A.length/3;A.push(se*Wa(j)+Se*en(j),Se*Wa(j)-se*en(j),F+Xe),L.push(ge/6,xe*.5+.5),ge<6&&xe===-1&&ee.push(fe,fe+1,fe+2,fe+1,fe+3,fe+2)}}let E=new Sn;return E.setAttribute("position",new sn(A,3)),E.setAttribute("uv",new sn(L,2)),E.setIndex(ee),E.computeVertexNormals(),E})(),he=K(new ti({map:q,side:wn,roughness:.8})),H=[0,1,2,3].map(()=>{let A=new Mt(te,he);return A.castShadow=!0,A.visible=!1,e.add(A),A}),re=new Ti(.165,.028,.075),$=[1,1,0,0,1,1].map(A=>A?K(new ti({color:C(.42,.5,.4),roughness:.9})):he),ie=new $n(re,$,70);ie.castShadow=ie.receiveShadow=!0,ie.frustumCulled=!1,ie.visible=!1,e.add(ie);{let A=new ot,L=new hn,ee=new Ln,ce=0;for(let E=0;E<5&&ce<70;E++){let G=4-E;for(let j=-G;j<=G;j++)for(let F=-1;F<=1;F++)ce>=70||$1(F)>1-(E>3)||(L.setFromEuler(ee.set(0,(_n(ce)-.5)*.35,0)),A.compose(new U(j*.172+(_n(ce+5)-.5)*.02,.014+E*.0285,F*.082+(_n(ce+9)-.5)*.012),L,new U(1,1,1)),ie.setMatrixAt(ce++,A))}ie.count=ce}let we=n("butterscheibe"),me=new $n(we.geometry,we.material,48);me.castShadow=!0,me.frustumCulled=!1,me.visible=!1,e.add(me);let Je=B(m?320:140,new Yt({transparent:!0,depthWrite:!1,blending:ni,uniforms:{ze:{value:0},x:{value:[new U(0,-9,0),new U(0,-9,0),new U(0,-9,0)]}},vertexShader:"attribute vec4 s;uniform float ze;uniform vec3 x[3];varying float a;varying vec2 u;vec3 ort(float l){int k=int(s.z*2.999);vec3 v=vec3((s.x-.5)*.9,1.9+s.y*1.5,(s.w-.5)*.9);float t=l*.42;return x[k]+v*t-vec3(0.,3.4*t*t,0.);}void main(){u=uv;float l=fract(s.w*7.3+s.x+ze*2.3);vec4 c=viewMatrix*vec4(ort(l),1.),d=viewMatrix*vec4(ort(l+.03),1.);vec2 r=normalize(d.xy-c.xy+1e-5);float L=length(d.xy-c.xy)+.004;c.xy+=r*position.y*L*1.3+vec2(-r.y,r.x)*position.x*.0055;a=(1.-l*l);gl_Position=projectionMatrix*c;}",fragmentShader:"varying float a;varying vec2 u;void main(){gl_FragColor=vec4(vec3(9.,6.2,3.)*a*(1.-abs(u.x*2.-1.)),1.);}"}),new tn(1,1),9),oe=22,Ae=new $n(new tn(1,1),new Yt({transparent:!0,depthWrite:!1,blending:ni,vertexShader:"varying vec2 u;varying vec3 f;void main(){u=uv*2.-1.;f=instanceColor;vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);float s=length(instanceMatrix[0].xyz);c.xy+=position.xy*s;c.z+=.035;gl_Position=projectionMatrix*c;}",fragmentShader:"varying vec2 u;varying vec3 f;void main(){float d=length(u);vec2 q=abs(u);float a=exp(-d*11.)*1.3+.55*exp(-q.x*46.)*exp(-q.y*4.5)+.55*exp(-q.y*46.)*exp(-q.x*4.5);a*=1.-smoothstep(.75,1.,d);gl_FragColor=vec4(f*a,1.);}"}),oe);Ae.instanceColor=new ei(new Float32Array(oe*3),3),Ae.frustumCulled=!1,Ae.renderOrder=10,e.add(Ae);let Ue=m?22:10,Y=new $n(new tn(1,1),new Yt({transparent:!0,depthWrite:!1,uniforms:{t:{value:g},f:{value:new Be}},vertexShader:"attribute vec4 d;varying vec2 u;varying float a;void main(){vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);float q=cos(d.x),s=sin(d.x);c.xy+=mat2(q,s,-s,q)*position.xy*d.y;u=uv;a=d.z*smoothstep(.15,.9,-c.z);gl_Position=projectionMatrix*c;}",fragmentShader:"varying vec2 u;varying float a;uniform sampler2D t;uniform vec3 f;void main(){float k=texture2D(t,u).a*a;gl_FragColor=vec4(f*(.55+.7*u.y),k);}"}),Ue);Y.geometry.setAttribute("d",new ei(new Float32Array(Ue*4),4)),Y.frustumCulled=!1,Y.renderOrder=6,Y.visible=!1,e.add(Y);let be={lampe:new U(1,1,1)};for(let A=0;A<5;A++)n("lila","lila"+A);for(let A=0;A<3;A++)n("champ","champ"+A);for(let A of["flasche","pumpe","pumpe_v","butter","butterstapel","butterfaecher","teller"])n(A);n("riese","riese",{lampe:new U(0,1,1)});for(let A=3;A<=10;A++)n("stange","stange"+A);let ke=new ui,qt=new Bi({color:C(.21,.012,.46),roughness:.13,metalness:.08,clearcoat:1,clearcoatRoughness:.08,emissive:C(.026,.002,.07),side:wn});qt.onBeforeCompile=A=>{A.fragmentShader=A.fragmentShader.replace("#include <opaque_fragment>",`
      float fres=pow(1.-abs(dot(geometryNormal,geometryViewDir)),2.3);
      vec3 ref=reflect(-geometryViewDir,normal);
      float band=1.-smoothstep(.015,.16,abs(ref.x-.44));
      outgoingLight+=vec3(.19,.038,.29)*fres+vec3(.49,.36,.70)*band*band;
      #include <opaque_fragment>`)};let qe=new Mt(new tn(.128,.128),new Yt({transparent:!0,depthWrite:!1,uniforms:{},vertexShader:"varying vec2 st;void main(){st=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 st;void main(){float d=length(st-vec2(.08,.0));gl_FragColor=vec4(.014,.004,.024,.79*(1.-smoothstep(.32,.96,d)));}"}));qe.rotation.x=-Nn/2,ke.add(qe);let _t=new Mt(new mr(1,1,1,12,26,!0),qt),Lt=new $n(new qr(1,7,5),qt,16),lt=Array.from({length:2},()=>new Mt(new Ma(1,.052,6,32),qt));ke.add(_t,Lt,...lt),ke.visible=!1,e.add(ke),_t.frustumCulled=Lt.frustumCulled=!1;let ht=_t.geometry.attributes.position,gt=ht.array.slice(),un=new ot,st;function Ft(A,L){if(!st){let fe=L.geometry=L.geometry.clone(),ve=fe.attributes,Ze=[],Ht=[];for(let nn=0;nn<ve.position.count;nn++){let rn=ve.pa.getX(nn);rn===11&&Ze.push(nn),rn===25&&Ht.push(nn)}st={p:ve.position,alt:ve.position.array.slice(),eis:Ze,spiegel:Ht}}let{p:ee,alt:ce,eis:E,spiegel:G}=st,j=s.t,F=.007*s.k;for(let fe of G)ee.setY(fe,ce[fe*3+1]+F);for(let fe of E){let ve=ce[fe*3],Ze=j*9+ve*180;ee.setXYZ(fe,ve+.0018*en(Ze),ce[fe*3+1]+F+.0016*en(Ze+2),ce[fe*3+2]+.001*Wa(Ze))}ee.needsUpdate=!0,ke.visible=!0,qe.position.copy(L.position),qe.position.y-=.051;let ge=L.position.y+.048+F,xe=A.y-ge,Se=Math.sqrt(2*xe/9.81),se=(.022+.004*en(7*j))/Se;for(let fe=0;fe<ht.count;fe++){let ve=.5-gt[3*fe+1],Ze=Math.sqrt(ve+.012)-.10954,Ht=j*20-9*Ze,nn=.006*(1-.5*Ze)*(1+.095*en(Ht)+.055*en(1.8*Ht));ht.setXYZ(fe,A.x+se*Se*Ze+nn*gt[fe*3],A.y-xe*ve,A.z+nn*gt[fe*3+2]+.001*en(Ht*.75))}ht.needsUpdate=!0,_t.geometry.computeVertexNormals();let Xe=A.x+se*Se;lt.forEach((fe,ve)=>{let Ze=(j*3+ve*.5)%1;fe.rotation.x=-Nn/2,fe.position.set(Xe,ge+55e-5,A.z),fe.scale.setScalar(.004+Ze*.022),fe.scale.z*=1-Ze*.85});for(let fe=0;fe<16;fe++){let ve=(_n(fe+9)+j*(3+_n(fe+3)))%1,Ze=fe*2.4,Ht=.004+ve*.018,nn=(7e-4+.001*_n(fe+1))*(1-ve*.6);un.makeScale(nn,1.45*nn,nn).setPosition(Xe+Ht*Wa(Ze),ge+ve*(1-ve)*(.028+.037*_n(fe+2)),A.z+Ht*en(Ze)),Lt.setMatrixAt(fe,un)}Lt.instanceMatrix.needsUpdate=!0}let tt=(()=>{let A=document.createElement("canvas");A.width=512,A.height=256;let L=A.getContext("2d");L.clearRect(0,0,512,256),L.fillStyle="#f6c012",L.font="400 210px Dreh,Impact,sans-serif",L.textAlign="center",L.textBaseline="middle",L.fillText("DEA",256,136);let ee=new zi(A);return ee.colorSpace=Rn,ee.anisotropy=8,ee})(),Vt=null;if(v){Vt=new Mt(new mr(.0925,.0965,.044,20,1,!0,-.42,.84),K(new ti({map:tt,transparent:!0,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2})));let A=an.frau.gelenk[Bt.Head];Vt.position.set(0-A[0],.728-A[1],.0135-A[2]),Vt.rotation.x=-.2,v.b[Bt.Head].add(Vt),Vt.frustumCulled=!1}let dt=(A,L,ee)=>new U(A,L,ee),Dt=A=>A.g.rotation.y,k=(A,L)=>dt(0,0,0).setFromMatrixPosition(c(A,L).matrixWorld),Xt=(A,L)=>L.applyAxisAngle(uu,Dt(A)),At=(A,L,ee=-1)=>Xt(A,dt(L==="Left"?.7:-.7,ee,-.15)),Nt=0,Ee=0,$t=0,nt=0,We=0,R=0,_=new ot,J=new hn,_e=new ot().makeScale(0,0,0),le={lila(A,L="Left",ee={}){if(!A.g.visible||Nt>4)return;let ce=L==="Left"?1:-1,E=ee.hoch?.2:0,G=k(A,"Neck").add(Xt(A,dt(ce*(ee.x??.23),-.17+E+.035*en(s.s*Nn)+(ee.y||0),ee.z??.3)));h(A,L,G,At(A,L),ee.w??.96),Cn(A,L[0],"latte"),A.g.updateMatrixWorld(!0);let j=t["lila"+Nt++],F=Fr(A,L[0],dt(0,0,0));j.visible=!0,j.position.copy(F).add(dt(0,.012,0)),j.rotation.set(.1*en(s.s*Nn/2),Dt(A),.1*en(s.s*Nn)*ce)},champ(A,L="Right",ee={}){if(!A.g.visible||Ee>2)return;let ce=L==="Left"?1:-1,E=k(A,"Neck").add(Xt(A,dt(ce*.27,.3+.05*en(s.s*Nn),.2)));h(A,L,E,At(A,L,-.3),.97),Cn(A,L[0],"griff"),A.g.updateMatrixWorld(!0);let G=t["champ"+Ee],j=Fr(A,L[0],dt(0,0,0));G.visible=!0,G.rotation.set(.1,Dt(A),-ce*.12+.1*en(s.s*Nn/2),"YXZ"),G.position.copy(j).add(dt(0,-.215,0).applyEuler(G.rotation)),Je.visible=!0,Je.material.uniforms.x.value[Ee++].set(.004,.4,0).applyEuler(G.rotation).add(G.position)},faecher(A,L="Right",ee={}){if(!A.g.visible||$t>3)return;let ce=L==="Left"?1:-1,E=en(s.s*Nn),G=k(A,"Neck").add(Xt(A,dt(ce*(.2+.05*E),-.02+.03*E,.3)));h(A,L,G,At(A,L),.96),Cn(A,L[0],"griff"),A.g.updateMatrixWorld(!0);let j=H[$t++];j.visible=!0,j.position.copy(Fr(A,L[0],dt(0,0,0))),j.rotation.set(-.15,Dt(A)-ce*.15,-ce*.1+.28*E,"YXZ")},pumpe(A,L={}){if(!A.g.visible)return;let ee=tc(0,.12,s.s%2)*(1-tc(.12,.34,s.s%2)),ce=Xt(A,dt(.42+.05*en(s.s*Nn/2),1,.28)).normalize(),E=k(A,"Neck").add(Xt(A,dt(-.17,-.3,.27)));h(A,"Right",E,At(A,"Right",-.4),1),Cn(A,"R","griff"),A.g.updateMatrixWorld(!0);let G=Fr(A,"R",dt(0,0,0)),j=t.pumpe,F=t.pumpe_v;J.setFromUnitVectors(dt(0,0,1),ce),j.visible=F.visible=!0,j.quaternion.copy(J),F.quaternion.copy(J);let ge=dt(0,-.03,-.075).applyQuaternion(J);j.position.copy(G).sub(ge),F.position.copy(j.position).addScaledVector(ce,-.075*ee),h(A,"Left",dt(0,0,.325).applyQuaternion(J).add(F.position),At(A,"Left"),1),Cn(A,"L","griff");let xe=L.schuss&&s.s%4<.35?1-s.s%4/.35:0;xe>0&&We<oe&&le.funkel(dt(0,.052,.72).applyQuaternion(J).add(j.position),1.1*xe,C(26*xe,15*xe,6*xe))},butterTelefon(A){let L=k(A,"Head"),ee=.006*en(s.s*Nn),ce=t.butterstapel;ce.visible=!0,ce.scale.setScalar(1.05),ce.position.copy(L).add(Xt(A,dt(-.17,.028+ee,.016))),ce.rotation.set(0,Dt(A)+.31,Nn/2+.17+.035*en(s.s*Nn),"YXZ");let E=new hn().setFromEuler(new Ln(-.05,Dt(A)+1.36,.1,"YXZ"));h(A,"Right",L.add(Xt(A,dt(-.237,-.064+ee,.047))),At(A,"Right",-.74),1,qd("R",E)),Cn(A,"R",[.3,.23,.24,.25,.31]),A.g.updateMatrixWorld(!0)},butterFaecher(A,L="Left"){let ee=L==="Left"?1:-1,ce=en(s.s*Nn),E=k(A,"Neck").add(Xt(A,dt(ee*(.21+.05*ce),-.08+.04*ce,.33)));h(A,L,E,At(A,L),1),Cn(A,L[0],"griff"),A.g.updateMatrixWorld(!0);let G=t.butterfaecher;G.visible=!0,G.position.copy(Fr(A,L[0],dt(0,0,0))),G.rotation.set(-.12,Dt(A)-ee*.15,-ee*.1+.25*ce,"YXZ")},butterRegen(A){let L=s.s*2%1,ee=tc(0,.5,L)*(1-tc(.55,1,L)),ce=k(A,"Neck"),E=ce.clone().add(Xt(A,dt(.05,-.3,.38))),G=t.butterstapel;h(A,"Left",E.clone().add(Xt(A,dt(.055,-.045,-.02))),At(A,"Left"),1),Cn(A,"L","offen"),G.visible=!0,G.scale.setScalar(1.22),G.position.copy(E),G.rotation.set(.12,Dt(A)+.15,0,"YXZ");let j=E.clone().add(Xt(A,dt(-.06+.03*ee,.125+.05*ee,-.02+.17*ee)));h(A,"Right",j,At(A,"Right",-.5),1),Cn(A,"R","offen"),me.visible=!0;let F=me.count,ge=s.s*4;for(let xe=0;xe<F;xe++){let Se=tp(ge)-xe,se=(ge-Se)*.25*60/95;if(Se<0||se<0){me.setMatrixAt(xe,_e);continue}let Xe=dt((_n(Se)-.5)*2,2+_n(Se+3)*1.7,.25+_n(Se+7)*1).applyAxisAngle(uu,Dt(A)),fe=E.clone().add(dt(0,.08,0)).addScaledVector(Xe,se);fe.y-=4.9*se*se,fe.y<.01&&(fe.y=.008),J.setFromEuler(new Ln(fe.y<.012?0:se*(7+_n(Se+1)*6),_n(Se+2)*6,fe.y<.012?0:se*(4+_n(Se+5)*5))),_.compose(fe,J,dt(1,1,1)),me.setMatrixAt(xe,_)}me.instanceMatrix.needsUpdate=!0},geld(A=1,L=-3.4){Z.visible=!0,Z.material.uniforms.m.value.set(0,0,L),Z.material.uniforms.an.value=A},berg(A,L,ee=0){ie.visible=!0,ie.position.set(A,0,L),ie.rotation.y=ee},qualm(A=1){if(!P.visible)return;Y.visible=!0;let L=Y.geometry.attributes.d,ee=dt(0,0,0);for(let ce=0;ce<Ue;ce++){let E=(_n(ce+.5)+s.t*(.55+.3*_n(ce+2)))%1,G=ce%2?1:-1;ee.set(G*(.86+E*.5*_n(ce+4)),.18+E*(.55+_n(ce+6)*.7),-1.42-E*(1.4+_n(ce+8)*1.6)).applyAxisAngle(uu,P.rotation.y).add(P.position),Y.setMatrixAt(ce,_.makeTranslation(ee.x,ee.y,ee.z)),L.setXYZW(ce,_n(ce+3)*6+s.t*(_n(ce)-.5),.5+E*2.3,en(Nn*Math.pow(E,.6))*.55*A,0)}L.needsUpdate=Y.instanceMatrix.needsUpdate=!0,Y.material.uniforms.f.value.copy(a[1]).multiplyScalar(.1).add(new Be().copy(a[2]).multiplyScalar(.08)).add(new Be().copy(a[0]).multiplyScalar(.1))},wald(A){for(let[L,ee,ce,E]of A){if(R>=b.length-6)break;let G=t["stange"+(3+R)],j=b[6+R++];if(!G||!j)break;let F=L;G.visible=j.visible=!0,G.position.set(F,(E||0)+.54,ee),G.scale.set(1.1,1.55,1.1),G.rotation.set(-.08,.12*en(F*3),.1*en(s.s*Nn/4+L*2),"YXZ"),j.quaternion.copy(G.quaternion),j.position.set(0,.78,0).applyQuaternion(G.quaternion).add(G.position),j.scale.set(L>0?-1.12:1.12,1.12,1),j.userData.u.ze.value=s.t+L,j.userData.u.wu.value=1,j.material.map.offset.set(ce%3/3,ce<3?.5:0)}},funkel(A,L,ee){We>=oe||(Ae.setMatrixAt(We,_.makeScale(L,L,L).setPosition(A)),Ae.setColorAt(We++,ee))},eis(){for(let[A,L]of[...d,v].entries()){if(!L||!L.g.visible)continue;let ee=L.g.position.distanceTo(r.position),ce=np(ee*.036,.022,.22)*(r.fov/38);(L===v?[["Head",.075,-.045,.03],["Hips",.02,.07,.13],["LeftForeArm",0,-0,0,"LeftHand"]]:[["Spine1",.004,A===1?-.02:.03,.215],["Spine1",.055,.09,.17],["Spine1",-.05,.05,.19],["LeftHand",0,.02,0],["RightHand",0,.02,0]]).forEach(([G,j,F,ge],xe)=>{let Se=(s.t*(1.1+.5*_n(xe+A*7))+_n(xe*3+A))%1,se=Se<.22?en(Se/.22*Nn):0;if(se<.05)return;let Xe=dt(j,F,ge).applyMatrix4(c(L,G).matrixWorld);le.funkel(Xe,ce*(.6+.6*se),C(5*se,5*se,5.6*se))})}},michelle(A,L,ee,ce="sal1",E=0,G={}){if(v)return f(v,{x:A,z:L,r:ee,c:ce,ab:E,h:[["offen","locker","zeig"],["offen","hoernli","locker"]],froh:.45,wi:1.1,bl:.55,hoch:.3,...G})},becher(A,L,ee,ce,E=-1.35){let G=t.riese,j=t.teller;G.visible=j.visible=!0;let F=s.t*.35;for(let ve of[G,j])ve.position.set(A,0,L),ve.rotation.y=F;G.material.userData.u.lampe.value.x=j1(ee,ce,s.k),j.material.userData.u.lampe.value.z=3+3*o(0,3);let ge=s.s*Nn,xe=.88+.13*en(ge*.5),Se=.335+(xe-.1)*.127+.03,se=E+Nn+.42*en(ge)+.05,Xe=.86,fe=le.michelle(A-en(E)*-Xe*-1,L+Wa(E)*-Xe*-1,E,"steh",2,{eng:1,wi:1.5,bl:.35,froh:.6});return{ho:xe,ra:Se,w:ge}}};return{A:le,vorher:()=>{Nt=Ee=$t=nt=We=R=0;for(let A of H)A.visible=!1;Z.visible=ie.visible=me.visible=Je.visible=Y.visible=ke.visible=!1,Je.material.uniforms.x.value.forEach(A=>A.set(0,-9,0))},nachher:()=>{le.eis();for(let A=We;A<oe;A++)Ae.setMatrixAt(A,_e);if(Ae.instanceMatrix.needsUpdate=Ae.instanceColor.needsUpdate=!0,Ae.count=oe,Z.visible){let A=Z.material.uniforms;A.ze.value=s.t,A.li.value.copy(a[1]).add(a[2]).multiplyScalar(.1).add(new Be(.62,.58,.52))}Je.material.uniforms.ze.value=s.t},giessen:Ft,v:dt,or:k,dr:Xt,pol:At,D:t}}var rp=60/95,nc=rp*4,fu=.15,du=68,Ye=Math.sin,mn=Math.cos,St=Math.PI,Gs=Math.abs,Ei=Math.min,In=Math.max,Hi=Math.floor,Yn=(i,e=0,t=1)=>i<e?e:i>t?t:i,V=(i,e,t)=>i+(e-i)*t,kt=(i,e,t)=>(t=Yn((t-i)/(e-i)),t*t*(3-2*t)),Xn=i=>{let e=Ye(i*127.1+311.7)*43758.5453;return e-Hi(e)},Hs=(i,e=0)=>Ye(i*1.7+e)*.5+Ye(i*2.9+e*2.3)*.3+Ye(i*5.3+e*4.1)*.2,at=(i,e,t)=>new Be().setRGB(i,e,t,Tr),Ws=i=>new Be(i),Q1=["#f8d6b4","#efc096","#d89e6e","#a86e46","#7c4c2e"],e_=["#1a1a24","#2a1c18","#4a2c1a","#7a4a22","#c88a3a","#f0cc6a","#b84a1e","#9a9aa8","#ff7ab8","#4ab4f0"],ic=["#f4f6fc","#1f2433","#8a94ac","#e0143c","#ff8a2a","#ffd24a","#3ab86a","#0f5a4a","#22b8b0","#3a8af0","#2c4482","#7a4af0","#ff7ab8","#8a5a30"];async function sp(i){let e=i.weg||"./",t=i.stufe??2,n=new Yl({canvas:i.leinwand,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!i.fest});n.shadowMap.enabled=!0,n.shadowMap.type=Xr,n.toneMapping=Ai,n.outputColorSpace=Tr,n.info.autoReset=!1;let r=new Ql(n,{msaa:t>1?4:t?2:0,dof:t>1?22:t?12:0}),s=new Wr;s.background=new Be(0,0,0);let a=new On(35,1,.06,140),o=0,l=()=>i.fort?.(Ei(1,++o/21)),c=(x,T={})=>new Promise((ne,ue)=>new wa().load(e+x,X=>{X.anisotropy=8,Object.assign(X,T),l(),ne(X)},null,ue));await Promise.all([Gd(e,l,Va),hu(e,l,Va),hu(e,l,Va,"haare_f")]);let h=await(await fetch(e+"saetze.json")).json(),[f,u,d,v,b,m]=await Promise.all([c("haut_f.webp"),c("haut_h.webp"),c("haut_d.webp"),c("druck.webp"),c("graffiti.webp"),fetch(e+"lippen.bin").then(x=>x.arrayBuffer())]),g=new Uint8Array(m),M=Zd(t?512:256),D={};for(let[x,T,ne]of[["p","perron",.75],["u","unterfuehrung",.9],["v","vorplatz",1]])D[x]=await Jd(e,T,h,{gunzipSync:Va,ra:M,at:b,N:t?2048:1024,naess:ne}),D[x].visible=!1,s.add(D[x]),l();let C=Kd(D),I=await Promise.all([c("../fest/nacht.webp"),c("../fest/stadt.webp")]).then(([x,T])=>{let ne=new mr(72,72,43,48,1,!0,-2,4),ue=new Mt(ne,new Yt({side:Bn,depthWrite:!1,uniforms:{a:{value:x},b:{value:T},h:{value:s.background}},vertexShader:"varying vec2 u;void main(){u=vec2(1.-uv.x,uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D a;uniform sampler2D b;uniform vec3 h;void main(){vec3 c=texture2D(a,u).rgb,d=texture2D(b,u).rgb;float r=smoothstep(0.,.05,u.x)*smoothstep(1.,.95,u.x);gl_FragColor=vec4(h+(c*c*1.5+d*d*1.6)*r,1.);}"}));return ue.position.set(0,19.5,-4),ue.renderOrder=-5,ue.visible=!1,s.add(ue),ue}).catch(()=>null),w=x=>{let T=new Aa(16777215,0,26,.55,.75,2);return s.add(T,T.target),x&&(T.castShadow=!0,T.shadow.mapSize.set(t>1?2048:1024,t>1?2048:1024),T.shadow.camera.near=.8,T.shadow.camera.far=18,T.shadow.bias=-6e-4,T.shadow.normalBias=.012,T.shadow.radius=3),T},p=w(1),S=w(),O=w(),P=ru.value,q={},K=Ld(s,P),B,Z,te=(x,T=1.35,ne=0)=>{B??(B=new Dr(24,{type:Un})),Z??(Z=new gr(.1,120,B));let ue=[];for(let X=0;X<3;X++){P.forEach((vt,ut)=>vt.setScalar(ut===X?1:0)),ks.value=X?0:.4,Z.position.set(0,T,ne),Z.update(n,s);let pe=24,Te=Array.from({length:9},()=>[0,0,0]),Me=new Float32Array(pe*pe*4),Ie=0;for(let vt=0;vt<6;vt++){n.readRenderTargetPixels(B,0,0,pe,pe,Me,vt);for(let ut=0;ut<pe;ut++)for(let Ge=0;Ge<pe;Ge++){let et=(Ge+.5)/pe*2-1,Oe=(ut+.5)/pe*2-1,Ke=[[-1,-Oe,et],[1,-Oe,-et],[-et,1,Oe],[-et,-1,-Oe],[-et,-Oe,1],[et,-Oe,-1]][vt],it=Math.hypot(...Ke),[Tt,It,yt]=Ke.map(zt=>zt/it),ft=4/(it*it*it*pe*pe);Ie+=ft;let Zt=[.282095,.488603*It,.488603*yt,.488603*Tt,1.092548*Tt*It,1.092548*It*yt,.315392*(3*yt*yt-1),1.092548*Tt*yt,.546274*(Tt*Tt-It*It)],vn=(ut*pe+Ge)*4;for(let zt=0;zt<9;zt++)for(let An=0;An<3;An++)Te[zt][An]+=Ei(Me[vn+An],40)*Zt[zt]*ft}}ue.push(Te)}return ue},he=x=>{for(let T in D)D[T].visible=T===x;I&&(I.visible=x==="v")},H=at(1,1,1),re=(x,T,ne,ue,X,pe)=>[H,x,T,ne,ue,X,pe,H],$={haut:u,druckT:v},ie=[ns({...$,kopf:"mamba",morph:1,pal:re(at(.014,.014,.016),at(.011,.012,.015),at(.75,.75,.73),at(.02,.024,.032),at(.018,.013,.01),at(.7,.52,.41)),gold:1,druck:-1,teile:["haende","dekollete","hoodie","kapuze","kordel","tasche","trainer","streifen","schuh","senkel","muetze_m","bommel","brille_m","kette_m","panzer_m","schmuck"],pelze:["bart_m","braue_m"]}),ns({...$,kopf:"jeko",morph:1,druck:1,pal:re(at(.13,.045,.42),at(.1,.105,.12),at(.75,.18,.02),at(.55,.012,.03),at(.055,.028,.013),at(.86,.72,.64)),teile:["haende","dekollete","hoodie","kapuze","kordel","tasche","shorts","beine","schuh","senkel","hoerer_j","kette_m","panzer_m","schmuck"],gold:1,pelze:["haar_j","bart_sj","braue_j"],groesse:1.05}),ns({...$,kopf:"maho",morph:1,druck:0,pal:re(at(.42,.012,.022),at(.035,.065,.17),at(.75,.75,.73),at(.48,.012,.022),at(.02,.012,.008),at(.66,.48,.36)),teile:["haende","arme","dekollete","trikot","kragen_t","jeans","schuh","senkel","kappe_m","kette_t","kette_h","panzer_t","schmuck"],gold:1,pelze:["haar_h","bart_sh","bart_z","braue_h"],groesse:.98})],we=(x,T,ne,ue=-1,X=1,pe)=>ns({...$,haut:x==="afro"?d:u,kopf:x+(t>1,"_g"),druck:ue,pal:ne,teile:["haende_g","schuh_g",...T],pelze:pe,groesse:X}),me=at(.03,.03,.034),Je=at(.72,.72,.7),oe=at(.78,.62,.52),Ae=at(1,1,1),Ue=at(.55,.38,.27),Y=[we("afro",["puffer_g","kragen_p","trainer_g","muetze_a","kette_p"],re(at(.55,.17,.01),me,Je,me,me,Ae)),we("neutral",["hoodie_g","kapuze","jeans_g","muetze_n","brille_n"],re(at(.02,.09,.055),at(.04,.06,.13),Je,at(.02,.09,.055),me,Ue),3),we("afro",["trikot_g","arme_g","shorts_g","beine_g","kappe_a"],re(Je,me,at(.5,.01,.02),me,me,Ae),6,1.03),we("neutral",["puffer_g","kragen_p","jeans_g","kappe_n"],re(at(.02,.05,.28),me,Je,Je,me,oe),-1,.96),we("neutral",["hoodie_g","kapuze","trainer_g","hoerer_n","brille_n"],re(at(.35,.33,.3),me,at(.4,.02,.02),at(.02,.02,.02),at(.05,.03,.01),oe),4,1.01,["haar_n"]),we("neutral",["trikot_g","arme_g","jeans_g","kappe_n","bart_n".slice(0,0)||"brille_n"],re(me,me,me,me,me,Ue),5,1.02),we("neutral",["puffer_g","kragen_p","trainer_g","brille_n","hoerer_n"],re(at(.05,.05,.055),at(.06,.055,.05),Je,me,at(.25,.24,.22),oe),7,.99,["haar_n"]),we("afro",["trikot_g","arme_g","jeans_g","hoerer_n".replace("_n","_n")],re(me,at(.05,.05,.06),Je,me,me,Ae),5,1)],be=ns({frau:1,haut:f,druckT:v,druck:8,kopf:"michelle",morph:1,iris:at(.05,.13,.05),pal:re(at(.012,.045,.26),H,at(.012,.012,.016),at(.014,.03,.13),at(.115,.03,.01),at(.96,.9,.86)),teile:["haende_f","dekollete_f","anzug_f","zip_f","stiefel_f","sohle_f","creolen_f","reifen_f","guertel_f","kappe_f","brille_f"],pelze:["braue_f","haar_f"],groesse:1.02}),ke=i.figur||[1,3,2,0,0,2,3,1,5,1,10,0,0,0],qt=ke[0],qe=qt>2,_t=Ws(Q1[qt]),Lt=qe?at(.105,.045,.022):at(.66,.42,.3),lt=ke[5],ht=lt===2?["muetze_n"]:lt===6?["hoerer_n"]:lt?["kappe_n"]:[],gt=[["hoodie","kapuze","kordel","tasche"],["trikot","kragen_t","arme","dekollete"],["puffer","kragen_p"]][ke[7]%3],un=[["jeans"],["trainer"],["shorts","beine"]][ke[9]%3],st=ns({...$,haut:qe?d:u,kopf:"neutral",morph:1,druck:ke[7]%3===2?-1:2,pal:re(Ws(ic[ke[8]%14]),Ws(ic[ke[10]%14]),Ws(ic[ke[11]%14]),Ws(ic[ke[6]%14]),Ws(e_[ke[2]%10]),at(Yn(_t.r/Lt.r,.2,1.5),Yn(_t.g/Lt.g,.2,1.5),Yn(_t.b/Lt.b,.2,1.6))),teile:["haende","schuh","senkel",...gt,...un,...ht,...ke[3]?["brille_n"]:[],...ke[16]===3?["kette_t"]:[]],pelze:["braue_n",...ke[1]&&lt!==2&&(!lt||lt===6)?["haar_n"]:ke[1]?["haar_u"]:[],...ke[4]?["bart_n"]:[]]});st.o.pelze.length;let Ft=[...ie,...Y,st,be];t<2&&Y.forEach(x=>x.fern.castShadow=!1),Ft.forEach(x=>{x.g.visible=!1,x.boden=(x.o.frau?.856:.8347)*(x.o.groesse||1),s.add(x.g),x.pelz=x.netze.find(T=>T!==x.fern&&!x.nah.includes(T)),x.haare=[...x.o.pelze||[],...x===be?["wimper_f"]:[]].map(T=>Qd(T,x,x.o.pal[5],{teil:(x===st||x===be||ie.includes(x)?1:.4)*(t>1?1:t?.6:.3)})),x.haare.forEach(T=>s.add(T))});let tt={},Vt=(x,T=x,ne={})=>{let ue=Hd(x,{haut:u,druckT:v,...ne});return ue.visible=!1,s.add(ue),tt[T]=ue,ue},dt=re(at(.1,.01,.22),H,H,H,H,H),Dt=new ui;s.add(Dt),Dt.visible=!1;let k=Vt("auto","auto",{pal:dt,lack:1});Dt.add(k),k.visible=!0;let Xt=k.material.userData.u.lampe.value,At=[[.86,1.52],[-.86,1.52],[.86,-1.42],[-.86,-1.42]].map(([x,T],ne)=>{let ue=Vt("rad","rad"+ne);return ue.visible=!0,ue.position.set(x,.34,T),Dt.add(ue),ue});{let x=document.createElement("canvas");x.width=600,x.height=400;let T=x.getContext("2d");T.fillStyle="#e8e8e4",T.font="400 74px Dreh,Impact,sans-serif",T.textAlign="center",T.fillText("ULTIMATES",300,96),T.font="700 40px Inter,sans-serif",T.fillText("SZENE 7   TAKE 99",300,196),T.fillText("REGIE  M. FUCHS",300,276),T.fillText("BAHNHOF LUZERN",300,352);for(let X of[126,222,300])T.fillRect(24,X,552,4);let ne=new zi(x),ue=new Mt(new tn(.29,.193),new ti({map:ne,transparent:!0,roughness:.9}));ue.visible=!1,ue.position.set(.0204,1.42,.4668),ue.rotation.y=.06,s.add(ue),tt.schrift=ue}let Nt={value:new Be(9,8.6,8)};for(let x of["kamera","megafon","klappe","klappe_arm","blaster","stuhl","stange"])Vt(x);Vt("kamera","kamera2"),Vt("stange","stange2"),Vt("stange","stabSpiel");for(let x=0;x<3;x++)Vt("softbox","sb"+x,{lampF:Nt.value});for(let x=0;x<4;x++)Vt("fresnel","fr"+x,{lampF:Nt.value});for(let x=0;x<6;x++)Vt("taube","ta"+x);let Ee=new Mt(new tn(3.6,6.6),new Yt({transparent:!0,depthWrite:!1,blending:ni,uniforms:{f:{value:new Be}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform vec3 f;void main(){vec2 q=abs(u)-vec2(.42,.62);float d=length(max(q,0.))+min(max(q.x,q.y),0.);float a=exp(-abs(d)*7.);gl_FragColor=vec4(f*a*(1.-smoothstep(.75,1.,max(abs(u.x),abs(u.y)))),1.);}"}));Ee.rotation.x=-St/2,Ee.position.y=.015,Dt.add(Ee),$d(Dt);let $t=(()=>{let x=document.createElement("canvas");x.width=1536,x.height=512;let T=x.getContext("2d"),ne=(Te,Me)=>{T.save(),T.translate(Te%3*512,Hi(Te/3)*256),T.beginPath(),T.rect(0,0,512,256),T.clip(),Me(),T.restore()};ne(0,()=>{T.fillStyle="#d5121e",T.fillRect(0,0,512,256),T.fillStyle="#fff",T.fillRect(226,48,60,160),T.fillRect(176,98,160,60)}),ne(1,()=>{T.fillStyle="#1f6fd0",T.fillRect(0,0,256,256),T.fillStyle="#f6f7fa",T.fillRect(256,0,256,256)});let ue=(Te,Me,Ie)=>{T.fillStyle="#fff",T.beginPath(),T.moveTo(Te-Ie*.42,Me-Ie*.5),T.lineTo(Te+Ie*.42,Me-Ie*.5),T.lineTo(Te+Ie*.3,Me+Ie*.6),T.lineTo(Te-Ie*.3,Me+Ie*.6),T.fill(),T.beginPath(),T.roundRect(Te-Ie*.5,Me-Ie*.68,Ie,Ie*.2,Ie*.05),T.fill(),T.fillStyle="#b4141e",T.fillRect(Te-Ie*.38,Me-Ie*.12,Ie*.76,Ie*.34)};ne(2,()=>{T.fillStyle="#b4141e",T.fillRect(0,0,512,256),ue(256,130,150)});let X=(Te,Me,Ie,vt)=>{T.fillStyle=vt;for(let[ut,Ge]of[[-90,1],[-50,.9],[-130,.9],[-12,.7],[-168,.7],[22,.42],[158,.42]]){let et=ut*St/180,Oe=[],Ke=[];for(let it=0;it<13;it++){let Tt=it/12,It=Ye(St*Tt**.8)*.13*Ge*Ie*(1+.25*(it%2)),yt=Te+mn(et)*Tt*Ge*Ie,ft=Me+Ye(et)*Tt*Ge*Ie;Oe.push([yt-Ye(et)*It,ft+mn(et)*It]),Ke.push([yt+Ye(et)*It,ft-mn(et)*It])}T.beginPath(),[...Oe,...Ke.reverse()].forEach((it,Tt)=>Tt?T.lineTo(...it):T.moveTo(...it)),T.fill()}T.fillRect(Te-4,Me,8,Ie*.42)};ne(3,()=>{let Te=T.createLinearGradient(0,0,512,0);Te.addColorStop(0,"#0d8a3c"),Te.addColorStop(.5,"#f2c410"),Te.addColorStop(1,"#d0141e"),T.fillStyle=Te,T.fillRect(0,0,512,256),X(256,160,120,"#0a2814")}),ne(4,()=>{T.fillStyle="#0d0d10",T.fillRect(0,0,512,256),T.fillStyle="#f4f2ea",T.beginPath(),T.arc(256,104,70,0,7),T.fill(),T.beginPath(),T.roundRect(214,140,84,62,12),T.fill(),T.fillStyle="#0d0d10";for(let Te of[-1,1])T.beginPath(),T.ellipse(256+Te*28,108,19,22,Te*.2,0,7),T.fill();T.beginPath(),T.moveTo(256,128),T.lineTo(246,148),T.lineTo(266,148),T.fill();for(let Te=0;Te<5;Te++)T.fillRect(224+Te*15,168,4,34)}),ne(5,()=>{T.fillStyle="#3a12a0",T.fillRect(0,0,512,256),T.fillStyle="#ffd24a",T.font='900 92px "Dela Gothic One",Impact,sans-serif',T.textAlign="center",T.textBaseline="middle",T.fillText("ULTIS",256,134)});let pe=new zi(x);return pe.anisotropy=8,pe.colorSpace=Rn,pe})(),nt=x=>{let T=new tn(1.35,.82,26,12);T.translate(.675+.012,1.3,0);let ne={ze:{value:0},wu:{value:1}},ue=new ti({map:$t.clone(),side:wn,roughness:.75});ue.map.repeat.set(1/3,1/2),ue.map.offset.set(x%3/3,x<3?.5:0),ue.map.needsUpdate=!0,ue.emissive=new Be(.1,.1,.1),ue.emissiveMap=ue.map,ue.onBeforeCompile=pe=>{Object.assign(pe.uniforms,ne,{sh:Gi.sh}),pe.vertexShader=`uniform float ze;uniform float wu;
`+pe.vertexShader.replace("#include <beginnormal_vertex>","float fx=position.x/1.35;float ph=position.x*5.2-ze*7.5;float am=.115*fx*wu;vec3 objectNormal=normalize(vec3(-am*5.2*cos(ph+position.y*1.6),-am*1.6*cos(ph+position.y*1.6),1.));").replace("#include <begin_vertex>","vec3 transformed=position+vec3(-.06*fx*fx*wu*(1.+.5*sin(ze*3.)),-.10*fx*fx+.03*fx*sin(ph*.7),am*sin(ph+position.y*1.6)+am*.4*sin(ph*2.1+position.y*4.));"),pe.fragmentShader=`uniform vec3 sh[9];
`+pe.fragmentShader.replace("#include <aomap_fragment>","{vec3 wn=inverseTransformDirection(normal,viewMatrix);reflectedLight.indirectDiffuse+=max(vec3(0.),sh[0]*.886+1.023*(sh[1]*wn.y+sh[2]*wn.z+sh[3]*wn.x))*material.diffuseColor*.55;}")},ue.customProgramCacheKey=()=>"fahne";let X=new Mt(T,ue);return X.castShadow=!0,X.frustumCulled=!1,X.visible=!1,X.userData.u=ne,s.add(X),X},We=[0,1,2,3,4,5,0,1,2,5,1,3,4,2].map(nt),R=nt(0),_=(()=>{let ne=new Sn,ue=new Float32Array(560*3),X=new Float32Array(560*3),pe=new Float32Array(560*2),Te=[];for(let Ge=0;Ge<55;Ge++)for(let et=0;et<10;et++){let Oe=Ge*10+et,Ke=Ge*10+(et+1)%10;Te.push(Oe,Ke,Oe+10,Ke,Ke+10,Oe+10)}for(let Ge=0;Ge<56;Ge++)for(let et=0;et<10;et++)pe.set([Ge/56,et/10],(Ge*10+et)*2);ne.setAttribute("position",new Pt(ue,3)),ne.setAttribute("normal",new Pt(X,3)),ne.setAttribute("uv",new Pt(pe,2)),ne.setIndex(Te);let Me=new Bi({color:at(.012,.013,.016),roughness:.28,clearcoat:.6,clearcoatRoughness:.25});Me.onBeforeCompile=Ge=>{Object.assign(Ge.uniforms,{sh:Gi.sh}),Ge.fragmentShader=`uniform vec3 sh[9];varying vec2 sU;
`+Ge.fragmentShader.replace("#include <normal_fragment_maps>","{vec2 q=sU*vec2(230.,14.);q.x+=.5*mod(floor(q.y),2.);vec2 c=fract(q)-.5;normal=normalize(normal+.35*vec3(c.x,c.y,0.)*smoothstep(.1,.5,length(c)));diffuseColor.rgb*=.6+.8*(1.-smoothstep(.2,.55,length(c)));}").replace("#include <aomap_fragment>","{vec3 wn=inverseTransformDirection(normal,viewMatrix);reflectedLight.indirectDiffuse+=max(vec3(0.),sh[0]*.886+1.023*(sh[1]*wn.y+sh[2]*wn.z+sh[3]*wn.x))*material.diffuseColor*.32;}"),Ge.vertexShader=`varying vec2 sU;
`+Ge.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sU=uv;`)},Me.customProgramCacheKey=()=>"schlange";let Ie=new Mt(ne,Me);Ie.castShadow=!0,Ie.frustumCulled=!1,Ie.visible=!1,s.add(Ie);let vt=[0,1].map(()=>{let Ge=new Mt(new qr(.0034,8,6),new ji({color:at(.9,.5,.02)}));return Ie.add(Ge),Ge}),ut=new Mt(new Ti(.004,.0015,.05),new ji({color:at(1.2,.02,.03)}));return Ie.add(ut),{s:Ie,neu(Ge,et){let Oe=Ge.b,Ke=(An,Pn,or,Zn)=>new U(Pn,or,Zn).applyMatrix4(Oe[Bt[An]].matrixWorld),it=Ye(et*1.3),Tt=[Ke("LeftArm",.1,-.16+.02*it,.04),Ke("LeftArm",.05,-.02,.085),Ke("LeftShoulder",.13,.085,.045),Ke("Neck",.085,.03,-.045),Ke("Neck",-.015,.035,-.125),Ke("Neck",-.115,.02,-.05),Ke("RightShoulder",-.13,.095,.075),Ke("RightShoulder",-.15,0,.17),Ke("RightShoulder",-.14+.02*it,-.1,.19),Ke("RightShoulder",-.09+.03*it,-.15+.02*Ye(et*2),.225),Ke("RightShoulder",-.05+.05*it,-.1+.02*Ye(et*2),.29),Ke("RightShoulder",-.04+.08*it,-.05+.03*Ye(et*2),.36)],It=new ba(Tt,!1,"centripetal"),yt=new U(0,1,0),ft=new U,Zt=new U,vn=new U,zt=new U;for(let An=0;An<56;An++){let Pn=An/55;It.getPointAt(Pn,ft),It.getTangentAt(Pn,Zt),vn.crossVectors(Zt,yt).normalize(),zt.crossVectors(vn,Zt).normalize(),yt.copy(zt);let or=(.021*kt(0,.35,Pn)+.004)*(Pn>.9?V(1,1.32,Ye((Pn-.9)*10*St)):1)*(Pn>.985?.45:1)*(Pn>.86&&Pn<.92?.86:1),Zn=Pn>.9?.72:1;for(let yi=0;yi<10;yi++){let oi=yi/10*2*St,Xi=mn(oi),Ci=Ye(oi),Ii=(An*10+yi)*3;for(let[Pi,bi,Jn]of[[0,vn.x,zt.x],[1,vn.y,zt.y],[2,vn.z,zt.z]])ue[Ii+Pi]=ft.getComponent(Pi)+(bi*Xi+Jn*Ci*Zn)*or,X[Ii+Pi]=bi*Xi+Jn*Ci}An===53&&(vt[0].position.copy(ft).addScaledVector(vn,.021).addScaledVector(zt,.01),vt[1].position.copy(ft).addScaledVector(vn,-.021).addScaledVector(zt,.01)),An===55&&(ut.position.copy(ft).addScaledVector(Zt,.02),ut.lookAt(ft.clone().add(Zt)),ut.visible=et*1.6%1<.28)}ne.attributes.position.needsUpdate=ne.attributes.normal.needsUpdate=!0}}})(),J=(()=>{let T=new Uint8Array(65536),ne=[...Array(4)].map((X,pe)=>{let Te=4<<pe,Me=Array.from({length:Te*Te},Math.random);return(Ie,vt)=>{Ie*=Te,vt*=Te;let ut=Hi(Ie),Ge=Hi(vt),et=Ie-ut,Oe=vt-Ge;et=et*et*(3-2*et),Oe=Oe*Oe*(3-2*Oe);let Ke=(it,Tt)=>Me[it%Te+Tt%Te*Te];return V(V(Ke(ut,Ge),Ke(ut+1,Ge),et),V(Ke(ut,Ge+1),Ke(ut+1,Ge+1),et),Oe)}});for(let X=0;X<128;X++)for(let pe=0;pe<128;pe++){let Te=pe/128,Me=X/128,Ie=1-Ei(1,Math.hypot(Te-.5,Me-.5)*2),vt=ne[0](Te,Me)*.5+ne[1](Te,Me)*.25+ne[2](Te,Me)*.15+ne[3](Te,Me)*.1,ut=(X*128+pe)*4;T[ut]=T[ut+1]=T[ut+2]=255,T[ut+3]=255*Yn(kt(0,.7,Ie)*(vt*1.9-.45))}let ue=new fi(T,128,128);return ue.magFilter=pn,ue.minFilter=pi,ue.generateMipmaps=!0,ue.needsUpdate=!0,ue})(),_e=t?26:12,le=new $n(new tn(1,1),new Yt({transparent:!0,depthWrite:!1,uniforms:{t:{value:J},f1:{value:new Be},f2:{value:new Be},f3:{value:new Be},st:{value:1}},vertexShader:"attribute vec4 d;varying vec2 u;varying float a;varying float m;varying vec3 w;void main(){vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);float q=cos(d.x),s=sin(d.x);vec2 p=mat2(q,s,-s,q)*position.xy*d.y;u=uv;a=d.z*smoothstep(.25,1.6,-c.z);m=d.w;c.xy+=p;w=vec3(uv-.5,0.);gl_Position=projectionMatrix*c;}",fragmentShader:"varying vec2 u;varying float a;varying float m;uniform sampler2D t;uniform vec3 f1;uniform vec3 f2;uniform vec3 f3;uniform float st;void main(){float k=texture2D(t,u).a*a*st;vec3 c=mix(f1,f2,m)*(.6+.8*u.y)+f3*.5;gl_FragColor=vec4(c,k);}"}),_e);le.geometry.setAttribute("d",new ei(new Float32Array(_e*4),4)),le.frustumCulled=!1,le.renderOrder=5,s.add(le);let Ce=new Yt({transparent:!0,depthWrite:!1,blending:ni,side:wn,uniforms:{ra:{value:M},ze:jl},vertexShader:"attribute vec3 f;varying vec3 vF;varying vec2 u;varying float k;varying vec3 vp;void main(){u=uv;vF=instanceColor;vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vec3 n=normalize(mat3(instanceMatrix)*normal);k=abs(dot(n,normalize(cameraPosition-w.xyz)));vp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"varying vec3 vF;varying vec2 u;varying float k;varying vec3 vp;uniform sampler2D ra;uniform float ze;void main(){float n=texture2D(ra,vec2(vp.x+vp.z,vp.y)*.09+vec2(ze*.02,-ze*.012)).a*.7+.55*texture2D(ra,vec2(vp.x-vp.z,vp.y)*.21+ze*.03).g;gl_FragColor=vec4(vF*pow(max(k,0.),2.2)*pow(max(u.y,0.),1.6)*n*.55,1.);}"}),Pe=new mr(.06,1,1,28,1,!0);Pe.translate(0,-.5,0);let A=10,L=new $n(Pe,Ce,A);L.instanceColor=new ei(new Float32Array(A*3),3),L.frustumCulled=!1,L.renderOrder=6,s.add(L);let ee=new $n(new tn(1,1),new Yt({transparent:!0,depthWrite:!1,blending:ni,uniforms:{},vertexShader:"varying vec2 u;varying vec3 f;void main(){u=uv*2.-1.;f=instanceColor;vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);float s=length(instanceMatrix[0].xyz);c.xy+=position.xy*s;c.z+=.12;gl_Position=projectionMatrix*c;}",fragmentShader:"varying vec2 u;varying vec3 f;void main(){float d=length(u);float a=exp(-d*7.)*1.2+exp(-d*2.6)*.10*(1.-smoothstep(.7,1.,d));gl_FragColor=vec4(f*a,1.);}"}),A);ee.instanceColor=new ei(new Float32Array(A*3),3),ee.frustumCulled=!1,ee.renderOrder=7,s.add(ee);let ce=(x,T,ne,ue)=>{let X=new $n(ne,T,x);return X.geometry.setAttribute("s",new ei(new Float32Array(Array.from({length:x*4},(pe,Te)=>Xn(Te+53*x))),4)),X.frustumCulled=!1,X.renderOrder=ue,X.visible=!1,s.add(X),X},E=ce(150,new Yt({transparent:!0,depthWrite:!1,blending:ni,uniforms:{t:{value:J},ze:{value:0},an:{value:0},x:{value:[new U,new U,new U,new U]}},vertexShader:"attribute vec4 s;uniform float ze;uniform float an;uniform vec3 x[4];varying vec2 u;varying float l;varying float a;void main(){u=uv;l=fract(s.x+ze*(1.5+s.y*.6));int k=int(s.z*3.999);vec3 p=x[k];float h=l*4.4*an;p.y+=h;p.x+=(s.w-.5)*(.12+l*.9)*an;p.z+=(s.y-.5)*(.12+l*.7)*an;vec4 c=viewMatrix*vec4(p,1.);float q=s.w*6.28+ze*3.*(s.y-.5);c.xy+=mat2(cos(q),sin(q),-sin(q),cos(q))*position.xy*(.35+l*1.7)*an;a=smoothstep(0.,.08,l)*(1.-l)*an;gl_Position=projectionMatrix*c;}",fragmentShader:"uniform sampler2D t;varying vec2 u;varying float l;varying float a;void main(){float k=texture2D(t,u).a;k=k*k*a;vec3 f=mix(vec3(9.,4.6,1.3),vec3(3.4,.55,.05),smoothstep(.1,.7,l));gl_FragColor=vec4(f*k,1.);}"}),new tn(1,1),8),G=ce(420,new Yt({transparent:!0,depthWrite:!1,blending:ni,uniforms:{ze:{value:0},an:{value:0},x:{value:[new U,new U]}},vertexShader:"attribute vec4 s;uniform float ze;uniform float an;uniform vec3 x[2];varying float a;varying vec2 u;vec3 ort(float l){vec3 p=x[s.z>.5?1:0];vec3 v=vec3((s.x-.5)*3.4,4.6+s.y*3.6,(s.w-.5)*3.4);float t=l*1.35;return p+v*t-vec3(0.,4.9*t*t,0.);}void main(){u=uv;float l=fract(s.w*7.3+s.x+ze*.75);vec4 c=viewMatrix*vec4(ort(l),1.),d=viewMatrix*vec4(ort(l+.018),1.);vec2 r=normalize(d.xy-c.xy+1e-5);float L=length(d.xy-c.xy)+.012;c.xy+=r*position.y*L*1.4+vec2(-r.y,r.x)*position.x*.012;a=(1.-l*l)*an*step(s.y,an);gl_Position=projectionMatrix*c;}",fragmentShader:"varying float a;varying vec2 u;void main(){gl_FragColor=vec4(vec3(9.,5.2,2.)*a*(1.-abs(u.x*2.-1.)),1.);}"}),new tn(1,1),9),j=ce(520,new Yt({side:wn,uniforms:{ze:{value:0},an:{value:0},li:{value:new Be(1,1,1)},m:{value:new U}},vertexShader:"attribute vec4 s;uniform float ze;uniform vec3 m;varying vec3 f;varying float n;void main(){float l=ze*(.55+s.y*.35);vec3 p=m+vec3((s.x-.5)*13.+sin(ze*1.3+s.w*20.)*.35,8.5-mod(l+s.z*8.5,8.5),(s.w-.5)*11.+cos(ze*1.1+s.x*20.)*.35);float a=ze*(3.+s.x*5.)+s.y*9.,b=ze*(2.+s.w*4.)+s.z*9.;vec3 q=vec3(position.xy*vec2(.045,.028),0.);q=mat3(cos(b),0.,-sin(b),0.,1.,0.,sin(b),0.,cos(b))*(mat3(1.,0.,0.,0.,cos(a),sin(a),0.,-sin(a),cos(a))*q);n=abs(cos(a)*cos(b));f=s.z<.3?vec3(1.,.72,.12):s.z<.5?vec3(.9,.03,.08):s.z<.7?vec3(.1,.75,.25):s.z<.85?vec3(.1,.35,1.):vec3(.95);gl_Position=projectionMatrix*viewMatrix*vec4(p+q,1.);}",fragmentShader:"varying vec3 f;varying float n;uniform vec3 li;void main(){gl_FragColor=vec4(f*li*(.25+1.1*pow(max(n,0.),3.)),1.);}"}),new tn(1,1),2),F={t:0,b:0,s:0,sp:0,k:0,breit:1},ge=(x=0,T=5)=>{let ne=((F.s+x)%1+1)%1;return Math.exp(-ne*T)},xe=(x=0,T=4)=>{let ne=((F.s+x)/2%1+1)%1;return Math.exp(-ne*2*T)},Se=new U,se=new U,Xe=new U,fe=new hn,ve=new hn,Ze=new hn,Ht=new hn,nn=new U(0,0,1),rn=(x,T)=>{let ne=x.b[Bt[T]];return ne.updateWorldMatrix(!0,!1),ne};function is(x,T){x.parent.getWorldQuaternion(Ze),Ht.copy(Ze).invert(),x.quaternion.premultiply(Ht.multiply(T).multiply(Ze))}function fc(x,T,ne=.8){let ue=rn(x,"Head");ue.getWorldPosition(Se),ue.getWorldQuaternion(fe),se.copy(nn).applyQuaternion(fe),Xe.copy(T).sub(Se).normalize();let X=se.angleTo(Xe);ve.setFromUnitVectors(se,Xe),X>1.15&&(ne*=In(0,1-(X-1.15)/.8)),ne*=Ei(1,.95/In(X,.01));let pe=new hn;is(x.b[Bt.Neck],pe.clone().slerp(ve,ne*.42)),rn(x,"Head").getWorldQuaternion(fe),se.copy(nn).applyQuaternion(fe),ve.setFromUnitVectors(se,Xe),is(x.b[Bt.Head],pe.clone().slerp(ve,ne*.75))}let dc={};function Ri(x,T,ne,ue,X=1,pe){let Te=rn(x,T+"Arm"),Me=x.b[Bt[T+"ForeArm"]],Ie=x.b[Bt[T+"Hand"]],vt=x.o.groesse||1,ut=Me.position,Ge=Ie.position,et=ut.length()*vt,Oe=Ge.length()*vt,Ke=new U().setFromMatrixPosition(Te.matrixWorld),it=ne.clone().sub(Ke),Tt=Yn(it.length(),Gs(et-Oe)+.003,(et+Oe)*.978);it.normalize();let It=Yn((et*et+Tt*Tt-Oe*Oe)/(2*et*Tt),-1,1),yt=ue.clone().addScaledVector(it,-ue.dot(it)).normalize(),ft=Ke.clone().addScaledVector(it,et*It).addScaledVector(yt,et*Math.sqrt(In(0,1-It*It))),Zt=Ke.clone().addScaledVector(it,Tt),vn=(zt,An,Pn)=>{zt.parent.updateWorldMatrix(!0,!1),zt.parent.getWorldQuaternion(fe);let or=An.clone().normalize().applyQuaternion(fe);ve.setFromUnitVectors(or,Pn);let Zn=fe.clone().invert().multiply(ve).multiply(fe);zt.quaternion.slerp(Zn,X),zt.updateMatrixWorld(!0)};vn(x.b[Bt[T+"Arm"]],ut,ft.clone().sub(Ke).normalize()),vn(Me,Ge,Zt.clone().sub(ft).normalize()),pe?(Me.getWorldQuaternion(fe),Ie.quaternion.slerp(fe.invert().multiply(pe),X)):Ie.quaternion.slerp(new hn,X*.7),Ie.updateMatrixWorld(!0)}let Wi=(x,T)=>g[Yn(x,0,g.length/2-1)*2+T]/255,Nr=0;function Ya(x,T,ne){let ue=T.c||"steh",X=F.sp,pe=x.b,Te=Bt,Me=x.lauf??(x.lauf={zeit:-9,pose:pe.map(yt=>yt.quaternion.clone()),start:pe.map(yt=>yt.quaternion.clone()),ort:new U,von:new U,anker:new U}),Ie=X-Me.zeit;Me.sz===F.schnitt&&Ie>=0&&Ie<.23?(ue!==Me.c||Math.floor(ne/Me.dauer)!==Me.loop)&&(Me.wechsel=X,Me.von.copy(Me.ort),pe.forEach((yt,ft)=>Me.start[ft].copy(Me.pose[ft]))):(Me.wechsel=-9,Me.seite=null),Me.dauer=Wd(x,ue,ne,1,!!T.weg),Me.loop=Math.floor(ne/Me.dauer);let ut=Ft.indexOf(x),Ge=Xn(ut+23)*6.28,et=ue.startsWith("gang"),Oe=F.s*St,Ke=ue==="steh",it=Ye(Oe*(Ke?.25:1)+Ge),Tt=new Ln;if(!T.ik&&!T.arm){pe[Te.Spine1].quaternion.multiply(ve.setFromEuler(Tt.set(.011*Ye(X*2.4+Ge),.026*it,-.017*it))),pe[Te.Neck].quaternion.multiply(ve.setFromEuler(Tt.set(.012*mn(Oe+Ge),.085*Hs(X*.67,ut),.018*it)));let yt=et?.024:Ke?.01:.019;pe[0].position.x+=yt*it;let ft=.014*Ye(X*(2.1+Xn(ut)*.3)+Ge);if(pe[Te.Spine].quaternion.multiply(ve.setFromEuler(Tt.set(ft,-.023*it,.015*it))),T.rap||Ke){let Zt=.032*Ye(Oe*.5+Ge-.42)+ft;pe[Te.LeftShoulder].quaternion.multiply(ve.setFromEuler(Tt.set(0,Zt,ft))),pe[Te.RightShoulder].quaternion.multiply(ve.setFromEuler(Tt.set(0,Zt,-ft)))}}if(x===be&&ue!=="steh"){let yt=Ys(),ft=Ye(Oe*.5),Zt=Ye(Oe-.35);pe[Te.Spine].quaternion.multiply(ve.setFromEuler(Tt.set(.04*Zt,.11*ft,yt===2?.09*ft:.035*Zt)));for(let[vn,zt]of[[Te.LeftArm,1],[Te.RightArm,-1]]){let An=yt===1?.28*(1+zt*ft):yt===2?.14*(1+Zt):.26*(1+ft);pe[vn].quaternion.multiply(ve.setFromEuler(Tt.set(.08*Zt,.08*ft,zt*An)))}}let It=kt(0,.19,X-Me.wechsel);It<1&&pe[0].position.lerp(Me.von,1-It),pe.forEach((yt,ft)=>{It<1&&yt.quaternion.slerp(Me.start[ft],1-It),Me.pose[ft].copy(yt.quaternion)}),Me.ort.copy(pe[0].position),Me.c=ue,Me.sz=F.schnitt,Me.zeit=X}let Ys=()=>F.b<20?1:F.b<44?2:3;function qi(x,T){if(!T){x.g.visible=!1;return}T.rap&&!F.star&&(F.star=x);let ne=x.g;ne.visible=!0,ne.position.set(T.x||0,x.boden+(T.y||0),T.z||0),ne.rotation.set(0,T.r||0,0);let ue=(F.s+(T.ab||0))*rp*(T.te||1);Ya(x,T,ue),x===be&&(x.mat.userData.u.druck.value.y=Ys());let X=x.b,pe=Bt,Te=T.wi??1,Me=.5+.5*mn((F.s+(T.n0||0)-.055)*St*2),Ie=new Ln;X[pe.Spine].quaternion.multiply(fe.setFromEuler(Ie.set(.046*Te*Me,.061*Te*Ye(F.s*St/2+(T.ab||0)),.03*Te*Ye(F.s*St)))),X[pe.Head].quaternion.multiply(fe.setFromEuler(Ie.set(.081*Te*Me-.034,.024*Ye(ue*2.7),.025*Te*Ye(F.s*St/2)))),T.arm&&T.arm(x);let vt=T.h||["locker","locker"],ut=Hi(F.s/2+(T.ab||0)),Ge=Oe=>Array.isArray(Oe)?Oe[(ut%Oe.length+Oe.length)%Oe.length]:Oe,et=F.s/2+(T.ab||0)-ut;for(let[Oe,Ke]of[["L",vt[0]],["R",vt[1]]])Array.isArray(Ke)&&et<.15?(Cn(x,Oe,Ke[(ut+Ke.length-1)%Ke.length]),Cn(x,Oe,Ge(Ke),kt(0,.15,et))):Cn(x,Oe,Ge(Ke));if(ne.updateMatrixWorld(!0),T.ik&&T.ik(x),T.bl!==0&&fc(x,T.ziel||a.position,T.bl??.8),x.kopf){let Oe=x.kopf.morphTargetInfluences,Ke=F.sp*30,it=Hi(Ke),Tt=Ke-it,It=(Jn,zr)=>V(Wi(it+Jn,zr),Wi(it+Jn+1,zr),Tt),yt=T.rap?It(0,0):0,ft=T.rap?kt(.06,.96,yt*.58+It(1,0)*.28+It(-1,0)*.14):0,Zt=It(0,1)*.56+It(1,1)*.28+It(2,1)*.16,vn=Ft.indexOf(x)+1,zt=F.t+Xn(vn)*13,Pn=zt/(2.8+.9*Xn(vn+4))%1,or=kt(0,.018,Pn)*(1-kt(.018,.052,Pn)),Zn=Ye(zt*2.05+Ye(zt*.86)*.7);Oe[0]=.014+.01*Zn+ft*(.68-.21*Zt),Oe[1]=ft*(1-Zt)*.46,Oe[2]=Ei(.9,ft*Zt*.48+(T.froh||0)*(.62+.1*Ye(zt*3.4))),Oe[3]=F.b>=58&&F.b<60?0:or,Oe[4]=T.boese??(T.rap?.29+.14*ft:.1),Oe[5]=T.hoch??.055+.045*Zn+(T.rap?.2*ft+.08*ge(0,3):0),T.mund&&T.mund(Oe);let yi=rn(x,"Head"),oi=Xe.copy(a.position);yi.worldToLocal(oi).normalize();let Xi=zt*1.3,Ci=Hi(Xi),Ii=kt(.03,.15,Xi-Ci),Pi=Jn=>V(Xn(Ci+Jn+vn*19),Xn(Ci+Jn+vn*19+1),Ii)-.5,bi=T.bl===0?0:.81;x.mat.userData.u.blick.value.set(Yn(oi.x*bi,-.28,.28)+.064*Pi(9),Yn(oi.y*bi,-.16,.16)+.039*Pi(31))}if(x.pelz&&(x.pelz.visible=!T.fern),!T.y&&!T.ik){let Oe=["Left","Right"].map(Zt=>{let vn=rn(x,Zt+"Foot").matrixWorld.elements[13],zt=rn(x,Zt+"ToeBase").matrixWorld.elements[13];return Ei(vn-.093,zt-.045)}),Ke=x.lauf,it=Ei(...Oe),Tt=Yn(-it,-.044,.062)*(1-kt(.03,.085,it));ne.position.y+=Tt;let It=Ke.seite!=null&&Oe[Ke.seite]<it+.016?Ke.seite:+(Oe[1]<Oe[0]),yt=Se.setFromMatrixPosition(x.b[pe[It?"RightToeBase":"LeftToeBase"]].matrixWorld);(Ke.seite!==It||it>.045)&&Ke.anker.copy(yt),Ke.seite=it>.045?null:It;let ft=se.subVectors(Ke.anker,yt).setY(0).clampLength(0,.082);ne.position.addScaledVector(ft,1-kt(.004,.045,it)),ne.updateMatrixWorld(!0)}for(let Oe of["Left","Right"])Nr<14&&(Se.setFromMatrixPosition(rn(x,Oe+"Foot").matrixWorld),se.setFromMatrixPosition(rn(x,Oe+"ToeBase").matrixWorld),$l.value[Nr++].set(V(Se.x,se.x,.46),V(Se.z,se.z,.46),.155,.86*Yn(1.05-Ei(Se.y-.095,se.y-.045)*6)));return x===ie[0]&&T.schlange!==0&&(_.s.visible=!0,_.neu(x,F.t)),x}let Tn=(x,T,ne,ue,X=0,pe=0,Te=0)=>{let Me=tt[x];return Me.visible=!0,Me.position.set(T,ne,ue),Me.rotation.set(pe,X,Te,"YXZ"),Me},pc=(x,T,ne,ue=[0,0,0],X=[0,0,0])=>{let pe=tt[x],Te=rn(T,ne+"Hand");Te.getWorldQuaternion(fe),Te.getWorldPosition(Se);let Me=se.set(...ue).applyQuaternion(fe);return pe.visible=!0,pe.position.copy(Se).add(Me),pe.quaternion.copy(fe).multiply(ve.setFromEuler(new Ln(...X,"YXZ"))),pe},si=(x,T,ne,ue=1,X=1)=>{Dt.visible=!0,Dt.position.set(x,0,T),Dt.rotation.y=ne;let pe=X*.043*Ye(F.s*St)**2,Te=X*.016*Ye(F.s*St/2-.38);k.position.y=pe,k.rotation.set(Te,0,X*.021*Ye(F.s*St-.34)),Xt.set(ue*26,2.4+ue*2.5*ge(0,3),1),Ee.material.uniforms.f.value.copy(P[1]).multiplyScalar(.36*(.45+.8*ge(0,3)))},vi=(x,T,ne="stange",ue=0,X=.75)=>{x.g.updateMatrixWorld(!0);let pe=Ye(F.s*St/2+ue),Te=x.g.rotation.y,Me=Xe.setFromMatrixPosition(rn(x,"Neck").matrixWorld).clone(),Ie=new U(-.26+pe*.2,.1+.1*mn(F.s*St+ue),.26).applyAxisAngle(xn.DEFAULT_UP,Te).add(Me);Ri(x,"Right",Ie,new U(-.8,-.6,-.1).applyAxisAngle(xn.DEFAULT_UP,Te)),Cn(x,"R","griff");let vt=Fr(x,"R",Se),ut=tt[ne];ut.visible=!0,ut.position.copy(vt),ut.rotation.set(-.12,Te,-pe*X,"YXZ"),T.visible=!0,T.position.copy(ut.position),T.quaternion.copy(ut.quaternion),T.scale.x=1,T.userData.u.ze.value=F.t,T.userData.u.wu.value=1},Zs=(x,T,ne,ue)=>{let X=Y[5];qi(X,{x,z:T,r:ne,c:"steh",ab:3,wi:.2,bl:0,eng:1});let pe=ne,Te=new U().setFromMatrixPosition(rn(X,"Head").matrixWorld),Me=tt.kamera;Me.visible=!0,Me.position.copy(Te).add(Se.set(-.17,-.02,.2).applyAxisAngle(xn.DEFAULT_UP,pe)),Me.rotation.set(0,pe,0),ue&&Me.lookAt(ue);let Ie=Se.set(.15,-.12,.16).applyQuaternion(Me.quaternion).add(Me.position).clone(),vt=Se.set(-.15,-.12,.16).applyQuaternion(Me.quaternion).add(Me.position).clone();Ri(X,"Left",Ie,new U(.5,-1,0).applyAxisAngle(xn.DEFAULT_UP,pe)),Ri(X,"Right",vt,new U(-.5,-1,0).applyAxisAngle(xn.DEFAULT_UP,pe)),Cn(X,"L","griff"),Cn(X,"R","griff")},Js=(x,T,ne,ue=1)=>{let X=Y[6];qi(X,{x,z:T,r:ne,c:"rap3",ab:9,wi:.6,bl:0,eng:1});let pe=ne,Te=new U().setFromMatrixPosition(rn(X,"Head").matrixWorld),Me=tt.megafon,Ie=Se.set(.02,-.06,.24).applyAxisAngle(xn.DEFAULT_UP,pe).add(Te).clone();ue&&(Ri(X,"Right",Ie,new U(-.8,-.8,0).applyAxisAngle(xn.DEFAULT_UP,pe)),Cn(X,"R","griff"),Me.visible=!0,Me.position.copy(Ie).add(Se.set(0,-.02,0)),Me.rotation.set(0,pe,0))},Ks=x=>x.forEach(([T,ne,ue],X)=>{let pe=Tn("ta"+X,T,0,ne,ue+.4*Ye(F.t*.7+X*2),kt(.55,.8,Ye(F.t*2.3+X*1.7)*.5+.5)*.55);pe.position.y=0}),vu=()=>{Tn("sb0",-3.6,0,1.2,2.2),Tn("sb1",3.8,0,.6,-2.3)},yr=ip({sz:s,D:tt,ding:Vt,cam:a,Z:F,G:P,puls:ge,puls2:xe,welt:rn,armIK:Ri,stell:qi,X:Y,M:ie,MI:be,FL:We,stufe:t,rauchT:J,schwenk:vi,requ:Tn,lin:at,W:H,P:re,hell:u,druckT:v,auto:si,AU:Dt}),ae=yr.A,y=i.parts||[2,0,1],N=ie[y[0]],W=ie[y[1]],z=ie[y[2]],Q=x=>ie.filter(T=>T!==x),ye=["zeig","hoernli","peace","offen"],De=["shaka","zeig","drei","hoernli"],de=["locker","offen","faust"],Fe=(x={})=>({c:"rap1",h:[ye,De],rap:1,...x}),He=(x={})=>({c:"rap2",h:[De,ye],rap:1,...x}),Qe=(x={})=>({c:"rap3",h:[ye,["offen","zeig"]],rap:1,...x}),pt=(x={})=>({c:"rap4",h:[["zeig","offen"],ye],rap:1,...x}),Ve=(x={})=>({c:"steh",wi:2.1,rap:1,bl:1,h:[ye,De],arm:T=>{let ne=ge(0,5),ue=new Ln;T.b[Bt.LeftShoulder].quaternion.multiply(fe.setFromEuler(ue.set(0,0,.1*ne))),T.b[Bt.RightShoulder].quaternion.multiply(fe.setFromEuler(ue.set(0,0,-.1*ne)))},...x}),Et={blau:[[1.1,.75,.42],[.25,.75,3.6],[3.4,.22,1.5]],pink:[[.9,.55,.4],[3.6,.28,1.7],[.35,.55,3.6]],gruen:[[.5,.75,.4],[.35,2.9,.75],[.25,.9,2.8]],rot:[[1,.45,.25],[3.8,.24,.12],[.9,.24,3]],gold:[[1.5,.95,.45],[3.4,1.7,.45],[.7,.9,2.6]],kalt:[[.55,.75,1.1],[.6,1.5,3],[1.1,1.7,2.6]],violett:[[.8,.5,.6],[1.5,.28,3.8],[.2,1.6,2.9]]},fn=()=>{let x=yr.v,T=tt.lila0,ne=.143+.0525;ae.berg(0,-2,.35),T.visible=!0,T.position.set(0,ne,-2),T.rotation.set(0,.4,0);let ue=tt.lila1;ue.visible=!0,ue.position.set(-.2,ne-.0285,-2.12),ue.rotation.set(0,1.4,.03);let X=x(-.023+.004*Ye(F.t*3),ne+.232,-2),pe=tt.flasche;pe.visible=!0,pe.rotation.set(0,.08,-2.02-.07*Ye(F.s*St/2),"YXZ"),pe.position.copy(X).sub(x(0,.236,0).applyEuler(pe.rotation)),yr.giessen(X,T)},jt=(x,T)=>{let ne=yr.v,ue=-.12,X=-4.6,pe=tt.riese,Te=tt.teller,Me=F.t*.4;for(let yt of[pe,Te])yt.visible=!0,yt.position.set(ue,0,X),yt.rotation.y=Me;pe.material.userData.u.lampe.value.x=V(x,T,F.k),Te.material.userData.u.lampe.value.z=3+3*ge(0,3);let Ie=be;ae.michelle(ue+.98,X+.1,-1.12,"steh",2,{eng:1,wi:1.5,bl:.32,froh:.7,arm:yt=>{let ft=new Ln;yt.b[Bt.LowerBack].quaternion.multiply(fe.setFromEuler(ft.set(.13,0,.05*Ye(F.s*St/2))))}});let Ge=F.s*St,et=1.02+.12*Ye(Ge*.5),Oe=.335+(et-.1)*.127,Ke=.95+.34*Ye(Ge),it=(yt,ft,Zt)=>ne(ue+Ye(yt)*(Oe+Zt),ft,X+mn(yt)*(Oe+Zt));Ri(Ie,"Left",it(Ke+.02,et-.005,.105),ne(.4,-1,.6),1),Cn(Ie,"L","latte");let Tt=.335+(1.09-.1)*.127;Ri(Ie,"Right",ne(ue+Ye(1.95)*(Tt+.05),1.12,X+mn(1.95)*(Tt+.05)),ne(1,-.8,-.5),1),Cn(Ie,"R","offen");let It=tt.butter;It.visible=!0,It.position.copy(it(Ke,et,.026)),It.rotation.set(0,Ke,.1*Ye(Ge*.5),"YXZ")},Ne=x=>x.forEach(([T,ne])=>qi(T,ne)),gn=[{b:0,s:"u",l:"kalt",h:x=>[3.2,kt(1.3,1.35,F.k*2)*(Ye(F.t*37)>-.2?1:.2)*1,kt(1.6,1.7,F.k*2)*(Ye(F.t*31)>-.3?1:.15)*1],key:.12,rim:.6,nebel:2.4,sp:[0,-19,0],c:x=>[V(.5,.1,x),V(.34,.62,x),V(-3.2,-5.6,x),0,1.1,-14,30],fo:9,f:()=>Ne([[N,{x:0,z:V(-15.5,-10.6,F.k),c:"gang1",h:de,bl:.2}],[W,{x:-1.05,z:V(-16.6,-11.9,F.k),c:"gang2",ab:3,h:de,bl:.2}],[z,{x:1.05,z:V(-16.4,-11.6,F.k),c:"gang3",ab:1,h:de,bl:.2}],[Y[0],{x:-2.1,z:V(-19,-14.6,F.k),c:"gang3",ab:3,bl:0}],[Y[1],{x:2.1,z:V(-19.2,-14.4,F.k),c:"gang1",ab:7,bl:0}]])},{b:2,s:"u",l:"blau",h:()=>[1.6,.9,.9],key:.5,rim:.9,nebel:1.5,sp:[0,-10.9,0],c:x=>[V(-.27,.21,x),.2,V(-6.25,-3.75,x),0,.32,V(-8.3,-5.8,x),34],fo:1.5,dof:1.1,f:()=>Ne([[N,{x:0,z:V(-8.2,-5.7,F.k),c:"gang3",bl:0}],[W,{x:-.95,z:V(-9.4,-7,F.k),c:"gang1",ab:2,bl:0}],[z,{x:.95,z:V(-9.2,-6.8,F.k),c:"gang2",ab:2,bl:0}]])},{b:3,s:"u",l:"pink",h:()=>[1.2,1.05,1.05],key:.9,rim:1,nebel:1,sp:[-1.98,-6.6,.26],c:x=>[2.75,1.35,V(-7.4,-4.4,x),-.6,1.18,V(-8.2,-5.2,x),40],fo:0,dof:.6,f:()=>Ne([[N,{x:.35,z:V(-8,-5.1,F.k),c:"gang2",h:de,eng:1,bl:.3}],[W,{x:-.7,z:V(-9,-6.1,F.k),c:"gang1",ab:2,h:de,eng:1,bl:.3}],[z,{x:-.3,z:V(-7.1,-4.1,F.k),c:"gang3",ab:1,h:de,eng:1,bl:.3}]])},{b:4,s:"p",l:"blau",h:()=>[1.9,1.15,1.15],key:.8,rim:1,nebel:1.2,sp:[-1.6,-1.6,.4],c:x=>[V(-2.4,-1.5,x),V(3.3,1.5,x),V(7.2,5.4,x),V(1.2,.4,x),1.2,-6,46],fo:7,f:()=>{Ne([[z,{x:.9,z:.6,c:"rap3",ab:2,h:de,r:.1}],[N,{x:1.9,z:-1.2,c:"gang3",te:0,ab:1,h:["locker","griff"],r:-.2}],[W,{x:-.4,z:-2.2,c:"froh",h:de}],[Y[0],{x:2.4,z:-3.4,c:"huhn",bl:.3}],[Y[2],{x:-1.05,z:-4.6,c:"ta2",bl:.3}],[Y[1],{x:1.29,z:-4.28,c:"rap4",ab:5,bl:.3}]]),Tn("blaster",2.3,0,.9,-.5)}},{b:5,s:"p",l:"violett",h:()=>[1.9,1.1,1.1],key:1,rim:1.2,nebel:.8,sp:[-.38,-2.2,.4],c:x=>[V(-.35,.25,x),1.62,V(1.55,1.25,x),.95,1.6,-.35,31],fo:0,dof:1.2,f:()=>Ne([[z,{x:.95,z:-.3,c:"steh",ab:2,wi:2.2,h:de,eng:1,bl:.55,froh:.2}],[Y[3],{x:2.1,z:-2.6,c:"rap3",ab:6,bl:0}],[Y[4],{x:-.6,z:-4,c:"maus1",bl:0}]])},{b:6,s:"v",l:"gold",h:()=>[1.2,.65,.65],key:.5,rim:1,nebel:1.6,sp:[1.3,-7.8,-.2],c:x=>[V(1.8,.7,x),V(.36,.55,x),V(1.2,.6,x),-.5,.75,-4.2,F.breit<1?50:34],fo:4.4,dof:.8,f:()=>{si(-.7,-5,.32,kt(.2,.24,F.k)*(F.k>.3&&F.k<.36?0:1),kt(.4,.6,F.k)*1.3),Ne([[W,{x:1.7,z:-3.7,c:"rap2",ab:4,h:de,eng:1}],[Y[2],{x:-3.35,z:-7,c:"rap4",ab:2,eng:1}]])}},{b:7,s:"p",l:"rot",h:()=>[1.9,1.2,1.2],key:.9,rim:1,nebel:.6,sp:[.2,-3.4,.2],c:x=>[V(1.1,1.5,x),V(.34,.3,x),V(1.75,1.55,x),1.75,.17,.8,30],fo:()=>1.02,dof:1.1,f:()=>{Tn("blaster",1.75,.012*ge(0,8),.8,-.12).scale.setScalar(1+.03*ge(0,7)),Ne([[z,{x:2.55,z:-.2,c:"rap3",bl:0,eng:1}],[Y[4],{x:.7,z:-1.6,c:"br2",ab:20,bl:0,eng:1}]])}},{b:7.5,s:"v",l:"kalt",h:()=>[1.1,.55*(1-F.k*.8),.55*(1-F.k*.8)],key:1.1,rim:.8,nebel:.8,sp:[-1.2,-6.4,0],c:x=>[0,1.5,1.4,0,1.48,-1,34],fo:x=>x<.72?.9:V(.9,3.2,kt(.72,.95,x)),dof:1.2,kz:[0,0,.5],f:()=>{let x=F.k<.62?.62:In(0,.62-(F.k-.62)*9);Tn("klappe",.02,1.42,.46,.06),tt.schrift.visible=!0,Tn("klappe_arm",.02-.145,1.555,.46,.06).rotation.set(0,.06,x,"YXZ"),Ne([[N,{x:.1,z:-1.9,c:"steh",wi:.4,h:["faust","locker"],bl:1}],[Y[7],{x:.52,z:.35,r:-2.6,c:"steh",ab:3,bl:0,eng:1,ik:ne=>Ri(ne,"Right",new U(.2,1.36,.47),new U(.5,-1,.2)),h:["locker","griff"]}]])}},{b:8,s:"v",l:"blau",schlag:1,feuer:[[-5.6,-9],[5.6,-9],[-4,-11.5],[4,-11.5]],h:()=>[1.05,1,1],key:1.15,rim:1.3,nebel:1.3,sp:[.68,-6.1,-.25],c:x=>[V(2.8,.4,kt(0,1,x)),V(3.6,1.15,kt(0,.8,x)),V(3.4,1.6,x),V(-.3,0,x),V(2.6,1.35,kt(0,.8,x)),-4,V(52,38,x)],fo:0,f:()=>{si(-3.95,-6.85,.75),Ne([[N,Fe({x:.1,z:-2.6})],[W,{x:1.9,z:-4.6,c:"rap4",ab:6,h:[ye,de]}],[z,{x:-1.3,z:-4.4,c:"rap3",ab:3,h:[de,ye]}],[Y[0],{x:3.6,z:-7.6,c:"huhn"}],[Y[1],{x:-.3,z:-7.8,c:"froh",ab:1}],[Y[2],{x:1.3,z:-8.6,c:"maus3"}],[Y[3],{x:-6.4,z:-6.45,c:"rap4",ab:12}]])}},{b:10,s:"v",l:"blau",h:()=>[1,1,1],key:1.25,rim:1.3,nebel:.9,sp:[-.45,-6.5,.3],c:x=>[V(-.75,.5,x),V(.72,.85,x),V(-.4,-.7,x),.05,1.42,-2.9,36],fo:0,dof:1,f:()=>Ne([[N,Fe({x:.1,z:-2.8,ab:8})],[Y[2],{x:1.7,z:-6.2,c:"rap3",ab:2}],[Y[0],{x:3.1,z:-7,c:"froh"}]])},{b:11,s:"v",l:"pink",h:()=>[1,1.05,1.05],key:1.15,rim:1.2,nebel:1.1,sp:[1.55,-6.35,-.6],c:x=>{let T=V(-.9,.55,x);return[-.9+Ye(T)*6.2,V(.62,1.05,x),-5.2+mn(T)*6.2,-.75,.95,-5.2,40]},fo:0,f:()=>{si(-2.8,-6.3,.9,1,1.7),Ne([[N,He({x:.35,z:-4.2,ab:4,eng:1,r:.2})],[Y[1],{x:-4.75,z:-4.8,c:"rap3",ab:9,eng:1}],[Y[3],{x:-.85,z:-8.65,c:"maus2",eng:1}]])}},{b:12,s:"v",l:"gold",h:()=>[1.15,.95,.95],key:1.1,rim:1.4,nebel:2,sp:[0,-13.45,-.2],c:x=>[V(.5,-.3,x),1.02,V(-4.2,-1.9,x),0,1.45,V(-9.4,-6.2,x),38],fo:0,f:()=>Ne([[N,{x:0,z:V(-10.2,-5.1,F.k),c:"gang1",h:[ye,De],rap:1}],[W,{x:1.35,z:V(-11.6,-6.6,F.k),c:"gang3",ab:1,h:de}],[z,{x:-1.35,z:V(-11.5,-6.5,F.k),c:"gang2",ab:2,h:de}],[Y[0],{x:-2.5,z:V(-13,-8,F.k),c:"gang3",ab:3}],[Y[2],{x:2.4,z:V(-13.2,-8.4,F.k),c:"gang1",ab:5}]])},{b:13,s:"v",l:"pink",h:()=>[1.05,1.15,1.15],key:1.2,rim:1.6,nebel:1.1,kz:[.1,0,-4.2],sp:[-1.12,-5.3,.4],c:x=>{let T=V(.5,-.35,x);return[.1+Ye(T)*3.5,V(.5,.95,x),-4.2+mn(T)*3.5,.1,1,-4.2,38]},fo:0,f:()=>{ae.wald(Le),ae.michelle(.1,-4.2,.5-F.k*.9,"sal3",1,{eng:1,bl:.7,froh:.6}),Ne([[Y[2],{x:-1.5,z:-6.6,c:"huhn"}],[Y[4],{x:2.2,z:-6.9,c:"maus1",ab:4}]]),ae.lila(Y[2]),F.star=be}},{b:14,s:"v",l:"rot",h:()=>[.8,.95,.95],key:1.2,rim:1.5,nebel:.5,sp:[1,-5.2,-.2],c:x=>[V(-.28,.22,x),1.63,V(-1.55,-1.75,x),0,1.62,-2.9,30],fo:0,dof:1.5,f:()=>Ne([[N,Ve({x:0,z:-2.9})],[Y[1],{x:-1.6,z:-6,c:"huhn"}]])},{b:15,s:"v",l:"violett",h:()=>[1,1,1],key:1,rim:1.2,nebel:1.2,sp:[.78,-2.65,-.2],c:x=>[V(-1.6,-.6,x),V(1.5,1.7,x),V(2.6,2.2,x),.3,1.3,-4,46],fo:0,f:()=>{Ne([[N,pt({x:-.4,z:-2.7})],[W,{x:-1.9,z:-4.1,c:"rap3",ab:7,h:[De,de]}],[z,{x:.9,z:-4.5,c:"ta1",h:[de,ye]}],[Y[0],{x:2.9,z:-5.4,c:"froh"}],[Y[4],{x:-3.2,z:-5.6,c:"maus1"}]]),vi(Y[0],We[0],"stange",1)}},{b:16,s:"v",l:"blau",schlag:1,h:()=>[1,1,1],key:1.15,rim:1.4,nebel:1.2,sp:[-1.35,-6.55,.6],c:x=>{let T=x*4.4-.6;return[Ye(T)*2.5,V(1.25,1.6,x),-5+mn(T)*2.5,0,1.36,-5,42]},fo:0,f:()=>{Ne([[N,Fe({x:0,z:-5,r:F.k*4.4-.6+.5,ab:12})],[W,{x:-2.6,z:-3.4,r:2.1,c:"rap3",ab:3,h:[ye,de],eng:1}],[z,{x:2.7,z:-3.6,r:-2.2,c:"rap4",h:[ye,de],eng:1}],[Y[0],{x:2.9,z:-6.6,r:-1,c:"huhn",eng:1}],[Y[1],{x:.4,z:-8,r:0,c:"froh",eng:1}],[Y[3],{x:-3.2,z:-7.4,r:.8,c:"maus3",eng:1}]])}},{b:18,s:"v",l:"pink",h:()=>[1,1,1],key:1.1,rim:1.3,nebel:.7,sp:[1.25,-5.45,-.4],c:x=>[V(-2.9,-1.7,x),V(.34,.5,x),V(-1,-.8,x),V(-1.1,-.2,x),V(.62,.95,x),-4.4,40],fo:0,dof:1,f:()=>{si(-2.5,-5,.42,.06,1.5),Ne([[N,He({x:.75,z:-3.9,eng:1,ab:9})],[Y[2],{x:1.9,z:-6.8,c:"rap4",ab:3,eng:1}]])}},{b:19,s:"v",l:"rot",h:()=>[.8,1.1,1.1],key:1.1,rim:1.5,nebel:.7,sp:[-1.25,-4.8,.2],c:x=>[V(.35,.05,x),V(1.5,1.62,x),V(-1.2,-1.75,x),.05,1.6,-2.9,33],fo:0,dof:1.4,f:()=>Ne([[N,Ve({x:.05,z:-2.9,ab:7})],[Y[0],{x:1.5,z:-5.4,c:"froh"}]])},{b:20,s:"u",l:"violett",schlag:1,h:()=>[.55,1.25,1.25],key:1,rim:1.2,nebel:1,sp:[.12,-3.97,-.3],c:x=>[0,V(1.75,1,x),V(3.6,.6,x),0,1.2,-5,V(66,54,x)],fo:0,f:()=>Ne([[N,Fe({x:0,z:-2.3,ab:2})],[W,pt({x:-1.35,z:-2.9,ab:6})],[z,Qe({x:1.35,z:-2.9,ab:4})],[Y[0],{x:-2.3,z:-4.6,c:"maus3"}],[Y[2],{x:.7,z:-5.2,c:"huhn"}],[Y[3],{x:-.8,z:-5.4,c:"froh"}]])},{b:21,s:"u",l:"violett",h:()=>[.22,.55,.55],key:.62,rim:1.2,nebel:.5,kz:[0,0,-2],sp:[.15,-5.2,-.2],c:x=>[V(.24,.06,x),V(.72,.64,x),V(-1.4,-1.5,x),0,.25,-2,V(29,25,x)],fo:x=>V(.74,.62,x),dof:1.3,f:()=>{Ne([[z,{x:.05,z:-3.5,c:"rap3",h:de,eng:1}],[N,{x:-1.18,z:-3.8,c:"rap4",ab:3,h:de,eng:1}],[W,{x:1.28,z:-3.8,c:"rap2",ab:5,h:de,eng:1}]]),fn()}},{b:22,s:"p",l:"gruen",h:()=>[1.9,1.2,1.2],key:1.1,rim:1.3,nebel:.9,sp:[-1.9,-3.2,.7],c:x=>{let T=V(-.08,.5,x);return[1+Ye(T)*4,V(.55,1.1,x),-2.4+mn(T)*4,1,.75,-2.4,42]},fo:0,f:()=>Ne([[Y[4],{x:1,z:-2.4,c:"br1",ab:14,bl:0,eng:1}],[N,{x:-.4,z:-3.9,r:.4,c:"rap4",ab:3,h:[ye,de],eng:1,ziel:Se.set(1,.8,-2.4).clone()}],[z,{x:2.6,z:-3.4,r:-.7,c:"rap3",h:[de,De],eng:1}],[W,{x:.9,z:-4.6,c:"froh",h:de,eng:1}],[Y[0],{x:-1.4,z:-2,r:1,c:"huhn",eng:1}],[Y[1],{x:2.7,z:-1.5,r:-1.3,c:"rap4",ab:8,eng:1}]])},{b:23,s:"u",l:"kalt",h:()=>[1.2,.12,.12],key:.5,rim:1.8,nebel:1.4,sp:[-1.1,-6.4,0],c:x=>[V(.22,.05,x),1.6,V(-1.35,-1.62,x),0,1.6,-2.8,28],fo:0,dof:1.7,f:()=>Ne([[N,{x:0,z:-2.8,c:"steh",wi:.6,rap:1,bl:1,h:de}]])},{b:24,s:"p",l:"pink",schlag:1,h:()=>[1.9,1.25,1.25],key:1.1,rim:1.3,nebel:1.1,sp:[1.64,-2.34,-.1],c:x=>[V(.75,1.9,x),V(1.7,1.2,x),V(3.6,3,x),V(1.5,1.7,x),1.25,-3,48],fo:0,f:()=>{Ne([[N,He({x:1.65,z:-.8,ab:2,eng:1})],[W,Fe({x:2.55,z:-1.5,ab:6,eng:1})],[z,pt({x:.75,z:-1.6,eng:1})],[Y[0],{x:-1.2,z:-3,c:"froh",eng:1}],[Y[1],{x:2.6,z:-3.4,c:"rap3",eng:1}],[Y[2],{x:1.5,z:-3.6,c:"huhn",eng:1}],[Y[3],{x:.12,z:-4.84,c:"maus1",eng:1}]]),vi(Y[0],We[1],"stange"),vi(Y[1],We[5],"stange2",2)}},{b:26,s:"v",l:"gold",h:()=>[1.1,1.1,1.1],key:1,rim:1.2,nebel:.8,sp:[2.98,-2.8,-2.6],funken:[[-3.4,-7.4],[3.4,-7.4]],c:x=>{let T=x*.9;return[Ye(T)*1.2,V(7.6,6.2,x),-4.6+mn(T)*2.4,0,.4,-5,50]},fo:0,f:()=>{si(0,-5.6,F.k*.3+.3,1,1.6),Ne([[N,{x:-2,z:-4,r:2.1,c:"rap1",h:[ye,De],eng:1,bl:.9}],[W,{x:2.95,z:-4.6,r:-1.9,c:"rap4",h:[ye,De],eng:1,bl:.9}],[z,{x:0,z:-1.85,r:3.1,c:"rap3",h:[ye,De],eng:1,bl:.9}],[Y[0],{x:-2.95,z:-6.8,r:1,c:"huhn",eng:1}],[Y[1],{x:2.3,z:-7.4,r:-1,c:"froh",eng:1}],[Y[2],{x:.3,z:-9.2,c:"maus2",eng:1}],[Y[3],{x:-1.4,z:-8.9,r:.4,c:"rap4",eng:1}]])}},{b:27,s:"v",l:"rot",h:()=>[1,1.1,1.1],key:1.2,rim:1.4,nebel:.9,sp:[.35,-5.4,-.2],c:x=>[V(-.5,.4,x),.55,V(-.2,-.5,x),0,1.55,-3,46],fo:0,f:()=>Ne([[W,Fe({x:0,z:-2.8,ab:8})],[N,{x:-1.4,z:-4,c:"froh",h:[ye,De]}],[z,{x:1.2,z:-4.8,c:"hampel",ab:8,h:[ye,De]}]])},{b:28,s:"p",l:"blau",schlag:1,h:()=>[2,1.1,1.1],key:1.15,rim:1.3,nebel:1.2,sp:[-.89,-4.25,.3],c:x=>[V(.8,1.2,x),1.25,V(-2.1,1.3,x),V(1.8,1.8,x),1.35,V(-6,-3,x),42],fo:0,f:()=>Ne([[W,{x:1.9,z:V(-6.4,-1.6,F.k),c:"gang2",ab:0,h:[ye,De],rap:1,eng:1}],[Y[0],{x:.55,z:-7.4,c:"rap3",ab:5}],[Y[4],{x:-.9,z:-9.2,c:"rap4",ab:11}],[N,{x:2.65,z:V(-8.6,-4.4,F.k),c:"gang1",ab:2,h:de,eng:1}]])},{b:30,s:"p",l:"blau",h:()=>[1.9,1,1],key:1.2,rim:1.4,nebel:.6,sp:[-1.3,-4.3,.3],c:x=>[V(.35,.75,x),1.57,V(.35,.1,x),1.2,1.55,-1.1,31],fo:0,dof:1.4,f:()=>Ne([[W,Ve({x:1.2,z:-1.1,eng:1})],[Y[2],{x:2.3,z:-4.2,c:"huhn",bl:0}]])},{b:31,s:"p",l:"violett",h:()=>[1.9,1.15,1.15],key:1.15,rim:1.2,nebel:.8,sp:[.65,-4.04,-1.1],c:x=>[V(-1.6,-1,x),1.05,V(-1.5,-3.6,x),2.4,1.32,V(-2.6,-3.4,x),42],fo:0,f:()=>Ne([[W,He({x:1.95,z:-2.7,r:-1.2,eng:1,ab:4})],[z,{x:2.5,z:-4.1,r:-1.2,c:"rap3",h:[de,ye],eng:1}]])},{b:32,s:"p",l:"gold",schlag:1,h:()=>[2,1.15,1.15],key:1.15,rim:1.3,nebel:1,sp:[-1.46,-1.94,.3],c:x=>[V(1.9,-.6,x),V(.75,1.2,x),V(3.4,2.6,x),V(1.4,.6,x),1.3,-1.4,44],fo:0,f:()=>Ne([[W,Fe({x:.8,z:-.7,ab:4})],[N,{x:2.1,z:-1.8,c:"rap3",ab:8,h:[De,de]}],[Y[1],{x:-1.9,z:-3.4,c:"ta2"}],[Y[3],{x:2.4,z:-4,c:"maus3"}],[Y[0],{x:.8,z:-4.6,c:"froh"}]])},{b:34,s:"p",l:"gold",h:()=>[2,1.15,1.15],key:1.25,rim:1.4,nebel:.7,sp:[-.3,-3.2,.4],c:x=>[V(0,.42,x),1.6,V(.55,.25,x),.95,1.6,-1.2,31],fo:0,dof:1.3,f:()=>{Ne([[W,{x:.95,z:-1.2,c:"steh",wi:1.6,rap:1,bl:1,h:["zeig","latte"],eng:1}]]),ae.butterTelefon(W),ae.michelle(2.15,-3.6,-.35,"sal3",5,{eng:1})}},{b:35,s:"p",l:"rot",h:()=>[1.9,1.2,1.2],key:1.2,rim:1.4,nebel:.8,sp:[-1.35,-2.9,.3],c:x=>[V(.2,.7,x),V(.45,.6,x),V(.9,.5,x),1,1.5,-1.2,46],fo:0,f:()=>Ne([[W,He({x:1,z:-1.2,ab:12,eng:1})],[Y[2],{x:2.5,z:-3,c:"rap4"}]])},{b:36,s:"u",l:"gruen",schlag:1,h:()=>[.6,1.3,1.3],key:1.1,rim:1.3,nebel:1.3,sp:[-2.2,-5.4,.4],c:x=>{let T=V(2.2,5.2,x);return[.15,1.35,-3+T,0,1.32,-3,2*Math.atan(1.35/T)*180/St]},fo:0,f:()=>Ne([[W,pt({x:0,z:-3,ab:12})],[Y[0],{x:1.7,z:-6,c:"maus1"}],[Y[1],{x:-1.1,z:-7,c:"rap3"}],[Y[4],{x:.8,z:-8,c:"huhn"}]])},{b:37,s:"v",l:"gold",h:()=>[1.15,1.05,1.05],key:1.15,rim:1.5,nebel:1,kz:[.45,0,-4.5],sp:[-1.39,-4.8,.4],c:x=>{let T=V(-.55,.35,x);return[Ye(T)*3.4,V(.75,1.25,x),-4.6+mn(T)*3.4,.18,.98,-4.6,40]},fo:0,f:()=>{ae.wald(Le),jt(0,.62)}},{b:38,s:"p",l:"pink",h:()=>[2.1,1.1,1.1],key:1.1,rim:1.2,nebel:.7,sp:[.7,-8.6,-.2],c:x=>[V(.9,.2,x),1.35,V(-3.4,-4.1,x),-.6,1.3,-6.9,42],fo:0,f:()=>Ne([[W,Qe({x:-1.45,z:-6.2,r:.4,ab:16,eng:1})]])},{b:39,s:"v",l:"blau",h:()=>[.9,1,1],key:1.2,rim:1.4,nebel:.8,sp:[-1.4,-5,.2],c:x=>[V(.4,-.1,x),1.5,V(-1.1,-1.4,x),0,1.55,-2.9,32],fo:0,dof:1.4,f:()=>Ne([[W,Ve({x:0,z:-2.9,ab:5})],[Y[3],{x:1.6,z:-6,c:"froh"}]])},{b:40,s:"p",l:"violett",schlag:1,h:()=>[2,1.2,1.2],key:1.1,rim:1.4,nebel:1.2,sp:[-.6,-3.6,.4],c:x=>{let T=V(.9,-.7,x);return[1+Ye(T)*2.9,V(1.1,1.5,x),-1.6+mn(T)*2.9,1,1.35,-1.6,44]},fo:0,f:()=>Ne([[W,He({x:1,z:-1.6,eng:1,ab:16})],[z,{x:2.4,z:-3.2,c:"rap4",ab:2,h:de,eng:1}],[Y[0],{x:-.6,z:-5,c:"ta1",eng:1}],[Y[2],{x:2.28,z:-5.45,c:"huhn",eng:1}]])},{b:41,s:"p",l:"gold",h:()=>[2,1.2,1.2],key:1.25,rim:1.5,nebel:.9,sp:[.97,-3.46,.3],c:x=>[V(.45,.85,x),V(1.18,1.32,x),V(1.35,1.1,x),1,V(1.38,1.48,x),-1.2,42],fo:0,f:()=>{Ne([[W,{x:1,z:-1.2,c:"steh",wi:1.8,rap:1,bl:.8,h:["offen","offen"],eng:1}],[z,{x:2.3,z:-2.9,c:"rap4",ab:3,h:de,eng:1}]]),ae.butterRegen(W),ae.wald(on),ae.michelle(-.2,-3.6,.2,"sal1",9,{eng:1})}},{b:42,s:"p",l:"pink",h:()=>[2,1.25,1.25],key:1.1,rim:1.4,nebel:1.2,sp:[1.58,-2.66,-.2],c:x=>[V(1,1.75,x),V(1.9,1.2,x),V(4.4,2.5,x),1.6,1.25,-2.4,V(50,44,x)],fo:0,f:()=>{Ne([[W,Fe({x:1.65,z:-.7,eng:1})],[N,pt({x:.75,z:-1.5,rap:0,eng:1})],[z,Qe({x:2.55,z:-1.4,rap:0,eng:1})],[Y[0],{x:-1.1,z:-2.9,c:"froh",eng:1}],[Y[1],{x:1.2,z:-3.8,c:"maus3",eng:1}],[Y[2],{x:-.6,z:-4.6,c:"huhn",eng:1}],[Y[4],{x:2.4,z:-4.4,c:"rap4",eng:1}]]),vi(Y[0],We[2],"stange")}},{b:44,s:"u",l:"violett",schlag:1,h:()=>[.5,1.3,1.3],key:1.1,rim:1.4,nebel:1.2,sp:[-.87,-5.62,.3],c:x=>[V(-.6,.2,x),V(.8,1.25,x),V(1.8,.2,x),0,1.4,-2.8,46,V(-.16,.06,x)],fo:0,f:()=>Ne([[z,He({x:0,z:-2.7})],[N,{x:-1.5,z:-4.2,c:"rap3",h:de}],[W,{x:1.4,z:-4.1,c:"rap4",ab:9,h:de}],[Y[3],{x:.5,z:-6.4,c:"maus2"}]])},{b:45,s:"v",l:"pink",h:()=>[1.1,1.1,1.1],key:1.15,rim:1.5,nebel:.8,kz:[.7,0,-4.4],sp:[-1.45,-5.4,.3],c:x=>[V(-1.05,-.45,x),V(1.3,1.42,x),V(-2.65,-2.9,x),V(.3,.48,x),V(1.12,1.22,x),-4.6,36],fo:()=>1.95,dof:.8,f:()=>{ae.wald(Le),jt(.5,1.05)}},{b:46,s:"u",l:"gruen",h:()=>[.5,1.1,1.1],key:1.2,rim:1.5,nebel:.7,sp:[1.2,-5.2,-.1],c:x=>[V(-.3,.2,x),1.66,V(-1.35,-1.55,x),0,1.66,-2.8,31],fo:0,dof:1.5,f:()=>Ne([[z,Ve({x:0,z:-2.8,ab:3})]])},{b:47,s:"u",l:"rot",h:()=>[.35,.1,.1],key:.42,rim:1.6,nebel:1.2,sp:[-1.3,-5.8,.2],c:x=>[V(.35,.12,x),1.62,V(-1.6,-1.95,x),0,1.68,-2.8,28],fo:0,dof:1.7,f:()=>Ne([[z,{x:0,z:-2.8,c:"steh",wi:.5,rap:1,bl:1,h:de}]])},{b:48,s:"u",l:"pink",schlag:1,h:()=>[1,1.2,1.2],key:1.1,rim:1.3,nebel:1.4,sp:[.2,-13.65,-.2],c:x=>[V(.3,-.2,x),1.15,V(-5.6,-1,x),0,1.35,V(-10,-5.4,x),42],fo:0,f:()=>Ne([[z,{x:0,z:V(-9.2,-4.3,F.k),c:"gang1",h:[ye,De],rap:1}],[N,{x:-1.3,z:V(-10.6,-5.7,F.k),c:"gang2",ab:1,h:de}],[W,{x:1.3,z:V(-10.5,-5.6,F.k),c:"gang3",ab:3,h:de}],[Y[0],{x:-2.2,z:V(-12.4,-7.6,F.k),c:"gang1",ab:6}],[Y[2],{x:.5,z:V(-12.6,-7.9,F.k),c:"gang3",ab:5}]])},{b:50,s:"u",l:"gold",h:()=>[.8,1.2,1.2],key:1.15,rim:1.3,nebel:.8,sp:[-1.9,-4.2,.4],c:x=>[V(.9,.2,x),.42,V(-.4,-.7,x),0,1.5,-3,48],fo:0,f:()=>Ne([[z,pt({x:.1,z:-3,ab:4})],[Y[4],{x:1.7,z:-5,c:"br2",ab:12,bl:0}]])},{b:51,s:"u",l:"blau",h:()=>[.7,1.2,1.2],key:1.1,rim:1.1,nebel:.6,sp:[-1.15,-6.3,1],c:x=>[2.5,1.4,V(-1.4,-2.8,x),-1.7,1.35,V(-3.8,-4.4,x),42],fo:0,f:()=>Ne([[z,Qe({x:-1.2,z:-3.9,r:1.1,eng:1,ab:8})],[W,{x:-2.2,z:-5,r:1.2,c:"rap4",h:de,eng:1}]])},{b:52,s:"v",l:"rot",schlag:1,feuer:[[-5.6,-9],[5.6,-9],[-4,-11.5],[4,-11.5]],h:()=>[1,1.1,1.1],key:1.15,rim:1.4,nebel:1.2,sp:[1.32,-3.65,-.5],c:x=>{let T=V(-.55,.6,x);return[Ye(T)*5,V(.75,1.5,x),-4.6+mn(T)*5,0,1.15,-4.6,42]},fo:0,f:()=>{si(0,-6.8,.05,1,1.6),Ne([[z,Fe({x:0,z:-3.4,ab:2,eng:1})],[N,{x:-1.9,z:-5,c:"rap4",h:[ye,de],eng:1}],[W,{x:1.9,z:-5.1,c:"rap3",h:[de,ye],eng:1}],[Y[1],{x:-3.4,z:-7,c:"froh",eng:1}]])}},{b:53,s:"v",l:"gold",h:()=>[1.05,1.15,1.15],key:1.2,rim:1.6,nebel:1.1,kz:[0,0,-4.2],sp:[-1.15,-5.1,.4],c:x=>{let T=V(-.5,.45,x);return[Ye(T)*2.7,V(1.55,1.42,x),-4.2+mn(T)*2.7,0,1.3,-4.2,34]},fo:0,f:()=>{ae.wald(Le),ae.michelle(0,-4.2,-.3+F.k*.8,"sal1",5,{eng:1,bl:.7,froh:.6}),Ne([[Y[2],{x:-1.5,z:-6.6,c:"huhn"}],[Y[4],{x:2.2,z:-6.9,c:"maus1",ab:4}]]),ae.lila(Y[2]),F.star=be}},{b:54,s:"v",l:"violett",h:()=>[.9,1.1,1.1],key:1.2,rim:1.5,nebel:.6,sp:[1.2,-4.7,-.1],c:x=>[V(.25,-.15,x),V(1.6,1.68,x),V(-1.35,-1.5,x),0,1.68,-2.8,31],fo:0,dof:1.5,f:()=>Ne([[z,Ve({x:0,z:-2.8,ab:9})],[Y[0],{x:-1.7,z:-6,c:"huhn"}]])},{b:55,s:"v",l:"blau",stat:1,h:()=>[1,1.05,1.05],key:1.1,rim:1.3,nebel:.8,sp:[.95,-5,-.1],c:x=>[V(-.7,.1,x),1.5,V(-.9,-1.6,x),-.55,1.43,-2.7,40],fo:x=>V(1.9,3.5,kt(.35,.65,x)),dof:1.6,f:()=>Ne([[z,pt({x:-.55,z:-2.7,eng:1})],[Y[3],{x:2.4,z:-7,c:"rap3",eng:1}]])},{b:56,s:"v",l:"pink",schlag:1,funken:[[-3.6,-6.8],[3.6,-6.8]],h:()=>[1.1,1.15,1.15],key:1.05,rim:1.3,nebel:1,sp:[.18,-4.23,-.2],c:x=>[V(-2.2,1.4,x),V(.8,4.4,kt(.2,1,x)),V(1.2,4.2,x),0,V(1.3,2.4,x),-6,V(46,52,x)],fo:0,f:()=>{Ne([[z,Qe({x:0,z:-2.6})],[N,He({x:-1.5,z:-3.2,rap:0})],[W,pt({x:1.4,z:-3.1,rap:0})],[Y[0],{x:-3,z:-4.6,c:"froh"}],[Y[1],{x:3,z:-4.8,c:"rap4"}],[Y[2],{x:-.8,z:-5.2,c:"huhn"}],[Y[3],{x:.6,z:-6,c:"maus1"}],[Y[4],{x:-2.2,z:-6.4,c:"maus3"}]]),vi(Y[0],We[3],"stange"),vi(Y[1],We[0],"stange2",2)}},...[[N,"rot",1.62],[W,"blau",1.56],[z,"violett",1.7],[st,"gold",1.6]].map(([x,T,ne],ue)=>({b:58+ue*.5,s:ue%2?"u":"v",l:T,h:()=>ue%2?[.6,1.2,1.2]:[1,1.1,1.1],key:1,rim:1.5,nebel:.5,sp:ue===3?null:[1.3,-5,-.1],nah:ue===3,c:X=>[V(.3,-.1,X)*(ue%2?-1:1),ne,V(-1.3,-1.6,X),0,ne,-2.8,31],fo:0,dof:1.5,f:()=>ue===3?null:Ne([[x,{x:0,z:-2.8,c:"steh",wi:2,ab:3,h:[ye,De],rap:ue<3,bl:1,froh:ue===3?.9:0,eng:1}]])})),{b:60,s:"v",l:"gold",schlag:1,konf:1,feuer:[[-5,-7.4],[5,-7.4],[-3.8,-10.5],[3.8,-10.5]],h:()=>[1.2,1.25,1.25],key:1.1,rim:1.4,nebel:.9,sp:[.54,-4.18,-.1],c:x=>[V(-1.6,1.2,x),V(.5,.9,x),V(1.4,1,x),0,1.5,-4,48],fo:0,f:()=>{Ne([[N,{x:-.4,z:-2.7,c:"hampel",ab:2,h:[ye,De],rap:1}],[W,{x:1.75,z:-3,c:"froh",h:[ye,De],rap:1}],[z,{x:-1.8,z:-3.1,c:"rap1",h:[De,ye],rap:1}],[Y[0],{x:-3,z:-4.7,c:"froh",ab:1}],[Y[1],{x:3,z:-4.9,c:"huhn"}],[Y[2],{x:-.6,z:-5.2,c:"maus2"}],[Y[3],{x:1.6,z:-5.8,c:"rap4"}]]),vi(Y[0],We[2],"stange"),vi(Y[1],We[4],"stange2",2)}},{b:62,s:"v",l:"gold",konf:1,h:()=>[1.3,1.1,1.1],key:1,rim:1.2,nebel:.8,sp:[-.2,-4.4,0],c:x=>{let T=kt(0,1,x);return[V(.4,3.4,T),V(1.5,3.2,T),V(.6,9,T),V(0,.2,T),V(1.35,1.2,T),-3.4,V(44,52,T)]},fo:0,f:()=>{Ne([[N,He({x:-.6,z:-2.6,eng:1,rap:0})],[W,pt({x:.7,z:-2.7,eng:1,rap:0})],[z,Qe({x:-1.7,z:-3.3,eng:1,rap:0})],[Y[0],{x:-2.7,z:-4.6,c:"froh",eng:1}],[Y[1],{x:2.3,z:-4.2,c:"huhn",eng:1}],[Y[2],{x:1.2,z:-5.2,c:"maus3",eng:1}]]),Zs(.9,2.2,St+.25,Se.set(0,1.3,-3).clone()),Js(2.6,3.6,St+.5),Tn("stuhl",3.5,0,3.4,St+.6),Tn("sb0",-2.9,0,1.8,2.5),Tn("sb1",3.7,0,.4,-2.2),Tn("fr0",-4.4,0,-1.4,1.9),Tn("fr1",4.6,0,-2.6,-1.8),Tn("fr2",-3.9,0,4,2.6),Ks([[1.6,4.6,.5],[-1,5,2],[2.3,5.4,-1],[-.4,3.9,1]])}},{b:64,s:"v",l:"kalt",h:()=>[1.3,1,1],key:1,rim:1.1,nebel:.6,sp:[-.57,-4.36,.2],c:x=>[V(.3,1.5,x),V(1.35,1.65,x),V(4.6,4.2,x),V(1.9,.4,x),1.4,0,40],fo:3.2,dof:.7,f:()=>{Ne([[N,{x:-.8,z:-2.9,c:"rap3",eng:1}],[W,{x:.5,z:-3,c:"froh",eng:1}],[z,{x:-1.9,z:-3.4,c:"rap4",eng:1}]]),Zs(.2,1.6,St+.1,Se.set(-.2,1.3,-3).clone()),Js(1.92,F.breit<1?1.2:1.7,St-.15),Tn("stuhl",2.9,0,1.2,St+.4),Tn("sb0",-2.7,0,.6,2.5),Tn("sb1",3.5,0,-.8,-2.1),Tn("fr0",-3.4,0,-2.6,1.7),Ks([[.9,2.6,.5],[1.4,2.9,2]])}},{b:66,s:"v",l:"blau",h:x=>[1.2*(1-kt(.75,.95,x)),.9*(1-kt(.35,.5,x)),.9*(1-kt(.5,.65,x))],key:.5,rim:1,nebel:1.8,nachher:1,sp:[0,-2.2,0],c:x=>[V(0,.12,x),V(1.1,.75,x),V(1.9,1.4,x),0,V(1.5,1.3,x),-9,40],fo:x=>V(4.2,3.6,x),f:()=>{Ne([[N,{x:0,z:V(-4.6,-10,F.k),r:St,c:"gang1",bl:0,h:de}],[W,{x:1.2,z:V(-4.8,-10.2,F.k),r:St,c:"gang3",ab:1,bl:0,h:de}],[z,{x:-1.2,z:V(-4.9,-10.1,F.k),r:St,c:"gang2",ab:2,bl:0,h:de}]]),Ks([[.9,-1.6,.6],[-.8,-1.2,-.5],[1.3,-.8,2]])}}],Le=[[-4.6,-9.4,5],[-3.1,-10,1],[3.2,-10,0],[4.7,-9.4,2],[-6.1,-8.4,3],[6.2,-8.4,1]],on=[[-1.9,-6.4,1],[-1.4,-8.4,5],[1.65,-8.55,2],[-2.1,-4.6,0]],Ut=[[-2.2,-8.2,5],[2.2,-8.4,1],[-1.5,-9.6,2],[1.5,-9.8,0]],rr={1:0,4(){ae.wald(on),ae.lila(z)},5(){ae.lila(z,"Right",{x:.2,z:.3,y:-.06})},6(){ae.qualm(kt(.5,.8,F.k))},7(){ae.lila(z,"Left")},8(){ae.wald(Le),ae.michelle(3.15,-3.7,-.35,"sal1",2),ae.lila(z),ae.qualm(.8)},10(){ae.wald(Le),ae.michelle(-1.35,-5.4,.2,"sal3",4)},11(){ae.wald(Le),ae.qualm(1),ae.faecher(Y[1])},12(){ae.wald(Le.slice(4)),ae.michelle(2.65,-5.15,-.1,"sal2",0),ae.lila(z),ae.faecher(W)},14(){ae.wald(Le),ae.geld(.5)},15(){ae.wald(Le),ae.michelle(3,-4.3,-.35,"sal3",10),ae.lila(z,"Left"),ae.pumpe(Y[4])},16(){ae.wald(Le),ae.michelle(-3.6,-6.4,1.1,"sal1",6,{eng:1}),ae.faecher(z,"Left"),ae.pumpe(Y[3])},18(){ae.wald(Le),ae.qualm(1.2),ae.geld(.6)},19(){ae.wald(Le),ae.lila(N,"Left",{x:.21,z:.28,y:-.05})},20(){ae.wald(Ut),ae.michelle(2.58,-2.65,-.45,"sal1",0),ae.lila(z),ae.faecher(W),ae.geld(1),ae.champ(Y[3]),ae.pumpe(Y[0],{schuss:1})},22(){ae.wald(on),ae.faecher(Y[1])},24(){ae.wald(on),ae.geld(1,-2.6),ae.lila(z),ae.michelle(-.48,-1.75,.3,"sal3",8,{eng:1}),ae.champ(Y[2]),ae.pumpe(Y[3],{schuss:1})},26(){ae.geld(1,-4.5),ae.berg(-2.6,-2.9,.5),ae.qualm(1)},27(){ae.wald(Le),ae.michelle(2.5,-4.2,-.3,"sal1",4)},28(){ae.wald(on),ae.lila(Y[0]),ae.michelle(-.58,-5.65,.3,"sal2",4)},30(){ae.butterTelefon(W)},31(){ae.lila(z)},32(){ae.wald(on),ae.michelle(-.55,-3.1,.25,"sal1",8),ae.lila(N),ae.pumpe(Y[1])},35(){ae.wald(on),ae.butterFaecher(W)},36(){ae.wald(Ut),ae.michelle(-1.23,-4.2,.26,"sal2",2),ae.pumpe(Y[1])},38(){ae.butterTelefon(W)},39(){ae.wald(Le),ae.geld(.5)},40(){ae.wald(on),ae.michelle(2.55,-1.9,-.6,"sal3",0,{eng:1}),ae.lila(z,"Right")},42(){ae.wald(on),ae.geld(1,-2.6),ae.michelle(-.48,-1.6,.3,"sal1",2,{eng:1}),ae.champ(Y[2]),ae.lila(z),ae.pumpe(Y[4],{schuss:1})},44(){ae.wald(Ut),ae.lila(N),ae.michelle(1.95,-5,-.3,"sal3",6)},46(){ae.wald(Ut),ae.lila(z,"Left",{x:.22,z:.27,y:-.05})},48(){ae.wald([[-1.6,-14,5],[1.6,-14,1]]),ae.michelle(-2.32,-5.25,0,"sal2",8),ae.lila(N),ae.pumpe(Y[0])},50(){ae.michelle(-.93,-4.92,.16,"sal3",5),ae.geld(.8),ae.faecher(z)},51(){ae.lila(W)},52(){ae.wald(Le),ae.michelle(3.1,-4.6,-.5,"sal1",10,{eng:1}),ae.lila(N),ae.faecher(W),ae.qualm(1),ae.berg(-1.5,-3.2,.3)},54(){ae.wald(Le),ae.geld(.6)},55(){ae.wald(Le),ae.michelle(.88,-3.65,-.22,"sal2",3)},56(){ae.wald(Le),ae.geld(1),ae.michelle(-3.1,-3.5,.4,"sal3",12),ae.lila(W),ae.champ(Y[2]),ae.champ(Y[4]),ae.pumpe(Y[3],{schuss:1})},60(){ae.wald(Le),ae.geld(1),ae.michelle(-3.1,-3.3,.4,"sal1",0),ae.champ(Y[2]),ae.champ(Y[3]),ae.pumpe(W,{schuss:1}),ae.lila(z),ae.berg(.6,-1.9,-.3)},62(){ae.michelle(1.75,-3.3,-.3,"sal3",2,{eng:1}),ae.lila(N),ae.wald([[-4.6,-9.4,5],[-3.1,-10,1],[3.2,-10,0],[4.7,-9.4,2]]),ae.berg(.6,-1.6,-.3)},64(){ae.michelle(1.75,-3.2,-.25,"steh",0,{eng:1,h:["locker","latte"]}),ae.lila(be,"Left")}};gn.forEach((x,T)=>x.e=gn[T+1]?.b??du);let $e={art:"",seit:-99,flg:0,zei:0,nah:0,pkt:0,tr:0,n:0,log:[]},Ur=["huhn","maus1","hippo","hampel","maus3","robo","maus2","br2"],xi=["hoernli","peace","shaka","drei","daumen","zeig"],sr=x=>{let T=F.s,ne=Gs(T-Math.round(T)),ue=ne<.13?2:ne<.24?1:0;return $e.n||($e.pose=null,$e.flg=0,$e.tz=-1,$e.zei=0),$e.n++,$e.tr+=ue?1:0,$e.pkt+=[2,6,10][ue]*(x===$e.art&&F.s-$e.seit<3?.4:1),x==="nah"?(($e.nahT===void 0||T>=$e.bis||T<$e.nahT)&&($e.nahT=T),$e.bis=T+6):(x==="flagge"&&$e.pose==="flagge"&&T-$e.beginn<8&&T-$e.beginn>.38&&($e.flg=($e.flg+1)%6),$e.pose=x,$e.beginn=T),x==="zeichen"&&($e.zei=($e.zei+1)%xi.length),x==="tanz"&&($e.tz=(($e.tz??-1)+1)%Ur.length),$e.art=x,$e.seit=F.s,ue},bt=0,dn=1;function ai(x){if(bt=0,!x.sp&&!x.nah)return;let[T,ne,ue]=x.sp||[0,-2.8,0],X=F.s-$e.beginn,pe=$e.n&&X>=0&&X<8?$e.pose:"",Te=$e.nahT!==void 0&&F.s>=$e.nahT&&F.s<$e.bis,Me={x:T,z:ne,r:ue,eng:1,c:"rap4",ab:5,h:de,froh:.35,wi:1};if(pe==="tanz"&&Object.assign(Me,{c:Ur[$e.tz||0],ab:0,froh:.9,bl:.5}),pe==="zeichen"&&Object.assign(Me,{c:["rap3","rap1","rap4"][$e.zei%3],h:[xi[$e.zei],xi[$e.zei]],boese:.8,froh:0}),pe==="flagge"&&Object.assign(Me,{c:"froh",froh:.9}),Te){let Ie=F.s-$e.nahT;bt=1,dn=.93+.14*(1-kt(0,3,Ie));let vt=ue+.116*Ye(Ie*.85);a.position.set(T+Ye(vt)*dn,1.64,ne+mn(vt)*dn),a.up.set(0,1,0),a.fov=2*Math.atan(In(.42,.29/a.aspect))*180/St,a.updateProjectionMatrix(),Me.bl=.94}if(x.nah&&!pe&&Object.assign(Me,{c:"steh",wi:2,ab:3,h:[ye,De],bl:1,froh:.9}),qi(st,Me),x.nah&&!Te){let Ie=rn(st,"Head").getWorldPosition(Se),vt=kt(0,1,F.k),ut=V(-.25,.14,vt),Ge=V(1.58,1.27,vt);a.position.set(Ie.x*.55+Ge*Ye(ut),Ie.y+.038,-2.8+Ge*mn(ut)),a.fov=2*Math.atan(In(.395,.265/a.aspect)/Ge)*180/St,Ie.y-=.061,a.lookAt(Ie),a.updateProjectionMatrix(),a.updateMatrixWorld(!0)}if(pe==="flagge"){let Ie=$e.flg;R.material.map.offset.set(Ie%3/3,Ie<3?.5:0),vi(st,R,"stabSpiel",0,.42)}if(Te){let Ie=rn(st,"Head").getWorldPosition(Se);Ie.y-=.075,a.position.y=Ie.y+.145,a.lookAt(Ie),a.updateMatrixWorld(!0),dn=a.position.distanceTo(Ie),F.star=st}}let Qt=new Mn(4,4,{type:kn,generateMipmaps:!0,minFilter:pi,magFilter:pn}),Wt=new On;function _i(){Wt.fov=a.fov,Wt.aspect=a.aspect,Wt.near=a.near,Wt.far=60;let x=a.matrixWorld,T=Se.setFromMatrixPosition(x),ne=se.set(0,0,-1).transformDirection(x),ue=Xe.set(0,1,0).transformDirection(x);Wt.position.set(T.x,-T.y,T.z);let X=new U(T.x+ne.x,-(T.y+ne.y),T.z+ne.z);Wt.up.set(ue.x,-ue.y,ue.z),Wt.lookAt(X),Wt.updateProjectionMatrix(),Wt.updateMatrixWorld();let pe=new hi(new U(0,1,0),-.004).applyMatrix4(Wt.matrixWorldInverse),Te=new xt(pe.normal.x,pe.normal.y,pe.normal.z,pe.constant),Me=Wt.projectionMatrix,Ie=new xt((Math.sign(Te.x)+Me.elements[8])/Me.elements[0],(Math.sign(Te.y)+Me.elements[9])/Me.elements[5],-1,(1+Me.elements[10])/Me.elements[14]);Te.multiplyScalar(2/Te.dot(Ie)),Me.elements[2]=Te.x,Me.elements[6]=Te.y,Me.elements[10]=Te.z+1,Me.elements[14]=Te.w,Wt.projectionMatrixInverse.copy(Me).invert(),ir.an.value=0,ir.bild.value=null;let vt=Ft.flatMap(Ge=>[Ge.pelz,...Ge.haare]).filter(Ge=>Ge?.visible);vt.forEach(Ge=>Ge.visible=!1),rs(0);let ut=le.visible;le.visible=!1,n.shadowMap.autoUpdate=!0,n.setRenderTarget(Qt),n.clear(),n.render(s,Wt),n.shadowMap.autoUpdate=!1,le.visible=ut,vt.forEach(Ge=>Ge.visible=!0),rs(1),ir.an.value=1,ir.bild.value=Qt.texture}let rs=x=>{for(let T of Ft)if(T.nah.length){let ne=T.g.position.distanceTo(a.position)*Math.tan(a.fov*St/360),ue=x&&(ne<(t>1?1.75:t?1.25:.85)||T===F.star&&ne<(t>1?2.2:1.5));T.nah.forEach(X=>X.visible=ue),T.fern.visible=!ue}},_p=new Us(n),xu=new Dr(t>1?128:64,{type:kn}),_u=new gr(.1,120,xu),ar=new Map,yu=x=>{let T=[];s.traverse(ne=>{ne.isMesh&&ne.visible&&!Object.values(D).includes(ne)&&ne.parent&&(T.push(ne),ne.visible=!1)}),x(),T.forEach(ne=>ne.visible=!0)};function yp(x){if(ar.has(x)){let T=ar.get(x);ar.delete(x),ar.set(x,T),s.environment=T.texture;return}if(yu(()=>{ir.an.value=0,_u.position.set(0,1.3,-3),_u.update(n,s);let T=_p.fromCubemap(xu.texture);ar.set(x,T),s.environment=T.texture}),ar.size>3){let T=ar.keys().next().value;ar.get(T).dispose(),ar.delete(T)}}yu(()=>{for(let x in D)he(x),q[x]=h.sh?.[x]||te(x,1.35,x==="v"?-3.5:-3)}),l(),ks.value=1;let bu=[0,0],$s=1;function Mu(x,T,ne){bu=[x,T,ne],n.setPixelRatio(1);let ue=In(2,Hi(x*ne*$s)&-2),X=In(2,Hi(T*ne*$s)&-2);n.setSize(ue,X,!1),r.groesse(ue,X),a.aspect=x/T;let pe=t>1?2:3;Qt.setSize(In(2,Hi(ue/pe)),In(2,Hi(X/pe))),ir.groesse.value.set(ue,X),F.zuletztNah=null,F.breit=x/T<1?.62:x/T<1.4?.82:1}let Su=-1,d_=!0,bp=0,Za=new Be,mc=new Be,gc=new Be;function Mp(x,T=x){let ne=Yn((x-fu)/nc,0,du-1e-4);F.sp=x,F.t=T,F.b=ne,F.s=ne*4,C(T),jl.value=Gi.zeit.value=T;let ue=gn.length-1;for(;ue>0&&gn[ue].b>ne;)ue--;let X=gn[ue];F.k=(ne-X.b)/(X.e-X.b);let pe=F.k,Te=ue!==Su;Su=ue,F.schnitt=X.b,Nr=0,F.star=null,Te&&he(X.s);let Me=Et[X.l],Ie=X.h(pe),vt=ne>=8&&ne<60&&ne!==23||ne>=60&&ne<66?1:.25,ut=(X.h===void 0,1);P[0].setRGB(...Me[0]).multiplyScalar(Ie[0]*(1+.08*vt*ge(0,3))),P[1].setRGB(...Me[1]).multiplyScalar(Ie[1]*V(1,.42+1.15*xe(0,2.4),vt*.85)),P[2].setRGB(...Me[2]).multiplyScalar(Ie[2]*V(1,.42+1.15*xe(1,2.4),vt*.85)),ks.value=X.nachher?1-kt(.7,.95,pe):1;let Ge=Gi.sh.value,et=q[X.s];for(let Re=0;Re<9;Re++){let Gt=0,bn=0,jn=0;for(let Kn=0;Kn<3;Kn++){let Vn=et[Kn][Re];Gt+=Vn[0]*P[Kn].r,bn+=Vn[1]*P[Kn].g,jn+=Vn[2]*P[Kn].b}Ge[Re].set(Gt,bn,jn)}Ft.forEach(Re=>{Re.g.visible=!1});for(let Re in tt)tt[Re].parent===s&&(tt[Re].visible=!1);We.forEach(Re=>Re.visible=!1),R.visible=!1,Dt.visible=!1,_.s.visible=!1,$l.value.forEach(Re=>Re.w=0),yr.vorher();let Oe=X.c(pe),Ke=X.schlag?1:.6,it=.007*(X.dof?.55:1),Tt=T*1.1,It=Oe[0]*(F.breit<1&&Gs(Oe[0])>1.6?V(1,F.breit,.5):1);a.position.set(It+Hs(Tt,1)*it,Oe[1]+Hs(Tt,2)*it*.8,Oe[2]+Hs(Tt,3)*it),a.up.set(Ye(Oe[7]||0),mn(Oe[7]||0),0);let yt=X.b===5||X.b===7||X.b===35||X.b===55?Oe[3]:Oe[3]*V(1,F.breit,.6);Se.set(yt+Hs(Tt*.9,4)*it*1.6,Oe[4]+Hs(Tt*.9,5)*it*1.4,Oe[5]),a.lookAt(Se);let ft=Math.tan(Oe[6]*St/360),Zt=a.aspect,vn=Zt>=1.5?ft:Zt<.8?ft*(X.dof>1.1?1.26:1.1):ft*1.06;if(a.fov=Ei(88,2*Math.atan(vn)*180/St*(1-.014*Ke*vt*(.5+.5*mn(F.s*St*2))**3)),a.updateProjectionMatrix(),a.updateMatrixWorld(!0),X.f(pe),rr[X.b]?.(pe),(X.b===36||X.b===50||X.b===55)&&pe>=.5){F.star=be;let Re=kt(.5,1,pe),Gt=X.b===36?.015-.36*Re:X.b===50?-.41+.39*Re:.14-.57*Re,bn=X.b===55?2.02:2.55;a.position.set(be.g.position.x+bn*Ye(Gt),1.14+.22*Re,be.g.position.z+bn*mn(Gt)),a.up.set(0,1,0),a.lookAt(be.g.position.x,1.12+.12*Re,be.g.position.z),a.fov=a.aspect<1?51:39,a.updateProjectionMatrix(),a.updateMatrixWorld(!0)}let zt=X.b>=58&&X.b<60,An=zt||[5,14,19,23,30,34,39,46,47,54].includes(X.b),Pn=F.star||(X.b===5?z:null);if(An&&Pn){let Re=rn(Pn,"Head").getWorldPosition(Se),Gt=ue%2?1:-1,bn=kt(0,1,pe);if(zt){let Vn=Gt*V(-.25,.14,bn),Tu=V(1.58,1.27,bn);a.position.set(Re.x*.55+Tu*Ye(Vn),Re.y+.038,-2.8+Tu*mn(Vn))}let jn=zt?.395:X.b===34?.56:.47,Kn=In(.45,a.position.distanceTo(Re));a.fov=2*Math.atan(In(jn,.265/Zt)/Kn)*180/St,se.copy(Re),se.y-=zt?.061:.094,se.x+=Gt*(zt?.013:.046)*Ye(pe*St),a.lookAt(se),a.updateProjectionMatrix(),a.updateMatrixWorld(!0)}if(!An&&a.aspect<1&&F.star&&!X.stat&&!X.nachher){let Re=Se.setFromMatrixPosition(rn(F.star,"Head").matrixWorld).applyMatrix4(a.matrixWorldInverse),Gt=Re.x/In(.2,-Re.z),bn=Math.tan(a.fov*St/360)*a.aspect*(X.dof?.14:.5);Re.z<-.3&&Gs(Gt)>bn&&(a.rotateY(-(Math.atan(Gt)-Math.atan(Math.sign(Gt)*bn))),a.updateMatrixWorld(!0))}if(a.aspect<1&&X.sp&&!X.stat&&!X.dof&&!X.nachher&&F.star!==be){let Re=Se.set(X.sp[0],1.52,X.sp[1]).applyMatrix4(a.matrixWorldInverse);if(Re.z<-.5){let Gt=Math.tan(a.fov*St/360),bn=Re.x/-Re.z,jn=Yn(Gs(bn)/a.aspect+.08-Gt,0,.32),Kn=a.aspect*(Gt+jn)*.78,Vn=Yn(bn-Yn(bn,-Kn,Kn),-.105,.105);a.rotateY(-Math.atan(Vn)),a.fov=2*Math.atan(Gt+jn)*180/St,a.updateProjectionMatrix(),a.updateMatrixWorld(!0)}}ai(X),yr.nachher(),Ft.forEach(Re=>ep(Re,a,r.h,t>1?1:.7,F));let or=[...ie,be,st].filter(Re=>Re.g.visible)[0],Zn=X.nah?st:F.star||[N,W,z].find(Re=>Re.g.visible)||or,yi=bt?st.g.position:X.kz?Se.set(...X.kz):Zn?Zn.g.position:Se.set(0,.8,-3),oi=se.copy(a.position).sub(yi).setY(0).normalize(),Xi=Xe.set(oi.z,0,-oi.x),Ci=X.s==="p"?-1:1;if(p.target.position.set(yi.x,1.15,yi.z),p.position.copy(p.target.position).addScaledVector(oi,2.7).addScaledVector(Xi,1.9*Ci).setY(2.75),p.intensity=(bt?43:61)*(X.key??1)*(X.dof>1?.87:1),p.color.setRGB(1,.86,.72),p.angle=.62,S.target.position.set(yi.x,1.3,yi.z),S.position.copy(S.target.position).addScaledVector(oi,-2.9).addScaledVector(Xi,2.5*Ci).setY(2.7),S.color.copy(P[1]).multiplyScalar(1/In(.001,In(P[1].r,P[1].g,P[1].b))),S.intensity=85*(X.rim??1)*V(.75,1.25,xe(0,2.4)*vt)*Ei(1,Ie[1]+.15),O.target.position.copy(S.target.position),O.position.copy(O.target.position).addScaledVector(oi,-2.7).addScaledVector(Xi,-2.6*Ci).setY(2.4),O.color.copy(P[2]).multiplyScalar(1/In(.001,In(P[2].r,P[2].g,P[2].b))),O.intensity=85*(X.rim??1)*V(.75,1.25,xe(1,2.4)*vt)*Ei(1,Ie[2]+.15),X.nachher){let Re=1-kt(.7,.95,pe);p.intensity*=Re,S.intensity*=Re,O.intensity*=Re}s.environmentIntensity=.54;let Ii=bt||F.star===be||X.dof>1.1;if(K(X,F.s,ks.value*(Ii?.78:1)*kt(.15,.95,ne)),Ii&&Zn){let Re=rn(Zn,"Head").getWorldPosition(Se);p.target.position.lerp(Re,.82),p.position.copy(p.target.position).addScaledVector(oi,2.36).addScaledVector(Xi,1.42*Ci).setY(Re.y+1.04),p.angle=.73,p.intensity=38*(X.key??1),p.color.setRGB(1,.9,.8),S.intensity*=1.27,O.intensity*=1.22}let Pi=X.nebel??1,bi=Za.copy(P[0]).multiplyScalar(.3).add(mc.copy(P[1]).multiplyScalar(.13)).add(gc.copy(P[2]).multiplyScalar(.13)),Jn=X.s==="v"?.045:X.s==="p"?.055:.075;au.value.set(bi.r*Jn*1.4,bi.g*Jn*1.4,bi.b*Jn*1.5,.012+.01*Pi),s.background.setRGB(bi.r*Jn*.55+6e-4,bi.g*Jn*.55+8e-4,bi.b*Jn*.6+.0018);let zr=le.material.uniforms;zr.f1.value.copy(P[1]).multiplyScalar(.055),zr.f2.value.copy(P[2]).multiplyScalar(.055),zr.f3.value.copy(P[0]).multiplyScalar(.018),zr.st.value=Ei(1,.34*Pi);let Ja=new ot,wu=le.geometry.attributes.d,Sp=X.s==="v"?9:3;for(let Re=0;Re<_e;Re++){let Gt=(Xn(Re+1)+T*.011*(1+Xn(Re+9)))%1;Ja.makeTranslation((Gt-.5)*Sp*2.2,Xn(Re+5)*(X.s==="v"?1.5:1.1)+.15,-1.5-Xn(Re+3)*(X.s==="v"?12:11)),le.setMatrixAt(Re,Ja),wu.setXYZW(Re,Xn(Re+7)*6+T*.05*(Xn(Re+2)-.5),2.4+Xn(Re+4)*2.6,Ye(Gt*St)*(.5+.5*Xn(Re+6)),Xn(Re+8))}wu.needsUpdate=le.instanceMatrix.needsUpdate=!0;let wp=X.s==="v"?[[-7,9,-13,0],[7,9,-13,1],[-3.5,10.4,-13.2,1],[3.5,10.4,-13.2,0],[-11,7,-9,0],[11,7,-9,1]]:X.s==="p"?[[-1.9,4.2,-3,0],[1.9,4.2,-3,1],[-1.9,4.2,-8.6,1],[1.9,4.2,-8.6,0]]:[[-1.35,2.85,-2.8,0],[1.35,2.85,-2.8,1],[-1.35,2.85,-6.5,1],[1.35,2.85,-6.5,0]],lr=new xn;for(let Re=0;Re<A;Re++){let Gt=wp[Re];if(!Gt){L.setMatrixAt(Re,Ja.makeScale(0,0,0)),ee.setMatrixAt(Re,Ja);continue}let bn=P[1+Gt[3]],jn=X.s==="v"?1:.35;lr.position.set(Gt[0],Gt[1],Gt[2]),lr.rotation.set((X.s==="v"?-.75:-.12)+.28*jn*Ye(F.s*St/4+Re),0,.45*jn*Ye(F.s*St/4*1.5+Re*1.9)-(Gt[0]>0?.25:-.25)*(X.s==="v"?1:.2));let Kn=Se.set(0,-1,0).applyQuaternion(lr.quaternion),Vn=Gt[1]/In(.35,-Kn.y);Re<4&&su.value[Re].set(Gt[0]+Vn*Kn.x,Gt[2]+Vn*Kn.z,1/(.11+Vn*Vn*.024),Pi*Ie[1+Gt[3]]),lr.scale.set(Vn*.16,Vn,Vn*.16),lr.updateMatrix(),L.setMatrixAt(Re,lr.matrix),L.setColorAt(Re,Za.copy(bn).multiplyScalar((X.s==="v"?.39:.155)*Pi)),lr.scale.setScalar(X.s==="v"?1.5:.001),lr.updateMatrix(),ee.setMatrixAt(Re,lr.matrix),ee.setColorAt(Re,Za.copy(bn).multiplyScalar(2.6))}for(let Re of[L,ee])Re.instanceMatrix.needsUpdate=!0,Re.instanceColor.needsUpdate=!0;let vc=X.feuer?In(Math.exp(-((ne-X.b)*4)%4*1.1),0)*(ne-X.b<4?1:0):0;if(E.visible=vc>.02,E.visible){let Re=E.material.uniforms;Re.ze.value=T,Re.an.value=vc,X.feuer.forEach(([Gt,bn],jn)=>Re.x.value[jn].set(Gt*V(1,F.breit,.5),0,bn)),S.intensity+=vc*60}if(G.visible=!!X.funken||X.b===62,G.visible){let Re=G.material.uniforms;Re.ze.value=T,Re.an.value=X.b===62?1-kt(.1,.3,pe):1,(X.funken||[[-4,-7],[4,-7]]).forEach(([Gt,bn],jn)=>Re.x.value[jn].set(Gt*V(1,F.breit,.5),0,bn))}if(j.visible=!!X.konf,j.visible&&(j.material.uniforms.ze.value=(ne-60)*nc,j.material.uniforms.li.value.copy(P[1]).add(P[2]).multiplyScalar(.1).add(Za.setRGB(.5,.45,.4)),j.material.uniforms.m.value.set(0,0,-3.2)),Nt.value.setRGB(9,8.4,7.6),Te){let Re=t>1?X.s+X.l:X.s;Re!==F.umfeld&&(yp(Re),F.umfeld=Re)}t>1||Te||F.zuletztNah!==bt||F.zuletztSolo!==Ii||!(bp++&1)?_i():rs(1),F.zuletztNah=bt,F.zuletztSolo=Ii;let Tp=ne<.6?1-kt(.02,.5,ne):ne>67.2?kt(67.25,67.95,ne):0,Ap=F.star===be?a.position.distanceTo(rn(be,"Head").getWorldPosition(Se)):typeof X.fo=="function"?X.fo(pe):X.fo||(Zn?In(.4,Se.setFromMatrixPosition(rn(Zn,"Head").matrixWorld).sub(a.position).dot(se.set(0,0,-1).transformDirection(a.matrixWorld))-.07):4);mc.setRGB(...Me[2]).multiplyScalar(.1),gc.setRGB(1.03,1,.955);let Ep=bt?dn-.05:Ap;return r.male(s,a,{zeit:T,fokus:Ep,dof:Ii?1.24:(X.dof??.28)*.76,belich:Ii?1.04:1.08,schatten:mc,lichter:gc,schwarz:Tp,weiss:0,bloom:.079,streif:.14,rand:.59,satt:.99,ab:0,balken:i.balken?i.balken():0}),ue}return{SH:q,male:Mp,groesse:Mu,setzSkala(x){Gs(x-$s)>.01&&($s=x,Mu(...bu))},skala:()=>$s,druck:sr,SP:$e,Z:F,SZ:gn,ENDE:fu+du*nc,TAKT:nc,V0:fu,r:n,cam:a,sz:s,teile:x=>{N=ie[x[0]],W=ie[x[1]],z=ie[x[2]]},ALLE:Ft,D:tt}}var yn=i=>document.getElementById(i),Xa=(i,e)=>{try{return e===void 0?localStorage.getItem(i):localStorage.setItem(i,e)}catch{return null}},cc=i=>{try{return JSON.parse(Xa(i)||"null")}catch{return null}},gu=new URLSearchParams(location.search),rc=cc("stadt")||{},t_=String(cc("latte-name")||"").slice(0,14)||"Du",ap={michelle:[1,9,2,0,0,0,10,9,10,4,10,1,0,0,0,0,0],latte:[0,8,1,0,4,1,4,1,4,3,4,0,2,1,0,0,0],jade:[0,1,0,3,0,0,0,3,7,3,1,0,1,0,0,0,0],gaggi:[0,0,3,1,3,0,0,0,3,1,10,3,7,0,0,0,0],anwalt:[1,3,0,0,0,0,0,2,10,0,10,1,1,0,0,0,0],samshel:[0,4,6,0,0,2,5,1,9,0,1,3,6,1,0,0,0],sevderus:[1,4,3,0,0,4,0,4,0,2,0,13,3,0,0,0,0],becher:[0,13,0,2,0,9,3,0,3,1,1,0,2,0,0,0,0],benno:[0,2,5,0,0,6,3,5,1,0,1,0,0,1,0,0,0]},n_=Array.isArray(rc.ich)&&rc.ich.length>=14?rc.ich:ap[rc.figur]||ap.latte,hc=matchMedia("(pointer:coarse)").matches,i_=navigator.deviceMemory&&navigator.deviceMemory<4||navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4&&hc,ac=gu.has("q")?+gu.get("q"):i_?0:hc?1:2,wt=null,zn=null,qa=null,qs=null,up=0,Xs=!1;var uc=!1,fp=null,oc=()=>Xa("lattesound")!=="off",r_=yn("film"),s_=()=>Math.min(devicePixelRatio||1,ac>1||ac?1.5:1.1),dp=()=>{wt&&wt.groesse(innerWidth,innerHeight,s_())},op=i=>{yn("los").textContent=i},pu=i=>new Promise(e=>setTimeout(e,i));async function a_(){let i=fetch("../lied.mp3").then(a=>{if(!a.ok)throw new Error("lied "+a.status);return a.arrayBuffer()}).then(async a=>{let o=window.OfflineAudioContext||window.webkitOfflineAudioContext;try{qa=await new o(2,44100,44100).decodeAudioData(a.slice(0))}catch{}return a}).catch(()=>null);wt=await sp({leinwand:r_,weg:"./",stufe:ac,figur:n_,fort:a=>{yn("bal").style.width=Math.round(a*70)+"%"}}),dp();let e=[.5,4.5,8.6,21.5,26.5,34.5,37.5,60.5,62.8,56.7];op("Licht wird eingerichtet"),await pu(40),wt.setzSkala(.38);for(let[a,o]of e.entries())wt.male(wt.V0+o*wt.TAKT,0),wt.r.info.reset(),yn("bal").style.width=70+Math.round((a+1)/e.length*26)+"%",await pu(30);wt.setzSkala(1);let t=wt.r.getContext(),n=new Uint8Array(4),r=()=>{let a=performance.now();for(let o=0;o<2;o++)wt.male(wt.V0+56.72*wt.TAKT,0);return t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,n),wt.r.info.reset(),(performance.now()-a)/2};r();let s=r();hc&&s>26&&wt.setzSkala(s>70?.5:s>42?.66:.8),window.__lied=await Promise.race([i,pu(9e3)]),wt.male(wt.V0+(ac>1?20.4:56.75)*wt.TAKT,0),wt.r.info.reset(),yn("bal").style.width="100%",document.body.classList.add("bereit"),yn("los").disabled=!1,op("Action!")}var lc=0,o_=()=>{if(!Xs)return 0;let i=(performance.now()-lc)/1e3;if(zn&&qs&&zn.state==="running"){let e=Math.max(0,zn.currentTime-up-(zn.outputLatency||0));return Math.abs(e-i)>.05&&(lc=performance.now()-e*1e3),e}return i};function l_(i){if(!qa||!zn)return;try{qs?.stop()}catch{}qs=zn.createBufferSource(),qs.buffer=qa;let e=zn.createGain();e.gain.value=oc()?.9:0,qs.connect(e).connect(zn.destination),wt.klang=e,up=zn.currentTime+.06-i,qs.start(zn.currentTime+.06,i)}function pp(i=0){if(wt){lc=performance.now()-i*1e3,Xs=!0,uc=!1,Object.assign(wt.SP,{art:"",seit:-99,pkt:0,tr:0,n:0,nahT:void 0}),document.body.className="bereit spielt",mp(0);try{zn??(zn=new(window.AudioContext||window.webkitAudioContext));let e=()=>l_((performance.now()-lc)/1e3),t=zn.resume();qa?zn.state==="running"?e():(t||Promise.resolve()).then(e,()=>{}):window.__lied&&zn.decodeAudioData(window.__lied.slice(0)).then(n=>{qa=n,e()},()=>{})}catch{}try{navigator.wakeLock?.request("screen").then(e=>fp=e,()=>{})}catch{}}}var c_=0,mp=i=>{c_=i,yn("fame").textContent=Math.round(i)},gp=(i,e)=>{if(e?.preventDefault(),!Xs||uc)return;let t=wt.druck(i),n=document.querySelector('[data-a="'+i+'"]');mp(wt.SP.pkt),n.classList.remove("gut","spitze"),n.offsetWidth,t&&n.classList.add(t>1?"spitze":"gut"),navigator.vibrate?.(t>1?18:8);let r=document.createElement("i");r.className="plus"+(t>1?" top":""),r.textContent=t>1?"Im Takt!":t?"+6":"+2",n.append(r),setTimeout(()=>r.remove(),700)};document.querySelectorAll("[data-a]").forEach(i=>i.addEventListener("pointerdown",e=>gp(i.dataset.a,e)));addEventListener("keydown",i=>{let e={1:"tanz",2:"flagge",3:"zeichen",4:"nah"}[i.key];e&&!i.repeat&&gp(e),i.key==="Escape"&&(location.href="../")});yn("los").onclick=()=>pp(+(gu.get("b")||0)*2.526);yn("zu").onclick=()=>location.href="../";yn("ton").onclick=()=>{Xa("lattesound",oc()?"off":"on"),vp(),wt?.klang&&(wt.klang.gain.value=oc()?.9:0)};var vp=()=>yn("ton").classList.toggle("aus",!oc());vp();yn("nochmal").onclick=()=>pp(0);yn("heim").onclick=()=>location.href="../";var h_=[[0,"Statist"],[250,"Komparse"],[600,"Nebenrolle"],[1100,"Publikumsliebling"],[1800,"Hauptrolle"],[2600,"Superstar"]];function u_(){uc=!0,Xs=!1;try{fp?.release()}catch{}let i=Math.round(wt.SP.pkt),e=h_.findLast(r=>i>=r[0])[1],t=cc("dreh")||{},n=Math.max(t.b||0,i);if(Xa("dreh",JSON.stringify({n:(t.n||0)+1,b:n})),document.body.className="bereit ende",yn("rolle").textContent=e,yn("wer").textContent=t_,yn("pkt").textContent=i,yn("neu").hidden=!(i>(t.b||0)&&i>0),window.BOARD&&i>(t.b||0))try{BOARD.result(document.createElement("div"),"dreh","fame",i)}catch{}}var lp=0,mu=0,sc=0,cp=0;function xp(i){if(requestAnimationFrame(xp),!wt)return;let e=i-lp;if(lp=i,!document.hidden){if(Xs){let t=o_();if(t>=wt.ENDE-.05)return u_();wt.male(t,t),wt.r.info.reset();let n=(wt.Z.s%1+1)%1;document.documentElement.style.setProperty("--t",n.toFixed(3));let r=Math.floor(t*25);if(r!==cp){cp=r;let s=a=>String(Math.floor(a)).padStart(2,"0");yn("tc").textContent="00:"+s(t/60)+":"+s(t%60)+":"+s(r%25)}if(yn("titel").classList.toggle("an",wt.Z.b>.7&&wt.Z.b<2),e<200&&(mu+=e,sc++),sc>=30){let s=mu/sc;sc=mu=0;let a=wt.skala();s>30&&a>.5?wt.setzSkala(Math.max(.5,a*(s>45?.78:.88))):s<18.5&&a<1&&wt.setzSkala(Math.min(1,a*1.08))}}else if(!hc&&!uc&&document.body.classList.contains("bereit")){let t=wt.V0+(20.4+i*12e-5%1.4)*wt.TAKT;wt.male(t,i/1e3),wt.r.info.reset()}}}addEventListener("resize",dp);document.addEventListener("visibilitychange",()=>{!zn||!Xs||(document.hidden?zn.suspend():zn.resume())});var f_=(()=>{try{let i=document.createElement("canvas").getContext("webgl2");return!!i&&!!i.getExtension("EXT_color_buffer_float")||!!i&&!!i.getExtension("EXT_color_buffer_half_float")}catch{return!1}})();f_?a_().then(()=>requestAnimationFrame(xp)).catch(i=>{console.error(i),hp(i)}):hp("WebGL2 fehlt");function hp(i){let e=document.createElement("p");e.style.cssText="margin:0;opacity:.6;font-size:12px;text-align:center;max-width:300px;overflow-wrap:anywhere",e.textContent=String(i?.message||i||"").slice(0,160),yn("vorn").append(e),yn("los").textContent="Geht auf diesem Ger\xE4t nicht";let t=cc("dreh")||{};Xa("dreh",JSON.stringify({n:(t.n||0)+1,b:t.b||0})),yn("los").disabled=!1,yn("los").onclick=()=>location.href="../"}window.DF=()=>wt;})();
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
