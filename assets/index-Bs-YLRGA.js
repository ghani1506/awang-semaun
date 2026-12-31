var _b=Object.defineProperty;var yb=(n,e,t)=>e in n?_b(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var $d=(n,e,t)=>yb(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function t(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(a){if(a.ep)return;a.ep=!0;const s=t(a);fetch(a.href,s)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const kf="186",Mb=0,Zd=1,wb=2,ro=1,Sb=2,Qr=3,Na=0,Un=1,on=2,ca=0,oo=1,gh=2,Qd=3,e0=4,zf=5,Xs=100,Tb=101,Eb=102,Ab=103,Rm=104,Rb=200,pl=201,Cb=202,Pb=203,Cm=204,Df=205,Lb=206,kb=207,zb=208,Db=209,Ib=210,Nb=211,Fb=212,Ub=213,Ob=214,bh=0,xh=1,vh=2,Eo=3,_h=4,yh=5,Mh=6,wh=7,Pm=0,Bb=1,Gb=2,ji=0,Lm=1,km=2,zm=3,If=4,Dm=5,Im=6,Nm=7,t0="attached",Hb="detached",Fm=300,rs=301,ur=302,lu=303,uu=304,Ul=306,hr=1e3,Vi=1001,ml=1002,cn=1003,Um=1004,eo=1005,en=1006,Kc=1007,oi=1008,Bn=1009,Om=1010,Bm=1011,Ao=1012,Nf=1013,qi=1014,ci=1015,Wn=1016,Ff=1017,Uf=1018,Ro=1020,Gm=35902,Hm=35899,Vm=1021,Wm=1022,li=1023,ha=1026,Qa=1027,Ol=1028,Of=1029,os=1030,Bf=1031,Gf=1033,Jc=33776,Yc=33777,$c=33778,Zc=33779,Sh=35840,Th=35841,Eh=35842,Ah=35843,Rh=36196,Ch=37492,Ph=37496,Lh=37488,kh=37489,gl=37490,zh=37491,Dh=37808,Ih=37809,Nh=37810,Fh=37811,Uh=37812,Oh=37813,Bh=37814,Gh=37815,Hh=37816,Vh=37817,Wh=37818,jh=37819,qh=37820,Xh=37821,Kh=36492,Jh=36494,Yh=36495,$h=36283,Zh=36284,bl=36285,Qh=36286,Co=2300,Po=2301,hu=2302,n0=2303,i0=2400,a0=2401,s0=2402,Vb=2500,Wb=0,jm=1,ef=2,jb=3200,tf=0,qb=1,Pa="",Vt="srgb",jn="srgb-linear",xl="linear",At="srgb",fu=7680,Xb=519,Kb=512,Jb=513,Yb=514,Hf=515,$b=516,Zb=517,Vf=518,Qb=519,qm=35044,vl=35048,r0="300 es",Wi=2e3,Lo=2001;function ex(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function tx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ko(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function nx(){const n=ko("canvas");return n.style.display="block",n}const o0={};function _l(...n){const e="THREE."+n.shift();console.log(e,...n)}function Xm(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Oe(...n){n=Xm(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ke(...n){n=Xm(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function nr(...n){const e=n.join(" ");e in o0||(o0[e]=!0,Oe(...n))}function ix(n,e,t){return new Promise(function(i,a){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:a();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const ax={[bh]:xh,[vh]:Mh,[_h]:wh,[Eo]:yh,[xh]:bh,[Mh]:vh,[wh]:_h,[yh]:Eo};class ms{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const a=i[e];if(a!==void 0){const s=a.indexOf(t);s!==-1&&a.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const a=i.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,e);e.target=null}}}const Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let c0=1234567;const co=Math.PI/180,fr=180/Math.PI;function fi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function lt(n,e,t){return Math.max(e,Math.min(t,n))}function Wf(n,e){return(n%e+e)%e}function sx(n,e,t,i,a){return i+(n-e)*(a-i)/(t-e)}function rx(n,e,t){return n!==e?(t-n)/(e-n):0}function lo(n,e,t){return(1-t)*n+t*e}function ox(n,e,t,i){return lo(n,e,1-Math.exp(-t*i))}function cx(n,e=1){return e-Math.abs(Wf(n,e*2)-e)}function lx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function ux(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function hx(n,e){return n+Math.floor(Math.random()*(e-n+1))}function fx(n,e){return n+Math.random()*(e-n)}function dx(n){return n*(.5-Math.random())}function px(n){n!==void 0&&(c0=n);let e=c0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function mx(n){return n*co}function gx(n){return n*fr}function bx(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function xx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function vx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function _x(n,e,t,i,a){const s=Math.cos,r=Math.sin,o=s(t/2),c=r(t/2),l=s((e+i)/2),u=r((e+i)/2),h=s((e-i)/2),f=r((e-i)/2),d=s((i-e)/2),m=r((i-e)/2);switch(a){case"XYX":n.set(o*u,c*h,c*f,o*l);break;case"YZY":n.set(c*f,o*u,c*h,o*l);break;case"ZXZ":n.set(c*h,c*f,o*u,o*l);break;case"XZX":n.set(o*u,c*m,c*d,o*l);break;case"YXY":n.set(c*d,o*u,c*m,o*l);break;case"ZYZ":n.set(c*m,c*d,o*u,o*l);break;default:Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Ti(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Rt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Bl={DEG2RAD:co,RAD2DEG:fr,generateUUID:fi,clamp:lt,euclideanModulo:Wf,mapLinear:sx,inverseLerp:rx,lerp:lo,damp:ox,pingpong:cx,smoothstep:lx,smootherstep:ux,randInt:hx,randFloat:fx,randFloatSpread:dx,seededRandom:px,degToRad:mx,radToDeg:gx,isPowerOfTwo:bx,ceilPowerOfTwo:xx,floorPowerOfTwo:vx,setQuaternionFromProperEuler:_x,normalize:Rt,denormalize:Ti},Nd=class Nd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6],this.y=a[1]*t+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),a=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*i-r*a+e.x,this.y=s*a+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nd.prototype.isVector2=!0;let le=Nd;class vn{constructor(e=0,t=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=a}static slerpFlat(e,t,i,a,s,r,o){let c=i[a+0],l=i[a+1],u=i[a+2],h=i[a+3],f=s[r+0],d=s[r+1],m=s[r+2],b=s[r+3];if(h!==b||c!==f||l!==d||u!==m){let g=c*f+l*d+u*m+h*b;g<0&&(f=-f,d=-d,m=-m,b=-b,g=-g);let p=1-o;if(g<.9995){const x=Math.acos(g),M=Math.sin(x);p=Math.sin(p*x)/M,o=Math.sin(o*x)/M,c=c*p+f*o,l=l*p+d*o,u=u*p+m*o,h=h*p+b*o}else{c=c*p+f*o,l=l*p+d*o,u=u*p+m*o,h=h*p+b*o;const x=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=x,l*=x,u*=x,h*=x}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,a,s,r){const o=i[a],c=i[a+1],l=i[a+2],u=i[a+3],h=s[r],f=s[r+1],d=s[r+2],m=s[r+3];return e[t]=o*m+u*h+c*d-l*f,e[t+1]=c*m+u*f+l*h-o*d,e[t+2]=l*m+u*d+o*f-c*h,e[t+3]=u*m-o*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,a){return this._x=e,this._y=t,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,a=e._y,s=e._z,r=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(a/2),h=o(s/2),f=c(i/2),d=c(a/2),m=c(s/2);switch(r){case"XYZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"YZX":this._x=f*u*h+l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h-f*d*m;break;case"XZY":this._x=f*u*h-l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h+f*d*m;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],a=t[4],s=t[8],r=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=i+o+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(r-a)*d}else if(i>o&&i>h){const d=2*Math.sqrt(1+i-o-h);this._w=(u-c)/d,this._x=.25*d,this._y=(a+r)/d,this._z=(s+l)/d}else if(o>h){const d=2*Math.sqrt(1+o-i-h);this._w=(s-l)/d,this._x=(a+r)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-i-o);this._w=(r-a)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const a=Math.min(1,t/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,a=e._y,s=e._z,r=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+r*o+a*l-s*c,this._y=a*u+r*c+s*o-i*l,this._z=s*u+r*l+i*c-a*o,this._w=r*u-i*o-a*c-s*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,a=e._y,s=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,a=-a,s=-s,r=-r,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+a*t,this._z=this._z*c+s*t,this._w=this._w*c+r*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+a*t,this._z=this._z*c+s*t,this._w=this._w*c+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Fd=class Fd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(l0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(l0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*a,this.y=s[1]*t+s[4]*i+s[7]*a,this.z=s[2]*t+s[5]*i+s[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,a=this.z,s=e.elements,r=1/(s[3]*t+s[7]*i+s[11]*a+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*a+s[12])*r,this.y=(s[1]*t+s[5]*i+s[9]*a+s[13])*r,this.z=(s[2]*t+s[6]*i+s[10]*a+s[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,a=this.z,s=e.x,r=e.y,o=e.z,c=e.w,l=2*(r*a-o*i),u=2*(o*t-s*a),h=2*(s*i-r*t);return this.x=t+c*l+r*h-o*u,this.y=i+c*u+o*l-s*h,this.z=a+c*h+s*u-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*a,this.y=s[1]*t+s[5]*i+s[9]*a,this.z=s[2]*t+s[6]*i+s[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,a=e.y,s=e.z,r=t.x,o=t.y,c=t.z;return this.x=a*c-s*o,this.y=s*r-i*c,this.z=i*o-a*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return du.copy(this).projectOnVector(e),this.sub(du)}reflect(e){return this.sub(du.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return t*t+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const a=Math.sin(t)*e;return this.x=a*Math.sin(i),this.y=Math.cos(t)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Fd.prototype.isVector3=!0;let C=Fd;const du=new C,l0=new vn,Ud=class Ud{constructor(e,t,i,a,s,r,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,a,s,r,o,c,l)}set(e,t,i,a,s,r,o,c,l){const u=this.elements;return u[0]=e,u[1]=a,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=r,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,a=t.elements,s=this.elements,r=i[0],o=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],d=i[5],m=i[8],b=a[0],g=a[3],p=a[6],x=a[1],M=a[4],v=a[7],w=a[2],_=a[5],S=a[8];return s[0]=r*b+o*x+c*w,s[3]=r*g+o*M+c*_,s[6]=r*p+o*v+c*S,s[1]=l*b+u*x+h*w,s[4]=l*g+u*M+h*_,s[7]=l*p+u*v+h*S,s[2]=f*b+d*x+m*w,s[5]=f*g+d*M+m*_,s[8]=f*p+d*v+m*S,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*r*u-t*o*l-i*s*u+i*o*c+a*s*l-a*r*c}invert(){const e=this.elements,t=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*r-o*l,f=o*c-u*s,d=l*s-r*c,m=t*h+i*f+a*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/m;return e[0]=h*b,e[1]=(a*l-u*i)*b,e[2]=(o*i-a*r)*b,e[3]=f*b,e[4]=(u*t-a*c)*b,e[5]=(a*s-o*t)*b,e[6]=d*b,e[7]=(i*c-l*t)*b,e[8]=(r*t-i*s)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,a,s,r,o){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*r+l*o)+r+e,-a*l,a*c,-a*(-l*r+c*o)+o+t,0,0,1),this}scale(e,t){return nr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pu.makeScale(e,t)),this}rotate(e){return nr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pu.makeRotation(-e)),this}translate(e,t){return nr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let a=0;a<9;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ud.prototype.isMatrix3=!0;let tt=Ud;const pu=new tt,u0=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),h0=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yx(){const n={enabled:!0,workingColorSpace:jn,spaces:{},convert:function(a,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===At&&(a.r=la(a.r),a.g=la(a.g),a.b=la(a.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===At&&(a.r=ir(a.r),a.g=ir(a.g),a.b=ir(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Pa?xl:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,r){return a.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,s){return nr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(a,s)},toWorkingColorSpace:function(a,s){return nr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(a,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[jn]:{primaries:e,whitePoint:i,transfer:xl,toXYZ:u0,fromXYZ:h0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:i,transfer:At,toXYZ:u0,fromXYZ:h0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),n}const mt=yx();function la(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ws;class Mx{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ws===void 0&&(ws=ko("canvas")),ws.width=e.width,ws.height=e.height;const a=ws.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),i=ws}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ko("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const a=i.getImageData(0,0,e.width,e.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=la(s[r]/255)*255;return i.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(la(t[i]/255)*255):t[i]=la(t[i]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let wx=0;class jf{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wx++}),this.uuid=fi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(mu(a[r].image)):s.push(mu(a[r]))}else s=mu(a);i.url=s}return t||(e.images[this.uuid]=i),i}}function mu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Mx.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}let Sx=0;const gu=new C;class un extends ms{constructor(e=un.DEFAULT_IMAGE,t=un.DEFAULT_MAPPING,i=Vi,a=Vi,s=en,r=oi,o=li,c=Bn,l=un.DEFAULT_ANISOTROPY,u=Pa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sx++}),this.uuid=fi(),this.name="",this.source=new jf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(gu).x}get height(){return this.source.getSize(gu).y}get depth(){return this.source.getSize(gu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hr:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case ml:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hr:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case ml:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Fm;un.DEFAULT_ANISOTROPY=1;const Od=class Od{constructor(e=0,t=0,i=0,a=1){this.x=e,this.y=t,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,a){return this.x=e,this.y=t,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,a=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*a+r[12]*s,this.y=r[1]*t+r[5]*i+r[9]*a+r[13]*s,this.z=r[2]*t+r[6]*i+r[10]*a+r[14]*s,this.w=r[3]*t+r[7]*i+r[11]*a+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,a,s;const c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],m=c[9],b=c[2],g=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-b)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+b)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(l+1)/2,v=(d+1)/2,w=(p+1)/2,_=(u+f)/4,S=(h+b)/4,y=(m+g)/4;return M>v&&M>w?M<.01?(i=0,a=.707106781,s=.707106781):(i=Math.sqrt(M),a=_/i,s=S/i):v>w?v<.01?(i=.707106781,a=0,s=.707106781):(a=Math.sqrt(v),i=_/a,s=y/a):w<.01?(i=.707106781,a=.707106781,s=0):(s=Math.sqrt(w),i=S/s,a=y/s),this.set(i,a,s,t),this}let x=Math.sqrt((g-m)*(g-m)+(h-b)*(h-b)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(h-b)/x,this.z=(f-u)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Od.prototype.isVector4=!0;let wt=Od;class Tx extends ms{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t),this.textures=[];const a={width:e,height:t,depth:i.depth},s=new un(a),r=i.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=i,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const a=Object.assign({},e.textures[t].image);this.textures[t].source=new jf(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Pn extends Tx{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Km extends un{constructor(e=null,t=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=cn,this.minFilter=cn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ex extends un{constructor(e=null,t=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=cn,this.minFilter=cn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Fl=class Fl{constructor(e,t,i,a,s,r,o,c,l,u,h,f,d,m,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,a,s,r,o,c,l,u,h,f,d,m,b,g)}set(e,t,i,a,s,r,o,c,l,u,h,f,d,m,b,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=a,p[1]=s,p[5]=r,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=b,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fl().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,a=1/Ss.setFromMatrixColumn(e,0).length(),s=1/Ss.setFromMatrixColumn(e,1).length(),r=1/Ss.setFromMatrixColumn(e,2).length();return t[0]=i[0]*a,t[1]=i[1]*a,t[2]=i[2]*a,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,a=e.y,s=e.z,r=Math.cos(i),o=Math.sin(i),c=Math.cos(a),l=Math.sin(a),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=r*u,d=r*h,m=o*u,b=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+m*l,t[5]=f-b*l,t[9]=-o*c,t[2]=b-f*l,t[6]=m+d*l,t[10]=r*c}else if(e.order==="YXZ"){const f=c*u,d=c*h,m=l*u,b=l*h;t[0]=f+b*o,t[4]=m*o-d,t[8]=r*l,t[1]=r*h,t[5]=r*u,t[9]=-o,t[2]=d*o-m,t[6]=b+f*o,t[10]=r*c}else if(e.order==="ZXY"){const f=c*u,d=c*h,m=l*u,b=l*h;t[0]=f-b*o,t[4]=-r*h,t[8]=m+d*o,t[1]=d+m*o,t[5]=r*u,t[9]=b-f*o,t[2]=-r*l,t[6]=o,t[10]=r*c}else if(e.order==="ZYX"){const f=r*u,d=r*h,m=o*u,b=o*h;t[0]=c*u,t[4]=m*l-d,t[8]=f*l+b,t[1]=c*h,t[5]=b*l+f,t[9]=d*l-m,t[2]=-l,t[6]=o*c,t[10]=r*c}else if(e.order==="YZX"){const f=r*c,d=r*l,m=o*c,b=o*l;t[0]=c*u,t[4]=b-f*h,t[8]=m*h+d,t[1]=h,t[5]=r*u,t[9]=-o*u,t[2]=-l*u,t[6]=d*h+m,t[10]=f-b*h}else if(e.order==="XZY"){const f=r*c,d=r*l,m=o*c,b=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+b,t[5]=r*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=o*u,t[10]=b*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ax,e,Rx)}lookAt(e,t,i){const a=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),va.crossVectors(i,qn),va.lengthSq()===0&&(Math.abs(i.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),va.crossVectors(i,qn)),va.normalize(),nc.crossVectors(qn,va),a[0]=va.x,a[4]=nc.x,a[8]=qn.x,a[1]=va.y,a[5]=nc.y,a[9]=qn.y,a[2]=va.z,a[6]=nc.z,a[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,a=t.elements,s=this.elements,r=i[0],o=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],d=i[13],m=i[2],b=i[6],g=i[10],p=i[14],x=i[3],M=i[7],v=i[11],w=i[15],_=a[0],S=a[4],y=a[8],E=a[12],R=a[1],k=a[5],I=a[9],D=a[13],z=a[2],B=a[6],q=a[10],Z=a[14],se=a[3],j=a[7],U=a[11],V=a[15];return s[0]=r*_+o*R+c*z+l*se,s[4]=r*S+o*k+c*B+l*j,s[8]=r*y+o*I+c*q+l*U,s[12]=r*E+o*D+c*Z+l*V,s[1]=u*_+h*R+f*z+d*se,s[5]=u*S+h*k+f*B+d*j,s[9]=u*y+h*I+f*q+d*U,s[13]=u*E+h*D+f*Z+d*V,s[2]=m*_+b*R+g*z+p*se,s[6]=m*S+b*k+g*B+p*j,s[10]=m*y+b*I+g*q+p*U,s[14]=m*E+b*D+g*Z+p*V,s[3]=x*_+M*R+v*z+w*se,s[7]=x*S+M*k+v*B+w*j,s[11]=x*y+M*I+v*q+w*U,s[15]=x*E+M*D+v*Z+w*V,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],a=e[8],s=e[12],r=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],b=e[7],g=e[11],p=e[15],x=c*d-l*f,M=o*d-l*h,v=o*f-c*h,w=r*d-l*u,_=r*f-c*u,S=r*h-o*u;return t*(b*x-g*M+p*v)-i*(m*x-g*w+p*_)+a*(m*M-b*w+p*S)-s*(m*v-b*_+g*S)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],a=e[8],s=e[1],r=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(r*u-o*l)-i*(s*u-o*c)+a*(s*l-r*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],b=e[13],g=e[14],p=e[15],x=t*o-i*r,M=t*c-a*r,v=t*l-s*r,w=i*c-a*o,_=i*l-s*o,S=a*l-s*c,y=u*b-h*m,E=u*g-f*m,R=u*p-d*m,k=h*g-f*b,I=h*p-d*b,D=f*p-d*g,z=x*D-M*I+v*k+w*R-_*E+S*y;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/z;return e[0]=(o*D-c*I+l*k)*B,e[1]=(a*I-i*D-s*k)*B,e[2]=(b*S-g*_+p*w)*B,e[3]=(f*_-h*S-d*w)*B,e[4]=(c*R-r*D-l*E)*B,e[5]=(t*D-a*R+s*E)*B,e[6]=(g*v-m*S-p*M)*B,e[7]=(u*S-f*v+d*M)*B,e[8]=(r*I-o*R+l*y)*B,e[9]=(i*R-t*I-s*y)*B,e[10]=(m*_-b*v+p*x)*B,e[11]=(h*v-u*_-d*x)*B,e[12]=(o*E-r*k-c*y)*B,e[13]=(t*k-i*E+a*y)*B,e[14]=(b*M-m*w-g*x)*B,e[15]=(u*w-h*M+f*x)*B,this}scale(e){const t=this.elements,i=e.x,a=e.y,s=e.z;return t[0]*=i,t[4]*=a,t[8]*=s,t[1]*=i,t[5]*=a,t[9]*=s,t[2]*=i,t[6]*=a,t[10]*=s,t[3]*=i,t[7]*=a,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,a))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),a=Math.sin(t),s=1-i,r=e.x,o=e.y,c=e.z,l=s*r,u=s*o;return this.set(l*r+i,l*o-a*c,l*c+a*o,0,l*o+a*c,u*o+i,u*c-a*r,0,l*c-a*o,u*c+a*r,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,a,s,r){return this.set(1,i,s,0,e,1,r,0,t,a,1,0,0,0,0,1),this}compose(e,t,i){const a=this.elements,s=t._x,r=t._y,o=t._z,c=t._w,l=s+s,u=r+r,h=o+o,f=s*l,d=s*u,m=s*h,b=r*u,g=r*h,p=o*h,x=c*l,M=c*u,v=c*h,w=i.x,_=i.y,S=i.z;return a[0]=(1-(b+p))*w,a[1]=(d+v)*w,a[2]=(m-M)*w,a[3]=0,a[4]=(d-v)*_,a[5]=(1-(f+p))*_,a[6]=(g+x)*_,a[7]=0,a[8]=(m+M)*S,a[9]=(g-x)*S,a[10]=(1-(f+b))*S,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,i){const a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let r=Ss.set(a[0],a[1],a[2]).length();const o=Ss.set(a[4],a[5],a[6]).length(),c=Ss.set(a[8],a[9],a[10]).length();s<0&&(r=-r),vi.copy(this);const l=1/r,u=1/o,h=1/c;return vi.elements[0]*=l,vi.elements[1]*=l,vi.elements[2]*=l,vi.elements[4]*=u,vi.elements[5]*=u,vi.elements[6]*=u,vi.elements[8]*=h,vi.elements[9]*=h,vi.elements[10]*=h,t.setFromRotationMatrix(vi),i.x=r,i.y=o,i.z=c,this}makePerspective(e,t,i,a,s,r,o=Wi,c=!1){const l=this.elements,u=2*s/(t-e),h=2*s/(i-a),f=(t+e)/(t-e),d=(i+a)/(i-a);let m,b;if(c)m=s/(r-s),b=r*s/(r-s);else if(o===Wi)m=-(r+s)/(r-s),b=-2*r*s/(r-s);else if(o===Lo)m=-r/(r-s),b=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,a,s,r,o=Wi,c=!1){const l=this.elements,u=2/(t-e),h=2/(i-a),f=-(t+e)/(t-e),d=-(i+a)/(i-a);let m,b;if(c)m=1/(r-s),b=r/(r-s);else if(o===Wi)m=-2/(r-s),b=-(r+s)/(r-s);else if(o===Lo)m=-1/(r-s),b=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let a=0;a<16;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Fl.prototype.isMatrix4=!0;let ze=Fl;const Ss=new C,vi=new ze,Ax=new C(0,0,0),Rx=new C(1,1,1),va=new C,nc=new C,qn=new C,f0=new ze,d0=new vn;class di{constructor(e=0,t=0,i=0,a=di.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,a=this._order){return this._x=e,this._y=t,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const a=e.elements,s=a[0],r=a[4],o=a[8],c=a[1],l=a[5],u=a[9],h=a[2],f=a[6],d=a[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-lt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return f0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(f0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return d0.setFromEuler(this),this.setFromQuaternion(d0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}di.DEFAULT_ORDER="XYZ";class qf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Cx=0;const p0=new C,Ts=new vn,Yi=new ze,ic=new C,Pr=new C,Px=new C,Lx=new vn,m0=new C(1,0,0),g0=new C(0,1,0),b0=new C(0,0,1),x0={type:"added"},kx={type:"removed"},Es={type:"childadded",child:null},bu={type:"childremoved",child:null};class Pt extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pt.DEFAULT_UP.clone();const e=new C,t=new di,i=new vn,a=new C(1,1,1);function s(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ze},normalMatrix:{value:new tt}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=Pt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.premultiply(Ts),this}rotateX(e){return this.rotateOnAxis(m0,e)}rotateY(e){return this.rotateOnAxis(g0,e)}rotateZ(e){return this.rotateOnAxis(b0,e)}translateOnAxis(e,t){return p0.copy(e).applyQuaternion(this.quaternion),this.position.add(p0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(m0,e)}translateY(e){return this.translateOnAxis(g0,e)}translateZ(e){return this.translateOnAxis(b0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ic.copy(e):ic.set(e,t,i);const a=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(Pr,ic,this.up):Yi.lookAt(ic,Pr,this.up),this.quaternion.setFromRotationMatrix(Yi),a&&(Yi.extractRotation(a.matrixWorld),Ts.setFromRotationMatrix(Yi),this.quaternion.premultiply(Ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(x0),Es.child=e,this.dispatchEvent(Es),Es.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kx),bu.child=e,this.dispatchEvent(bu),bu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(x0),Es.child=e,this.dispatchEvent(Es),Es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,a=this.children.length;i<a;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,e,Px),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,Lx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,a=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*a,s[13]+=i-s[1]*t-s[5]*i-s[9]*a,s[14]+=a-s[2]*t-s[6]*i-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));a.material=o}else a.material=s(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];a.animations.push(s(e.animations,c))}}if(t){const o=r(e.geometries),c=r(e.materials),l=r(e.textures),u=r(e.images),h=r(e.shapes),f=r(e.skeletons),d=r(e.animations),m=r(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=a,i;function r(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const a=e.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Pt.DEFAULT_UP=new C(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ye extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const zx={type:"move"};class xu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let a=null,s=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(const b of e.hand.values()){const g=t.getJointPose(b,i),p=this._getHandJoint(l,b);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(a=t.getPose(e.targetRaySpace,i),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zx)))}return o!==null&&(o.visible=a!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ye;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Jm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_a={h:0,s:0,l:0},ac={h:0,s:0,l:0};function vu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ue{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,a=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.colorSpaceToWorking(this,a),this}setHSL(e,t,i,a=mt.workingColorSpace){if(e=Wf(e,1),t=lt(t,0,1),i=lt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,r=2*i-s;this.r=vu(r,s,e+1/3),this.g=vu(r,s,e),this.b=vu(r,s,e-1/3)}return mt.colorSpaceToWorking(this,a),this}setStyle(e,t=Vt){function i(s){s!==void 0&&parseFloat(s)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){const i=Jm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=la(e.r),this.g=la(e.g),this.b=la(e.b),this}copyLinearToSRGB(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return mt.workingToColorSpace(Tn.copy(this),e),Math.round(lt(Tn.r*255,0,255))*65536+Math.round(lt(Tn.g*255,0,255))*256+Math.round(lt(Tn.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(Tn.copy(this),t);const i=Tn.r,a=Tn.g,s=Tn.b,r=Math.max(i,a,s),o=Math.min(i,a,s);let c,l;const u=(o+r)/2;if(o===r)c=0,l=0;else{const h=r-o;switch(l=u<=.5?h/(r+o):h/(2-r-o),r){case i:c=(a-s)/h+(a<s?6:0);break;case a:c=(s-i)/h+2;break;case s:c=(i-a)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=Vt){mt.workingToColorSpace(Tn.copy(this),e);const t=Tn.r,i=Tn.g,a=Tn.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,t,i){return this.getHSL(_a),this.setHSL(_a.h+e,_a.s+t,_a.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(_a),e.getHSL(ac);const i=lo(_a.h,ac.h,t),a=lo(_a.s,ac.s,t),s=lo(_a.l,ac.l,t);return this.setHSL(i,a,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,a=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*a,this.g=s[1]*t+s[4]*i+s[7]*a,this.b=s[2]*t+s[5]*i+s[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tn=new ue;ue.NAMES=Jm;class Xf{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ue(e),this.density=t}clone(){return new Xf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Kf extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const _i=new C,$i=new C,_u=new C,Zi=new C,As=new C,Rs=new C,v0=new C,yu=new C,Mu=new C,wu=new C,Su=new wt,Tu=new wt,Eu=new wt;class si{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,a){a.subVectors(i,t),_i.subVectors(e,t),a.cross(_i);const s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(e,t,i,a,s){_i.subVectors(a,t),$i.subVectors(i,t),_u.subVectors(e,t);const r=_i.dot(_i),o=_i.dot($i),c=_i.dot(_u),l=$i.dot($i),u=$i.dot(_u),h=r*l-o*o;if(h===0)return s.set(0,0,0),null;const f=1/h,d=(l*c-o*u)*f,m=(r*u-o*c)*f;return s.set(1-d-m,m,d)}static containsPoint(e,t,i,a){return this.getBarycoord(e,t,i,a,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,i,a,s,r,o,c){return this.getBarycoord(e,t,i,a,Zi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Zi.x),c.addScaledVector(r,Zi.y),c.addScaledVector(o,Zi.z),c)}static getInterpolatedAttribute(e,t,i,a,s,r){return Su.setScalar(0),Tu.setScalar(0),Eu.setScalar(0),Su.fromBufferAttribute(e,t),Tu.fromBufferAttribute(e,i),Eu.fromBufferAttribute(e,a),r.setScalar(0),r.addScaledVector(Su,s.x),r.addScaledVector(Tu,s.y),r.addScaledVector(Eu,s.z),r}static isFrontFacing(e,t,i,a){return _i.subVectors(i,t),$i.subVectors(e,t),_i.cross($i).dot(a)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,a){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,i,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),_i.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return si.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,a,s){return si.getInterpolation(e,this.a,this.b,this.c,t,i,a,s)}containsPoint(e){return si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,a=this.b,s=this.c;let r,o;As.subVectors(a,i),Rs.subVectors(s,i),yu.subVectors(e,i);const c=As.dot(yu),l=Rs.dot(yu);if(c<=0&&l<=0)return t.copy(i);Mu.subVectors(e,a);const u=As.dot(Mu),h=Rs.dot(Mu);if(u>=0&&h<=u)return t.copy(a);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return r=c/(c-u),t.copy(i).addScaledVector(As,r);wu.subVectors(e,s);const d=As.dot(wu),m=Rs.dot(wu);if(m>=0&&d<=m)return t.copy(s);const b=d*l-c*m;if(b<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(i).addScaledVector(Rs,o);const g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return v0.subVectors(s,a),o=(h-u)/(h-u+(d-m)),t.copy(a).addScaledVector(v0,o);const p=1/(g+b+f);return r=b*p,o=f*p,t.copy(i).addScaledVector(As,r).addScaledVector(Rs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class pi{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,yi):yi.fromBufferAttribute(s,r),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sc.copy(i.boundingBox)),sc.applyMatrix4(e.matrixWorld),this.union(sc)}const a=e.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lr),rc.subVectors(this.max,Lr),Cs.subVectors(e.a,Lr),Ps.subVectors(e.b,Lr),Ls.subVectors(e.c,Lr),ya.subVectors(Ps,Cs),Ma.subVectors(Ls,Ps),Ha.subVectors(Cs,Ls);let t=[0,-ya.z,ya.y,0,-Ma.z,Ma.y,0,-Ha.z,Ha.y,ya.z,0,-ya.x,Ma.z,0,-Ma.x,Ha.z,0,-Ha.x,-ya.y,ya.x,0,-Ma.y,Ma.x,0,-Ha.y,Ha.x,0];return!Au(t,Cs,Ps,Ls,rc)||(t=[1,0,0,0,1,0,0,0,1],!Au(t,Cs,Ps,Ls,rc))?!1:(oc.crossVectors(ya,Ma),t=[oc.x,oc.y,oc.z],Au(t,Cs,Ps,Ls,rc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Qi=[new C,new C,new C,new C,new C,new C,new C,new C],yi=new C,sc=new pi,Cs=new C,Ps=new C,Ls=new C,ya=new C,Ma=new C,Ha=new C,Lr=new C,rc=new C,oc=new C,Va=new C;function Au(n,e,t,i,a){for(let s=0,r=n.length-3;s<=r;s+=3){Va.fromArray(n,s);const o=a.x*Math.abs(Va.x)+a.y*Math.abs(Va.y)+a.z*Math.abs(Va.z),c=e.dot(Va),l=t.dot(Va),u=i.dot(Va);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const $t=new C,cc=new le;let Dx=0;class Kt extends ms{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=qm,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[e+a]=t.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)cc.fromBufferAttribute(this,t),cc.applyMatrix3(e),this.setXY(t,cc.x,cc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ti(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Rt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ti(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ti(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ti(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ti(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,a){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),a=Rt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,t,i,a,s){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),a=Rt(a,this.array),s=Rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class Ym extends Kt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class $m extends Kt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class $e extends Kt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Ix=new pi,kr=new C,Ru=new C;class gi{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Ix.setFromPoints(e).getCenter(i);let a=0;for(let s=0,r=e.length;s<r;s++)a=Math.max(a,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kr.subVectors(e,this.center);const t=kr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),a=(i-this.radius)*.5;this.center.addScaledVector(kr,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ru.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kr.copy(e.center).add(Ru)),this.expandByPoint(kr.copy(e.center).sub(Ru))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Nx=0;const ti=new ze,Cu=new Pt,ks=new C,Xn=new pi,zr=new pi,dn=new C;class gt extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ex(e)?$m:Ym)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new tt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,i){return ti.makeTranslation(e,t,i),this.applyMatrix4(ti),this}scale(e,t,i){return ti.makeScale(e,t,i),this.applyMatrix4(ti),this}lookAt(e){return Cu.lookAt(e),Cu.updateMatrix(),this.applyMatrix4(Cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let a=0,s=e.length;a<s;a++){const r=e[a];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new $e(i,3))}else{const i=Math.min(e.length,t.count);for(let a=0;a<i;a++){const s=e[a];t.setXYZ(a,s.x,s.y,s.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,a=t.length;i<a;i++){const s=t[i];Xn.setFromBufferAttribute(s),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){const i=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){const o=t[s];zr.setFromBufferAttribute(o),this.morphTargetsRelative?(dn.addVectors(Xn.min,zr.min),Xn.expandByPoint(dn),dn.addVectors(Xn.max,zr.max),Xn.expandByPoint(dn)):(Xn.expandByPoint(zr.min),Xn.expandByPoint(zr.max))}Xn.getCenter(i);let a=0;for(let s=0,r=e.count;s<r;s++)dn.fromBufferAttribute(e,s),a=Math.max(a,i.distanceToSquared(dn));if(t)for(let s=0,r=t.length;s<r;s++){const o=t[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)dn.fromBufferAttribute(o,l),c&&(ks.fromBufferAttribute(e,l),dn.add(ks)),a=Math.max(a,i.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,a=t.normal,s=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Kt(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],c=[];for(let y=0;y<i.count;y++)o[y]=new C,c[y]=new C;const l=new C,u=new C,h=new C,f=new le,d=new le,m=new le,b=new C,g=new C;function p(y,E,R){l.fromBufferAttribute(i,y),u.fromBufferAttribute(i,E),h.fromBufferAttribute(i,R),f.fromBufferAttribute(s,y),d.fromBufferAttribute(s,E),m.fromBufferAttribute(s,R),u.sub(l),h.sub(l),d.sub(f),m.sub(f);const k=1/(d.x*m.y-m.x*d.y);isFinite(k)&&(b.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(k),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(k),o[y].add(b),o[E].add(b),o[R].add(b),c[y].add(g),c[E].add(g),c[R].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let y=0,E=x.length;y<E;++y){const R=x[y],k=R.start,I=R.count;for(let D=k,z=k+I;D<z;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const M=new C,v=new C,w=new C,_=new C;function S(y){w.fromBufferAttribute(a,y),_.copy(w);const E=o[y];M.copy(E),M.sub(w.multiplyScalar(w.dot(E))).normalize(),v.crossVectors(_,E);const k=v.dot(c[y])<0?-1:1;r.setXYZW(y,M.x,M.y,M.z,k)}for(let y=0,E=x.length;y<E;++y){const R=x[y],k=R.start,I=R.count;for(let D=k,z=k+I;D<z;D+=3)S(e.getX(D+0)),S(e.getX(D+1)),S(e.getX(D+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const a=new C,s=new C,r=new C,o=new C,c=new C,l=new C,u=new C,h=new C;if(e)for(let f=0,d=e.count;f<d;f+=3){const m=e.getX(f+0),b=e.getX(f+1),g=e.getX(f+2);a.fromBufferAttribute(t,m),s.fromBufferAttribute(t,b),r.fromBufferAttribute(t,g),u.subVectors(r,s),h.subVectors(a,s),u.cross(h),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,b),l.fromBufferAttribute(i,g),o.add(u),c.add(u),l.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(b,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)a.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),u.subVectors(r,s),h.subVectors(a,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u);let d=0,m=0;for(let b=0,g=c.length;b<g;b++){o.isInterleavedBufferAttribute?d=c[b]*o.data.stride+o.offset:d=c[b]*u;for(let p=0;p<u;p++)f[m++]=l[d++]}return new Kt(f,u,h)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new gt,i=this.index.array,a=this.attributes;for(const o in a){const c=a[o],l=e(c,i);t.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=e(f,i);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const a={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(a[c]=u,s=!0)}s&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const a=e.attributes;for(const l in a){const u=a[l];this.setAttribute(l,u.clone(t))}const s=e.morphAttributes;for(const l in s){const u=[],h=s[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let l=0,u=r.length;l<u;l++){const h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gl{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=qm,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let a=0,s=this.stride;a<s;a++)this.array[e+a]=t.array[i+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}}const Dn=new C;class ua{constructor(e,t,i,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Ti(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Rt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ti(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ti(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ti(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ti(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),a=Rt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=a,this}setXYZW(e,t,i,a,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),a=Rt(a,this.array),s=Rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=a,this.data.array[e+3]=s,this}clone(e){if(e===void 0){_l("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const a=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[a+s])}return new Kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ua(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){_l("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const a=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[a+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Pu=new C,Fx=new C,Ux=new tt;class na{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,a){return this.normal.set(e,t,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const a=Pu.subVectors(i,t).cross(Fx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const a=e.delta(Pu),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(a,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Ux.getNormalMatrix(e),a=this.coplanarPoint(Pu).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Ox=0;class Ci extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=oo,this.side=Na,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cm,this.blendDst=Df,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=Eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xb,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fu,this.stencilZFail=fu,this.stencilZPass=fu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector2&&i&&i.isVector2||a&&a.isEuler&&i&&i.isEuler||a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(s){const r=[];for(const o in s){const c=s[o];delete c.metadata,r.push(c)}return r}if(t){const s=a(e.textures),r=a(e.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new na().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new le().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const a=t.length;i=new Array(a);for(let s=0;s!==a;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Zm extends Ci{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let zs;const Dr=new C,Ds=new C,Is=new C,Ns=new le,Ir=new le,Qm=new ze,lc=new C,Nr=new C,uc=new C,_0=new le,Lu=new le,y0=new le;class Bx extends Pt{constructor(e=new Zm){if(super(),this.isSprite=!0,this.type="Sprite",zs===void 0){zs=new gt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Gl(t,5);zs.setIndex([0,1,2,0,2,3]),zs.setAttribute("position",new ua(i,3,0,!1)),zs.setAttribute("uv",new ua(i,2,3,!1))}this.geometry=zs,this.material=e,this.center=new le(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ke('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ds.setFromMatrixScale(this.matrixWorld),Qm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Is.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ds.multiplyScalar(-Is.z);const i=this.material.rotation;let a,s;i!==0&&(s=Math.cos(i),a=Math.sin(i));const r=this.center;hc(lc.set(-.5,-.5,0),Is,r,Ds,a,s),hc(Nr.set(.5,-.5,0),Is,r,Ds,a,s),hc(uc.set(.5,.5,0),Is,r,Ds,a,s),_0.set(0,0),Lu.set(1,0),y0.set(1,1);let o=e.ray.intersectTriangle(lc,Nr,uc,!1,Dr);if(o===null&&(hc(Nr.set(-.5,.5,0),Is,r,Ds,a,s),Lu.set(0,1),o=e.ray.intersectTriangle(lc,uc,Nr,!1,Dr),o===null))return;const c=e.ray.origin.distanceTo(Dr);c<e.near||c>e.far||t.push({distance:c,point:Dr.clone(),uv:si.getInterpolation(Dr,lc,Nr,uc,_0,Lu,y0,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function hc(n,e,t,i,a,s){Ns.subVectors(n,t).addScalar(.5).multiply(i),a!==void 0?(Ir.x=s*Ns.x-a*Ns.y,Ir.y=a*Ns.x+s*Ns.y):Ir.copy(Ns),n.copy(e),n.x+=Ir.x,n.y+=Ir.y,n.applyMatrix4(Qm)}const fc=new C,M0=new C;class Hl extends Pt{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);const t=e.levels;for(let i=0,a=t.length;i<a;i++){const s=t[i];this.addLevel(s.object.clone(),s.distance,s.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,i=0){t=Math.abs(t);const a=this.levels;let s;for(s=0;s<a.length&&!(t<a[s].distance);s++);return a.splice(s,0,{distance:t,hysteresis:i,object:e}),this.add(e),this}removeLevel(e){const t=this.levels;for(let i=0;i<t.length;i++)if(t[i].distance===e){const a=t.splice(i,1);return this.remove(a[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){const t=this.levels;if(t.length>0){let i,a;for(i=1,a=t.length;i<a;i++){let s=t[i].distance;if(t[i].object.visible&&(s-=s*t[i].hysteresis),e<s)break}return t[i-1].object}return null}raycast(e,t){if(this.levels.length>0){fc.setFromMatrixPosition(this.matrixWorld);const a=e.ray.origin.distanceTo(fc);this.getObjectForDistance(a).raycast(e,t)}}update(e){const t=this.levels;if(t.length>1){fc.setFromMatrixPosition(e.matrixWorld),M0.setFromMatrixPosition(this.matrixWorld);const i=fc.distanceTo(M0)/e.zoom;t[0].object.visible=!0;let a,s;for(a=1,s=t.length;a<s;a++){let r=t[a].distance;if(t[a].object.visible&&(r-=r*t[a].hysteresis),i>=r)t[a-1].object.visible=!1,t[a].object.visible=!0;else break}for(this._currentLevel=a-1;a<s;a++)t[a].object.visible=!1}}toJSON(e){const t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.levels=[];const i=this.levels;for(let a=0,s=i.length;a<s;a++){const r=i[a];t.object.levels.push({object:r.object.uuid,distance:r.distance,hysteresis:r.hysteresis})}return t}}const ea=new C,ku=new C,dc=new C,pc=new C;class Vo{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ea)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ea.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ea.copy(this.origin).addScaledVector(this.direction,t),ea.distanceToSquared(e))}distanceSqToSegment(e,t,i,a){ku.copy(e).add(t).multiplyScalar(.5),dc.copy(t).sub(e).normalize(),pc.copy(this.origin).sub(ku);const s=e.distanceTo(t)*.5,r=-this.direction.dot(dc),o=pc.dot(this.direction),c=-pc.dot(dc),l=pc.lengthSq(),u=Math.abs(1-r*r);let h,f,d,m;if(u>0)if(h=r*c-o,f=r*o-c,m=s*u,h>=0)if(f>=-m)if(f<=m){const b=1/u;h*=b,f*=b,d=h*(h+r*f+2*o)+f*(r*h+f+2*c)+l}else f=s,h=Math.max(0,-(r*f+o)),d=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(r*f+o)),d=-h*h+f*(f+2*c)+l;else f<=-m?(h=Math.max(0,-(-r*s+o)),f=h>0?-s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l):f<=m?(h=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(h=Math.max(0,-(r*s+o)),f=h>0?s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l);else f=r>0?-s:s,h=Math.max(0,-(r*f+o)),d=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),a&&a.copy(ku).addScaledVector(dc,f),d}intersectSphere(e,t){if(e.radius<0)return null;ea.subVectors(e.center,this.origin);const i=ea.dot(this.direction),a=ea.dot(ea)-i*i,s=e.radius*e.radius;if(a>s)return null;const r=Math.sqrt(s-a),o=i-r,c=i+r;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,a,s,r,o,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,a=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,a=(e.min.x-f.x)*l),u>=0?(s=(e.min.y-f.y)*u,r=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,r=(e.min.y-f.y)*u),i>r||s>a||((s>i||isNaN(i))&&(i=s),(r<a||isNaN(a))&&(a=r),h>=0?(o=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||o>a)||((o>i||i!==i)&&(i=o),(c<a||a!==a)&&(a=c),a<0)?null:this.at(i>=0?i:a,t)}intersectsBox(e){return this.intersectBox(e,ea)!==null}intersectTriangle(e,t,i,a,s){const r=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-r.x,f=e.y-r.y,d=e.z-r.z,m=t.x-r.x,b=t.y-r.y,g=t.z-r.z,p=i.x-r.x,x=i.y-r.y,M=i.z-r.z,v=Math.abs(c),w=Math.abs(l),_=Math.abs(u);let S,y,E,R,k,I,D,z,B,q,Z,se;if(v>=w&&v>=_?(E=c,I=h,B=m,se=p,c>=0?(S=l,y=u,R=f,k=d,D=b,z=g,q=x,Z=M):(S=u,y=l,R=d,k=f,D=g,z=b,q=M,Z=x)):w>=_?(E=l,I=f,B=b,se=x,l>=0?(S=u,y=c,R=d,k=h,D=g,z=m,q=M,Z=p):(S=c,y=u,R=h,k=d,D=m,z=g,q=p,Z=M)):(E=u,I=d,B=g,se=M,u>=0?(S=c,y=l,R=h,k=f,D=m,z=b,q=p,Z=x):(S=l,y=c,R=f,k=h,D=b,z=m,q=x,Z=p)),E===0)return null;const j=S/E,U=y/E,V=1/E,Y=R-j*I,te=k-U*I,xe=D-j*B,Fe=z-U*B,Ze=q-j*se,Q=Z-U*se,ne=Ze*Fe-Q*xe,me=Y*Q-te*Ze,Ie=xe*te-Fe*Y;if(a){if(ne<0||me<0||Ie<0)return null}else if((ne<0||me<0||Ie<0)&&(ne>0||me>0||Ie>0))return null;const Me=ne+me+Ie;if(Me===0)return null;const De=V*(ne*I+me*B+Ie*se);return(Me>0?De<0:De>0)?null:this.at(De/Me,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Hn extends Ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Pm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const w0=new ze,Wa=new Vo,mc=new gi,S0=new C,gc=new C,bc=new C,xc=new C,zu=new C,vc=new C,T0=new C,_c=new C;class ft extends Pt{constructor(e=new gt,t=new Hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,a=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(a,e);const o=this.morphTargetInfluences;if(s&&o){vc.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=o[c],h=s[c];u!==0&&(zu.fromBufferAttribute(h,e),r?vc.addScaledVector(zu,u):vc.addScaledVector(zu.sub(t),u))}t.add(vc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),mc.copy(i.boundingSphere),mc.applyMatrix4(s),Wa.copy(e.ray).recast(e.near),!(mc.containsPoint(Wa.origin)===!1&&(Wa.intersectSphere(mc,S0)===null||Wa.origin.distanceToSquared(S0)>(e.far-e.near)**2))&&(w0.copy(s).invert(),Wa.copy(e.ray).applyMatrix4(w0),!(i.boundingBox!==null&&Wa.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Wa)))}_computeIntersections(e,t,i){let a;const s=this.geometry,r=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,b=f.length;m<b;m++){const g=f[m],p=r[g.materialIndex],x=Math.max(g.start,d.start),M=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let v=x,w=M;v<w;v+=3){const _=o.getX(v),S=o.getX(v+1),y=o.getX(v+2);a=yc(this,p,e,i,l,u,h,_,S,y),a&&(a.faceIndex=Math.floor(v/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{const m=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let g=m,p=b;g<p;g+=3){const x=o.getX(g),M=o.getX(g+1),v=o.getX(g+2);a=yc(this,r,e,i,l,u,h,x,M,v),a&&(a.faceIndex=Math.floor(g/3),t.push(a))}}else if(c!==void 0)if(Array.isArray(r))for(let m=0,b=f.length;m<b;m++){const g=f[m],p=r[g.materialIndex],x=Math.max(g.start,d.start),M=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=x,w=M;v<w;v+=3){const _=v,S=v+1,y=v+2;a=yc(this,p,e,i,l,u,h,_,S,y),a&&(a.faceIndex=Math.floor(v/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{const m=Math.max(0,d.start),b=Math.min(c.count,d.start+d.count);for(let g=m,p=b;g<p;g+=3){const x=g,M=g+1,v=g+2;a=yc(this,r,e,i,l,u,h,x,M,v),a&&(a.faceIndex=Math.floor(g/3),t.push(a))}}}}function Gx(n,e,t,i,a,s,r,o){let c;if(e.side===Un?c=i.intersectTriangle(r,s,a,!0,o):c=i.intersectTriangle(a,s,r,e.side===Na,o),c===null)return null;_c.copy(o),_c.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(_c);return l<t.near||l>t.far?null:{distance:l,point:_c.clone(),object:n}}function yc(n,e,t,i,a,s,r,o,c,l){n.getVertexPosition(o,gc),n.getVertexPosition(c,bc),n.getVertexPosition(l,xc);const u=Gx(n,e,t,i,gc,bc,xc,T0);if(u){const h=new C;si.getBarycoord(T0,gc,bc,xc,h),a&&(u.uv=si.getInterpolatedAttribute(a,o,c,l,h,new le)),s&&(u.uv1=si.getInterpolatedAttribute(s,o,c,l,h,new le)),r&&(u.normal=si.getInterpolatedAttribute(r,o,c,l,h,new C),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new C,materialIndex:0};si.getNormal(gc,bc,xc,f.normal),u.face=f,u.barycoord=h}return u}const Fr=new wt,E0=new wt,A0=new wt,Hx=new wt,R0=new ze,Mc=new C,Du=new gi,C0=new ze,Iu=new Vo;class Vx extends ft{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=t0,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new pi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Mc),this.boundingBox.expandByPoint(Mc)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new gi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Mc),this.boundingSphere.expandByPoint(Mc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const i=this.material,a=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Du.copy(this.boundingSphere),Du.applyMatrix4(a),e.ray.intersectsSphere(Du)!==!1&&(C0.copy(a).invert(),Iu.copy(e.ray).applyMatrix4(C0),!(this.boundingBox!==null&&Iu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Iu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new wt,t=this.geometry.attributes.skinWeight;for(let i=0,a=t.count;i<a;i++){e.fromBufferAttribute(t,i);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===t0?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Hb?this.bindMatrixInverse.copy(this.bindMatrix).invert():Oe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,a=this.geometry;E0.fromBufferAttribute(a.attributes.skinIndex,e),A0.fromBufferAttribute(a.attributes.skinWeight,e),t.isVector4?(Fr.copy(t),t.set(0,0,0,0)):(Fr.set(...t,1),t.set(0,0,0)),Fr.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){const r=A0.getComponent(s);if(r!==0){const o=E0.getComponent(s);R0.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(Hx.copy(Fr).applyMatrix4(R0),r)}}return t.isVector4&&(t.w=Fr.w),t.applyMatrix4(this.bindMatrixInverse)}}class eg extends Pt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Jf extends un{constructor(e=null,t=1,i=1,a,s,r,o,c,l=cn,u=cn,h,f){super(null,r,o,c,l,u,a,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const P0=new ze,Wx=new ze;class Yf{constructor(e=[],t=[]){this.uuid=fi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Oe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,a=this.bones.length;i<a;i++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new ze;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,a=this.boneTexture;for(let s=0,r=e.length;s<r;s++){const o=e[s]?e[s].matrixWorld:Wx;P0.multiplyMatrices(o,t[s]),P0.toArray(i,s*16)}a!==null&&(a.needsUpdate=!0)}clone(){return new Yf(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new Jf(t,e,e,li,ci);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const a=this.bones[t];if(a.name===e)return a}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,a=e.bones.length;i<a;i++){const s=e.bones[i];let r=t[s];r===void 0&&(Oe("Skeleton: No bone found with UUID:",s),r=new eg),this.bones.push(r),this.boneInverses.push(new ze().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let a=0,s=t.length;a<s;a++){const r=t[a];e.bones.push(r.uuid);const o=i[a];e.boneInverses.push(o.toArray())}return e}}class yl extends Kt{constructor(e,t,i,a=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Fs=new ze,L0=new ze,wc=[],k0=new pi,jx=new ze,Ur=new ft,Or=new gi;class fa extends ft{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<i;a++)this.setMatrixAt(a,jx)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fs),k0.copy(e.boundingBox).applyMatrix4(Fs),this.boundingBox.union(k0)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fs),Or.copy(e.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(Or)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,a=this.morphTexture.source.data.data,s=i.length+1,r=e*s+1;for(let o=0;o<i.length;o++)i[o]=a[r+o]}raycast(e,t){const i=this.matrixWorld,a=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Or.copy(this.boundingSphere),Or.applyMatrix4(i),e.ray.intersectsSphere(Or)!==!1))for(let s=0;s<a;s++){this.getMatrixAt(s,Fs),L0.multiplyMatrices(i,Fs),Ur.matrixWorld=L0,Ur.raycast(e,wc);for(let r=0,o=wc.length;r<o;r++){const c=wc[r];c.instanceId=s,c.object=this,t.push(c)}wc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new yl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,a=i.length+1;this.morphTexture===null&&(this.morphTexture=new Jf(new Float32Array(a*this.count),a,this.count,Ol,ci));const s=this.morphTexture.source.data.data;let r=0;for(let l=0;l<i.length;l++)r+=i[l];const o=this.geometry.morphTargetsRelative?1:1-r,c=a*e;return s[c]=o,s.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ja=new gi,qx=new le(.5,.5),Sc=new C;class Vl{constructor(e=new na,t=new na,i=new na,a=new na,s=new na,r=new na){this.planes=[e,t,i,a,s,r]}set(e,t,i,a,s,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Wi,i=!1){const a=this.planes,s=e.elements,r=s[0],o=s[1],c=s[2],l=s[3],u=s[4],h=s[5],f=s[6],d=s[7],m=s[8],b=s[9],g=s[10],p=s[11],x=s[12],M=s[13],v=s[14],w=s[15];if(a[0].setComponents(l-r,d-u,p-m,w-x).normalize(),a[1].setComponents(l+r,d+u,p+m,w+x).normalize(),a[2].setComponents(l+o,d+h,p+b,w+M).normalize(),a[3].setComponents(l-o,d-h,p-b,w-M).normalize(),i)a[4].setComponents(c,f,g,v).normalize(),a[5].setComponents(l-c,d-f,p-g,w-v).normalize();else if(a[4].setComponents(l-c,d-f,p-g,w-v).normalize(),t===Wi)a[5].setComponents(l+c,d+f,p+g,w+v).normalize();else if(t===Lo)a[5].setComponents(c,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ja.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ja.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ja)}intersectsSprite(e){ja.center.set(0,0,0);const t=qx.distanceTo(e.center);return ja.radius=.7071067811865476+t,ja.applyMatrix4(e.matrixWorld),this.intersectsSphere(ja)}intersectsSphere(e){const t=this.planes,i=e.center,a=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const a=t[i];if(Sc.x=a.normal.x>0?e.max.x:e.min.x,Sc.y=a.normal.y>0?e.max.y:e.min.y,Sc.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Sc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class tg extends Ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ml=new C,wl=new C,z0=new ze,Br=new Vo,Tc=new gi,Nu=new C,D0=new C;class $f extends Pt{constructor(e=new gt,t=new tg){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let a=1,s=t.count;a<s;a++)Ml.fromBufferAttribute(t,a-1),wl.fromBufferAttribute(t,a),i[a]=i[a-1],i[a]+=Ml.distanceTo(wl);e.setAttribute("lineDistance",new $e(i,1))}else Oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,a=this.matrixWorld,s=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Tc.copy(i.boundingSphere),Tc.applyMatrix4(a),Tc.radius+=s,e.ray.intersectsSphere(Tc)===!1)return;z0.copy(a).invert(),Br.copy(e.ray).applyMatrix4(z0);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const d=Math.max(0,r.start),m=Math.min(u.count,r.start+r.count);for(let b=d,g=m-1;b<g;b+=l){const p=u.getX(b),x=u.getX(b+1),M=Ec(this,e,Br,c,p,x,b);M&&t.push(M)}if(this.isLineLoop){const b=u.getX(m-1),g=u.getX(d),p=Ec(this,e,Br,c,b,g,m-1);p&&t.push(p)}}else{const d=Math.max(0,r.start),m=Math.min(f.count,r.start+r.count);for(let b=d,g=m-1;b<g;b+=l){const p=Ec(this,e,Br,c,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){const b=Ec(this,e,Br,c,m-1,d,m-1);b&&t.push(b)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ec(n,e,t,i,a,s,r){const o=n.geometry.attributes.position;if(Ml.fromBufferAttribute(o,a),wl.fromBufferAttribute(o,s),t.distanceSqToSegment(Ml,wl,Nu,D0)>i)return;Nu.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Nu);if(!(l<e.near||l>e.far))return{distance:l,point:D0.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const I0=new C,N0=new C;class Xx extends $f{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let a=0,s=t.count;a<s;a+=2)I0.fromBufferAttribute(t,a),N0.fromBufferAttribute(t,a+1),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+I0.distanceTo(N0);e.setAttribute("lineDistance",new $e(i,1))}else Oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Kx extends $f{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class ng extends Ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const F0=new ze,nf=new Vo,Ac=new gi,Rc=new C;class ig extends Pt{constructor(e=new gt,t=new ng){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,a=this.matrixWorld,s=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ac.copy(i.boundingSphere),Ac.applyMatrix4(a),Ac.radius+=s,e.ray.intersectsSphere(Ac)===!1)return;F0.copy(a).invert(),nf.copy(e.ray).applyMatrix4(F0);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,h=i.attributes.position;if(l!==null){const f=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let m=f,b=d;m<b;m++){const g=l.getX(m);Rc.fromBufferAttribute(h,g),U0(Rc,g,c,a,e,t,this)}}else{const f=Math.max(0,r.start),d=Math.min(h.count,r.start+r.count);for(let m=f,b=d;m<b;m++)Rc.fromBufferAttribute(h,m),U0(Rc,m,c,a,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function U0(n,e,t,i,a,s,r){const o=nf.distanceSqToPoint(n);if(o<t){const c=new C;nf.closestPointToPoint(n,c),c.applyMatrix4(i);const l=a.ray.origin.distanceTo(c);if(l<a.near||l>a.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class ag extends un{constructor(e=[],t=rs,i,a,s,r,o,c,l,u){super(e,t,i,a,s,r,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Wl extends un{constructor(e,t,i,a,s,r,o,c,l){super(e,t,i,a,s,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class dr extends un{constructor(e,t,i=qi,a,s,r,o=cn,c=cn,l,u=ha,h=1){if(u!==ha&&u!==Qa)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,a,s,r,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new jf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Jx extends dr{constructor(e,t=qi,i=rs,a,s,r=cn,o=cn,c,l=ha){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,a,s,r,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class sg extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Xi extends gt{constructor(e=1,t=1,i=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:a,heightSegments:s,depthSegments:r};const o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);const c=[],l=[],u=[],h=[];let f=0,d=0;m("z","y","x",-1,-1,i,t,e,r,s,0),m("z","y","x",1,-1,i,t,-e,r,s,1),m("x","z","y",1,1,e,i,t,a,r,2),m("x","z","y",1,-1,e,i,-t,a,r,3),m("x","y","z",1,-1,e,t,i,a,s,4),m("x","y","z",-1,-1,e,t,-i,a,s,5),this.setIndex(c),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(h,2));function m(b,g,p,x,M,v,w,_,S,y,E){const R=v/S,k=w/y,I=v/2,D=w/2,z=_/2,B=S+1,q=y+1;let Z=0,se=0;const j=new C;for(let U=0;U<q;U++){const V=U*k-D;for(let Y=0;Y<B;Y++){const te=Y*R-I;j[b]=te*x,j[g]=V*M,j[p]=z,l.push(j.x,j.y,j.z),j[b]=0,j[g]=0,j[p]=_>0?1:-1,u.push(j.x,j.y,j.z),h.push(Y/S),h.push(1-U/y),Z+=1}}for(let U=0;U<y;U++)for(let V=0;V<S;V++){const Y=f+V+B*U,te=f+V+B*(U+1),xe=f+(V+1)+B*(U+1),Fe=f+(V+1)+B*U;c.push(Y,te,Fe),c.push(te,xe,Fe),se+=6}o.addGroup(d,se,E),d+=se,f+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Zf extends gt{constructor(e=1,t=32,i=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:a},t=Math.max(3,t);const s=[],r=[],o=[],c=[],l=new C,u=new le;r.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const d=i+h/t*a;l.x=e*Math.cos(d),l.y=e*Math.sin(d),r.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(r[f]/e+1)/2,u.y=(r[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new $e(r,3)),this.setAttribute("normal",new $e(o,3)),this.setAttribute("uv",new $e(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zf(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Wo extends gt{constructor(e=1,t=1,i=1,a=32,s=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:a,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:c};const l=this;a=Math.floor(a),s=Math.floor(s);const u=[],h=[],f=[],d=[];let m=0;const b=[],g=i/2;let p=0;x(),r===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new $e(h,3)),this.setAttribute("normal",new $e(f,3)),this.setAttribute("uv",new $e(d,2));function x(){const v=new C,w=new C;let _=0;const S=(t-e)/i;for(let y=0;y<=s;y++){const E=[],R=y/s,k=R*(t-e)+e;for(let I=0;I<=a;I++){const D=I/a,z=D*c+o,B=Math.sin(z),q=Math.cos(z);w.x=k*B,w.y=-R*i+g,w.z=k*q,h.push(w.x,w.y,w.z),v.set(B,S,q).normalize(),f.push(v.x,v.y,v.z),d.push(D,1-R),E.push(m++)}b.push(E)}for(let y=0;y<a;y++)for(let E=0;E<s;E++){const R=b[E][y],k=b[E+1][y],I=b[E+1][y+1],D=b[E][y+1];(e>0||E!==0)&&(u.push(R,k,D),_+=3),(t>0||E!==s-1)&&(u.push(k,I,D),_+=3)}l.addGroup(p,_,0),p+=_}function M(v){const w=m,_=new le,S=new C;let y=0;const E=v===!0?e:t,R=v===!0?1:-1;for(let I=1;I<=a;I++)h.push(0,g*R,0),f.push(0,R,0),d.push(.5,.5),m++;const k=m;for(let I=0;I<=a;I++){const z=I/a*c+o,B=Math.cos(z),q=Math.sin(z);S.x=E*q,S.y=g*R,S.z=E*B,h.push(S.x,S.y,S.z),f.push(0,R,0),_.x=B*.5+.5,_.y=q*.5*R+.5,d.push(_.x,_.y),m++}for(let I=0;I<a;I++){const D=w+I,z=k+I;v===!0?u.push(z,z+1,D):u.push(z+1,z,D),y+=3}l.addGroup(p,y,v===!0?1:2),p+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wo(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Qf extends Wo{constructor(e=1,t=1,i=32,a=1,s=!1,r=0,o=Math.PI*2){super(0,e,t,i,a,s,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:a,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(e){return new Qf(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ed extends gt{constructor(e=[],t=[],i=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:a};const s=[],r=[];o(a),l(i),u(),this.setAttribute("position",new $e(s,3)),this.setAttribute("normal",new $e(s.slice(),3)),this.setAttribute("uv",new $e(r,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const M=new C,v=new C,w=new C;for(let _=0;_<t.length;_+=3)d(t[_+0],M),d(t[_+1],v),d(t[_+2],w),c(M,v,w,x)}function c(x,M,v,w){const _=w+1,S=[];for(let y=0;y<=_;y++){S[y]=[];const E=x.clone().lerp(v,y/_),R=M.clone().lerp(v,y/_),k=_-y;for(let I=0;I<=k;I++)I===0&&y===_?S[y][I]=E:S[y][I]=E.clone().lerp(R,I/k)}for(let y=0;y<_;y++)for(let E=0;E<2*(_-y)-1;E++){const R=Math.floor(E/2);E%2===0?(f(S[y][R+1]),f(S[y+1][R]),f(S[y][R])):(f(S[y][R+1]),f(S[y+1][R+1]),f(S[y+1][R]))}}function l(x){const M=new C;for(let v=0;v<s.length;v+=3)M.x=s[v+0],M.y=s[v+1],M.z=s[v+2],M.normalize().multiplyScalar(x),s[v+0]=M.x,s[v+1]=M.y,s[v+2]=M.z}function u(){const x=new C;for(let M=0;M<s.length;M+=3){x.x=s[M+0],x.y=s[M+1],x.z=s[M+2];const v=g(x)/2/Math.PI+.5,w=p(x)/Math.PI+.5;r.push(v,1-w)}m(),h()}function h(){for(let x=0;x<r.length;x+=6){const M=r[x+0],v=r[x+2],w=r[x+4],_=Math.max(M,v,w),S=Math.min(M,v,w);_>.9&&S<.1&&(M<.2&&(r[x+0]+=1),v<.2&&(r[x+2]+=1),w<.2&&(r[x+4]+=1))}}function f(x){s.push(x.x,x.y,x.z)}function d(x,M){const v=x*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function m(){const x=new C,M=new C,v=new C,w=new C,_=new le,S=new le,y=new le;for(let E=0,R=0;E<s.length;E+=9,R+=6){x.set(s[E+0],s[E+1],s[E+2]),M.set(s[E+3],s[E+4],s[E+5]),v.set(s[E+6],s[E+7],s[E+8]),_.set(r[R+0],r[R+1]),S.set(r[R+2],r[R+3]),y.set(r[R+4],r[R+5]),w.copy(x).add(M).add(v).divideScalar(3);const k=g(w);b(_,R+0,x,k),b(S,R+2,M,k),b(y,R+4,v,k)}}function b(x,M,v,w){w<0&&x.x===1&&(r[M]=x.x-1),v.x===0&&v.z===0&&(r[M]=w/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ed(e.vertices,e.indices,e.radius,e.detail)}}class Ki{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Oe("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,a=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),s+=i.distanceTo(a),t.push(s),a=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let a=0;const s=i.length;let r;t?r=t:r=e*i[s-1];let o=0,c=s-1,l;for(;o<=c;)if(a=Math.floor(o+(c-o)/2),l=i[a]-r,l<0)o=a+1;else if(l>0)c=a-1;else{c=a;break}if(a=c,i[a]===r)return a/(s-1);const u=i[a],f=i[a+1]-u,d=(r-u)/f;return(a+d)/(s-1)}getTangent(e,t){let a=e-1e-4,s=e+1e-4;a<0&&(a=0),s>1&&(s=1);const r=this.getPoint(a),o=this.getPoint(s),c=t||(r.isVector2?new le:new C);return c.copy(o).sub(r).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new C,a=[],s=[],r=[],o=new C,c=new ze;for(let d=0;d<=e;d++){const m=d/e;a[d]=this.getTangentAt(m,new C)}s[0]=new C,r[0]=new C;let l=Number.MAX_VALUE;const u=Math.abs(a[0].x),h=Math.abs(a[0].y),f=Math.abs(a[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),f<=l&&i.set(0,0,1),o.crossVectors(a[0],i).normalize(),s[0].crossVectors(a[0],o),r[0].crossVectors(a[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(a[d-1],a[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(lt(a[d-1].dot(a[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(o,m))}r[d].crossVectors(a[d],s[d])}if(t===!0){let d=Math.acos(lt(s[0].dot(s[e]),-1,1));d/=e,a[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(a[m],d*m)),r[m].crossVectors(a[m],s[m])}return{tangents:a,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class td extends Ki{constructor(e=0,t=0,i=1,a=1,s=0,r=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=a,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new le){const i=t,a=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=a;for(;s>a;)s-=a;s<Number.EPSILON&&(r?s=0:s=a),this.aClockwise===!0&&!r&&(s===a?s=-a:s=s-a);const o=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Yx extends td{constructor(e,t,i,a,s,r){super(e,t,i,i,a,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function nd(){let n=0,e=0,t=0,i=0;function a(s,r,o,c){n=s,e=o,t=-3*s+3*r-2*o-c,i=2*s-2*r+o+c}return{initCatmullRom:function(s,r,o,c,l){a(r,o,l*(o-s),l*(c-r))},initNonuniformCatmullRom:function(s,r,o,c,l,u,h){let f=(r-s)/l-(o-s)/(l+u)+(o-r)/u,d=(o-r)/u-(c-r)/(u+h)+(c-o)/h;f*=u,d*=u,a(r,o,f,d)},calc:function(s){const r=s*s,o=r*s;return n+e*s+t*r+i*o}}}const O0=new C,B0=new C,Fu=new nd,Uu=new nd,Ou=new nd;class $x extends Ki{constructor(e=[],t=!1,i="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=a}getPoint(e,t=new C){const i=t,a=this.points,s=a.length,r=(s-(this.closed?0:1))*e;let o=Math.floor(r),c=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,u;this.closed||o>0?l=a[(o-1)%s]:(B0.subVectors(a[0],a[1]).add(a[0]),l=B0);const h=a[o%s],f=a[(o+1)%s];if(this.closed||o+2<s?u=a[(o+2)%s]:(O0.subVectors(a[s-1],a[s-2]).add(a[s-1]),u=O0),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(h),d),b=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);b<1e-4&&(b=1),m<1e-4&&(m=b),g<1e-4&&(g=b),Fu.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,m,b,g),Uu.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,m,b,g),Ou.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,m,b,g)}else this.curveType==="catmullrom"&&(Fu.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Uu.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Ou.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return i.set(Fu.calc(c),Uu.calc(c),Ou.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const a=e.points[t];this.points.push(new C().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function G0(n,e,t,i,a){const s=(i-e)*.5,r=(a-t)*.5,o=n*n,c=n*o;return(2*t-2*i+s+r)*c+(-3*t+3*i-2*s-r)*o+s*n+t}function Zx(n,e){const t=1-n;return t*t*e}function Qx(n,e){return 2*(1-n)*n*e}function ev(n,e){return n*n*e}function uo(n,e,t,i){return Zx(n,e)+Qx(n,t)+ev(n,i)}function tv(n,e){const t=1-n;return t*t*t*e}function nv(n,e){const t=1-n;return 3*t*t*n*e}function iv(n,e){return 3*(1-n)*n*n*e}function av(n,e){return n*n*n*e}function ho(n,e,t,i,a){return tv(n,e)+nv(n,t)+iv(n,i)+av(n,a)}class rg extends Ki{constructor(e=new le,t=new le,i=new le,a=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=a}getPoint(e,t=new le){const i=t,a=this.v0,s=this.v1,r=this.v2,o=this.v3;return i.set(ho(e,a.x,s.x,r.x,o.x),ho(e,a.y,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class sv extends Ki{constructor(e=new C,t=new C,i=new C,a=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=a}getPoint(e,t=new C){const i=t,a=this.v0,s=this.v1,r=this.v2,o=this.v3;return i.set(ho(e,a.x,s.x,r.x,o.x),ho(e,a.y,s.y,r.y,o.y),ho(e,a.z,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class og extends Ki{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class rv extends Ki{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class cg extends Ki{constructor(e=new le,t=new le,i=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new le){const i=t,a=this.v0,s=this.v1,r=this.v2;return i.set(uo(e,a.x,s.x,r.x),uo(e,a.y,s.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ov extends Ki{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){const i=t,a=this.v0,s=this.v1,r=this.v2;return i.set(uo(e,a.x,s.x,r.x),uo(e,a.y,s.y,r.y),uo(e,a.z,s.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lg extends Ki{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){const i=t,a=this.points,s=(a.length-1)*e,r=Math.floor(s),o=s-r,c=a[r===0?r:r-1],l=a[r],u=a[r>a.length-2?a.length-1:r+1],h=a[r>a.length-3?a.length-1:r+2];return i.set(G0(o,c.x,l.x,u.x,h.x),G0(o,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const a=e.points[t];this.points.push(a.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const a=e.points[t];this.points.push(new le().fromArray(a))}return this}}var af=Object.freeze({__proto__:null,ArcCurve:Yx,CatmullRomCurve3:$x,CubicBezierCurve:rg,CubicBezierCurve3:sv,EllipseCurve:td,LineCurve:og,LineCurve3:rv,QuadraticBezierCurve:cg,QuadraticBezierCurve3:ov,SplineCurve:lg});class cv extends Ki{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new af[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),a=this.getCurveLengths();let s=0;for(;s<a.length;){if(a[s]>=i){const r=a[s]-i,o=this.curves[s],c=o.getLength(),l=c===0?0:1-r/c;return o.getPointAt(l,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,a=this.curves.length;i<a;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let a=0,s=this.curves;a<s.length;a++){const r=s[a],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,c=r.getPoints(o);for(let l=0;l<c.length;l++){const u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const a=e.curves[t];this.curves.push(a.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const a=this.curves[t];e.curves.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const a=e.curves[t];this.curves.push(new af[a.type]().fromJSON(a))}return this}}class H0 extends cv{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new og(this.currentPoint.clone(),new le(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,a){const s=new cg(this.currentPoint.clone(),new le(e,t),new le(i,a));return this.curves.push(s),this.currentPoint.set(i,a),this}bezierCurveTo(e,t,i,a,s,r){const o=new rg(this.currentPoint.clone(),new le(e,t),new le(i,a),new le(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new lg(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,a,s,r){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,a,s,r),this}absarc(e,t,i,a,s,r){return this.absellipse(e,t,i,i,a,s,r),this}ellipse(e,t,i,a,s,r,o,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,a,s,r,o,c),this}absellipse(e,t,i,a,s,r,o,c){const l=new td(e,t,i,a,s,r,o,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ug extends H0{constructor(e){super(e),this.uuid=fi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,a=this.holes.length;i<a;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const a=e.holes[t];this.holes.push(a.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const a=this.holes[t];e.holes.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const a=e.holes[t];this.holes.push(new H0().fromJSON(a))}return this}}function lv(n,e,t=2){const i=e&&e.length,a=i?e[0]*t:n.length;let s=hg(n,0,a,t,!0);const r=[];if(!s||s.next===s.prev)return r;let o,c,l;if(i&&(s=pv(n,e,s,t)),n.length>80*t){o=n[0],c=n[1];let u=o,h=c;for(let f=t;f<a;f+=t){const d=n[f],m=n[f+1];d<o&&(o=d),m<c&&(c=m),d>u&&(u=d),m>h&&(h=m)}l=Math.max(u-o,h-c),l=l!==0?32767/l:0}return zo(s,r,t,o,c,l,0),r}function hg(n,e,t,i,a){let s;if(a===Tv(n,e,t,i)>0)for(let r=e;r<t;r+=i)s=V0(r/i|0,n[r],n[r+1],s);else for(let r=t-i;r>=e;r-=i)s=V0(r/i|0,n[r],n[r+1],s);return s&&pr(s,s.next)&&(Io(s),s=s.next),s}function cs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(pr(t,t.next)||Ht(t.prev,t,t.next)===0)){if(Io(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function zo(n,e,t,i,a,s,r){if(!n)return;!r&&s&&vv(n,i,a,s);let o=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(s?hv(n,i,a,s):uv(n)){e.push(c.i,n.i,l.i),Io(n),n=l.next,o=l.next;continue}if(n=l,n===o){r?r===1?(n=fv(cs(n),e),zo(n,e,t,i,a,s,2)):r===2&&dv(n,e,t,i,a,s):zo(cs(n),e,t,i,a,s,1);break}}}function uv(n){const e=n.prev,t=n,i=n.next;if(Ht(e,t,i)>=0)return!1;const a=e.x,s=t.x,r=i.x,o=e.y,c=t.y,l=i.y,u=Math.min(a,s,r),h=Math.min(o,c,l),f=Math.max(a,s,r),d=Math.max(o,c,l);let m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&to(a,o,s,c,r,l,m.x,m.y)&&Ht(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function hv(n,e,t,i){const a=n.prev,s=n,r=n.next;if(Ht(a,s,r)>=0)return!1;const o=a.x,c=s.x,l=r.x,u=a.y,h=s.y,f=r.y,d=Math.min(o,c,l),m=Math.min(u,h,f),b=Math.max(o,c,l),g=Math.max(u,h,f),p=sf(d,m,e,t,i),x=sf(b,g,e,t,i);let M=n.prevZ,v=n.nextZ;for(;M&&M.z>=p&&v&&v.z<=x;){if(M.x>=d&&M.x<=b&&M.y>=m&&M.y<=g&&M!==a&&M!==r&&to(o,u,c,h,l,f,M.x,M.y)&&Ht(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=b&&v.y>=m&&v.y<=g&&v!==a&&v!==r&&to(o,u,c,h,l,f,v.x,v.y)&&Ht(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=b&&M.y>=m&&M.y<=g&&M!==a&&M!==r&&to(o,u,c,h,l,f,M.x,M.y)&&Ht(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=x;){if(v.x>=d&&v.x<=b&&v.y>=m&&v.y<=g&&v!==a&&v!==r&&to(o,u,c,h,l,f,v.x,v.y)&&Ht(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function fv(n,e){let t=n;do{const i=t.prev,a=t.next.next;!pr(i,a)&&dg(i,t,t.next,a)&&Do(i,a)&&Do(a,i)&&(e.push(i.i,t.i,a.i),Io(t),Io(t.next),t=n=a),t=t.next}while(t!==n);return cs(t)}function dv(n,e,t,i,a,s){let r=n;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&Mv(r,o)){let c=pg(r,o);r=cs(r,r.next),c=cs(c,c.next),zo(r,e,t,i,a,s,0),zo(c,e,t,i,a,s,0);return}o=o.next}r=r.next}while(r!==n)}function pv(n,e,t,i){const a=[];for(let s=0,r=e.length;s<r;s++){const o=e[s]*i,c=s<r-1?e[s+1]*i:n.length,l=hg(n,o,c,i,!1);l===l.next&&(l.steiner=!0),a.push(yv(l))}a.sort(mv);for(let s=0;s<a.length;s++)t=gv(a[s],t);return t}function mv(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),a=(e.next.y-e.y)/(e.next.x-e.x);t=i-a}return t}function gv(n,e){const t=bv(n,e);if(!t)return e;const i=pg(t,n);return cs(i,i.next),cs(t,t.next)}function bv(n,e){let t=e;const i=n.x,a=n.y;let s=-1/0,r;if(pr(n,t))return t;do{if(pr(n,t.next))return t.next;if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const h=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,r=t.x<t.next.x?t:t.next,h===i))return r}t=t.next}while(t!==e);if(!r)return null;const o=r,c=r.x,l=r.y;let u=1/0;t=r;do{if(i>=t.x&&t.x>=c&&i!==t.x&&fg(a<l?i:s,a,c,l,a<l?s:i,a,t.x,t.y)){const h=Math.abs(a-t.y)/(i-t.x);Do(t,n)&&(h<u||h===u&&(t.x>r.x||t.x===r.x&&xv(r,t)))&&(r=t,u=h)}t=t.next}while(t!==o);return r}function xv(n,e){return Ht(n.prev,n,e.prev)<0&&Ht(e.next,n,n.next)<0}function vv(n,e,t,i){let a=n;do a.z===0&&(a.z=sf(a.x,a.y,e,t,i)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==n);a.prevZ.nextZ=null,a.prevZ=null,_v(a)}function _v(n){let e,t=1;do{let i=n,a;n=null;let s=null;for(e=0;i;){e++;let r=i,o=0;for(let l=0;l<t&&(o++,r=r.nextZ,!!r);l++);let c=t;for(;o>0||c>0&&r;)o!==0&&(c===0||!r||i.z<=r.z)?(a=i,i=i.nextZ,o--):(a=r,r=r.nextZ,c--),s?s.nextZ=a:n=a,a.prevZ=s,s=a;i=r}s.nextZ=null,t*=2}while(e>1);return n}function sf(n,e,t,i,a){return n=(n-t)*a|0,e=(e-i)*a|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function yv(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function fg(n,e,t,i,a,s,r,o){return(a-r)*(e-o)>=(n-r)*(s-o)&&(n-r)*(i-o)>=(t-r)*(e-o)&&(t-r)*(s-o)>=(a-r)*(i-o)}function to(n,e,t,i,a,s,r,o){return!(n===r&&e===o)&&fg(n,e,t,i,a,s,r,o)}function Mv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!wv(n,e)&&(Do(n,e)&&Do(e,n)&&Sv(n,e)&&(Ht(n.prev,n,e.prev)||Ht(n,e.prev,e))||pr(n,e)&&Ht(n.prev,n,n.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function pr(n,e){return n.x===e.x&&n.y===e.y}function dg(n,e,t,i){const a=Pc(Ht(n,e,t)),s=Pc(Ht(n,e,i)),r=Pc(Ht(t,i,n)),o=Pc(Ht(t,i,e));return!!(a!==s&&r!==o||a===0&&Cc(n,t,e)||s===0&&Cc(n,i,e)||r===0&&Cc(t,n,i)||o===0&&Cc(t,e,i))}function Cc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Pc(n){return n>0?1:n<0?-1:0}function wv(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&dg(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Do(n,e){return Ht(n.prev,n,n.next)<0?Ht(n,e,n.next)>=0&&Ht(n,n.prev,e)>=0:Ht(n,e,n.prev)<0||Ht(n,n.next,e)<0}function Sv(n,e){let t=n,i=!1;const a=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&a<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function pg(n,e){const t=rf(n.i,n.x,n.y),i=rf(e.i,e.x,e.y),a=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=a,a.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function V0(n,e,t,i){const a=rf(n,e,t);return i?(a.next=i.next,a.prev=i,i.next.prev=a,i.next=a):(a.prev=a,a.next=a),a}function Io(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function rf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Tv(n,e,t,i){let a=0;for(let s=e,r=t-i;s<t;s+=i)a+=(n[r]-n[s])*(n[s+1]+n[r+1]),r=s;return a}class Ev{static triangulate(e,t,i=2){return lv(e,t,i)}}class $s{static area(e){const t=e.length;let i=0;for(let a=t-1,s=0;s<t;a=s++)i+=e[a].x*e[s].y-e[s].x*e[a].y;return i*.5}static isClockWise(e){return $s.area(e)<0}static triangulateShape(e,t){const i=[],a=[],s=[];W0(e),j0(i,e);let r=e.length;t.forEach(W0);for(let c=0;c<t.length;c++)a.push(r),r+=t[c].length,j0(i,t[c]);const o=Ev.triangulate(i,a);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}}function W0(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function j0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class id extends gt{constructor(e=new ug([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,a=[],s=[];for(let o=0,c=e.length;o<c;o++){const l=e[o];r(l)}this.setAttribute("position",new $e(a,3)),this.setAttribute("uv",new $e(s,2)),this.computeVertexNormals();function r(o){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Av;let M,v=!1,w,_,S,y;if(p){M=p.getSpacedPoints(u),v=!0,f=!1;const ie=p.isCatmullRomCurve3?p.closed:!1;w=p.computeFrenetFrames(u,ie),_=new C,S=new C,y=new C}f||(g=0,d=0,m=0,b=0);const E=o.extractPoints(l);let R=E.shape;const k=E.holes;if(!$s.isClockWise(R)){R=R.reverse();for(let ie=0,oe=k.length;ie<oe;ie++){const fe=k[ie];$s.isClockWise(fe)&&(k[ie]=fe.reverse())}}function D(ie){const fe=10000000000000001e-36;let de=ie[0];for(let ge=1;ge<=ie.length;ge++){const je=ge%ie.length,Ge=ie[je],Ve=Ge.x-de.x,Qe=Ge.y-de.y,F=Ve*Ve+Qe*Qe,vt=Math.max(Math.abs(Ge.x),Math.abs(Ge.y),Math.abs(de.x),Math.abs(de.y)),st=fe*vt*vt;if(F<=st){ie.splice(je,1),ge--;continue}de=Ge}}D(R),k.forEach(D);const z=k.length,B=R;for(let ie=0;ie<z;ie++){const oe=k[ie];R=R.concat(oe)}function q(ie,oe,fe){return oe||Ke("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(oe,fe)}const Z=R.length;function se(ie,oe,fe){let de,ge,je;const Ge=ie.x-oe.x,Ve=ie.y-oe.y,Qe=fe.x-ie.x,F=fe.y-ie.y,vt=Ge*Ge+Ve*Ve,st=Ge*F-Ve*Qe;if(Math.abs(st)>Number.EPSILON){const L=Math.sqrt(vt),T=Math.sqrt(Qe*Qe+F*F),W=oe.x-Ve/L,J=oe.y+Ge/L,ee=fe.x-F/T,pe=fe.y+Qe/T,be=((ee-W)*F-(pe-J)*Qe)/(Ge*F-Ve*Qe);de=W+Ge*be-ie.x,ge=J+Ve*be-ie.y;const N=de*de+ge*ge;if(N<=2)return new le(de,ge);je=Math.sqrt(N/2)}else{let L=!1;Ge>Number.EPSILON?Qe>Number.EPSILON&&(L=!0):Ge<-Number.EPSILON?Qe<-Number.EPSILON&&(L=!0):Math.sign(Ve)===Math.sign(F)&&(L=!0),L?(de=-Ve,ge=Ge,je=Math.sqrt(vt)):(de=Ge,ge=Ve,je=Math.sqrt(vt/2))}return new le(de/je,ge/je)}const j=[];for(let ie=0,oe=B.length,fe=oe-1,de=ie+1;ie<oe;ie++,fe++,de++)fe===oe&&(fe=0),de===oe&&(de=0),j[ie]=se(B[ie],B[fe],B[de]);const U=[];let V,Y=j.concat();for(let ie=0,oe=z;ie<oe;ie++){const fe=k[ie];V=[];for(let de=0,ge=fe.length,je=ge-1,Ge=de+1;de<ge;de++,je++,Ge++)je===ge&&(je=0),Ge===ge&&(Ge=0),V[de]=se(fe[de],fe[je],fe[Ge]);U.push(V),Y=Y.concat(V)}let te;if(g===0)te=$s.triangulateShape(B,k);else{const ie=[],oe=[];for(let fe=0;fe<g;fe++){const de=fe/g,ge=d*Math.cos(de*Math.PI/2),je=m*Math.sin(de*Math.PI/2)+b;for(let Ge=0,Ve=B.length;Ge<Ve;Ge++){const Qe=q(B[Ge],j[Ge],je);me(Qe.x,Qe.y,-ge),de===0&&ie.push(Qe)}for(let Ge=0,Ve=z;Ge<Ve;Ge++){const Qe=k[Ge];V=U[Ge];const F=[];for(let vt=0,st=Qe.length;vt<st;vt++){const L=q(Qe[vt],V[vt],je);me(L.x,L.y,-ge),de===0&&F.push(L)}de===0&&oe.push(F)}}te=$s.triangulateShape(ie,oe)}const xe=te.length,Fe=m+b;for(let ie=0;ie<Z;ie++){const oe=f?q(R[ie],Y[ie],Fe):R[ie];v?(S.copy(w.normals[0]).multiplyScalar(oe.x),_.copy(w.binormals[0]).multiplyScalar(oe.y),y.copy(M[0]).add(S).add(_),me(y.x,y.y,y.z)):me(oe.x,oe.y,0)}for(let ie=1;ie<=u;ie++)for(let oe=0;oe<Z;oe++){const fe=f?q(R[oe],Y[oe],Fe):R[oe];v?(S.copy(w.normals[ie]).multiplyScalar(fe.x),_.copy(w.binormals[ie]).multiplyScalar(fe.y),y.copy(M[ie]).add(S).add(_),me(y.x,y.y,y.z)):me(fe.x,fe.y,h/u*ie)}for(let ie=g-1;ie>=0;ie--){const oe=ie/g,fe=d*Math.cos(oe*Math.PI/2),de=m*Math.sin(oe*Math.PI/2)+b;for(let ge=0,je=B.length;ge<je;ge++){const Ge=q(B[ge],j[ge],de);me(Ge.x,Ge.y,h+fe)}for(let ge=0,je=k.length;ge<je;ge++){const Ge=k[ge];V=U[ge];for(let Ve=0,Qe=Ge.length;Ve<Qe;Ve++){const F=q(Ge[Ve],V[Ve],de);v?me(F.x,F.y+M[u-1].y,M[u-1].x+fe):me(F.x,F.y,h+fe)}}}Ze(),Q();function Ze(){const ie=a.length/3;if(f){let oe=0,fe=Z*oe;for(let de=0;de<xe;de++){const ge=te[de];Ie(ge[2]+fe,ge[1]+fe,ge[0]+fe)}oe=u+g*2,fe=Z*oe;for(let de=0;de<xe;de++){const ge=te[de];Ie(ge[0]+fe,ge[1]+fe,ge[2]+fe)}}else{for(let oe=0;oe<xe;oe++){const fe=te[oe];Ie(fe[2],fe[1],fe[0])}for(let oe=0;oe<xe;oe++){const fe=te[oe];Ie(fe[0]+Z*u,fe[1]+Z*u,fe[2]+Z*u)}}i.addGroup(ie,a.length/3-ie,0)}function Q(){const ie=a.length/3;let oe=0;ne(B,oe),oe+=B.length;for(let fe=0,de=k.length;fe<de;fe++){const ge=k[fe];ne(ge,oe),oe+=ge.length}i.addGroup(ie,a.length/3-ie,1)}function ne(ie,oe){let fe=ie.length;for(;--fe>=0;){const de=fe;let ge=fe-1;ge<0&&(ge=ie.length-1);for(let je=0,Ge=u+g*2;je<Ge;je++){const Ve=Z*je,Qe=Z*(je+1),F=oe+de+Ve,vt=oe+ge+Ve,st=oe+ge+Qe,L=oe+de+Qe;Me(F,vt,st,L)}}}function me(ie,oe,fe){c.push(ie),c.push(oe),c.push(fe)}function Ie(ie,oe,fe){De(ie),De(oe),De(fe);const de=a.length/3,ge=x.generateTopUV(i,a,de-3,de-2,de-1);yt(ge[0]),yt(ge[1]),yt(ge[2])}function Me(ie,oe,fe,de){De(ie),De(oe),De(de),De(oe),De(fe),De(de);const ge=a.length/3,je=x.generateSideWallUV(i,a,ge-6,ge-3,ge-2,ge-1);yt(je[0]),yt(je[1]),yt(je[3]),yt(je[1]),yt(je[2]),yt(je[3])}function De(ie){a.push(c[ie*3+0]),a.push(c[ie*3+1]),a.push(c[ie*3+2])}function yt(ie){s.push(ie.x),s.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Rv(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];i.push(o)}const a=e.options.extrudePath;return a!==void 0&&(e.options.extrudePath=new af[a.type]().fromJSON(a)),new id(i,e.options)}}const Av={generateTopUV:function(n,e,t,i,a){const s=e[t*3],r=e[t*3+1],o=e[i*3],c=e[i*3+1],l=e[a*3],u=e[a*3+1];return[new le(s,r),new le(o,c),new le(l,u)]},generateSideWallUV:function(n,e,t,i,a,s){const r=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[a*3],d=e[a*3+1],m=e[a*3+2],b=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(o-u)<Math.abs(r-l)?[new le(r,1-c),new le(l,1-h),new le(f,1-m),new le(b,1-p)]:[new le(o,1-c),new le(u,1-h),new le(d,1-m),new le(g,1-p)]}};function Rv(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,a=n.length;i<a;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class jl extends ed{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,a=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new jl(e.radius,e.detail)}}class ad extends gt{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,i=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:a},t=Math.floor(t),a=lt(a,0,Math.PI*2);const s=[],r=[],o=[],c=[],l=[],u=1/t,h=new C,f=new le,d=new C,m=new C,b=new C;let g=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-g,d.z=p*0,b.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(b.x,b.y,b.z);break;default:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=b.x,d.y+=b.y,d.z+=b.z,d.normalize(),c.push(d.x,d.y,d.z),b.copy(m)}for(let x=0;x<=t;x++){const M=i+x*u*a,v=Math.sin(M),w=Math.cos(M);for(let _=0;_<=e.length-1;_++){h.x=e[_].x*v,h.y=e[_].y,h.z=e[_].x*w,r.push(h.x,h.y,h.z),f.x=x/t,f.y=_/(e.length-1),o.push(f.x,f.y);const S=c[3*_+0]*v,y=c[3*_+1],E=c[3*_+0]*w;l.push(S,y,E)}}for(let x=0;x<t;x++)for(let M=0;M<e.length-1;M++){const v=M+x*e.length,w=v,_=v+e.length,S=v+e.length+1,y=v+1;s.push(w,_,y),s.push(S,y,_)}this.setIndex(s),this.setAttribute("position",new $e(r,3)),this.setAttribute("uv",new $e(o,2)),this.setAttribute("normal",new $e(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ad(e.points,e.segments,e.phiStart,e.phiLength)}}class gs extends gt{constructor(e=1,t=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:a};const s=e/2,r=t/2,o=Math.floor(i),c=Math.floor(a),l=o+1,u=c+1,h=e/o,f=t/c,d=[],m=[],b=[],g=[];for(let p=0;p<u;p++){const x=p*f-r;for(let M=0;M<l;M++){const v=M*h-s;m.push(v,-x,0),b.push(0,0,1),g.push(M/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){const M=x+l*p,v=x+l*(p+1),w=x+1+l*(p+1),_=x+1+l*p;d.push(M,v,_),d.push(v,w,_)}this.setIndex(d),this.setAttribute("position",new $e(m,3)),this.setAttribute("normal",new $e(b,3)),this.setAttribute("uv",new $e(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gs(e.width,e.height,e.widthSegments,e.heightSegments)}}class Fa extends gt{constructor(e=1,t=32,i=16,a=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:a,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(r+o,Math.PI);let l=0;const u=[],h=new C,f=new C,d=[],m=[],b=[],g=[];for(let p=0;p<=i;p++){const x=[],M=p/i,v=r+M*o,w=e*Math.cos(v),_=Math.sqrt(e*e-w*w);let S=0;p===0&&r===0?S=.5/t:p===i&&c===Math.PI&&(S=-.5/t);for(let y=0;y<=t;y++){const E=y/t,R=a+E*s;h.x=-_*Math.cos(R),h.y=w,h.z=_*Math.sin(R),m.push(h.x,h.y,h.z),f.copy(h).normalize(),b.push(f.x,f.y,f.z),g.push(E+S,1-M),x.push(l++)}u.push(x)}for(let p=0;p<i;p++)for(let x=0;x<t;x++){const M=u[p][x+1],v=u[p][x],w=u[p+1][x],_=u[p+1][x+1];(p!==0||r>0)&&d.push(M,v,_),(p!==i-1||c<Math.PI)&&d.push(v,w,_)}this.setIndex(d),this.setAttribute("position",new $e(m,3)),this.setAttribute("normal",new $e(b,3)),this.setAttribute("uv",new $e(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fa(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Hi extends gt{constructor(e=1,t=.4,i=12,a=48,s=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:a,arc:s,thetaStart:r,thetaLength:o},i=Math.floor(i),a=Math.floor(a);const c=[],l=[],u=[],h=[],f=new C,d=new C,m=new C;for(let b=0;b<=i;b++){const g=r+b/i*o;for(let p=0;p<=a;p++){const x=p/a*s;d.x=(e+t*Math.cos(g))*Math.cos(x),d.y=(e+t*Math.cos(g))*Math.sin(x),d.z=t*Math.sin(g),l.push(d.x,d.y,d.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),m.subVectors(d,f).normalize(),u.push(m.x,m.y,m.z),h.push(p/a),h.push(b/i)}}for(let b=1;b<=i;b++)for(let g=1;g<=a;g++){const p=(a+1)*b+g-1,x=(a+1)*(b-1)+g-1,M=(a+1)*(b-1)+g,v=(a+1)*b+g;c.push(p,x,v),c.push(x,M,v)}this.setIndex(c),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function mr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const a=n[t][i];if(q0(a))a.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=a.clone();else if(Array.isArray(a))if(q0(a[0])){const s=[];for(let r=0,o=a.length;r<o;r++)s[r]=a[r].clone();e[t][i]=s}else e[t][i]=a.slice();else e[t][i]=a}}return e}function In(n){const e={};for(let t=0;t<n.length;t++){const i=mr(n[t]);for(const a in i)e[a]=i[a]}return e}function q0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Cv(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function mg(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}const Pv={clone:mr,merge:In};var Lv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ln extends Ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lv,this.fragmentShader=kv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mr(e.uniforms),this.uniformsGroups=Cv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const r=this.uniforms[a].value;r&&r.isTexture?t.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[a]={type:"m4",value:r.toArray()}:t.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const a=e.uniforms[i];switch(this.uniforms[i]={},a.type){case"t":this.uniforms[i].value=t[a.value]||null;break;case"c":this.uniforms[i].value=new ue().setHex(a.value);break;case"v2":this.uniforms[i].value=new le().fromArray(a.value);break;case"v3":this.uniforms[i].value=new C().fromArray(a.value);break;case"v4":this.uniforms[i].value=new wt().fromArray(a.value);break;case"m3":this.uniforms[i].value=new tt().fromArray(a.value);break;case"m4":this.uniforms[i].value=new ze().fromArray(a.value);break;default:this.uniforms[i].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class zv extends Ln{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class tn extends Ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tf,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ji extends tn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Dv extends Ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Iv extends Ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ca(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Qc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Nv(n){function e(a,s){return n[a]-n[s]}const t=n.length,i=new Array(t);for(let a=0;a!==t;++a)i[a]=a;return i.sort(e),i}function X0(n,e,t){const i=n.length,a=new n.constructor(i);for(let s=0,r=0;r!==i;++s){const o=t[s]*e;for(let c=0;c!==e;++c)a[r++]=n[o+c]}return a}function Fv(n,e,t,i){let a=1,s=n[0];for(;s!==void 0&&s[i]===void 0;)s=n[a++];if(s===void 0)return;let r=s[i];if(r!==void 0)if(Array.isArray(r))do r=s[i],r!==void 0&&(e.push(s.time),t.push(...r)),s=n[a++];while(s!==void 0);else if(r.toArray!==void 0)do r=s[i],r!==void 0&&(e.push(s.time),r.toArray(t,t.length)),s=n[a++];while(s!==void 0);else do r=s[i],r!==void 0&&(e.push(s.time),t.push(r)),s=n[a++];while(s!==void 0)}class yr{constructor(e,t,i,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,a=t[i],s=t[i-1];n:{e:{let r;t:{i:if(!(e<a)){for(let o=i+2;;){if(a===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=a,a=t[++i],e<a)break e}r=t.length;break t}if(!(e>=s)){const o=t[1];e<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(a=s,s=t[--i-1],e>=s)break e}r=i,i=0;break t}break n}for(;i<r;){const o=i+r>>>1;e<t[o]?r=o:i=o+1}if(a=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,a)}return this.interpolate_(i,s,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,s=e*a;for(let r=0;r!==a;++r)t[r]=i[s+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Uv extends yr{constructor(e,t,i,a){super(e,t,i,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:i0,endingEnd:i0}}intervalChanged_(e,t,i){const a=this.parameterPositions;let s=e-2,r=e+1,o=a[s],c=a[r];if(o===void 0)switch(this.getSettings_().endingStart){case a0:s=e,o=2*t-i;break;case s0:s=a.length-2,o=t+a[s]-a[s+1];break;default:s=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case a0:r=e,c=2*i-t;break;case s0:r=1,c=i+a[1]-a[0];break;default:r=e-1,c=t}const l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=r*u}interpolate_(e,t,i,a){const s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-t)/(a-t),b=m*m,g=b*m,p=-f*g+2*f*b-f*m,x=(1+f)*g+(-1.5-2*f)*b+(-.5+f)*m+1,M=(-1-d)*g+(1.5+d)*b+.5*m,v=d*g-d*b;for(let w=0;w!==o;++w)s[w]=p*r[u+w]+x*r[l+w]+M*r[c+w]+v*r[h+w];return s}}class Ov extends yr{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){const s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(a-t),h=1-u;for(let f=0;f!==o;++f)s[f]=r[l+f]*h+r[c+f]*u;return s}}class Bv extends yr{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e){return this.copySampleValue_(e-1)}}class Gv extends yr{interpolate_(e,t,i,a){const s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){const m=(i-t)/(a-t),b=1-m;for(let g=0;g!==o;++g)s[g]=r[l+g]*b+r[c+g]*m;return s}const f=o*2,d=e-1;for(let m=0;m!==o;++m){const b=r[l+m],g=r[c+m],p=d*f+m*2,x=h[p],M=h[p+1],v=e*f+m*2,w=u[v],_=u[v+1],S=Vv(i,t,x,w,a);s[m]=gg(S,b,M,_,g)}return s}}function gg(n,e,t,i,a){const s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*a}function Hv(n,e,t,i,a){const s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(a-i)}function Vv(n,e,t,i,a){let s=(n-e)/(a-e);for(let r=0;r<8;r++){const o=gg(s,e,t,i,a)-n;if(Math.abs(o)<1e-10)break;const c=Hv(s,e,t,i,a);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-o/c))}return s}class Ii{constructor(e,t,i,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ca(t,this.TimeBufferType),this.values=Ca(i,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ca(e.times,Array),values:Ca(e.values,Array)};const a=e.getInterpolation();a!==e.DefaultInterpolation&&(i.interpolation=a),Qc(e.settings)&&(i.settings={inTangents:Ca(e.settings.inTangents,Array),outTangents:Ca(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Bv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ov(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new Gv(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Co:t=this.InterpolantFactoryMethodDiscrete;break;case Po:t=this.InterpolantFactoryMethodLinear;break;case hu:t=this.InterpolantFactoryMethodSmooth;break;case n0:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Oe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Co;case this.InterpolantFactoryMethodLinear:return Po;case this.InterpolantFactoryMethodSmooth:return hu;case this.InterpolantFactoryMethodBezier:return n0}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]*=e;Qc(this.settings)&&(K0(this.settings.inTangents,e),K0(this.settings.outTangents,e))}return this}trim(e,t){const i=this.times,a=i.length;let s=0,r=a-1;for(;s!==a&&i[s]<e;)++s;for(;r!==-1&&i[r]>t;)--r;if(++r,s!==0||r!==a){s>=r&&(r=Math.max(r,1),s=r-1);const o=this.getValueSize();this.times=i.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,a=this.values,s=i.length;s===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){const c=i[o];if(typeof c=="number"&&isNaN(c)){Ke("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(r!==null&&r>c){Ke("KeyframeTrack: Out of order keys.",this,o,c,r),e=!1;break}r=c}if(a!==void 0&&tx(a))for(let o=0,c=a.length;o!==c;++o){const l=a[o];if(isNaN(l)){Ke("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),a=this.getInterpolation()===hu,s=e.length-1;let r=1;for(let o=1;o<s;++o){let c=!1;const l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(a)c=!0;else{const h=o*i,f=h-i,d=h+i;for(let m=0;m!==i;++m){const b=t[h+m];if(b!==t[f+m]||b!==t[d+m]){c=!0;break}}}if(c){if(o!==r){e[r]=e[o];const h=o*i,f=r*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++r}}if(s>0){e[r]=e[s];for(let o=s*i,c=r*i,l=0;l!==i;++l)t[c+l]=t[o+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,a=new i(this.name,e,t);return a.createInterpolant=this.createInterpolant,Qc(this.settings)&&(a.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),a}}function K0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ii.prototype.ValueTypeName="";Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=Po;class Mr extends Ii{constructor(e,t,i){super(e,t,i)}}Mr.prototype.ValueTypeName="bool";Mr.prototype.ValueBufferType=Array;Mr.prototype.DefaultInterpolation=Co;Mr.prototype.InterpolantFactoryMethodLinear=void 0;Mr.prototype.InterpolantFactoryMethodSmooth=void 0;class bg extends Ii{constructor(e,t,i,a){super(e,t,i,a)}}bg.prototype.ValueTypeName="color";class No extends Ii{constructor(e,t,i,a){super(e,t,i,a)}}No.prototype.ValueTypeName="number";class Wv extends yr{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){const s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=(i-t)/(a-t);let l=e*o;for(let u=l+o;l!==u;l+=4)vn.slerpFlat(s,0,r,l-o,r,l,c);return s}}class Fo extends Ii{constructor(e,t,i,a){super(e,t,i,a)}InterpolantFactoryMethodLinear(e){return new Wv(this.times,this.values,this.getValueSize(),e)}}Fo.prototype.ValueTypeName="quaternion";Fo.prototype.InterpolantFactoryMethodSmooth=void 0;class wr extends Ii{constructor(e,t,i){super(e,t,i)}}wr.prototype.ValueTypeName="string";wr.prototype.ValueBufferType=Array;wr.prototype.DefaultInterpolation=Co;wr.prototype.InterpolantFactoryMethodLinear=void 0;wr.prototype.InterpolantFactoryMethodSmooth=void 0;class Sl extends Ii{constructor(e,t,i,a){super(e,t,i,a)}}Sl.prototype.ValueTypeName="vector";class jv{constructor(e="",t=-1,i=[],a=Vb){this.name=e,this.tracks=i,this.duration=t,this.blendMode=a,this.uuid=fi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,a=1/(e.fps||1);for(let r=0,o=i.length;r!==o;++r)t.push(Xv(i[r]).scale(a));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){const t=[],i=e.tracks,a={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,r=i.length;s!==r;++s)t.push(Ii.toJSON(i[s]));return a}static CreateFromMorphTargetSequence(e,t,i,a){const s=t.length,r=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);const u=Nv(c);c=X0(c,1,u),l=X0(l,1,u),!a&&c[0]===0&&(c.push(s),l.push(l[0])),r.push(new No(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/i))}return new this(e,-1,r)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const a=e;i=a.geometry&&a.geometry.animations||a.animations}for(let a=0;a<i.length;a++)if(i[a].name===t)return i[a];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const a={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],u=l.name.match(s);if(u&&u.length>1){const h=u[1];let f=a[h];f||(a[h]=f=[]),f.push(l)}}const r=[];for(const o in a)r.push(this.CreateFromMorphTargetSequence(o,a[o],t,i));return r}resetDuration(){const e=this.tracks;let t=0;for(let i=0,a=e.length;i!==a;++i){const s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function qv(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return No;case"vector":case"vector2":case"vector3":case"vector4":return Sl;case"color":return bg;case"quaternion":return Fo;case"bool":case"boolean":return Mr;case"string":return wr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Xv(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=qv(n.type);if(n.times===void 0){const i=[],a=[];Fv(n.keys,i,a,"value"),n.times=i,n.values=a}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),Qc(n.settings)&&(t.settings={inTangents:Ca(n.settings.inTangents,Float32Array),outTangents:Ca(n.settings.outTangents,Float32Array)}),t}const aa={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(J0(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!J0(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function J0(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Kv{constructor(e,t,i){const a=this;let s=!1,r=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,s===!1&&a.onStart!==void 0&&a.onStart(u,r,o),s=!0},this.itemEnd=function(u){r++,a.onProgress!==void 0&&a.onProgress(u,r,o),r===o&&(s=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(u){a.onError!==void 0&&a.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){const d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Jv=new Kv;class Sr{constructor(e){this.manager=e!==void 0?e:Jv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(a,s){i.load(e,a,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Sr.DEFAULT_MATERIAL_NAME="__DEFAULT";const ta={};class Yv extends Error{constructor(e,t){super(e),this.response=t}}class xg extends Sr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,a){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=aa.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(ta[e]!==void 0){ta[e].push({onLoad:t,onProgress:i,onError:a});return}ta[e]=[],ta[e].push({onLoad:t,onProgress:i,onError:a});const r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(r).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Oe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=ta[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0;let b=0;const g=new ReadableStream({start(p){x();function x(){h.read().then(({done:M,value:v})=>{if(M)p.close();else{b+=v.byteLength;const w=new ProgressEvent("progress",{lengthComputable:m,loaded:b,total:d});for(let _=0,S=u.length;_<S;_++){const y=u[_];y.onProgress&&y.onProgress(w)}p.enqueue(v),x()}},M=>{p.error(M)})}}});return new Response(g)}else throw new Yv(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{aa.add(`file:${e}`,l);const u=ta[e];delete ta[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{const u=ta[e];if(u===void 0)throw this.manager.itemError(e),l;delete ta[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Us=new WeakMap;class $v extends Sr{constructor(e){super(e)}load(e,t,i,a){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,r=aa.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0);else{let h=Us.get(r);h===void 0&&(h=[],Us.set(r,h)),h.push({onLoad:t,onError:a})}return r}const o=ko("img");function c(){u(),t&&t(this);const h=Us.get(this)||[];for(let f=0;f<h.length;f++){const d=h[f];d.onLoad&&d.onLoad(this)}Us.delete(this),s.manager.itemEnd(e)}function l(h){u(),a&&a(h),aa.remove(`image:${e}`);const f=Us.get(this)||[];for(let d=0;d<f.length;d++){const m=f[d];m.onError&&m.onError(h)}Us.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),aa.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}}class Zv extends Sr{constructor(e){super(e)}load(e,t,i,a){const s=new un,r=new $v(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,a),s}}class ql extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Qv extends ql{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Bu=new ze,Y0=new C,$0=new C;class sd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vl,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Y0.setFromMatrixPosition(e.matrixWorld),t.position.copy(Y0),$0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,a){Bu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Bu,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,r=a?a.z/s.x:1,o=a?a.w/s.y:1,c=a?a.x/s.x:0,l=a?a.y/s.y:0;e.coordinateSystem===Lo||e.reversedDepth?t.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Bu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Lc=new C,kc=new vn,Ui=new C;class rd extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Lc,kc,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lc,kc,Ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Lc,kc,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lc,kc,Ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const wa=new C,Z0=new le,Q0=new le;class En extends rd{constructor(e=50,t=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){wa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wa.x,wa.y).multiplyScalar(-e/wa.z),wa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(wa.x,wa.y).multiplyScalar(-e/wa.z)}getViewSize(e,t){return this.getViewBounds(e,Z0,Q0),t.subVectors(Q0,Z0)}setViewOffset(e,t,i,a,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(co*.5*this.fov)/this.zoom,i=2*t,a=this.aspect*i,s=-.5*a;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;s+=r.offsetX*a/c,t-=r.offsetY*i/l,a*=r.width/c,i*=r.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class e2 extends sd{constructor(){super(new En(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=fr*2*e.angle*this.focus,a=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||a!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=a,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class t2 extends ql{constructor(e,t,i=0,a=Math.PI/3,s=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.distance=i,this.angle=a,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new e2}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class n2 extends sd{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0}}class i2 extends ql{constructor(e,t,i=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=a,this.shadow=new n2}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class jo extends rd{constructor(e=-1,t=1,i=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let s=i-e,r=i+e,o=a+t,c=a-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class a2 extends sd{constructor(){super(new jo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class vg extends ql{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new a2}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class fo{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Gu=new WeakMap;class s2 extends Sr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Oe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Oe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,a){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,r=aa.get(`image-bitmap:${e}`);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then(l=>{Gu.has(r)===!0?(a&&a(Gu.get(r)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(l),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0);return}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(l){return aa.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){a&&a(l),Gu.set(c,l),aa.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});aa.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Os=-90,Bs=1;class _g extends Pt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new En(Os,Bs,e,t);a.layers=this.layers,this.add(a);const s=new En(Os,Bs,e,t);s.layers=this.layers,this.add(s);const r=new En(Os,Bs,e,t);r.layers=this.layers,this.add(r);const o=new En(Os,Bs,e,t);o.layers=this.layers,this.add(o);const c=new En(Os,Bs,e,t);c.layers=this.layers,this.add(c);const l=new En(Os,Bs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,a,s,r,o,c]=t;for(const l of t)this.remove(l);if(e===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Lo)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.generateMipmaps=b,e.setRenderTarget(i,5,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class r2 extends En{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const od="\\[\\]\\.:\\/",o2=new RegExp("["+od+"]","g"),cd="[^"+od+"]",c2="[^"+od.replace("\\.","")+"]",l2=/((?:WC+[\/:])*)/.source.replace("WC",cd),u2=/(WCOD+)?/.source.replace("WCOD",c2),h2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cd),f2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cd),d2=new RegExp("^"+l2+u2+h2+f2+"$"),p2=["material","materials","bones","map"];class m2{constructor(e,t,i){const a=i||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,a=this._bindings[i];a!==void 0&&a.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let a=this._targetGroup.nCachedObjects_,s=i.length;a!==s;++a)i[a].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class Ct{constructor(e,t,i){this.path=t,this.parsedPath=i||Ct.parseTrackName(t),this.node=Ct.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new Ct.Composite(e,t,i):new Ct(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(o2,"")}static parseTrackName(e){const t=d2.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){const s=i.nodeName.substring(a+1);p2.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(s){for(let r=0;r<s.length;r++){const o=s[r];if(o.name===t||o.uuid===t)return o;const c=i(o.children);if(c)return c}return null},a=i(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)e[t++]=i[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)i[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)i[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let a=0,s=i.length;a!==s;++a)i[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,a=t.propertyName;let s=t.propertyIndex;if(e||(e=Ct.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const r=e[a];if(r===void 0){const l=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+l+"."+a+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=a;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ct.Composite=m2;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const ep=new ze;class g2{constructor(e,t,i=0,a=1/0){this.ray=new Vo(e,t),this.near=i,this.far=a,this.camera=null,this.layers=new qf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ke("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ep.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ep),this}intersectObject(e,t=!0,i=[]){return of(e,this,i,t),i.sort(tp),i}intersectObjects(e,t=!0,i=[]){for(let a=0,s=e.length;a<s;a++)of(e[a],this,i,t);return i.sort(tp),i}}function tp(n,e){return n.distance-e.distance}function of(n,e,t,i){let a=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(a=!1),a===!0&&i===!0){const s=n.children;for(let r=0,o=s.length;r<o;r++)of(s[r],e,t,!0)}}const Bd=class Bd{constructor(e,t,i,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,a){const s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=a,this}};Bd.prototype.isMatrix2=!0;let np=Bd;function ip(n,e,t,i){const a=b2(i);switch(t){case Vm:return n*e;case Ol:return n*e/a.components*a.byteLength;case Of:return n*e/a.components*a.byteLength;case os:return n*e*2/a.components*a.byteLength;case Bf:return n*e*2/a.components*a.byteLength;case Wm:return n*e*3/a.components*a.byteLength;case li:return n*e*4/a.components*a.byteLength;case Gf:return n*e*4/a.components*a.byteLength;case Jc:case Yc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $c:case Zc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Th:case Ah:return Math.max(n,16)*Math.max(e,8)/4;case Sh:case Eh:return Math.max(n,8)*Math.max(e,8)/2;case Rh:case Ch:case Lh:case kh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ph:case gl:case zh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ih:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Nh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Uh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Oh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Bh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Gh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Hh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Vh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Wh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case jh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case qh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Xh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Kh:case Jh:case Yh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case $h:case Zh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case bl:case Qh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function b2(n){switch(n){case Bn:case Om:return{byteLength:1,components:1};case Ao:case Bm:case Wn:return{byteLength:2,components:1};case Ff:case Uf:return{byteLength:2,components:4};case qi:case Nf:case ci:return{byteLength:4,components:1};case Gm:case Hm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kf}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kf);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function yg(){let n=null,e=!1,t=null,i=null;function a(s,r){i=n.requestAnimationFrame(a),t(s,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(a),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function x2(n){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),o.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){const u=c.array,h=c.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){const m=h[f],b=h[d];b.start<=m.start+m.count+1?m.count=Math.max(m.count,b.start+b.count-m.start):(++f,h[f]=b)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){const b=h[d];n.bufferSubData(l,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:a,remove:s,update:r}}var v2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_2=`#ifdef USE_ALPHAHASH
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
#endif`,y2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T2=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,E2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,A2=`#ifdef USE_BATCHING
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
#endif`,R2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,C2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,k2=`#ifdef USE_IRIDESCENCE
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
#endif`,z2=`#ifdef USE_BUMPMAP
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
#endif`,D2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,I2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,N2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,F2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,O2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,B2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,G2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,H2=`#define PI 3.141592653589793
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
} // validated`,V2=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,W2=`vec3 transformedNormal = objectNormal;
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
#endif`,j2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J2="gl_FragColor = linearToOutputTexel( gl_FragColor );",Y2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$2=`#ifdef USE_ENVMAP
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
#endif`,Z2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Q2=`#ifdef USE_ENVMAP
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
#endif`,e_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t_=`#ifdef USE_ENVMAP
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
#endif`,n_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,o_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,h_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,f_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,d_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,b_=`uniform sampler2D dfgLUT;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,x_=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,v_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,__=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y_=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,M_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,w_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,C_=`#if defined( USE_POINTS_UV )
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
#endif`,P_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,D_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I_=`#ifdef USE_MORPHTARGETS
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
#endif`,N_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,U_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,H_=`#ifdef USE_NORMALMAP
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
#endif`,V_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,K_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,J_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ey=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ty=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ay=`float getShadowMask() {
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
}`,sy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ry=`#ifdef USE_SKINNING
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
#endif`,oy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cy=`#ifdef USE_SKINNING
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
#endif`,ly=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dy=`#ifdef USE_TRANSMISSION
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
#endif`,py=`#ifdef USE_TRANSMISSION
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
#endif`,my=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,by=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const vy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_y=`uniform sampler2D t2D;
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
}`,yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,My=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ty=`#include <common>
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
}`,Ey=`#if DEPTH_PACKING == 3200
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
}`,Ay=`#define DISTANCE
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
}`,Ry=`#define DISTANCE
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
}`,Cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Py=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ly=`uniform float scale;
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
}`,ky=`uniform vec3 diffuse;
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
}`,zy=`#include <common>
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
}`,Dy=`uniform vec3 diffuse;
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
}`,Iy=`#define LAMBERT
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
}`,Ny=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,Fy=`#define MATCAP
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
}`,Uy=`#define MATCAP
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
}`,Oy=`#define NORMAL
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
}`,By=`#define NORMAL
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
}`,Gy=`#define PHONG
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
}`,Hy=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,Vy=`#define STANDARD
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
}`,Wy=`#define STANDARD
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
#include <cube_uv_reflection_fragment>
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
}`,jy=`#define TOON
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
}`,qy=`#define TOON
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
}`,Xy=`uniform float size;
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
}`,Ky=`uniform vec3 diffuse;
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
}`,Jy=`#include <common>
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
}`,Yy=`uniform vec3 color;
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
}`,$y=`uniform float rotation;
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
}`,Zy=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:v2,alphahash_pars_fragment:_2,alphamap_fragment:y2,alphamap_pars_fragment:M2,alphatest_fragment:w2,alphatest_pars_fragment:S2,aomap_fragment:T2,aomap_pars_fragment:E2,batching_pars_vertex:A2,batching_vertex:R2,begin_vertex:C2,beginnormal_vertex:P2,bsdfs:L2,iridescence_fragment:k2,bumpmap_pars_fragment:z2,clipping_planes_fragment:D2,clipping_planes_pars_fragment:I2,clipping_planes_pars_vertex:N2,clipping_planes_vertex:F2,color_fragment:U2,color_pars_fragment:O2,color_pars_vertex:B2,color_vertex:G2,common:H2,cube_uv_reflection_fragment:V2,defaultnormal_vertex:W2,displacementmap_pars_vertex:j2,displacementmap_vertex:q2,emissivemap_fragment:X2,emissivemap_pars_fragment:K2,colorspace_fragment:J2,colorspace_pars_fragment:Y2,envmap_fragment:$2,envmap_common_pars_fragment:Z2,envmap_pars_fragment:Q2,envmap_pars_vertex:e_,envmap_physical_pars_fragment:h_,envmap_vertex:t_,fog_vertex:n_,fog_pars_vertex:i_,fog_fragment:a_,fog_pars_fragment:s_,gradientmap_pars_fragment:r_,lightmap_pars_fragment:o_,lights_lambert_fragment:c_,lights_lambert_pars_fragment:l_,lights_pars_begin:u_,lights_toon_fragment:f_,lights_toon_pars_fragment:d_,lights_phong_fragment:p_,lights_phong_pars_fragment:m_,lights_physical_fragment:g_,lights_physical_pars_fragment:b_,lights_fragment_begin:x_,lights_fragment_maps:v_,lights_fragment_end:__,lightprobes_pars_fragment:y_,logdepthbuf_fragment:M_,logdepthbuf_pars_fragment:w_,logdepthbuf_pars_vertex:S_,logdepthbuf_vertex:T_,map_fragment:E_,map_pars_fragment:A_,map_particle_fragment:R_,map_particle_pars_fragment:C_,metalnessmap_fragment:P_,metalnessmap_pars_fragment:L_,morphinstance_vertex:k_,morphcolor_vertex:z_,morphnormal_vertex:D_,morphtarget_pars_vertex:I_,morphtarget_vertex:N_,normal_fragment_begin:F_,normal_fragment_maps:U_,normal_pars_fragment:O_,normal_pars_vertex:B_,normal_vertex:G_,normalmap_pars_fragment:H_,clearcoat_normal_fragment_begin:V_,clearcoat_normal_fragment_maps:W_,clearcoat_pars_fragment:j_,iridescence_pars_fragment:q_,opaque_fragment:X_,packing:K_,premultiplied_alpha_fragment:J_,project_vertex:Y_,dithering_fragment:$_,dithering_pars_fragment:Z_,roughnessmap_fragment:Q_,roughnessmap_pars_fragment:ey,shadowmap_pars_fragment:ty,shadowmap_pars_vertex:ny,shadowmap_vertex:iy,shadowmask_pars_fragment:ay,skinbase_vertex:sy,skinning_pars_vertex:ry,skinning_vertex:oy,skinnormal_vertex:cy,specularmap_fragment:ly,specularmap_pars_fragment:uy,tonemapping_fragment:hy,tonemapping_pars_fragment:fy,transmission_fragment:dy,transmission_pars_fragment:py,uv_pars_fragment:my,uv_pars_vertex:gy,uv_vertex:by,worldpos_vertex:xy,background_vert:vy,background_frag:_y,backgroundCube_vert:yy,backgroundCube_frag:My,cube_vert:wy,cube_frag:Sy,depth_vert:Ty,depth_frag:Ey,distance_vert:Ay,distance_frag:Ry,equirect_vert:Cy,equirect_frag:Py,linedashed_vert:Ly,linedashed_frag:ky,meshbasic_vert:zy,meshbasic_frag:Dy,meshlambert_vert:Iy,meshlambert_frag:Ny,meshmatcap_vert:Fy,meshmatcap_frag:Uy,meshnormal_vert:Oy,meshnormal_frag:By,meshphong_vert:Gy,meshphong_frag:Hy,meshphysical_vert:Vy,meshphysical_frag:Wy,meshtoon_vert:jy,meshtoon_frag:qy,points_vert:Xy,points_frag:Ky,shadow_vert:Jy,shadow_frag:Yy,sprite_vert:$y,sprite_frag:Zy},we={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new C},probesMax:{value:new C},probesResolution:{value:new C}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Gi={basic:{uniforms:In([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:In([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:In([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:In([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:In([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new ue(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:In([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:In([we.points,we.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:In([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:In([we.common,we.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:In([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:In([we.sprite,we.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:In([we.common,we.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:In([we.lights,we.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Gi.physical={uniforms:In([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};const zc={r:0,b:0,g:0},Qy=new ze,Mg=new tt;Mg.set(-1,0,0,0,1,0,0,0,1);function eM(n,e,t,i,a,s){const r=new ue(0);let o=a===!0?0:1,c,l,u=null,h=0,f=null;function d(x){let M=x.isScene===!0?x.background:null;if(M&&M.isTexture){const v=x.backgroundBlurriness>0;M=e.get(M,v)}return M}function m(x){let M=!1;const v=d(x);v===null?g(r,o):v&&v.isColor&&(g(v,1),M=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(x,M){const v=d(M);v&&(v.isCubeTexture||v.mapping===Ul)?(l===void 0&&(l=new ft(new Xi(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:mr(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,_,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Qy.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Mg),l.material.toneMapped=mt.getTransfer(v.colorSpace)!==At,(u!==v||h!==v.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,f=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ft(new gs(2,2),new Ln({name:"BackgroundMaterial",uniforms:mr(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:Na,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=mt.getTransfer(v.colorSpace)!==At,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,f=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function g(x,M){x.getRGB(zc,mg(n)),t.buffers.color.setClear(zc.r,zc.g,zc.b,M,s)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(x,M=1){r.set(x),o=M,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,g(r,o)},render:m,addToRenderList:b,dispose:p}}function tM(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},a=f(null);let s=a,r=!1;function o(k,I,D,z,B){let q=!1;const Z=h(k,z,D,I);s!==Z&&(s=Z,l(s.object)),q=d(k,z,D,B),q&&m(k,z,D,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(q||r)&&(r=!1,v(k,I,D,z),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return n.createVertexArray()}function l(k){return n.bindVertexArray(k)}function u(k){return n.deleteVertexArray(k)}function h(k,I,D,z){const B=z.wireframe===!0;let q=i[I.id];q===void 0&&(q={},i[I.id]=q);const Z=k.isInstancedMesh===!0?k.id:0;let se=q[Z];se===void 0&&(se={},q[Z]=se);let j=se[D.id];j===void 0&&(j={},se[D.id]=j);let U=j[B];return U===void 0&&(U=f(c()),j[B]=U),U}function f(k){const I=[],D=[],z=[];for(let B=0;B<t;B++)I[B]=0,D[B]=0,z[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:z,object:k,attributes:{},index:null}}function d(k,I,D,z){const B=s.attributes,q=I.attributes;let Z=0;const se=D.getAttributes();for(const j in se)if(se[j].location>=0){const V=B[j];let Y=q[j];if(Y===void 0&&(j==="instanceMatrix"&&k.instanceMatrix&&(Y=k.instanceMatrix),j==="instanceColor"&&k.instanceColor&&(Y=k.instanceColor)),V===void 0||V.attribute!==Y||Y&&V.data!==Y.data)return!0;Z++}return s.attributesNum!==Z||s.index!==z}function m(k,I,D,z){const B={},q=I.attributes;let Z=0;const se=D.getAttributes();for(const j in se)if(se[j].location>=0){let V=q[j];V===void 0&&(j==="instanceMatrix"&&k.instanceMatrix&&(V=k.instanceMatrix),j==="instanceColor"&&k.instanceColor&&(V=k.instanceColor));const Y={};Y.attribute=V,V&&V.data&&(Y.data=V.data),B[j]=Y,Z++}s.attributes=B,s.attributesNum=Z,s.index=z}function b(){const k=s.newAttributes;for(let I=0,D=k.length;I<D;I++)k[I]=0}function g(k){p(k,0)}function p(k,I){const D=s.newAttributes,z=s.enabledAttributes,B=s.attributeDivisors;D[k]=1,z[k]===0&&(n.enableVertexAttribArray(k),z[k]=1),B[k]!==I&&(n.vertexAttribDivisor(k,I),B[k]=I)}function x(){const k=s.newAttributes,I=s.enabledAttributes;for(let D=0,z=I.length;D<z;D++)I[D]!==k[D]&&(n.disableVertexAttribArray(D),I[D]=0)}function M(k,I,D,z,B,q,Z){Z===!0?n.vertexAttribIPointer(k,I,D,B,q):n.vertexAttribPointer(k,I,D,z,B,q)}function v(k,I,D,z){b();const B=z.attributes,q=D.getAttributes(),Z=I.defaultAttributeValues;for(const se in q){const j=q[se];if(j.location>=0){let U=B[se];if(U===void 0&&(se==="instanceMatrix"&&k.instanceMatrix&&(U=k.instanceMatrix),se==="instanceColor"&&k.instanceColor&&(U=k.instanceColor)),U!==void 0){const V=U.normalized,Y=U.itemSize,te=e.get(U);if(te===void 0)continue;const xe=te.buffer,Fe=te.type,Ze=te.bytesPerElement,Q=Fe===n.INT||Fe===n.UNSIGNED_INT||U.gpuType===Nf;if(U.isInterleavedBufferAttribute){const ne=U.data,me=ne.stride,Ie=U.offset;if(ne.isInstancedInterleavedBuffer){for(let Me=0;Me<j.locationSize;Me++)p(j.location+Me,ne.meshPerAttribute);k.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Me=0;Me<j.locationSize;Me++)g(j.location+Me);n.bindBuffer(n.ARRAY_BUFFER,xe);for(let Me=0;Me<j.locationSize;Me++)M(j.location+Me,Y/j.locationSize,Fe,V,me*Ze,(Ie+Y/j.locationSize*Me)*Ze,Q)}else{if(U.isInstancedBufferAttribute){for(let ne=0;ne<j.locationSize;ne++)p(j.location+ne,U.meshPerAttribute);k.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ne=0;ne<j.locationSize;ne++)g(j.location+ne);n.bindBuffer(n.ARRAY_BUFFER,xe);for(let ne=0;ne<j.locationSize;ne++)M(j.location+ne,Y/j.locationSize,Fe,V,Y*Ze,Y/j.locationSize*ne*Ze,Q)}}else if(Z!==void 0){const V=Z[se];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(j.location,V);break;case 3:n.vertexAttrib3fv(j.location,V);break;case 4:n.vertexAttrib4fv(j.location,V);break;default:n.vertexAttrib1fv(j.location,V)}}}}x()}function w(){E();for(const k in i){const I=i[k];for(const D in I){const z=I[D];for(const B in z){const q=z[B];for(const Z in q)u(q[Z].object),delete q[Z];delete z[B]}}delete i[k]}}function _(k){if(i[k.id]===void 0)return;const I=i[k.id];for(const D in I){const z=I[D];for(const B in z){const q=z[B];for(const Z in q)u(q[Z].object),delete q[Z];delete z[B]}}delete i[k.id]}function S(k){for(const I in i){const D=i[I];for(const z in D){const B=D[z];if(B[k.id]===void 0)continue;const q=B[k.id];for(const Z in q)u(q[Z].object),delete q[Z];delete B[k.id]}}}function y(k){for(const I in i){const D=i[I],z=k.isInstancedMesh===!0?k.id:0,B=D[z];if(B!==void 0){for(const q in B){const Z=B[q];for(const se in Z)u(Z[se].object),delete Z[se];delete B[q]}delete D[z],Object.keys(D).length===0&&delete i[I]}}}function E(){R(),r=!0,s!==a&&(s=a,l(s.object))}function R(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:E,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:_,releaseStatesOfObject:y,releaseStatesOfProgram:S,initAttributes:b,enableAttribute:g,disableUnusedAttributes:x}}function nM(n,e,t){let i;function a(c){i=c}function s(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function r(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let f=0;for(let d=0;d<u;d++)f+=l[d];t.update(f,i,1)}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function iM(n,e,t,i){let a;function s(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const S=e.get("EXT_texture_filter_anisotropic");a=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(S){return!(S!==li&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){const y=S===Wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Bn&&S!==ci&&!y&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(Oe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&f===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),_=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:b,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,maxSamples:w,samples:_}}function aM(n){const e=this;let t=null,i=0,a=!1,s=!1;const r=new na,o=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||i!==0||a;return a=f,i=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){const m=h.clippingPlanes,b=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!a||m===null||m.length===0||s&&!g)s?u(null):l();else{const x=s?0:i,M=x*4;let v=p.clippingState||null;c.value=v,v=u(m,f,M,d);for(let w=0;w!==M;++w)v[w]=t[w];p.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,m){const b=h!==null?h.length:0;let g=null;if(b!==0){if(g=c.value,m!==!0||g===null){const p=d+b*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,v=d;M!==b;++M,v+=4)r.copy(h[M]).applyMatrix4(x,o),r.normal.toArray(g,v),g[v+3]=r.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}const Zs=4,sM=6,rM=20,oM=256,Gr=new jo,ap=new ue;let Hu=null,Vu=0,Wu=0,ju=!1;const cM=new C,qa=new C;class sp{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,a=100,s={}){const{size:r=256,position:o=cM}=s;Hu=this._renderer.getRenderTarget(),Vu=this._renderer.getActiveCubeFace(),Wu=this._renderer.getActiveMipmapLevel(),ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,a,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=op(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Hu,Vu,Wu),this._renderer.xr.enabled=ju,e.scissorTest=!1,Gs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===rs||e.mapping===ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Hu=this._renderer.getRenderTarget(),Vu=this._renderer.getActiveCubeFace(),Wu=this._renderer.getActiveMipmapLevel(),ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:en,minFilter:en,generateMipmaps:!1,type:Wn,format:li,colorSpace:jn,depthBuffer:!1},a=rp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rp(e,t,i);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=lM(s)),this._blurMaterial=hM(s,e,t),this._ggxMaterial=uM(s,e,t)}return a}_compileMaterial(e){const t=new ft(new gt,e);this._renderer.compile(t,Gr)}_sceneToCubeUV(e,t,i,a,s){const c=new En(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(ap),h.toneMapping=ji,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(a),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ft(new Xi,new Hn({name:"PMREM.Background",side:Un,depthWrite:!1,depthTest:!1})));const b=this._backgroundBox,g=b.material;let p=!1;const x=e.background;x?x.isColor&&(g.color.copy(x),e.background=null,p=!0):(g.color.copy(ap),p=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[M],s.y,s.z)):v===1?(c.up.set(0,0,l[M]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[M],s.z)):(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[M]));const w=this._cubeSize;Gs(a,v*w,M>2?w:0,w,w),h.setRenderTarget(a),p&&h.render(b,c),h.render(e,c)}h.toneMapping=d,h.autoClear=f,e.background=x}_textureToCubeUV(e,t){const i=this._renderer,a=e.mapping===rs||e.mapping===ur;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=cp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=op());const s=a?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=s;const o=s.uniforms;o.envMap.value=e;const c=this._cubeSize;Gs(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(r,Gr)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const a=this._lodMeshes.length;for(let s=1;s<a;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=i}_applyGGXFilter(e,t,i){const a=this._renderer,s=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[i];o.material=r;const c=r.uniforms,l=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(l*l-u*u),f=l*1.25,d=h*f,{_lodMax:m}=this,b=this._sizeLods[i],g=3*b*(i>m-Zs?i-m+Zs:0),p=4*(this._cubeSize-b);c.envMap.value=e.texture,c.roughness.value=d,c.mipInt.value=m-t,Gs(s,g,p,3*b,2*b),a.setRenderTarget(s),a.render(o,Gr),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=m-i,Gs(e,g,p,3*b,2*b),a.setRenderTarget(e),a.render(o,Gr)}_blur(e,t,i,a){const s=this._pingPongRenderTarget,r=Math.min(a,Math.PI)/Math.SQRT2;this._blurPass(e,s,t,i,r),this._blurPass(s,e,i,i,r)}_blurPass(e,t,i,a,s){const r=this._renderer,o=this._blurMaterial,c=this._lodMeshes[a];c.material=o;const l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=s,l.mipInt.value=this._lodMax-i;const u=this._sizeLods[a],h=3*u*(a>this._lodMax-Zs?a-this._lodMax+Zs:0),f=4*(this._cubeSize-u);Gs(t,h,f,3*u,2*u),r.setRenderTarget(t),r.render(c,Gr)}}function lM(n){const e=[],t=[];let i=n;const a=n-Zs+1+sM;for(let s=0;s<a;s++){const r=Math.pow(2,i);e.push(r);const o=1/(r-2),c=-o,l=1+o,u=[c,c,l,c,l,l,c,c,l,l,c,l],h=6,f=6,d=3,m=new Float32Array(d*f*h),b=new Float32Array(d*f*h);for(let p=0;p<h;p++){const x=p%3*2/3-1,M=p>2?0:-1,v=[x,M,0,x+2/3,M,0,x+2/3,M+1,0,x,M,0,x+2/3,M+1,0,x,M+1,0];m.set(v,d*f*p);for(let w=0;w<f;w++){const _=u[w*2]*2-1,S=u[w*2+1]*2-1;p===0?qa.set(1,S,_):p===1?qa.set(-_,1,-S):p===2?qa.set(-_,S,1):p===3?qa.set(-1,S,-_):p===4?qa.set(-_,-1,S):qa.set(_,S,-1),qa.toArray(b,(p*f+w)*d)}}const g=new gt;g.setAttribute("position",new Kt(m,d)),g.setAttribute("outputDirection",new Kt(b,d)),t.push(new ft(g,null)),i>Zs&&i--}return{lodMeshes:t,sizeLods:e}}function rp(n,e,t){const i=new Pn(n,e,t);return i.texture.mapping=Ul,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Gs(n,e,t,i,a){n.viewport.set(e,t,i,a),n.scissor.set(e,t,i,a)}function uM(n,e,t){return new Ln({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:oM,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Xl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ca,depthTest:!1,depthWrite:!1})}function hM(n,e,t){return new Ln({name:"SphericalGaussianBlur",defines:{SAMPLES:rM,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Xl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:ca,depthTest:!1,depthWrite:!1})}function op(){return new Ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ca,depthTest:!1,depthWrite:!1})}function cp(){return new Ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ca,depthTest:!1,depthWrite:!1})}function Xl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class ld extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new ag(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Xi(5,5,5),s=new Ln({name:"CubemapFromEquirect",uniforms:mr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Un,blending:ca});s.uniforms.tEquirect.value=t;const r=new ft(a,s),o=t.minFilter;return t.minFilter===oi&&(t.minFilter=en),new _g(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,a=!0){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,a);e.setRenderTarget(s)}}function fM(n){let e=new WeakMap,t=new WeakMap,i=null;function a(f,d=!1){return f==null?null:d?r(f):s(f)}function s(f){if(f&&f.isTexture){const d=f.mapping;if(d===lu||d===uu)if(e.has(f)){const m=e.get(f).texture;return o(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const b=new ld(m.height);return b.fromEquirectangularTexture(n,f),e.set(f,b),f.addEventListener("dispose",l),o(b.texture,f.mapping)}else return null}}return f}function r(f){if(f&&f.isTexture){const d=f.mapping,m=d===lu||d===uu,b=d===rs||d===ur;if(m||b){let g=t.get(f);const p=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new sp(n)),g=m?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{const x=f.image;return m&&x&&x.height>0||b&&x&&c(x)?(i===null&&(i=new sp(n)),g=m?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function o(f,d){return d===lu?f.mapping=rs:d===uu&&(f.mapping=ur),f}function c(f){let d=0;const m=6;for(let b=0;b<m;b++)f[b]!==void 0&&d++;return d===m}function l(f){const d=f.target;d.removeEventListener("dispose",l);const m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(f){const d=f.target;d.removeEventListener("dispose",u);const m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:h}}function dM(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const a=n.getExtension(i);return e[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&nr("WebGLRenderer: "+i+" extension not supported."),a}}}function pM(n,e,t,i){const a={},s=new WeakMap;function r(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",r),delete a[f.id];const d=s.get(f);d&&(e.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return a[f.id]===!0||(f.addEventListener("dispose",r),a[f.id]=!0,t.memory.geometries++),f}function c(h){const f=h.attributes;for(const d in f)e.update(f[d],n.ARRAY_BUFFER)}function l(h){const f=[],d=h.index,m=h.attributes.position;let b=0;if(m===void 0)return;if(d!==null){const x=d.array;b=d.version;for(let M=0,v=x.length;M<v;M+=3){const w=x[M+0],_=x[M+1],S=x[M+2];f.push(w,_,_,S,S,w)}}else{const x=m.array;b=m.version;for(let M=0,v=x.length/3-1;M<v;M+=3){const w=M+0,_=M+1,S=M+2;f.push(w,_,_,S,S,w)}}const g=new(m.count>=65535?$m:Ym)(f,1);g.version=b;const p=s.get(h);p&&e.remove(p),s.set(h,g)}function u(h){const f=s.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return s.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function mM(n,e,t){let i;function a(h){i=h}let s,r;function o(h){s=h.type,r=h.bytesPerElement}function c(h,f){n.drawElements(i,f,s,h*r),t.update(f,i,1)}function l(h,f,d){d!==0&&(n.drawElementsInstanced(i,f,s,h*r,d),t.update(f,i,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,d);let b=0;for(let g=0;g<d;g++)b+=f[g];t.update(b,i,1)}this.setMode=a,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function gM(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:Ke("WebGLInfo: Unknown draw mode:",r);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:i}}function bM(n,e,t){const i=new WeakMap,a=new wt;function s(r,o,c){const l=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(o);if(f===void 0||f.count!==h){let E=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let M=0;d===!0&&(M=1),m===!0&&(M=2),b===!0&&(M=3);let v=o.attributes.position.count*M,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const _=new Float32Array(v*w*4*h),S=new Km(_,v,w,h);S.type=ci,S.needsUpdate=!0;const y=M*4;for(let R=0;R<h;R++){const k=g[R],I=p[R],D=x[R],z=v*w*4*R;for(let B=0;B<k.count;B++){const q=B*y;d===!0&&(a.fromBufferAttribute(k,B),_[z+q+0]=a.x,_[z+q+1]=a.y,_[z+q+2]=a.z,_[z+q+3]=0),m===!0&&(a.fromBufferAttribute(I,B),_[z+q+4]=a.x,_[z+q+5]=a.y,_[z+q+6]=a.z,_[z+q+7]=0),b===!0&&(a.fromBufferAttribute(D,B),_[z+q+8]=a.x,_[z+q+9]=a.y,_[z+q+10]=a.z,_[z+q+11]=D.itemSize===4?a.w:1)}}f={count:h,texture:S,size:new le(v,w)},i.set(o,f),o.addEventListener("dispose",E)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let d=0;for(let b=0;b<l.length;b++)d+=l[b];const m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function xM(n,e,t,i,a){let s=new WeakMap;function r(l){const u=a.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return f}function o(){s=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:o}}const vM={[Lm]:"LINEAR_TONE_MAPPING",[km]:"REINHARD_TONE_MAPPING",[zm]:"CINEON_TONE_MAPPING",[If]:"ACES_FILMIC_TONE_MAPPING",[Im]:"AGX_TONE_MAPPING",[Nm]:"NEUTRAL_TONE_MAPPING",[Dm]:"CUSTOM_TONE_MAPPING"};function _M(n,e,t,i,a,s){const r=new Pn(e,t,{type:n,depthBuffer:a,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null;const l=new gt;l.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new $e([0,2,0,0,2,0],2));const u=new zv({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ft(l,u),f=new jo(-1,1,1,-1,0,1);let d=null,m=null,b=!1,g,p=null,x=[],M=!1;this.setSize=function(v,w){r.setSize(v,w),o!==null&&o.setSize(v,w),c!==null&&c.setSize(v,w);for(let _=0;_<x.length;_++){const S=x[_];S.setSize&&S.setSize(v,w)}},this.setEffects=function(v){x=v,M=x.length>0&&x[0].isRenderPass===!0;const w=r.width,_=r.height;x.length>0&&o===null&&(o=new Pn(w,_,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),c=new Pn(w,_,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));for(let S=0;S<x.length;S++){const y=x[S];y.setSize&&y.setSize(w,_)}},this.begin=function(v,w){if(b||v.toneMapping===ji&&x.length===0)return!1;if(p=w,w!==null){const _=w.width,S=w.height;(r.width!==_||r.height!==S)&&this.setSize(_,S)}return M===!1&&v.setRenderTarget(r),g=v.toneMapping,v.toneMapping=ji,!0},this.hasRenderPass=function(){return M},this.end=function(v,w){v.toneMapping=g,b=!0;let _=r,S=o;for(let y=0;y<x.length;y++){const E=x[y];E.enabled!==!1&&(E.render(v,S,_,w),E.needsSwap!==!1&&(_=S,S=S===o?c:o))}if(d!==v.outputColorSpace||m!==v.toneMapping){d=v.outputColorSpace,m=v.toneMapping,u.defines={},mt.getTransfer(d)===At&&(u.defines.SRGB_TRANSFER="");const y=vM[m];y&&(u.defines[y]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,v.setRenderTarget(p),v.render(h,f),p=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}const wg=new un,cf=new dr(1,1),Sg=new Km,Tg=new Ex,Eg=new ag,lp=[],up=[],hp=new Float32Array(16),fp=new Float32Array(9),dp=new Float32Array(4);function Tr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const a=e*t;let s=lp[a];if(s===void 0&&(s=new Float32Array(a),lp[a]=s),e!==0){i.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(s,o)}return s}function hn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function fn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Kl(n,e){let t=up[e];t===void 0&&(t=new Int32Array(e),up[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function yM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function MM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;n.uniform2fv(this.addr,e),fn(t,e)}}function wM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;n.uniform3fv(this.addr,e),fn(t,e)}}function SM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;n.uniform4fv(this.addr,e),fn(t,e)}}function TM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(hn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,i))return;dp.set(i),n.uniformMatrix2fv(this.addr,!1,dp),fn(t,i)}}function EM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(hn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,i))return;fp.set(i),n.uniformMatrix3fv(this.addr,!1,fp),fn(t,i)}}function AM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(hn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,i))return;hp.set(i),n.uniformMatrix4fv(this.addr,!1,hp),fn(t,i)}}function RM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function CM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;n.uniform2iv(this.addr,e),fn(t,e)}}function PM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;n.uniform3iv(this.addr,e),fn(t,e)}}function LM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;n.uniform4iv(this.addr,e),fn(t,e)}}function kM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function zM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;n.uniform2uiv(this.addr,e),fn(t,e)}}function DM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;n.uniform3uiv(this.addr,e),fn(t,e)}}function IM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;n.uniform4uiv(this.addr,e),fn(t,e)}}function NM(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let s;this.type===n.SAMPLER_2D_SHADOW?(cf.compareFunction=t.isReversedDepthBuffer()?Vf:Hf,s=cf):s=wg,t.setTexture2D(e||s,a)}function FM(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(e||Tg,a)}function UM(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTextureCube(e||Eg,a)}function OM(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(e||Sg,a)}function BM(n){switch(n){case 5126:return yM;case 35664:return MM;case 35665:return wM;case 35666:return SM;case 35674:return TM;case 35675:return EM;case 35676:return AM;case 5124:case 35670:return RM;case 35667:case 35671:return CM;case 35668:case 35672:return PM;case 35669:case 35673:return LM;case 5125:return kM;case 36294:return zM;case 36295:return DM;case 36296:return IM;case 35678:case 36198:case 36298:case 36306:case 35682:return NM;case 35679:case 36299:case 36307:return FM;case 35680:case 36300:case 36308:case 36293:return UM;case 36289:case 36303:case 36311:case 36292:return OM}}function GM(n,e){n.uniform1fv(this.addr,e)}function HM(n,e){const t=Tr(e,this.size,2);n.uniform2fv(this.addr,t)}function VM(n,e){const t=Tr(e,this.size,3);n.uniform3fv(this.addr,t)}function WM(n,e){const t=Tr(e,this.size,4);n.uniform4fv(this.addr,t)}function jM(n,e){const t=Tr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function qM(n,e){const t=Tr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function XM(n,e){const t=Tr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function KM(n,e){n.uniform1iv(this.addr,e)}function JM(n,e){n.uniform2iv(this.addr,e)}function YM(n,e){n.uniform3iv(this.addr,e)}function $M(n,e){n.uniform4iv(this.addr,e)}function ZM(n,e){n.uniform1uiv(this.addr,e)}function QM(n,e){n.uniform2uiv(this.addr,e)}function ew(n,e){n.uniform3uiv(this.addr,e)}function tw(n,e){n.uniform4uiv(this.addr,e)}function nw(n,e,t){const i=this.cache,a=e.length,s=Kl(t,a);hn(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));let r;this.type===n.SAMPLER_2D_SHADOW?r=cf:r=wg;for(let o=0;o!==a;++o)t.setTexture2D(e[o]||r,s[o])}function iw(n,e,t){const i=this.cache,a=e.length,s=Kl(t,a);hn(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));for(let r=0;r!==a;++r)t.setTexture3D(e[r]||Tg,s[r])}function aw(n,e,t){const i=this.cache,a=e.length,s=Kl(t,a);hn(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));for(let r=0;r!==a;++r)t.setTextureCube(e[r]||Eg,s[r])}function sw(n,e,t){const i=this.cache,a=e.length,s=Kl(t,a);hn(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));for(let r=0;r!==a;++r)t.setTexture2DArray(e[r]||Sg,s[r])}function rw(n){switch(n){case 5126:return GM;case 35664:return HM;case 35665:return VM;case 35666:return WM;case 35674:return jM;case 35675:return qM;case 35676:return XM;case 5124:case 35670:return KM;case 35667:case 35671:return JM;case 35668:case 35672:return YM;case 35669:case 35673:return $M;case 5125:return ZM;case 36294:return QM;case 36295:return ew;case 36296:return tw;case 35678:case 36198:case 36298:case 36306:case 35682:return nw;case 35679:case 36299:case 36307:return iw;case 35680:case 36300:case 36308:case 36293:return aw;case 36289:case 36303:case 36311:case 36292:return sw}}class ow{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=BM(t.type)}}class cw{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rw(t.type)}}class lw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const a=this.seq;for(let s=0,r=a.length;s!==r;++s){const o=a[s];o.setValue(e,t[o.id],i)}}}const qu=/(\w+)(\])?(\[|\.)?/g;function pp(n,e){n.seq.push(e),n.map[e.id]=e}function uw(n,e,t){const i=n.name,a=i.length;for(qu.lastIndex=0;;){const s=qu.exec(i),r=qu.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===a){pp(t,l===void 0?new ow(o,n,e):new cw(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new lw(o),pp(t,h)),t=h}}}class el{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=e.getActiveUniform(t,r),c=e.getUniformLocation(t,o.name);uw(o,c,this)}const a=[],s=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(r):s.push(r);a.length>0&&(this.seq=a.concat(s))}setValue(e,t,i,a){const s=this.map[t];s!==void 0&&s.setValue(e,i,a)}setOptional(e,t,i){const a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let s=0,r=t.length;s!==r;++s){const o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,a)}}static seqWithValue(e,t){const i=[];for(let a=0,s=e.length;a!==s;++a){const r=e[a];r.id in t&&i.push(r)}return i}}function mp(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const hw=37297;let fw=0;function dw(n,e){const t=n.split(`
`),i=[],a=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=a;r<s;r++){const o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}const gp=new tt;function pw(n){mt._getMatrix(gp,mt.workingColorSpace,n);const e=`mat3( ${gp.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(n)){case xl:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function bp(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+dw(n.getShaderSource(e),o)}else return s}function mw(n,e){const t=pw(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const gw={[Lm]:"Linear",[km]:"Reinhard",[zm]:"Cineon",[If]:"ACESFilmic",[Im]:"AgX",[Nm]:"Neutral",[Dm]:"Custom"};function bw(n,e){const t=gw[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Dc=new C;function xw(){mt.getLuminanceCoefficients(Dc);const n=Dc.x.toFixed(4),e=Dc.y.toFixed(4),t=Dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function _w(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function yw(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const s=n.getActiveAttrib(e,a),r=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function no(n){return n!==""}function xp(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Mw=/^[ \t]*#include +<([\w\d./]+)>/gm;function lf(n){return n.replace(Mw,Sw)}const ww=new Map;function Sw(n,e){let t=ot[e];if(t===void 0){const i=ww.get(e);if(i!==void 0)t=ot[i],Oe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return lf(t)}const Tw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _p(n){return n.replace(Tw,Ew)}function Ew(n,e,t,i){let a="";for(let s=parseInt(e);s<parseInt(t);s++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function yp(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Aw={[ro]:"SHADOWMAP_TYPE_PCF",[Qr]:"SHADOWMAP_TYPE_VSM"};function Rw(n){return Aw[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Cw={[rs]:"ENVMAP_TYPE_CUBE",[ur]:"ENVMAP_TYPE_CUBE",[Ul]:"ENVMAP_TYPE_CUBE_UV"};function Pw(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Cw[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const Lw={[ur]:"ENVMAP_MODE_REFRACTION"};function kw(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Lw[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const zw={[Pm]:"ENVMAP_BLENDING_MULTIPLY",[Bb]:"ENVMAP_BLENDING_MIX",[Gb]:"ENVMAP_BLENDING_ADD"};function Dw(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":zw[n.combine]||"ENVMAP_BLENDING_NONE"}function Iw(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Nw(n,e,t,i){const a=n.getContext(),s=t.defines;let r=t.vertexShader,o=t.fragmentShader;const c=Rw(t),l=Pw(t),u=kw(t),h=Dw(t),f=Iw(t),d=vw(t),m=_w(s),b=a.createProgram();let g,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(no).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(no).join(`
`),p.length>0&&(p+=`
`)):(g=[yp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),p=[yp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ji?"#define TONE_MAPPING":"",t.toneMapping!==ji?ot.tonemapping_pars_fragment:"",t.toneMapping!==ji?bw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,mw("linearToOutputTexel",t.outputColorSpace),xw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(no).join(`
`)),r=lf(r),r=xp(r,t),r=vp(r,t),o=lf(o),o=xp(o,t),o=vp(o,t),r=_p(r),o=_p(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===r0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===r0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=x+g+r,v=x+p+o,w=mp(a,a.VERTEX_SHADER,M),_=mp(a,a.FRAGMENT_SHADER,v);a.attachShader(b,w),a.attachShader(b,_),t.index0AttributeName!==void 0?a.bindAttribLocation(b,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(b,0,"position"),a.linkProgram(b);function S(k){if(n.debug.checkShaderErrors){const I=a.getProgramInfoLog(b)||"",D=a.getShaderInfoLog(w)||"",z=a.getShaderInfoLog(_)||"",B=I.trim(),q=D.trim(),Z=z.trim();let se=!0,j=!0;if(a.getProgramParameter(b,a.LINK_STATUS)===!1)if(se=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,b,w,_);else{const U=bp(a,w,"vertex"),V=bp(a,_,"fragment");Ke("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(b,a.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+B+`
`+U+`
`+V)}else B!==""?Oe("WebGLProgram: Program Info Log:",B):(q===""||Z==="")&&(j=!1);j&&(k.diagnostics={runnable:se,programLog:B,vertexShader:{log:q,prefix:g},fragmentShader:{log:Z,prefix:p}})}a.deleteShader(w),a.deleteShader(_),y=new el(a,b),E=yw(a,b)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=a.getProgramParameter(b,hw)),R},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fw++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=w,this.fragmentShader=_,this}let Fw=0;class Uw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Ow(e),t.set(e,i)),i}}class Ow{constructor(e){this.id=Fw++,this.code=e,this.usedTimes=0}}function Bw(n){return n===os||n===gl||n===bl}function Gw(n,e,t,i,a,s){const r=new qf,o=new Uw,c=new Set,l=[],u=new Map,h=i.logarithmicDepthBuffer;let f=i.precision;const d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return c.add(y),y===0?"uv":`uv${y}`}function b(y,E,R,k,I,D){const z=k.fog,B=I.geometry,q=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?k.environment:null,Z=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,se=e.get(y.envMap||q,Z),j=se&&se.mapping===Ul?se.image.height:null,U=d[y.type];y.precision!==null&&(f=i.getMaxPrecision(y.precision),f!==y.precision&&Oe("WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const V=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Y=V!==void 0?V.length:0;let te=0;B.morphAttributes.position!==void 0&&(te=1),B.morphAttributes.normal!==void 0&&(te=2),B.morphAttributes.color!==void 0&&(te=3);let xe,Fe,Ze,Q;if(U){const Dt=Gi[U];xe=Dt.vertexShader,Fe=Dt.fragmentShader}else{xe=y.vertexShader,Fe=y.fragmentShader;const Dt=o.getVertexShaderStage(y),St=o.getFragmentShaderStage(y);o.update(y,Dt,St),Ze=Dt.id,Q=St.id}const ne=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),Ie=I.isInstancedMesh===!0,Me=I.isBatchedMesh===!0,De=!!y.map,yt=!!y.matcap,ie=!!se,oe=!!y.aoMap,fe=!!y.lightMap,de=!!y.bumpMap&&y.wireframe===!1,ge=!!y.normalMap,je=!!y.displacementMap,Ge=!!y.emissiveMap,Ve=!!y.metalnessMap,Qe=!!y.roughnessMap,F=y.anisotropy>0,vt=y.clearcoat>0,st=y.dispersion>0,L=y.retroreflectivity>0,T=y.iridescence>0,W=y.sheen>0,J=y.transmission>0,ee=F&&!!y.anisotropyMap,pe=vt&&!!y.clearcoatMap,be=vt&&!!y.clearcoatNormalMap,N=vt&&!!y.clearcoatRoughnessMap,O=T&&!!y.iridescenceMap,re=T&&!!y.iridescenceThicknessMap,Te=W&&!!y.sheenColorMap,he=W&&!!y.sheenRoughnessMap,ve=!!y.specularMap,Be=!!y.specularColorMap,Xe=!!y.specularIntensityMap,it=J&&!!y.transmissionMap,H=J&&!!y.thicknessMap,_e=!!y.gradientMap,ae=!!y.alphaMap,ye=y.alphaTest>0,Ae=!!y.alphaHash,ce=!!y.extensions;let He=ji;y.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(He=n.toneMapping);const Ne={shaderID:U,shaderType:y.type,shaderName:y.name,vertexShader:xe,fragmentShader:Fe,defines:y.defines,customVertexShaderID:Ze,customFragmentShaderID:Q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Me,batchingColor:Me&&I._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&I.instanceColor!==null,instancingMorph:Ie&&I.morphTexture!==null,outputColorSpace:ne===null?n.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:De,matcap:yt,envMap:ie,envMapMode:ie&&se.mapping,envMapCubeUVHeight:j,aoMap:oe,lightMap:fe,bumpMap:de,normalMap:ge,displacementMap:je,emissiveMap:Ge,normalMapObjectSpace:ge&&y.normalMapType===qb,normalMapTangentSpace:ge&&y.normalMapType===tf,packedNormalMap:ge&&y.normalMapType===tf&&Bw(y.normalMap.format),metalnessMap:Ve,roughnessMap:Qe,anisotropy:F,anisotropyMap:ee,clearcoat:vt,clearcoatMap:pe,clearcoatNormalMap:be,clearcoatRoughnessMap:N,dispersion:st,retroreflection:L,iridescence:T,iridescenceMap:O,iridescenceThicknessMap:re,sheen:W,sheenColorMap:Te,sheenRoughnessMap:he,specularMap:ve,specularColorMap:Be,specularIntensityMap:Xe,transmission:J,transmissionMap:it,thicknessMap:H,gradientMap:_e,opaque:y.transparent===!1&&y.blending===oo&&y.alphaToCoverage===!1,alphaMap:ae,alphaTest:ye,alphaHash:Ae,combine:y.combine,mapUv:De&&m(y.map.channel),aoMapUv:oe&&m(y.aoMap.channel),lightMapUv:fe&&m(y.lightMap.channel),bumpMapUv:de&&m(y.bumpMap.channel),normalMapUv:ge&&m(y.normalMap.channel),displacementMapUv:je&&m(y.displacementMap.channel),emissiveMapUv:Ge&&m(y.emissiveMap.channel),metalnessMapUv:Ve&&m(y.metalnessMap.channel),roughnessMapUv:Qe&&m(y.roughnessMap.channel),anisotropyMapUv:ee&&m(y.anisotropyMap.channel),clearcoatMapUv:pe&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:be&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&m(y.clearcoatRoughnessMap.channel),iridescenceMapUv:O&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:re&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:he&&m(y.sheenRoughnessMap.channel),specularMapUv:ve&&m(y.specularMap.channel),specularColorMapUv:Be&&m(y.specularColorMap.channel),specularIntensityMapUv:Xe&&m(y.specularIntensityMap.channel),transmissionMapUv:it&&m(y.transmissionMap.channel),thicknessMapUv:H&&m(y.thicknessMap.channel),alphaMapUv:ae&&m(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ge||F),vertexNormals:!!B.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!B.attributes.uv&&(De||ae),fog:!!z,useFog:y.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||B.attributes.normal===void 0&&ge===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:me,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:te,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:D.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:He,decodeVideoTexture:De&&y.map.isVideoTexture===!0&&mt.getTransfer(y.map.colorSpace)===At,decodeVideoTextureEmissive:Ge&&y.emissiveMap.isVideoTexture===!0&&mt.getTransfer(y.emissiveMap.colorSpace)===At,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===on,flipSided:y.side===Un,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ce&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&y.extensions.multiDraw===!0||Me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function g(y){const E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(const R in y.defines)E.push(R),E.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(p(E,y),x(E,y),E.push(n.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function p(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapCubeUVHeight),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.morphAttributeCount),y.push(E.numSunLights),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numSunLightShadows),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function x(y,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.retroreflection&&r.enable(24),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),E.packedNormalMap&&r.enable(22),E.vertexNormals&&r.enable(23),y.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),E.numLightProbeGrids>0&&r.enable(22),E.hasPositionAttribute&&r.enable(23),y.push(r.mask)}function M(y){const E=d[y.type];let R;if(E){const k=Gi[E];R=Pv.clone(k.uniforms)}else R=y.uniforms;return R}function v(y,E){let R=u.get(E);return R!==void 0?++R.usedTimes:(R=new Nw(n,E,y,a),l.push(R),u.set(E,R)),R}function w(y){if(--y.usedTimes===0){const E=l.indexOf(y);l[E]=l[l.length-1],l.pop(),u.delete(y.cacheKey),y.destroy()}}function _(y){o.remove(y)}function S(){o.dispose()}return{getParameters:b,getProgramCacheKey:g,getUniforms:M,acquireProgram:v,releaseProgram:w,releaseShaderCache:_,programs:l,dispose:S}}function Hw(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function a(r,o,c){n.get(r)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:a,dispose:s}}function Vw(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Mp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function wp(){const n=[];let e=0;const t=[],i=[],a=[];function s(){e=0,t.length=0,i.length=0,a.length=0}function r(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,b,g,p){let x=n[e];return x===void 0?(x={id:f.id,object:f,geometry:d,material:m,materialVariant:r(f),groupOrder:b,renderOrder:f.renderOrder,z:g,group:p},n[e]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=m,x.materialVariant=r(f),x.groupOrder=b,x.renderOrder=f.renderOrder,x.z=g,x.group=p),e++,x}function c(f,d,m,b,g,p,x){x.reversedDepth===!0&&(g=-g);const M=o(f,d,m,b,g,p);m.transmission>0?i.push(M):m.transparent===!0?a.push(M):t.push(M)}function l(f,d,m,b,g,p){const x=o(f,d,m,b,g,p);m.transmission>0?i.unshift(x):m.transparent===!0?a.unshift(x):t.unshift(x)}function u(f,d){t.length>1&&t.sort(f||Vw),i.length>1&&i.sort(d||Mp),a.length>1&&a.sort(d||Mp)}function h(){for(let f=e,d=n.length;f<d;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:a,init:s,push:c,unshift:l,finish:h,sort:u}}function Ww(){let n=new WeakMap;function e(i,a){const s=n.get(i);let r;return s===void 0?(r=new wp,n.set(i,[r])):a>=s.length?(r=new wp,s.push(r)):r=s[a],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function jw(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new ue};break;case"SpotLight":t={position:new C,direction:new C,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":t={color:new ue,position:new C,halfWidth:new C,halfHeight:new C};break}return n[e.id]=t,t}}}function qw(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Xw=0;function Kw(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Jw(n){const e=new jw,t=qw(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new C);const a=new C,s=new ze,r=new ze;function o(l){let u=0,h=0,f=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let d=0,m=0,b=0,g=0,p=0,x=0,M=0,v=0,w=0,_=0,S=0,y=0,E=0,R=0;l.sort(Kw);for(let I=0,D=l.length;I<D;I++){const z=l[I],B=z.color,q=z.intensity,Z=z.distance;let se=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===os?se=z.shadow.map.texture:se=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)u+=B.r*q,h+=B.g*q,f+=B.b*q;else if(z.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(z.sh.coefficients[j],q);R++}else if(z.isSunLight){const j=e.get(z);if(j.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const U=z.shadow,V=t.get(z);V.shadowIntensity=U.intensity,V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),i.sunShadow[m]=V,i.sunShadowMap[m]=se;const Y=U.getViewportCount();for(let te=0;te<Y;te++)i.sunShadowMatrix[b+te]=U.getMatrix(te),i.sunShadowCascade[b+te]=U._cascadeData[te];b+=Y,m++}i.sun[d]=j,d++}else if(z.isDirectionalLight){const j=e.get(z);if(j.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const U=z.shadow,V=t.get(z);V.shadowIntensity=U.intensity,V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize=U.mapSize,i.directionalShadow[g]=V,i.directionalShadowMap[g]=se,i.directionalShadowMatrix[g]=z.shadow.matrix,w++}i.directional[g]=j,g++}else if(z.isSpotLight){const j=e.get(z);j.position.setFromMatrixPosition(z.matrixWorld),j.color.copy(B).multiplyScalar(q),j.distance=Z,j.coneCos=Math.cos(z.angle),j.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),j.decay=z.decay,i.spot[x]=j;const U=z.shadow;if(z.map&&(i.spotLightMap[y]=z.map,y++,U.updateMatrices(z),z.castShadow&&E++),i.spotLightMatrix[x]=U.matrix,z.castShadow){const V=t.get(z);V.shadowIntensity=U.intensity,V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize=U.mapSize,i.spotShadow[x]=V,i.spotShadowMap[x]=se,S++}x++}else if(z.isRectAreaLight){const j=e.get(z);j.color.copy(B).multiplyScalar(q),j.halfWidth.set(z.width*.5,0,0),j.halfHeight.set(0,z.height*.5,0),i.rectArea[M]=j,M++}else if(z.isPointLight){const j=e.get(z);if(j.color.copy(z.color).multiplyScalar(z.intensity),j.distance=z.distance,j.decay=z.decay,z.castShadow){const U=z.shadow,V=t.get(z);V.shadowIntensity=U.intensity,V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize=U.mapSize,V.shadowCameraNear=U.camera.near,V.shadowCameraFar=U.camera.far,i.pointShadow[p]=V,i.pointShadowMap[p]=se,i.pointShadowMatrix[p]=z.shadow.matrix,_++}i.point[p]=j,p++}else if(z.isHemisphereLight){const j=e.get(z);j.skyColor.copy(z.color).multiplyScalar(q),j.groundColor.copy(z.groundColor).multiplyScalar(q),i.hemi[v]=j,v++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const k=i.hash;(k.sunLength!==d||k.directionalLength!==g||k.pointLength!==p||k.spotLength!==x||k.rectAreaLength!==M||k.hemiLength!==v||k.numSunShadows!==m||k.numDirectionalShadows!==w||k.numPointShadows!==_||k.numSpotShadows!==S||k.numSpotMaps!==y||k.numLightProbes!==R)&&(i.sun.length=d,i.directional.length=g,i.spot.length=x,i.rectArea.length=M,i.point.length=p,i.hemi.length=v,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=S,i.spotShadowMap.length=S,i.spotLightMatrix.length=S+y-E,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=R,k.sunLength=d,k.directionalLength=g,k.pointLength=p,k.spotLength=x,k.rectAreaLength=M,k.hemiLength=v,k.numSunShadows=m,k.numDirectionalShadows=w,k.numPointShadows=_,k.numSpotShadows=S,k.numSpotMaps=y,k.numLightProbes=R,i.version=Xw++)}function c(l,u){let h=0,f=0,d=0,m=0,b=0,g=0;const p=u.matrixWorldInverse;for(let x=0,M=l.length;x<M;x++){const v=l[x];if(v.isSunLight){const w=i.sun[h];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(p),h++}else if(v.isDirectionalLight){const w=i.directional[f];w.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(p),f++}else if(v.isSpotLight){const w=i.spot[m];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(p),m++}else if(v.isRectAreaLight){const w=i.rectArea[b];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),r.identity(),s.copy(v.matrixWorld),s.premultiply(p),r.extractRotation(s),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),b++}else if(v.isPointLight){const w=i.point[d];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){const w=i.hemi[g];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:i}}function Sp(n){const e=new Jw(n),t=[],i=[],a=[];function s(f){h.camera=f,t.length=0,i.length=0,a.length=0}function r(f){t.push(f)}function o(f){i.push(f)}function c(f){a.push(f)}function l(){e.setup(t)}function u(f){e.setupView(t,f)}const h={lightsArray:t,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:u,pushLight:r,pushShadow:o,pushLightProbeGrid:c}}function Yw(n){let e=new WeakMap;function t(a,s=0){const r=e.get(a);let o;return r===void 0?(o=new Sp(n),e.set(a,[o])):s>=r.length?(o=new Sp(n),r.push(o)):o=r[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const $w=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zw=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Qw=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],e3=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Tp=new ze,Hr=new C,Xu=new C;function t3(n,e,t){let i=new Vl;const a=new le,s=new le,r=new wt,o=new Dv,c=new Iv,l={},u=t.maxTextureSize,h={[Na]:Un,[Un]:Na,[on]:on},f=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:$w,fragmentShader:Zw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new gt;m.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new ft(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ro;let p=this.type;this.render=function(_,S,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;this.type===Sb&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ro);const E=n.getRenderTarget(),R=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),I=n.state;I.setBlending(ca),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const D=p!==this.type;D&&S.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(B=>B.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,B=_.length;z<B;z++){const q=_[z],Z=q.shadow;if(Z===void 0){Oe("WebGLShadowMap:",q,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;a.copy(Z.mapSize);const se=Z.getFrameExtents();a.multiply(se),s.copy(Z.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(s.x=Math.floor(u/se.x),a.x=s.x*se.x,Z.mapSize.x=s.x),a.y>u&&(s.y=Math.floor(u/se.y),a.y=s.y*se.y,Z.mapSize.y=s.y));const j=n.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=j,Z.map===null||D===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Qr){if(q.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new Pn(a.x,a.y,{format:os,type:Wn,minFilter:en,magFilter:en,generateMipmaps:!1}),Z.map.texture.name=q.name+".shadowMap",Z.map.depthTexture=new dr(a.x,a.y,ci),Z.map.depthTexture.name=q.name+".shadowMapDepth",Z.map.depthTexture.format=ha,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=cn,Z.map.depthTexture.magFilter=cn}else q.isPointLight?(Z.map=new ld(a.x),Z.map.depthTexture=new Jx(a.x,qi)):(Z.map=new Pn(a.x,a.y),Z.map.depthTexture=new dr(a.x,a.y,qi)),Z.map.depthTexture.name=q.name+".shadowMap",Z.map.depthTexture.format=ha,this.type===ro?(Z.map.depthTexture.compareFunction=j?Vf:Hf,Z.map.depthTexture.minFilter=en,Z.map.depthTexture.magFilter=en):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=cn,Z.map.depthTexture.magFilter=cn);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==a.x||Z.map.height!==a.y)&&Z.map.setSize(a.x,a.y);const U=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();q.isPointLight!==!0&&Z.updateMatrices(q,y);for(let V=0;V<U;V++){const Y=Z.getCamera(V);if(q.isPointLight){const te=Z.camera,xe=Z.matrix,Fe=q.distance||te.far;Fe!==te.far&&(te.far=Fe,te.updateProjectionMatrix()),Hr.setFromMatrixPosition(q.matrixWorld),te.position.copy(Hr),Xu.copy(te.position),Xu.add(Qw[V]),te.up.copy(e3[V]),te.lookAt(Xu),te.updateMatrixWorld(),xe.makeTranslation(-Hr.x,-Hr.y,-Hr.z),Tp.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(Tp,te.coordinateSystem,te.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)n.setRenderTarget(Z.map,V),n.clear();else{V===0&&(n.setRenderTarget(Z.map),n.clear());const te=Z.getViewport(V);r.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),I.viewport(r)}i=Z.getFrustum(V),v(S,y,Y,q,this.type)}Z.isPointLightShadow!==!0&&this.type===Qr&&x(Z,y),Z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(E,R,k)};function x(_,S){const y=e.update(b);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null?_.mapPass=new Pn(a.x,a.y,{format:os,type:Wn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),f.uniforms.shadow_pass.value=_.map.depthTexture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(S,null,y,f,b,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(S,null,y,d,b,null)}function M(_,S,y,E){let R=null;const k=y.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(k!==void 0)R=k;else if(R=y.isPointLight===!0?c:o,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){const I=R.uuid,D=S.uuid;let z=l[I];z===void 0&&(z={},l[I]=z);let B=z[D];B===void 0&&(B=R.clone(),z[D]=B,S.addEventListener("dispose",w)),R=B}if(R.visible=S.visible,R.wireframe=S.wireframe,E===Qr?R.side=S.shadowSide!==null?S.shadowSide:S.side:R.side=S.shadowSide!==null?S.shadowSide:h[S.side],R.alphaMap=S.alphaMap,R.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,R.map=S.map,R.clipShadows=S.clipShadows,R.clippingPlanes=S.clippingPlanes,R.clipIntersection=S.clipIntersection,R.displacementMap=S.displacementMap,R.displacementScale=S.displacementScale,R.displacementBias=S.displacementBias,R.wireframeLinewidth=S.wireframeLinewidth,R.linewidth=S.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const I=n.properties.get(R);I.light=y}return R}function v(_,S,y,E,R){if(_.visible===!1)return;if(_.layers.test(S.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&R===Qr)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,_.matrixWorld);const D=e.update(_),z=_.material;if(Array.isArray(z)){const B=D.groups;for(let q=0,Z=B.length;q<Z;q++){const se=B[q],j=z[se.materialIndex];if(j&&j.visible){const U=M(_,j,E,R);_.onBeforeShadow(n,_,S,y,D,U,se),n.renderBufferDirect(y,null,D,U,_,se),_.onAfterShadow(n,_,S,y,D,U,se)}}}else if(z.visible){const B=M(_,z,E,R);_.onBeforeShadow(n,_,S,y,D,B,null),n.renderBufferDirect(y,null,D,B,_,null),_.onAfterShadow(n,_,S,y,D,B,null)}}const I=_.children;for(let D=0,z=I.length;D<z;D++)v(I[D],S,y,E,R)}function w(_){_.target.removeEventListener("dispose",w);for(const y in l){const E=l[y],R=_.target.uuid;R in E&&(E[R].dispose(),delete E[R])}}}function n3(n,e){function t(){let H=!1;const _e=new wt;let ae=null;const ye=new wt(0,0,0,0);return{setMask:function(Ae){ae!==Ae&&!H&&(n.colorMask(Ae,Ae,Ae,Ae),ae=Ae)},setLocked:function(Ae){H=Ae},setClear:function(Ae,ce,He,Ne,Dt){Dt===!0&&(Ae*=Ne,ce*=Ne,He*=Ne),_e.set(Ae,ce,He,Ne),ye.equals(_e)===!1&&(n.clearColor(Ae,ce,He,Ne),ye.copy(_e))},reset:function(){H=!1,ae=null,ye.set(-1,0,0,0)}}}function i(){let H=!1,_e=!1,ae=null,ye=null,Ae=null;return{setReversed:function(ce){if(_e!==ce){const He=e.get("EXT_clip_control");ce?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),_e=ce;const Ne=Ae;Ae=null,this.setClear(Ne)}},getReversed:function(){return _e},setTest:function(ce){ce?ne(n.DEPTH_TEST):me(n.DEPTH_TEST)},setMask:function(ce){ae!==ce&&!H&&(n.depthMask(ce),ae=ce)},setFunc:function(ce){if(_e&&(ce=ax[ce]),ye!==ce){switch(ce){case bh:n.depthFunc(n.NEVER);break;case xh:n.depthFunc(n.ALWAYS);break;case vh:n.depthFunc(n.LESS);break;case Eo:n.depthFunc(n.LEQUAL);break;case _h:n.depthFunc(n.EQUAL);break;case yh:n.depthFunc(n.GEQUAL);break;case Mh:n.depthFunc(n.GREATER);break;case wh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ye=ce}},setLocked:function(ce){H=ce},setClear:function(ce){Ae!==ce&&(Ae=ce,_e&&(ce=1-ce),n.clearDepth(ce))},reset:function(){H=!1,ae=null,ye=null,Ae=null,_e=!1}}}function a(){let H=!1,_e=null,ae=null,ye=null,Ae=null,ce=null,He=null,Ne=null,Dt=null;return{setTest:function(St){H||(St?ne(n.STENCIL_TEST):me(n.STENCIL_TEST))},setMask:function(St){_e!==St&&!H&&(n.stencilMask(St),_e=St)},setFunc:function(St,xi,Ni){(ae!==St||ye!==xi||Ae!==Ni)&&(n.stencilFunc(St,xi,Ni),ae=St,ye=xi,Ae=Ni)},setOp:function(St,xi,Ni){(ce!==St||He!==xi||Ne!==Ni)&&(n.stencilOp(St,xi,Ni),ce=St,He=xi,Ne=Ni)},setLocked:function(St){H=St},setClear:function(St){Dt!==St&&(n.clearStencil(St),Dt=St)},reset:function(){H=!1,_e=null,ae=null,ye=null,Ae=null,ce=null,He=null,Ne=null,Dt=null}}}const s=new t,r=new i,o=new a,c=new WeakMap,l=new WeakMap;let u={},h={},f={},d=new WeakMap,m=[],b=null,g=!1,p=null,x=null,M=null,v=null,w=null,_=null,S=null,y=new ue(0,0,0),E=0,R=!1,k=null,I=null,D=null,z=null,B=null;const q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,se=0;const j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(j)[1]),Z=se>=1):j.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Z=se>=2);let U=null,V={};const Y=n.getParameter(n.SCISSOR_BOX),te=n.getParameter(n.VIEWPORT),xe=new wt().fromArray(Y),Fe=new wt().fromArray(te);function Ze(H,_e,ae,ye){const Ae=new Uint8Array(4),ce=n.createTexture();n.bindTexture(H,ce),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let He=0;He<ae;He++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(_e,0,n.RGBA,1,1,ye,0,n.RGBA,n.UNSIGNED_BYTE,Ae):n.texImage2D(_e+He,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ae);return ce}const Q={};Q[n.TEXTURE_2D]=Ze(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=Ze(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=Ze(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=Ze(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ne(n.DEPTH_TEST),r.setFunc(Eo),de(!1),ge(Zd),ne(n.CULL_FACE),oe(ca);function ne(H){u[H]!==!0&&(n.enable(H),u[H]=!0)}function me(H){u[H]!==!1&&(n.disable(H),u[H]=!1)}function Ie(H,_e){return f[H]!==_e?(n.bindFramebuffer(H,_e),f[H]=_e,H===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=_e),H===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=_e),!0):!1}function Me(H,_e){let ae=m,ye=!1;if(H){ae=d.get(_e),ae===void 0&&(ae=[],d.set(_e,ae));const Ae=H.textures;if(ae.length!==Ae.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let ce=0,He=Ae.length;ce<He;ce++)ae[ce]=n.COLOR_ATTACHMENT0+ce;ae.length=Ae.length,ye=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,ye=!0);ye&&n.drawBuffers(ae)}function De(H){return b!==H?(n.useProgram(H),b=H,!0):!1}const yt={[Xs]:n.FUNC_ADD,[Tb]:n.FUNC_SUBTRACT,[Eb]:n.FUNC_REVERSE_SUBTRACT};yt[Ab]=n.MIN,yt[Rm]=n.MAX;const ie={[Rb]:n.ZERO,[pl]:n.ONE,[Cb]:n.SRC_COLOR,[Cm]:n.SRC_ALPHA,[Ib]:n.SRC_ALPHA_SATURATE,[zb]:n.DST_COLOR,[Lb]:n.DST_ALPHA,[Pb]:n.ONE_MINUS_SRC_COLOR,[Df]:n.ONE_MINUS_SRC_ALPHA,[Db]:n.ONE_MINUS_DST_COLOR,[kb]:n.ONE_MINUS_DST_ALPHA,[Nb]:n.CONSTANT_COLOR,[Fb]:n.ONE_MINUS_CONSTANT_COLOR,[Ub]:n.CONSTANT_ALPHA,[Ob]:n.ONE_MINUS_CONSTANT_ALPHA};function oe(H,_e,ae,ye,Ae,ce,He,Ne,Dt,St){if(H===ca){g===!0&&(me(n.BLEND),g=!1);return}if(g===!1&&(ne(n.BLEND),g=!0),H!==zf){if(H!==p||St!==R){if((x!==Xs||w!==Xs)&&(n.blendEquation(n.FUNC_ADD),x=Xs,w=Xs),St)switch(H){case oo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gh:n.blendFunc(n.ONE,n.ONE);break;case Qd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case e0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ke("WebGLState: Invalid blending: ",H);break}else switch(H){case oo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Qd:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case e0:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",H);break}M=null,v=null,_=null,S=null,y.set(0,0,0),E=0,p=H,R=St}return}Ae=Ae||_e,ce=ce||ae,He=He||ye,(_e!==x||Ae!==w)&&(n.blendEquationSeparate(yt[_e],yt[Ae]),x=_e,w=Ae),(ae!==M||ye!==v||ce!==_||He!==S)&&(n.blendFuncSeparate(ie[ae],ie[ye],ie[ce],ie[He]),M=ae,v=ye,_=ce,S=He),(Ne.equals(y)===!1||Dt!==E)&&(n.blendColor(Ne.r,Ne.g,Ne.b,Dt),y.copy(Ne),E=Dt),p=H,R=!1}function fe(H,_e){H.side===on?me(n.CULL_FACE):ne(n.CULL_FACE);let ae=H.side===Un;_e&&(ae=!ae),de(ae),H.blending===oo&&H.transparent===!1?oe(ca):oe(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),r.setFunc(H.depthFunc),r.setTest(H.depthTest),r.setMask(H.depthWrite),s.setMask(H.colorWrite);const ye=H.stencilWrite;o.setTest(ye),ye&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ge(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):me(n.SAMPLE_ALPHA_TO_COVERAGE)}function de(H){k!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),k=H)}function ge(H){H!==Mb?(ne(n.CULL_FACE),H!==I&&(H===Zd?n.cullFace(n.BACK):H===wb?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):me(n.CULL_FACE),I=H}function je(H){H!==D&&(Z&&n.lineWidth(H),D=H)}function Ge(H,_e,ae){H?(ne(n.POLYGON_OFFSET_FILL),(z!==_e||B!==ae)&&(z=_e,B=ae,r.getReversed()&&(_e=-_e),n.polygonOffset(_e,ae))):me(n.POLYGON_OFFSET_FILL)}function Ve(H){H?ne(n.SCISSOR_TEST):me(n.SCISSOR_TEST)}function Qe(H){H===void 0&&(H=n.TEXTURE0+q-1),U!==H&&(n.activeTexture(H),U=H)}function F(H,_e,ae){ae===void 0&&(U===null?ae=n.TEXTURE0+q-1:ae=U);let ye=V[ae];ye===void 0&&(ye={type:void 0,texture:void 0},V[ae]=ye),(ye.type!==H||ye.texture!==_e)&&(U!==ae&&(n.activeTexture(ae),U=ae),n.bindTexture(H,_e||Q[H]),ye.type=H,ye.texture=_e)}function vt(){const H=V[U];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function st(){try{n.compressedTexImage2D(...arguments)}catch(H){Ke("WebGLState:",H)}}function L(){try{n.compressedTexImage3D(...arguments)}catch(H){Ke("WebGLState:",H)}}function T(){try{n.texSubImage2D(...arguments)}catch(H){Ke("WebGLState:",H)}}function W(){try{n.texSubImage3D(...arguments)}catch(H){Ke("WebGLState:",H)}}function J(){try{n.compressedTexSubImage2D(...arguments)}catch(H){Ke("WebGLState:",H)}}function ee(){try{n.compressedTexSubImage3D(...arguments)}catch(H){Ke("WebGLState:",H)}}function pe(){try{n.texStorage2D(...arguments)}catch(H){Ke("WebGLState:",H)}}function be(){try{n.texStorage3D(...arguments)}catch(H){Ke("WebGLState:",H)}}function N(){try{n.texImage2D(...arguments)}catch(H){Ke("WebGLState:",H)}}function O(){try{n.texImage3D(...arguments)}catch(H){Ke("WebGLState:",H)}}function re(H){return h[H]!==void 0?h[H]:n.getParameter(H)}function Te(H,_e){h[H]!==_e&&(n.pixelStorei(H,_e),h[H]=_e)}function he(H){xe.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),xe.copy(H))}function ve(H){Fe.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),Fe.copy(H))}function Be(H,_e){let ae=l.get(_e);ae===void 0&&(ae=new WeakMap,l.set(_e,ae));let ye=ae.get(H);ye===void 0&&(ye=n.getUniformBlockIndex(_e,H.name),ae.set(H,ye))}function Xe(H,_e){const ye=l.get(_e).get(H);c.get(_e)!==ye&&(n.uniformBlockBinding(_e,ye,H.__bindingPointIndex),c.set(_e,ye))}function it(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},U=null,V={},f={},d=new WeakMap,m=[],b=null,g=!1,p=null,x=null,M=null,v=null,w=null,_=null,S=null,y=new ue(0,0,0),E=0,R=!1,k=null,I=null,D=null,z=null,B=null,xe.set(0,0,n.canvas.width,n.canvas.height),Fe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:ne,disable:me,bindFramebuffer:Ie,drawBuffers:Me,useProgram:De,setBlending:oe,setMaterial:fe,setFlipSided:de,setCullFace:ge,setLineWidth:je,setPolygonOffset:Ge,setScissorTest:Ve,activeTexture:Qe,bindTexture:F,unbindTexture:vt,compressedTexImage2D:st,compressedTexImage3D:L,texImage2D:N,texImage3D:O,pixelStorei:Te,getParameter:re,updateUBOMapping:Be,uniformBlockBinding:Xe,texStorage2D:pe,texStorage3D:be,texSubImage2D:T,texSubImage3D:W,compressedTexSubImage2D:J,compressedTexSubImage3D:ee,scissor:he,viewport:ve,reset:it}}function i3(n,e,t,i,a,s,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new le,u=new WeakMap,h=new Set;let f;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(L,T){return m?new OffscreenCanvas(L,T):ko("canvas")}function g(L,T,W){let J=1;const ee=st(L);if((ee.width>W||ee.height>W)&&(J=W/Math.max(ee.width,ee.height)),J<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const pe=Math.floor(J*ee.width),be=Math.floor(J*ee.height);f===void 0&&(f=b(pe,be));const N=T?b(pe,be):f;return N.width=pe,N.height=be,N.getContext("2d").drawImage(L,0,0,pe,be),Oe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+pe+"x"+be+")."),N}else return"data"in L&&Oe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),L;return L}function p(L){return L.generateMipmaps}function x(L){n.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(L,T,W,J,ee,pe=!1){if(L!==null){if(n[L]!==void 0)return n[L];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let be;J&&(be=e.get("EXT_texture_norm16"),be||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let N=T;if(T===n.RED&&(W===n.FLOAT&&(N=n.R32F),W===n.HALF_FLOAT&&(N=n.R16F),W===n.UNSIGNED_BYTE&&(N=n.R8),W===n.UNSIGNED_SHORT&&be&&(N=be.R16_EXT),W===n.SHORT&&be&&(N=be.R16_SNORM_EXT)),T===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(N=n.R8UI),W===n.UNSIGNED_SHORT&&(N=n.R16UI),W===n.UNSIGNED_INT&&(N=n.R32UI),W===n.BYTE&&(N=n.R8I),W===n.SHORT&&(N=n.R16I),W===n.INT&&(N=n.R32I)),T===n.RG&&(W===n.FLOAT&&(N=n.RG32F),W===n.HALF_FLOAT&&(N=n.RG16F),W===n.UNSIGNED_BYTE&&(N=n.RG8),W===n.UNSIGNED_SHORT&&be&&(N=be.RG16_EXT),W===n.SHORT&&be&&(N=be.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(N=n.RG8UI),W===n.UNSIGNED_SHORT&&(N=n.RG16UI),W===n.UNSIGNED_INT&&(N=n.RG32UI),W===n.BYTE&&(N=n.RG8I),W===n.SHORT&&(N=n.RG16I),W===n.INT&&(N=n.RG32I)),T===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(N=n.RGB8UI),W===n.UNSIGNED_SHORT&&(N=n.RGB16UI),W===n.UNSIGNED_INT&&(N=n.RGB32UI),W===n.BYTE&&(N=n.RGB8I),W===n.SHORT&&(N=n.RGB16I),W===n.INT&&(N=n.RGB32I)),T===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(N=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(N=n.RGBA16UI),W===n.UNSIGNED_INT&&(N=n.RGBA32UI),W===n.BYTE&&(N=n.RGBA8I),W===n.SHORT&&(N=n.RGBA16I),W===n.INT&&(N=n.RGBA32I)),T===n.RGB&&(W===n.UNSIGNED_SHORT&&be&&(N=be.RGB16_EXT),W===n.SHORT&&be&&(N=be.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(N=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(N=n.R11F_G11F_B10F)),T===n.RGBA){const O=pe?xl:mt.getTransfer(ee);W===n.FLOAT&&(N=n.RGBA32F),W===n.HALF_FLOAT&&(N=n.RGBA16F),W===n.UNSIGNED_BYTE&&(N=O===At?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&be&&(N=be.RGBA16_EXT),W===n.SHORT&&be&&(N=be.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(N=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(N=n.RGB5_A1)}return(N===n.R16F||N===n.R32F||N===n.RG16F||N===n.RG32F||N===n.RGBA16F||N===n.RGBA32F)&&e.get("EXT_color_buffer_float"),N}function w(L,T){let W;return L?T===null||T===qi||T===Ro?W=n.DEPTH24_STENCIL8:T===ci?W=n.DEPTH32F_STENCIL8:T===Ao&&(W=n.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===qi||T===Ro?W=n.DEPTH_COMPONENT24:T===ci?W=n.DEPTH_COMPONENT32F:T===Ao&&(W=n.DEPTH_COMPONENT16),W}function _(L,T){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==cn&&L.minFilter!==en?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function S(L){const T=L.target;T.removeEventListener("dispose",S),E(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&h.delete(T)}function y(L){const T=L.target;T.removeEventListener("dispose",y),k(T)}function E(L){const T=i.get(L);if(T.__webglInit===void 0)return;const W=L.source,J=d.get(W);if(J){const ee=J[T.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&R(L),Object.keys(J).length===0&&d.delete(W)}i.remove(L)}function R(L){const T=i.get(L);n.deleteTexture(T.__webglTexture);const W=L.source,J=d.get(W);delete J[T.__cacheKey],r.memory.textures--}function k(L){const T=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(T.__webglFramebuffer[J]))for(let ee=0;ee<T.__webglFramebuffer[J].length;ee++)n.deleteFramebuffer(T.__webglFramebuffer[J][ee]);else n.deleteFramebuffer(T.__webglFramebuffer[J]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[J])}else{if(Array.isArray(T.__webglFramebuffer))for(let J=0;J<T.__webglFramebuffer.length;J++)n.deleteFramebuffer(T.__webglFramebuffer[J]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let J=0;J<T.__webglColorRenderbuffer.length;J++)T.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[J]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const W=L.textures;for(let J=0,ee=W.length;J<ee;J++){const pe=i.get(W[J]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),r.memory.textures--),i.remove(W[J])}i.remove(L)}let I=0;function D(){I=0}function z(){return I}function B(L){I=L}function q(){const L=I;return L>=a.maxTextures&&Oe("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+a.maxTextures),I+=1,L}function Z(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function se(L,T){const W=i.get(L);if(L.isVideoTexture&&F(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&W.__version!==L.version){const J=L.image;if(J===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{me(W,L,T);return}}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+T)}function j(L,T){const W=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){me(W,L,T);return}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+T)}function U(L,T){const W=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){me(W,L,T);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+T)}function V(L,T){const W=i.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&W.__version!==L.version){Ie(W,L,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+T)}const Y={[hr]:n.REPEAT,[Vi]:n.CLAMP_TO_EDGE,[ml]:n.MIRRORED_REPEAT},te={[cn]:n.NEAREST,[Um]:n.NEAREST_MIPMAP_NEAREST,[eo]:n.NEAREST_MIPMAP_LINEAR,[en]:n.LINEAR,[Kc]:n.LINEAR_MIPMAP_NEAREST,[oi]:n.LINEAR_MIPMAP_LINEAR},xe={[Kb]:n.NEVER,[Qb]:n.ALWAYS,[Jb]:n.LESS,[Hf]:n.LEQUAL,[Yb]:n.EQUAL,[Vf]:n.GEQUAL,[$b]:n.GREATER,[Zb]:n.NOTEQUAL};function Fe(L,T){if(T.type===ci&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===en||T.magFilter===Kc||T.magFilter===eo||T.magFilter===oi||T.minFilter===en||T.minFilter===Kc||T.minFilter===eo||T.minFilter===oi)&&Oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,Y[T.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Y[T.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Y[T.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,te[T.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,te[T.minFilter]),T.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,xe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===cn||T.minFilter!==eo&&T.minFilter!==oi||T.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,a.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ze(L,T){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",S));const J=T.source;let ee=d.get(J);ee===void 0&&(ee={},d.set(J,ee));const pe=Z(T);if(pe!==L.__cacheKey){ee[pe]===void 0&&(ee[pe]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,W=!0),ee[pe].usedTimes++;const be=ee[L.__cacheKey];be!==void 0&&(ee[L.__cacheKey].usedTimes--,be.usedTimes===0&&R(T)),L.__cacheKey=pe,L.__webglTexture=ee[pe].texture}return W}function Q(L,T,W){return Math.floor(Math.floor(L/W)/T)}function ne(L,T,W,J){const pe=L.updateRanges;if(pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,W,J,T.data);else{pe.sort((Te,he)=>Te.start-he.start);let be=0;for(let Te=1;Te<pe.length;Te++){const he=pe[be],ve=pe[Te],Be=he.start+he.count,Xe=Q(ve.start,T.width,4),it=Q(he.start,T.width,4);ve.start<=Be+1&&Xe===it&&Q(ve.start+ve.count-1,T.width,4)===Xe?he.count=Math.max(he.count,ve.start+ve.count-he.start):(++be,pe[be]=ve)}pe.length=be+1;const N=t.getParameter(n.UNPACK_ROW_LENGTH),O=t.getParameter(n.UNPACK_SKIP_PIXELS),re=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Te=0,he=pe.length;Te<he;Te++){const ve=pe[Te],Be=Math.floor(ve.start/4),Xe=Math.ceil(ve.count/4),it=Be%T.width,H=Math.floor(Be/T.width),_e=Xe,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,it),t.pixelStorei(n.UNPACK_SKIP_ROWS,H),t.texSubImage2D(n.TEXTURE_2D,0,it,H,_e,ae,W,J,T.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,N),t.pixelStorei(n.UNPACK_SKIP_PIXELS,O),t.pixelStorei(n.UNPACK_SKIP_ROWS,re)}}function me(L,T,W){let J=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(J=n.TEXTURE_3D);const ee=Ze(L,T),pe=T.source;t.bindTexture(J,L.__webglTexture,n.TEXTURE0+W);const be=i.get(pe);if(pe.version!==be.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const ae=mt.getPrimaries(mt.workingColorSpace),ye=T.colorSpace===Pa?null:mt.getPrimaries(T.colorSpace),Ae=T.colorSpace===Pa||ae===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let O=g(T.image,!1,a.maxTextureSize);O=vt(T,O);const re=s.convert(T.format,T.colorSpace),Te=s.convert(T.type);let he=v(T.internalFormat,re,Te,T.normalized,T.colorSpace,T.isVideoTexture);Fe(J,T);let ve;const Be=T.mipmaps,Xe=T.isVideoTexture!==!0,it=be.__version===void 0||ee===!0,H=pe.dataReady,_e=_(T,O);if(T.isDepthTexture)he=w(T.format===Qa,T.type),it&&(Xe?t.texStorage2D(n.TEXTURE_2D,1,he,O.width,O.height):t.texImage2D(n.TEXTURE_2D,0,he,O.width,O.height,0,re,Te,null));else if(T.isDataTexture)if(Be.length>0){Xe&&it&&t.texStorage2D(n.TEXTURE_2D,_e,he,Be[0].width,Be[0].height);for(let ae=0,ye=Be.length;ae<ye;ae++)ve=Be[ae],Xe?H&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,ve.width,ve.height,re,Te,ve.data):t.texImage2D(n.TEXTURE_2D,ae,he,ve.width,ve.height,0,re,Te,ve.data);T.generateMipmaps=!1}else Xe?(it&&t.texStorage2D(n.TEXTURE_2D,_e,he,O.width,O.height),H&&ne(T,O,re,Te)):t.texImage2D(n.TEXTURE_2D,0,he,O.width,O.height,0,re,Te,O.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Xe&&it&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,he,Be[0].width,Be[0].height,O.depth);for(let ae=0,ye=Be.length;ae<ye;ae++)if(ve=Be[ae],T.format!==li)if(re!==null)if(Xe){if(H)if(T.layerUpdates.size>0){const Ae=ip(ve.width,ve.height,T.format,T.type);for(const ce of T.layerUpdates){const He=ve.data.subarray(ce*Ae/ve.data.BYTES_PER_ELEMENT,(ce+1)*Ae/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,ce,ve.width,ve.height,1,re,He)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,ve.width,ve.height,O.depth,re,ve.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,he,ve.width,ve.height,O.depth,0,ve.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?H&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,ve.width,ve.height,O.depth,re,Te,ve.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,he,ve.width,ve.height,O.depth,0,re,Te,ve.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Xe&&it&&t.texStorage2D(n.TEXTURE_2D,_e,he,Be[0].width,Be[0].height);for(let ae=0,ye=Be.length;ae<ye;ae++)ve=Be[ae],T.format!==li?re!==null?Xe?H&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,ve.width,ve.height,re,ve.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,he,ve.width,ve.height,0,ve.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?H&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,ve.width,ve.height,re,Te,ve.data):t.texImage2D(n.TEXTURE_2D,ae,he,ve.width,ve.height,0,re,Te,ve.data)}else if(T.isDataArrayTexture)if(Xe){if(it&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,he,O.width,O.height,O.depth),H)if(T.layerUpdates.size>0){const ae=ip(O.width,O.height,T.format,T.type);for(const ye of T.layerUpdates){const Ae=O.data.subarray(ye*ae/O.data.BYTES_PER_ELEMENT,(ye+1)*ae/O.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ye,O.width,O.height,1,re,Te,Ae)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,re,Te,O.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,he,O.width,O.height,O.depth,0,re,Te,O.data);else if(T.isData3DTexture)Xe?(it&&t.texStorage3D(n.TEXTURE_3D,_e,he,O.width,O.height,O.depth),H&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,re,Te,O.data)):t.texImage3D(n.TEXTURE_3D,0,he,O.width,O.height,O.depth,0,re,Te,O.data);else if(T.isFramebufferTexture){if(it)if(Xe)t.texStorage2D(n.TEXTURE_2D,_e,he,O.width,O.height);else{let ae=O.width,ye=O.height;for(let Ae=0;Ae<_e;Ae++)t.texImage2D(n.TEXTURE_2D,Ae,he,ae,ye,0,re,Te,null),ae>>=1,ye>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const ae=n.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),O.parentNode!==ae){ae.appendChild(O),h.add(T),ae.onpaint=ye=>{const Ae=ye.changedElements;for(const ce of h)Ae.includes(ce.image)&&(ce.needsUpdate=!0)},ae.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,O);else{const Ae=n.RGBA,ce=n.RGBA,He=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ae,ce,He,O)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Be.length>0){if(Xe&&it){const ae=st(Be[0]);t.texStorage2D(n.TEXTURE_2D,_e,he,ae.width,ae.height)}for(let ae=0,ye=Be.length;ae<ye;ae++)ve=Be[ae],Xe?H&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,re,Te,ve):t.texImage2D(n.TEXTURE_2D,ae,he,re,Te,ve);T.generateMipmaps=!1}else if(Xe){if(it){const ae=st(O);t.texStorage2D(n.TEXTURE_2D,_e,he,ae.width,ae.height)}H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re,Te,O)}else t.texImage2D(n.TEXTURE_2D,0,he,re,Te,O);p(T)&&x(J),be.__version=pe.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Ie(L,T,W){if(T.image.length!==6)return;const J=Ze(L,T),ee=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+W);const pe=i.get(ee);if(ee.version!==pe.__version||J===!0){t.activeTexture(n.TEXTURE0+W);const be=mt.getPrimaries(mt.workingColorSpace),N=T.colorSpace===Pa?null:mt.getPrimaries(T.colorSpace),O=T.colorSpace===Pa||be===N?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,O);const re=T.isCompressedTexture||T.image[0].isCompressedTexture,Te=T.image[0]&&T.image[0].isDataTexture,he=[];for(let ce=0;ce<6;ce++)!re&&!Te?he[ce]=g(T.image[ce],!0,a.maxCubemapSize):he[ce]=Te?T.image[ce].image:T.image[ce],he[ce]=vt(T,he[ce]);const ve=he[0],Be=s.convert(T.format,T.colorSpace),Xe=s.convert(T.type),it=v(T.internalFormat,Be,Xe,T.normalized,T.colorSpace),H=T.isVideoTexture!==!0,_e=pe.__version===void 0||J===!0,ae=ee.dataReady;let ye=_(T,ve);Fe(n.TEXTURE_CUBE_MAP,T);let Ae;if(re){H&&_e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,it,ve.width,ve.height);for(let ce=0;ce<6;ce++){Ae=he[ce].mipmaps;for(let He=0;He<Ae.length;He++){const Ne=Ae[He];T.format!==li?Be!==null?H?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He,0,0,Ne.width,Ne.height,Be,Ne.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He,it,Ne.width,Ne.height,0,Ne.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He,0,0,Ne.width,Ne.height,Be,Xe,Ne.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He,it,Ne.width,Ne.height,0,Be,Xe,Ne.data)}}}else{if(Ae=T.mipmaps,H&&_e){Ae.length>0&&ye++;const ce=st(he[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,it,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(Te){H?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,he[ce].width,he[ce].height,Be,Xe,he[ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,it,he[ce].width,he[ce].height,0,Be,Xe,he[ce].data);for(let He=0;He<Ae.length;He++){const Dt=Ae[He].image[ce].image;H?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He+1,0,0,Dt.width,Dt.height,Be,Xe,Dt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He+1,it,Dt.width,Dt.height,0,Be,Xe,Dt.data)}}else{H?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Be,Xe,he[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,it,Be,Xe,he[ce]);for(let He=0;He<Ae.length;He++){const Ne=Ae[He];H?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He+1,0,0,Be,Xe,Ne.image[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He+1,it,Be,Xe,Ne.image[ce])}}}p(T)&&x(n.TEXTURE_CUBE_MAP),pe.__version=ee.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Me(L,T,W,J,ee,pe){const be=s.convert(W.format,W.colorSpace),N=s.convert(W.type),O=v(W.internalFormat,be,N,W.normalized,W.colorSpace),re=i.get(T),Te=i.get(W);if(Te.__renderTarget=T,!re.__hasExternalTextures){const he=Math.max(1,T.width>>pe),ve=Math.max(1,T.height>>pe);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,pe,O,he,ve,T.depth,0,be,N,null):t.texImage2D(ee,pe,O,he,ve,0,be,N,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),Qe(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,ee,Te.__webglTexture,0,Ve(T)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,ee,Te.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function De(L,T,W){if(n.bindRenderbuffer(n.RENDERBUFFER,L),T.depthBuffer){const J=T.depthTexture,ee=J&&J.isDepthTexture?J.type:null,pe=w(T.stencilBuffer,ee),be=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Qe(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ve(T),pe,T.width,T.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve(T),pe,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,pe,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,be,n.RENDERBUFFER,L)}else{const J=T.textures;for(let ee=0;ee<J.length;ee++){const pe=J[ee],be=s.convert(pe.format,pe.colorSpace),N=s.convert(pe.type),O=v(pe.internalFormat,be,N,pe.normalized,pe.colorSpace);Qe(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ve(T),O,T.width,T.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve(T),O,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,O,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function yt(L,T,W){const J=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ee=i.get(T.depthTexture);if(ee.__renderTarget=T,(!ee.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),J){if(ee.__webglInit===void 0&&(ee.__webglInit=!0,T.depthTexture.addEventListener("dispose",S)),ee.__webglTexture===void 0){ee.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),Fe(n.TEXTURE_CUBE_MAP,T.depthTexture);const re=s.convert(T.depthTexture.format),Te=s.convert(T.depthTexture.type);let he;T.depthTexture.format===ha?he=n.DEPTH_COMPONENT24:T.depthTexture.format===Qa&&(he=n.DEPTH24_STENCIL8);for(let ve=0;ve<6;ve++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,he,T.width,T.height,0,re,Te,null)}}else se(T.depthTexture,0);const pe=ee.__webglTexture,be=Ve(T),N=J?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,O=T.depthTexture.format===Qa?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===ha)Qe(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,O,N,pe,0,be):n.framebufferTexture2D(n.FRAMEBUFFER,O,N,pe,0);else if(T.depthTexture.format===Qa)Qe(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,O,N,pe,0,be):n.framebufferTexture2D(n.FRAMEBUFFER,O,N,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(L){const T=i.get(L),W=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const J=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),J){const ee=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,J.removeEventListener("dispose",ee)};J.addEventListener("dispose",ee),T.__depthDisposeCallback=ee}T.__boundDepthTexture=J}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let J=0;J<6;J++)yt(T.__webglFramebuffer[J],L,J);else{const J=L.texture.mipmaps;J&&J.length>0?yt(T.__webglFramebuffer[0],L,0):yt(T.__webglFramebuffer,L,0)}else if(W){T.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[J]),T.__webglDepthbuffer[J]===void 0)T.__webglDepthbuffer[J]=n.createRenderbuffer(),De(T.__webglDepthbuffer[J],L,!1);else{const ee=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=T.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,pe)}}else{const J=L.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),De(T.__webglDepthbuffer,L,!1);else{const ee=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,pe)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(L,T,W){const J=i.get(L);T!==void 0&&Me(J.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&ie(L)}function fe(L){const T=L.texture,W=i.get(L),J=i.get(T);L.addEventListener("dispose",y);const ee=L.textures,pe=L.isWebGLCubeRenderTarget===!0,be=ee.length>1;if(be||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=T.version,r.memory.textures++),pe){W.__webglFramebuffer=[];for(let N=0;N<6;N++)if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer[N]=[];for(let O=0;O<T.mipmaps.length;O++)W.__webglFramebuffer[N][O]=n.createFramebuffer()}else W.__webglFramebuffer[N]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer=[];for(let N=0;N<T.mipmaps.length;N++)W.__webglFramebuffer[N]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(be)for(let N=0,O=ee.length;N<O;N++){const re=i.get(ee[N]);re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture(),r.memory.textures++)}if(L.samples>0&&Qe(L)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let N=0;N<ee.length;N++){const O=ee[N];W.__webglColorRenderbuffer[N]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[N]);const re=s.convert(O.format,O.colorSpace),Te=s.convert(O.type),he=v(O.internalFormat,re,Te,O.normalized,O.colorSpace,L.isXRRenderTarget===!0),ve=Ve(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,ve,he,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+N,n.RENDERBUFFER,W.__webglColorRenderbuffer[N])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),De(W.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Fe(n.TEXTURE_CUBE_MAP,T);for(let N=0;N<6;N++)if(T.mipmaps&&T.mipmaps.length>0)for(let O=0;O<T.mipmaps.length;O++)Me(W.__webglFramebuffer[N][O],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+N,O);else Me(W.__webglFramebuffer[N],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+N,0);p(T)&&x(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let N=0,O=ee.length;N<O;N++){const re=ee[N],Te=i.get(re);let he=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(he=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,Te.__webglTexture),Fe(he,re),Me(W.__webglFramebuffer,L,re,n.COLOR_ATTACHMENT0+N,he,0),p(re)&&x(he)}t.unbindTexture()}else{let N=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(N=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(N,J.__webglTexture),Fe(N,T),T.mipmaps&&T.mipmaps.length>0)for(let O=0;O<T.mipmaps.length;O++)Me(W.__webglFramebuffer[O],L,T,n.COLOR_ATTACHMENT0,N,O);else Me(W.__webglFramebuffer,L,T,n.COLOR_ATTACHMENT0,N,0);p(T)&&x(N),t.unbindTexture()}L.depthBuffer&&ie(L)}function de(L){const T=L.textures;for(let W=0,J=T.length;W<J;W++){const ee=T[W];if(p(ee)){const pe=M(L),be=i.get(ee).__webglTexture;t.bindTexture(pe,be),x(pe),t.unbindTexture()}}}const ge=[],je=[];function Ge(L){if(L.samples>0){if(Qe(L)===!1){const T=L.textures,W=L.width,J=L.height;let ee=n.COLOR_BUFFER_BIT;const pe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=i.get(L),N=T.length>1;if(N)for(let re=0;re<T.length;re++)t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer);const O=L.texture.mipmaps;O&&O.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let re=0;re<T.length;re++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),N){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,be.__webglColorRenderbuffer[re]);const Te=i.get(T[re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Te,0)}n.blitFramebuffer(0,0,W,J,0,0,W,J,ee,n.NEAREST),c===!0&&(ge.length=0,je.length=0,ge.push(n.COLOR_ATTACHMENT0+re),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&(ge.push(pe),je.push(pe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,je)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),N)for(let re=0;re<T.length;re++){t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,be.__webglColorRenderbuffer[re]);const Te=i.get(T[re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,Te,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){const T=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Ve(L){return Math.min(a.maxSamples,L.samples)}function Qe(L){const T=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function F(L){const T=r.render.frame;u.get(L)!==T&&(u.set(L,T),L.update())}function vt(L,T){const W=L.colorSpace,J=L.format,ee=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==jn&&W!==Pa&&(mt.getTransfer(W)===At?(J!==li||ee!==Bn)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",W)),T}function st(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=q,this.resetTextureUnits=D,this.getTextureUnits=z,this.setTextureUnits=B,this.setTexture2D=se,this.setTexture2DArray=j,this.setTexture3D=U,this.setTextureCube=V,this.rebindTextures=oe,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=Qe,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function a3(n,e){function t(i,a=Pa){let s;const r=mt.getTransfer(a);if(i===Bn)return n.UNSIGNED_BYTE;if(i===Ff)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Uf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hm)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Om)return n.BYTE;if(i===Bm)return n.SHORT;if(i===Ao)return n.UNSIGNED_SHORT;if(i===Nf)return n.INT;if(i===qi)return n.UNSIGNED_INT;if(i===ci)return n.FLOAT;if(i===Wn)return n.HALF_FLOAT;if(i===Vm)return n.ALPHA;if(i===Wm)return n.RGB;if(i===li)return n.RGBA;if(i===ha)return n.DEPTH_COMPONENT;if(i===Qa)return n.DEPTH_STENCIL;if(i===Ol)return n.RED;if(i===Of)return n.RED_INTEGER;if(i===os)return n.RG;if(i===Bf)return n.RG_INTEGER;if(i===Gf)return n.RGBA_INTEGER;if(i===Jc||i===Yc||i===$c||i===Zc)if(r===At)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Jc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$c)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Jc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$c)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sh||i===Th||i===Eh||i===Ah)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Sh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Th)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Eh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ah)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Rh||i===Ch||i===Ph||i===Lh||i===kh||i===gl||i===zh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Rh||i===Ch)return r===At?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ph)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Lh)return s.COMPRESSED_R11_EAC;if(i===kh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===gl)return s.COMPRESSED_RG11_EAC;if(i===zh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Dh||i===Ih||i===Nh||i===Fh||i===Uh||i===Oh||i===Bh||i===Gh||i===Hh||i===Vh||i===Wh||i===jh||i===qh||i===Xh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Dh)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ih)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nh)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fh)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Uh)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Oh)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bh)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Gh)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hh)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vh)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wh)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jh)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===qh)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xh)return r===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Kh||i===Jh||i===Yh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Kh)return r===At?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$h||i===Zh||i===bl||i===Qh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===$h)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Zh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ro?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const s3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r3=`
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

}`;class o3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new sg(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ln({vertexShader:s3,fragmentShader:r3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new gs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class c3 extends ms{constructor(e,t){super();const i=this;let a=null,s=1,r=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,m=null;const b=typeof XRWebGLBinding<"u",g=new o3,p={},x=t.getContextAttributes();let M=null,v=null;const w=[],_=[],S=new le;let y=null,E=null;const R=new En;R.viewport=new wt;const k=new En;k.viewport=new wt;const I=[R,k],D=new r2;let z=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ne=w[Q];return ne===void 0&&(ne=new xu,w[Q]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Q){let ne=w[Q];return ne===void 0&&(ne=new xu,w[Q]=ne),ne.getGripSpace()},this.getHand=function(Q){let ne=w[Q];return ne===void 0&&(ne=new xu,w[Q]=ne),ne.getHandSpace()};function q(Q){const ne=_.indexOf(Q.inputSource);if(ne===-1)return;const me=w[ne];me!==void 0&&(me.update(Q.inputSource,Q.frame,l||r),me.dispatchEvent({type:Q.type,data:Q.inputSource}))}function Z(){a.removeEventListener("select",q),a.removeEventListener("selectstart",q),a.removeEventListener("selectend",q),a.removeEventListener("squeeze",q),a.removeEventListener("squeezestart",q),a.removeEventListener("squeezeend",q),a.removeEventListener("end",Z),a.removeEventListener("inputsourceschange",se);for(let Q=0;Q<w.length;Q++){const ne=_[Q];ne!==null&&(_[Q]=null,w[Q].disconnect(ne))}z=null,B=null,g.reset();for(const Q in p)delete p[Q];if(e.setRenderTarget(M),d=null,f=null,h=null,a=null,v=null,Ze.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(S.width,S.height,!1),E!==null){const Q=E.camera;Q.fov=E.fov,Q.zoom=E.zoom,Q.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,i.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(a,t)),h},this.getFrame=function(){return m},this.getSession=function(){return a},this.setSession=async function(Q){if(a=Q,a!==null){if(M=e.getRenderTarget(),a.addEventListener("select",q),a.addEventListener("selectstart",q),a.addEventListener("selectend",q),a.addEventListener("squeeze",q),a.addEventListener("squeezestart",q),a.addEventListener("squeezeend",q),a.addEventListener("end",Z),a.addEventListener("inputsourceschange",se),x.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(S),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Ie=null,Me=null;x.depth&&(Me=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=x.stencil?Qa:ha,Ie=x.stencil?Ro:qi);const De={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(De),a.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Pn(f.textureWidth,f.textureHeight,{format:li,type:Bn,depthTexture:new dr(f.textureWidth,f.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const me={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(a,t,me),a.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Pn(d.framebufferWidth,d.framebufferHeight,{format:li,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await a.requestReferenceSpace(o),Ze.setContext(a),Ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function se(Q){for(let ne=0;ne<Q.removed.length;ne++){const me=Q.removed[ne],Ie=_.indexOf(me);Ie>=0&&(_[Ie]=null,w[Ie].disconnect(me))}for(let ne=0;ne<Q.added.length;ne++){const me=Q.added[ne];let Ie=_.indexOf(me);if(Ie===-1){for(let De=0;De<w.length;De++)if(De>=_.length){_.push(me),Ie=De;break}else if(_[De]===null){_[De]=me,Ie=De;break}if(Ie===-1)break}const Me=w[Ie];Me&&Me.connect(me)}}const j=new C,U=new C;function V(Q,ne,me){j.setFromMatrixPosition(ne.matrixWorld),U.setFromMatrixPosition(me.matrixWorld);const Ie=j.distanceTo(U),Me=ne.projectionMatrix.elements,De=me.projectionMatrix.elements,yt=Me[14]/(Me[10]-1),ie=Me[14]/(Me[10]+1),oe=(Me[9]+1)/Me[5],fe=(Me[9]-1)/Me[5],de=(Me[8]-1)/Me[0],ge=(De[8]+1)/De[0],je=yt*de,Ge=yt*ge,Ve=Ie/(-de+ge),Qe=Ve*-de;if(ne.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Qe),Q.translateZ(Ve),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Me[10]===-1)Q.projectionMatrix.copy(ne.projectionMatrix),Q.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const F=yt+Ve,vt=ie+Ve,st=je-Qe,L=Ge+(Ie-Qe),T=oe*ie/vt*F,W=fe*ie/vt*F;Q.projectionMatrix.makePerspective(st,L,T,W,F,vt),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function Y(Q,ne){ne===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ne.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(a===null)return;let ne=Q.near,me=Q.far;g.texture!==null&&(g.depthNear>0&&(ne=g.depthNear),g.depthFar>0&&(me=g.depthFar)),D.near=k.near=R.near=ne,D.far=k.far=R.far=me,(z!==D.near||B!==D.far)&&(a.updateRenderState({depthNear:D.near,depthFar:D.far}),z=D.near,B=D.far),D.layers.mask=Q.layers.mask|6,R.layers.mask=D.layers.mask&-5,k.layers.mask=D.layers.mask&-3;const Ie=Q.parent,Me=D.cameras;Y(D,Ie);for(let De=0;De<Me.length;De++)Y(Me[De],Ie);Me.length===2?V(D,R,k):D.projectionMatrix.copy(R.projectionMatrix),E===null&&Q.isPerspectiveCamera&&(E={camera:Q,fov:Q.fov,zoom:Q.zoom}),te(Q,D,Ie)};function te(Q,ne,me){me===null?Q.matrix.copy(ne.matrixWorld):(Q.matrix.copy(me.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ne.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ne.projectionMatrix),Q.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=fr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Q){c=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(Q){return p[Q]};let xe=null;function Fe(Q,ne){if(u=ne.getViewerPose(l||r),m=ne,u!==null){const me=u.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let Ie=!1;me.length!==D.cameras.length&&(D.cameras.length=0,Ie=!0);for(let ie=0;ie<me.length;ie++){const oe=me[ie];let fe=null;if(d!==null)fe=d.getViewport(oe);else{const ge=h.getViewSubImage(f,oe);fe=ge.viewport,ie===0&&(e.setRenderTargetTextures(v,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(v))}let de=I[ie];de===void 0&&(de=new En,de.layers.enable(ie),de.viewport=new wt,I[ie]=de),de.matrix.fromArray(oe.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(oe.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(fe.x,fe.y,fe.width,fe.height),ie===0&&(D.matrix.copy(de.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ie===!0&&D.cameras.push(de)}const Me=a.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&b){h=i.getBinding();const ie=h.getDepthInformation(me[0]);ie&&ie.isValid&&ie.texture&&g.init(ie,a.renderState)}if(Me&&Me.includes("camera-access")&&b){e.state.unbindTexture(),h=i.getBinding();for(let ie=0;ie<me.length;ie++){const oe=me[ie].camera;if(oe){let fe=p[oe];fe||(fe=new sg,p[oe]=fe);const de=h.getCameraImage(oe);fe.sourceTexture=de}}}}for(let me=0;me<w.length;me++){const Ie=_[me],Me=w[me];Ie!==null&&Me!==void 0&&Me.update(Ie,ne,l||r)}xe&&xe(Q,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),m=null}const Ze=new yg;Ze.setAnimationLoop(Fe),this.setAnimationLoop=function(Q){xe=Q},this.dispose=function(){}}}const l3=new ze,Ag=new tt;Ag.set(-1,0,0,0,1,0,0,0,1);function u3(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,mg(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function a(g,p,x,M,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(g,p):p.isMeshLambertMaterial?(s(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(g,p),h(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),b(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(r(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,x,M):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Un&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Un&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=e.get(p),M=x.envMap,v=x.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(l3.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ag),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function r(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,x,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=M*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Un&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function b(g,p){const x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function h3(n,e,t,i){let a={},s={},r=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,w){const _=w.program;i.uniformBlockBinding(v,_)}function l(v,w){let _=a[v.id];_===void 0&&(g(v),_=u(v),a[v.id]=_,v.addEventListener("dispose",x));const S=w.program;i.updateUBOMapping(v,S);const y=e.render.frame;s[v.id]!==y&&(f(v),s[v.id]=y)}function u(v){const w=h();v.__bindingPointIndex=w;const _=n.createBuffer(),S=v.__size,y=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,S,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,_),_}function h(){for(let v=0;v<o;v++)if(r.indexOf(v)===-1)return r.push(v),v;return Ke("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const w=a[v.id],_=v.uniforms,S=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let y=0,E=_.length;y<E;y++){const R=_[y];if(Array.isArray(R))for(let k=0,I=R.length;k<I;k++)d(R[k],y,k,S);else d(R,y,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(v,w,_,S){if(b(v,w,_,S)===!0){const y=v.__offset,E=v.value;if(Array.isArray(E)){let R=0;for(let k=0;k<E.length;k++){const I=E[k],D=p(I);m(I,v.__data,R),typeof I!="number"&&typeof I!="boolean"&&!I.isMatrix3&&!ArrayBuffer.isView(I)&&(R+=D.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(E,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,v.__data)}}function m(v,w,_){typeof v=="number"||typeof v=="boolean"?w[0]=v:v.isMatrix3?(w[0]=v.elements[0],w[1]=v.elements[1],w[2]=v.elements[2],w[3]=0,w[4]=v.elements[3],w[5]=v.elements[4],w[6]=v.elements[5],w[7]=0,w[8]=v.elements[6],w[9]=v.elements[7],w[10]=v.elements[8],w[11]=0):ArrayBuffer.isView(v)?w.set(new v.constructor(v.buffer,v.byteOffset,w.length)):v.toArray(w,_)}function b(v,w,_,S){const y=v.value,E=w+"_"+_;if(S[E]===void 0)return typeof y=="number"||typeof y=="boolean"?S[E]=y:ArrayBuffer.isView(y)?S[E]=y.slice():S[E]=y.clone(),!0;{const R=S[E];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return S[E]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function g(v){const w=v.uniforms;let _=0;const S=16;for(let E=0,R=w.length;E<R;E++){const k=Array.isArray(w[E])?w[E]:[w[E]];for(let I=0,D=k.length;I<D;I++){const z=k[I],B=Array.isArray(z.value)?z.value:[z.value];for(let q=0,Z=B.length;q<Z;q++){const se=B[q],j=p(se),U=_%S,V=U%j.boundary,Y=U+V;_+=V,Y!==0&&S-Y<j.storage&&(_+=S-Y),z.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=_,_+=j.storage}}}const y=_%S;return y>0&&(_+=S-y),v.__size=_,v.__cache={},this}function p(v){const w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=48,w.storage=48):v.isMatrix4?(w.boundary=64,w.storage=64):v.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",v),w}function x(v){const w=v.target;w.removeEventListener("dispose",x);const _=r.indexOf(w.__bindingPointIndex);r.splice(_,1),n.deleteBuffer(a[w.id]),delete a[w.id],delete s[w.id]}function M(){for(const v in a)n.deleteBuffer(a[v]);r=[],a={},s={}}return{bind:c,update:l,dispose:M}}const f3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Oi=null;function d3(){return Oi===null&&(Oi=new Jf(f3,16,16,os,Wn),Oi.name="DFG_LUT",Oi.minFilter=en,Oi.magFilter=en,Oi.wrapS=Vi,Oi.wrapT=Vi,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}class p3{constructor(e={}){const{canvas:t=nx(),context:i=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Bn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=r;const b=d,g=new Set([Gf,Bf,Of]),p=new Set([Bn,qi,Ao,Ro,Ff,Uf]),x=new Uint32Array(4),M=new Int32Array(4),v=new C;let w=null,_=null;const S=[],y=[];let E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let k=!1,I=null,D=null,z=null,B=null;this._outputColorSpace=Vt;let q=0,Z=0,se=null,j=-1,U=null;const V=new wt,Y=new wt;let te=null;const xe=new ue(0);let Fe=0,Ze=t.width,Q=t.height,ne=1,me=null,Ie=null;const Me=new wt(0,0,Ze,Q),De=new wt(0,0,Ze,Q);let yt=!1;const ie=new Vl;let oe=!1,fe=!1;const de=new ze,ge=new C,je=new wt,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ve=!1;function Qe(){return se===null?ne:1}let F=i;function vt(A,G){return t.getContext(A,G)}let st,L,T,W,J,ee,pe,be,N,O,re,Te,he,ve,Be,Xe,it,H,_e,ae,ye,Ae,ce;try{const A={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${kf}`),t.addEventListener("webglcontextlost",Dt,!1),t.addEventListener("webglcontextrestored",St,!1),t.addEventListener("webglcontextcreationerror",xi,!1),F===null){const G="webgl2";if(F=vt(G,A),F===null)throw vt(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(A){throw t.removeEventListener("webglcontextlost",Dt,!1),t.removeEventListener("webglcontextrestored",St,!1),t.removeEventListener("webglcontextcreationerror",xi,!1),Ke("WebGLRenderer: "+A.message),A}function He(){st=new dM(F),st.init(),ye=new a3(F,st),L=new iM(F,st,e,ye),T=new n3(F,st),L.reversedDepthBuffer&&f&&T.buffers.depth.setReversed(!0),D=F.createFramebuffer(),z=F.createFramebuffer(),B=F.createFramebuffer(),W=new gM(F),J=new Hw,ee=new i3(F,st,T,J,L,ye,W),pe=new fM(R),be=new x2(F),Ae=new tM(F,be),N=new pM(F,be,W,Ae),O=new xM(F,N,be,Ae,W),H=new bM(F,L,ee),Be=new aM(J),re=new Gw(R,pe,st,L,Ae,Be),Te=new u3(R,J),he=new Ww,ve=new Yw(st),it=new eM(R,pe,T,O,m,c),Xe=new t3(R,O,L),ce=new h3(F,W,L,T),_e=new nM(F,st,W),ae=new mM(F,st,W),W.programs=re.programs,R.capabilities=L,R.extensions=st,R.properties=J,R.renderLists=he,R.shadowMap=Xe,R.state=T,R.info=W}b!==Bn&&(E=new _M(b,t.width,t.height,o,a,s));const Ne=new c3(R,F);this.xr=Ne,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const A=st.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=st.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(A){A!==void 0&&(ne=A,this.setSize(Ze,Q,!1))},this.getSize=function(A){return A.set(Ze,Q)},this.setSize=function(A,G,$=!0){if(Ne.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ze=A,Q=G,t.width=Math.floor(A*ne),t.height=Math.floor(G*ne),$===!0&&(t.style.width=A+"px",t.style.height=G+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(Ze*ne,Q*ne).floor()},this.setDrawingBufferSize=function(A,G,$){Ze=A,Q=G,ne=$,t.width=Math.floor(A*$),t.height=Math.floor(G*$),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(b===Bn){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(V)},this.getViewport=function(A){return A.copy(Me)},this.setViewport=function(A,G,$,X){A.isVector4?Me.set(A.x,A.y,A.z,A.w):Me.set(A,G,$,X),T.viewport(V.copy(Me).multiplyScalar(ne).round())},this.getScissor=function(A){return A.copy(De)},this.setScissor=function(A,G,$,X){A.isVector4?De.set(A.x,A.y,A.z,A.w):De.set(A,G,$,X),T.scissor(Y.copy(De).multiplyScalar(ne).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(A){T.setScissorTest(yt=A)},this.setOpaqueSort=function(A){me=A},this.setTransparentSort=function(A){Ie=A},this.getClearColor=function(A){return A.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,$=!0){let X=0;if(A){let K=!1;if(se!==null){const Ee=se.texture.format;K=g.has(Ee)}if(K){const Ee=se.texture.type,Ce=p.has(Ee),Se=it.getClearColor(),Le=it.getClearAlpha(),Ue=Se.r,rt=Se.g,dt=Se.b;Ce?(x[0]=Ue,x[1]=rt,x[2]=dt,x[3]=Le,F.clearBufferuiv(F.COLOR,0,x)):(M[0]=Ue,M[1]=rt,M[2]=dt,M[3]=Le,F.clearBufferiv(F.COLOR,0,M))}else X|=F.COLOR_BUFFER_BIT}G&&(X|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(X|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&F.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),I=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Dt,!1),t.removeEventListener("webglcontextrestored",St,!1),t.removeEventListener("webglcontextcreationerror",xi,!1),it.dispose(),he.dispose(),ve.dispose(),J.dispose(),pe.dispose(),O.dispose(),Ae.dispose(),ce.dispose(),re.dispose(),Ne.dispose(),Ne.removeEventListener("sessionstart",Hd),Ne.removeEventListener("sessionend",Vd),Ga.stop()};function Dt(A){A.preventDefault(),_l("WebGLRenderer: Context Lost."),k=!0}function St(){_l("WebGLRenderer: Context Restored."),k=!1;const A=W.autoReset,G=Xe.enabled,$=Xe.autoUpdate,X=Xe.needsUpdate,K=Xe.type;He(),W.autoReset=A,Xe.enabled=G,Xe.autoUpdate=$,Xe.needsUpdate=X,Xe.type=K}function xi(A){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ni(A){const G=A.target;G.removeEventListener("dispose",Ni),db(G)}function db(A){pb(A),J.remove(A)}function pb(A){const G=J.get(A).programs;G!==void 0&&(G.forEach(function($){re.releaseProgram($)}),A.isShaderMaterial&&re.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,$,X,K,Ee){G===null&&(G=Ge);const Ce=K.isMesh&&K.matrixWorld.determinantAffine()<0,Se=bb(A,G,$,X,K);T.setMaterial(X,Ce);let Le=$.index,Ue=1;if(X.wireframe===!0){if(Le=N.getWireframeAttribute($),Le===void 0)return;Ue=2}const rt=$.drawRange,dt=$.attributes.position;let ke=rt.start*Ue,Tt=(rt.start+rt.count)*Ue;Ee!==null&&(ke=Math.max(ke,Ee.start*Ue),Tt=Math.min(Tt,(Ee.start+Ee.count)*Ue)),Le!==null?(ke=Math.max(ke,0),Tt=Math.min(Tt,Le.count)):dt!=null&&(ke=Math.max(ke,0),Tt=Math.min(Tt,dt.count));const Yt=Tt-ke;if(Yt<0||Yt===1/0)return;Ae.setup(K,X,Se,$,Le);let Nt,zt=_e;if(Le!==null&&(Nt=be.get(Le),zt=ae,zt.setIndex(Nt)),K.isMesh)X.wireframe===!0?(T.setLineWidth(X.wireframeLinewidth*Qe()),zt.setMode(F.LINES)):zt.setMode(F.TRIANGLES);else if(K.isLine){let wn=X.linewidth;wn===void 0&&(wn=1),T.setLineWidth(wn*Qe()),K.isLineSegments?zt.setMode(F.LINES):K.isLineLoop?zt.setMode(F.LINE_LOOP):zt.setMode(F.LINE_STRIP)}else K.isPoints?zt.setMode(F.POINTS):K.isSprite&&zt.setMode(F.TRIANGLES);if(K.isBatchedMesh)if(st.get("WEBGL_multi_draw"))zt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const wn=K._multiDrawStarts,Re=K._multiDrawCounts,zn=K._multiDrawCount,Mt=Le?be.get(Le).bytesPerElement:1,ei=J.get(X).currentProgram.getUniforms();for(let Fi=0;Fi<zn;Fi++)ei.setValue(F,"_gl_DrawID",Fi),zt.render(wn[Fi]/Mt,Re[Fi])}else if(K.isInstancedMesh)zt.renderInstances(ke,Yt,K.count);else if($.isInstancedBufferGeometry){const wn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Re=Math.min($.instanceCount,wn);zt.renderInstances(ke,Yt,Re)}else zt.render(ke,Yt)};function Gd(A,G,$,X){I!==null&&A.isNodeMaterial&&I.setObject(X,A),oe===!0&&Be.setState(A,$,!1),A.transparent===!0&&A.side===on&&A.forceSinglePass===!1?(A.side=Un,A.needsUpdate=!0,tc(A,G,X),A.side=Na,A.needsUpdate=!0,tc(A,G,X),A.side=on):tc(A,G,X)}this.compile=function(A,G,$=null){$===null&&($=A),I!==null&&I.renderStart(A,G,$),_=ve.get($),_.init(G),y.push(_),$.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(_.pushLight(K),K.castShadow&&_.pushShadow(K))}),A!==$&&A.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(_.pushLight(K),K.castShadow&&_.pushShadow(K))}),_.setupLights(),I!==null&&I.updateLights(_.state.lightsArray),fe=this.localClippingEnabled,oe=Be.init(this.clippingPlanes,fe),oe===!0&&Be.setGlobalState(this.clippingPlanes,G),I!==null&&Xe.render(_.state.shadowsArray,$,G);const X=new Set;return A.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Ee=K.material;if(Ee)if(Array.isArray(Ee))for(let Ce=0;Ce<Ee.length;Ce++){const Se=Ee[Ce];Gd(Se,$,G,K),X.add(Se)}else Gd(Ee,$,G,K),X.add(Ee)}),_=y.pop(),I!==null&&I.renderEnd(),X},this.compileAsync=function(A,G,$=null){const X=this.compile(A,G,$);return new Promise(K=>{function Ee(){if(X.forEach(function(Ce){const Le=J.get(Ce).currentProgram;(Le===void 0||Le.isReady())&&X.delete(Ce)}),X.size===0){K(A);return}setTimeout(Ee,10)}st.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let ou=null;function mb(A){ou&&ou(A)}function Hd(){Ga.stop()}function Vd(){Ga.start()}const Ga=new yg;Ga.setAnimationLoop(mb),typeof self<"u"&&Ga.setContext(self),this.setAnimationLoop=function(A){ou=A,Ne.setAnimationLoop(A),A===null?Ga.stop():Ga.start()},Ne.addEventListener("sessionstart",Hd),Ne.addEventListener("sessionend",Vd),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;I!==null&&I.renderStart(A,G);const $=Ne.enabled===!0&&Ne.isPresenting===!0,X=E!==null&&(se===null||$)&&E.begin(R,se);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Ne.enabled===!0&&Ne.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(Ne.cameraAutoUpdate===!0&&Ne.updateCamera(G),G=Ne.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,G,se),_=ve.get(A,y.length),_.init(G),_.state.textureUnits=ee.getTextureUnits(),y.push(_),de.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),ie.setFromProjectionMatrix(de,Wi,G.reversedDepth),fe=this.localClippingEnabled,oe=Be.init(this.clippingPlanes,fe),w=he.get(A,S.length),w.init(),S.push(w),Ne.enabled===!0&&Ne.isPresenting===!0){const Ce=R.xr.getDepthSensingMesh();Ce!==null&&cu(Ce,G,-1/0,R.sortObjects)}cu(A,G,0,R.sortObjects),w.finish(),I!==null&&I.updateLights(_.state.lightsArray),R.sortObjects===!0&&w.sort(me,Ie),Ve=Ne.enabled===!1||Ne.isPresenting===!1||Ne.hasDepthSensing()===!1,Ve&&it.addToRenderList(w,A),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),oe===!0&&Be.beginShadows();const K=_.state.shadowsArray;if(Xe.render(K,A,G),oe===!0&&Be.endShadows(),(X&&E.hasRenderPass())===!1){const Ce=w.opaque,Se=w.transmissive;if(_.setupLights(),G.isArrayCamera){const Le=G.cameras;if(Se.length>0)for(let Ue=0,rt=Le.length;Ue<rt;Ue++){const dt=Le[Ue];jd(Ce,Se,A,dt)}Ve&&it.render(A);for(let Ue=0,rt=Le.length;Ue<rt;Ue++){const dt=Le[Ue];Wd(w,A,dt,dt.viewport)}}else Se.length>0&&jd(Ce,Se,A,G),Ve&&it.render(A),Wd(w,A,G)}se!==null&&Z===0&&(ee.updateMultisampleRenderTarget(se),ee.updateRenderTargetMipmap(se)),X&&E.end(R),A.isScene===!0&&A.onAfterRender(R,A,G),Ae.resetDefaultState(),j=-1,U=null,y.pop(),y.length>0?(_=y[y.length-1],ee.setTextureUnits(_.state.textureUnits),oe===!0&&Be.setGlobalState(R.clippingPlanes,_.state.camera)):_=null,S.pop(),S.length>0?w=S[S.length-1]:w=null,I!==null&&I.renderEnd()};function cu(A,G,$,X){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLightProbeGrid)_.pushLightProbeGrid(A);else if(A.isLight)_.pushLight(A),A.castShadow&&_.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||A.intersectsFrustum(ie)){X&&je.setFromMatrixPosition(A.matrixWorld).applyMatrix4(de);const Ce=O.update(A),Se=A.material;Se.visible&&w.push(A,Ce,Se,$,je.z,null,G)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||A.intersectsFrustum(ie))){const Ce=O.update(A),Se=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),je.copy(A.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),je.copy(Ce.boundingSphere.center)),je.applyMatrix4(A.matrixWorld).applyMatrix4(de)),Array.isArray(Se)){const Le=Ce.groups;for(let Ue=0,rt=Le.length;Ue<rt;Ue++){const dt=Le[Ue],ke=Se[dt.materialIndex];ke&&ke.visible&&w.push(A,Ce,ke,$,je.z,dt,G)}}else Se.visible&&w.push(A,Ce,Se,$,je.z,null,G)}}const Ee=A.children;for(let Ce=0,Se=Ee.length;Ce<Se;Ce++)cu(Ee[Ce],G,$,X)}function Wd(A,G,$,X){const{opaque:K,transmissive:Ee,transparent:Ce}=A;_.setupLightsView($),oe===!0&&Be.setGlobalState(R.clippingPlanes,$),X&&T.viewport(V.copy(X)),K.length>0&&ec(K,G,$),Ee.length>0&&ec(Ee,G,$),Ce.length>0&&ec(Ce,G,$),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function jd(A,G,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[X.id]===void 0){const ke=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[X.id]=new Pn(1,1,{generateMipmaps:!0,type:ke?Wn:Bn,minFilter:oi,samples:Math.max(4,L.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}const Ee=_.state.transmissionRenderTarget[X.id],Ce=X.viewport||V;Ee.setSize(Ce.z*R.transmissionResolutionScale,Ce.w*R.transmissionResolutionScale);const Se=R.getRenderTarget(),Le=R.getActiveCubeFace(),Ue=R.getActiveMipmapLevel();R.setRenderTarget(Ee),R.getClearColor(xe),Fe=R.getClearAlpha(),Fe<1&&R.setClearColor(16777215,.5),R.clear(),Ve&&it.render($);const rt=R.toneMapping;R.toneMapping=ji;const dt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),_.setupLightsView(X),oe===!0&&Be.setGlobalState(R.clippingPlanes,X),ec(A,$,X),ee.updateMultisampleRenderTarget(Ee),ee.updateRenderTargetMipmap(Ee),st.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Tt=0,Yt=G.length;Tt<Yt;Tt++){const Nt=G[Tt],{object:zt,geometry:wn,material:Re,group:zn}=Nt;if(Re.side===on&&zt.layers.test(X.layers)){const Mt=Re.side;Re.side=Un,Re.needsUpdate=!0,qd(zt,$,X,wn,Re,zn),Re.side=Mt,Re.needsUpdate=!0,ke=!0}}ke===!0&&(ee.updateMultisampleRenderTarget(Ee),ee.updateRenderTargetMipmap(Ee))}R.setRenderTarget(Se,Le,Ue),R.setClearColor(xe,Fe),dt!==void 0&&(X.viewport=dt),R.toneMapping=rt}function ec(A,G,$){const X=G.isScene===!0?G.overrideMaterial:null;for(let K=0,Ee=A.length;K<Ee;K++){const Ce=A[K],{object:Se,geometry:Le,group:Ue}=Ce;let rt=Ce.material;rt.allowOverride===!0&&X!==null&&(rt=X),Se.layers.test($.layers)&&qd(Se,G,$,Le,rt,Ue)}}function qd(A,G,$,X,K,Ee){I!==null&&K.isNodeMaterial&&I.setObject(A,K),A.onBeforeRender(R,G,$,X,K,Ee),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),K.onBeforeRender(R,G,$,X,A,Ee),K.transparent===!0&&K.side===on&&K.forceSinglePass===!1?(K.side=Un,K.needsUpdate=!0,R.renderBufferDirect($,G,X,K,A,Ee),K.side=Na,K.needsUpdate=!0,R.renderBufferDirect($,G,X,K,A,Ee),K.side=on):R.renderBufferDirect($,G,X,K,A,Ee),A.onAfterRender(R,G,$,X,K,Ee)}function tc(A,G,$){G.isScene!==!0&&(G=Ge);const X=J.get(A),K=_.state.lights,Ee=_.state.shadowsArray,Ce=K.state.version,Se=re.getParameters(A,K.state,Ee,G,$,_.state.lightProbeGridArray),Le=re.getProgramCacheKey(Se);let Ue=X.programs;X.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,X.fog=G.fog;const rt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;X.envMap=pe.get(A.envMap||X.environment,rt),X.envMapRotation=X.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,Ue===void 0&&(A.addEventListener("dispose",Ni),Ue=new Map,X.programs=Ue);let dt=Ue.get(Le);if(dt!==void 0){if(X.currentProgram===dt&&X.lightsStateVersion===Ce)return Kd(A,Se),dt}else Se.uniforms=re.getUniforms(A),I!==null&&A.isNodeMaterial&&I.build(A,$,Se),A.onBeforeCompile(Se,R),dt=re.acquireProgram(Se,Le),Ue.set(Le,dt),X.uniforms=Se.uniforms;const ke=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ke.clippingPlanes=Be.uniform),Kd(A,Se),X.needsLights=vb(A),X.lightsStateVersion=Ce,X.needsLights&&(ke.ambientLightColor.value=K.state.ambient,ke.lightProbe.value=K.state.probe,ke.sunLights.value=K.state.sun,ke.sunLightShadows.value=K.state.sunShadow,ke.directionalLights.value=K.state.directional,ke.directionalLightShadows.value=K.state.directionalShadow,ke.spotLights.value=K.state.spot,ke.spotLightShadows.value=K.state.spotShadow,ke.rectAreaLights.value=K.state.rectArea,ke.ltc_1.value=K.state.rectAreaLTC1,ke.ltc_2.value=K.state.rectAreaLTC2,ke.pointLights.value=K.state.point,ke.pointLightShadows.value=K.state.pointShadow,ke.hemisphereLights.value=K.state.hemi,ke.sunShadowMatrix.value=K.state.sunShadowMatrix,ke.sunShadowCascade.value=K.state.sunShadowCascade,ke.directionalShadowMatrix.value=K.state.directionalShadowMatrix,ke.spotLightMatrix.value=K.state.spotLightMatrix,ke.spotLightMap.value=K.state.spotLightMap,ke.pointShadowMatrix.value=K.state.pointShadowMatrix),X.lightProbeGrid=_.state.lightProbeGridArray.length>0,X.currentProgram=dt,X.uniformsList=null,dt}function Xd(A){if(A.uniformsList===null){const G=A.currentProgram.getUniforms();A.uniformsList=el.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function Kd(A,G){const $=J.get(A);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function gb(A,G){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;v.setFromMatrixPosition(G.matrixWorld);for(let $=0,X=A.length;$<X;$++){const K=A[$];if(K.texture!==null&&K.boundingBox.containsPoint(v))return K}return null}function bb(A,G,$,X,K){G.isScene!==!0&&(G=Ge),ee.resetTextureUnits();const Ee=G.fog,Ce=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?G.environment:null,Se=se===null?R.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:mt.workingColorSpace,Le=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ue=pe.get(X.envMap||Ce,Le),rt=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,dt=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),ke=!!$.morphAttributes.position,Tt=!!$.morphAttributes.normal,Yt=!!$.morphAttributes.color;let Nt=ji;X.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Nt=R.toneMapping);const zt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,wn=zt!==void 0?zt.length:0,Re=J.get(X),zn=_.state.lights;if(oe===!0&&(fe===!0||A!==U)){const It=A===U&&X.id===j;Be.setState(X,A,It)}let Mt=!1;X.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==zn.state.version||Re.outputColorSpace!==Se||K.isBatchedMesh&&Re.batching===!1||!K.isBatchedMesh&&Re.batching===!0||K.isBatchedMesh&&Re.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Re.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Re.instancing===!1||!K.isInstancedMesh&&Re.instancing===!0||K.isSkinnedMesh&&Re.skinning===!1||!K.isSkinnedMesh&&Re.skinning===!0||K.isInstancedMesh&&Re.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Re.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Re.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Re.instancingMorph===!1&&K.morphTexture!==null||Re.envMap!==Ue||X.fog===!0&&Re.fog!==Ee||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==Be.numPlanes||Re.numIntersection!==Be.numIntersection)||Re.vertexAlphas!==rt||Re.vertexTangents!==dt||Re.morphTargets!==ke||Re.morphNormals!==Tt||Re.morphColors!==Yt||Re.toneMapping!==Nt||Re.morphTargetsCount!==wn||!!Re.lightProbeGrid!=_.state.lightProbeGridArray.length>0)&&(Mt=!0):(Mt=!0,Re.__version=X.version);let ei=Re.currentProgram;Mt===!0&&(ei=tc(X,G,K),I&&X.isNodeMaterial&&I.onUpdateProgram(X,ei,Re));let Fi=!1,ga=!1,ys=!1;const kt=ei.getUniforms(),jt=Re.uniforms;if(T.useProgram(ei.program)&&(Fi=!0,ga=!0,ys=!0),X.id!==j&&(j=X.id,ga=!0),Re.needsLights){const It=gb(_.state.lightProbeGridArray,K);Re.lightProbeGrid!==It&&(Re.lightProbeGrid=It,ga=!0)}if(Fi||U!==A){T.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),kt.setValue(F,"projectionMatrix",A.projectionMatrix),kt.setValue(F,"viewMatrix",A.matrixWorldInverse);const xa=kt.map.cameraPosition;xa!==void 0&&xa.setValue(F,ge.setFromMatrixPosition(A.matrixWorld)),L.logarithmicDepthBuffer&&kt.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&kt.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),U!==A&&(U=A,ga=!0,ys=!0)}if(Re.needsLights&&(zn.state.sunShadowMap.length>0&&kt.setValue(F,"sunShadowMap",zn.state.sunShadowMap,ee),zn.state.directionalShadowMap.length>0&&kt.setValue(F,"directionalShadowMap",zn.state.directionalShadowMap,ee),zn.state.spotShadowMap.length>0&&kt.setValue(F,"spotShadowMap",zn.state.spotShadowMap,ee),zn.state.pointShadowMap.length>0&&kt.setValue(F,"pointShadowMap",zn.state.pointShadowMap,ee)),K.isSkinnedMesh){kt.setOptional(F,K,"bindMatrix"),kt.setOptional(F,K,"bindMatrixInverse");const It=K.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),kt.setValue(F,"boneTexture",It.boneTexture,ee))}K.isBatchedMesh&&(kt.setOptional(F,K,"batchingTexture"),kt.setValue(F,"batchingTexture",K._matricesTexture,ee),kt.setOptional(F,K,"batchingIdTexture"),kt.setValue(F,"batchingIdTexture",K._indirectTexture,ee),kt.setOptional(F,K,"batchingColorTexture"),K._colorsTexture!==null&&kt.setValue(F,"batchingColorTexture",K._colorsTexture,ee));const ba=$.morphAttributes;if((ba.position!==void 0||ba.normal!==void 0||ba.color!==void 0)&&H.update(K,$,ei),(ga||Re.receiveShadow!==K.receiveShadow)&&(Re.receiveShadow=K.receiveShadow,kt.setValue(F,"receiveShadow",K.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&G.environment!==null&&(jt.envMapIntensity.value=G.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=d3()),ga){if(kt.setValue(F,"toneMappingExposure",R.toneMappingExposure),Re.needsLights&&xb(jt,ys),Ee&&X.fog===!0&&Te.refreshFogUniforms(jt,Ee),Te.refreshMaterialUniforms(jt,X,ne,Q,_.state.transmissionRenderTarget[A.id]),Re.needsLights&&Re.lightProbeGrid){const It=Re.lightProbeGrid;jt.probesSH.value=It.texture,jt.probesMin.value.copy(It.boundingBox.min),jt.probesMax.value.copy(It.boundingBox.max),jt.probesResolution.value.copy(It.resolution)}el.upload(F,Xd(Re),jt,ee)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(el.upload(F,Xd(Re),jt,ee),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&kt.setValue(F,"center",K.center),kt.setValue(F,"modelViewMatrix",K.modelViewMatrix),kt.setValue(F,"normalMatrix",K.normalMatrix),kt.setValue(F,"modelMatrix",K.matrixWorld),X.uniformsGroups!==void 0){const It=X.uniformsGroups;for(let xa=0,Ms=It.length;xa<Ms;xa++){const Yd=It[xa];ce.update(Yd,ei),ce.bind(Yd,ei)}}return ei}function xb(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.sunLights.needsUpdate=G,A.sunLightShadows.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function vb(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(A,G,$){const X=J.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),J.get(A.texture).__webglTexture=G,J.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:$,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){const $=J.get(A);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,$=0){se=A,q=G,Z=$;let X=null,K=!1,Ee=!1;if(A){const Se=J.get(A);if(Se.__useDefaultFramebuffer!==void 0){T.bindFramebuffer(F.FRAMEBUFFER,Se.__webglFramebuffer),V.copy(A.viewport),Y.copy(A.scissor),te=A.scissorTest,T.viewport(V),T.scissor(Y),T.setScissorTest(te),j=-1;return}else if(Se.__webglFramebuffer===void 0)ee.setupRenderTarget(A);else if(Se.__hasExternalTextures)ee.rebindTextures(A,J.get(A.texture).__webglTexture,J.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const rt=A.depthTexture;if(Se.__boundDepthTexture!==rt){if(rt!==null&&J.has(rt)&&(A.width!==rt.image.width||A.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(A)}}const Le=A.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Ee=!0);const Ue=J.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ue[G])?X=Ue[G][$]:X=Ue[G],K=!0):A.samples>0&&ee.useMultisampledRTT(A)===!1?X=J.get(A).__webglMultisampledFramebuffer:Array.isArray(Ue)?X=Ue[$]:X=Ue,V.copy(A.viewport),Y.copy(A.scissor),te=A.scissorTest}else V.copy(Me).multiplyScalar(ne).floor(),Y.copy(De).multiplyScalar(ne).floor(),te=yt;if($!==0&&(X=D),T.bindFramebuffer(F.FRAMEBUFFER,X)&&T.drawBuffers(A,X),T.viewport(V),T.scissor(Y),T.setScissorTest(te),K){const Se=J.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+G,Se.__webglTexture,$)}else if(Ee){const Se=G;for(let Le=0;Le<A.textures.length;Le++){const Ue=J.get(A.textures[Le]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Le,Ue.__webglTexture,$,Se)}}else if(A!==null&&$!==0){const Se=J.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Se.__webglTexture,$)}j=-1};function Jd(A){const G=J.get(A);return(G.__readFormat!==A.format||G.__readType!==A.type)&&(G.__readFormat=A.format,G.__readType=A.type,G.__formatReadable=L.textureFormatReadable(A.format),G.__typeReadable=L.textureTypeReadable(A.type)),G}this.readRenderTargetPixels=function(A,G,$,X,K,Ee,Ce,Se=0){if(!(A&&A.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=J.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(Le=Le[Ce]),Le){T.bindFramebuffer(F.FRAMEBUFFER,Le);try{const Ue=A.textures[Se],rt=Ue.format,dt=Ue.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Se);const ke=Jd(Ue);if(ke.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-X&&$>=0&&$<=A.height-K&&F.readPixels(G,$,X,K,ye.convert(rt),ye.convert(dt),Ee)}finally{const Ue=se!==null?J.get(se).__webglFramebuffer:null;T.bindFramebuffer(F.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(A,G,$,X,K,Ee,Ce,Se=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=J.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(Le=Le[Ce]),Le)if(G>=0&&G<=A.width-X&&$>=0&&$<=A.height-K){T.bindFramebuffer(F.FRAMEBUFFER,Le);const Ue=A.textures[Se],rt=Ue.format,dt=Ue.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Se);const ke=Jd(Ue);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Tt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Tt),F.bufferData(F.PIXEL_PACK_BUFFER,Ee.byteLength,F.STREAM_READ),F.readPixels(G,$,X,K,ye.convert(rt),ye.convert(dt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const Yt=se!==null?J.get(se).__webglFramebuffer:null;T.bindFramebuffer(F.FRAMEBUFFER,Yt);const Nt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await ix(F,Nt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Tt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ee),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Tt),F.deleteSync(Nt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,$=0){const X=Math.pow(2,-$),K=Math.floor(A.image.width*X),Ee=Math.floor(A.image.height*X),Ce=G!==null?G.x:0,Se=G!==null?G.y:0;ee.setTexture2D(A,0),F.copyTexSubImage2D(F.TEXTURE_2D,$,0,0,Ce,Se,K,Ee),T.unbindTexture()},this.copyTextureToTexture=function(A,G,$=null,X=null,K=0,Ee=0){let Ce,Se,Le,Ue,rt,dt,ke,Tt,Yt;const Nt=A.isCompressedTexture?A.mipmaps[Ee]:A.image;if($!==null)Ce=$.max.x-$.min.x,Se=$.max.y-$.min.y,Le=$.isBox3?$.max.z-$.min.z:1,Ue=$.min.x,rt=$.min.y,dt=$.isBox3?$.min.z:0;else{const jt=Math.pow(2,-K);Ce=Math.floor(Nt.width*jt),Se=Math.floor(Nt.height*jt),A.isDataArrayTexture?Le=Nt.depth:A.isData3DTexture?Le=Math.floor(Nt.depth*jt):Le=1,Ue=0,rt=0,dt=0}X!==null?(ke=X.x,Tt=X.y,Yt=X.z):(ke=0,Tt=0,Yt=0);const zt=ye.convert(G.format),wn=ye.convert(G.type);let Re;G.isData3DTexture?(ee.setTexture3D(G,0),Re=F.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ee.setTexture2DArray(G,0),Re=F.TEXTURE_2D_ARRAY):(ee.setTexture2D(G,0),Re=F.TEXTURE_2D),T.activeTexture(F.TEXTURE0),T.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),T.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),T.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment);const zn=T.getParameter(F.UNPACK_ROW_LENGTH),Mt=T.getParameter(F.UNPACK_IMAGE_HEIGHT),ei=T.getParameter(F.UNPACK_SKIP_PIXELS),Fi=T.getParameter(F.UNPACK_SKIP_ROWS),ga=T.getParameter(F.UNPACK_SKIP_IMAGES);T.pixelStorei(F.UNPACK_ROW_LENGTH,Nt.width),T.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Nt.height),T.pixelStorei(F.UNPACK_SKIP_PIXELS,Ue),T.pixelStorei(F.UNPACK_SKIP_ROWS,rt),T.pixelStorei(F.UNPACK_SKIP_IMAGES,dt);const ys=A.isDataArrayTexture||A.isData3DTexture,kt=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){const jt=J.get(A),ba=J.get(G),It=J.get(jt.__renderTarget),xa=J.get(ba.__renderTarget);T.bindFramebuffer(F.READ_FRAMEBUFFER,It.__webglFramebuffer),T.bindFramebuffer(F.DRAW_FRAMEBUFFER,xa.__webglFramebuffer);for(let Ms=0;Ms<Le;Ms++)ys&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,J.get(A).__webglTexture,K,dt+Ms),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,J.get(G).__webglTexture,Ee,Yt+Ms)),F.blitFramebuffer(Ue,rt,Ce,Se,ke,Tt,Ce,Se,F.DEPTH_BUFFER_BIT,F.NEAREST);T.bindFramebuffer(F.READ_FRAMEBUFFER,null),T.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(K!==0||A.isRenderTargetTexture||J.has(A)){const jt=J.get(A),ba=J.get(G);T.bindFramebuffer(F.READ_FRAMEBUFFER,z),T.bindFramebuffer(F.DRAW_FRAMEBUFFER,B);for(let It=0;It<Le;It++)ys?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,jt.__webglTexture,K,dt+It):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,jt.__webglTexture,K),kt?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ba.__webglTexture,Ee,Yt+It):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ba.__webglTexture,Ee),K!==0?F.blitFramebuffer(Ue,rt,Ce,Se,ke,Tt,Ce,Se,F.COLOR_BUFFER_BIT,F.NEAREST):kt?F.copyTexSubImage3D(Re,Ee,ke,Tt,Yt+It,Ue,rt,Ce,Se):F.copyTexSubImage2D(Re,Ee,ke,Tt,Ue,rt,Ce,Se);T.bindFramebuffer(F.READ_FRAMEBUFFER,null),T.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else kt?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(Re,Ee,ke,Tt,Yt,Ce,Se,Le,zt,wn,Nt.data):G.isCompressedArrayTexture?F.compressedTexSubImage3D(Re,Ee,ke,Tt,Yt,Ce,Se,Le,zt,Nt.data):F.texSubImage3D(Re,Ee,ke,Tt,Yt,Ce,Se,Le,zt,wn,Nt):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ee,ke,Tt,Ce,Se,zt,wn,Nt.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ee,ke,Tt,Nt.width,Nt.height,zt,Nt.data):F.texSubImage2D(F.TEXTURE_2D,Ee,ke,Tt,Ce,Se,zt,wn,Nt);T.pixelStorei(F.UNPACK_ROW_LENGTH,zn),T.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Mt),T.pixelStorei(F.UNPACK_SKIP_PIXELS,ei),T.pixelStorei(F.UNPACK_SKIP_ROWS,Fi),T.pixelStorei(F.UNPACK_SKIP_IMAGES,ga),Ee===0&&G.generateMipmaps&&F.generateMipmap(Re),T.unbindTexture()},this.initRenderTarget=function(A){J.get(A).__webglFramebuffer===void 0&&ee.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ee.setTextureCube(A,0):A.isData3DTexture?ee.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ee.setTexture2DArray(A,0):ee.setTexture2D(A,0),T.unbindTexture()},this.resetState=function(){q=0,Z=0,se=null,T.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}}function ud(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),a=new Set(Object.keys(n[0].morphAttributes)),s={},r={},o=n[0].morphTargetsRelative,c=new gt;let l=0;for(let u=0;u<n.length;++u){const h=n[u];let f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!a.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0;const h=[];for(let f=0;f<n.length;++f){const d=n[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=n[f].attributes.position.count}c.setIndex(h)}for(const u in s){const h=Ep(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in r){const h=r[u][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let b=0;b<r[u].length;++b)d.push(r[u][b][f]);const m=Ep(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}}return c}function Ep(n){let e,t,i,a=-1,s=0;for(let l=0;l<n.length;++l){const u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=u.gpuType),a!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const r=new e(s),o=new Kt(r,t,i);let c=0;for(let l=0;l<n.length;++l){const u=n[l];if(u.isInterleavedBufferAttribute){const h=c/t;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<t;m++){const b=u.getComponent(f,m);o.setComponent(f+h,m,b)}}else r.set(u.array,c);c+=u.count*t}return a!==void 0&&(o.gpuType=a),o}function Ap(n,e){if(e===Wb)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===ef||e===jm){let t=n.getIndex();if(t===null){const s=[],r=n.getAttribute("position");if(r!==void 0){for(let o=0;o<r.count;o++)s.push(o);n.setIndex(s),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}const i=t.count-2,a=[];if(e===ef)for(let s=1;s<=i;s++)a.push(t.getX(0)),a.push(t.getX(s)),a.push(t.getX(s+1));else for(let s=0;s<i;s++)s%2===0?(a.push(t.getX(s)),a.push(t.getX(s+1)),a.push(t.getX(s+2))):(a.push(t.getX(s+2)),a.push(t.getX(s+1)),a.push(t.getX(s)));return a.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(a),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function m3(n){const e=new Map,t=new Map,i=n.clone();return Rg(n,i,function(a,s){e.set(s,a),t.set(a,s)}),i.traverse(function(a){if(!a.isSkinnedMesh)return;const s=a,r=e.get(a),o=r.skeleton.bones;s.skeleton=r.skeleton.clone(),s.bindMatrix.copy(r.bindMatrix),s.skeleton.bones=o.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),i}function Rg(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)Rg(n.children[i],e.children[i],t)}class g3 extends Sr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new y3(t)}),this.register(function(t){return new M3(t)}),this.register(function(t){return new L3(t)}),this.register(function(t){return new k3(t)}),this.register(function(t){return new z3(t)}),this.register(function(t){return new S3(t)}),this.register(function(t){return new T3(t)}),this.register(function(t){return new E3(t)}),this.register(function(t){return new A3(t)}),this.register(function(t){return new _3(t)}),this.register(function(t){return new R3(t)}),this.register(function(t){return new w3(t)}),this.register(function(t){return new P3(t)}),this.register(function(t){return new C3(t)}),this.register(function(t){return new x3(t)}),this.register(function(t){return new Rp(t,ht.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Rp(t,ht.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new D3(t)})}load(e,t,i,a){const s=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const l=fo.extractUrlBase(e);r=fo.resolveURL(l,this.path)}else r=fo.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){a?a(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new xg(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,r,function(u){t(u),s.manager.itemEnd(e)},o)}catch(u){o(u)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,a){let s;const r={},o={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Cg){try{r[ht.KHR_BINARY_GLTF]=new I3(e)}catch(h){a&&a(h);return}s=JSON.parse(r[ht.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){a&&a(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new K3(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,r[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){const h=s.extensionsUsed[u],f=s.extensionsRequired||[];switch(h){case ht.KHR_MATERIALS_UNLIT:r[h]=new v3;break;case ht.KHR_DRACO_MESH_COMPRESSION:r[h]=new N3(s,this.dracoLoader);break;case ht.KHR_TEXTURE_TRANSFORM:r[h]=new F3;break;case ht.KHR_MESH_QUANTIZATION:r[h]=new U3;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(r),l.setPlugins(o),l.parse(i,a)}parseAsync(e,t){const i=this;return new Promise(function(a,s){i.parse(e,t,a,s)})}}function b3(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Jt(n,e,t){const i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const ht={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class x3{constructor(e){this.parser=e,this.name=ht.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,a=t.length;i<a;i++){const s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let a=t.cache.get(i);if(a)return a;const s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let l;const u=new ue(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],jn);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new vg(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new i2(u),l.distance=h;break;case"spot":l=new t2(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Bi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),a=Promise.resolve(l),t.cache.add(i,a),a}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,s=i.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return i._getNodeRef(t.cache,o,c)})}}class v3{constructor(){this.name=ht.KHR_MATERIALS_UNLIT}getMaterialType(){return Hn}extendParams(e,t,i){const a=[];e.color=new ue(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],jn),e.opacity=r[3]}s.baseColorTexture!==void 0&&a.push(i.assignTexture(e,"map",s.baseColorTexture,Vt))}return Promise.all(a)}}class _3{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=Jt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class y3{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Ji:null}extendMaterialParams(e,t){const i=Jt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(a.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const s=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new le(s,s)}return Promise.all(a)}}class M3{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Ji:null}extendMaterialParams(e,t){const i=Jt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class w3{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Ji:null}extendMaterialParams(e,t){const i=Jt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(a)}}class S3{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SHEEN}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Ji:null}extendMaterialParams(e,t){const i=Jt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];if(t.sheenColor=new ue(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const s=i.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],jn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Vt)),i.sheenRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(a)}}class T3{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Ji:null}extendMaterialParams(e,t){const i=Jt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&a.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(a)}}class E3{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_VOLUME}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Ji:null}extendMaterialParams(e,t){const i=Jt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const s=i.attenuationColor||[1,1,1];return t.attenuationColor=new ue().setRGB(s[0],s[1],s[2],jn),Promise.all(a)}}class A3{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IOR}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Ji:null}extendMaterialParams(e,t){const i=Jt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class R3{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Ji:null}extendMaterialParams(e,t){const i=Jt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const s=i.specularColorFactor||[1,1,1];return t.specularColor=new ue().setRGB(s[0],s[1],s[2],jn),i.specularColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Vt)),Promise.all(a)}}class C3{constructor(e){this.parser=e,this.name=ht.EXT_MATERIALS_BUMP}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Ji:null}extendMaterialParams(e,t){const i=Jt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&a.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(a)}}class P3{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?Ji:null}extendMaterialParams(e,t){const i=Jt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&a.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(a)}}class L3{constructor(e){this.parser=e,this.name=ht.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,a=i.textures[e];if(!a.extensions||!a.extensions[this.name])return null;const s=a.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,r)}}class k3{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,i=this.parser,a=i.json,s=a.textures[e];if(!s.extensions||!s.extensions[t])return null;const r=s.extensions[t],o=a.images[r.source];let c=i.textureLoader;if(o.uri){const l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,r.source,c)}}class z3{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,i=this.parser,a=i.json,s=a.textures[e];if(!s.extensions||!s.extensions[t])return null;const r=s.extensions[t],o=a.images[r.source];let c=i.textureLoader;if(o.uri){const l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,r.source,c)}}class Rp{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const a=i.extensions[this.name],s=this.parser.getDependency("buffer",a.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const c=a.byteOffset||0,l=a.byteLength||0,u=a.count,h=a.byteStride,f=new Uint8Array(o,c,l);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(u,h,f,a.mode,a.filter).then(function(d){return d.buffer}):r.ready.then(function(){const d=new ArrayBuffer(u*h);return r.decodeGltfBuffer(new Uint8Array(d),u,h,f,a.mode,a.filter),d})})}else return null}}class D3{constructor(e){this.name=ht.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const a=t.meshes[i.mesh];for(const l of a.primitives)if(l.mode!==ai.TRIANGLES&&l.mode!==ai.TRIANGLE_STRIP&&l.mode!==ai.TRIANGLE_FAN&&l.mode!==void 0)return null;const r=i.extensions[this.name].attributes,o=[],c={};for(const l in r)o.push(this.parser.getDependency("accessor",r[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(const m of h){const b=new ze,g=new C,p=new vn,x=new C(1,1,1),M=new fa(m.geometry,m.material,f);for(let w=0;w<f;w++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,w),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,w),c.SCALE&&x.fromBufferAttribute(c.SCALE,w),M.setMatrixAt(w,b.compose(g,p,x));let v=null;for(const w in c)if(w==="_COLOR_0"){const _=c[w];M.instanceColor=new yl(_.array,_.itemSize,_.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(v===null){const S=M.geometry;v=new gt,v.name=S.name;for(const y in S.attributes)v.setAttribute(y,S.attributes[y]);for(const y in S.morphAttributes)v.morphAttributes[y]=S.morphAttributes[y];S.index!==null&&v.setIndex(S.index),v.morphTargetsRelative=S.morphTargetsRelative;for(const y of S.groups)v.addGroup(y.start,y.count,y.materialIndex);S.boundingBox!==null&&(v.boundingBox=S.boundingBox.clone()),S.boundingSphere!==null&&(v.boundingSphere=S.boundingSphere.clone()),v.drawRange.start=S.drawRange.start,v.drawRange.count=S.drawRange.count,v.userData=Object.assign({},S.userData),M.geometry=v}const _=c[w];v.setAttribute(w,new yl(_.array,_.itemSize,_.normalized))}Pt.prototype.copy.call(M,m),this.parser.assignFinalMaterial(M),d.push(M)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}}const Cg="glTF",Vr=12,Cp={JSON:1313821514,BIN:5130562};class I3{constructor(e){this.name=ht.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Vr),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Cg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const a=this.header.length-Vr,s=new DataView(e,Vr);let r=0;for(;r<a;){const o=s.getUint32(r,!0);r+=4;const c=s.getUint32(r,!0);if(r+=4,c===Cp.JSON){const l=new Uint8Array(e,Vr+r,o);this.content=i.decode(l)}else if(c===Cp.BIN){const l=Vr+r;this.body=e.slice(l,l+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class N3{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ht.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,a=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},c={},l={};for(const u in r){const h=uf[u]||u.toLowerCase();o[h]=r[u]}for(const u in e.attributes){const h=uf[u]||u.toLowerCase();if(r[u]!==void 0){const f=i.accessors[e.attributes[u]],d=ar[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,f){a.decodeDracoFile(u,function(d){for(const m in d.attributes){const b=d.attributes[m],g=c[m];g!==void 0&&(b.normalized=g)}h(d)},o,l,jn,f)})})}}class F3{constructor(){this.name=ht.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const i=Math.cos(e.rotation),a=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*a,e.offset.x,-e.repeat.x*a,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class U3{constructor(){this.name=ht.KHR_MESH_QUANTIZATION}}class Pg extends yr{constructor(e,t,i,a){super(e,t,i,a)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,s=e*a*3+a;for(let r=0;r!==a;r++)t[r]=i[s+r];return t}interpolate_(e,t,i,a){const s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=a-t,h=(i-t)/u,f=h*h,d=f*h,m=e*l,b=m-l,g=-2*d+3*f,p=d-f,x=1-g,M=p-f+h;for(let v=0;v!==o;v++){const w=r[b+v+o],_=r[b+v+c]*u,S=r[m+v+o],y=r[m+v]*u;s[v]=x*w+M*_+g*S+p*y}return s}}const O3=new vn;class B3 extends Pg{interpolate_(e,t,i,a){const s=super.interpolate_(e,t,i,a);return O3.fromArray(s).normalize().toArray(s),s}}const ai={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ar={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Pp={9728:cn,9729:en,9984:Um,9985:Kc,9986:eo,9987:oi},Lp={33071:Vi,33648:ml,10497:hr},Ku={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},uf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Sa={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},G3={CUBICSPLINE:void 0,LINEAR:Po,STEP:Co},Ju={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function H3(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new tn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Na})),n.DefaultMaterial}function Xa(n,e,t){for(const i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Bi(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function V3(n,e,t){let i=!1,a=!1,s=!1;for(let l=0,u=e.length;l<u;l++){const h=e[l];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(a=!0),h.COLOR_0!==void 0&&(s=!0),i&&a&&s)break}if(!i&&!a&&!s)return Promise.resolve(n);const r=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];if(i){const f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;r.push(f)}if(a){const f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;o.push(f)}if(s){const f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;c.push(f)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(c)]).then(function(l){const u=l[0],h=l[1],f=l[2];return i&&(n.morphAttributes.position=u),a&&(n.morphAttributes.normal=h),s&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function W3(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,a=t.length;i<a;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function j3(n){let e;const t=n.extensions&&n.extensions[ht.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Yu(t.attributes):e=n.indices+":"+Yu(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,a=n.targets.length;i<a;i++)e+=":"+Yu(n.targets[i]);return e}function Yu(n){let e="";const t=Object.keys(n).sort();for(let i=0,a=t.length;i<a;i++)e+=t[i]+":"+n[t[i]]+";";return e}function hf(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function q3(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const X3=new ze;class K3{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new b3,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,a=-1,s=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);a=i&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,r=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&a<17||s&&r<98?this.textureLoader=new Zv(this.options.manager):this.textureLoader=new s2(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new xg(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,a=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(r){const o={scene:r[0][a.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:a.asset,parser:i,userData:{}};return Xa(s,o,a),Bi(o,a),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let a=0,s=t.length;a<s;a++){const r=t[a].joints;for(let o=0,c=r.length;o<c;o++)e[r[o]].isBone=!0}for(let a=0,s=e.length;a<s;a++){const r=e[a];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(i[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const a=i.clone(),s=(r,o)=>{const c=this.associations.get(r);c!=null&&this.associations.set(o,c);for(const[l,u]of r.children.entries())s(u,o.children[l])};return s(i,a),a.name+="_instance_"+e.uses[t]++,a}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const a=e(t[i]);if(a)return a}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let a=0;a<t.length;a++){const s=e(t[a]);s&&i.push(s)}return i}getDependency(e,t){const i=e+":"+t;let a=this.cache.get(i);if(!a){switch(e){case"scene":a=this.loadScene(t);break;case"node":a=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":a=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":a=this.loadAccessor(t);break;case"bufferView":a=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":a=this.loadBuffer(t);break;case"material":a=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":a=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":a=this.loadSkin(t);break;case"animation":a=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":a=this.loadCamera(t);break;default:if(a=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!a)throw new Error("Unknown type: "+e);break}this.cache.add(i,a)}return a}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,a=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(a.map(function(s,r){return i.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ht.KHR_BINARY_GLTF].body);const a=this.options;return new Promise(function(s,r){i.load(fo.resolveURL(t.uri,a.path),s,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const a=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+a)})}loadAccessor(e){const t=this,i=this.json,a=this.json.accessors[e];if(a.bufferView===void 0&&a.sparse===void 0){const r=Ku[a.type],o=ar[a.componentType],c=a.normalized===!0,l=new o(a.count*r);return Promise.resolve(new Kt(l,r,c))}const s=[];return a.bufferView!==void 0?s.push(this.getDependency("bufferView",a.bufferView)):s.push(null),a.sparse!==void 0&&(s.push(this.getDependency("bufferView",a.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",a.sparse.values.bufferView))),Promise.all(s).then(function(r){const o=r[0],c=Ku[a.type],l=ar[a.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=a.byteOffset||0,d=a.bufferView!==void 0?i.bufferViews[a.bufferView].byteStride:void 0,m=a.normalized===!0;let b,g;if(d&&d!==h){const p=Math.floor(f/d),x="InterleavedBuffer:"+a.bufferView+":"+a.componentType+":"+p+":"+a.count;let M=t.cache.get(x);M||(b=new l(o,p*d,a.count*d/u),M=new Gl(b,d/u),t.cache.add(x,M)),g=new ua(M,c,f%d/u,m)}else o===null?b=new l(a.count*c):b=new l(o,f,a.count*c),g=new Kt(b,c,m);if(a.sparse!==void 0){const p=Ku.SCALAR,x=ar[a.sparse.indices.componentType],M=a.sparse.indices.byteOffset||0,v=a.sparse.values.byteOffset||0,w=new x(r[1],M,a.sparse.count*p),_=new l(r[2],v,a.sparse.count*c);o!==null&&(g=new Kt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let S=0,y=w.length;S<y;S++){const E=w[S];if(g.setX(E,_[S*c]),c>=2&&g.setY(E,_[S*c+1]),c>=3&&g.setZ(E,_[S*c+2]),c>=4&&g.setW(E,_[S*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,i=this.options,s=t.textures[e].source,r=t.images[s];let o=this.textureLoader;if(r.uri){const c=i.manager.getHandler(r.uri);c!==null&&(o=c)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,i){const a=this,s=this.json,r=s.textures[e],o=s.images[t],c=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=r.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const f=(s.samplers||{})[r.sampler]||{};return u.magFilter=Pp[f.magFilter]||en,u.minFilter=Pp[f.minFilter]||oi,u.wrapS=Lp[f.wrapS]||hr,u.wrapT=Lp[f.wrapT]||hr,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==cn&&u.minFilter!==en,a.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const i=this,a=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const r=a.images[e],o=self.URL||self.webkitURL;let c=r.uri||"",l=!1;if(r.bufferView!==void 0)c=i.getDependency("bufferView",r.bufferView).then(function(h){l=!0;const f=new Blob([h],{type:r.mimeType});return c=o.createObjectURL(f),c});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(b){const g=new un(b);g.needsUpdate=!0,f(g)}),t.load(fo.resolveURL(h,s.path),m,void 0,d)})}).then(function(h){return l===!0&&o.revokeObjectURL(c),Bi(h,r),h.userData.mimeType=r.mimeType||q3(r.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,i,a){const s=this;return this.getDependency("texture",i.index).then(function(r){if(!r)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(r=r.clone(),r.channel=i.texCoord),s.extensions[ht.KHR_TEXTURE_TRANSFORM]){const o=i.extensions!==void 0?i.extensions[ht.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=s.associations.get(r);r=s.extensions[ht.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),s.associations.set(r,c)}}return a!==void 0&&(r.colorSpace=a),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const a=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+i.uuid;let c=this.cache.get(o);c||(c=new ng,Ci.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(o,c)),i=c}else if(e.isLine){const o="LineBasicMaterial:"+i.uuid;let c=this.cache.get(o);c||(c=new tg,Ci.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(o,c)),i=c}if(a||s||r){let o="ClonedMaterial:"+i.uuid+":";a&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=i.clone(),s&&(c.vertexColors=!0),r&&(c.flatShading=!0),a&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return tn}loadMaterial(e){const t=this,i=this.json,a=this.extensions,s=i.materials[e];let r;const o={},c=s.extensions||{},l=[];if(c[ht.KHR_MATERIALS_UNLIT]){const h=a[ht.KHR_MATERIALS_UNLIT];r=h.getMaterialType(),l.push(h.extendParams(o,s,t))}else{const h=s.pbrMetallicRoughness||{};if(o.color=new ue(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],jn),o.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,Vt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),r=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=on);const u=s.alphaMode||Ju.OPAQUE;if(u===Ju.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Ju.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&r!==Hn&&(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new le(1,1),s.normalTexture.scale!==void 0)){const h=s.normalTexture.scale;o.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&r!==Hn&&(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&r!==Hn){const h=s.emissiveFactor;o.emissive=new ue().setRGB(h[0],h[1],h[2],jn)}return s.emissiveTexture!==void 0&&r!==Hn&&l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Vt)),Promise.all(l).then(function(){const h=new r(o);return s.name&&(h.name=s.name),Bi(h,s),t.associations.set(h,{materials:e}),s.extensions&&Xa(a,h,s),h})}createUniqueName(e){const t=Ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,a=this.primitiveCache;function s(o){return i[ht.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return kp(c,o,t)})}const r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],u=j3(l),h=a[u];if(h)r.push(h.promise);else{let f;l.extensions&&l.extensions[ht.KHR_DRACO_MESH_COMPRESSION]?f=s(l):f=kp(new gt,l,t),l.mode===ai.TRIANGLE_STRIP?f=f.then(d=>Ap(d,jm)):l.mode===ai.TRIANGLE_FAN&&(f=f.then(d=>Ap(d,ef))),a[u]={primitive:l,promise:f},r.push(f)}}return Promise.all(r)}loadMesh(e){const t=this,i=this.json,a=this.extensions,s=i.meshes[e],r=s.primitives,o=[];for(let c=0,l=r.length;c<l;c++){const u=r[c].material===void 0?H3(this.cache):this.getDependency("material",r[c].material);o.push(u)}return o.push(t.loadGeometries(r)),Promise.all(o).then(async function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,m=u.length;d<m;d++){const b=u[d],g=r[d];let p;const x=l[d];if(g.mode===ai.TRIANGLES||g.mode===ai.TRIANGLE_STRIP||g.mode===ai.TRIANGLE_FAN||g.mode===void 0){const M=s.isSkinnedMesh===!0,v=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");M&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=M&&v?new Vx(b,x):new ft(b,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(g.mode===ai.LINES)p=new Xx(b,x);else if(g.mode===ai.LINE_STRIP)p=new $f(b,x);else if(g.mode===ai.LINE_LOOP)p=new Kx(b,x);else if(g.mode===ai.POINTS)p=new ig(b,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&W3(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),Bi(p,s),g.extensions&&Xa(a,p,g),t.assignFinalMaterial(p),h.push(p)}for(let d=0,m=h.length;d<m;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return s.extensions&&Xa(a,h[0],s),h[0];const f=new Ye;s.extensions&&Xa(a,f,s),t.associations.set(f,{meshes:e});for(let d=0,m=h.length;d<m;d++)f.add(h[d]);return f})}loadCamera(e){let t;const i=this.json.cameras[e],a=i[i.type];if(!a){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new En(Bl.radToDeg(a.yfov),a.aspectRatio||1,a.znear||1,a.zfar||2e6):i.type==="orthographic"&&(t=new jo(-a.xmag,a.xmag,a.ymag,-a.ymag,a.znear,a.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Bi(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let a=0,s=t.joints.length;a<s;a++)i.push(this._loadNodeShallow(t.joints[a]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(a){const s=a.pop(),r=a,o=[],c=[];for(let l=0,u=r.length;l<u;l++){const h=r[l];if(h){o.push(h);const f=new ze;s!==null&&f.fromArray(s.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Yf(o,c)})}loadAnimation(e){const t=this.json,i=this,a=t.animations[e],s=a.name?a.name:"animation_"+e,r=[],o=[],c=[],l=[],u=[];for(let h=0,f=a.channels.length;h<f;h++){const d=a.channels[h],m=a.samplers[d.sampler],b=d.target,g=b.node,p=a.parameters!==void 0?a.parameters[m.input]:m.input,x=a.parameters!==void 0?a.parameters[m.output]:m.output;b.node!==void 0&&(r.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(m),u.push(b))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){const f=h[0],d=h[1],m=h[2],b=h[3],g=h[4],p=[];for(let M=0,v=f.length;M<v;M++){const w=f[M],_=d[M],S=m[M],y=b[M],E=g[M];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();const R=i._createAnimationTracks(w,_,S,y,E);if(R)for(let k=0;k<R.length;k++)p.push(R[k])}const x=new jv(s,void 0,p);return Bi(x,a),x})}createNodeMesh(e){const t=this.json,i=this,a=t.nodes[e];return a.mesh===void 0?null:i.getDependency("mesh",a.mesh).then(function(s){const r=i._getNodeRef(i.meshCache,a.mesh,s);return a.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let c=0,l=a.weights.length;c<l;c++)o.morphTargetInfluences[c]=a.weights[c]}),r})}loadNode(e){const t=this.json,i=this,a=t.nodes[e],s=i._loadNodeShallow(e),r=[],o=a.children||[];for(let l=0,u=o.length;l<u;l++)r.push(i.getDependency("node",o[l]));const c=a.skin===void 0?Promise.resolve(null):i.getDependency("skin",a.skin);return Promise.all([s,Promise.all(r),c]).then(function(l){const u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,X3)});for(let d=0,m=h.length;d<m;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){const d=u.userData.pivot,m=h[0];u.pivot=new C().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,i=this.extensions,a=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],r=s.name?a.createUniqueName(s.name):"",o=[],c=a._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),s.camera!==void 0&&o.push(a.getDependency("camera",s.camera).then(function(l){return a._getNodeRef(a.cameraCache,s.camera,l)})),a._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(s.isBone===!0?u=new eg:l.length>1?u=new Ye:l.length===1?u=l[0]:u=new Pt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(s.name&&(u.userData.name=s.name,u.name=r),Bi(u,s),s.extensions&&Xa(i,u,s),s.matrix!==void 0){const h=new ze;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!a.associations.has(u))a.associations.set(u,{});else if(s.mesh!==void 0&&a.meshCache.refs[s.mesh]>1){const h=a.associations.get(u);a.associations.set(u,{...h})}return a.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],a=this,s=new Ye;i.name&&(s.name=a.createUniqueName(i.name)),Bi(s,i),i.extensions&&Xa(t,s,i);const r=i.nodes||[],o=[];for(let c=0,l=r.length;c<l;c++)o.push(a.getDependency("node",r[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++){const f=c[u];f.parent!==null?s.add(m3(f)):s.add(f)}const l=u=>{const h=new Map;for(const[f,d]of a.associations)(f instanceof Ci||f instanceof un)&&h.set(f,d);return u.traverse(f=>{const d=a.associations.get(f);d!=null&&h.set(f,d)}),h};return a.associations=l(s),s})}_createAnimationTracks(e,t,i,a,s){const r=[],o=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}Sa[s.path]===Sa.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(Sa[s.path]){case Sa.weights:u=No;break;case Sa.rotation:u=Fo;break;case Sa.translation:case Sa.scale:u=Sl;break;default:switch(i.itemSize){case 1:u=No;break;case 2:case 3:default:u=Sl;break}break}const h=a.interpolation!==void 0?G3[a.interpolation]:Po,f=this._getArrayFromAccessor(i);for(let d=0,m=c.length;d<m;d++){const b=new u(c[d]+"."+Sa[s.path],t.array,f,h);a.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),r.push(b)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=hf(t.constructor),a=new Float32Array(t.length);for(let s=0,r=t.length;s<r;s++)a[s]=t[s]*i;t=a}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const a=this instanceof Fo?B3:Pg;return new a(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function J3(n,e,t){const i=e.attributes,a=new pi;if(i.POSITION!==void 0){const o=t.json.accessors[i.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(a.set(new C(c[0],c[1],c[2]),new C(l[0],l[1],l[2])),o.normalized){const u=hf(ar[o.componentType]);a.min.multiplyScalar(u),a.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const o=new C,c=new C;for(let l=0,u=s.length;l<u;l++){const h=s[l];if(h.POSITION!==void 0){const f=t.json.accessors[h.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){const b=hf(ar[f.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(o)}n.boundingBox=a;const r=new gi;a.getCenter(r.center),r.radius=a.min.distanceTo(a.max)/2,n.boundingSphere=r}function kp(n,e,t){const i=e.attributes,a=[];function s(r,o){return t.getDependency("accessor",r).then(function(c){n.setAttribute(o,c)})}for(const r in i){const o=uf[r]||r.toLowerCase();o in n.attributes||a.push(s(i[r],o))}if(e.indices!==void 0&&!n.index){const r=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});a.push(r)}return mt.workingColorSpace!==jn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${mt.workingColorSpace}" not supported.`),Bi(n,e),J3(n,e,t),Promise.all(a).then(function(){return e.targets!==void 0?V3(n,e.targets,t):n})}var Y3=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var a=WebAssembly.validate(t)?o(e):o(n),s,r=WebAssembly.instantiate(a,{}).then(function(p){s=p.instance,s.exports.__wasm_call_ctors()});function o(p){for(var x=new Uint8Array(p.length),M=0;M<p.length;++M){var v=p.charCodeAt(M);x[M]=v>96?v-97:v>64?v-39:v+4}for(var w=0,M=0;M<p.length;++M)x[w++]=x[M]<60?i[x[M]]:(x[M]-60)*64+x[++M];return x.buffer.slice(0,w)}function c(p,x,M,v,w,_,S){var y=p.exports.sbrk,E=v+3&-4,R=y(E*w),k=y(_.length),I=new Uint8Array(p.exports.memory.buffer);I.set(_,k);var D=x(R,v,w,k,_.length);if(D==0&&S&&S(R,E,w),M.set(I.subarray(R,R+v*w)),y(R-y(0)),D!=0)throw new Error("Malformed buffer data: "+D)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function d(p){var x={object:new Worker(p),pending:0,requests:{}};return x.object.onmessage=function(M){var v=M.data;x.pending-=v.count,x.requests[v.id][v.action](v.value),delete x.requests[v.id]},x}function m(p){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(a)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),M=new Blob([x],{type:"text/javascript"}),v=URL.createObjectURL(M),w=h.length;w<p;++w)h[w]=d(v);for(var w=p;w<h.length;++w)h[w].object.postMessage({});h.length=p,URL.revokeObjectURL(v)}function b(p,x,M,v,w){for(var _=h[0],S=1;S<h.length;++S)h[S].pending<_.pending&&(_=h[S]);return new Promise(function(y,E){var R=new Uint8Array(M),k=++f;_.pending+=p,_.requests[k]={resolve:y,reject:E},_.object.postMessage({id:k,count:p,size:x,source:R,mode:v,filter:w},[R.buffer])})}function g(p){var x=p.data;self.ready.then(function(M){if(!x.id)return self.close();try{var v=new Uint8Array(x.count*x.size);c(M,M.exports[x.mode],v,x.count,x.size,x.source,M.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:v},[v.buffer])}catch(w){self.postMessage({id:x.id,count:x.count,action:"reject",value:w})}})}return{ready:r,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,x,M,v,w){c(s,s.exports.meshopt_decodeVertexBuffer,p,x,M,v,s.exports[l[w]])},decodeIndexBuffer:function(p,x,M,v){c(s,s.exports.meshopt_decodeIndexBuffer,p,x,M,v)},decodeIndexSequence:function(p,x,M,v){c(s,s.exports.meshopt_decodeIndexSequence,p,x,M,v)},decodeGltfBuffer:function(p,x,M,v,w,_){c(s,s.exports[u[w]],p,x,M,v,s.exports[l[_]])},decodeGltfBufferAsync:function(p,x,M,v,w){return h.length>0?b(p,x,M,u[v],l[w]):r.then(function(){var _=new Uint8Array(p*x);return c(s,s.exports[u[v]],_,p,x,M,s.exports[l[w]]),_})}}})();const $3=""+new URL("village-FCowDAm0.glb",import.meta.url).href,ff=9.81,Z3=1e3,Tl=[[1,.25,.07,17],[.7,.7,.1,5.5],[.25,1,.09,3.6],[-.65,.75,.07,2.3]];function Q3(n){return n.map(([e,t,i,a])=>{const s=Math.hypot(e,t)||1,r=2*Math.PI/a;return{dx:e/s,dz:t/s,q:i,k:r,a:i/r,c:Math.sqrt(ff/r)}})}const eS=Q3(Tl);let Lg=eS;const tS=2;function nS(n,e,t,i=Lg){let a=0,s=0,r=0,o=1,c=0,l=0,u=0,h=0,f=1;for(const p of i){const x=p.k*(p.dx*n+p.dz*e-p.c*t),M=Math.cos(x),v=Math.sin(x);a+=p.dx*p.a*M,s+=p.a*v,r+=p.dz*p.a*M,o+=-p.dx*p.dx*p.q*v,c+=p.dx*p.q*M,l+=-p.dx*p.dz*p.q*v,u+=-p.dx*p.dz*p.q*v,h+=p.dz*p.q*M,f+=-p.dz*p.dz*p.q*v}const d=h*l-f*c,m=f*o-u*l,b=u*c-h*o,g=Math.hypot(d,m,b)||1;return{dx:a,dy:s,dz:r,normal:[d/g,m/g,b/g],jacobian:o*f-l*u}}const On={count:128,interval:.1,wavelength:2.2,width:.9,decay:5,amplitude:.12,fullSpeed:8};function iS(){return{...On,sources:new Float32Array(On.count*4),index:0,emits:new Map,head:new Float32Array(4),reach:{box:[0,0,0,0],from:0,until:-1/0}}}function aS(n,e,t,i,a,s=0){if(n.head[0]=e,n.head[1]=t,n.head[2]=a,n.head[3]=i,i<.3||a-(n.emits.get(s)??-1/0)<n.interval-1e-9)return!1;const r=n.index*4;return n.sources[r]=e,n.sources[r+1]=t,n.sources[r+2]=a,n.sources[r+3]=i,n.index=(n.index+1)%n.count,n.emits.set(s,a),n.reach.until=-1/0,!0}const sS=.006;function rS(n,e,t,i,a){const s=[];for(const{sources:r,count:o,amplitude:c,fullSpeed:l,decay:u}of e)for(let h=0;h<o*4;h+=4){const[f,d]=[t-r[h+2],r[h+3]];if(d<=0||f<0)continue;c*Math.min(d/l,1.2)*Math.exp(-f/u)/Math.sqrt(1.7+d/3*f)>sS&&s.push({s:r,j:h,cost:f+Math.hypot(r[h]-i,r[h+1]-a)/10})}s.length>On.count&&(s.sort((r,o)=>r.cost-o.cost).length=On.count),n.count=s.length,n.box=[1/0,1/0,-1/0,-1/0],s.forEach(({s:r,j:o},c)=>{for(let u=0;u<4;u++)n.sources[c*4+u]=r[o+u];const l=.7+r[o+3]/3*(t-r[o+2])+3*On.width;n.box=[Math.min(n.box[0],r[o]-l),Math.min(n.box[1],r[o+1]-l),Math.max(n.box[2],r[o]+l),Math.max(n.box[3],r[o+1]+l)]})}function oS(n,e,t,i,a=0){const s=2*Math.PI/n.wavelength;let r=0,o=0,c=0;const l=n.sources,{reach:u}=n;if(i<u.from||i>u.until){Object.assign(u,{from:i,until:i+.25}),u.box=[1/0,1/0,-1/0,-1/0];for(let b=0;b<n.count*4;b+=4){if(l[b+3]===0)continue;const g=.7+l[b+3]/3*Math.max(0,u.until-l[b+2])+3*n.width;u.box=[Math.min(u.box[0],l[b]-g),Math.min(u.box[1],l[b+1]-g),Math.max(u.box[2],l[b]+g),Math.max(u.box[3],l[b+1]+g)]}}const[h,f,d,m]=u.box;if(e<h||t<f||e>d||t>m)return{h:r,gx:o,gz:c};for(let b=0;b<n.count;b++){const g=b*4,p=l[g+3];if(p===0)continue;const x=i-l[g+2];if(x<a)continue;const M=e-l[g],v=t-l[g+1],w=Math.sqrt(M*M+v*v);if(w<1e-6)continue;const _=.7+p/3*x,S=(w-_)/n.width;if(Math.abs(S)>3)continue;const y=n.amplitude*Math.min(p/n.fullSpeed,1.2)*Math.exp(-x/n.decay)/Math.sqrt(1+_),E=Math.exp(-S*S),R=s*(w-_),k=Math.sin(R),I=Math.cos(R);r+=y*E*k;const D=y*E*(s*I-2*S/n.width*k);o+=D*M/w,c+=D*v/w}return{h:r,gx:o,gz:c}}function El(n,e,t,i,a=0){let s=n,r=e;for(let f=4;f>0;f--){let d=0,m=0;for(const b of Lg){const g=Math.cos(b.k*(b.dx*s+b.dz*r-b.c*t));d+=b.dx*b.a*g,m+=b.dz*b.a*g}s=n-d,r=e-m}const o=nS(s,r,t);let c=o.dy,[l,u,h]=o.normal;if(i){const f=oS(i,s,r,t,a);c+=f.h,l=l/u-f.gx,h=h/u-f.gz,u=1;const d=Math.hypot(l,u,h)||1;l/=d,u/=d,h/=d}return{height:c,nx:l,ny:u,nz:h}}const Et={add:(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],sub:(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],scale:(n,e)=>[n[0]*e,n[1]*e,n[2]*e],dot:(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],cross:(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]]};function bn(n,e){const[t,i,a,s]=n,r=[2*(i*e[2]-a*e[1]),2*(a*e[0]-t*e[2]),2*(t*e[1]-i*e[0])];return[e[0]+s*r[0]+(i*r[2]-a*r[1]),e[1]+s*r[1]+(a*r[0]-t*r[2]),e[2]+s*r[2]+(t*r[1]-i*r[0])]}const zp=n=>[-n[0],-n[1],-n[2],n[3]];function cS(n,e){const[t,i,a,s]=n,[r,o,c,l]=e;return[s*r+t*l+i*c-a*o,s*o-t*c+i*l+a*r,s*c+t*o-i*r+a*l,s*l-t*r-i*o-a*c]}function Dp(n,e=0){return{pos:n,vel:[0,0,0],q:[0,Math.sin(e/2),0,Math.cos(e/2)],omega:[0,0,0]}}function lS(n,e,t,i,a,s=[]){let r=0,o=[0,-n.mass*ff,0],c=[0,0,0];for(const b of n.points){const g=bn(e.q,b),p=Et.add(e.pos,g),x=a(p[0],p[2],i),M=x.height-p[1]+n.offset;if(M<=0)continue;r++;const v=Z3*ff*n.area*Math.min(M,n.maxDepth),w=[x.nx*v,x.ny*v,x.nz*v],_=Et.add(e.vel,Et.cross(e.omega,g)),S=bn(zp(e.q),_),y=Math.min(M/.2,1),E=[-n.drag[0]*S[0]*y,-n.drag[1]*S[1]*y,-n.drag[2]*S[2]*y],R=bn(e.q,E),k=Et.add(w,R);if(n.slap){const I=-Et.dot(_,[x.nx,x.ny,x.nz]);if(I>0){const D=n.slap*I*y;k[0]+=D*x.nx,k[1]+=D*x.ny,k[2]+=D*x.nz}}o=Et.add(o,k),c=Et.add(c,Et.cross(g,k))}for(const[b,g]of s)o=Et.add(o,g),c=Et.add(c,Et.cross(b,g));e.vel=Et.add(e.vel,Et.scale(o,t/n.mass)),e.pos=Et.add(e.pos,Et.scale(e.vel,t));const l=bn(zp(e.q),c),u=[l[0]/n.inertia[0],l[1]/n.inertia[1],l[2]/n.inertia[2]];e.omega=Et.add(e.omega,Et.scale(bn(e.q,u),t));const h=Math.exp(-n.angularDamping*t);e.omega=Et.scale(e.omega,h);const f=cS([e.omega[0],e.omega[1],e.omega[2],0],e.q);let d=[e.q[0]+.5*t*f[0],e.q[1]+.5*t*f[1],e.q[2]+.5*t*f[2],e.q[3]+.5*t*f[3]];const m=Math.hypot(d[0],d[1],d[2],d[3])||1;return e.q=[d[0]/m,d[1]/m,d[2]/m,d[3]/m],r}const qt={mass:900,inertia:[4908,4992,300],area:.95,maxDepth:.6,offset:0,drag:[600,700,80],angularDamping:.5,thrust:4500,maxSteer:.5,prop:[0,-.45,-4.1],scull:450,rudder:300,rudderTop:6},tl=.75;function Aa(n,e,t,i,a=0){const s=[];for(const l of[-3.2,-1.1,1.1,3]){const u=(l===3?.35:.5)*e;s.push([u,-.25,l*n],[-u,-.25,l*n])}const r=t/qt.mass,o=tl*Math.max(1,e/1.1),c=[0,.25,.5,.65,.78,.9,1].map(l=>[kg(l)*e+.05,(-4+8*l)*n]);return{length:n,beam:e,spec:{mass:t,inertia:[qt.inertia[0]*r*n**2,qt.inertia[1]*r*n**2,qt.inertia[2]*r*e**2],points:s,area:qt.area*n*e,maxDepth:qt.maxDepth,offset:qt.offset,drag:[qt.drag[0]*n,qt.drag[1]*n*e,i],angularDamping:qt.angularDamping,slap:a},outline:[...c,...c.map(([l,u])=>[-l,u]).reverse()],stern:[0,0,-4*n+o-tl],bow:[0,0,4*n-.4-o+tl],radius:o}}function uS(n,e=0,t){return t?{...Dp(n,e),hull:t}:Dp(n,e)}function hS(n,e,t,i,a){var d,m;const{spec:s,length:r}=n.hull??gr,o=[qt.prop[0],qt.prop[1],qt.prop[2]*r],c=bn(n.q,o),l=Et.add(n.pos,c),u=a(l[0],l[2],t),h=[];if(u.height>l[1]){const b=qt.thrust*i.throttle*(i.power??1)*(n.boost?$u.push:1),g=i.steer*qt.maxSteer/Math.max(1,(i.power??1)*qt.mass/s.mass)**3,p=bn(n.q,[Math.sin(g),0,Math.cos(g)]);h.push([c,Et.scale(p,b)]);const x=Et.dot(n.vel,bn(n.q,[0,0,1])),M=qt.rudderTop,v=(qt.scull+qt.rudder*Math.max(-M,Math.min(M,x)))*i.steer*(1-Math.abs(i.throttle)),w=bn(n.q,[v/2,0,0]),_=bn(n.q,[0,0,o[2]]);h.push([_,w],[Et.scale(_,-1),Et.scale(w,-1)])}(d=n.hull)!=null&&d.ridden&&pS(n,i.steer,e),n.boost=Math.max(0,(n.boost??0)-e);const f=n.air??0;n.air=lS(s,n,e,t,a,h)?0:f+e,(m=n.hull)!=null&&m.ridden&&!n.air&&f>$u.air&&bn(n.q,[0,1,0])[1]>.7&&(n.boost=$u.lasts)}const $u={air:.9,lasts:2,push:1.35},Zu={most:.5,stiff:30,damp:9},fS={firm:8},dS=.006;function pS(n,e,t){const[i,a]=[bn(n.q,[0,0,1]),bn(n.q,[1,0,0])],s=bn(n.q,[0,1,0]),r=(n.air??0)>.05;n.vel=Et.scale(n.vel,1/(1+dS*Math.hypot(...n.vel)*t));const o=Math.atan2(a[1],s[1]),c=r?0:Zu.most*e*Math.min(1,Uo(n)/12),l=(h,f)=>{n.omega=Et.add(n.omega,Et.scale(h,f*t))};l(i,Zu.stiff*(c-o)-Zu.damp*Et.dot(n.omega,i));const u=Math.asin(Math.max(-1,Math.min(1,i[1])));(r||Math.abs(u)>.35)&&l(a,14*(u-.08)-5*Et.dot(n.omega,a)),r||l([0,1,0],fS.firm*(-1.15*e*Math.min(1,Uo(n)/7)-n.omega[1]))}function Uo(n){return Math.hypot(n.vel[0],n.vel[2])}const kg=n=>n<.5?.6+.15*Math.sin(n*Math.PI):.75*(1-((n-.5)/.5)**2.3)+.025,gr=Aa(1,1,qt.mass,qt.drag[2]);function hd(n){const e=bn(n.q,(n.hull??gr).stern),t=bn(n.q,(n.hull??gr).bow),i=n.pos[0]+e[0],a=n.pos[2]+e[2],s=n.pos[0]+t[0],r=n.pos[2]+t[2],o=s-i,c=r-a;return{ax:i,az:a,bx:s,bz:r,abx:o,abz:c,len2:o*o+c*c||1}}function zg(n,e,t,i,a,s,r=0){const{abx:o,abz:c}=hd(n);let l=e-i,u=t-a,h=Math.hypot(l,u);if(h>=s)return!1;h<1e-6?(l=1,u=0,h=0):(l/=h,u/=h),n.pos[0]+=l*(s-h),n.pos[2]+=u*(s-h);const f=n.vel[0]*l+n.vel[2]*u;if(f<0){const d=-f<r?1:1.3;n.vel[0]-=l*d*f,n.vel[2]-=u*d*f,n.omega[1]+=(o*u-c*l)*f*.02}return!0}const Qu=8,Ic=9,Ip=new WeakMap,Np=(n,e)=>n*65536+e;function mS(n,e,t){if(n.length<50)return n;let i=Ip.get(n);if(!i){Ip.set(n,i=new Map);for(const a of n){const[s,r,o,c]=[a.x-a.r-Ic,a.x+a.r+Ic,a.z-a.r-Ic,a.z+a.r+Ic].map(l=>Math.floor(l/Qu));for(let l=s;l<=r;l++)for(let u=o;u<=c;u++){const h=Np(l,u),f=i.get(h);f?f.push(a):i.set(h,[a])}}}return i.get(Np(Math.floor(e/Qu),Math.floor(t/Qu)))??[]}function gS(n,e){let t=0;const{stern:i,radius:a}=n.hull??gr,s=-i[2]+a;for(const r of mS(e,n.pos[0],n.pos[2])){const o=r.x-n.pos[0],c=r.z-n.pos[2],l=s+r.r;if(o*o+c*c>l*l)continue;const{ax:u,az:h,abx:f,abz:d,len2:m}=hd(n),b=r.x-u,g=r.z-h;let p=(b*f+g*d)/m;p=Math.max(0,Math.min(1,p));const x=u+f*p,M=h+d*p;zg(n,x,M,r.x,r.z,a+r.r)&&t++}return t}function bS(n,e,t,i,a,s,r,o){const c=t-n,l=i-e,u=r-a,h=o-s,f=n-a,d=e-s,m=c*c+l*l||1,b=c*u+l*h,g=u*u+h*h||1,p=c*f+l*d,x=u*f+h*d,M=m*g-b*b;let v=M!==0?Math.max(0,Math.min(1,(b*x-g*p)/M)):0,w=(b*v+x)/g;return w<0?(w=0,v=Math.max(0,Math.min(1,-p/m))):w>1&&(w=1,v=Math.max(0,Math.min(1,(b-p)/m))),{hx:n+c*v,hz:e+l*v,wx:a+u*w,wz:s+h*w}}const xS=1.5;function vS(n,e){let t=0;const{stern:i,radius:a}=n.hull??gr,s=-i[2]+a;for(const r of e){const[o,c]=[(r.x1+r.x2)/2-n.pos[0],(r.z1+r.z2)/2-n.pos[2]];if(Math.hypot(o,c)>s+r.r+Math.hypot(r.x2-r.x1,r.z2-r.z1)/2)continue;const{ax:l,az:u,bx:h,bz:f}=hd(n),{hx:d,hz:m,wx:b,wz:g}=bS(l,u,h,f,r.x1,r.z1,r.x2,r.z2);zg(n,d,m,b,g,a+r.r,xS)&&t++}return t}const sa={half:4.5,run:5.5,lip:2.3,foot:-.6},_S=[],yS=(n,e,t)=>{const[i,a]=[Math.sin(n.yaw),Math.cos(n.yaw)];return[(e-n.x)*a-(t-n.z)*i,(e-n.x)*i+(t-n.z)*a]},Dg=(sa.lip-sa.foot)/(2*sa.run),eh=n=>sa.foot+Dg*(n+sa.run),MS=(n,e,t)=>Math.abs(n-t.x)<14&&Math.abs(e-t.z)<14;function wS(n){var t;let e=!1;for(const i of _S){if(!MS(n.pos[0],n.pos[2],i))continue;const a=4*(((t=n.hull)==null?void 0:t.length)??1);for(const s of[a,a/2,0,-a/2,-a]){const r=Et.add(n.pos,bn(n.q,[0,0,s])),[o,c]=yS(i,r[0],r[2]);if(Math.abs(o)>sa.half+.4||c>sa.run+.3||c<-5.5||r[1]>eh(c)-.75)continue;const[l,u]=[Math.sin(i.yaw),Math.cos(i.yaw)],h=n.vel[0]*l+n.vel[2]*u;if(h>3&&eh(c)-r[1]<1.3){n.pos=[n.pos[0],n.pos[1]+eh(c)-.75-r[1],n.pos[2]],n.vel=[n.vel[0],Math.max(n.vel[1],h*Dg),n.vel[2]];continue}const[f,d]=[sa.half+.4-Math.abs(o),sa.run+.3-c],[m,b]=[Math.sin(i.yaw),Math.cos(i.yaw)],g=Math.sign(o)||1,[p,x,M]=f<d?[b*g,-m*g,f]:[m,b,d];n.pos=[n.pos[0]+p*M,n.pos[1],n.pos[2]+x*M];const v=n.vel[0]*p+n.vel[2]*x;v<0&&(n.vel=[n.vel[0]-1.3*v*p,n.vel[1],n.vel[2]-1.3*v*x]),e=!0}}return e}const ka=[{x:60,z:-110,r:16},{x:86,z:-230,r:34},{x:-140,z:-40,r:12},{x:-200,z:150,r:14},{x:-60,z:120,r:20},{x:200,z:100,r:18},{x:340,z:-60,r:14},{x:500,z:-230,r:22},{x:440,z:330,r:16},{x:179,z:-154,r:10},{x:213,z:-150,r:11},{x:235,z:-174,r:10},{x:230,z:-207,r:11},{x:200,z:-222,r:10},{x:173,z:-212,r:9}],SS={x:200,z:-186},ri={x:-184,z:278,yaw:2.5,rx:10,rz:7,light:[-13,7.5]},nl=(n,e)=>{const[t,i]=[Math.sin(ri.yaw),Math.cos(ri.yaw)];return{x:ri.x+n*i+e*t,z:ri.z-n*t+e*i}},TS=nl(-2,27),ES=[{...nl(-4.5,0),r:7.8},{...nl(4.5,0),r:7.8},{...nl(...ri.light),r:2.9}],Ka={x:292,pylonZ:20,span:180,pierStep:45};[(Ka.x,Ka.pylonZ),...[-1,1].flatMap(n=>Array.from({length:8},(e,t)=>Ka.pylonZ+n*(Ka.span+t*Ka.pierStep)).flatMap(e=>[{x:Ka.x-4,z:e,r:1.6},{x:Ka.x+4,z:e,r:1.6}]))];const Ai=[150,20],fd=480,Bt={x:-300,z0:-200,z1:300,back:-520},AS={z0:-125,z1:-95,x1:-440},RS={z0:236,z1:268,x1:-440},CS=[AS,RS],PS=(n,e,t=0)=>CS.some(i=>n<Bt.x+5&&n>i.x1+t&&e>i.z0+t&&e<i.z1-t),io=276,Fp=(n,e,t=0)=>n>Bt.x+t&&n<Ai[0]-300&&e>Ai[1]&&e<io-t;function LS(n){wS(n);const e=n.pos[0]-Ai[0],t=n.pos[2]-Ai[1];if(PS(n.pos[0],n.pos[2])||Fp(n.pos[0],n.pos[2]))return!1;const i=Math.hypot(e,t),a=fd-tl;if(i<=a)return!1;if(n.pos[2]>=io&&n.pos[2]<io+6&&Fp(n.pos[0],io-1))return n.pos[2]=io-.01,n.vel[2]=Math.min(0,n.vel[2])-.3*Math.max(0,n.vel[2]),!0;const s=e/i,r=t/i;n.pos[0]=Ai[0]+s*a,n.pos[2]=Ai[1]+r*a;const o=n.vel[0]*s+n.vel[2]*r;return o>0&&(n.vel[0]-=s*o*1.3,n.vel[2]-=r*o*1.3),!0}const kS={deck:10.05,foot:0,max:[1.588,13.626,7.123],min:[-1.588,0,-7.123],pillars:[{r:.45,x:-1.32,z:5.24},{r:.45,x:1.32,z:5.24},{r:.45,x:-1.32,z:-5.24},{r:.45,x:1.32,z:-5.24}],receiver:null,stair:null,top:13.626},zS={deck:10.05,foot:0,max:[5.618,15.269,2.019],min:[-5.618,0,-2.019],pillars:[{r:.45,x:-5.06,z:1.67},{r:.45,x:-5.06,z:-1.39},{r:.45,x:-1.69,z:1.67},{r:.45,x:-1.69,z:-1.39},{r:.45,x:1.69,z:1.67},{r:.45,x:1.69,z:-1.39},{r:.45,x:5.06,z:1.67},{r:.45,x:5.06,z:-1.39}],receiver:[0,2.019],stair:null,top:15.269},DS={deck:10.05,foot:0,max:[7.706,17.238,6.926],min:[-7.706,0,-6.926],pillars:[{r:.45,x:-6.71,z:6.57},{r:.45,x:-6.71,z:2.34},{r:.45,x:-6.71,z:-1.9},{r:.45,x:-6.71,z:-6.13},{r:.45,x:-2.24,z:6.57},{r:.45,x:-2.24,z:2.34},{r:.45,x:-2.24,z:-1.9},{r:.45,x:-2.24,z:-6.13},{r:.45,x:2.24,z:6.57},{r:.45,x:2.24,z:2.34},{r:.45,x:2.24,z:-1.9},{r:.45,x:2.24,z:-6.13},{r:.45,x:6.71,z:6.57},{r:.45,x:6.71,z:2.34},{r:.45,x:6.71,z:-1.9},{r:.45,x:6.71,z:-6.13}],receiver:[0,6.926],stair:null,top:17.238},IS={deck:10.05,foot:0,max:[1.663,10.05,3],min:[-1.663,0,-3],pillars:[{r:.45,x:-1.22,z:1.49},{r:.45,x:1.41,z:1.49},{r:.45,x:-1.22,z:-1.49},{r:.45,x:1.41,z:-1.49}],receiver:null,stair:null,top:10.05},NS={deck:10.05,foot:0,max:[1.647,18.373,22.465],min:[-1.647,0,-22.465],pillars:[{r:.49,x:-1.12,z:10.94},{r:.49,x:1.12,z:10.94},{r:.49,x:-1.12,z:-10.94},{r:.49,x:1.12,z:-10.94},{r:.49,x:-1.12,z:15.29},{r:.49,x:1.12,z:15.29},{r:.49,x:-1.12,z:-15.29},{r:.49,x:1.12,z:-15.29},{r:.49,x:-1.12,z:19.53},{r:.49,x:1.12,z:19.53},{r:.49,x:-1.12,z:-19.53},{r:.49,x:1.12,z:-19.53}],receiver:null,stair:null,top:18.373},FS={deck:10.05,foot:0,max:[1.535,10.05,1],min:[-1.535,0,-1],pillars:[],receiver:null,stair:null,top:10.05},US={deck:10.05,foot:0,max:[5.84,17.057,8.273],min:[-5.84,0,-8.273],pillars:[{r:.45,x:-4.71,z:7.36},{r:.45,x:-4.71,z:4.07},{r:.45,x:-4.71,z:.77},{r:.45,x:-4.71,z:-2.52},{r:.45,x:-4.71,z:-5.82},{r:.45,x:-1.57,z:7.36},{r:.45,x:-1.57,z:4.07},{r:.45,x:-1.57,z:.77},{r:.45,x:-1.57,z:-2.52},{r:.45,x:-1.57,z:-5.82},{r:.45,x:1.57,z:7.36},{r:.45,x:1.57,z:4.07},{r:.45,x:1.57,z:.77},{r:.45,x:1.57,z:-2.52},{r:.45,x:1.57,z:-5.82},{r:.45,x:4.71,z:7.36},{r:.45,x:4.71,z:4.07},{r:.45,x:4.71,z:.77},{r:.45,x:4.71,z:-2.52},{r:.45,x:4.71,z:-5.82}],receiver:[0,7.714],stair:null,top:17.057},OS={deck:10.05,foot:0,max:[5.265,16.406,7.42],min:[-5.265,0,-7.42],pillars:[{r:.45,x:-4.24,z:6.57},{r:.45,x:-4.24,z:2.72},{r:.45,x:-4.24,z:-1.12},{r:.45,x:-4.24,z:-4.96},{r:.45,x:0,z:6.57},{r:.45,x:0,z:2.72},{r:.45,x:0,z:-1.12},{r:.45,x:0,z:-4.96},{r:.45,x:4.24,z:6.57},{r:.45,x:4.24,z:2.72},{r:.45,x:4.24,z:-1.12},{r:.45,x:4.24,z:-4.96}],receiver:[0,6.92],stair:null,top:16.406},BS={deck:10.05,foot:0,max:[7.324,16.862,7.773],min:[-7.324,0,-7.773],pillars:[{r:.45,x:-6.24,z:6.92},{r:.45,x:-6.24,z:2.84},{r:.45,x:-6.24,z:-1.24},{r:.45,x:-6.24,z:-5.32},{r:.45,x:-2.08,z:6.92},{r:.45,x:-2.08,z:2.84},{r:.45,x:-2.08,z:-1.24},{r:.45,x:-2.08,z:-5.32},{r:.45,x:2.08,z:6.92},{r:.45,x:2.08,z:2.84},{r:.45,x:2.08,z:-1.24},{r:.45,x:2.08,z:-5.32},{r:.45,x:6.24,z:6.92},{r:.45,x:6.24,z:2.84},{r:.45,x:6.24,z:-1.24},{r:.45,x:6.24,z:-5.32}],receiver:[-.471,7.273],stair:null,top:16.862},GS={deck:10.05,foot:0,max:[5.441,16.932,10.361],min:[-5.441,0,-10.361],pillars:[{r:.45,x:-4.35,z:9.51},{r:.45,x:-4.35,z:6.03},{r:.45,x:-4.35,z:2.54},{r:.45,x:-4.35,z:-.94},{r:.45,x:-4.35,z:-4.42},{r:.45,x:-4.35,z:-7.9},{r:.45,x:0,z:9.51},{r:.45,x:0,z:6.03},{r:.45,x:0,z:2.54},{r:.45,x:0,z:-.94},{r:.45,x:0,z:-4.42},{r:.45,x:0,z:-7.9},{r:.45,x:4.35,z:9.51},{r:.45,x:4.35,z:6.03},{r:.45,x:4.35,z:2.54},{r:.45,x:4.35,z:-.94},{r:.45,x:4.35,z:-4.42},{r:.45,x:4.35,z:-7.9}],receiver:[0,9.861],stair:null,top:16.932},HS={deck:10.05,foot:0,max:[6.388,20.632,8.482],min:[-6.388,0,-8.482],pillars:[{r:.45,x:-5.06,z:7.15},{r:.45,x:-5.06,z:2.76},{r:.45,x:-5.06,z:-1.63},{r:.45,x:-5.06,z:-6.02},{r:.45,x:-1.69,z:7.15},{r:.45,x:-1.69,z:2.76},{r:.45,x:-1.69,z:-1.63},{r:.45,x:-1.69,z:-6.02},{r:.45,x:1.69,z:7.15},{r:.45,x:1.69,z:2.76},{r:.45,x:1.69,z:-1.63},{r:.45,x:1.69,z:-6.02},{r:.45,x:5.06,z:7.15},{r:.45,x:5.06,z:2.76},{r:.45,x:5.06,z:-1.63},{r:.45,x:5.06,z:-6.02}],receiver:[0,7.505],stair:null,top:20.632},VS={deck:10.05,foot:0,max:[7.002,16.111,5.853],min:[-7.002,0,-5.853],pillars:[{r:.45,x:-4.54,z:5.06},{r:.45,x:-4.54,z:1.76},{r:.45,x:-4.54,z:-1.53},{r:.45,x:-4.54,z:-4.82},{r:.45,x:-1.05,z:5.06},{r:.45,x:-1.05,z:1.76},{r:.45,x:-1.05,z:-1.53},{r:.45,x:-1.05,z:-4.82},{r:.45,x:2.44,z:5.06},{r:.45,x:2.44,z:1.76},{r:.45,x:2.44,z:-1.53},{r:.45,x:2.44,z:-4.82},{r:.45,x:5.93,z:5.06},{r:.45,x:5.93,z:1.76},{r:.45,x:5.93,z:-1.53},{r:.45,x:5.93,z:-4.82}],receiver:[2.044,5.412],stair:null,top:16.111},WS={deck:10.05,foot:0,max:[6.912,17.525,7.714],min:[-6.912,0,-7.714],pillars:[{r:.45,x:-5.76,z:7.1},{r:.45,x:-5.76,z:2.98},{r:.45,x:-5.76,z:-1.14},{r:.45,x:-5.76,z:-5.26},{r:.45,x:-1.92,z:7.1},{r:.45,x:-1.92,z:2.98},{r:.45,x:-1.92,z:-1.14},{r:.45,x:-1.92,z:-5.26},{r:.45,x:1.92,z:7.1},{r:.45,x:1.92,z:2.98},{r:.45,x:1.92,z:-1.14},{r:.45,x:1.92,z:-5.26},{r:.45,x:5.76,z:7.1},{r:.45,x:5.76,z:2.98},{r:.45,x:5.76,z:-1.14},{r:.45,x:5.76,z:-5.26}],receiver:[0,7.449],stair:null,top:17.525},jS={deck:10.05,foot:0,max:[6.737,17.125,6.368],min:[-6.737,0,-6.368],pillars:[{r:.45,x:-5.6,z:6.01},{r:.45,x:-5.6,z:2.25},{r:.45,x:-5.6,z:-1.51},{r:.45,x:-5.6,z:-5.28},{r:.45,x:-2.31,z:6.01},{r:.45,x:-2.31,z:2.25},{r:.45,x:-2.31,z:-1.51},{r:.45,x:-2.31,z:-5.28},{r:.45,x:.99,z:6.01},{r:.45,x:.99,z:2.25},{r:.45,x:.99,z:-1.51},{r:.45,x:.99,z:-5.28},{r:.45,x:4.28,z:6.01},{r:.45,x:4.28,z:2.25},{r:.45,x:4.28,z:-1.51},{r:.45,x:4.28,z:-5.28}],receiver:[3.103,6.368],stair:null,top:17.125},qS={deck:10.05,foot:0,max:[4.853,16.128,5.274],min:[-4.853,0,-5.274],pillars:[{r:.45,x:-3.88,z:4.92},{r:.45,x:-3.88,z:1.86},{r:.45,x:-3.88,z:-1.2},{r:.45,x:-3.88,z:-4.25},{r:.45,x:0,z:4.92},{r:.45,x:0,z:1.86},{r:.45,x:0,z:-1.2},{r:.45,x:0,z:-4.25},{r:.45,x:3.88,z:4.92},{r:.45,x:3.88,z:1.86},{r:.45,x:3.88,z:-1.2},{r:.45,x:3.88,z:-4.25}],receiver:[0,5.274],stair:null,top:16.128},XS={deck:10.05,foot:0,max:[7.706,17.238,6.926],min:[-7.706,0,-6.926],pillars:[{r:.45,x:-6.71,z:6.57},{r:.45,x:-6.71,z:2.34},{r:.45,x:-6.71,z:-1.9},{r:.45,x:-6.71,z:-6.13},{r:.45,x:-2.24,z:6.57},{r:.45,x:-2.24,z:2.34},{r:.45,x:-2.24,z:-1.9},{r:.45,x:-2.24,z:-6.13},{r:.45,x:2.24,z:6.57},{r:.45,x:2.24,z:2.34},{r:.45,x:2.24,z:-1.9},{r:.45,x:2.24,z:-6.13},{r:.45,x:6.71,z:6.57},{r:.45,x:6.71,z:2.34},{r:.45,x:6.71,z:-1.9},{r:.45,x:6.71,z:-6.13}],receiver:[0,6.926],stair:null,top:17.238},KS={deck:10.05,foot:0,max:[1.324,18.285,.188],min:[-1.324,0,-.188],pillars:[],receiver:null,stair:null,top:18.285},JS={deck:10.05,foot:0,max:[2.921,15.038,2.921],min:[-2.921,0,-2.921],pillars:[{r:.45,x:-2,z:2},{r:.45,x:-2,z:-2},{r:.45,x:2,z:2},{r:.45,x:2,z:-2}],receiver:[0,2.353],stair:null,top:15.038},YS={deck:10.05,foot:0,max:[8.554,20.091,8.779],min:[-8.554,0,-8.779],pillars:[{r:.45,x:-7.29,z:8.43},{r:.45,x:-7.29,z:4.43},{r:.45,x:-7.29,z:.43},{r:.45,x:-7.29,z:-3.57},{r:.45,x:-7.29,z:-7.57},{r:.45,x:-3.65,z:8.43},{r:.45,x:-3.65,z:4.43},{r:.45,x:-3.65,z:.43},{r:.45,x:-3.65,z:-3.57},{r:.45,x:-3.65,z:-7.57},{r:.45,x:0,z:8.43},{r:.45,x:0,z:4.43},{r:.45,x:0,z:.43},{r:.45,x:0,z:-3.57},{r:.45,x:0,z:-7.57},{r:.45,x:3.65,z:8.43},{r:.45,x:3.65,z:4.43},{r:.45,x:3.65,z:.43},{r:.45,x:3.65,z:-3.57},{r:.45,x:3.65,z:-7.57},{r:.45,x:7.29,z:8.43},{r:.45,x:7.29,z:4.43},{r:.45,x:7.29,z:.43},{r:.45,x:7.29,z:-3.57},{r:.45,x:7.29,z:-7.57}],receiver:[0,8.779],stair:null,top:20.091},$S={deck:10.05,foot:0,max:[15.676,19.756,8.515],min:[-15.676,0,-8.515],pillars:[{r:.45,x:-14.35,z:8.16},{r:.45,x:-14.35,z:3.06},{r:.45,x:-14.35,z:-2.03},{r:.45,x:-14.35,z:-7.13},{r:.45,x:-9.57,z:8.16},{r:.45,x:-9.57,z:3.06},{r:.45,x:-9.57,z:-2.03},{r:.45,x:-9.57,z:-7.13},{r:.45,x:-4.78,z:8.16},{r:.45,x:-4.78,z:3.06},{r:.45,x:-4.78,z:-2.03},{r:.45,x:-4.78,z:-7.13},{r:.45,x:0,z:8.16},{r:.45,x:0,z:3.06},{r:.45,x:0,z:-2.03},{r:.45,x:0,z:-7.13},{r:.45,x:4.78,z:8.16},{r:.45,x:4.78,z:3.06},{r:.45,x:4.78,z:-2.03},{r:.45,x:4.78,z:-7.13},{r:.45,x:9.57,z:8.16},{r:.45,x:9.57,z:3.06},{r:.45,x:9.57,z:-2.03},{r:.45,x:9.57,z:-7.13},{r:.45,x:14.35,z:8.16},{r:.45,x:14.35,z:3.06},{r:.45,x:14.35,z:-2.03},{r:.45,x:14.35,z:-7.13}],receiver:[0,8.515],stair:null,top:19.756},ZS={deck:10.05,foot:0,max:[2.787,15.058,8.159],min:[-2.787,0,-8.159],pillars:[{r:.45,x:-1.94,z:1.23},{r:.45,x:-1.94,z:-3.36},{r:.45,x:-1.94,z:-7.81},{r:.45,x:1.94,z:1.23},{r:.45,x:1.94,z:-3.36},{r:.45,x:1.94,z:-7.81}],receiver:[0,-8.159],stair:{hi:[0,1.46],hiY:9.93,lo:[0,8.03],loY:4.29,width:2.59,yaw:180},top:15.058},QS={deck:10.05,foot:0,max:[4.824,26.685,5.059],min:[-4.824,0,-5.059],pillars:[{r:.45,x:-4.47,z:4.71},{r:.45,x:-4.47,z:0},{r:.45,x:-4.47,z:-4.71},{r:.45,x:0,z:4.71},{r:.45,x:0,z:0},{r:.45,x:0,z:-4.71},{r:.45,x:4.47,z:4.71},{r:.45,x:4.47,z:0},{r:.45,x:4.47,z:-4.71}],receiver:[0,5.059],stair:null,top:26.685},eT={arch_bridge:kS,billboard:zS,bomba:DS,bridge:IS,flyover_bridge:NS,gangway:FS,house_a:US,house_b:OS,house_c:BS,house_d:GS,house_e:HS,house_f:VS,house_g:WS,house_h:jS,kedai:qS,masjid:XS,pole:KS,pondok:JS,restaurant:YS,school:$S,tambing:ZS,tower:QS},tT=eT,nT=.85,pt=2.5,iT=1.75,Ig=new Set(["awang_bro","awang_mamat"]);function aT(n){return Ig.has(n)}function bs(n){return tT[n]??{foot:0,top:0,deck:null,min:[0,0,0],max:[0,0,0],pillars:[],stair:null}}function Al(n,e,t,i,a,s,r,o,c){const l=(n-t)*a,u=(e-i)*a;return[o+l*s+u*r,c-l*r+u*s]}function sT(n,e,t,i,a=qo(n)){const s=bs(n),r=i*Math.PI/180,o=Math.cos(r),c=Math.sin(r),l=(s.min[0]+s.max[0])/2,u=(s.min[2]+s.max[2])/2;return(s.pillars??[]).map(h=>{const[f,d]=Al(h.x,h.z,l,u,a,o,c,e,t);return{x:f,z:d,r:h.r*a}})}function Ng(n,e,t,i,a=pt,s=qo(n)){const r=bs(n);if(!r.stair)return null;const o=i*Math.PI/180,c=Math.cos(o),l=Math.sin(o),u=(r.min[0]+r.max[0])/2,h=(r.min[2]+r.max[2])/2,[f,d]=Al(r.stair.lo[0],r.stair.lo[1],u,h,s,c,l,e,t),[m,b]=Al(r.stair.hi[0],r.stair.hi[1],u,h,s,c,l,e,t),g=Ug(r,n),p=a-g*s,x=p+r.stair.loY*s,M=p+r.stair.hiY*s,v=M===x?0:Math.max(0,Math.min(1,-x/(M-x))),w=f+(m-f)*v,_=d+(b-d)*v;return{x1:w,z1:_,x2:m,z2:b,r:r.stair.width/2*s}}function Fg(n,e,t,i,a,s=qo(n)){const r=bs(n);if(!r.stair)return null;const o=Ng(n,e,t,i,a,s);if(!o)return null;const c=Ug(r,n),u=a-c*s+r.stair.hiY*s;return{lo:[o.x1,o.z1],hi:[o.x2,o.z2],loY:0,hiY:u}}function qo(n){if(Ig.has(n)){const e=bs(n);if(e.top>0)return iT/e.top}return nT}function Ug(n,e){return aT(e)?n.foot:n.deck??n.foot}const df=pt,Gn=n=>{const e=Math.sin(n*91.7)*43758.5;return e-Math.floor(e)},ln={x:-356,z:0,w:15,d:13},Xo=[{x:-338,z:-26,w:8,d:8},{x:-352,z:27,w:9,d:9},{x:-331,z:30,w:7,d:7},{x:-372,z:-24,w:8,d:8},{x:-376,z:18,w:8,d:9},{x:-352,z:172,w:8,d:8,rosak:!0},{x:-354,z:196,w:9,d:8},{x:-334,z:211,w:7,d:7,rosak:!0},{x:-330,z:166,w:7,d:7}],Jl=[{x:-319,z:-44,w:9,d:1,h:.85,jenis:"balak"},{x:-370.4,z:-50,w:2.1,d:2.1,h:.95,jenis:"tunggul"},{x:-373,z:-50,w:2.3,d:2.3,h:1.85,jenis:"tunggul"},{x:-345,z:-66,w:9,d:8,h:4.2,jenis:"batu",panjat:!0},{x:-350.5,z:-61,w:3,d:3,h:1.1,jenis:"batu"},{x:-342,z:184,w:1.2,d:1.2,h:.9,jenis:"peti"},{x:-326,z:192,w:1.2,d:1.2,h:.9,jenis:"peti"}],rT=[{x:-327,z:-30,y:0},{x:-319,z:-48.5,y:0},{x:-373,z:-50,y:1.85},{x:-345,z:-66,y:4.2},{x:-364,z:-38,y:0}],ls=[{x:-399,z:-72,id:"gasing"},{x:-386,z:60,id:"gong"},{x:-312,z:120,id:"tempayan"},{x:-404,z:150,id:"sumpit"},{x:-200,z:-82,id:"gubang"}],Pi={x:-207,z:-74,r:17},Og=[{x:-399,z:-76,r:34,h:12},{x:-398,z:112,r:40,h:9}],th=n=>{const e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)};function Zt(n,e){let t=df+th((-418-n)/70)*17;for(const i of Og)t=Math.max(t,df+i.h*th(1-Math.hypot(n-i.x,e-i.z)/i.r));return t+.12*Math.sin(n*.21)*Math.sin(e*.17)*th((-303-n)/8)}const Ko=(n,e)=>n<Bt.x-.4&&n>-432&&e>Bt.z0+6&&e<Bt.z1-6,po=(n,e)=>{const t=Math.hypot(n-Pi.x,e-Pi.z)/Pi.r;return 1.5*(1-t*t)-.1};function oT(n,e){if(Ko(n,e))return Math.abs(n-ln.x)<ln.w/2&&Math.abs(e-ln.z)<ln.d/2?df+.32:Zt(n,e);const t=po(n,e);return t>.12?t:null}const dd=[{a:[-300,0],b:[-346,0],r:2.4},{a:[-326,0],b:[-326,60],r:1.7},{a:[-326,60],b:[-322,160],r:1.7},{a:[-326,0],b:[-326,-36],r:1.7},{a:[-326,-36],b:[-350,-56],r:1.5},{a:[-350,-56],b:[-385,-70],r:1.4},{a:[-340,184],b:[-302,184],r:2},{a:[-350,45],b:[-385,95],r:1.4}],cT=[[-345,0,44],[-338,188,34],[-345,-66,11],[-372,-50,7],[-319,-46,9],...ls.map(n=>[n.x,n.z,4])],lT=(n,e)=>cT.every(([t,i,a])=>Math.hypot(n-t,e-i)>a)&&dd.every(({a:t,b:i,r:a})=>{const[s,r]=[i[0]-t[0],i[1]-t[1]],o=Math.max(0,Math.min(1,((n-t[0])*s+(e-t[1])*r)/(s*s+r*r)));return Math.hypot(n-t[0]-s*o,e-t[1]-r*o)>a+2.2}),Da=[];for(let n=0;n<1500&&Da.length<430;n++){const[e,t]=[-306-Gn(n)*180,Bt.z0+4+Gn(n+.37)*(Bt.z1-Bt.z0-8)];if(!lT(e,t)||Da.some(a=>Math.hypot(a.x-e,a.z-t)<5))continue;const i=e>-345?n%3===0:n%9===0;Da.push({x:e,z:t,y:Zt(e,t),s:i?.85+Gn(n+.2)*.45:1.15+Gn(n+.7)*1.1,r:Gn(n+.5)*6.28,palma:i})}for(const[n,e]of[[-313,14],[-309,-17],[-364,-14],[-342,14],[-318,176],[-345,205]])Da.push({x:n,z:e,y:Zt(n,e),s:1,r:Gn(n),palma:!0});const pf=new Map;for(const n of Da){const e=`${Math.floor(n.x/8)},${Math.floor(n.z/8)}`;pf.set(e,[...pf.get(e)??[],n])}const Up=.3,mf=(n,e,t,i)=>Math.abs(e-n.x)<n.w/2+i&&Math.abs(t-n.z)<n.d/2+i;function uT(n,e,t,i){let a=i;for(const s of Jl)if(mf(s,n,e,.1)){const r=Zt(s.x,s.z)+s.h;t>=r-.42&&(a=Math.max(a,r))}return a}function Yl(n,e,t){var s;if(n>-290)return!1;if(Jl.some(r=>mf(r,n,e,.22)&&t<Zt(r.x,r.z)+r.h-.42)||Xo.some(r=>mf(r,n,e,Up+.3)))return!0;for(const r of[-1,0,1])for(const o of[-1,1])if(Math.hypot(n-ln.x-r*(ln.w/2-.5),e-o*(ln.d/2-.5))<.55)return!0;const[i,a]=[Math.floor(n/8),Math.floor(e/8)];for(let r=-1;r<2;r++)for(let o=-1;o<2;o++)if((s=pf.get(`${i+r},${a+o}`))!=null&&s.some(c=>Math.hypot(c.x-n,c.z-e)<(c.palma?.25:.42*c.s)+Up))return!0;return!1}const hT=4.09,fT=1.1,dT=.8,pT=hT+1.9,mT=[{name:"tower",path:[[0,-234.2353],[0,-45]],village:0,x:0,yaw:0,z:-234.2353},{name:"house_g",path:[[12.7067,-60.3335],[0,-45]],village:0,x:12.7067,yaw:-90,z:-60.3335},{name:"house_h",path:[[-11.7878,-60.2215],[0,-45]],village:0,x:-11.7878,yaw:90,z:-60.2215},{name:"kedai",path:[[7.4579,-71.8234],[0,-45]],village:0,x:7.4579,yaw:-90,z:-71.8234},{name:"restaurant",path:[[-10.4371,-74.2509],[0,-45]],village:0,x:-10.4371,yaw:90,z:-74.2509},{name:"masjid",path:[[8.8621,-83.4643],[0,-45]],village:0,x:8.8621,yaw:-90,z:-83.4643},{name:"house_f",path:[[-10.9752,-89.3205],[0,-45]],village:0,x:-10.9752,yaw:90,z:-89.3205},{name:"house_c",path:[[9.157,-97.1129],[0,-45]],village:0,x:9.157,yaw:-90,z:-97.1129},{name:"house_h",path:[[-11.7878,-136.3653],[0,-45]],village:0,x:-11.7878,yaw:90,z:-136.3653},{name:"house_g",path:[[9.3067,-139.7997],[0,-45]],village:0,x:9.3067,yaw:-90,z:-139.7997},{name:"pondok",path:[[-4.975,-146.1984],[0,-45]],village:0,x:-4.975,yaw:90,z:-146.1984},{name:"house_f",path:[[7.5752,-153.5466],[0,-45]],village:0,x:7.5752,yaw:-90,z:-153.5466},{name:"house_b",path:[[-8.857,-154.9206],[0,-45]],village:0,x:-8.857,yaw:90,z:-154.9206},{name:"house_b",path:[[8.857,-165.643],[0,-45]],village:0,x:8.857,yaw:-90,z:-165.643},{name:"house_a",path:[[-9.5319,-166.3385],[0,-45]],village:0,x:-9.5319,yaw:90,z:-166.3385},{name:"house_f",path:[[7.5752,-192.317],[0,-45]],village:0,x:7.5752,yaw:-90,z:-192.317},{name:"house_b",path:[[-8.857,-191.3595],[0,-45]],village:0,x:-8.857,yaw:90,z:-191.3595},{name:"house_e",path:[[9.3543,-205.5983],[0,-45]],village:0,x:9.3543,yaw:-90,z:-205.5983},{name:"house_d",path:[[-14.7568,-201.9523],[0,-45]],village:0,x:-14.7568,yaw:90,z:-201.9523},{name:"house_g",path:[[9.3067,-218.8542],[0,-45]],village:0,x:9.3067,yaw:-90,z:-218.8542},{name:"house_h",path:[[-11.7878,-213.1201],[0,-45]],village:0,x:-11.7878,yaw:90,z:-213.1201},{name:"house_b",path:[[-12.257,-226.5209],[0,-45]],village:0,x:-12.257,yaw:90,z:-226.5209},{name:"billboard",path:[[-218.6513,34],[-70,34]],village:2,x:-218.6513,yaw:90,z:34},{name:"pondok",path:[[-218.9352,90],[-70,34]],village:2,x:-218.9352,yaw:90,z:90},{name:"house_g",path:[[-85.7508,21.2934],[-70,34]],village:2,x:-85.7508,yaw:0,z:21.2934},{name:"house_a",path:[[-85.8765,43.5319],[-70,34]],village:2,x:-85.8765,yaw:180,z:43.5319},{name:"house_c",path:[[-87.1729,80.843],[-70,34]],village:2,x:-87.1729,yaw:0,z:80.843},{name:"house_h",path:[[-84.3115,98.3878],[-70,34]],village:2,x:-84.3115,yaw:180,z:98.3878},{name:"restaurant",path:[[-100.0391,23.5628],[-70,34]],village:2,x:-100.0391,yaw:0,z:23.5628},{name:"kedai",path:[[-95.7764,41.4579],[-70,34]],village:2,x:-95.7764,yaw:180,z:41.4579},{name:"house_f",path:[[-101.4225,82.4248],[-70,34]],village:2,x:-101.4225,yaw:0,z:82.4248},{name:"house_g",path:[[-97.7078,102.7067],[-70,34]],village:2,x:-97.7078,yaw:180,z:102.7067},{name:"house_g",path:[[-114.4335,24.6934],[-70,34]],village:2,x:-114.4335,yaw:0,z:24.6934},{name:"house_e",path:[[-106.8824,43.3543],[-70,34]],village:2,x:-106.8824,yaw:180,z:43.3543},{name:"house_e",path:[[-114.5798,80.6458],[-70,34]],village:2,x:-114.5798,yaw:0,z:80.6458},{name:"house_e",path:[[-110.7107,99.3542],[-70,34]],village:2,x:-110.7107,yaw:180,z:99.3542},{name:"house_a",path:[[-127.3471,21.0681],[-70,34]],village:2,x:-127.3471,yaw:0,z:21.0681},{name:"house_a",path:[[-118.4871,43.5319],[-70,34]],village:2,x:-118.4871,yaw:180,z:43.5319},{name:"house_a",path:[[-125.9567,80.4681],[-70,34]],village:2,x:-125.9567,yaw:0,z:80.4681},{name:"house_a",path:[[-121.9684,99.5319],[-70,34]],village:2,x:-121.9684,yaw:180,z:99.5319},{name:"house_d",path:[[-138.6074,22.6432],[-70,34]],village:2,x:-138.6074,yaw:0,z:22.6432},{name:"house_h",path:[[-130.211,42.3878],[-70,34]],village:2,x:-130.211,yaw:180,z:42.3878},{name:"house_b",path:[[-137.2458,81.143],[-70,34]],village:2,x:-137.2458,yaw:0,z:81.143},{name:"house_c",path:[[-134.836,99.1571],[-70,34]],village:2,x:-134.836,yaw:180,z:99.1571},{name:"house_g",path:[[-166.83,24.6934],[-70,34]],village:2,x:-166.83,yaw:0,z:24.6934},{name:"house_g",path:[[-143.1812,43.3067],[-70,34]],village:2,x:-143.1812,yaw:180,z:43.3067},{name:"house_b",path:[[-148.0094,77.743],[-70,34]],village:2,x:-148.0094,yaw:0,z:77.743},{name:"house_b",path:[[-146.4391,98.857],[-70,34]],village:2,x:-146.4391,yaw:180,z:98.857},{name:"house_a",path:[[-178.5747,24.4681],[-70,34]],village:2,x:-178.5747,yaw:0,z:24.4681},{name:"house_a",path:[[-166.8114,43.5319],[-70,34]],village:2,x:-166.8114,yaw:180,z:43.5319},{name:"house_f",path:[[-166.7982,82.4248],[-70,34]],village:2,x:-166.7982,yaw:0,z:82.4248},{name:"house_d",path:[[-166.7526,101.3569],[-70,34]],village:2,x:-166.7526,yaw:180,z:101.3569},{name:"pondok",path:[[-186.8827,29.0249],[-70,34]],village:2,x:-186.8827,yaw:0,z:29.0249},{name:"house_e",path:[[-178.1485,43.3543],[-70,34]],village:2,x:-178.1485,yaw:180,z:43.3543},{name:"house_a",path:[[-179.7506,80.4681],[-70,34]],village:2,x:-179.7506,yaw:0,z:80.4681},{name:"house_a",path:[[-178.1207,99.5319],[-70,34]],village:2,x:-178.1207,yaw:180,z:99.5319},{name:"house_b",path:[[-195.3275,25.143],[-70,34]],village:2,x:-195.3275,yaw:0,z:25.143},{name:"house_h",path:[[-190.4165,42.3878],[-70,34]],village:2,x:-190.4165,yaw:180,z:42.3878},{name:"house_c",path:[[-192.6058,80.843],[-70,34]],village:2,x:-192.6058,yaw:0,z:80.843},{name:"house_b",path:[[-188.7323,98.857],[-70,34]],village:2,x:-188.7323,yaw:180,z:98.857},{name:"house_c",path:[[-207.0094,24.8429],[-70,34]],village:2,x:-207.0094,yaw:0,z:24.8429},{name:"house_f",path:[[-203.2906,41.5752],[-70,34]],village:2,x:-203.2906,yaw:180,z:41.5752},{name:"house_g",path:[[-206.0021,80.6934],[-70,34]],village:2,x:-206.0021,yaw:0,z:80.6934},{name:"house_e",path:[[-200.7163,99.3542],[-70,34]],village:2,x:-200.7163,yaw:180,z:99.3542},{name:"house_b",path:[[-212.4809,102.257],[-70,34]],village:2,x:-212.4809,yaw:180,z:102.257}],gT=[{berth:[0,5.99],name:"Kampong Garang",village:0,x:0,yaw:0,z:-45},{berth:[0,5.99],name:"Kampong Sundar",village:2,x:-70,yaw:90,z:34},{berth:[0,5.99],name:"Kampong Semaun",village:6,x:-293.5,yaw:90,z:0}],bT=JSON.parse('[{"model":"tambing","x":0,"yaw":0,"z":-45},{"model":"tower","x":0,"yaw":0,"z":-234.2353},{"model":"house_g","x":12.7067,"yaw":-90,"z":-60.3335},{"model":"house_h","x":-11.7878,"yaw":90,"z":-60.2215},{"model":"kedai","x":7.4579,"yaw":-90,"z":-71.8234},{"model":"restaurant","x":-10.4371,"yaw":90,"z":-74.2509},{"model":"masjid","x":8.8621,"yaw":-90,"z":-83.4643},{"model":"house_f","x":-10.9752,"yaw":90,"z":-89.3205},{"model":"house_c","x":9.157,"yaw":-90,"z":-97.1129},{"model":"house_h","x":-11.7878,"yaw":90,"z":-136.3653},{"model":"house_g","x":9.3067,"yaw":-90,"z":-139.7997},{"model":"pondok","x":-4.975,"yaw":90,"z":-146.1984},{"model":"house_f","x":7.5752,"yaw":-90,"z":-153.5466},{"model":"house_b","x":-8.857,"yaw":90,"z":-154.9206},{"model":"house_b","x":8.857,"yaw":-90,"z":-165.643},{"model":"house_a","x":-9.5319,"yaw":90,"z":-166.3385},{"model":"house_f","x":7.5752,"yaw":-90,"z":-192.317},{"model":"house_b","x":-8.857,"yaw":90,"z":-191.3595},{"model":"house_e","x":9.3543,"yaw":-90,"z":-205.5983},{"model":"house_d","x":-14.7568,"yaw":90,"z":-201.9523},{"model":"house_g","x":9.3067,"yaw":-90,"z":-218.8542},{"model":"house_h","x":-11.7878,"yaw":90,"z":-213.1201},{"model":"house_b","x":-12.257,"yaw":90,"z":-226.5209},{"model":"bridge","x":0,"yaw":180,"z":-54.5476},{"model":"bridge","x":0,"yaw":180,"z":-59.7726},{"model":"bridge","x":0,"yaw":180,"z":-64.9976},{"model":"bridge","x":0,"yaw":180,"z":-70.2226},{"model":"bridge","x":0,"yaw":180,"z":-75.4476},{"model":"bridge","x":0,"yaw":180,"z":-80.6726},{"model":"bridge","x":0,"yaw":180,"z":-85.8976},{"model":"bridge","x":0,"yaw":180,"z":-91.1226},{"model":"bridge","x":0,"yaw":180,"z":-96.3476},{"model":"bridge","x":0,"yaw":180,"z":-139.3976},{"model":"bridge","x":0,"yaw":180,"z":-144.2726},{"model":"bridge","x":0,"yaw":180,"z":-149.1476},{"model":"bridge","x":0,"yaw":180,"z":-154.0226},{"model":"bridge","x":0,"yaw":180,"z":-158.8976},{"model":"bridge","x":0,"yaw":180,"z":-163.7726},{"model":"bridge","x":0,"yaw":180,"z":-168.6476},{"model":"bridge","x":0,"yaw":180,"z":-173.5226},{"model":"bridge","x":0,"yaw":180,"z":-190.5836},{"model":"bridge","x":0,"yaw":180,"z":-195.8305},{"model":"bridge","x":0,"yaw":180,"z":-201.0773},{"model":"bridge","x":0,"yaw":180,"z":-206.3242},{"model":"bridge","x":0,"yaw":180,"z":-211.5711},{"model":"bridge","x":0,"yaw":180,"z":-216.818},{"model":"bridge","x":0,"yaw":180,"z":-222.0648},{"model":"bridge","x":0,"yaw":180,"z":-227.3117},{"model":"bridge","x":3.825,"yaw":90,"z":-60.3335},{"model":"bridge","x":-3.825,"yaw":-90,"z":-62.859},{"model":"bridge","x":-3.825,"yaw":-90,"z":-91.0579},{"model":"bridge","x":-3.825,"yaw":-90,"z":-139.0028},{"model":"bridge","x":-3.825,"yaw":-90,"z":-201.9523},{"model":"bridge","x":-3.825,"yaw":-90,"z":-215.7577},{"model":"bridge","x":-3.825,"yaw":-90,"z":-226.5209},{"model":"gangway","x":2.125,"yaw":90,"z":-71.8234},{"model":"gangway","x":-2.125,"yaw":-90,"z":-74.2509},{"model":"gangway","x":2.125,"yaw":90,"z":-83.4643},{"model":"gangway","x":2.125,"yaw":90,"z":-97.5133},{"model":"gangway","x":2.125,"yaw":90,"z":-139.7997},{"model":"gangway","x":-2.125,"yaw":-90,"z":-146.1984},{"model":"gangway","x":2.125,"yaw":90,"z":-151.8092},{"model":"gangway","x":-2.125,"yaw":-90,"z":-154.9206},{"model":"gangway","x":2.125,"yaw":90,"z":-165.643},{"model":"gangway","x":-2.125,"yaw":-90,"z":-166.3385},{"model":"gangway","x":2.125,"yaw":90,"z":-190.5796},{"model":"gangway","x":-2.125,"yaw":-90,"z":-191.3595},{"model":"gangway","x":2.125,"yaw":90,"z":-205.5983},{"model":"gangway","x":2.125,"yaw":90,"z":-218.8542},{"model":"flyover_bridge","x":0,"yaw":180,"z":-117.9601},{"model":"arch_bridge","x":0,"yaw":180,"z":-181.9601},{"model":"tambing","x":-70,"yaw":90,"z":34},{"model":"billboard","x":-218.6513,"yaw":90,"z":34},{"model":"pondok","x":-218.9352,"yaw":90,"z":90},{"model":"house_g","x":-85.7508,"yaw":0,"z":21.2934},{"model":"house_a","x":-85.8765,"yaw":180,"z":43.5319},{"model":"house_c","x":-87.1729,"yaw":0,"z":80.843},{"model":"house_h","x":-84.3115,"yaw":180,"z":98.3878},{"model":"restaurant","x":-100.0391,"yaw":0,"z":23.5628},{"model":"kedai","x":-95.7764,"yaw":180,"z":41.4579},{"model":"house_f","x":-101.4225,"yaw":0,"z":82.4248},{"model":"house_g","x":-97.7078,"yaw":180,"z":102.7067},{"model":"house_g","x":-114.4335,"yaw":0,"z":24.6934},{"model":"house_e","x":-106.8824,"yaw":180,"z":43.3543},{"model":"house_e","x":-114.5798,"yaw":0,"z":80.6458},{"model":"house_e","x":-110.7107,"yaw":180,"z":99.3542},{"model":"house_a","x":-127.3471,"yaw":0,"z":21.0681},{"model":"house_a","x":-118.4871,"yaw":180,"z":43.5319},{"model":"house_a","x":-125.9567,"yaw":0,"z":80.4681},{"model":"house_a","x":-121.9684,"yaw":180,"z":99.5319},{"model":"house_d","x":-138.6074,"yaw":0,"z":22.6432},{"model":"house_h","x":-130.211,"yaw":180,"z":42.3878},{"model":"house_b","x":-137.2458,"yaw":0,"z":81.143},{"model":"house_c","x":-134.836,"yaw":180,"z":99.1571},{"model":"house_g","x":-166.83,"yaw":0,"z":24.6934},{"model":"house_g","x":-143.1812,"yaw":180,"z":43.3067},{"model":"house_b","x":-148.0094,"yaw":0,"z":77.743},{"model":"house_b","x":-146.4391,"yaw":180,"z":98.857},{"model":"house_a","x":-178.5747,"yaw":0,"z":24.4681},{"model":"house_a","x":-166.8114,"yaw":180,"z":43.5319},{"model":"house_f","x":-166.7982,"yaw":0,"z":82.4248},{"model":"house_d","x":-166.7526,"yaw":180,"z":101.3569},{"model":"pondok","x":-186.8827,"yaw":0,"z":29.0249},{"model":"house_e","x":-178.1485,"yaw":180,"z":43.3543},{"model":"house_a","x":-179.7506,"yaw":0,"z":80.4681},{"model":"house_a","x":-178.1207,"yaw":180,"z":99.5319},{"model":"house_b","x":-195.3275,"yaw":0,"z":25.143},{"model":"house_h","x":-190.4165,"yaw":180,"z":42.3878},{"model":"house_c","x":-192.6058,"yaw":0,"z":80.843},{"model":"house_b","x":-188.7323,"yaw":180,"z":98.857},{"model":"house_c","x":-207.0094,"yaw":0,"z":24.8429},{"model":"house_f","x":-203.2906,"yaw":180,"z":41.5752},{"model":"house_g","x":-206.0021,"yaw":0,"z":80.6934},{"model":"house_e","x":-200.7163,"yaw":180,"z":99.3542},{"model":"house_b","x":-212.4809,"yaw":180,"z":102.257},{"model":"bridge","x":-79.4026,"yaw":-90,"z":34},{"model":"bridge","x":-84.3376,"yaw":-90,"z":34},{"model":"bridge","x":-89.2726,"yaw":-90,"z":34},{"model":"bridge","x":-94.2076,"yaw":-90,"z":34},{"model":"bridge","x":-99.1426,"yaw":-90,"z":34},{"model":"bridge","x":-104.0776,"yaw":-90,"z":34},{"model":"bridge","x":-109.0126,"yaw":-90,"z":34},{"model":"bridge","x":-113.9476,"yaw":-90,"z":34},{"model":"bridge","x":-118.8826,"yaw":-90,"z":34},{"model":"bridge","x":-123.8176,"yaw":-90,"z":34},{"model":"bridge","x":-128.7526,"yaw":-90,"z":34},{"model":"bridge","x":-133.6876,"yaw":-90,"z":34},{"model":"bridge","x":-138.6226,"yaw":-90,"z":34},{"model":"bridge","x":-143.5576,"yaw":-90,"z":34},{"model":"bridge","x":-148.4926,"yaw":-90,"z":34},{"model":"bridge","x":-165.4136,"yaw":-90,"z":34},{"model":"bridge","x":-170.3204,"yaw":-90,"z":34},{"model":"bridge","x":-175.2272,"yaw":-90,"z":34},{"model":"bridge","x":-180.134,"yaw":-90,"z":34},{"model":"bridge","x":-185.0408,"yaw":-90,"z":34},{"model":"bridge","x":-189.9476,"yaw":-90,"z":34},{"model":"bridge","x":-194.8545,"yaw":-90,"z":34},{"model":"bridge","x":-199.7613,"yaw":-90,"z":34},{"model":"bridge","x":-204.6681,"yaw":-90,"z":34},{"model":"bridge","x":-209.5749,"yaw":-90,"z":34},{"model":"bridge","x":-214.4817,"yaw":-90,"z":34},{"model":"bridge","x":-79.4026,"yaw":-90,"z":90},{"model":"bridge","x":-84.3376,"yaw":-90,"z":90},{"model":"bridge","x":-89.2726,"yaw":-90,"z":90},{"model":"bridge","x":-94.2076,"yaw":-90,"z":90},{"model":"bridge","x":-99.1426,"yaw":-90,"z":90},{"model":"bridge","x":-104.0776,"yaw":-90,"z":90},{"model":"bridge","x":-109.0126,"yaw":-90,"z":90},{"model":"bridge","x":-113.9476,"yaw":-90,"z":90},{"model":"bridge","x":-118.8826,"yaw":-90,"z":90},{"model":"bridge","x":-123.8176,"yaw":-90,"z":90},{"model":"bridge","x":-128.7526,"yaw":-90,"z":90},{"model":"bridge","x":-133.6876,"yaw":-90,"z":90},{"model":"bridge","x":-138.6226,"yaw":-90,"z":90},{"model":"bridge","x":-143.5576,"yaw":-90,"z":90},{"model":"bridge","x":-148.4926,"yaw":-90,"z":90},{"model":"bridge","x":-165.4136,"yaw":-90,"z":90},{"model":"bridge","x":-170.3204,"yaw":-90,"z":90},{"model":"bridge","x":-175.2272,"yaw":-90,"z":90},{"model":"bridge","x":-180.134,"yaw":-90,"z":90},{"model":"bridge","x":-185.0408,"yaw":-90,"z":90},{"model":"bridge","x":-189.9476,"yaw":-90,"z":90},{"model":"bridge","x":-194.8545,"yaw":-90,"z":90},{"model":"bridge","x":-199.7613,"yaw":-90,"z":90},{"model":"bridge","x":-204.6681,"yaw":-90,"z":90},{"model":"bridge","x":-209.5749,"yaw":-90,"z":90},{"model":"bridge","x":-214.4817,"yaw":-90,"z":90},{"model":"bridge","x":-78.2351,"yaw":0,"z":37.2},{"model":"bridge","x":-78.2351,"yaw":0,"z":41.05},{"model":"bridge","x":-78.2351,"yaw":0,"z":82.9125},{"model":"bridge","x":-78.2351,"yaw":0,"z":86.7875},{"model":"bridge","x":-85.7508,"yaw":180,"z":30.175},{"model":"bridge","x":-97.7078,"yaw":0,"z":93.825},{"model":"bridge","x":-127.3471,"yaw":180,"z":30.175},{"model":"bridge","x":-148.0094,"yaw":180,"z":86.175},{"model":"bridge","x":-212.4809,"yaw":0,"z":93.825},{"model":"gangway","x":-85.8765,"yaw":0,"z":36.125},{"model":"gangway","x":-87.5733,"yaw":180,"z":87.875},{"model":"gangway","x":-86.949,"yaw":0,"z":92.125},{"model":"gangway","x":-100.0391,"yaw":180,"z":31.875},{"model":"gangway","x":-95.7764,"yaw":0,"z":36.125},{"model":"gangway","x":-99.6851,"yaw":180,"z":87.875},{"model":"gangway","x":-114.4335,"yaw":180,"z":31.875},{"model":"gangway","x":-106.8824,"yaw":0,"z":36.125},{"model":"gangway","x":-114.5798,"yaw":180,"z":87.875},{"model":"gangway","x":-110.7107,"yaw":0,"z":92.125},{"model":"gangway","x":-118.4871,"yaw":0,"z":36.125},{"model":"gangway","x":-125.9567,"yaw":180,"z":87.875},{"model":"gangway","x":-121.9684,"yaw":0,"z":92.125},{"model":"gangway","x":-138.6074,"yaw":180,"z":31.875},{"model":"gangway","x":-132.8486,"yaw":0,"z":36.125},{"model":"gangway","x":-137.2458,"yaw":180,"z":87.875},{"model":"gangway","x":-134.4356,"yaw":0,"z":92.125},{"model":"gangway","x":-166.83,"yaw":180,"z":31.875},{"model":"gangway","x":-143.1812,"yaw":0,"z":36.125},{"model":"gangway","x":-146.4391,"yaw":0,"z":92.125},{"model":"gangway","x":-178.5747,"yaw":180,"z":31.875},{"model":"gangway","x":-166.8114,"yaw":0,"z":36.125},{"model":"gangway","x":-165.0608,"yaw":180,"z":87.875},{"model":"gangway","x":-166.7526,"yaw":0,"z":92.125},{"model":"gangway","x":-186.8827,"yaw":180,"z":31.875},{"model":"gangway","x":-178.1485,"yaw":0,"z":36.125},{"model":"gangway","x":-179.7506,"yaw":180,"z":87.875},{"model":"gangway","x":-178.1207,"yaw":0,"z":92.125},{"model":"gangway","x":-195.3275,"yaw":180,"z":31.875},{"model":"gangway","x":-193.0541,"yaw":0,"z":36.125},{"model":"gangway","x":-193.0061,"yaw":180,"z":87.875},{"model":"gangway","x":-188.7323,"yaw":0,"z":92.125},{"model":"gangway","x":-207.4097,"yaw":180,"z":31.875},{"model":"gangway","x":-205.028,"yaw":0,"z":36.125},{"model":"gangway","x":-206.0021,"yaw":180,"z":87.875},{"model":"gangway","x":-200.7163,"yaw":0,"z":92.125},{"model":"arch_bridge","x":-156.9601,"yaw":-90,"z":34},{"model":"arch_bridge","x":-156.9601,"yaw":-90,"z":90},{"model":"flyover_bridge","x":-78.2351,"yaw":0,"z":61.975},{"model":"tambing","x":-293.5,"yaw":90,"z":0}]'),xT=[{x:0,yaw:-90,z:-239.4354},{x:20.1636,yaw:180,z:-60.3335},{x:-18.1006,yaw:0,z:-60.2215},{x:12.8408,yaw:0,z:-71.8234},{x:-18.7992,yaw:0,z:-74.2509},{x:15.6492,yaw:0,z:-83.4643},{x:16.6641,yaw:180,z:-97.1129},{x:-18.1006,yaw:180,z:-136.3653},{x:-16.064,yaw:0,z:-154.9206},{x:-17.4639,yaw:0,z:-166.3385},{x:-16.064,yaw:180,z:-191.3595},{x:-19.464,yaw:180,z:-226.5209},{x:-85.7508,yaw:90,z:13.8365},{x:-87.1729,yaw:90,z:73.336},{x:-100.0391,yaw:-90,z:15.2007},{x:-101.4225,yaw:-90,z:76.5498},{x:-97.7078,yaw:90,z:110.1636},{x:-106.8824,yaw:90,z:51.464},{x:-114.5798,yaw:90,z:72.5361},{x:-110.7107,yaw:-90,z:107.4639},{x:-118.4871,yaw:-90,z:51.464},{x:-121.9684,yaw:90,z:107.464},{x:-130.211,yaw:-90,z:48.7006},{x:-137.2458,yaw:-90,z:73.936},{x:-146.4391,yaw:90,z:106.064},{x:-166.8114,yaw:-90,z:51.464},{x:-166.7982,yaw:90,z:76.5498},{x:-178.1485,yaw:-90,z:51.464},{x:-179.7506,yaw:90,z:72.5361},{x:-178.1207,yaw:90,z:107.464},{x:-190.4165,yaw:90,z:48.7006},{x:-188.7323,yaw:-90,z:106.064},{x:-207.0094,yaw:90,z:17.3359},{x:-206.0021,yaw:90,z:73.2365},{x:-200.7163,yaw:-90,z:107.4639},{x:-212.4809,yaw:-90,z:109.464}],vT=1,_T={buildings:mT,docks:gT,instances:bT,moored:xT,version:vT};function yT(n){const e=bs(n).receiver;return e?{x:e[0],z:e[1]}:null}const pa=_T;function Bg(n){return{name:n.name,pos:[n.x,0,n.z],yaw:n.yaw*Math.PI/180,size:[4,.5,14],berth:n.berth??[0,pT]}}function MT(n=pa){return n.docks.map(Bg)}function wT(n=pa){const e=new Map,t=i=>{let a=e.get(i);return a||(a={docks:[],buildings:[]},e.set(i,a)),a};for(const i of n.docks)t(i.village).docks.push(Bg(i));for(const i of n.buildings)t(i.village).buildings.push({name:i.name,x:i.x,z:i.z,yaw:i.yaw,path:i.path});return[...e.entries()].sort((i,a)=>i[0]-a[0]).map(([,i])=>i)}function Gg(n=pa){const e=[...ka,...ES],t=[];for(const a of n.instances)if(e.push(...sT(a.model,a.x,a.z,a.yaw)),a.model==="tambing"){const s=Ng("tambing",a.x,a.z,a.yaw);if(!s)continue;const r=(s.r+dT)/Math.hypot(s.x2-s.x1,s.z2-s.z1);t.push({...s,x1:s.x1+(s.x2-s.x1)*r,z1:s.z1+(s.z2-s.z1)*r})}for(const a of n.moored){const s=a.yaw*Math.PI/180;for(const r of[-2.6,0,2.6])e.push({x:a.x+Math.sin(s)*r,z:a.z+Math.cos(s)*r,r:.7})}const i=n.docks.map(a=>Fg("tambing",a.x,a.z,a.yaw,pt));return{colliders:e,walls:t,stairs:i}}const pd=new Set(["bridge","gangway","tambing","arch_bridge","flyover_bridge"]),An=.5,Hg=.4,Op=2,Bp={arch_bridge:[[0,2],[1.7,2],[6,0]],flyover_bridge:[[0,3.9],[4,3.9],[8.5,3.5],[19,0]]};function Jo(n,e,t,i,a=0){const s=bs(n),r=qo(n),o=i*Math.PI/180,c=(s.max[0]-s.min[0])/2*r+a,l=(s.max[2]-s.min[2])/2*r+a;return{x:e,z:t,cos:Math.cos(o),sin:Math.sin(o),hx:c,hz:l}}function md(n,e,t,i=0){const a=e-n.x,s=t-n.z;return Math.abs(a*n.cos-s*n.sin)<=n.hx+i&&Math.abs(a*n.sin+s*n.cos)<=n.hz+i}function ST(n){const e=yT(n.name);if(!e)return[n.x,n.z];const t=bs(n.name),i=n.yaw*Math.PI/180,a=(t.min[0]+t.max[0])/2,s=(t.min[2]+t.max[2])/2;return Al(e.x,e.z,a,s,qo(n.name),Math.cos(i),Math.sin(i),n.x,n.z)}const gd=(n,e)=>(n+32768)*65536+(e+32768),Vg=(n,e)=>gd(Math.round(n/An),Math.round(e/An)),TT=n=>[(Math.floor(n/65536)-32768)*An,(n%65536-32768)*An];function ET(n){const e=new Set;for(const t of n.instances){if(!pd.has(t.model))continue;const i=Jo(t.model,t.x,t.z,t.yaw,Hg),a=Math.hypot(i.hx,i.hz);for(let s=Math.floor((i.x-a)/An);s<=Math.ceil((i.x+a)/An);s++)for(let r=Math.floor((i.z-a)/An);r<=Math.ceil((i.z+a)/An);r++)md(i,s*An,r*An)&&e.add(gd(s,r))}return e}function AT(n,e){const t=new Map;if(!n.has(e))return t;t.set(e,e);const i=[e];for(let a=0;a<i.length;a++){const s=i[a];for(let r=-1;r<=1;r++)for(let o=-1;o<=1;o++){const c=s+r*65536+o;!r&&!o||!n.has(c)||t.has(c)||r&&o&&(!n.has(s+r*65536)||!n.has(s+o))||(t.set(c,s),i.push(c))}}return t}function RT(n,e){const t=Math.ceil(Op/An),i=Math.round(e[0]/An),a=Math.round(e[1]/An);let s,r=Op;for(let o=i-t;o<=i+t;o++)for(let c=a-t;c<=a+t;c++){const l=gd(o,c),u=Math.hypot(o*An-e[0],c*An-e[1]);n.has(l)&&u<=r&&(r=u,s=l)}return s}function CT(n,e,t){const i=Math.ceil(Math.hypot(t[0]-e[0],t[1]-e[1])/(An/2));for(let a=1;a<i;a++)if(!n.has(Vg(e[0]+(t[0]-e[0])*a/i,e[1]+(t[1]-e[1])*a/i)))return!1;return!0}function PT(n,e,t){const i=[t];for(let o=t;e.get(o)!==o;)i.push(o=e.get(o));const s=i.filter((o,c)=>c===0||c===i.length-1||o-i[c-1]!==i[c+1]-o).map(TT),r=[s[0]];for(let o=0;o<s.length-1;){let c=o+1;for(;c+1<s.length&&CT(n,s[o],s[c+1]);)c++;r.push(s[c]),o=c}return r}function LT(n=pa){const e=ET(n);return n.docks.map(t=>{const i=Fg("tambing",t.x,t.z,t.yaw,pt),a=i?[i.hi[0],i.hi[1]]:[t.x,t.z],s=AT(e,Vg(a[0],a[1])),r=[];for(const o of n.buildings){if(o.village!==t.village)continue;const c=ST(o),l=RT(s,c);if(l===void 0)continue;const u=PT(e,s,l).slice(0,-1);r.push({centre:[o.x,o.z],path:[[o.x,o.z],c,...u]})}return{wait:a,buildings:r}})}const kT=(n=pa)=>n.instances.filter(e=>Bp[e.model]).map(e=>({...Jo(e.model,e.x,e.z,e.yaw),prof:Bp[e.model]})),zT=kT();function DT(n,e,t=zT){for(const i of t){const a=n-i.x,s=e-i.z;if(Math.abs(a*i.cos-s*i.sin)>i.hx+Hg)continue;const r=Math.abs(a*i.sin+s*i.cos);for(let o=1;o<i.prof.length;o++){const[c,l]=i.prof[o-1],[u,h]=i.prof[o];if(r<=u)return l+(h-l)*(r-c)/(u-c)}}return 0}const[IT,Gp,Qs]=[.25,.35,16],gf=new Map;for(const{model:n,x:e,z:t,yaw:i}of pa.instances){if(!pd.has(n))continue;const a=Jo(n,e,t,i);if(a.hx-=IT,n==="tambing"){const[r,o]=[a.hz+Gp,1.3];a.x-=a.sin*(r-o)/2,a.z-=a.cos*(r-o)/2,a.hz=(r+o)/2}else a.hz+=Gp;const s=Math.hypot(a.hx,a.hz);for(let r=Math.floor((a.x-s)/Qs);r<=Math.floor((a.x+s)/Qs);r++)for(let o=Math.floor((a.z-s)/Qs);o<=Math.floor((a.z+s)/Qs);o++)gf.set(`${r},${o}`,[...gf.get(`${r},${o}`)??[],a])}const Wg=Gg().stairs.map(n=>n&&{...n,half:fT-.2}),NT=.86;function FT(n,e){var i;for(const a of Wg){if(!a||Math.abs(n-a.hi[0])+Math.abs(e-a.hi[1])>14)continue;const[s,r]=[a.lo[0]-a.hi[0],a.lo[1]-a.hi[1]],o=Math.hypot(s,r),c=((n-a.hi[0])*s+(e-a.hi[1])*r)/o**2;if(c>=0&&c<=NT&&Math.abs((n-a.hi[0])*r-(e-a.hi[1])*s)/o<a.half)return a.hiY*(1-c)}const t=oT(n,e);return t!==null?t:(i=gf.get(`${Math.floor(n/Qs)},${Math.floor(e/Qs)}`))!=null&&i.some(a=>md(a,n,e))?pt+DT(n,e):null}function kn(n,e,t){const i=FT(n,e);return i===null?null:Ko(n,e)?uT(n,e,t,i):i}const UT=(n,e,t)=>{const i=kn(e,t,n.y);return i!==null&&i<=n.y+.45&&!Yl(e,t,n.y)};function sr(n,e,t,i){const a=Math.max(1,Math.ceil(Math.hypot(e,t)/.12)),[s,r]=[n.x,n.z],o=(c,l)=>UT(n,c,l)&&!(i!=null&&i(c,l));for(let c=0;c<a;c++){const[l,u]=[n.x+e/a,n.z+t/a];if(o(l,u))[n.x,n.z]=[l,u];else if(o(l,n.z))n.x=l;else if(o(n.x,u))n.z=u;else break;if(!n.udara){const h=kn(n.x,n.z,n.y);h<n.y-.5?n.udara=!0:n.y=h}}return Math.hypot(n.x-s,n.z-r)}function jg(n,e){if(!n.udara)return!1;n.vy-=15*e,n.y+=n.vy*e;const t=kn(n.x,n.z,n.y)??0;return n.vy>0||n.y>t?!1:(Object.assign(n,{y:t,vy:0,udara:!1}),!0)}function OT(n){const e=Wg[n];return{hi:e.hi,lo:e.lo,yaw:Math.atan2(e.hi[0]-e.lo[0],e.hi[1]-e.lo[1])}}const BT=[...pa.buildings.map(n=>Jo(n.name,n.x,n.z,n.yaw,-1.1)),...Xo.map(n=>({x:n.x,z:n.z,cos:1,sin:0,hx:n.w/2,hz:n.d/2}))].filter(n=>n.hx>0&&n.hz>0);function GT(n,e,t,i){const a=BT.filter(s=>Math.hypot(s.x-n,s.z-e)<i+s.hx+s.hz);for(let s=.6;s<i;s+=.3)if(a.some(r=>md(r,n-Math.sin(t)*s,e-Math.cos(t)*s,.3)))return Math.max(1.5,s-.3);return i}const Oo=ka[1],Bo={x:Oo.x+32,z:Oo.z,yaw:Math.PI/2},[Hp,Vp]=[Math.sin(Bo.yaw),Math.cos(Bo.yaw)],mo=(n,e)=>[Bo.x+n*Vp+e*Hp,Bo.z-n*Hp+e*Vp],il=[[0,.95],[.25,.92],[.5,.8],[.7,.64],[.86,.45],[.95,.18],[1,-.1]];function bd(n){const e=Math.max(1,il.findIndex(([r])=>r>=n)),[[t,i],[a,s]]=[il[e-1],il[e]];return i+(s-i)*(Math.min(1,n)-t)/(a-t)}const Ei={v:Oo.x-Bo.x,r:Oo.r};bd((-2.6-Ei.v)/Ei.r)+.08;const HT=[{a:[-5,12.6],b:[5,12.6],doors:[[5,1.4]],windows:[[2.2,1.8],[8.1,1.7]]},{a:[-5,6],b:[5,6],doors:[[5,1.3]],windows:[[2,1.5],[8.1,1.5]]},{a:[-5,10.2],b:[-5,12.6],windows:[[1.2,1.1]]},{a:[5,6],b:[5,12.6],windows:[[3.3,1.8]]},{a:[1.7,6],b:[1.7,12.6],doors:[[3.3,1.2]],inside:!0},{a:[-5,6],b:[-5,10.2],doors:[[2.2,1.4]],inside:!0},{a:[-9.4,10.2],b:[-5,10.2],windows:[[2.1,1.8]]},{a:[-9.4,6],b:[-5,6],doors:[[3.3,1.1]]},{a:[-9.4,6],b:[-9.4,10.2],windows:[[2.6,1.4]]}],VT={bed:{u:3.95,v:11,w:1.7,d:2.3},wardrobe:{u:4.6,v:6.7,w:.6,d:1.1},kitchen:{u:-9,v:7.8,w:.7,d:2.6},fridge:{u:-8.98,v:9.65,w:.7,d:.72},table:{u:-7,v:8.6,w:1.3,d:.9},desk:{u:-3.1,v:6.42,w:1.7,d:.6},coffee:{u:-2.85,v:10.95,w:.6,d:1.15},plant:{u:-4.55,v:9.55,w:.42,d:.42},bedside:{u:2.8,v:11.95,w:.42,d:.42},dresser:{u:3.1,v:6.38,w:1.15,d:.46},parasol:{u:-8.4,v:13.2,w:1.15,d:1.15},crates:{u:-10.2,v:15.1,w:1.1,d:1.1},sofa:{u:-4.45,v:11,w:.85,d:2},shelf:{u:1.35,v:11.3,w:.45,d:1.7},cabinet:{u:1.44,v:7.35,w:.42,d:1.96},bench:{u:-5.6,v:14.6,w:.6,d:2},pots:{u:6.3,v:14.9,w:.8,d:1.8}},qg=Array.from({length:84},(n,e)=>{const t=e*2.399963,i=22+9.4*Math.sqrt((e+.5)/84);return{u:Math.cos(t)*i,v:Ei.v+Math.sin(t)*i,s:.75+.5*(e*.618%1),r:t*1.7,kind:i<27.5?"palm":"mangrove"}}).filter(n=>!(Math.abs(n.u)<5&&n.v>Ei.v)&&(n.kind==="mangrove"||Math.floor(n.r)%2===0)),Xg=[[-10,-27,6.4,.9],[11,-23,5.6,.7],[-13,-41,26,2.2],[3,-47,6,.5],[14,-39,6.8,1],[-4,-37,5.8,.8]].map(([n,e,t,i],a)=>({u:n,v:e,h:t,lean:i,r:a*1.3})),Si={u:0,v:-19,r:.8},WT=[.7,2.4,4.3].map(n=>({u:Si.u+Math.cos(n)*2.6,v:Si.v+Math.sin(n)*2.6,turn:n})),jT={u:-5.4,v:-14.6,w:3.6,d:2.6},Ja={u:7,v:-31,w:3.6,d:2.4},[qT]=[.27,.42];function XT({a:n,b:e,doors:t=[]}){const i=Math.hypot(e[0]-n[0],e[1]-n[1]),s=[0,...t.flatMap(([r,o])=>[r-o/2,r+o/2]).sort((r,o)=>r-o),i];return s.flatMap((r,o)=>o%2||s[o+1]-r<.01?[]:[[r,s[o+1]]])}const KT=HT.map(n=>{const e=Math.hypot(n.b[0]-n.a[0],n.b[1]-n.a[1]);return{a:n.a,du:(n.b[0]-n.a[0])/e,dv:(n.b[1]-n.a[1])/e,parts:XT(n)}}),JT=Object.values(VT);function YT(n,e,t=qT){const i=(s,r,o)=>Math.abs(s-o.u)<o.w/2+t&&Math.abs(r-o.v)<o.d/2+t,a=(s,r,o,c)=>Math.hypot(s-o.u,r-o.v)<c+t;return JT.some(s=>i(n,e,s))||i(n,e,jT)||i(n,e,Ja)||a(n,e,Si,Si.r)||WT.some(s=>a(n,e,s,.55))||qg.some(s=>a(n,e,s,(s.kind==="palm"?.2:.9)*s.s))||Xg.some(s=>a(n,e,s,.17))?!0:KT.some(({a:s,du:r,dv:o,parts:c})=>{const l=(n-s[0])*r+(e-s[1])*o;return c.some(([u,h])=>{const f=Math.max(u,Math.min(h,l));return Math.hypot(n-s[0]-r*f,e-s[1]-o*f)<t+.08})})}const $T=n=>Math.hypot(...n),Wp=[[-.086,0,0],[.086,0,0],[-.182,.405,0],[.182,.405,0],[0,.22,.14],[0,.68,0],[-.23,-.07,.04],[.23,-.07,.04],[-.086,-.39,0],[.086,-.39,0],[-.086,-.8,0],[.086,-.8,0]],[ZT,QT,eE,jp,tE]=[0,2,6,8,10],nE=(n,e)=>$T(Et.sub(Wp[n],Wp[e]));[...[0,1,2,3,4,5].flatMap(n=>[0,1,2,3,4,5].filter(e=>e>n).map(e=>[n,e])),...[0,1].flatMap(n=>[[QT+n,eE+n],[ZT+n,jp+n],[jp+n,tE+n]])].map(([n,e])=>[n,e,nE(n,e)]);const bf=["#1d1a17","#ffffff","#c8302a","#f08a1d","#ffd23f","#3f9a47","#22a7c4","#234f9e","#7d3fb0","#ec5aa0","#8a5a34","#9aa3ab",""],Kg=[.012,.028,.06,.12],go=1.5,Wr="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",qp=511;function iE(n){return n.split(".").flatMap(e=>{const[t,i]=[Wr.indexOf(e[0]),Wr.indexOf(e[1])];if(!/^[\w-]{5,}$/.test(e)||e.length%3!==2||t>=bf.length||i>=Kg.length)return[];const a=[];for(let s=2;s<e.length;s+=3){const r=Wr.indexOf(e[s])*4096+Wr.indexOf(e[s+1])*64+Wr.indexOf(e[s+2]);a.push([(r>>9)/qp,(r&511)/qp])}return[{ink:t,nib:i,pts:a}]})}wT().flatMap(n=>n.buildings);const aE=n=>({...n,spec:{...n.spec,points:n.spec.points.map(([e,t,i])=>[e*1.8,t,i]),inertia:[n.spec.inertia[0],n.spec.inertia[1],n.spec.inertia[2]*3]}}),Di={plank:{name:"Village perahu",about:"4 seats, 8 m",price:0,seats:4,shape:gr},temuai:{name:"Long temuai",about:"6 seats, 10 m, steady but slow to turn",price:6e4,seats:6,shape:Aa(1.25,1.08,1250,88),paint:{strake:"#2c8c8a",band:"#c65a2e",stripe:"#f0e6cf",inside:"#caa56a",seat:"#d9a35c"}},speed:{name:"Fibreglass speedboat",about:"5 seats, 7.5 m, quick and handy",price:7e4,seats:5,shape:Aa(.94,1.12,840,78),paint:{strake:"#f2f1ec",band:"#e9a21c",stripe:"#c8302a",wood:"#e6e4dc",inside:"#dfe3e2",seat:"#c9cfd0"}},racer:{name:"Slim racer",about:"2 seats, light and fast",price:8e4,seats:2,shape:Aa(1.06,.92,740,70),paint:{strake:"#a8382b",band:"#23303f",stripe:"#f0e6cf",inside:"#6f9aa8",seat:"#c98a4b"}},tourist:{name:"River cruise boat",about:"12 seats and a canopy, 12 m, too wide for the lanes",price:18e4,seats:12,roofed:!0,shape:Aa(1.5,1.5,2300,92),paint:{strake:"#20407a",band:"#16294d",stripe:"#f2efe4",wood:"#e8e4d8",inside:"#cfd8dc",seat:"#c98a4b",canopy:"#2b5fa3"}},regatta:{name:"Regatta perahu",about:"crew of 14 with paddles, 14 m: no passengers, no fuel",price:12e4,seats:0,paddled:.5,shape:Aa(1.75,.9,1500,90),paint:{strake:"#f0c22e",band:"#1a1a1a",stripe:"#f4f1e6",wood:"#8a4f28",inside:"#8a5a34",seat:"#b98350"}},seaplane:{name:"Seaplane",about:"4 seats under a wing, 8 m: takes off and lands on the river. Tourists pay 3 times as much to fly",price:5e5,seats:4,roofed:!0,wings:{power:1.3,thirst:2},shape:aE(Aa(1,1,950,62)),paint:{strake:"#f4f1e6",band:"#d8432b",stripe:"#1f3a5f",wood:"#e6e4dc",inside:"#dfe3e2",seat:"#b5653a",canopy:"#f2b824",cowl:"#d8432b"}},jetski:{name:"Jet ski",about:"rider only, 3.2 m, the fastest thing on the river: she leaps over waves",price:9e4,seats:0,jet:{power:.66,thirst:1.1},shape:{...Aa(.4,.8,380,15,330),ridden:!0},paint:{strake:"#f4f5f6",band:"#0f8fb8",stripe:"#ff5a1f",wood:"#1b1e23",bottom:"#1b1e23",inside:"#2a2f36",seat:"#16181c"}}};function Jg(n,e,t,i){n.save(),n.lineCap=n.lineJoin="round",n.scale(t/go,i);for(const{ink:a,nib:s,pts:r}of typeof e=="string"?iE(e):e){n.globalCompositeOperation=bf[a]?"source-over":"destination-out",n.strokeStyle=n.fillStyle=bf[a]||"#000",n.lineWidth=Kg[s]*go;const o=r.map(([c,l])=>[c*go,l]);if(n.beginPath(),o.length<2){n.arc(o[0][0],o[0][1],n.lineWidth/2,0,7),n.fill();continue}n.moveTo(...o[0]);for(let c=1;c<o.length-1;c++)n.quadraticCurveTo(...o[c],(o[c][0]+o[c+1][0])/2,(o[c][1]+o[c+1][1])/2);n.lineTo(...o[o.length-1]),n.stroke()}n.restore()}const jr=new C;function ni(n,e,t,i,a,s){const r=2*Math.PI*a/4,o=Math.max(s-2*a,0),c=Math.PI/4;jr.copy(e),jr[i]=0,jr.normalize();const l=.5*r/(r+o),u=1-jr.angleTo(n)/c;return Math.sign(jr[t])===1?u*l:o/(r+o)+l+l*(1-u)}class xd extends Xi{constructor(e=1,t=1,i=1,a=2,s=.1){const r=a*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:a,radius:s},r===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new C,l=new C,u=new C(e,t,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,b=new C,g=.5/r;for(let p=0,x=0;p<h.length;p+=3,x+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*s,h[p+1]=u.y*Math.sign(c.y)+l.y*s,h[p+2]=u.z*Math.sign(c.z)+l.z*s,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/m)){case 0:b.set(1,0,0),d[x+0]=ni(b,l,"z","y",s,i),d[x+1]=1-ni(b,l,"y","z",s,t);break;case 1:b.set(-1,0,0),d[x+0]=1-ni(b,l,"z","y",s,i),d[x+1]=1-ni(b,l,"y","z",s,t);break;case 2:b.set(0,1,0),d[x+0]=1-ni(b,l,"x","z",s,e),d[x+1]=ni(b,l,"z","x",s,i);break;case 3:b.set(0,-1,0),d[x+0]=1-ni(b,l,"x","z",s,e),d[x+1]=1-ni(b,l,"z","x",s,i);break;case 4:b.set(0,0,1),d[x+0]=1-ni(b,l,"x","y",s,e),d[x+1]=1-ni(b,l,"y","x",s,t);break;case 5:b.set(0,0,-1),d[x+0]=ni(b,l,"x","y",s,e),d[x+1]=1-ni(b,l,"y","x",s,t);break}}static fromJSON(e){return new xd(e.width,e.height,e.depth,e.segments,e.radius)}}const xf=new ue(.62,.79,.93),al=.0019,sE=`
varying vec3 vWPos;
varying vec3 vWNor;
float wHash(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float wNoise(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(wHash(i), wHash(i + vec3(1,0,0)), f.x), mix(wHash(i + vec3(0,1,0)), wHash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(wHash(i + vec3(0,0,1)), wHash(i + vec3(1,0,1)), f.x), mix(wHash(i + vec3(0,1,1)), wHash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
`,nn={WallPaint:`
    float row = vWPos.y / 0.21; float e = fract(row);
    float aa = 1.0 - smoothstep(0.15, 0.6, fwidth(row));
    c *= 1.0 - 0.3 * aa * (1.0 - smoothstep(0.0, 0.14, e));
    c *= 0.93 + 0.12 * wHash(vec3(floor(row), floor(vWPos.xz / 3.0)));
    float wear = wNoise(vec3(vWPos.xz * 1.3, vWPos.y * 0.5).xzy);
    c = mix(c, vec3(dot(c, vec3(0.33))) * 1.25, 0.22 * wear);
    c *= mix(vec3(0.62, 0.57, 0.5), vec3(1.0), smoothstep(2.4, 3.3, vWPos.y + LIFT + wear * 0.5));
    nudge.y -= 0.12 * aa * (e - 0.5);`,WallTimber:`
    float row = vWPos.y / 0.18; float e = fract(row);
    float aa = 1.0 - smoothstep(0.15, 0.6, fwidth(row));
    c *= 1.0 - 0.42 * aa * (1.0 - smoothstep(0.0, 0.15, e));
    c *= 0.72 + 0.5 * wHash(vec3(floor(row), floor(vWPos.xz / 2.2)));
    float streak = wNoise(vec3(vWPos.xz * 7.0, vWPos.y * 0.4).xzy);
    c = mix(c, vec3(0.32, 0.31, 0.29), 0.45 * streak);
    c *= mix(vec3(0.6), vec3(1.0), smoothstep(2.4, 3.2, vWPos.y));`,Roof:`
    vec2 fall = length(vWNor.xz) > 0.05 ? normalize(vWNor.xz) : vec2(1.0, 0.0);
    vec2 across = vec2(-fall.y, fall.x);
    float u = dot(vWPos.xz, across) / 0.2;
    float aa = 1.0 - smoothstep(0.2, 0.7, fwidth(u));
    nudge.xz += across * cos(u * 6.2832) * 0.42 * aa;
    c *= 1.0 - 0.16 * aa * (0.5 + 0.5 * sin(u * 6.2832));
    float sheet = wHash(vec3(floor(u / 5.0), floor(dot(vWPos.xz, fall) / 2.4), 1.0));
    c *= 0.86 + 0.24 * sheet;
    float rust = wNoise(vec3(vWPos.xz * 0.55, 3.0)) * 0.65 + wNoise(vec3(vWPos.xz * 2.7, 9.0)) * 0.35;
    c = mix(c, vec3(0.23, 0.085, 0.03), 0.75 * smoothstep(0.56, 0.78, rust + 0.12 * sheet));
    c = mix(c, vec3(dot(c, vec3(0.33))) * 1.5 + 0.02, 0.16 * wNoise(vec3(vWPos.xz * 0.25, 5.0)));`,Deck:`
    c *= 0.78 + 0.4 * wHash(floor(vWPos.xzx / 0.51));
    c *= 0.88 + 0.24 * wNoise(vWPos * vec3(6.0, 2.0, 6.0));`,Pile:`
    float n = wNoise(vWPos * vec3(5.0, 1.6, 5.0));
    c *= 0.75 + 0.5 * n;
    float tide = vWPos.y + (n - 0.5) * 0.5;
    c = mix(vec3(0.028, 0.034, 0.016), c, smoothstep(0.35, 1.05, tide));
    c = mix(c, vec3(0.3, 0.29, 0.23), 0.55 * smoothstep(0.5, 0.75, n) * smoothstep(0.55, 0.8, tide) * (1.0 - smoothstep(0.8, 1.15, tide)));`,Plain:"c *= 0.86 + 0.2 * wNoise(vWPos * 2.3);"};nn.Leaf=`
    float big = wNoise(vWPos * 1.1);
    float small = wNoise(vWPos * 5.5);
    c *= 0.74 + 0.32 * big + 0.2 * small;
    c = mix(c, c * vec3(1.3, 1.15, 0.75), 0.3 * smoothstep(0.55, 0.85, small));
    float leaf = wNoise(vWPos * vec3(13.0, 19.0, 13.0));
    c *= 1.0 + 0.55 * (leaf - 0.5) * (1.0 - smoothstep(0.02, 0.09, fwidth(vWPos.y) + fwidth(vWPos.x)));
    #ifdef RICH
      // Sprays of leaves with the dark of the crown between them.
      float near = 1.0 - smoothstep(0.05, 0.3, fwidth(vWPos.y) + fwidth(vWPos.x));
      float spray = wNoise(vWPos * vec3(3.4, 4.6, 3.4) + 2.0 * small);
      float tip = wNoise(vWPos * vec3(8.0, 11.0, 8.0) + 7.0);
      c *= mix(0.8, 0.38 + 0.85 * smoothstep(0.25, 0.75, spray * 0.6 + tip * 0.4), near) * (0.75 + 0.35 * smoothstep(-0.6, 0.7, vWNor.y));
    #endif
    nudge = 0.4 * (vec3(small, wNoise(vWPos * 5.5 + 17.0), wNoise(vWPos * 5.5 + 31.0)) - 0.5);`;nn.Ragged=`
    float fine = wNoise(vWPos * 7.0) * 0.6 + wNoise(vWPos * 15.0) * 0.4;
    float edge = abs(dot(normalize(vWNor), normalize(cameraPosition - vWPos)));
    if (fine > edge * 1.5 + 0.3) discard;
    c *= 0.86 + 0.28 * fine;`+nn.Leaf;nn.Shingle=`
    vec2 fall = length(vWNor.xz) > 0.05 ? normalize(vWNor.xz) : vec2(1.0, 0.0);
    float down = dot(vWPos.xz, fall) / 0.27; float row = floor(down); float e = fract(down);
    float side = dot(vWPos.xz, vec2(-fall.y, fall.x)) / 0.24 + 0.5 * mod(row, 2.0); float s = fract(side);
    float aa = 1.0 - smoothstep(0.15, 0.6, max(fwidth(down), fwidth(side)));
    c *= mix(0.95, 0.72 + 0.46 * wHash(vec3(floor(side), row, 2.0)), aa);
    c *= 1.0 - 0.5 * aa * max(1.0 - smoothstep(0.0, 0.16, 1.0 - e), 1.0 - smoothstep(0.0, 0.07, min(s, 1.0 - s)));
    c = mix(c, vec3(0.12, 0.16, 0.06), 0.4 * smoothstep(0.6, 0.85, wNoise(vec3(vWPos.xz * 0.7, 3.0))));
    nudge.xz += fall * 0.25 * aa * (e - 0.5);`;nn.Teak=`
    float laid = smoothstep(0.75, 0.9, vWNor.y);
    float u = vWPos.x / 0.34; float e = abs(fract(u) - 0.5);
    float aa = 1.0 - smoothstep(0.15, 0.6, fwidth(u));
    float butt = wHash(vec3(floor(u), 3.0, 1.0)) * 6.0;
    float plank = wHash(vec3(floor(u), floor((vWPos.z + butt) / 6.0), 7.0));
    float grain = wNoise(vec3(vWPos.xy * vec2(6.0, 11.0), vWPos.z * 0.5));
    float big = wNoise(vWPos * vec3(0.5, 0.9, 0.16));
    c *= mix(0.74 + 0.34 * grain + 0.24 * big, (0.8 + 0.3 * plank + 0.1 * grain) * (1.0 - 0.5 * aa * smoothstep(0.42, 0.47, e)), laid);
    float tide = vWPos.y + (big - 0.5) * 0.9 + (grain - 0.5) * 0.35;
    c = mix(c, vec3(0.34, 0.31, 0.25), 0.4 * grain * smoothstep(0.7, 1.0, tide) * (1.0 - smoothstep(1.1, 2.1, tide)));
    c = mix(vec3(0.035, 0.045, 0.02), c, smoothstep(0.25, 0.85, tide));`;nn.Thatch=`
    float strand = wNoise(vec3(vWPos.z * 13.0, vWPos.x * 1.3, vWPos.y * 1.3));
    c *= 0.62 + 0.45 * strand + 0.3 * wNoise(vWPos * vec3(1.2, 1.2, 2.6));`;nn.Render=`
    float big = wNoise(vWPos * vec3(0.45, 0.6, 0.45));
    float fine = wNoise(vWPos * 3.1);
    c *= 0.86 + 0.16 * big + 0.1 * fine;
    float up = smoothstep(0.5, 0.8, abs(vWNor.y));
    float run = wNoise(vec3(vWPos.xz * 2.6, vWPos.y * 0.13).xzy) * 0.65 + wNoise(vec3(vWPos.xz * 7.0, vWPos.y * 0.3).xzy) * 0.35;
    c = mix(c, c * vec3(0.6, 0.57, 0.5), (1.0 - up) * 0.5 * smoothstep(0.5, 0.8, run));
    c = mix(c, vec3(dot(c, vec3(0.33))) * 1.2, 0.3 * smoothstep(0.45, 0.8, big));
    c *= mix(mix(vec3(0.62, 0.6, 0.52), vec3(1.0), smoothstep(2.5, 3.6, vWPos.y + LIFT + fine * 0.8)), vec3(1.0), up);`;nn.Stone=`
    float up = step(0.6, abs(vWNor.y));
    vec2 along = abs(vWNor.x) > abs(vWNor.z) ? vWPos.zy : vWPos.xy;
    vec2 q = mix(along / vec2(1.3, 0.55), vWPos.xz / 0.92, up);
    q.x += 0.5 * mod(floor(q.y), 2.0) * (1.0 - up);
    vec2 e = min(fract(q), 1.0 - fract(q)) * mix(vec2(1.3, 0.55), vec2(0.92), up);
    float aa = 1.0 - smoothstep(0.12, 0.5, max(fwidth(vWPos.x) + fwidth(vWPos.z), fwidth(vWPos.y)));
    c *= mix(1.0, 0.86 + 0.24 * wHash(vec3(floor(q), 4.0 + up)), aa);
    c *= 1.0 - 0.34 * aa * (1.0 - smoothstep(0.012, 0.04, min(e.x, e.y)));
    float big = wNoise(vWPos * 0.5);
    float fine = wNoise(vWPos * 2.7);
    c *= 0.84 + 0.18 * big + 0.12 * fine;
    c = mix(c, vec3(0.3, 0.28, 0.2), 0.32 * smoothstep(0.55, 0.85, big * 0.6 + fine * 0.4));
    c = mix(vec3(0.035, 0.042, 0.02), c, smoothstep(0.35, 1.25, vWPos.y + (fine - 0.5) * 0.8));`;nn.Pane=`
    vec3 id = floor(vWPos * (1.0 - abs(vWNor)) / vec3(1.3, 1.75, 1.3) + 0.25);
    float h = wHash(id);
    c *= 0.7 + 0.55 * h;
    c = mix(c, vec3(0.42, 0.56, 0.62), 0.35 * smoothstep(0.35, 0.75, wNoise(vec3(vWPos.x + vWPos.z, vWPos.y * 1.3, 2.0) * 0.55)));
    if (h > 0.72) c = mix(c, vec3(0.55, 0.5, 0.4), 0.5);`;nn.Fine=`
    #ifdef RICH
      float gr = c.g / max(c.r, 0.001), br = c.b / max(c.r, 0.001);
      float wood = smoothstep(0.24, 0.32, gr) * (1.0 - smoothstep(0.55, 0.62, gr)) * smoothstep(0.045, 0.075, br) * (1.0 - smoothstep(0.17, 0.25, br));
      float ring = wNoise(vWPos * vec3(9.0, 9.0, 0.7));
      float line = wNoise(vec3(vWPos.xy * 75.0, vWPos.z * 2.2) + ring * 5.0);
      float worn = wNoise(vWPos * 2.1);
      float speck = wNoise(vWPos * 34.0);
      c *= mix(0.93 + 0.07 * worn + 0.05 * speck, 0.5 + 0.38 * line + 0.42 * ring, wood);
      c = mix(c, vec3(dot(c, vec3(0.3, 0.6, 0.1))), 0.16 * wood);
      richR = mix(0.16 * speck + 0.2 * (worn - 0.6), 0.12 + 0.25 * line, wood) - 0.2;
    #endif`;nn.Cloth=`
    #ifdef RICH
      c *= 0.9 + 0.12 * wNoise(vWPos * 14.0) + 0.06 * wNoise(vWPos * 90.0);
      richR = 0.16;
    #endif`;nn.Concrete=nn.Pile;nn.Beam=nn.Deck;nn.WallWhite=nn.Plain;const rE={Glass:[.12,.3],Gold:[.3,.25],RoofTin:[.62,.15],RoofBlue:[.55,.15],RoofTeal:[.55,.15],Metal:[.45,.6],PipeBlue:[.45,0]},Yg=n=>n.startsWith("Roof")&&n!=="RoofUnder"?"Roof":nn[n]?n:"Plain",$g=[];let Zg=0;function Qg(n,e,t){const i={m:n,day:n.emissive.clone().multiplyScalar(n.emissiveIntensity),night:new ue(e).multiplyScalar(t)};return n.emissiveIntensity=1,$g.push(i),n.emissive.lerpColors(i.day,i.night,Zg),n}function oE(n){Zg=n;for(const e of $g)e.m.emissive.lerpColors(e.day,e.night,n)}const Rl=new Map,cE=n=>n.split(/[_.]/)[0];function e1(n,e){const t=`${n}|${e.getHexString()}`,i=Rl.get(t);if(i)return i;const[a,s]=rE[n]??[.88,0],r=new tn({name:n,color:e,roughness:a,metalness:s});return(n==="Glass"||n==="Lamp")&&(r.userData.glow=n),n==="Gold"&&r.emissive.copy(e).multiplyScalar(.22),n==="Lamp"&&r.emissive.set(16769696).multiplyScalar(.7),Oa(r,Yg(n)),Rl.set(t,r),r}function Xp(n){const e=Yg(n.name),t=`batch|${e}|${n.userData.glow??""}|${n.roughness}|${n.metalness}|${n.emissive.getHexString()}`;let i=Rl.get(t);return i||(i=new tn({vertexColors:!0,roughness:n.roughness,metalness:n.metalness,emissive:n.emissive}),n.userData.glow&&Qg(i,16761457,n.userData.glow==="Lamp"?2.2:.75),Oa(i,e),Rl.set(t,i)),i}const br=["#4f8a3a","#5d9b42","#6ba84a","#478040","#7fb553"],t1="#67a345";function n1(n){const e=new tn({vertexColors:!0,roughness:1}),t=a=>a.toFixed(2),i=`Lawn${n.length}`;return nn[i]=`
    float big = wNoise(vec3(vWPos.xz * 0.35, 1.0));
    float mid = wNoise(vec3(vWPos.xz * 1.7, 4.0));
    float blade = wNoise(vec3(vWPos.xz * vec2(11.0, 15.0), 7.0));
    c *= 0.88 + 0.16 * big + 0.1 * mid + 0.34 * (blade - 0.5) * (1.0 - smoothstep(0.03, 0.12, fwidth(vWPos.x) + fwidth(vWPos.z)));
    c = mix(c, c * vec3(1.18, 1.1, 0.9), smoothstep(0.45, 0.8, big));
    float d = 9.0; vec2 ab, ap;
    ${n.map(({a,b:s,r})=>`ab = vec2(${t(s[0]-a[0])}, ${t(s[1]-a[1])}); ap = vWPos.xz - vec2(${t(a[0])}, ${t(a[1])}); d = min(d, length(ap - ab * clamp(dot(ap, ab) / max(dot(ab, ab), 0.01), 0.0, 1.0)) - ${t(r)});`).join(`
    `)}
    c = mix(c, vec3(0.6, 0.5, 0.34) * (0.9 + 0.2 * mid), 0.85 * (1.0 - smoothstep(-0.35, 0.45, d + (big - 0.5) * 1.5 + (mid - 0.5) * 0.7)));`,Oa(e,i),e}function Cl(n){const e=new tn({vertexColors:!0,roughness:.95});return Oa(e,n?"Ragged":"Leaf"),e}function lE(n){const e=new tn({vertexColors:!0,roughness:.85});return Oa(e,n,!0),e}let Pl=!1;const i1=[];function uE(n){if(n!==Pl){Pl=n;for(const e of i1)e.needsUpdate=!0}}const hE=`
#ifdef RICH
  {
    vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition);
    vec3 r1 = cross(sy, normal), r2 = cross(normal, sx);
    float det = dot(sx, r1) * faceDirection;
    float close = 1.0 - smoothstep(0.012, 0.09, length(sx) + length(sy));
    vec3 tilt = sign(det) * (dFdx(richH) * r1 + dFdy(richH) * r2) * close / max(abs(det), 1e-9);
    normal = normalize(normal - tilt / max(1.0, length(tilt) * 1.2)); // no steeper than about forty-five degrees
  }
#endif`;function Oa(n,e,t=!1,i=!1,a=0){i1.push(n),n.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWPos;
varying vec3 vWNor;`).replace("#include <project_vertex>",`#include <project_vertex>
        mat4 whole = ${t?"mat4(1.0)":"modelMatrix"};
        #if defined(USE_INSTANCING) && ${t?0:1}
          whole = modelMatrix * instanceMatrix;
        #endif
        vWPos = (whole * vec4(transformed, 1.0)).xyz;
        vWNor = mat3(whole) * objectNormal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
${Pl?"#define RICH":""}
#define LIFT ${a.toFixed(2)}
${sE}`).replace("#include <color_fragment>",`#include <color_fragment>
vec3 nudge = vec3(0.0);
float richH = 0.0, richR = 0.0;
{ vec3 c = diffuseColor.rgb;
${nn[e]}
c = max(c, 0.0);
#ifdef RICH
  const vec3 lum = vec3(0.3, 0.6, 0.1);
  float tone = clamp(dot(c, lum) / max(dot(diffuseColor.rgb, lum), 0.001), 0.0, 1.6);
  ${t?"richH = 0.004 * tone;":`float gritty = wNoise(vWPos * 17.0);
  c *= 0.9 + 0.2 * gritty;
  richH = ${/^(Leaf|Ragged|Lawn)/.test(e)?"0.07":"0.014"} * (tone + 0.35 * gritty);
  richR = 0.22 * (gritty - 0.5) + 0.3 * (1.0 - min(tone, 1.0));`}
  c = max(mix(vec3(dot(c, lum)), c, ${t?"0.97":"1.06"}), 0.0) * 0.9;
#endif
diffuseColor.rgb = c; }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor + richR, 0.06, 1.0);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal = normalize(normal + mat3(viewMatrix) * nudge);`+hE),i&&(s.fragmentShader=s.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance *= diffuseColor.rgb * 1.8;"))},n.customProgramCacheKey=()=>`coat:${e}:${t}:${i}:${a}:${Pl}`}const fE=[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]];function Kp(n,e,t){const i=Array.from({length:n+1},(c,l)=>Array.from({length:e+1},(u,h)=>new C(...t(l,h)))),a=i.map((c,l)=>c.map((u,h)=>i[Math.min(l+1,n)][h].clone().sub(i[Math.max(l-1,0)][h]).cross(c[Math.min(h+1,e)].clone().sub(c[Math.max(h-1,0)])).normalize())),[s,r]=[[],[]];for(let c=0;c<n;c++)for(let l=0;l<e;l++)for(const[u,h]of fE)s.push(...i[c+u][l+h].toArray()),r.push(...a[c+u][l+h].toArray());const o=new gt;return o.setAttribute("position",new $e(s,3)),o.setAttribute("normal",new $e(r,3)),o}class qe{constructor(){$d(this,"parts",[])}get empty(){return!this.parts.length}add(e,t,i,a=!1){const s=e.index?e.toNonIndexed():e;i&&s.applyMatrix4(i),a||s.computeVertexNormals();for(const l of Object.keys(s.attributes))l!=="position"&&l!=="normal"&&s.deleteAttribute(l);const r=s.attributes.position.count,o=new ue(t),c=new Float32Array(r*3);for(let l=0;l<r;l++)c.set([o.r,o.g,o.b],l*3);return s.setAttribute("color",new Kt(c,3)),this.parts.push(s),this}box(e,t,i,a=[0,0,0]){return this.add(new Xi(...t),i,yn(e,a))}bar(e,t,i,a,s){const[r,o]=[new C(...e),new C(...t)],c=r.distanceTo(o),l=new ze().lookAt(o,r,Math.abs(o.y-r.y)>c*.99?new C(1,0,0):new C(0,1,0));return this.add(new Xi(i,a,c),s,l.setPosition(r.lerp(o,.5)))}rod(e,t,i,a,s,r=8){const[o,c]=[new C(...e),new C(...t)],l=new ze().makeRotationFromQuaternion(new vn().setFromUnitVectors(new C(0,1,0),c.clone().sub(o).normalize()));return this.add(new Wo(a,i,o.distanceTo(c),r),s,l.setPosition(o.clone().lerp(c,.5)),r>6)}lathe(e,t,i,a=12,s=!0,r=[1,1,1]){const o=new ad(t.map(([c,l])=>new le(c,l)),a);return this.add(o,i,yn(e,[0,0,0],r),s)}ball(e,t,i,a=[1,1,1],s=10){return this.add(new Fa(t,s,Math.round(s*.7)),i,yn(e,[0,0,0],a),!0)}pad(e,t,i,a,s=[0,0,0]){return this.add(new xd(...t,2,Math.min(i,...t.map(r=>r/2-1e-4))),a,yn(e,s),!0)}tube(e,t,i,a=10,s=1){const r=e.map(d=>new C(...d)),o=[],[c,l]=[new C(1,0,0),new C(0,0,1)];r.forEach((d,m)=>{const b=r[Math.min(m+1,r.length-1)].clone().sub(r[Math.max(m-1,0)]).normalize(),g=Math.abs(b.x)>.95?l:c,p=g.clone().addScaledVector(b,-g.dot(b)).normalize(),x=new C().crossVectors(p,b),M=t[m],[v,w]=typeof M=="number"?[M,M]:M,_=(S,y)=>o.push({at:d.clone().addScaledVector(b,y*s*Math.min(v,w)),a:p.clone().multiplyScalar(v*S),b:x.clone().multiplyScalar(w*S)});if(m===0)for(const S of[1.52,.8])_(Math.cos(S),-Math.sin(S));if(_(1,0),m===r.length-1)for(const S of[.8,1.52])_(Math.cos(S),Math.sin(S))});const[u,h]=[[],[]];o.forEach(({at:d,a:m,b},g)=>{for(let p=0;p<a;p++){const x=p/a*Math.PI*2,M=d.clone().addScaledVector(m,Math.cos(x)).addScaledVector(b,Math.sin(x));if(u.push(M.x,M.y,M.z),!g)continue;const[v,w]=[(g-1)*a,(p+1)%a];h.push(v+p,v+a+p,v+w,v+w,v+a+p,v+a+w)}});const f=new gt;return f.setAttribute("position",new $e(u,3)),f.setIndex(h),f.computeVertexNormals(),this.add(f,i,void 0,!0)}quad(e,t,i,a,s,r=!1){const o=new gt,c=[e,t,i,e,i,a,...r?[e,i,t,e,a,i]:[]];return o.setAttribute("position",new Kt(new Float32Array(c.flat()),3)),this.add(o,s)}sheet(e,t,i,a){return this.add(Kp(e,t,i),a,void 0,!0).add(Kp(t,e,(s,r)=>i(r,s)),a,void 0,!0)}take(e){return this.parts.push(e),this}join(e){return this.parts.push(...e),this.geometry()}geometry(){const e=ud(this.parts,!1);for(const t of this.parts)t.dispose();return this.parts=[],e}mesh(e=Vn){const t=new ft(this.geometry(),e);return t.castShadow=t.receiveShadow=!0,t}}function a1(n){n.updateMatrixWorld(!0);const e=[];return n.traverse(t=>{t instanceof ft&&t.geometry.attributes.color&&e.push(t.geometry.clone().applyMatrix4(t.matrixWorld))}),new qe().join(e)}function xr(n,e){nh.has(n)||nh.set(n,dE(n));const t=nh.get(n),i=[];for(let a=0;a<t.length;a++)if(t[a]>e)for(let s=a*3;s<a*3+3;s++)i.push(n.index?n.index.getX(s):s);return i}const nh=new WeakMap;function dE(n){const e=n.attributes.position,t=n.index?n.index.count:e.count,i=f=>n.index?n.index.getX(f):f,a=new Map,s=f=>Math.round(f*1e3),r=new Uint32Array(e.count);for(let f=0;f<e.count;f++){const d=((s(e.getX(f))+1048576)*2097152+s(e.getZ(f))+1048576)*2048+(s(e.getY(f))&2047);let m=a.get(d);m===void 0&&a.set(d,m=a.size),r[f]=m}const o=Uint32Array.from({length:a.size},(f,d)=>d),c=f=>{for(;o[f]!==f;)f=o[f]=o[o[f]];return f};for(let f=0;f<t;f+=3){const d=c(r[i(f)]);o[c(r[i(f+1)])]=d,o[c(r[i(f+2)])]=d}const l=new Map,u=new C;for(let f=0;f<t;f++){const d=c(r[i(f)]);let m=l.get(d);m||l.set(d,m=new pi),m.expandByPoint(u.fromBufferAttribute(e,i(f)))}const h=new Map([...l].map(([f,d])=>[f,d.getSize(u).toArray().sort((m,b)=>m-b)[1]]));return Float32Array.from({length:t/3},(f,d)=>h.get(c(r[i(d*3)])))}function vf(n,e){const t=new gt;for(const[i,a]of Object.entries(n.attributes))t.setAttribute(i,a);return t.setIndex(e),t}const yn=(n,e=[0,0,0],t=[1,1,1])=>new ze().compose(new C(...n),new vn().setFromEuler(new di(...e)),new C(...t)),Vn=new tn({vertexColors:!0,roughness:.62,metalness:.02});Oa(Vn,"Fine",!0);const Ll=new tn({vertexColors:!0,roughness:.62,metalness:.02});Oa(Ll,"Fine",!0);const sl=new tn({vertexColors:!0,roughness:.62,metalness:.02});Oa(sl,"Cloth",!0);function pE(n,e,t){for(const i of[-.088,.088])n.pad([i,e+.24,.112],[.15,.36,.075],.032,t),n.pad([i,e+.33,.152],[.1,.03,.006],.002,"#e9ecdc"),n.tube([[i,e+.4,.105],[i*1.12,e+.478,.02],[i,e+.4,-.1]],[[.036,.016],[.036,.016],[.036,.016]],t,6);n.pad([0,e+.24,-.118],[.33,.36,.065],.03,t),n.pad([0,e+.33,-.152],[.26,.03,.006],.002,"#e9ecdc");for(const i of[.14,.23]){n.pad([0,e+i,.151],[.3,.022,.008],.003,"#23262b"),n.pad([0,e+i,.157],[.05,.034,.012],.004,"#111316");for(const a of[-1,1])n.pad([a*.176,e+i,0],[.012,.024,.2],.004,"#23262b")}}const Jp=["#c48a62","#b07650","#d39b74"],qr=.82,mE=new C(0,-1,0),Hs=-.39;function Yp(n,e,t){const i=(o,c)=>[0,o,c];n.tube([i(.47,-.012),i(.56,0),i(.62,.006)],[.056,.05,.052],e,12),n.tube([i(.592,.036),i(.612,.028),i(.645,.014),i(.685,.006),i(.73,0),i(.77,-.004),i(.796,-.008),i(.81,-.01)],[[.03,.026],[.056,.058],[.076,.084],[.088,.098],[.093,.105],[.088,.1],[.068,.078],[.045,.05]],e,18,.4);const a=e.clone().lerp(new ue("#8a3b34"),.5),s=e.clone().multiplyScalar(.86);n.tube([[0,.722,.099],[0,.7,.112],[0,.682,.119]],[.008,.0105,.014],e,8);for(const o of[-.011,.011])n.ball([o,.679,.108],.0085,s,[1,.8,1],6);const r=(o,c)=>n.tube([[-.027,o+.0065,.0835],[-.013,o+.001,.0935],[0,o,.0965],[.013,o+.001,.0935],[.027,o+.0065,.0835]],[c*.4,c,c,c,c*.4],a,6);r(.6515,.0036),r(.6455,.0046);for(const o of[-1,1])n.ball([o*.092,.7,-.008],.03,e,[.32,1,.62],8),n.ball([o*.097,.7,-.004],.017,s,[.32,1,.62],6),n.ball([o*.036,.718,.0895],.0155,"#f1ece2",[1,.62,.62],10),n.ball([o*.035,.718,.0985],.0078,"#2a1a12",[1,1,.45],8),n.tube([[o*.018,.744,.1],[o*.038,.7495,.0965],[o*.057,.742,.0845]],[.004,.0052,.003],"#1c1410",5),n.tube([[o*.021,.725,.0985],[o*.036,.7285,.0985],[o*.051,.7235,.0895]],[.0022,.003,.0018],"#1c1410",4);if(t){n.ball([0,.752,-.021],.105,t,[.96,.92,1.02],16),n.tube([i(.63,-.066),i(.7,-.074)],[[.05,.026],[.074,.044]],t,10);for(const o of[-1,1])n.pad([o*.088,.725,.026],[.012,.055,.024],.005,t)}}function _f(n,e,t,i,a,s){const r=new C(...t).normalize(),o=new C(...i);o.addScaledVector(r,-o.dot(r)).normalize();const c=new C().crossVectors(r,o),l=(u,h,f)=>new C(...e).addScaledVector(r,u).addScaledVector(o,h).addScaledVector(c,f).toArray();for(const u of[-.016,.016])n.tube([l(-.012,u*.7,0),l(.03,u,0),l(.066,u,.002)],[.019,.0195,.016],s,7);for(let u=0;u<4;u++){const[h,f]=[.027-u*.018,[.06,.068,.063,.05][u]];n.tube([l(.066,h,.002),l(.066+f*(.55-.3*a),h,.006+.028*a),l(.066+f*(1-1.05*a),h,.012+.046*a)],[.0098,.009,.0072],s,5)}n.tube([l(.012,.028,.004),l(.042,.046,.012),l(.07,.042-.02*a,.02+.02*a)],[.0125,.0108,.008],s,5)}function $p(n){for(const e of[-.036,.036])n.ball([e,.717,.102],.024,"#15181c",[1,.8,.34],10);n.tube([[-.092,.722,.02],[-.06,.724,.094],[0,.724,.111],[.06,.724,.094],[.092,.722,.02]],[.003,.0035,.0035,.0035,.003],"#15181c",5)}const[Xr,Vs]=[.26,.24];function Zp(n,e,t,i,a,s,r=!1){const o=new C(t*.182,.405,0),c=n(e,o.toArray(),m=>{m.tube([[0,0,0],[0,-.12,0],[0,r?-.165:-Xr,0]],[.062,.057,r?.056:.052],i,12),r&&m.tube([[0,-.14,0],[0,-Xr,0]],[.042,.038],s,10)}),l=n(e,[0,0,0],m=>{if(r)return m.ball([0,0,0],.038,s,[1,1,1],10),m.tube([[0,0,0],[0,-.1,0],[0,-Vs,0]],[.038,.037,.025],s,10),_f(m,[0,-Vs,0],[0,-1,0],[0,0,1],.6,s);m.ball([0,0,0],.052,i,[1,1,1],10),m.tube([[0,0,0],[0,-.1,0],[0,-.2,0]],[.052,.05,.047],i,12),m.tube([[0,-.185,0],[0,-.203,0]],[.0505,.0495],a,12),m.tube([[0,-.18,0],[0,-Vs,0]],[.029,.025],s,8),_f(m,[0,-Vs,0],[0,-1,0],[0,0,1],.3,s)}),u=new C(0,-1,0),[h,f,d]=[new C,new C,new C];return m=>{h.subVectors(m,o);const b=Math.min(h.length(),Xr+Vs-.004);h.normalize();const g=(Xr**2+b*b-Vs**2)/(2*b);f.set(t*.7,-1,-.3).addScaledVector(h,-f.dot(h)).normalize(),d.copy(h).multiplyScalar(g).addScaledVector(f,Math.sqrt(Math.max(0,Xr**2-g**2))),l.position.copy(o).add(d),l.quaternion.setFromUnitVectors(u,h.multiplyScalar(b).sub(d).normalize()),c.quaternion.setFromUnitVectors(u,d.normalize())}}const gE=[(n,e)=>{const t=n*Math.PI+(e>0?Math.PI:0);return[e*.05,.27+.085*Math.sin(t),.3+.085*Math.cos(t)]},(n,e)=>{const t=.5+.5*e*Math.tanh(3*Math.sin(n*Math.PI/2));return[e*(.05+.55*t),.29+.15*t,.25-.08*t]},(n,e)=>{const t=Math.sin(n*Math.PI/2)*e;return t>0?[e*(.04+.12*t),.56-.12*t,.19+.29*t]:[e*.27,.02,.12]},(n,e)=>{const t=Math.sin(n*Math.PI/2);return[e*.17+.22*t,.12+.05*Math.cos(n*Math.PI),.34]}];function bE(n,e,t){const i=Math.floor(n/8),a=r=>new C(...gE[(r%4+4)%4](n,t)),s=Bl.smoothstep(n-i*8,0,1);return new C(t*.25,-.07,.05).lerp(a(i-1).lerp(a(i),s),e)}function xs(n,e,t={}){const{sit:i=!1,seed:a=0,arms:s=!0}=t,r=new ue(Jp[a%Jp.length]),o=["#17110d","#201713","#2b1d15"][a%3],c=new ue(e),l=n==="dancer",u=n==="pahlawan",h=n==="man"||l||u,f=c.clone().multiplyScalar(.72),d=c.clone().lerp(new ue("#fff3d8"),.55),m=new Ye,b=new Ye;b.position.y=i?.08:qr,m.add(b);const g=i?new Ye:b;i&&(g.position.y=b.position.y,m.add(g));const p=new qe,x=l?new qe:p,M=(U,V,Y=18)=>p.tube(U.map(([te,,,xe=0])=>[0,te,xe]),U.map(([,te,xe])=>[te,xe]),V,Y,.12);if(n==="woman")i?M([[-.06,.205,.16],[.05,.2,.15],[.17,.168,.125],[.3,.17,.12],[.38,.178,.108],[.425,.165,.096],[.46,.12,.082],[.5,.06,.055]],c):(M([[-.72,.18,.145],[-.5,.19,.145],[-.25,.19,.14]],f),M([[-.36,.232,.175],[-.335,.234,.177],[-.1,.205,.155],[.1,.172,.126],[.3,.17,.12],[.38,.178,.108],[.425,.165,.096],[.46,.12,.082],[.5,.06,.055]],c),M([[-.352,.236,.179],[-.32,.2355,.1785]],d)),Yp(p,r,null),p.ball([0,.724,-.024],.128,f,[.92,1.08,.96],20),p.tube([[0,.605,-.004],[0,.56,.004],[0,.49,.008],[0,.4,.014],[0,.31,.024]],[[.088,.088],[.086,.086],[.15,.112],[.192,.133],[.15,.125]],f,18),p.tube([[-.06,.6,.083],[.02,.545,.106],[.12,.45,.112]],[.016,.02,.012],c.clone().multiplyScalar(.84),7),p.ball([.028,.558,.118],.009,"#e6c34c",[1,1,.7],8);else if(M([[h?-.17:-.09,.172,.12],[0,.166,.116],[.12,.162,.11],[.27,.183,.12],[.37,.194,.112],[.425,.178,.1],[.46,.125,.084],[.488,.074,.066]],c),Yp(x,r,n==="man"&&!(a%3)?"#4d4844":o),M([[-.09,.15,.115],[.02,.16,.113]],h?f:n==="tourist"?"#c9b68a":n==="paddler"?"#1e2126":"#465474",14),h){M([[i?-.1:-.32,.2,.15],[i?-.02:-.16,.194,.143],[.03,.18,.13],[.055,.175,.126]],"#5a2438");for(const te of i?[.015]:[-.3,-.2,-.02])M([[te-.007,.2005-(te+.3)*.055,.1505-(te+.3)*.054],[te+.007,.1995-(te+.3)*.055,.1495-(te+.3)*.054]],"#c9a243");const Y=l?1.25:1;M([[.475,.082*Y,.074*Y],[.49,.066*Y,.064*Y],[.522,.062*Y,.062*Y]],f,18),p.pad([0,.39,.108],[.034,.17,.014],.005,f,[-.14,0,0]);for(const te of[.33,.385,.44])p.ball([0,te,.123-(te-.33)*.22],.0075,"#e6c34c",[1,1,.6],6);if(l)x.tube([[0,.765,-.006],[0,.785,-.007],[0,.826,-.01],[0,.838,-.01]],[[.101,.115],[.103,.117],[.097,.111],[.08,.095]],"#1b1a20",24,.15),x.tube([[0,.768,-.006],[0,.782,-.007]],[[.1035,.1175],[.1045,.1185]],"#d3a740",24,.15),x.tube([[.02,.8,.085],[.045,.87,.06],[.075,.94,.02]],[[.075,.02],[.05,.016],[.006,.006]],"#1b1a20",12),x.tube([[-.05,.8,.1],[.01,.875,.078],[.075,.945,.02]],[.006,.006,.004],"#d3a740",6),$p(x);else{const te=u?"#7a1f22":["#3d2f5a","#6b2f2a","#2f4a3d"][a%3];p.tube([[0,.765,-.006],[0,.785,-.007],[0,.826,-.01],[0,.838,-.01]],[[.101,.115],[.105,.119],[.099,.113],[.08,.095]],te,24,.15),p.tube([[.02,.8,.085],[.045,u?.88:.85,.06],[.075,u?.96:.89,.02]],[[.075,.02],[.05,.016],[.006,.006]],te,12),u&&(p.tube([[-.05,.8,.1],[.01,.885,.078],[.075,.965,.02]],[.006,.006,.004],"#d3a740",6),p.tube([[0,.768,-.006],[0,.78,-.007]],[[.106,.12],[.107,.121]],"#d3a740",24,.15),p.tube([[.13,-.1,.13],[.06,.05,.145],[0,.16,.15]],[.012,.018,.02],"#4a2a18",7),p.tube([[-.07,.165,.15],[0,.18,.155],[.075,.15,.15]],[.008,.02,.01],"#7a4a26",7),p.tube([[-.005,.19,.155],[-.02,.25,.165],[-.05,.285,.18]],[.012,.014,.018],"#d3a740",8))}}else if(n==="tourist"){p.lathe([0,.772,-.008],[[.235,-.012],[.225,-.004],[.116,.012],[.112,.07],[.092,.104],[.01,.113]],"#e6d3a0",24,!0,[1,1,1.08]),p.lathe([0,.772,-.008],[[.01,.006],[.23,-.014]],"#c9b480",24,!0,[1,1,1.08]),p.lathe([0,.784,-.008],[[.1165,0],[.115,.026]],"#a23a34",24,!0,[1,1,1.08]),$p(p),p.pad([.01,.2,.148],[.115,.078,.05],.012,"#202227"),p.rod([.01,.198,.165],[.01,.198,.205],.03,.028,"#101114",14),p.rod([.01,.198,.203],[.01,.198,.208],.021,.021,"#4a6a86",12);for(const Y of[-1,1])p.tube([[.01+Y*.055,.225,.14],[Y*.088,.4,.114],[Y*.066,.478,.03],[Y*.03,.49,-.06]],[.006,.006,.006,.006],"#5b3a28",5);p.pad([0,.25,-.175],[.25,.34,.13],.045,a%2?"#2f6f8f":"#6b7d3a"),p.pad([0,.17,-.243],[.17,.14,.04],.018,a%2?"#27596f":"#56652e"),M([[.472,.092,.081],[.497,.07,.065]],d,18)}else M([[.472,.092,.081],[.496,.07,.065]],n==="boatman"?"#c9c4b8":f,14),n==="boatman"?(pE(p,0,"#e2662a"),p.ball([0,.77,-.008],.11,"#24436b",[.94,.78,1.02],18),p.ball([0,.856,-.008],.009,"#1b3454",[1,.6,1],6),p.tube([[0,.779,.074],[0,.777,.13],[0,.765,.17]],[[.083,.008],[.076,.007],[.045,.006]],"#1b3454",12)):(p.tube([[-.12,.42,.086],[0,.26,.122],[.13,.08,.09]],[[.03,.006],[.03,.006],[.03,.006]],d,7),p.tube([[0,.755,-.004],[0,.785,-.008]],[[.0985,.112],[.097,.11]],d,18),p.pad([.02,.755,-.125],[.03,.06,.012],.005,d,[.3,0,.4]));b.add(p.mesh(sl));const v=new Ye;if(l){const U=x.mesh(sl);U.scale.set(1.3/.86,1.3,1.3),U.position.y=-.5*1.3,v.position.y=.455,v.add(U),b.add(v),b.scale.x=.86,m.scale.setScalar(.74)}const w=(U,V,Y)=>{const te=new Ye,xe=new qe;return Y(xe),te.add(xe.mesh(sl)),te.position.set(...V),U.add(te),te},_=n==="tourist"||n==="paddler",S=h||n==="woman"?f:new ue(n==="tourist"?"#c9b68a":n==="paddler"?"#1e2126":"#465474"),y=h?r:n==="woman"?"#6b4a3a":n==="tourist"?"#7a5a3c":"#2b2420",E=(U,V,Y)=>{_||n==="boatman"?(U.tube([[0,V+.028,Y-.045],[0,V+.024,Y+.05],[0,V+.014,Y+.125]],[[.031,.026],[.037,.021],[.03,.013]],r,8),U.tube([[-.036,V+.02,Y+.055],[0,V+.05,Y+.05],[.036,V+.02,Y+.055]],[.009,.009,.009],y,5)):U.tube([[0,V+.034,Y-.045],[0,V+.03,Y+.045],[0,V+.018,Y+.13]],[[.038,.036],[.042,.03],[.032,.017]],y,10),U.pad([0,V,Y+.04],[.085,.018,.23],.008,h?"#7a5238":"#3a2c24")},R=[],k=[-1,1].map(U=>{if(i)return w(g,[U*.088,0,0],Y=>{const te=[0,.012,.37];n==="woman"?Y.tube([[0,0,0],[0,.02,.2],[0,.012,.36],[0,-.06,.41],[0,-.24,.42]],[.098,.096,.09,.088,.084],c,12):_?(Y.tube([[0,0,0],[0,.015,.18],[0,.015,.33]],[.086,.079,.071],S,12),Y.tube([[0,.013,.3],te,[0,-.045,.405],[0,-.14,.41],[0,-.27,.42]],[.057,.056,.053,.05,.034],r,10)):Y.tube([[0,0,0],[0,.015,.18],te,[0,-.045,.408],[0,-.15,.412],[0,-.285,.42]],[.086,.077,.067,.063,.058,.054],S,12),E(Y,-.325,.44)});const V=w(b,[U*.086,0,0],Y=>{Y.tube([[0,.01,0],[0,-.2,.004],[0,Hs+(_?.03:0),.002]],[.084,.074,_?.069:.06],S,12),_&&Y.tube([[0,Hs+.06,.002],[0,Hs,.004]],[.052,.049],r,10)});return R.push(w(V,[0,Hs,0],Y=>{_?Y.tube([[0,.005,.004],[0,-.12,-.01],[0,-.34,0]],[.049,.049,.03],r,10):Y.tube([[0,.005,.002],[0,-.16,-.004],[0,-.355,0]],[.06,.056,.054],S,12),E(Y,-.421,.01)})),V}),I=n==="woman"||h,D=!s||l?[]:[-1,1].map(U=>w(b,[U*.182,.405,0],V=>{const Y=n==="boatman"&&i&&U>0,te=i?[U*-.045,-.335,.235]:[U*.052,-.475,.045],xe=i?[U*.035,-.255,.02]:[U*.045,-.255,-.012],Fe=ne=>[xe[0]+(te[0]-xe[0])*ne,xe[1]+(te[1]-xe[1])*ne,xe[2]+(te[2]-xe[2])*ne],Ze=[U*.022,-.12,.002];I?(V.tube([[0,0,0],Ze,xe,Fe(.5),Fe(.94)],[.062,.058,.055,.054,.05],c,12),V.tube([Fe(.89),Fe(.95)],[.0535,.0525],n==="woman"?d:f,12)):(V.tube([[0,.002,0],Ze,[U*.034,-.165,.002]],n==="paddler"?[.058,.052,.049]:[.062,.058,.057],c,12),V.tube([[U*.03,-.14,.002],xe,Fe(.35),te],[.042,.037,.038,.025],r,10),n==="boatman"&&U<0&&V.tube([Fe(.82),Fe(.92)],[.0295,.0285],"#1a1c20",10));const Q=[te[0]-xe[0],te[1]-xe[1]-(i&&!Y?.06:0),te[2]-xe[2]];_f(V,te,Q,i?[-U,0,0]:[0,0,1],Y?.95:i?.18:.35,r)}));n==="boatman"&&i&&s&&(D[1].rotation.x=.95,D[1].rotation.z=-.25);let z=D.map(U=>U.rotation.clone());const B=z;let q=0;const Z=l?[-1,1].map(U=>Zp(w,b,U,c,new ue("#d3a740"),r)):[],se=new Ye;b.add(se),se.visible=!1;const j=t.climbs?[-1,1].map(U=>Zp(w,se,U,c,c,r,!0)):[];return m.traverse(U=>{U.castShadow=!1}),{root:m,stride(U,V=0){if(i)return;const Y=(U??0)/.72*Math.PI,te=U===null?0:(n==="woman"?.3:.5)*(1+.6*V),xe=Math.sin(Y)*te;k[0].rotation.set(xe,0,0),k[1].rotation.set(-xe,0,0),R[0].rotation.set(U===null?0:.1+Math.max(0,-Math.cos(Y))*te*1.9,0,0),R[1].rotation.set(U===null?0:.1+Math.max(0,Math.cos(Y))*te*1.9,0,0),s&&(D[0].rotation.set(-xe*.8,0,0),D[1].rotation.set(xe*.8,0,0)),b.rotation.set(U===null?0:.2*V,-xe*.12,0),b.position.y=qr+(U===null?0:Math.abs(Math.cos(Y))*(.03+.04*V)-.015)},mount(U){q=U?.24:0,b.rotation.x=q,k.forEach((V,Y)=>V.rotation.set(U?.42:0,U?Y?.42:-.42:0,0)),z=U?D.map((V,Y)=>new di(Y?-.95:-.72,0,(Y?1:-1)*.42)):B,D.forEach((V,Y)=>V.rotation.copy(z[Y]))},wave(U){D.forEach((V,Y)=>{V.rotation.set(-2.7+.45*Math.sin(U*7+Y*2),0,0)})},trunk:b,right:D[0]??null,fight(U,V){if(i||!D.length)return;const Y=Math.sin(Math.PI*Math.min(1,Math.max(0,V))),te=U==="biasa"||U==="sembah",xe=te?0:.34;k[0].rotation.set(-xe-(U==="serang"?.35*Y:0),0,0),k[1].rotation.set(xe,0,0),R[0].rotation.set(te?0:.35,0,0),R[1].rotation.set(te?0:.25,0,0),b.position.y=qr-(te?0:.06)-(U==="tewas"?.34*V:0),b.rotation.set(U==="serang"?.32*Y:U==="angkat"?-.14*V:U==="kena"?-.35*Y:U==="tewas"?.55*V:U==="sembah"?.16*Y:.05,te?0:.35-(U==="serang"?.7*Y:0),0);const Fe={biasa:[0,0,0,0],sedia:[-.95,.12,-1.35,-.32],angkat:[-.95-1.75*V,.12,-1.35,-.3],serang:[-.95-.68*Y,.05,-1.35+.9*Y,-.1],tangkis:[-1.95,.42,-1.85,-.42],kena:[-.6,-.4*Y,-.7,.5*Y],tewas:[-.5,0,-.5,0],sembah:[-2.55*Math.min(1,Y*1.6),.34*Math.min(1,Y*1.6),-2.55*Math.min(1,Y*1.6),-.34*Math.min(1,Y*1.6)]};U==="tewas"&&(k[0].rotation.x=-1.1*V,R[0].rotation.x=1.5*V,R[1].rotation.x=1.4*V,k[1].rotation.x=.1);const[Ze,Q,ne,me]=Fe[U];D[0].rotation.set(Ze,0,Q),D[1].rotation.set(ne,0,me)},sway({trunk:[U,V],arms:[Y,te]}){if(!i){b.rotation.x+=U*.6,b.rotation.z+=V*.6;return}b.rotation.set(U+q,0,V);const xe=Math.hypot(Y,te)*.6;D.forEach((Fe,Ze)=>{Fe.rotation.set(z[Ze].x-U*.5-Y*.5-xe,0,z[Ze].z+te*.5+(Ze?1:-1)*xe)})},limp({across:U,up:V,arms:Y,thighs:te,shins:xe},Fe,Ze){const Q=new C(...V),ne=new C(...U).cross(Q).normalize(),me=new vn().setFromRotationMatrix(new ze().makeBasis(new C().crossVectors(Q,ne),Q,ne)),Ie=new vn,Me=(De,yt,ie)=>{const oe=new vn().setFromUnitVectors(mE,new C(...yt).applyQuaternion(ie.clone().invert()));return De==null||De.quaternion.copy(Ie).slerp(oe,Fe),ie.clone().multiply(oe)};for(const De of[0,1])Me(D[De],Y[De],me),Me(R[De],xe[De],Me(k[De],te[De],me));b.position.set(0,qr,0),b.quaternion.copy(Ie).slerp(me.premultiply(new vn().setFromAxisAngle(new C(0,1,0),-Ze)),Fe)},hold(U,V){b.rotation.set(-.1*V,-.35*U,0),D.forEach((Y,te)=>{Y.rotation.set(-.98-.25*V-(te?0:.22),0,(te?-1:1)*.34)})},grip(U){se.visible=!!U;for(const V of D)V.visible=!U;U&&j.forEach((V,Y)=>V(U[Y]))},dance(U,V){if(!l)return;const Y=Math.sin(U*Math.PI/2)*V;Z.forEach((xe,Fe)=>xe(bE(U,V,Fe?1:-1)));const te=(.2+.16*Math.abs(Math.sin(U*Math.PI/2)))*V;for(const xe of k)xe.rotation.x=-te;for(const xe of R)xe.rotation.x=te;b.position.set(0,qr+Hs*(1-Math.cos(te)),Hs*Math.sin(te)),b.rotation.set(0,.16*Y,.045*Y),v.rotation.set(.07*Math.sin(U*Math.PI)*V,.22*Y,-.08*Y)}}}const xE=[0,.62,-.34],[s1,r1]=[8*Di.jetski.shape.length,Di.jetski.shape.beam],Nc="#15171b";function Fc(n){const e=ut(n).b*r1,t=Math.max(0,(n-.55)/.45)**2.2,i=(n-.5)*s1,a=-.42+.74*t,s=.17+.23*Math.max(0,(n-.45)/.55)**1.5,r=Math.min(a+.2,s-.05),o=n>.14&&n<.62?.09:s+.07;return[[0,a,i],[e*.8,r,i],[e*.93,(r+s)/2,i],[e,s,i],[e*.9,s+.075,i],[e*.8,o,i],[0,o,i]]}function vE(n){const e=new qe,t=30,i=[n.bottom,n.band,n.strake,n.strake,n.strake,Nc];for(let o=0;o<t;o++){const[c,l]=[Fc(o/t),Fc((o+1)/t)],u=(o+.5)/t;for(let h=0;h<c.length-1;h++){const f=h===5&&(u<.14||u>.62)?u<.14?Nc:n.strake:i[h];e.quad(c[h],l[h],l[h+1],c[h+1],f,!0);const d=m=>[-m[0],m[1],m[2]];e.quad(d(c[h+1]),d(l[h+1]),d(l[h]),d(c[h]),f,!0)}}const a=Fc(0);for(let o=0;o<a.length-1;o++){const[c,l]=[a[o],a[o+1]];e.quad([-c[0],c[1],c[2]],[-l[0],l[1],l[2]],l,c,o<1?n.bottom:n.strake,!0)}for(const o of[-1,1]){const c=(l,u,h)=>Array.from({length:21},(f,d)=>{const m=Fc(d/20)[l];return[o*(m[0]+h),m[1]+u,m[2]]});e.tube(c(3,0,.008),Array(21).fill(.026),"#23262b",8),e.tube(c(3,-.055,-.004),Array(21).fill(.011),n.stripe,6),e.pad([o*.5,-.08,-1.05],[.07,.09,.75],.03,"#2b2f35",[0,0,o*.35]);for(let l=-1;l<.35;l+=.1)e.box([o*.36,.097,l],[.2,.012,.03],"#3a3f47");e.tube([[o*.3,.5,.05],[o*.35,.49,.45],[o*.325,.44,.85],[o*.2,.41,1.2]],[[.03,.075],[.03,.07],[.03,.05],[.02,.012]],n.stripe,10),e.tube([[o*.315,.42,.12],[o*.362,.4,.5],[o*.325,.36,.9],[o*.2,.36,1.18]],[[.026,.03],[.026,.032],[.026,.026],[.018,.01]],n.band,8);for(let l=0;l<3;l++)e.box([o*.27,.62-l*.028,.62+l*.07],[.1,.012,.05],Nc,[.3,0,o*-.5]);e.tube([[o*.24,.68,.55],[o*.33,.8,.52]],[.022,.016],n.wood,7),e.pad([o*.36,.835,.5],[.17,.085,.05],.022,n.strake),e.box([o*.36,.835,.472],[.14,.06,.006],"#b9d3de"),e.tube([[0,.93,.3],[o*.16,.965,.26],[o*.27,.965,.2]],[.02,.019,.018],"#4b5058",8),e.tube([[o*.25,.966,.212],[o*.4,.955,.14]],[.026,.026],Nc,9),e.tube([[o*.24,.95,.27],[o*.36,.94,.225]],[.007,.007],"#c7ccd1",5),e.tube([[o*.09,.4,1.36],[o*.2,.42,1.2]],[[.03,.026],[.03,.022]],"#eef6fb",8)}e.tube([[0,.36,.02],[0,.44,.3],[0,.44,.65],[0,.39,1],[0,.345,1.3],[0,.35,1.5]],[[.27,.24],[.345,.27],[.345,.235],[.27,.165],[.15,.09],[.05,.035]],n.strake,20),e.tube([[0,.7,.42],[0,.665,.72],[0,.565,1],[0,.445,1.3]],[[.12,.03],[.11,.028],[.07,.02],[.02,.012]],n.band,12),e.tube([[0,.62,.42],[0,.8,.36],[0,.94,.3]],[[.13,.1],[.095,.075],[.07,.05]],n.wood,12),e.pad([0,.9,.36],[.24,.12,.07],.025,"#23272d",[-.75,0,0]),e.box([0,.935,.335],[.16,.055,.02],"#7fe0ff",[-.75,0,0]),e.quad([-.17,.7,.58],[.17,.7,.58],[.12,.9,.44],[-.12,.9,.44],"#2f3e4a",!0),e.tube([[0,.3,.12],[0,.3,-.5],[0,.29,-1],[0,.26,-1.32]],[[.21,.27],[.2,.25],[.185,.26],[.13,.15]],n.strake,16),e.tube([[0,.6,.14],[0,.565,-.12],[0,.55,-.42],[0,.6,-.66],[0,.615,-.95],[0,.55,-1.26]],[[.12,.09],[.16,.095],[.185,.1],[.185,.1],[.175,.1],[.12,.06]],n.seat,18);for(const o of[-.6,-.68])e.tube([[-.187,.58,o],[-.12,.69,o],[0,.714,o],[.12,.69,o],[.187,.58,o]],Array(5).fill(.009),n.stripe,6);e.tube([[-.13,.5,-1.22],[-.12,.6,-1.4],[0,.63,-1.44],[.12,.6,-1.4],[.13,.5,-1.22]],Array(5).fill(.018),"#c7ccd1",8);for(let o=-3;o<=3;o++)e.box([o*.13,.25,-1.44],[.05,.02,.24],"#3a3f47");e.rod([0,-.16,-1.5],[0,-.16,-1.67],.12,.085,"#30343a",14),e.rod([0,-.16,-1.66],[0,-.16,-1.68],.07,.07,"#0c0d0f",14),e.tube([[0,.3,1.52],[0,.22,1.6]],[.02,.02],"#c7ccd1",7);const s=new Ye,r=e.mesh();return r.geometry.scale(1/r1,1,8/s1),s.add(r),s.name="BoatHull",s}const[Ks,rl]=["#d3d8da","#23262b"],[Uc,o1,Kr]=[5.3,2.15,.3],_E="airscrew",yE=[0,2.98,1.42],Oc=n=>o1+.045*Math.abs(n);function ih(n,e,t,i,a,s,r,o){n.sheet(Math.max(2,Math.round((t-e)*14)),18,(c,l)=>{const u=e+(t-e)*c/Math.max(2,Math.round((t-e)*14)),h=l/18*Math.PI*2,f=Math.sqrt(Math.max(0,1-Math.abs(u)**7)),[d,m,b]=r(u*i);return[d,m+s*f*Math.sin(h)*(.62+.38*Math.cos(h)),b+a/2*(.35+.65*f)*Math.cos(h)]},o)}function ME(n){const e=new qe,t=o=>[o,Oc(o),Kr];ih(e,-.8,.8,Uc,1.65,.13,t,n.canopy);for(const o of[-1,1])ih(e,o<0?-1:.8,o<0?-.8:1,Uc,1.65,.13,t,n.band);for(const o of[-1,1]){const c=h=>{const f=ut((h+4)/8);return[o*(f.b-.03),f.top+.02,h]},l=(h,f)=>[o*h,Oc(h)-.06,f];for(const[h,f]of[[-.5,-.25],[1.3,.85],[-.5,.85]])e.tube([c(h),l(.62,f)],[.024,.024],Ks,8);for(const[h,f]of[[-.35,-.1],[1.15,.75]])e.tube([c(h),l(2.9,f)],[[.022,.05],[.022,.05]],Ks,8);const u=4.15;e.tube([[o*u,0,-.75],[o*u,-.04,-.2],[o*u,-.04,.6],[o*u,.07,1.15]],[[.05,.05],[.17,.15],[.19,.17],[.05,.05]],n.strake,14),e.tube([[o*u,.135,-.45],[o*u,.14,.8]],[[.05,.012],[.05,.012]],n.band,8);for(const h of[0,.6])e.tube([[o*u,.08,h],l(u,h)],[[.018,.04],[.018,.04]],Ks,8);e.bar([o*u,.15,0],l(u,.6),.012,.012,Ks),e.box([o*3.5,Oc(3.5)+.028,Kr-.55],[1.5,.012,.03],rl,[0,0,o*.045]),e.ball([o*(Uc-.08),Oc(Uc),Kr+.3],.05,o>0?"#ff4b3a":"#37d67a"),e.tube([[o*.5,ut(.02).top,-3.85],[o*.95,2.1,-4.3]],[.02,.02],Ks,8)}e.tube([[0,o1+.05,Kr+.1],[0,2.8,Kr+.15]],[[.07,.42],[.06,.36]],n.strake,12),e.tube([[0,2.98,-.75],[0,2.98,-.35],[0,2.98,.35],[0,2.98,1],[0,2.98,1.24]],[.06,.2,.31,.32,.24],n.cowl,20),e.tube([[0,2.98,.86],[0,2.98,.94]],[.328,.328],n.stripe,20,0),e.rod([0,2.98,1.27],[0,2.98,1.36],.17,.12,rl,16);for(const o of[-1,1])e.tube([[o*.27,2.84,.75],[o*.37,2.8,.45],[o*.37,2.8,.1]],[.04,.04,.045],"#6b5a4c",9);ih(e,-1,1,1.75,.85,.055,o=>[o,2.14,-4.3],n.canopy),e.tube([[0,.3,-3.97],[0,1.2,-4],[0,2.12,-4.06]],[[.035,.1],[.03,.12],[.03,.2]],n.strake,12);const a=new qe;a.tube([[0,0,-.08],[0,0,.05],[0,0,.2]],[.13,.12,.03],n.stripe,16);for(let o=0;o<3;o++){const c=o*Math.PI*2/3,l=u=>[Math.cos(c)*u,Math.sin(c)*u,0];a.tube([l(.08),l(.4),l(.72)],[.035,.06,.045],rl,8),a.tube([l(.73),l(.82)],[.045,.035],"#f2b824",8)}const s=new Ye;s.name=_E,s.position.set(...yE),s.add(a.mesh());const r=new Ye;return r.add(e.mesh(),s),r}function wE(n,e){const t=new qe,i=(r,o,c)=>{for(let l=1;l<r.length;l++){const[[u,h,f],[d,m,b]]=[r[l-1],r[l]];t.tube([[0,u,(h+f)/2],[0,d,(m+b)/2]],[[c,(h-f)/2],[c,(m-b)/2]],o,14,.4)}};i([[.05,-.02,-.4],[.7,-.03,-.72],[1.35,-.06,-.74]],n.strake,.035),i([[1.35,-.06,-.74],[1.7,-.1,-.68]],n.band,.036),i([[-.75,-.06,-.3],[-.05,-.02,-.3]],Ks,.016);const a=La(e);t.tube([[0,.16,.02],[.02,.24,.45],[.05,.27,a]],[.024,.02,.018],rl,8);const s=new Ye;return s.add(t.mesh()),s}const Ri=-4,vs=8,xn=24;function ut(n){const e=kg(n),t=.36+.05*(1-n)+.56*Math.max(0,(n-.4)/.6)**2.1,i=Math.max(0,(n-.66)/.34),a=-.55+.05*(1-n)+(t-.12+.55)*i**2.4;return{z:Ri+vs*n,b:e,top:t,keel:a,chine:Math.min(a+.2+.1*i,t-.05)}}const c1=["plank","temuai","racer"],rn=(n,e,t)=>[n[0]+(e[0]-n[0])*t,n[1]+(e[1]-n[1])*t,n[2]+(e[2]-n[2])*t],pn=n=>[-n[0],n[1],n[2]],gn=-.2;function Nn(n,e=0){const t=ut(n),i=Math.max(.01,t.b-e);return{gun:[i,t.top,t.z],chine:[Math.max(.008,i*.74),t.chine+e,t.z],keel:[0,t.keel+e,t.z]}}const yf=(n,e,t)=>{const i=Math.sin(Math.floor((e+t*1.5)/3)*12.9898+t*78.233)*43758.5453;return new ue(n).multiplyScalar(.88+.2*(i-Math.floor(i)))},[ol,SE]=["#d3d8da","#3a2c24"];function Er(n,e=!0){const t=new qe,i=(u,h,f,d,m)=>t.quad(d,f,h,u,m),a=new ue(n.strake).multiplyScalar(.45);for(let u=0;u<xn;u++){const[h,f]=[Nn(u/xn),Nn((u+1)/xn)],[d,m]=[Nn(u/xn,.045),Nn((u+1)/xn,.045)],b=e?[0,.235,.25,.42,.445,.5,.525,1]:[0,.235,.25,.42,.5,1],g=e?[yf(n.strake,u,0),a,yf(n.strake,u,1),n.stripe,n.strake,n.stripe,n.band]:[n.strake,n.strake,n.strake,n.stripe,n.band];for(let p=0;p<g.length;p++){const[x,M,v,w]=[rn(h.gun,h.chine,b[p]),rn(h.gun,h.chine,b[p+1]),rn(f.gun,f.chine,b[p]),rn(f.gun,f.chine,b[p+1])];i(M,w,v,x,g[p]),i(pn(x),pn(v),pn(w),pn(M),g[p])}i(h.keel,f.keel,f.chine,h.chine,n.bottom),i(pn(h.chine),pn(f.chine),f.keel,h.keel,n.bottom),i(d.gun,m.gun,m.chine,d.chine,n.inside),i(pn(d.chine),pn(m.chine),pn(m.gun),pn(d.gun),n.inside);for(const p of[x=>x,pn]){t.bar(p(rn(h.gun,h.chine,.1)),p(rn(f.gun,f.chine,.1)),.05,.05,e?SE:n.wood);const x=e?.16:.11,M=({gun:[v,w,_]})=>[Math.max(.01,v-(e?.045:.015)),w+.014,_];t.bar(p(M(h)),p(M(f)),x,.04,e?n.stripe:n.wood),e&&t.bar(p([h.gun[0]+.04,h.gun[1]+.008,h.gun[2]]),p([f.gun[0]+.04,f.gun[1]+.008,f.gun[2]]),.022,.05,ol)}}const[s,r]=[Nn(0),Nn(0,.045)];for(const[u,h,f]of[[s,0,!1],[r,.07,!0]]){const d=[u.gun,u.chine,u.keel,pn(u.chine),pn(u.gun)].map(b=>[b[0],b[1],b[2]+h]),m=(b,g,p)=>f?t.quad(b,g,p,p,n.strake):t.quad(p,g,b,b,n.strake);m(d[0],d[1],d[2]),m(d[0],d[2],d[3]),m(d[0],d[3],d[4])}t.bar([-s.gun[0],s.gun[1]+.012,Ri+.03],[s.gun[0],s.gun[1]+.012,Ri+.03],.12,.05,n.wood),t.box([0,.2,Ri+.035],[.46,.5,.13],n.wood);for(let u=-3.2;u<2.6;u+=.72){const h=Nn((u-Ri)/vs,.05);for(const f of[d=>d,pn])t.bar(f(h.gun),f(h.chine),.045,.05,n.wood)}const[o,c]=[ut(.86),ut(1)];t.bar([0,o.keel-.01,o.z],[0,c.keel+.02,c.z+.01],.06,.08,n.wood),t.bar([0,c.keel,c.z+.01],[0,c.top+.1,c.z+.05],.07,.08,n.wood);const l=new Ye;return l.add(t.mesh()),l.name="BoatHull",l}function TE(n){const e=Er(n),t=new qe;((a,s,r,o)=>{let c=[0,s,a];for(let l=1;l<=6;l++){const u=l/6,h=[0,s+o*u,a+r*(.34*u-.42*u*u)];t.bar(c,h,.09-.04*u,.17-.1*u,l>4?n.stripe:n.strake),c=h}t.ball(c,.05,n.stripe,[1,1,.8],8)})(3.96,ut(1).top,1,.55);for(const a of[-1,1])t.bar([a*.58,ut(0).top,-3.95],[a*.6,ut(0).top+.34,-4.02],.05,.12,n.band);return e.add(t.mesh()),e}function EE(n){const e=Er(n),t=new qe,[i,a]=[ut(.8),ut(.768)];t.quad([-i.b*.9,i.top+.02,i.z],[i.b*.9,i.top+.02,i.z],[a.b*.86,i.top+.3,a.z],[-a.b*.86,i.top+.3,a.z],"#8fb6c4",!0),t.bar([-a.b*.86,i.top+.3,a.z],[a.b*.86,i.top+.3,a.z],.03,.03,"#d9dde0");for(const s of[-.09,.09])for(let r=0;r<4;r++){const[o,c]=[ut(.8+r*.045),ut(.8+(r+1)*.045)];t.bar([s*(1-r*.12),o.top+.004,o.z],[s*(1-(r+1)*.12),c.top+.004,c.z],.08,.02,n.stripe)}return e.add(t.mesh()),e}function l1(n,e,t,i){const s=(r,o,c)=>{const l=ut(e+(t-e)*o/12);return[r*Math.max(.02,l.b-.05),l.top+c,l.z]};for(const r of[-1,1]){for(const o of[i,i*.5])n.tube(Array.from({length:13},(c,l)=>s(r,l,o)),Array(13).fill(o===i?.016:.01),"#e8eaea",6);for(let o=0;o<=12;o+=3)n.rod(s(r,o,0),s(r,o,i),.014,.014,"#e8eaea",6)}}function Qp(n){const e=Er(n,!1),t=new qe,i=8,a=ut(.78),s=(r,o)=>{const c=r/i*2-1;return[c*a.b*(.94-.05*o),a.top+.01+o*.32*(1-.25*c*c),a.z-.34*c*c-.2*o]};for(let r=0;r<i;r++)t.quad(s(r,0),s(r+1,0),s(r+1,1),s(r,1),"#7fa6b4",!0),t.bar(s(r,1),s(r+1,1),.026,.026,"#d9dde0"),t.bar(s(r,0),s(r+1,0),.03,.04,"#d9dde0");l1(t,.84,.985,.2);for(const r of[-1,1])t.tube(Array.from({length:13},(o,c)=>{const l=ut(c/12);return[r*(l.b+.02),l.top-.03,l.z]}),Array(13).fill(.032),"#2a2d31",7);return e.add(t.mesh()),e}function AE(n){const e=Er(n,!1),t=new qe;l1(t,.08,.72,.3);const i=ut(.86);return t.pad([0,i.top+.03,i.z],[i.b*1.3,.05,.5],.02,"#dfe3e2"),t.box([0,i.top+.058,i.z],[i.b*1.15,.006,.42],"#33383d"),e.add(t.mesh()),e}function RE(n){const e=Er(n,!1),t=new qe,i=(a,s,r,o)=>{const c=Array.from({length:9},(l,u)=>{const h=u/8;return[0,s-.12+(o+.12)*h**1.15,a+r*(.3*h-.36*h**3)]});t.tube(c,c.map((l,u)=>[.055-.004*u,.12-.011*u]),n.strake,10);for(const l of[2,4,6])t.tube([c[l],rn(c[l],c[l+1],.4)],[[.062-.004*l,.128-.011*l],[.06-.004*l,.124-.011*l]],l===4?n.stripe:n.band,10);t.ball(c[8],.055,"#c23b2c",[1,1.2,.8],10)};i(3.97,ut(1).top,1,.95),i(-3.97,ut(0).top,-1,.7);for(let a=2;a<xn-2;a+=2)for(const s of[r=>r,pn]){const r=(o,c)=>{const l=Nn(o/xn),u=rn(l.gun,l.chine,c);return s([u[0]+.007,u[1],u[2]])};t.quad(r(a,.27),r(a+1,.16),r(a+2,.27),r(a+1,.39),a%4?"#c23b2c":n.band,!0)}return e.add(t.mesh()),e}function CE(n){const e=new qe,t=.115,i=new ue(n.wood);for(let a=-5;a<=5;a++){const s=a*t;let[r,o]=[NaN,NaN];for(let c=.012;c<.93;c+=.01){const l=Nn(c,.05),u=(gn-l.chine[1])/(l.gun[1]-l.chine[1]),h=l.chine[0]+(l.gun[0]-l.chine[0])*Math.max(0,u);u>-.2&&h>Math.abs(s)+t/2&&(Number.isNaN(r)&&(r=l.gun[2]),o=l.gun[2])}Number.isNaN(r)||e.box([s,gn,(r+o)/2],[t-.012,.03,o-r],i.clone().multiplyScalar(.62+.1*((a*7+35)%3)))}return e.mesh()}function PE(n,e){const t=new qe,[i,a]=[.76,9],s=h=>ut(h).top-.012;for(let h=0;h<a;h++){const[f,d]=[i+(1-i)*h/a,i+(1-i)*(h+.94)/a],[m,b]=[ut(f),ut(d)],g=new ue(n.wood).multiplyScalar(.92+.08*(h%3));t.quad([-b.b,s(d),b.z],[b.b,s(d),b.z],[m.b,s(f),m.z],[-m.b,s(f),m.z],g,!0)}if(c1.includes(e.hull))for(let h=1;h<a-1;h++){const[f,d]=[ut(i+(1-i)*h/a),ut(i+(1-i)*(h+1)/a)];for(const[m,b,g]of[[.1,.003,n.stripe],[.135,.006,n.strake]]){const[p,x]=[Math.max(.01,f.b-m),Math.max(.01,d.b-m)],M=(v,w)=>[v,w.top-.012+b,w.z];t.quad(M(-x,d),M(x,d),M(p,f),M(-p,f),g,!0)}}const r=ut(i);t.box([0,r.top-.03,r.z],[r.b*2,.17,.04],n.stripe);const[o,c,l]=tm;t.rod([o,ut(.93).top,l],[o,c-.06,l],.03,.026,"#c9ccd0"),t.tube([[o,c,l-.1],[o,c,l-.04],[o,c,l+.05]],[.045,.072,.082],"#23262b",14),t.rod([o,c,l+.05],[o,c,l+.095],.088,.088,"#c9ccd0",16),t.rod([o,c,l+.09],[o,c,l+.1],.072,.072,"#f5efd9",16);const u=new Ye;if(u.add(t.mesh(),m1(tm,1.5,9,.075)),e.name){const h=vd(e.name,r.b*1.8,.14);h.position.set(0,r.top-.03,r.z-.022),h.rotation.y=Math.PI,u.add(h)}return u}function vd(n,e,t,i="#1c1a17"){if(typeof document>"u")return new Ye;const a=document.createElement("canvas");[a.width,a.height]=[512,Math.round(512*t/e)];const s=a.getContext("2d");s.fillStyle=i,s.font=`800 ${Math.round(a.height*.8)}px system-ui, sans-serif`,s.textAlign="center",s.textBaseline="middle",s.fillText(n,256,a.height/2,490);const r=new Wl(a);return r.colorSpace=Vt,r.anisotropy=4,new ft(new gs(e,t),new tn({map:r,transparent:!0,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2}))}const ct=.12,LE=[[.45,ct,1.15],[-.46,ct,.5],[.47,ct,-.2],[-.47,ct,-.9],[.46,ct,-1.55],[-.42,ct,1.8]];Array.from({length:12},(n,e)=>[e%2?-.47:.47,ct,1.75-e*.3]);const u1=([n,e,t],i)=>[n*Di[i].shape.beam,e,t*Di[i].shape.length],Kn=[-.26,ct,-3.28],kE=n=>Di[n].jet?xE:u1(Kn,n);ut(.85).top,ut(.85).z;const bo=[-1.7,2.02],Bc=[-2.62,-1.7];function es(n){const e=Nn((n-Ri)/vs,.05);return e.chine[0]+(e.gun[0]-e.chine[0])*(ct-e.chine[1])/(e.gun[1]-e.chine[1])}function h1(n,e,t,i,a,s,r){for(let c=0;c<5;c++){const[l,u]=[c,c+1].map(h=>bo[0]+(bo[1]-bo[0])*h/5);for(let h=0;h<i;h++){const f=d=>e*Math.max(.05,es(d)-.02-(h+.5)*a);n.bar([f(l),t,l],[f(u),t,u],a-.012,s,r(h))}}}function em(n){const e=new qe,t=s=>new ue(n.seat).multiplyScalar(.86+.07*((s*5+2)%4));for(const s of[-1,1]){h1(e,s,ct-.015,4,.088,.03,t);for(let r=bo[0]+.05;r<bo[1];r+=.9){const o=s*(es(r)-.35);e.bar([o,ct-.05,r],[s*es(r),ct-.05,r],.05,.05,n.wood),e.box([o,(ct+gn)/2-.03,r],[.045,ct-gn-.05,.05],n.wood)}}const i=8,a=(Bc[1]-Bc[0])/i;for(let s=0;s<i;s++){const r=Bc[0]+(s+.5)*a;e.box([0,ct,r],[es(r)*2,.03,a-.012],t(s))}for(const s of Bc)e.box([0,(ct+gn)/2-.01,s],[es(s)*1.9,ct-gn-.02,.03],n.wood);return f1(e,n),e}function f1(n,e){n.box([Kn[0],ct-.02,Kn[2]],[.56,.04,.42],e.seat),n.box([Kn[0],(ct+gn)/2-.03,Kn[2]],[.46,ct-gn-.04,.3],e.wood),n.rod([Kn[0]-.24,ct+.15,Kn[2]-.25],[Kn[0]+.2,ct+.15,Kn[2]-.25],.12,.12,"#a8431f",12);for(const t of[-.15,.11])n.rod([Kn[0]+t,ct+.15,Kn[2]-.25],[Kn[0]+t+.02,ct+.15,Kn[2]-.25],.124,.124,"#7c2f14",12)}const Mf=Array.from({length:14},(n,e)=>{const t=2.3-Math.floor(e/2)*.72;return[(e%2?-1:1)*Math.min(.36,es(t)-.2),ct,t]});function zE(n){const e=new qe;for(let t=0;t<Mf.length;t+=2){const i=Mf[t][2];e.box([0,ct-.02,i],[es(i)*2,.04,.17],yf(n.seat,t,3)),e.box([0,(ct+gn)/2-.02,i],[.05,ct-gn-.04,.05],n.wood)}return f1(e,n),e.mesh()}function DE(n,e){const t=new Ye,i=Mf.map(l=>u1(l,n)),a=[0,1].map(l=>{const u=a1(xs("paddler",e.cowl,{sit:!0,seed:l,arms:!1}).root),h=new fa(u,Ll,i.length/2);return i.filter((f,d)=>d%4===l||d%4===3-l).forEach(([f,d,m],b)=>h.setMatrixAt(b,yn([f,d-.06,m]))),t.add(h),h}),s="#ad7450",r=[1,-1].map(l=>{const u=new qe,[h,f]=[[l*.2,-.2,.42],[l*.05,.12,.36]];u.tube([[l*.19,0,0],[l*.25,-.17,.2],h],[.05,.04,.028],s,8),u.tube([[l*-.19,0,0],[l*-.14,-.04,.25],f],[.05,.04,.028],s,8);for(const b of[h,f])u.ball(b,.042,s,[1,.8,1.1],8);const d=rn(f,h,3.3);u.rod(rn(f,h,-.12),d,.015,.017,"#8a5a34",7),u.tube([rn(f,h,2.7),rn(f,h,3.1),d,rn(f,h,4)],[[.02,.012],[.065,.013],[.085,.012],[.06,.008]],e.strake,10);const m=new fa(u.geometry(),Ll,i.length/2);return m.frustumCulled=!1,t.add(m),{m,side:l,at:i.filter(([b])=>b*l>0)}});for(const l of a)l.frustumCulled=!1;const o=new ze,c=(l,u)=>{const h=l*Math.PI*2,f=.12+.42*u;for(const{m:d,side:m,at:b}of r)o.makeRotationFromEuler(new di(Math.cos(h)*-f+.1,0,m*(.16+.26*Math.max(0,-Math.sin(h))*Math.min(1,u*3)))),b.forEach(([g,p,x],M)=>d.setMatrixAt(M,yn([g,p+.44,x+.03]).multiply(o))),d.instanceMatrix.needsUpdate=!0};return c(0,0),{root:t,stroke:c}}const IE=[[.13,.27],[.15,.5],[.07,.6],[-.36,.645],[-.46,.57],[-.41,.27]],La=n=>.72*Di[n.hull].shape.length+.04;function Jr(n,e,t,i){const a=new qe,s="#53575c";for(const f of[-.08,.08])a.pad([f*e,-.02,.05],[.05*e,.32,.12],.015,s);a.rod([-.12*e,.1,.02],[.12*e,.1,.02],.025,.025,"#2a2c30",10),a.tube([[0,.14,-.17],[0,-.2,-.17],[0,-.5,-.19],[0,-.72,-.2]],[[.085*e,.14*e],[.06*e,.12*e],[.04*e,.12*e],[.03*e,.12*e]],s,14),a.pad([0,-.5,-.27],[.2*e,.018,.42*e],.008,s),a.tube([[0,-.74,.02],[0,-.74,-.1],[0,-.74,-.3*e],[0,-.74,-.4*e]],[.018,.05,.058,.045],s,14),a.quad([0,-.76,-.06],[0,-.76,-.3],[0,-.96,-.3],[0,-.92,-.2],s,!0),a.ball([0,-.74,-.46*e],.036,"#8f7034",[1,1,1.6],10);for(let f=0;f<3;f++)a.add(new Fa(1,10,6),"#b08a3e",yn([0,0,0],[0,0,f*Math.PI*2/3]).premultiply(yn([0,-.74,-.44*e])).multiply(yn([0,.105,0],[0,.6,0],[.055,.085,.008])),!0);a.pad([0,.19,-.16],[.3*e,.17,.46*e],.05,"#2a2c30");const r=IE.map(([f,d])=>new le(f*e,.27+(d-.27)*e)),o=new ug;r.forEach((f,d)=>{const[m,b]=[r[(d+r.length-1)%r.length],r[(d+1)%r.length]],[g,p]=[f.clone().lerp(m,.38),f.clone().lerp(b,.38)];d?o.lineTo(g.x,g.y):o.moveTo(g.x,g.y),o.quadraticCurveTo(f.x,f.y,p.x,p.y)}),o.closePath();const c=new id(o,{depth:.24*e,curveSegments:5,bevelThickness:.07*e,bevelSize:.05*e,bevelOffset:-.05*e,bevelSegments:5});a.add(c,n.cowl,yn([.12*e,0,0],[0,-Math.PI/2,0]));const l=f=>.27+(f-.27)*e;for(const f of[-.193*e,.193*e])a.quad([f,l(.35),.07*e],[f,l(.43),.08*e],[f,l(.46),-.34*e],[f,l(.36),-.32*e],n.flash,!0);a.pad([0,l(.63),-.14*e],[.1*e,.035,.2*e],.014,"#1b1d20");const u=f=>[.05*((f-.05)/.7),.2+.07*Math.min(1,(f-.05)/.55),f];a.tube([u(.05),u(.3),u(i-.14)],[.026,.022,.018],"#2a2c30",8),a.tube([u(i-.16),u(i)],[.026,.026],"#111",10);const h=new Ye;if(h.add(a.mesh()),t)for(const f of[-1,1]){const d=vd(`SUNGAI ${t}`,.4*e,.085*e,new ue(n.cowl).getHSL({h:0,s:0,l:0}).l>.5?"#1b1e23":"#e9e6dc");d.position.set(f*.196*e,l(.515),-.14*e),d.rotation.y=f*Math.PI/2,h.add(d)}return h}function NE(n,e){const t=new qe,i=La(e);t.tube([[.03,.3,i],[0,.16,0],[0,-.35,-1.1]],[.02,.022,.02],"#8a5a34",8),t.tube([[0,-.28,-.95],[0,-.42,-1.25],[0,-.62,-1.7]],[[.02,.02],[.014,.12],[.01,.1]],n.strake,10),t.rod([-.05,.08,.02],[.05,.08,.02],.03,.03,"#cdb88c",8);const a=new Ye;return a.add(t.mesh()),a}function FE(n,e){const t=new qe;t.box([0,.16,.02],[.3,.26,.36],n.cowl),t.box([0,.31,.02],[.24,.06,.28],n.flash),t.rod([.1,.3,.1],[.1,.52,.1],.03,.04,"#777"),t.rod([0,.1,-.1],[0,-.62,-1.5],.03,.025,"#8b9094"),t.add(new Xi(.26,.05,.02),"#b08a3e",yn([0,-.63,-1.52],[.4,0,.6])),t.bar([0,.2,.18],[0,.34,La(e)+.1],.035,.035,"#333");const i=new Ye;return i.add(t.mesh()),i}function UE(n,e,t,i,a){for(const s of[t,(t+i)/2,i]){const r=ut((s-Ri)/vs);for(const o of[-1,1])n.rod([o*(r.b-.03),r.top,s],[o*.68,a,s],.018,.018,"#d9d9d4",6);n.rod([-.68,a,s],[.68,a,s],.018,.018,"#d9d9d4",6)}return a}const ah=(n,e,t)=>n.cowl===cl.paint.cowl?{...n,cowl:e,flash:t}:n,Gc={hull:{plank:n=>Er(n),temuai:TE,speed:Qp,racer:EE,tourist:AE,regatta:RE,jetski:vE,seaplane:Qp},deck:{none:()=>new Ye,boards:CE},bow:{none:()=>new Ye,foredeck:PE},seats:{none:()=>new Ye,thwarts:zE,benches:n=>em(n).mesh(),cushions:n=>{const e=em(n);for(const t of[-1,1])h1(e,t,ct+.02,1,.33,.05,()=>n.band);return e.mesh()}},canopy:{none:()=>new Ye,wings:ME,awning:n=>{const e=new qe,[t,i,a]=[-2.35,2.05,1.78],s=(h,f)=>[h*.8,a+.2*Math.sqrt(Math.max(0,1-Math.abs(h)**2.6))-.05-.07*(2*f-1)**2-.018*Math.sin(f*3*Math.PI)**2,t+(i-t)*f],[r,o]=[10,12],c=new ue(n.canopy).multiplyScalar(.62);for(let h=0;h<r;h++)for(let f=0;f<o;f++){const[d,m,b,g]=[[h,f],[h+1,f],[h+1,f+1],[h,f+1]].map(([p,x])=>s(p/r*2-1,x/o));e.quad(d,m,b,g,new ue(n.canopy).multiplyScalar(f%4===0||f%4===3?1:1.12),!0)}for(const h of[0,1/3,2/3,1])e.tube(Array.from({length:r+1},(f,d)=>{const[m,b,g]=s(d/r*2-1,h);return[m,b-.012,g]}),Array(r+1).fill(.02),h%1?ol:c,7);const l=(h,f)=>{const d=ut((f-Ri)/vs);return[h*(d.b-.02),d.top+.03,f]},u=(h,f)=>e.bar(h,f,.024,.006,"#1a1c1f");for(const h of[-1,1]){e.bar(s(h,0),s(h,1),.012,.075,c);for(const[f,d]of[[-1.1,[0,1/3]],[.95,[2/3,1]],[-.2,[1/3,2/3]]]){for(const b of d)e.tube([l(h,f),s(h,b)],[.017,.017],ol,7);const m=l(h,f);e.pad([m[0],m[1],m[2]],[.05,.05,.12],.015,"#8d9498")}u(s(h,1),l(h,3)),u(s(h,0),l(h,-3.55));for(const f of[0,1])e.box(rn(s(h,f),l(h,f?3:-3.55),.6),[.04,.03,.05],ol)}return e.mesh()},temuai:n=>{const e=new qe,t=UE(e,n,-2.2,1.9,1.72);e.box([0,t+.05,-.15],[1.6,.05,4.7],n.canopy),e.box([0,t+.09,-.15],[1.2,.05,4.4],n.wood);for(const i of[-.8,.8])e.box([i,t+.01,-.15],[.04,.16,4.7],n.stripe);return e.mesh()}},engine:{none:()=>new Ye,outboard60:(n,e)=>Jr(n,1,"60",La(e)),outboard25:(n,e)=>Jr(n,.78,"",La(e)),outboard90:(n,e)=>Jr(ah(n,"#20242a","#e2b22c"),1.16,"90",La(e)),outboard150:(n,e)=>Jr(ah(n,"#e9ecee","#c4242b"),1.36,"150",La(e)),outboard200:(n,e)=>Jr(ah(n,"#16202e","#3fc1e0"),1.48,"200",La(e)),longtail:FE,oar:NE,rudder:wE},extras:{none:()=>new Ye,working:()=>{const n=new qe;n.box([.32,gn+.16,-3.4],[.26,.3,.4],"#c23b2c"),n.rod([.32,gn+.31,-3.35],[.32,gn+.36,-3.35],.04,.04,"#222"),n.rod([.1,gn+.02,2.3],[.1,gn+.09,2.3],.12,.15,"#cdb88c",10),n.rod([.3,gn+.02,-2.8],[.3,gn+.2,-2.8],.08,.11,"#3d7dc4",10);for(const[e,t]of[[.3,1],[.62,1],[.3,-1],[.62,-1]]){const i=ut(e);n.add(new Hi(.12,.045,6,12),"#1f2022",yn([t*(i.b+.03),i.top-.2,i.z],[0,Math.PI/2,0]),!0),n.rod([t*i.b,i.top+.02,i.z],[t*(i.b+.03),i.top-.1,i.z],.012,.012,"#cdb88c",5)}return n.mesh()}}},cl={hull:"plank",deck:"boards",bow:"foredeck",seats:"benches",canopy:"none",engine:"outboard60",extras:"working",name:"KE MANA BOS?",words:"",sticker:"",ink:"#f4f1e6",neon:"",props:[],drawing:"",cloth:"#f4f1e6",wear:0,paint:{wood:"#b5703c",strake:"#97211d",band:"#6f1518",stripe:"#f0bd1f",bottom:"#4a2520",inside:"#a5572f",seat:"#cf8748",canopy:"#223a72",cowl:"#4a4f56",flash:"#d0342c"}},[Yn,xo]=[1024,256],sh=(n,e,t,i)=>Gt(n,Array.from({length:10},(a,s)=>[e+Math.sin(s*Math.PI/5)*i*(s%2?.42:1),t-Math.cos(s*Math.PI/5)*i*(s%2?.42:1)])),Gt=(n,e)=>{n.beginPath();for(const[t,i]of e)n.lineTo(t,i);n.closePath(),n.fill()};function OE(n,e,t,i){n.scale(1/i,1),n.font="italic 900 186px system-ui, sans-serif",n.textAlign="center",n.textBaseline="middle",n.lineJoin="round";const a=[Yn*i/2,xo/2+8,Yn*i*.94],s=new ue(t).getHSL({h:0,s:0,l:0}).l>.35?"#14110f":"#f7f2e2";n.strokeStyle=n.fillStyle=s,n.lineWidth=34,n.fillText(e,a[0]+12,a[1]+12,a[2]),n.strokeText(e,...a),n.fillStyle=t,n.fillText(e,...a)}const BE=[.015,.985,.03,.97],d1={flames:(n,e)=>{for(const[t,i]of[[e,1],["#f59a1b",.74],["#ffe05a",.46]]){n.fillStyle=t,n.beginPath(),n.moveTo(0,128-118*i);const a=5;for(let s=0;s<a;s++){const r=128+((s+.5)/a*2-1)*112*i,o=(s%2?620:960)*(.35+.65*i);n.bezierCurveTo(o*.35,r-50*i,o*.6,r+26*i,o,r-12),n.bezierCurveTo(o*.6,r+44*i,o*.3,r+10*i,150*i,r+24*i)}n.lineTo(0,128+118*i),n.fill()}},shark:(n,e)=>{n.fillStyle="#7c1420",Gt(n,[[20,150],[330,128],[560,178],[330,246],[40,222]]),n.fillStyle=e;for(let t=0;t<9;t++){const i=30+t*56,[a,s]=[150-22*Math.sin(t/9*2.4)+t*2.4,224+18*Math.sin(t/9*2.6)-t*4.6];Gt(n,[[i,a],[i+56,a],[i+26,a+40]]),Gt(n,[[i,s],[i+56,s],[i+30,s-36]])}n.beginPath(),n.ellipse(420,72,44,28,.15,0,7),n.fill(),n.fillStyle="#111",n.beginPath(),n.arc(408,74,15,0,7),n.fill(),n.fillStyle=e;for(let t=0;t<3;t++)Gt(n,[[690+t*46,80],[712+t*46,80],[684+t*46,200],[664+t*46,200]])},waves:(n,e)=>{n.strokeStyle=e,n.lineCap="round";for(let t=0;t<3;t++){n.globalAlpha=1-t*.25,n.lineWidth=24-t*6,n.beginPath();for(let i=20;i<=1e3;i+=10)n.lineTo(i,70+t*62+Math.sin(i/46+t)*24*(1-i/1400));n.stroke()}},bolt:(n,e)=>{n.fillStyle=e,Gt(n,[[20,120],[430,40],[380,108],[760,62],[680,122],[1010,116],[600,196],[650,142],[280,206],[330,140]])},checker:(n,e)=>{n.fillStyle=e;for(let t=0;t<20;t++)for(let i=0;i<4;i++)(t+i)%2&&(n.globalAlpha=Math.min(1,(20-t)/9),n.fillRect(t*48+16,32+i*48,48,48))},simpur:(n,e)=>{for(const[t,i,a]of[[170,128,112],[450,150,80],[680,112,56],[860,140,38]]){n.fillStyle=e;for(let s=0;s<5;s++){const r=s/5*Math.PI*2-1.57;n.beginPath(),n.ellipse(t+Math.cos(r)*a*.55,i+Math.sin(r)*a*.55,a*.5,a*.38,r,0,7),n.fill()}n.fillStyle="#c23b2c",n.beginPath(),n.arc(t,i,a*.22,0,7),n.fill()}},songket:(n,e)=>{n.strokeStyle=n.fillStyle=e,n.lineWidth=7;for(let t=0;t<9;t++){const[i,a]=[70+t*108,50];n.globalAlpha=Math.min(1,(10-t)/5),n.beginPath();for(const[s,r]of[[0,-84],[a,0],[0,84],[-a,0]])n.lineTo(i+s,128+r);n.closePath(),n.stroke(),Gt(n,[[i,86],[i+25,128],[i,170],[i-25,128]]);for(const s of[36,220])Gt(n,[[i+54,s-18],[i+68,s],[i+54,s+18],[i+40,s]])}n.fillRect(10,8,960,7),n.fillRect(10,241,960,7)},stripes:(n,e)=>{n.fillStyle=e;for(const[t,i,a]of[[56,44,1e3],[116,24,860],[156,14,700]])Gt(n,[[0,t],[a,t],[a-60,t+i],[0,t+i]])},stars:(n,e)=>{n.fillStyle=e;for(let t=0;t<26;t++){const i=t/26;sh(n,40+i**1.25*940,128+Math.sin(t*2.4)*(96-40*i),(44-30*i)*(t%3?.62:1))}},batik:(n,e)=>{n.strokeStyle=n.fillStyle=e,n.lineCap="round",n.lineWidth=11;const t=i=>128+Math.sin(i/90)*34;n.beginPath();for(let i=16;i<=1e3;i+=8)n.lineTo(i,t(i));n.stroke(),n.lineWidth=8;for(let i=0;i<9;i++){const[a,s]=[70+i*108,i%2?1:-1];n.beginPath();for(let r=0;r<=26;r++){const[o,c]=[r/26*5.2,40-r*1.25];n.lineTo(a+34+Math.sin(o)*c,t(a)+s*(62-Math.cos(o)*c))}n.stroke();for(const[r,o,c]of[[-26,34,.7],[70,20,-.6]])n.beginPath(),n.ellipse(a+r,t(a+r)+s*o,26,10,s*c,0,7),n.fill()}},tambang:(n,e)=>{n.fillStyle="#b3201c",n.fillRect(0,0,Yn,34),n.fillStyle=e;for(let r=0;r<Yn;r+=14)Gt(n,[[r,34/2],[r+7,2],[r+14,34/2],[r+7,32]]);const[i,a,s]=[Yn*.83,11.5,42];for(let r=0;i+r*a<Yn;r++)for(let o=0;o<5;o++){const c=o*5;n.fillStyle=(r+o)%2?"#17150f":e;const l=i+r*a+c;Gt(n,[[l,34+o*s],[l+a+.5,34+o*s],[l+a+5.5,34+(o+1)*s+.5],[l+5,34+(o+1)*s+.5]])}},own:(n,e,t)=>{const[i,a]=[236,236*go*.55];for(let s=0;s<4;s++)n.save(),n.translate(40+s*246,10),Jg(n,t,a,i),n.restore()},juara:(n,e)=>{n.fillStyle=n.strokeStyle=e,Gt(n,[[110,40],[250,40],[232,130],[200,160],[196,196],[236,214],[236,230],[124,230],[124,214],[164,196],[160,160],[128,130]]),n.lineWidth=13;for(const[t,i,a]of[[112,1.4,4.9],[248,-1.8,1.7]])n.beginPath(),n.arc(t,84,32,i,a),n.stroke();for(const[t,i]of[66,52,42,32,24].entries())sh(n,390+t*128,128+(t%2?22:-14),i);n.fillStyle="#c23b2c",sh(n,180,92,32)},naga:(n,e)=>{const t=a=>128+Math.sin(a/78)*58*Math.min(1,(a-60)/200),i=a=>40*(1-((a-200)/860)**2*.9);for(const[a,s]of[["#1d1a17",1.25],[e,1]]){n.fillStyle=a;for(let r=190;r<1e3;r+=5)n.beginPath(),n.arc(r,t(r),i(r)*.62*s,0,7),n.fill()}n.fillStyle="#c23b2c";for(let a=230;a<960;a+=44)Gt(n,[[a-16,t(a)-i(a)*.55],[a+16,t(a+16)-i(a)*.55],[a+22,t(a)-i(a)*1.35]]);n.fillStyle=e,Gt(n,[[24,118],[70,70],[150,56],[226,92],[236,160],[170,178],[120,150],[64,156],[52,142],[110,128]]),Gt(n,[[60,170],[120,164],[176,186],[116,206]]),Gt(n,[[150,60],[250,14],[196,78]]),n.fillStyle="#1d1a17",n.beginPath(),n.arc(126,96,12,0,7),n.fill()},bekantan:(n,e)=>{for(const[t,i,a]of[[150,128,108],[420,146,78],[640,154,60],[820,160,46]]){const s=(r,o,c,l,u)=>{n.fillStyle=r,n.beginPath(),n.ellipse(t+o*a,i+c*a,l*a,u*a,0,0,7),n.fill()};for(const r of[-.9,.9])s("#a85a2c",r,-.05,.2,.26);s("#a85a2c",0,-.12,.92,.86),s(e,0,.08,.7,.7);for(const r of[-.3,.3])s("#1d1a17",r,-.16,.1,.12);s("#d98a5c",0,.26,.2,.42),s("#8a4a26",0,.74,.26,.05)}},buaya:(n,e)=>{n.fillStyle=e,Gt(n,[[20,96],[250,70],[330,40],[420,62],[700,66],[1010,128],[700,190],[420,196],[330,172],[300,128],[40,118]]),Gt(n,[[36,186],[270,150],[330,176],[300,206],[70,206]]);for(const t of[430,660])Gt(n,[[t,180],[t+70,180],[t+40,240],[t-30,240]]);for(let t=400;t<940;t+=46)Gt(n,[[t,72+Math.max(0,t-700)*.19],[t+46,72+Math.max(0,t-654)*.19],[t+32,30+Math.max(0,t-700)*.24]]);n.fillStyle="#f7f3e4";for(let t=0;t<9;t++)Gt(n,[[52+t*27,116-t*.5],[74+t*27,116-t*.5],[63+t*27,142-t*2]]),Gt(n,[[62+t*24,184-t*3.6],[82+t*24,181-t*3.6],[72+t*24,160-t*3.4]]);n.fillStyle="#c23b2c",n.beginPath(),n.arc(338,74,14,0,7),n.fill()}};function ll(n,e,t,i,a,s,r=.008){if(typeof document>"u")return new Ye;const o=document.createElement("canvas");[o.width,o.height]=[Yn,xo],s(o.getContext("2d"));const c=new Wl(o);c.colorSpace=Vt,c.anisotropy=4;const[l,u,h]=[[],[],[]],f=[n,...Array.from({length:xn+1},(m,b)=>b/xn).filter(m=>m>n&&m<e),e];for(const m of[1,-1])for(const[b,g]of f.entries()){const p=(g-n)/(e-n),[x,M]=[Math.floor(g*xn)/xn,Math.ceil(g*xn)/xn],[v,w]=[Nn(x),Nn(M)],_=M>x?(g-x)/(M-x):0,S={gun:rn(v.gun,w.gun,_),chine:rn(v.chine,w.chine,_)};for(const E of[t,i]){const[R,k,I]=rn(S.gun,S.chine,E);l.push(m*(R+r),k,I),u.push(a&&m<0?p:1-p,E===t?1:0)}const y=l.length/3-4;b&&h.push(...m>0?[y,y+1,y+2,y+2,y+1,y+3]:[y,y+2,y+1,y+2,y+3,y+1])}const d=new gt;return d.setAttribute("position",new $e(l,3)),d.setAttribute("uv",new $e(u,2)),d.setIndex(h),d.computeVertexNormals(),new ft(d,new tn({map:c,transparent:!0,roughness:.55,side:on,polygonOffset:!0,polygonOffsetFactor:-2}))}function GE(n,e){let t=7;const i=()=>(t=t*16807%2147483647)/2147483647;n.lineCap="round";for(let a=0;a<[0,45,100,160][e];a++){const[s,r,o]=[i()*Yn,14+i()*226,14+i()**2*(60+e*50)];for(const[c,l,u]of[["rgba(30, 18, 10, 0.8)",9,4],[a%3?"rgba(232, 214, 184, 0.9)":"rgba(196, 164, 122, 0.95)",5.5,0]])n.strokeStyle=c,n.lineWidth=l*(.5+i()*.7),n.beginPath(),n.moveTo(s,r+u),n.lineTo(s+o,r+u+(i()-.5)*20),n.stroke()}if(!(e<2)){for(let a=0;a<(e-1)*5;a++){const[s,r,o]=[60+i()*(Yn-120),50+i()*150,20+i()*20],c=n.createRadialGradient(s-o*.2,r-o*.3,2,s,r,o);c.addColorStop(0,"rgba(12, 7, 4, 0.8)"),c.addColorStop(.7,"rgba(20, 12, 8, 0.45)"),c.addColorStop(.86,"rgba(240, 226, 200, 0.22)"),c.addColorStop(1,"rgba(240, 226, 200, 0)"),n.fillStyle=c,n.beginPath(),n.ellipse(s,r,o,o,0,0,7),n.fill()}if(!(e<3))for(const[a,s,r]of[[300,70,84],[716,110,64]]){n.fillStyle="#1b120c",n.fillRect(a-3,s-4,r+6,100),n.fillStyle="#b59467",n.fillRect(a,s,r,92),n.fillStyle="#4a3a28";for(const[o,c]of[[7,8],[r-11,8],[7,80],[r-11,80]])n.fillRect(a+o,s+c,5,6);n.fillRect(a,s+45,r,3)}}}const HE=new Hn({vertexColors:!0,toneMapped:!1}),VE={value:0},p1=n=>new Ln({transparent:!0,depthWrite:!1,blending:gh,side:on,uniforms:{uOn:VE,uTint:{value:new ue().setStyle(n,jn)}},vertexShader:"varying float vK; void main() { vK = uv.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uOn; uniform vec3 uTint; varying float vK; void main() { gl_FragColor = vec4(uTint * uOn * (vK > 1.5 ? 1.0 : 0.16 * vK * vK), 1.0); }"}),WE=p1("rgb(255, 237, 191)"),tm=[0,ut(.93).top+.24,ut(.93).z];function m1(n,e,t,i,a=""){const s=new Qf(e,t,20,1,!0).translate(0,-t/2,0).rotateX(-Math.PI/2+.11),r=new Zf(i,16).translate(0,0,.012),o=r.attributes.uv;for(let l=0;l<o.count;l++)o.setY(l,2);const c=new ft(ud([s,r]),a?p1(a):WE);return c.position.set(n[0],n[1],n[2]+.1),c.layers.set(1),c.renderOrder=3,c}const ul=[0,1.22,3.3],hl=[.58,2.95,-3.55],nm=.98;function jE({drawing:n,cloth:e,ink:t}){if(typeof document>"u")return new Ye;const i=document.createElement("canvas");[i.width,i.height]=[768,512],qE(i.getContext("2d"),{drawing:n,cloth:e,ink:t});const a=new Wl(i);a.colorSpace=Vt,a.anisotropy=4;const[s,r,o]=[[],[],[]],c=18;for(const u of[1,-1])for(let h=0;h<=c;h++){const f=h/c,[d,m]=[f*nm*go,.1*Math.sin(f*7.5)*Math.min(1,f*2.5)+u*.003];for(const g of[0,1])s.push(d*.42+m*.9,-g*nm-.05*f,-d*.9+m*.42),r.push(u>0?1-f:f,1-g);const b=s.length/3-4;h&&o.push(...u>0?[b,b+2,b+1,b+1,b+2,b+3]:[b,b+1,b+2,b+2,b+1,b+3])}const l=new gt;return l.setAttribute("position",new $e(s,3)),l.setAttribute("uv",new $e(r,2)),l.setIndex(o),l.computeVertexNormals(),new ft(l,new tn({map:a,roughness:.8,emissive:"#ffffff",emissiveMap:a,emissiveIntensity:.22}))}function qE(n,{drawing:e,cloth:t,ink:i}){const{width:a,height:s}=n.canvas;n.clearRect(0,0,a,s),e?Jg(n,e,a,s):(n.save(),n.scale(a/384,s/256),n.translate(22,0),d1.simpur(n,i===t?"#e2b22c":i),n.restore()),n.save(),n.globalCompositeOperation="destination-over",n.fillStyle=t,n.fillRect(0,0,a,s),n.restore()}function rh(n,e){const t=e.canopy!=="none",[i,a,s]=t?[-2.4,2.1,4]:[-2.6,2.4,5],r=(c,l)=>{const u=i+(a-i)*l,h=Math.abs(Math.sin(l*s*Math.PI))*.13,f=ut((u-Ri)/vs);return t?[c*.8,1.72-h,u]:[c*(f.b-.01),f.top+.52-h,u]},o=40;for(const c of[-1,1]){for(let l=0;l<o;l++)n.rod(r(c,l/o),r(c,(l+1)/o),.006,.006,"#23262b",3);if(!t)for(let l=0;l<=s;l++){const u=r(c,l/s);n.rod([u[0],u[1]-.52,u[2]],u,.014,.011,"#d9d9d4",5)}}return{at:r,n:o,bays:s}}const XE=["fairy","bunting","lanterns"],KE={spot:(n,e)=>{const[t,i,a]=ul;n.rod([t,ut(.91).top-.05,a],[t,i-.12,a],.025,.025,"#c9ccd0"),n.rod([t,i,a-.13],[t,i-.012,a+.06],.07,.125,"#23262b",12),n.rod([t,i-.012,a+.05],[t,i-.014,a+.08],.135,.135,"#c9ccd0",12),e.rod([t,i-.014,a+.075],[t,i-.016,a+.095],.112,.112,"#fff3cf",12)},fairy:(n,e,t)=>{const{at:i,n:a}=rh(n,t);for(const s of[-1,1])for(let r=1;r<a;r+=2)e.ball(i(s,r/a),.028,["#ffd27a","#ff7a5c","#8fe07a","#7ac4ff"][(r-1)/2%4],[1,1.25,1],6)},bunting:(n,e,t)=>{const{at:i,n:a}=rh(n,t),s=[t.paint.stripe,"#f4f1e6",t.paint.strake,"#c8302a","#2f7fa8"];for(const r of[-1,1])for(let o=1;o<a-1;o+=2){const[c,l]=[i(r,o/a),i(r,(o+1.3)/a)],u=[(c[0]+l[0])/2+r*.03,Math.min(c[1],l[1])-.19,(c[2]+l[2])/2];n.quad(c,l,u,u,s[(o-1)/2%5],!0)}},lanterns:(n,e,t)=>{const{at:i,bays:a}=rh(n,t);for(const s of[-1,1])for(let r=0;r<a;r++){const[o,c,l]=i(s,(r+.5)/a);n.rod([o,c,l],[o,c-.05,l],.005,.005,"#23262b",3),n.rod([o,c-.045,l],[o,c-.07,l],.035,.03,"#e2b22c",8),e.ball([o,c-.15,l],.1,r%2?"#ff8a2e":"#f0402a",[1,.85,1],10),n.rod([o,c-.25,l],[o,c-.23,l],.03,.035,"#e2b22c",8),n.rod([o,c-.33,l],[o,c-.25,l],.012,.006,"#e2b22c",5)}},banner:n=>{const[e,t,i]=hl;n.rod([e,.1,i],[e,t+.06,i],.024,.017,"#e8e6e0",8),n.ball([e,t+.1,i],.045,"#e2b22c",[1,1.2,1],8)},rods:n=>{for(const[e,t,i]of[[-3.05,.55,"#2f5f8f"],[-2.75,.4,"#a8382b"]]){const a=ut((e-Ri)/vs),[s,r]=[a.b-.03,a.top-.02],o=f=>[s+t*f**1.4,r+1.75*f,e-.45*f];n.rod([s,r-.16,e],[s,r+.08,e],.03,.034,"#c9ccd0",8),n.rod(o(0),o(.16),.017,.015,"#2a2320",6);for(let f=1;f<7;f++)n.rod(o(.02+f*.14),o(.02+(f+1)*.14),.013-f*.0014,.0116-f*.0014,i,5);const[c,l,u]=o(.17);n.rod([c-.05,l,u],[c+.03,l,u],.045,.045,"#d9b23c",10);const h=o(1);n.rod(h,[h[0]+.02,h[1]-.5,h[2]-.02],.003,.003,"#e8eaea",3),n.ball([h[0]+.02,h[1]-.52,h[2]-.02],.025,"#e0542a",[1,1.3,1],6)}},fruit:n=>{const e=ut(.8).top,t=(i,a,s)=>{n.lathe([i,e,a],[[s*.72,0],[s*.9,.06],[s,.13],[s*1.06,.14],[s*.94,.13],[s*.7,.06]],"#c79a5a",12);for(const r of[.03,.09])n.add(new Hi(s*(.8+r*1.5),.008,4,14),"#8a6234",yn([i,e+r,a],[Math.PI/2,0,0]))};t(.27,2.36,.17);for(let i=0;i<2;i++)for(let a=0;a<6;a++){const s=-.9+a*.34,[r,o]=[.27+Math.sin(s)*.1,2.36-.05+i*.1];n.tube([[.27,e+.27,o],[r,e+.24,o+.02],[r+Math.sin(s)*.08,e+.15,o+.04]],[.012,.026,.012],a%3?"#f2c930":"#d9c23a",6)}t(-.02,2.3,.14);for(let i=0;i<17;i++){const[a,s]=[i*2.4,Math.sqrt(i/17)*.11];n.ball([-.02+Math.cos(a)*s,e+.17-s*.45,2.3+Math.sin(a)*s],.036,i%4?"#c8252c":"#e0662a",[1,1,1],6)}},cat:n=>{const[e,t,i]=[-.24,ut(.815).top,2.52],[a,s,r]=["#d9853b","#f6e6cf","#a8571f"];n.tube([[e,t+.06,i-.08],[e,t+.17,i-.03],[e,t+.27,i+.03]],[.085,.08,.05],a,12);for(const[o,c]of[[.13,.087],[.2,.077]])n.add(new Hi(c,.009,5,14),r,yn([e,t+o,i-.05+o*.2],[Math.PI/2-.35,0,0]),!0);n.ball([e,t+.2,i+.055],.045,s,[.9,1.3,.7],8),n.ball([e,t+.35,i+.06],.072,a,[1.08,.95,1],12),n.ball([e,t+.332,i+.12],.034,s,[1.2,.8,.8],8),n.ball([e,t+.342,i+.147],.009,"#c8626a",[1.3,1,1],6);for(const o of[-1,1]){n.rod([e+o*.045,t+.4,i+.055],[e+o*.055,t+.465,i+.05],.028,.002,a,5),n.ball([e+o*.03,t+.362,i+.122],.013,"#22301c",[1,1.2,.6],6),n.tube([[e+o*.04,t+.17,i+.06],[e+o*.042,t+.02,i+.085],[e+o*.042,t+.015,i+.12]],[.024,.02,.018],a,7),n.ball([e+o*.07,t+.05,i-.03],.055,a,[.7,.9,1.2],8);for(const c of[-.006,.006])n.rod([e+o*.03,t+.33,i+.14],[e+o*.1,t+.33+c*3,i+.13],.0015,.001,"#ffffff",3)}n.tube([[e,t+.03,i-.15],[e+.1,t+.03,i-.17],[e+.17,t+.04,i-.09],[e+.16,t+.06,i-.02]],[.022,.021,.019,.014],a,7)},figurehead:(n,e,{paint:t})=>{const[i,a]=[ut(1).top,3.98],[s,r]=["#e2b22c","#c23b2c"],o=[[0,i-.12,a-.02],[0,i+.12,a+.1],[0,i+.34,a+.1],[0,i+.53,a+.06],[0,i+.62,a+.15]];n.tube(o,[[.07,.11],[.075,.11],[.07,.1],[.07,.095],[.075,.085]],t.strake,12);for(let c=0;c<7;c++){const l=c/6*3.4,u=rn(o[Math.floor(l)],o[Math.floor(l)+1],l%1);n.rod([0,u[1],u[2]-.07],[0,u[1]+.07,u[2]-.17],.035,.002,r,5),n.add(new Hi(.076,.007,4,14),s,yn(u,[Math.PI/2-(c>4?.5:.1),0,0],[1,1.35,1]),!0)}n.tube([[0,i+.66,a+.13],[0,i+.67,a+.27],[0,i+.65,a+.44]],[[.09,.07],[.072,.05],[.045,.03]],t.strake,12),n.tube([[0,i+.57,a+.17],[0,i+.54,a+.28],[0,i+.52,a+.4]],[[.06,.03],[.05,.022],[.03,.014]],s,10),n.tube([[0,i+.6,a+.2],[0,i+.58,a+.36],[0,i+.61,a+.5]],[.022,.016,.005],r,6);for(const c of[-1,1]){n.ball([c*.062,i+.71,a+.22],.027,"#fff6da",[1,1,1],8),n.ball([c*.08,i+.712,a+.236],.013,"#1d1a17",[1,1,1],6),n.tube([[c*.05,i+.71,a+.13],[c*.1,i+.84,a+.04],[c*.08,i+.96,a+.03]],[.022,.015,.004],s,7),n.tube([[c*.04,i+.64,a+.43],[c*.13,i+.6,a+.44],[c*.18,i+.68,a+.38]],[.01,.008,.002],s,5);for(let l=0;l<4;l++)n.rod([c*(.055-l*.007),i+.63,a+.28+l*.045],[c*(.053-l*.007),i+.585,a+.285+l*.045],.01,.001,"#fffdf2",4)}},flag:(n,e,{paint:t})=>{const[i,a]=[.52,-3.9];n.rod([i,.3,a],[i,1.75,a-.12],.016,.012,"#e8e6e0",6);const s=6,r=(o,c)=>[i+.07*Math.sin(o*1.15),1.72-(.4*(1-o/s)+.04)*c-o*.018,a-.12-o*.12];for(let o=0;o<s;o++)n.quad(r(o,0),r(o+1,0),r(o+1,.5),r(o,.5),t.stripe,!0),n.quad(r(o,.5),r(o+1,.5),r(o+1,1),r(o,1),t.strake,!0)},umbrella:(n,e,{paint:t})=>{const[i,a]=[.12,-3.12];n.rod([i,gn,a],[i,1.8,a],.02,.018,"#d9d9d4",6);const s=8;for(let r=0;r<s;r++){const[o,c]=[r,r+1].map(f=>f/s*Math.PI*2),l=f=>[i+Math.cos(f)*.85,1.6,a+Math.sin(f)*.85],u=f=>[i+Math.cos(f)*.45,1.83,a+Math.sin(f)*.45],h=r%2?t.canopy:"#f2ecdc";n.quad(l(o),l(c),u(c),u(o),h,!0),n.quad(u(o),u(c),[i,1.92,a],[i,1.92,a],h,!0)}},lifebuoy:n=>{const e=yn([.54,ct+.28,-1.93],[0,Math.PI/2,0]);for(let t=0;t<8;t++)n.add(new Hi(.21,.055,7,4,Math.PI/4).rotateZ(t*Math.PI/4),t%2?"#f4f1e6":"#e0542a",e,!0)},flowers:n=>{for(const e of[-.52,.52]){n.rod([e,ct+.01,-2.35],[e,ct+.2,-2.35],.08,.1,"#5d86a8",9);for(let t=0;t<16;t++){const[i,a]=[t*2.4,t%5/5];n.ball([e+Math.cos(i)*.15*(1-a*.5),ct+.27+a*.24,-2.35+Math.sin(i)*.15*(1-a*.5)],.055,t%3?t%2?"#d8327f":"#ec5aa0":"#3f7a3a",[1,.9,1],5)}}},cooler:n=>{n.box([.2,ct+.15,-2.1],[.46,.26,.32],"#2f74b8"),n.box([.2,ct+.305,-2.1],[.49,.06,.35],"#f2f4f5"),n.box([.2,ct+.35,-2.1],[.2,.025,.04],"#c9ccd0")},speaker:(n,e,{neon:t})=>{n.box([-.2,ct+.19,-2.1],[.36,.36,.24],"#17191d");for(const[i,a]of[[.13,.095],[.29,.05]])n.rod([-.2,ct+i,-1.985],[-.2,ct+i,-1.968],a,a,"#4a4f56",14),e.add(new Hi(a+.012,.007,4,16),t||"#ff9a3c",yn([-.2,ct+i,-1.972]))}};function JE(n){const e=new Ye,[t,i]=[new qe,new qe],{beam:a,length:s}=Di[n.hull].shape,r=new ze().makeScale(a,1,s),{jet:o,wings:c}=Di[n.hull];if(!o&&!c)for(const g of n.props){const[p,x]=[new qe,new qe];KE[g](p,x,n);const M=[[p,t],[x,i]].flatMap(([y,E])=>y.empty?[]:[{geo:y.geometry(),to:E}]),v=new pi;for(const{geo:y}of M)v.union(new pi().setFromBufferAttribute(y.attributes.position));const{x:w,z:_}=v.getCenter(new C),S=XE.includes(g)?r:new ze().makeTranslation(w*(a-1),0,_*(s-1));for(const{geo:y,to:E}of M)E.take(y.applyMatrix4(S))}if(n.neon)for(const g of[-1,1])for(let p=1;p<xn-1;p++){const[x,M]=[p,p+1].map(v=>{const w=Nn(v/xn),[_,S,y]=rn(w.gun,w.chine,.155);return[g*(_+.022),S,y]});i.bar([x[0]*a,x[1],x[2]*s],[M[0]*a,M[1],M[2]*s],.026,.03,n.neon)}if(t.empty||e.add(t.mesh()),i.empty||e.add(i.mesh(HE)),o)return e;if(n.props.includes("banner")&&!c){const g=jE(n);g.position.set(hl[0]*a,hl[1],hl[2]*s),e.add(g)}n.props.includes("spot")&&e.add(m1([ul[0],ul[1],ul[2]*s],2.6,14,.112));const l=new Ye;l.scale.set(a,1,s),e.add(l);const u=n.sticker&&d1[n.sticker],[h,f,d,m]=n.sticker==="tambang"?BE:[.52,.985,.17,.92];u&&l.add(ll(h,f,d,m,n.sticker==="own",g=>u(g,n.ink,n.drawing))),n.words&&l.add(ll(.31,.62,.12,.6,!0,g=>OE(g,n.words,n.ink,1.6),.01));const b=u&&n.sticker!=="tambang"?.06:.83;return n.name&&c1.includes(n.hull)&&l.add(ll(b,b+.09,.26,.5,!0,g=>{g.fillStyle="#121316",Gt(g,[[70,10],[Yn-4,10],[Yn-70,xo-10],[4,xo-10]]),g.fillStyle="#f7f7f3",g.font="800 190px system-ui, sans-serif",g.textAlign="center",g.textBaseline="middle",g.fillText("WT 0060",Yn/2,xo/2+10,Yn-190)},.011)),e}const oh=[0,.33,-.06],YE=({boat:n,engine:e,roof:t,style:{paint:i,...a},wear:s})=>({...g1(n,e,t),paint:i,...a,wear:s}),g1=(n,e,t)=>{const{paddled:i,roofed:a,jet:s,wings:r}=Di[n];if(s)return{hull:n,deck:"none",bow:"none",engine:"none",canopy:"none",seats:"none",extras:"none"};const o={deck:"boards",bow:"foredeck"};return r?{...o,hull:n,engine:"rudder",canopy:"wings",seats:"cushions",extras:"none"}:i?{...o,hull:n,engine:"oar",canopy:"none",seats:"thwarts",extras:"none"}:{...o,hull:n,engine:e,canopy:a&&t==="none"?"awning":t,seats:n==="tourist"?"cushions":"benches",extras:"working"}};function b1(n={}){const e={...cl,...n,paint:{...cl.paint,...n.paint}},t=new Ye,i={},a=new Ye;a.name="trim",t.add(a);const s=new Ye;t.add(s);const r=$E(),o=new Ye;o.name="wear",s.add(o);const c=new Ye;t.add(c);const l=m=>{for(const b of[...m.children])b.removeFromParent(),b.traverse(g=>{if(!(g instanceof ft))return;g.geometry.dispose();const{map:p}=g.material;p&&(p.dispose(),g.material.dispose())})},u=()=>{l(o);const m=ll(.02,.985,.03,.97,!1,b=>GE(b,e.wear),.013);m.visible=e.wear>0,m.renderOrder=1,o.add(m)},h=()=>{l(a),a.add(JE(e))},f=m=>{const b=i[m];l(b);const g=Gc[m][e[m]];if(!g)throw new Error(`no ${m} part called "${e[m]}"`);if(b.add(g(e.paint,e)),m!=="hull")return;const{shape:{beam:p,length:x},paddled:M,jet:v}=Di[e.hull];if(r.visible=o.visible=!v,s.scale.set(p,1,x),i.engine.position.set(oh[0],oh[1],Ri*x+oh[2]),l(c),d.stroke=()=>{},!M)return;const w=DE(e.hull,e.paint);c.add(w.root),d.stroke=w.stroke};for(const m of Object.keys(Gc))i[m]=new Ye,i[m].name=m,(m==="engine"?t:s).add(i[m]);const d={root:t,options:e,engine:i.engine,crew:c,stroke(){},fit(m,b){e[m]=b,f(m),(m==="canopy"||m==="hull")&&h(),m==="hull"&&f("engine")},dress(m){const{name:b,wear:g}=e,p=JSON.stringify(e);Object.assign(e,m),e.wear!==g&&u(),e.name!==b&&f("bow"),JSON.stringify({...e,wear:g,name:b})!==p&&h()},repaint(m){Object.assign(e.paint,m);for(const b of Object.keys(Gc))f(b);h()},wear(m){const{paint:b,...g}=YE(m),p=g1(m.boat,m.engine,m.roof),x=Object.fromEntries(Object.entries(g).filter(([v])=>!(v in p))),M={...cl.paint,...b};for(const[v,w]of Object.entries(p))e[v]!==w&&d.fit(v,w);Object.entries(M).some(([v,w])=>e.paint[v]!==w)&&d.repaint(M),d.dress(x)}};for(const m of Object.keys(Gc))f(m);return h(),u(),s.add(r),t.traverse(m=>{m.castShadow=!1}),d}function $E(){const n=[];for(let i=0;i<xn;i++){const[a,s]=[Nn(i/xn,.03),Nn((i+1)/xn,.03)],r=l=>[l[0],l[1]-.03,l[2]],[o,c]=[r(a.gun),r(s.gun)];n.push(...o,...pn(o),...c,...c,...pn(o),...pn(c))}const e=new gt;e.setAttribute("position",new Kt(new Float32Array(n),3));const t=new ft(e,new Hn({colorWrite:!1,side:on}));return t.name="WaterMask",t.renderOrder=1,t}function ZE(n,e={}){const t=b1({...e,paint:n,name:""});return t.engine.rotation.x=0,a1(t.root)}let Ut=null,ts,$l=!1,fl;function QE(){if(Ut){Ut.resume();return}try{Ut=new AudioContext,ts=Ut.createGain(),ts.gain.value=$l?0:.7,ts.connect(Ut.destination),fl=Ut.createBuffer(1,Ut.sampleRate*2,Ut.sampleRate);const n=fl.getChannelData(0);for(let r=0;r<n.length;r++)n[r]=Math.random()*2-1;const[e,t,i,a,s]=[Ut.createBufferSource(),Ut.createBiquadFilter(),Ut.createGain(),Ut.createOscillator(),Ut.createGain()];e.buffer=fl,e.loop=!0,t.type="lowpass",t.frequency.value=420,i.gain.value=.05,a.frequency.value=.16,s.gain.value=.022,a.connect(s).connect(i.gain),e.connect(t).connect(i).connect(ts),e.start(),a.start()}catch{Ut=null}}function x1(n){$l=n,Ut&&ts.gain.setTargetAtTime(n?0:.7,Ut.currentTime,.05)}function $n(n,e,t,i,a="sine",s=0){if(!Ut||$l)return;const r=Ut.currentTime+s,[o,c]=[Ut.createOscillator(),Ut.createGain()];o.type=a,o.frequency.setValueAtTime(n,r),o.frequency.exponentialRampToValueAtTime(Math.max(20,e),r+t),c.gain.setValueAtTime(1e-4,r),c.gain.exponentialRampToValueAtTime(i,r+.008),c.gain.exponentialRampToValueAtTime(1e-4,r+t),o.connect(c).connect(ts),o.start(r),o.stop(r+t+.05)}function Ba(n,e,t,i="lowpass"){if(!Ut||$l)return;const[a,s,r,o]=[Ut.createBufferSource(),Ut.createBiquadFilter(),Ut.createGain(),Ut.currentTime];a.buffer=fl,s.type=i,s.frequency.setValueAtTime(n,o),s.frequency.exponentialRampToValueAtTime(Math.max(60,n*.25),o+e),r.gain.setValueAtTime(t,o),r.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(s).connect(r).connect(ts),a.start(o,Math.random()),a.stop(o+e)}const Ia=()=>{for(const[n,e]of[[98,.5],[147,.22],[203,.16],[311,.08]])$n(n,n*.985,3.4,e)},kl=(n=1)=>{$n(150,62,.2,.34*n),Ba(900,.05,.1*n)},e5=()=>{for(const n of[2300,3150,4270])$n(n,n*.98,.3,.09,"triangle");Ba(5e3,.06,.14,"highpass")},_d=()=>{$n(190,70,.14,.4),Ba(700,.09,.24)},_s=()=>Ba(2200,.16,.12,"bandpass"),yd=()=>Ba(1600,.4,.18),v1=()=>{$n(1900,1850,.12,.1,"triangle"),$n(2500,2450,.16,.1,"triangle",.07)},Ar=()=>[392,440,523,659].forEach((n,e)=>$n(n,n,.5,.16,"triangle",e*.14));function zl(n=1){const e=[0,2,4,2,5,4,2,0,1,2,4,5,4,2,1,0],t=[523,587,698,784,880,1047];for(let i=0;i<n;i++)e.forEach((a,s)=>{const r=(i*16+s)*.21;$n(t[a],t[a]*.995,.75,.085,"sine",r),$n(t[a]*2.76,t[a]*2.7,.25,.022,"sine",r),s%8===0&&$n(104,102,2.2,.26,"sine",r),s%4===2&&$n(160,70,.16,.14,"sine",r)})}const _1=()=>{Ba(190,2.6,.55),$n(52,30,2.2,.3)},y1=()=>{$n(95,28,.8,.8),Ba(800,.6,.5)},im=()=>Ba(480,.07,.035);function t5(n){const e=new qe;e.ball([0,0,0],.13,"#ffffff",[.9,.8,2.6],8),e.rod([0,.03,.3],[0,.05,.55],.05,.02,"#e8c35a",5),e.quad([-.08,0,-.3],[.08,0,-.3],[.14,0,-.62],[-.14,0,-.62],"#ffffff",!0);for(const p of[-1,1])e.quad([0,.04,.16],[0,.04,-.18],[p*.55,.04,-.2],[p*.55,.04,.2],"#ffffff",!0),e.quad([p*.55,.04,.2],[p*.55,.04,-.2],[p*1.15,.04,-.24],[p*1.05,.04,.02],"#d9dde0",!0);const t={value:0},i=new tn({vertexColors:!0,roughness:.9,side:on});i.onBeforeCompile=p=>{p.uniforms.uBeat=t,p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
uniform float uBeat;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float ph = float(gl_InstanceID) * 1.7;
transformed.y += abs(position.x) * sin(uBeat * 7.0 + ph) * 0.55 * (0.45 + 0.55 * step(0.0, sin(uBeat * 0.6 + ph)));`)};const[a,s]=[3,7],r=a*s+2,o=new fa(e.geometry(),i,r);o.frustumCulled=!1;const[c,l]=[new ue("#ffffff"),new ue("#8a4a24")];for(let p=0;p<r;p++)o.setColorAt(p,p<a*s?c:l);n.add(o);const u=new le(NaN,0),h=new Pt,f=new C;let[d,m]=[0,-99];return{draw:(p,x,M,v)=>{if(d=p,o.visible=v>.25,!!o.visible){Math.hypot(u.x-x,u.y-M)<260||u.set(x,M),u.lerp(new le(x,M),.002),t.value=p;for(let w=0;w<r;w++){const _=w>=a*s,S=_?9+w:Math.floor(w/s),y=w%s,E=_?45:38+S*16,R=(_?.09:.13-S*.02)*(S%2?-1:1),k=p*R+S*2.1-(_?0:y*.07*Math.sign(R)),I=_?0:(y%3-1)*1.9;h.position.set(u.x+Math.cos(S*2.4)*34+Math.cos(k)*(E+I),(_?26:8+S*4)+Math.sin(p*.5+w)*.7,u.y+Math.sin(S*2.4)*34+Math.sin(k)*(E+I)),h.rotation.set(0,-k+(R>0?0:Math.PI),R>0?.25:-.25,"YXZ");const D=(p-m)/8;if(S===0&&D<1){const[z,B]=[h.position.x,h.position.z],q=Bl.smoothstep(D,0,1);h.position.set(f.x+(y-3)*.9+(z-f.x)*q,f.y+(h.position.y-f.y)*Math.sqrt(q),f.z+y%3*.9+(B-f.z)*q),h.rotation.set(-.35*(1-q),Math.atan2(z-f.x,B-f.z),0,"YXZ")}h.scale.setScalar(_?1.9:1.15),h.updateMatrix(),o.setMatrixAt(w,h.matrix)}o.instanceMatrix.needsUpdate=!0}},flush:(p,x)=>{f.set(p,.3,x),m=d}}}const[M1,ia,n5,wf,i5]=["#8a6440","#4a3020","#8d7a4c","#b98f3a","#7a3a24"],za=(n,e,t=.2)=>new ue(n).multiplyScalar(1-t/2+t*Gn(e)),a5=Da.filter(n=>n.palma).map(n=>({...n,y:n.y-.1})),s5=Da.filter(n=>!n.palma).map(n=>({...n,y:n.y+3.9*n.s}));function w1(n,e,t,i,a,s,r,o,c=!0){for(const u of[-1,1])for(let h=0;h<6;h++){const f=g=>[t+u*(a/2+.9)*(1-g/6),r-.35+(o+.35)*(g/6)**1.12],[d,m]=[f(h),f(h+1)],b=Math.max(2,Math.round(s/3));for(let g=0;g<b;g++){const[p,x]=[g,g+1].map(M=>i-s/2-.9+(s+1.8)*M/b);n.quad([d[0],d[1],p],[d[0],d[1],x],[m[0],m[1]+.07,x],[m[0],m[1]+.07,p],za(n5,h*7+g*3+t,.26),!0)}}for(const u of[-1,1]){const h=i+u*s/2;e.add(new gt().setAttribute("position",new $e([[t-a/2,r,h],[t+a/2,r,h],[t,r+o,h],[t-a/2,r,h],[t,r+o,h],[t+a/2,r,h]].flat(),3)),"#a9834f");for(const f of[-1,1])e.bar([t+f*(a/2+.9),r-.3,h+u*.95],[t,r+o+.1,h+u*.95],.12,.32,c?i5:ia),e.tube([[t,r+o-.1,h+u*.95],[t+f*.55,r+o+.9,h+u*1.1],[t+f*.4,r+o+1.7,h+u*1.4]],[.13,.1,.04],c?wf:ia,6)}}function r5(n,e,t){const i=Zt(t.x,t.z),[a,s]=[i+1.5,2.3];for(const c of[-1,0,1])for(const l of[-1,0,1])n.rod([t.x+c*(t.w/2-.4),i-.4,t.z+l*(t.d/2-.4)],[t.x+c*(t.w/2-.4),a+(t.rosak&&c*l>0?1.1:s),t.z+l*(t.d/2-.4)],.17,.14,t.rosak?"#241d18":ia,7);if(n.box([t.x,a,t.z],[t.w,.2,t.d],t.rosak?"#3a2d22":M1),t.rosak){for(let c=0;c<9;c++)n.bar([t.x+(Gn(c)-.5)*t.w,a+.2,t.z+(Gn(c+5)-.5)*t.d],[t.x+(Gn(c+2)-.5)*t.w,a+.4+Gn(c+8)*1.6,t.z+(Gn(c+3)-.5)*t.d],.16,.12,"#1f1915");n.box([t.x-t.w/2+.6,a+.9,t.z],[.12,1.6,t.d*.7],"#33281f");return}const[r,o]=[t.w-2,t.d-.8];for(let c=0;c<Math.round(o/.45);c++)n.box([t.x-r/2-.4,a+s/2+.1,t.z-o/2+.22+c*.45],[.08,s,.43],za("#a08552",c+t.x));for(const c of[-1,1])for(let l=0;l<Math.round(r/.45);l++)n.box([t.x-r/2-.2+l*.45,a+s/2+.1,t.z+c*o/2],[.43,s,.08],za("#a08552",l+t.z+c));for(let c=0;c<Math.round(o/.45);c++)Math.abs(c*.45-o/2)>.8&&n.box([t.x+r/2-.5,a+s/2+.1,t.z-o/2+.22+c*.45],[.08,s,.43],za("#97793f",c*3+t.x));for(let c=0;c<6;c++)n.box([t.x+t.w/2+.1+c*.26,a-.1-c*.25,t.z],[.28,.1,1.5],ia);w1(e,n,t.x,t.z,t.w,t.d,a+s,3.6,!1)}function o5(n){const[e,t,i,a]=[new qe,new qe,new qe,new qe],s=[],[r,o,c,l]=[Bt.back-6,Bt.x,Bt.z0-15,Bt.z1+15],u=new gs(o-r,l-c,76,150).rotateX(-Math.PI/2).translate((r+o)/2,0,(c+l)/2),h=u.attributes.position;for(let _=0;_<h.count;_++)h.setY(_,Zt(h.getX(_),h.getZ(_))-.02);u.computeVertexNormals();const f=new qe().add(u,"#54783a",void 0,!0).mesh(n1([...dd,{a:[-342,-6],b:[-342,12],r:9},{a:[-338,180],b:[-338,196],r:9}]));f.castShadow=!1,n.add(f);const d=100;i.sheet(d,4,(_,S)=>{const y=c+(l-c)*_/d,E=S/4;return[o-.2+E*5.2+.9*Math.sin(y*.23)*E,pt-.03-4.4*E**1.25,y]},"#7a6748");for(const _ of[c,l])i.box([(r+o)/2,.1,_],[o-r,4.7,1.4],"#7a6748");const m=Pi,b=new qe;b.lathe([m.x,0,m.z],[[m.r*1.35,-1.3],...[1.05,.9,.7,.45,.2,.01].map(_=>[m.r*_,po(m.x+m.r*_,m.z)])],"#c9b382",44);for(let _=0;_<26;_++){const[S,y]=[Gn(_)*6.28,m.r*(.3+Gn(_+3)*.5)];b.tube([[m.x+Math.cos(S)*y,.6,m.z+Math.sin(S)*y],[m.x+Math.cos(S)*y+.1,1.7,m.z+Math.sin(S)*y],[m.x+Math.cos(S)*y+.5,2.3,m.z+Math.sin(S)*y+.2]],[.05,.03,.005],"#7d8f45",4)}n.add(b.mesh(Vn));for(const _ of Xo)r5(e,t,_);const g=ln;e.box([g.x,pt+.1,g.z],[g.w,.44,g.d],"#7d6242");for(const _ of[-1,0,1])for(const S of[-1,1])e.rod([g.x+_*(g.w/2-.5),pt,S*(g.d/2-.5)],[g.x+_*(g.w/2-.5),pt+4,S*(g.d/2-.5)],.25,.2,ia,9);w1(t,e,g.x,0,g.w,g.d,pt+3.9,5.2),e.box([g.x-1,pt+.335,0],[8,.03,6.4],"#b99a5c").box([g.x-1,pt+.35,0],[7.2,.02,5.6],"#8d4a30").box([g.x-1,pt+.36,0],[6.5,.02,4.9],"#b99a5c");for(const[_,S]of Da.entries()){if(S.palma)continue;const y=za("#6b5440",_,.35);if(e.tube([[S.x,S.y-.3,S.z],[S.x+.1,S.y+1.8*S.s,S.z],[S.x,S.y+4.4*S.s,S.z+.1]],[.42*S.s,.27*S.s,.2*S.s],y,7),S.x>-430)for(let D=0;D<3;D++){const z=S.r+D*2.1;e.bar([S.x+Math.cos(z)*.75*S.s,S.y-.1,S.z+Math.sin(z)*.75*S.s],[S.x+Math.cos(z)*.1,S.y+1.4*S.s,S.z+Math.sin(z)*.1],.1*S.s,.3*S.s,y)}if(S.x<-425||_%2)continue;const[E,R]=[S.x+1.8*Math.cos(S.r*3),S.z+1.8*Math.sin(S.r*3)],k=Zt(E,R),I=_%6===0;for(let D=0;D<(I?6:8);D++){const z=D*2.4+S.r,[B,q]=I?[1.5,2.3+D%3*.3]:[.95,.62];a.tube([[E,k+(I?1.3:0),R],[E+Math.cos(z)*B*.5,k+q,R+Math.sin(z)*B*.5],[E+Math.cos(z)*B,k+q*(I?.72:.5),R+Math.sin(z)*B]],[[.04,.02],[I?.27:.13,.012],[.01,.005]],za(I?"#5f9a3a":"#467a32",D+_),5)}I&&a.tube([[E,k-.1,R],[E,k+1.5,R]],[.16,.11],"#8a9a52",7)}for(const _ of Jl){const S=Zt(_.x,_.z);if(_.jenis==="balak"){e.rod([_.x-_.w/2,S+.42,_.z],[_.x+_.w/2,S+.4,_.z],.46,.44,"#6a4f38",12);for(const y of[-1,1])e.rod([_.x+y*_.w/2-.01,S+.41,_.z],[_.x+y*_.w/2+.01,S+.41,_.z],.38,.38,"#b28d5e",12)}else if(_.jenis==="tunggul")e.lathe([_.x,S-.1,_.z],[[_.w*.68,0],[_.w*.52,.25],[_.w*.49,_.h+.1]],"#6a4f38",11),e.lathe([_.x,S+_.h-.005,_.z],[[_.w*.49,0],[.01,.01]],"#b28d5e",11);else if(_.jenis==="peti")e.pad([_.x,S+_.h/2,_.z],[_.w,_.h,_.d],.05,"#7a5636").box([_.x,S+_.h*.72,_.z],[_.w+.04,.08,_.d+.04],ia);else{const y=new Xi(_.w,_.h+1,_.d,5,4,5),E=y.attributes.position;for(let D=0;D<E.count;D++){const[z,B,q]=[E.getX(D),E.getY(D),E.getZ(D)],se=.75*(B>_.h/2?0:1)*(Math.sin(z*1.9+B*2.3)+Math.sin(q*2.3-B*1.7))*.5;E.setXYZ(D,z+Math.sign(z)*(Math.abs(Math.abs(z)-_.w/2)<.01?se:0),B,q+Math.sign(q)*(Math.abs(Math.abs(q)-_.d/2)<.01?se:0))}const R=y.translate(_.x,S+_.h/2-.5,_.z).toNonIndexed();R.computeVertexNormals();const[k,I]=[R.attributes.position,[]];for(let D=0;D<k.count;D+=3){const z=R.attributes.normal.getY(D)>.8,B=za(z?"#6d8048":"#7d796c",D+_.x,.3);for(let q=0;q<3;q++)I.push(B.r,B.g,B.b)}if(R.setAttribute("color",new $e(I,3)),s.push(R),_.panjat)for(let D=0;D<9;D++)a.tube([0,1,2,3,4,5].map(z=>[_.x-3.4+D*.85+.12*Math.sin(z*2+D),S+_.h+.06-z*.85,_.z+_.d/2+.28+.08*Math.sin(z+D)]),Array(6).fill(.05),"#4f7a34",5)}}for(const[_,[S,y]]of[[-334,-18],[-333.2,-18.6],[-347,20],[-346.2,20.6],[-366,-14],[-347,190],[-346,190.6]].entries())e.lathe([S,Zt(S,y),y],[[.2,0],[.38,.3],[.41,.56],[.2,.86],[.25,.95]],_%2?"#5a3a26":"#7f6a4a",10);for(const[_,S]of[[-316,20],[-316,26],[-322,200]]){for(const y of[-1.6,1.6])e.rod([_,pt,S+y],[_,pt+1.7,S+y],.06,.05,ia,6);e.rod([_,pt+1.6,S-1.8],[_,pt+1.6,S+1.8],.035,.035,M1,5);for(let y=0;y<8;y++)e.tube([[_,pt+1.58,S-1.4+y*.4],[_,pt+1.35,S-1.4+y*.4],[_,pt+1.02,S-1.4+y*.4]],[[.02,.02],[.07,.025],[.01,.05]],"#b9a98a",6)}for(let _=0;_<12;_++)e.rod([-363,pt+.15+Math.floor(_/4)*.26,10+_%4*.28],[-360.6,pt+.15+Math.floor(_/4)*.26,10+_%4*.28],.13,.12,za("#7a5a3c",_),7);for(const _ of Og){const S=Zt(_.x,_.z);e.rod([_.x+2,S,_.z],[_.x+2,S+4,_.z],.07,.05,ia,6).quad([_.x+2,S+3.9,_.z],[_.x+2,S+3.1,_.z],[_.x+3.5,S+3.2,_.z+.2],[_.x+3.5,S+3.8,_.z+.2],"#b3452c",!0)}const p=new Ye;for(let _=0;_<9;_++)i.ball([-340+Math.cos(_*.7)*.95,pt+.08,8+Math.sin(_*.7)*.95],.24,"#6d685f",[1,.8,1],7);for(let _=0;_<5;_++)e.rod([-340+Math.cos(_*1.25)*.7,pt+.05,8+Math.sin(_*1.25)*.7],[-340,pt+.55,8],.08,.06,"#2b211a",6);p.position.set(-340,pt+.4,8),n.add(p);const x=lE("Thatch");x.side=on;for(const _ of s){const S=new ft(_,new tn({vertexColors:!0,roughness:.95,flatShading:!0}));S.castShadow=S.receiveShadow=!0,n.add(S)}n.add(e.mesh(Vn),t.mesh(x),i.mesh(Vn),a.mesh(Cl(!1)));const M=(_,S,y,E)=>{const R=new qe;_(R);const k=new Ye;return k.add(R.mesh(Vn)),k.position.set(S,y,E),n.add(k),k},v=[],w=ls.map(({x:_,z:S,id:y})=>M(E=>{if(y==="gasing")E.lathe([0,0,0],[[.02,0],[.1,.12],[.34,.3],[.32,.42],[.08,.48],[.05,.62]],"#7a4a26",18).lathe([0,.35,0],[[.35,0],[.35,.05]],wf,18);else if(y==="gong")E.lathe([0,0,0],[[.42,0],[.45,.16],[.4,.2],[.17,.21],[.15,.3],[.01,.32]],wf,22);else if(y==="tempayan")E.lathe([0,0,0],[[.2,0],[.42,.35],[.44,.65],[.22,.98],[.28,1.08]],"#4f6b4a",16).lathe([0,.55,0],[[.455,0],[.455,.06]],"#c9a65a",16);else if(y==="sumpit"){E.rod([-.9,.3,0],[.9,.42,0],.035,.03,"#5a3a22",8).rod([.3,.05,.3],[.75,.05,.3],.07,.07,"#a98a4e",9);for(const R of[-.6,.6])E.rod([R,0,0],[R,.36,0],.04,.03,ia,5)}else E.tube([[-1,.42,0],[-.5,.2,0],[.5,.2,0],[1,.42,0]],[[.02,.02],[.2,.13],[.2,.13],[.02,.02]],"#7a5236",10).tube([[-.7,.31,0],[0,.3,0],[.7,.31,0]],[[.05,.03],[.15,.05],[.05,.03]],"#2b1d14",9)},_,(po(_,S)>.1?po(_,S):Zt(_,S))+.05,S));return{buah:v,api:p,barang:w}}function c5(){const n=new qe;n.lathe([0,0,0],[[.2,0],[.32,.24],[.3,.26],[.18,.05]],"#b08d52",12);for(let t=0;t<9;t++)n.ball([Math.cos(t*2.4)*.14*(t%3?1:.4),.27+t%3*.05,Math.sin(t*2.4)*.14],.085,["#d9a52b","#b8392b","#7fa03a"][t%3],[1,.95,1],8);const e=new Ye;return e.add(n.mesh(Vn)),e}const Hc=128,am=new Map;function l5(n,e){const t=`${e}|${n}`,i=am.get(t);if(i)return i;const a=document.createElement("canvas"),s=a.getContext("2d"),r=e==="bubble"?"800 46px 'Comic Sans MS', 'Comic Neue', 'Chalkboard SE', system-ui, sans-serif":"700 42px system-ui, sans-serif";s.font=r;const o=Math.ceil(s.measureText(n).width)+(e==="race"?118:60);if([a.width,a.height]=[o,Hc],s.font=r,s.textAlign="center",s.textBaseline="middle",e==="bubble"){const[u,h,f,d,m]=[5,o-5,5,92,34];s.beginPath(),s.moveTo(u+m,f),s.arcTo(h,f,h,d,m),s.arcTo(h,d,u,d,m),s.lineTo(o/2+22,d),s.lineTo(o/2-6,Hc-5),s.lineTo(o/2-8,d),s.arcTo(u,d,u,f,m),s.arcTo(u,f,h,f,m),s.closePath(),s.fillStyle="#ffffff",s.fill(),s.lineWidth=7,s.lineJoin="round",s.strokeStyle="#14181d",s.stroke(),s.fillStyle="#14181d",s.fillText(n,o/2,51)}else{if(s.fillStyle=e==="race"?"#e0531f":"#137f76",s.beginPath(),s.roundRect(3,14,o-6,86,16),s.fill(),s.lineWidth=5,s.strokeStyle="#ffffff",s.stroke(),s.beginPath(),s.moveTo(o/2-14,101),s.lineTo(o/2+14,101),s.lineTo(o/2,Hc-4),s.fillStyle="#ffffff",s.fill(),e==="race")for(const u of[14,o-46])for(let h=0;h<2;h++)for(let f=0;f<4;f++)s.fillStyle=(h+f)%2?"#14181d":"#ffffff",s.fillRect(u+h*16,25+f*16,16,16);s.fillStyle="#ffffff",s.fillText(n,o/2,58)}const c=new Wl(a);c.colorSpace=Vt;const l={map:c,ratio:o/Hc};return am.set(t,l),l}function u5(n){const e=[];return(t,i)=>{for(;e.length<t.length;){const a=new Bx(new Zm({transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1}));a.center.set(.5,0),a.renderOrder=4,n.add(a),e.push(a)}e.forEach((a,s)=>{const r=t[s];if(a.visible=!!r,!r)return;const{map:o,ratio:c}=l5(r.text,r.look);a.material.map!==o&&(a.material.map=o,a.material.needsUpdate=!0),a.position.set(r.x,r.y,r.z);const l=Math.max(r.near?.16:1,a.position.distanceTo(i)*(r.near?.115:r.look==="bubble"?.062:.07))*(r.size??1);a.scale.set(l*c,l,1)})}}const h5=new jo(-1,1,1,-1,0,1);class f5 extends gt{constructor(){super(),this.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $e([0,2,0,0,2,0],2))}}const d5=new f5;class p5{constructor(e){this._mesh=new ft(d5,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,h5)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}const m5="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";function g5(n,e){const t=new ld(128,{type:Wn,generateMipmaps:!0,minFilter:oi}),i=new Kf,a=e.clone();a.uniforms={...e.uniforms,uFloor:{value:1}},i.add(new ft(new Fa(10,32,16),a));const s=new _g(.1,100,t);return{texture:t.texture,draw:()=>s.update(n,i)}}function b5(n){const e={type:Wn,depthBuffer:!1},t=new Pn(4,4,{type:Wn,samples:4,depthTexture:new dr(4,4)}),i=new Pn(4,4,{depthBuffer:!1}),a=new Pn(4,4,{...e,generateMipmaps:!0,minFilter:oi}),s={value:new le},r={value:new ze},o=(d,m)=>new p5(new Ln({vertexShader:m5,fragmentShader:d,uniforms:m,depthTest:!1,depthWrite:!1})),c=o(`
    uniform highp sampler2D uDepth;
    uniform vec2 uSize;
    uniform mat4 uUnproject;
    uniform float uZoom;
    // By whole pixel: this pass has half of them, so its own middle lies on the edge between two, and with
    // sampling the rounding there made some rows of flat ground read as walls (black lines across the lawn).
    vec3 at(ivec2 c) {
      c = clamp(c, ivec2(0), ivec2(uSize) - 1);
      vec4 p = uUnproject * vec4(vec3((vec2(c) + 0.5) / uSize, texelFetch(uDepth, c, 0).r) * 2.0 - 1.0, 1.0);
      return p.xyz / p.w;
    }
    void main() {
      ivec2 c = clamp(ivec2(gl_FragCoord.xy) * 2, ivec2(1), ivec2(uSize) - 2);
      vec3 p = at(c);
      float far = -p.z;
      if (far > 130.0) { gl_FragColor = vec4(1.0); return; }
      ivec2 o = ivec2(1, 0);
      vec3 l = p - at(c - o.xy), r = at(c + o.xy) - p, d = p - at(c - o.yx), u = at(c + o.yx) - p;
      vec3 n = normalize(cross(abs(l.z) < abs(r.z) ? l : r, abs(d.z) < abs(u.z) ? d : u));
      float reach = mix(0.55, 2.2, smoothstep(8.0, 70.0, far));
      float turn = 6.2832 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
      float span = min(reach * uZoom / far, 0.16) * uSize.y; // pixels
      float sum = 0.0;
      for (int i = 0; i < 14; i++) {
        float t = (float(i) + 0.5) / 14.0;
        float a = turn + float(i) * 2.39996;
        vec3 v = at(c + ivec2(round(vec2(cos(a), sin(a)) * span * t))) - p;
        float dd = dot(v, v);
        sum += max(0.0, dot(v, n) - 0.012 - 0.0025 * far) / (dd + 0.02) * smoothstep(reach * reach * 2.0, 0.0, dd);
      }
      float ao = max(0.0, 1.0 - sum * reach * 0.24);
      gl_FragColor = vec4(vec3(mix(ao, 1.0, smoothstep(50.0, 130.0, far))), 1.0);
    }`,{uDepth:{value:t.depthTexture},uSize:s,uUnproject:r,uZoom:{value:1}}),l=o(`
    varying vec2 vUv;
    uniform sampler2D uMain;
    void main() {
      vec3 c = clamp(texture2D(uMain, vUv).rgb, 0.0, 7.0);
      float l = max(c.r, max(c.g, c.b));
      gl_FragColor = vec4(c * max(0.0, l - 1.15) / max(l, 0.001), 1.0);
    }`,{uMain:{value:t.texture}}),u=o(`
    varying vec2 vUv;
    uniform sampler2D uMain, uShade, uGlow;
    uniform vec2 uSize;
    void main() {
      vec3 c = texture2D(uMain, vUv).rgb;
      vec2 px = 2.0 / uSize;
      float ao = 0.0;
      for (int x = 0; x < 4; x++) for (int y = 0; y < 4; y++) ao += texture2D(uShade, vUv + (vec2(float(x), float(y)) - 1.5) * px).r;
      ao /= 16.0;
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c *= mix(vec3(ao), vec3(1.0), 0.45 * smoothstep(0.35, 1.2, l)); // sunlight finds its way into corners, skylight does not
      vec3 g = vec3(0.0);
      for (int i = 0; i < 4; i++) {
        float lod = 1.5 + float(i) * 1.2;
        vec2 o = exp2(lod) * 2.0 / uSize;
        g += textureLod(uGlow, vUv + o * vec2(0.5, 0.25), lod).rgb + textureLod(uGlow, vUv + o * vec2(-0.25, 0.5), lod).rgb + textureLod(uGlow, vUv + o * vec2(-0.5, -0.25), lod).rgb + textureLod(uGlow, vUv + o * vec2(0.25, -0.5), lod).rgb;
      }
      c += g * 0.018;
      vec2 e = vUv - 0.5;
      c *= 1.0 - 0.28 * dot(e, e);
      gl_FragColor = vec4(c, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      gl_FragColor.rgb += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0; // no bands in the sky
    }`,{uMain:{value:t.texture},uShade:{value:i.texture},uGlow:{value:a.texture},uSize:s}),h=o(`
    varying vec2 vUv;
    uniform sampler2D uMain;
    void main() {
      gl_FragColor = vec4(texture2D(uMain, vUv).rgb, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,{uMain:{value:t.texture}}),f=(d,m)=>{n.setRenderTarget(m),d.render(n)};return{main:t,resize(d,m){s.value.x===d&&s.value.y===m||(s.value.set(d,m),t.samples=n.getPixelRatio()>=1.5?2:4,t.setSize(d,m),i.setSize(Math.ceil(d/2),Math.ceil(m/2)),a.setSize(Math.ceil(d/4),Math.ceil(m/4)))},develop(d,m){if(!m)return f(h,null);r.value.copy(d.projectionMatrixInverse),c.material.uniforms.uZoom.value=.5*d.projectionMatrix.elements[5],f(c,i),f(l,a),f(u,null)},dispose:()=>[t,i,a].forEach(d=>d.dispose())}}const x5={dir:[.5,.72,.55],color:[1,.9,.74],intensity:3.2},v5={sky:[.76,.88,1],ground:[.56,.56,.4],intensity:1.85},_5={fov:60,near:.1,far:2e3},y5={cell:.6},S1={sun:x5,hemisphere:v5,camera:_5,water:y5},Yr=S1,ch=n=>new ue(n[0],n[1],n[2]),Ws=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)},Ta=(n,e,t)=>new ue().lerpColors(n,e,t);function M5(n){const e=(n-6)/12*Math.PI,t=new C(.45,Math.sin(e),-Math.cos(e)).normalize(),i=t.y,a=Ws(-.12,.2,i),s=Math.exp(-((i/.2)**2)),r=i>0,o=r?t.clone():new C(.5,.75,.45);o.y=Math.max(o.y,.22),o.normalize();const c=new ue(1,.5,.24);return{sun:t,light:o,lightColor:r?Ta(c,ch(Yr.sun.color),Ws(.02,.5,i)):new ue(.55,.68,1),lightLevel:r?Yr.sun.intensity*Ws(-.02,.35,i):1.15*Ws(0,.25,-i),sunTint:Ta(new ue(1,.55,.25),new ue(1,.9,.75),Ws(.05,.5,i)).multiplyScalar(Ws(-.12,.02,i)),haze:Ta(Ta(new ue(.022,.034,.062),xf,a),new ue(.8,.45,.28),.62*s),zenith:Ta(Ta(new ue(.006,.011,.034),new ue(.17,.4,.78),a),new ue(.2,.17,.36),.45*s),hemiSky:Ta(new ue(.32,.42,.75),ch(Yr.hemisphere.sky),a),hemiGround:Ta(new ue(.1,.1,.14),ch(Yr.hemisphere.ground),a),hemiLevel:Yr.hemisphere.intensity*(.38+.62*a),day:a}}const dl=160,Vc=2048,Wc=7;function w5(n,e){const t=new Pn(e,e,{format:Ol,type:Bn,depthBuffer:!1}),i=new le,a=new Gl(new Float32Array(Vc*2*Wc),Wc).setUsage(vl),s=new gt;s.setAttribute("position",new ua(a,2,0)),s.setAttribute("trail",new ua(a,4,2)),s.setAttribute("arm",new ua(a,1,6));const r=new Kt(new Uint16Array(Vc*6),1).setUsage(vl);s.setIndex(r);const o=new ft(s,new Ln({uniforms:{uCentre:{value:i}},vertexShader:`
      uniform vec2 uCentre; attribute vec4 trail; attribute float arm; varying vec4 vTrail; varying float vArm;
      void main() { vTrail = trail; vArm = arm; gl_Position = vec4((position.xy - uCentre) * ${(2/dl).toFixed(6)}, 0.0, 1.0); }`,fragmentShader:`
      varying vec4 vTrail; varying float vArm;
      void main() {
        float x = abs(vTrail.x); float s = vTrail.y; float age = vTrail.z;
        float wide = min(0.55 + 0.07 * s, 2.0);
        float wash = exp(-age / 3.8) * smoothstep(3.2, 4.8, s) * exp(-x * x / (wide * wide));
        float edge = (x - vArm) / min(0.3 + 0.05 * max(s, 0.0), 1.5);
        float arms = exp(-max(s, 0.0) / 24.0) * smoothstep(-2.4, -0.6, s) * exp(-edge * edge);
        float churn = 0.4 * exp(-max(s, 0.0) / 14.0) * smoothstep(0.5, 3.5, s) * (1.0 - smoothstep(vArm - 0.6, vArm + 0.2, x));
        gl_FragColor = vec4(vTrail.w * min(1.0, wash + 0.75 * arms + churn * (1.0 - wash)), 0.0, 0.0, 1.0);
      }`,side:on,depthTest:!1,depthWrite:!1,blending:zf,blendEquation:Rm,blendSrc:pl,blendDst:pl}));o.frustumCulled=!1;const c=new Kf().add(o),l=new rd;n.compile(c,l);const u=new Float32Array((Vc+2)*5);let h=0;const f=(x,M,v,w,_)=>{u.set([x,M,v,w,_],h++*5)};let[d,m]=[0,0];function b(){if(h>1&&d+h*2<=Vc*2){const x=a.array,M=r.array;for(let v=0;v<h;v++){const[w,_]=[Math.max(0,v-1)*5,Math.min(h-1,v+1)*5],[S,y]=[u[w]-u[_],u[w+1]-u[_+1]],E=Math.hypot(S,y)||1,R=v*5,k=Math.max(0,u[R+2]),I=.62+.19*Math.min(k,50),D=I+1.8;for(const z of[-1,1]){const B=d*Wc;x[B]=u[R]-y/E*D*z,x[B+1]=u[R+1]+S/E*D*z,x[B+2]=D*z,x[B+3]=u[R+2],x[B+4]=u[R+3],x[B+5]=u[R+4],x[B+6]=I,d++}if(v)for(const z of[-4,-3,-2,-2,-3,-1])M[m++]=d+z}}h=0}const g=x=>Math.min(1,Math.max(0,(x-.8)/6.5));function p(x,M,v,w){const _=dl/e;i.set(Math.round(v/_)*_,Math.round(w/_)*_);const S=dl/2+12;d=m=0;for(const{head:E,sources:R,count:k,index:I}of x){let[D,z,B]=E,q=0;const Z=M-B<.5;for(let se=1;se<=k;se++){const j=(I-se+k)%k*4,[U,V,Y,te]=[R[j],R[j+1],R[j+2],R[j+3]],xe=Math.hypot(U-D,V-z);if(te<=0||M-Y>20||Y>M)break;if(xe>6||B-Y>1.5||Math.abs(U-i.x)>S||Math.abs(V-i.y)>S)b();else if(se===1&&Z&&xe>.05){const Fe=g(E[3]);f(D+(D-U)/xe*2.4,z+(z-V)/xe*2.4,-2.4,0,Fe),f(D,z,0,0,Fe)}q+=xe,(xe>.02||!h)&&f(U,V,q,M-Y,g(te)),[D,z,B]=[U,V,Y]}b()}s.setDrawRange(0,m);for(const[E,R]of[[a,d*Wc],[r,m]])E.clearUpdateRanges(),E.addUpdateRange(0,R),E.needsUpdate=!0;const y=n.getRenderTarget();n.setRenderTarget(t),m?n.render(c,l):n.clear(),n.setRenderTarget(y)}return{texture:t.texture,centre:i,update:p}}const Mi=S1,vo=1,lh=new C(...Mi.sun.dir).normalize(),T1=Mi.water.cell,jc=T1*4,S5=1500,T5=n=>{const e=[0];for(const[a,s]of[24,60,120].entries()){const r=n[a]*T1,o=e[e.length-1],c=Math.round((s-o)/r);for(let l=1;l<=c;l++)e.push(o+l*r)}const[t,i]=[e[e.length-1],9];for(let a=1;a<=i;a++)e.push(t+(S5-t)*(a/i)**3);return[...e.slice(1).reverse().map(a=>-a),...e]},sm=Tl.map(([n,e,t,i])=>{const a=Math.hypot(n,e)||1;return[n/a,e/a,t,i]}),E1=`
uniform vec3 uHaze;
uniform vec3 uZenith;
uniform vec3 uSunDisc;
uniform vec3 uSunTint;
uniform float uDay;
uniform float uRain;
vec3 sky(vec3 d) {
  vec3 col = mix(uHaze, uZenith, pow(max(d.y, 0.0), 0.55));
  float s = max(dot(d, uSunDisc), 0.0);
  col += uSunTint * (pow(s, 900.0) * 30.0 + pow(s, 12.0) * 0.3);
  float m = max(dot(d, uSun), 0.0) * (1.0 - uDay);
  col += vec3(0.75, 0.82, 1.0) * (smoothstep(0.9994, 0.9997, m) * 1.6 + pow(m, 60.0) * 0.10) * (1.0 - uDay) * (1.0 - uRain);
  return col;
}
`,A1=`
struct Gerstner { float dx; float dy; float dz; vec3 normal; float jacobian; };

Gerstner gerstner(vec2 p, float t) {
  float dx = 0.0; float dy = 0.0; float dz = 0.0;
  vec3 T = vec3(1.0, 0.0, 0.0);
  vec3 B = vec3(0.0, 0.0, 1.0);
  for (int i = 0; i < uWaves; i++) {
    vec3 w = uWave[i].xyz;
    float L = uWave[i].w;
    float dX = w.x; float dZ = w.y; float Q = w.z;
    float k = 6.28318530718 / L;
    float a = Q / k;
    float c = sqrt(9.81 / k);
    float f = k * (dX * p.x + dZ * p.y - c * t);
    float co = cos(f); float si = sin(f);
    dx += dX * a * co;
    dy += a * si;
    dz += dZ * a * co;
    T += vec3(-dX * dX * Q * si, dX * Q * co, -dX * dZ * Q * si);
    B += vec3(-dX * dZ * Q * si, dZ * Q * co, -dZ * dZ * Q * si);
  }
  Gerstner g;
  g.dx = dx; g.dy = dy; g.dz = dz;
  g.normal = normalize(cross(B, T));
  g.jacobian = T.x * B.z - T.z * B.x;
  return g;
}
`,E5=`
vec3 wakeAt(vec2 p, float t) {
  // Most of the water is nowhere near a trail.
  if (any(lessThan(p, uWakeBox.xy)) || any(greaterThan(p, uWakeBox.zw))) return vec3(0.0);
  float K = 6.28318530718 / ${On.wavelength.toFixed(4)};
  float h = 0.0; vec2 grad = vec2(0.0);
  for (int i = 0; i < uWakeCount; i++) {
    vec4 src = uWake[i];
    float speed = src.w;
    if (speed < 0.001) continue;
    float tau = t - src.z;
    if (tau < 0.0) continue;
    vec2 d = p - src.xy;
    float r = length(d);
    if (r < 1e-5) continue;
    float R = 0.7 + (speed / 3.0) * tau;
    float u = (r - R) / ${On.width.toFixed(4)};
    if (abs(u) > 3.0) continue;
    float A = ${On.amplitude.toFixed(4)} * min(speed / ${On.fullSpeed.toFixed(4)}, 1.2) * exp(-tau / ${On.decay.toFixed(4)}) / sqrt(1.0 + R);
    float e = exp(-u * u);
    float ph = K * (r - R);
    h += A * e * sin(ph);
    float dhdr = A * e * (K * cos(ph) - (2.0 * u / ${On.width.toFixed(4)}) * sin(ph));
    grad += dhdr * d / r;
  }
  return vec3(h, grad.x, grad.y);
}
`,A5=`
uniform float uTime;
uniform vec4 uWave[4];
uniform int uWaves;
uniform vec4 uWake[${On.count}];
uniform int uWakeCount;
uniform vec4 uWakeBox;
uniform vec3 uCamera;
uniform mat4 uMirror;
varying vec4 vMirror;
varying vec2 vGrid;
varying vec3 vWorld;
varying vec3 vNormal;
varying vec2 vWakeSlope;
varying float vHeight;
${A1}
${E5}
void main() {
  vec3 world = (modelMatrix * vec4(position, 1.0)).xyz;
  vGrid = world.xz;
  Gerstner g = gerstner(vGrid, uTime);
  #ifdef LIGHT
    vec3 wk = vec3(0.0);
  #else
    vec3 wk = wakeAt(vGrid, uTime);
  #endif
  // The outer grid is far too coarse for the swell; calm it before it can alias.
  float near = 1.0 - smoothstep(95.0, 190.0, distance(vGrid, uCamera.xz));
  vec3 p = world + vec3(g.dx, g.dy + wk.x, g.dz) * near;
  vHeight = g.dy + wk.x;
  vWakeSlope = wk.yz;
  vNormal = g.normal;
  vWorld = p;
  vMirror = uMirror * vec4(p.x, 0.0, p.z, 1.0);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`,R5=`
uniform vec3 uSun;
uniform float uTime;
uniform vec4 uWave[4];
uniform int uWaves;
uniform vec3 uCamera;
uniform sampler2D uReflection;
uniform float uReflect;
uniform sampler2D uFoam;
uniform vec2 uFoamAt;
uniform mat4 uHull;
uniform float uHullOn;
uniform vec3 uGlow;
uniform float uSpot;
uniform float uThick;
#ifdef RICH
uniform samplerCube uSkyCube;
#endif
varying vec4 vMirror;
varying vec2 vGrid;
varying vec3 vWorld;
varying vec3 vNormal;
varying vec2 vWakeSlope;
varying float vHeight;
${A1}
${E1}
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p);
  float a = hash(i); float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0)); float d = hash(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
// Which way noise() slopes, for a quarter of what four of them cost.
vec2 tilt(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p);
  float a = hash(i); float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0)); float d = hash(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  return 6.0 * f * (1.0 - f) * vec2(mix(b - a, d - c, u.y), mix(c - a, d - b, u.x));
}
// The player's hull, as lines() in client/boatModel.ts has it: x is how far p (boat frame) is
// outside her skin across the beam, y how far beyond bow or stern; both negative inside.
vec2 offHull(vec3 p) {
  float t = clamp((p.z + 4.0) / 8.0, 0.0, 1.0);
  float b = t < 0.5 ? 0.6 + 0.15 * sin(t * 3.14159) : 0.75 * (1.0 - pow((t - 0.5) * 2.0, 2.3)) + 0.025;
  float top = 0.41 - 0.05 * t + 0.56 * pow(max(0.0, (t - 0.4) / 0.6), 2.1);
  float rise = max(0.0, (t - 0.66) / 0.34);
  float keel = -0.5 - 0.05 * t + (top + 0.43) * pow(rise, 2.4);
  float chine = min(keel + 0.2 + 0.1 * rise, top - 0.05);
  float w = p.y > chine ? mix(0.74, 1.0, min(1.0, (p.y - chine) / (top - chine))) : 0.74 * max(0.0, (p.y - keel) / (chine - keel));
  return vec2(abs(p.x) - b * w, abs(p.z) - 4.0);
}
void main() {
  vec3 hp = (uHull * vec4(vWorld, 1.0)).xyz;
  vec2 off = vec2(99.0);
  if (uHullOn > 0.5 && dot(hp.xz, hp.xz) < 400.0) {
    off = offHull(hp);
    // No river inside the boat, however high it stands against her side.
    if (max(off.x, off.y) < -0.03 && hp.y < 1.3) discard;
  }
  // Flying, or leaping, she is as far off as she is high: her glow and her shade stay with her.
  float hull = length(max(off, 0.0)) + max(0.0, -hp.y - 0.8);
  #ifdef LIGHT
    Gerstner g; g.normal = normalize(vNormal); g.jacobian = 1.0;
  #else
    Gerstner g = gerstner(vGrid, uTime);
  #endif
  float dist = length(vWorld.xz - uCamera.xz);
  // Small wind ripples the mesh is too coarse for, fading out before they can shimmer.
  float rip = 1.0 - smoothstep(10.0, 90.0, dist);
  vec2 q1 = vGrid * 1.1 + vec2(uTime * 0.35, uTime * 0.22);
  vec2 q2 = vGrid * 2.7 - vec2(uTime * 0.3, -uTime * 0.42);
  vec2 ripple = tilt(q1) * 0.16 + tilt(q2) * 0.10;
  #ifdef RICH
    // Finer wind chop, in gusts.
    float gust = 0.45 + 0.9 * noise(vGrid * 0.06 + uTime * 0.05);
    for (int i = 0; i < 3; i++) {
      float k = 5.2 * exp2(float(i) * 1.1);
      vec2 q = mat2(0.8, 0.6, -0.6, 0.8) * vGrid * k * (i == 1 ? -1.0 : 1.0) + uTime * vec2(0.9, 0.6) * (1.0 + float(i) * 0.5);
      float fine = gust * (0.16 - 0.035 * float(i)) * (1.0 - smoothstep(6.0, 70.0 / (1.0 + float(i)), dist));
      if (fine > 0.0) ripple += fine * 0.6 * tilt(q);
    }
  #endif
  vec2 slope = vec2(g.normal.x, g.normal.z) / g.normal.y;
  slope *= mix(1.0, 0.22, smoothstep(25.0, 240.0, dist));
  vec3 n = normalize(vec3(slope.x - vWakeSlope.x + ripple.x * rip, 1.0, slope.y - vWakeSlope.y + ripple.y * rip));
  vec3 v = normalize(uCamera - vWorld);
  float fres = 0.03 + 0.97 * pow(1.0 - max(dot(n, v), 0.0), 5.0);
  // Seen from afar a rough surface never reaches full mirror strength.
  fres = min(fres, mix(0.95, 0.62, smoothstep(40.0, 300.0, dist)));
  vec3 r = reflect(-v, n);
  r.y = abs(r.y);
  // The Brunei River: silt-brown and olive, lighter where a crest lets the sun through.
  vec3 deep = vec3(0.040, 0.036, 0.017);
  vec3 crest = vec3(0.150, 0.126, 0.058);
  vec3 body = mix(deep, crest, clamp(vHeight / 0.55 + 0.42, 0.0, 1.0));
  float level = mix(0.15, 1.0, uDay);
  body *= (0.62 + 0.55 * max(dot(n, uSun), 0.0)) * level;
  body *= 1.0 - 0.4 * exp(-hull * 2.5); // the shade under her side
  // Her neon, down in the water round her, and the spotlight's pool ahead of the bow.
  body += uGlow * exp(-hull * 1.25) * (0.55 + 0.9 * abs(n.x) + 0.5 * n.z) * mix(1.0, 0.12, uDay);
  if (uSpot > 0.0) {
    vec2 b = vec2(hp.x, hp.z - 3.4);
    float d = length(b) + 0.01;
    body += vec3(0.62, 0.56, 0.42) * uSpot * smoothstep(0.93, 0.99, b.y / d) * smoothstep(1.5, 7.0, d) * exp(-d / 26.0) * (0.7 + n.x + n.z)
      * smoothstep(0.3, 0.12, max(0.0, abs(hp.y) - 0.8) / d); // only water that the beam comes down to
  }
  #ifdef RICH
    // The same clouds overhead that light everything else, softer the rougher the water looks from here, and the sun's path.
    float blur = mix(3.2, 3.8, smoothstep(5.0, 160.0, dist));
    vec3 mirror = textureLod(uSkyCube, r, blur).rgb;
    float s = max(dot(r, uSunDisc), 0.0);
    mirror += uSunTint * (pow(s, 1400.0) * 34.0 + pow(s, 160.0) * 1.3) * step(0.0, uSunDisc.y);
    float moon = max(dot(r, uSun), 0.0) * (1.0 - uDay);
    mirror += vec3(0.75, 0.82, 1.0) * pow(moon, 500.0) * 1.5 * (1.0 - uRain);
    // Light let through the thin of a wave, seen against the sun.
    body += vec3(0.16, 0.13, 0.045) * level * smoothstep(0.05, 0.6, vHeight + 0.1) * pow(max(dot(v, -normalize(vec3(uSun.x, 0.0, uSun.z))), 0.0), 2.0);
  #else
    vec3 mirror = sky(r);
  #endif
  if (uReflect > 0.0) {
    // Close to, chop breaks the image up: a crisp one reads as a hull seen through the water.
    float far = smoothstep(14.0, 50.0, dist);
    vec2 uv = vMirror.xy / vMirror.w + n.xz * mix(vec2(0.10, 0.22), vec2(0.05, 0.11), far);
    #ifdef RICH
      vec4 m = textureLod(uReflection, clamp(uv, 0.002, 0.998), mix(4.5, 0.6, far)); // rough water: a smear, not a skyline cut out
    #else
      vec4 m = texture2D(uReflection, clamp(uv, 0.002, 0.998));
    #endif
    mirror = mix(mirror, m.rgb, m.a * uReflect * mix(0.3, 1.0, far));
    fres = max(fres, 0.22 * m.a * uReflect * far); // houses darken the water under them even from above
  }
  vec3 col = mix(body, mirror, fres);
  col += vec3(0.24, 0.22, 0.17) * level * smoothstep(0.74, 0.62, g.jacobian);
  // White water: thin foam tears into lace, thick foam covers.
  vec2 fuv = (vGrid - uFoamAt) / ${dl.toFixed(1)} + 0.5;
  vec2 rim = abs(fuv - 0.5);
  float foam = texture2D(uFoam, fuv).r * (1.0 - smoothstep(0.42, 0.5, max(rim.x, rim.y)));
  if (foam > 0.0) {
  float grain = noise(vGrid * 2.3 + uTime * 0.5) * 0.5 + noise(vGrid * 7.1 - uTime * 0.8) * 0.5;
  float lace = smoothstep(0.02, 0.68, foam * 1.1 - 0.72 * grain);
  col = mix(col, vec3(0.86, 0.84, 0.76) * mix(0.2, 1.0, uDay) * (0.72 + 0.35 * max(dot(n, uSun), 0.0) + 0.2 * grain) + uGlow * 0.25 * exp(-hull), 0.9 * lace);
  }
  // Rain: drops landing, a moment each.
  vec2 spot = vGrid * 4.0;
  float ring = length(fract(spot) - 0.5);
  float drop = step(0.93, hash(floor(spot) + floor(uTime * 9.0) * 0.37)) * smoothstep(0.2, 0.12, abs(ring - 0.16) + 0.08) * (1.0 - smoothstep(8.0, 45.0, dist));
  col += vec3(0.20, 0.21, 0.20) * drop * uRain * mix(0.25, 1.0, uDay);
  float fog = 1.0 - exp(-pow(dist * ${al.toFixed(5)} * (1.0 + uRain) * uThick, 2.0));
  col = mix(col, uHaze, fog);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,C5=`
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = (projectionMatrix * modelViewMatrix * vec4(position, 1.0)).xyww; // as far as can be: only where nothing else is
}
`,P5=`
uniform float uFloor;
uniform vec3 uSun;
uniform float uTime;
varying vec3 vDir;
${E1}
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
  float a = 0.5, s = 0.0;
  for (int i = 0; i < 5; i++) { s += a * noise(p); p = p * 2.07 + 13.1; a *= 0.5; }
  return s;
}
void main() {
  vec3 d = normalize(vDir);
  vec3 col = sky(d);
  if (d.y > 0.0) {
    // Stars: one point in some of the cells of a cube grid on the sky.
    vec3 q = d * 150.0;
    vec3 cell = floor(q);
    float pick = fract(sin(dot(cell, vec3(12.99, 78.23, 37.72))) * 43758.55);
    float star = step(0.975, pick) * smoothstep(0.3, 0.0, length(fract(q) - 0.5));
    col += vec3(0.85, 0.9, 1.0) * star * (0.4 + 0.6 * fract(pick * 91.0)) * (1.0 - uDay) * (1.0 - uRain) * smoothstep(0.03, 0.3, d.y);
    // Equatorial cumulus: a flat-based layer seen in perspective, lit from the sun's side.
    vec2 p = d.xz / (d.y + 0.16) * 1.15 + uTime * 0.0025;
    float n = fbm(p);
    float cover = mix(smoothstep(0.47, 0.72, n), 1.0, uRain * 0.92);
    float lit = clamp((n - fbm(p + normalize(uSun.xz) * 0.16)) * 3.2 + 0.62, 0.0, 1.0);
    vec3 cloud = mix(vec3(0.50, 0.56, 0.64), vec3(1.12, 1.08, 1.0), lit);
    // Clouds take the light there is: warm at the ends of the day, nearly gone at night.
    cloud = mix(uHaze * 0.9 + uZenith * 0.35, cloud * mix(vec3(1.0), uSunTint * 1.05, 0.55 * (1.0 - smoothstep(0.1, 0.5, uSunDisc.y))), uDay);
    cloud *= 1.0 - 0.55 * uRain;
    col = mix(col, cloud, cover * 0.92 * smoothstep(0.015, 0.16, d.y));
  }
  // As a light: the sun has its own, and from below comes what the river and the ground send back.
  if (uFloor > 0.5) col = mix(min(col, vec3(1.6)), (vec3(0.17, 0.15, 0.09) + uHaze * 0.1) * mix(0.06, 1.0, uDay), smoothstep(0.02, -0.12, d.y));
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function L5(n,e={}){const t=new p3({canvas:n,antialias:!0}),i=matchMedia("(pointer: coarse)").matches;t.debug.checkShaderErrors=!1,t.toneMapping=If,t.outputColorSpace=Vt,t.shadowMap.enabled=!0,t.shadowMap.type=ro,t.shadowMap.autoUpdate=!1;const a=new Kf;a.fog=new Xf(xf,al);const s=new En(Mi.camera.fov,1,Mi.camera.near,Mi.camera.far),r=e.wake??iS(),o=Array.from({length:On.count},()=>new wt),c=sm.map(N=>new wt(N[0],N[1],N[2],N[3])),l={uSun:{value:lh.clone()},uSunDisc:{value:lh.clone()},uSunTint:{value:new ue},uHaze:{value:xf.clone()},uZenith:{value:new ue},uDay:{value:1},uRain:{value:0}},u=w5(t,i?512:1024),h={...l,uFoam:{value:u.texture},uFoamAt:{value:u.centre},uHull:{value:new ze},uHullOn:{value:0},uGlow:{value:new ue(0,0,0)},uSpot:{value:0},uThick:{value:1},uTime:{value:0},uCamera:{value:new C},uWave:{value:c},uWaves:{value:Tl.length},uWake:{value:o},uWakeCount:{value:0},uWakeBox:{value:new wt},uMirror:{value:new ze},uReflection:{value:null},uReflect:{value:0}},f=N=>{const O=T5(N),re=new gs(1,1,O.length-1,O.length-1).rotateX(-Math.PI/2),Te=re.attributes.position;for(let he=0;he<Te.count;he++)Te.setXYZ(he,O[he%O.length],0,O[Math.floor(he/O.length)]);return re},d=new ft(f([1,2,4]),new Ln({uniforms:h,vertexShader:A5,fragmentShader:R5}));d.frustumCulled=!1,d.renderOrder=2,d.layers.set(vo),s.layers.enable(vo),a.add(d);const m=new ft(new Fa(500,32,16),new Ln({uniforms:{...l,uTime:h.uTime,uFloor:{value:0}},vertexShader:C5,fragmentShader:P5,side:Un,depthWrite:!1}));m.renderOrder=3,m.frustumCulled=!1,m.layers.set(vo),a.add(m);const b=new Qv(new ue(...Mi.hemisphere.sky),new ue(...Mi.hemisphere.ground),Mi.hemisphere.intensity);a.add(b);const g=new vg(new ue(...Mi.sun.color),Mi.sun.intensity),p=lh.clone();g.position.copy(p).multiplyScalar(160),g.castShadow=!0,g.shadow.mapSize.setScalar(i?1024:2048);const x=85;Object.assign(g.shadow.camera,{left:-x,right:x,top:x,bottom:-x,near:10,far:330}),g.shadow.bias=-6e-4,g.shadow.normalBias=.06,a.add(g,g.target);const M=new le(1/0,1/0),v=()=>{t.shadowMap.needsUpdate=!0},w=new En;w.zoom=.4;const _=new Pn(4,4,{type:Wn,samples:0});h.uReflection.value=_.texture;const[S,y,E]=[new na,new wt,new wt],R=()=>{S.set(D.set(0,1,0),.05).applyMatrix4(w.matrixWorldInverse);const N=w.projectionMatrix.elements;y.set(S.normal.x,S.normal.y,S.normal.z,S.constant),E.set((Math.sign(y.x)+N[8])/N[0],(Math.sign(y.y)+N[9])/N[5],-1,(1+N[10])/N[14]),y.multiplyScalar(2/y.dot(E)),[N[2],N[6],N[10],N[14]]=[y.x,y.y,y.z+1,y.w]},[k,I,D]=[new C,new C,new C],z=new ze().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),B=b5(t),q=g5(t,m.material);h.uSkyCube={value:q.texture};const Z=new le,se=()=>{var O;const N=j===3;N!==!!a.environment&&(uE(N),N?d.material.defines.RICH=1:delete d.material.defines.RICH,d.material.needsUpdate=!0,a.environment=N?q.texture:null,a.environmentIntensity=.5,g.shadow.mapSize.setScalar(N?i?2048:4096:i?1024:2048),_.dispose(),_.texture.generateMipmaps=N,_.texture.minFilter=N?oi:en,(O=g.shadow.map)==null||O.dispose(),g.shadow.map=null,vt=NaN,T(F))};let j=i?1:3,U="auto",V=!i;const Y=[1,.85,.72,.6],te={step:0,before:0,late:0,good:0,stuck:!1,barred:!1},xe=()=>t.setPixelRatio(Math.min(devicePixelRatio,(i?[1,1.5,2,2]:[1.25,2,2,2])[j])*Y[te.step]),Fe=N=>{const O=te;if(O.before){const re=N<O.before*.94;if(O.before=0,!re)return Object.assign(O,{step:O.step-1,stuck:!0}),xe(),!1}if(O.late=N>18.5?O.late+1:0,O.late===1)return!0;if(O.late){if(O.good<0&&(O.barred=!0),O.good=0,O.stuck||O.step===(U==="auto"?2:3))return!1;O.before=N,O.step++,xe()}else O.step&&!O.barred&&++O.good>12&&(O.good=-3,O.step--,xe());return!0},Ze=N=>{j=N,Ie.n=Ie.sum=0,Object.assign(te,{step:0,before:0,late:0,good:0,stuck:!1,barred:!1}),xe(),N<2&&B.dispose(),se(),me()};let Q=!1;const ne=N=>{N!==Q&&(Q=N,me())},me=()=>{const N=j===0;h.uThick.value=(Q?.75:N?1.6:1)*[1,1,.7,.5][j],a.fog.density=al*(1+l.uRain.value)*h.uThick.value,s.far=N&&!Q?520:Mi.camera.far,s.updateProjectionMatrix(),a.traverse(O=>{if(!(O instanceof Hl))return;const{pad:re=0,from:Te=O.userData.from=O.levels.map(he=>he.distance)}=O.userData;O.levels.forEach((he,ve)=>{he.distance=ve&&N?re+(Te[ve]-re)*.45:Te[ve]})})},[Ie,Me]=[{n:0,sum:0},{last:0}];function De(){s.updateMatrixWorld(),s.getWorldPosition(k),s.getWorldDirection(I),D.set(0,1,0).applyQuaternion(s.quaternion),k.y=-k.y,w.position.copy(k),w.up.set(-D.x,D.y,-D.z),w.lookAt(k.x+I.x,k.y-I.y,k.z+I.z),w.projectionMatrix.copy(s.projectionMatrix),w.updateMatrixWorld(),h.uMirror.value.copy(z).multiply(w.projectionMatrix).multiply(w.matrixWorldInverse),k.y<-.1&&R(),t.setRenderTarget(_),t.setClearColor(0,0),t.clear();const{needsUpdate:N}=t.shadowMap;g.shadow.map&&(t.shadowMap.needsUpdate=!1),t.render(a,w),t.shadowMap.needsUpdate=N,t.setRenderTarget(null)}function yt(){const N=performance.now(),O=N-Me.last;if(Me.last=N,O<500&&!oe&&(Ie.sum+=O,++Ie.n===45)){const re=Ie.sum/45;Ie.n=Ie.sum=0;const Te=Fe(re);U==="auto"&&!Te&&j>0&&re>(i&&j>=2?20:27)?(V=!0,ge(j-1)):U==="auto"&&!V&&!te.step&&re<19&&(V=!0,je())}if(!oe){a.matrixWorldAutoUpdate=!1;for(const re of a.children)re.visible&&re.updateMatrixWorld();h.uReflect.value=j>=2?1:0,j>=2&&De(),j>=2&&(B.resize(...t.getDrawingBufferSize(Z).toArray()),t.setRenderTarget(B.main)),t.render(a,s),a.matrixWorldAutoUpdate=!0,j>=2&&B.develop(s,j===3)}}let[ie,oe]=[!1,0];async function fe(){ie=!0,me(),j>=2&&t.setRenderTarget(B.main);const N=t.compileAsync(a,s);t.setRenderTarget(null),await N}async function de(){t.setRenderTarget(_);const N=t.compileAsync(a,w);t.setRenderTarget(null),await N}function ge(N){const O=ie&&(N===3!=(j===3)||N>=2!=j>=2);if(Ze(N),!O)return;const re=++oe;fe().finally(()=>{oe===re&&(oe=0)})}async function je(){const N=U;await de(),U===N&&Ze(2)}function Ge(N){U=N,V=!i;const O=N==="low"?0:N==="medium"?2:N==="high"||!i?3:1;ie&&O===2&&j<2?je():ge(O)}const Ve={sources:new Float32Array(On.count*4),count:0,box:[0,0,0,0]};function Qe(N,O,re,Te=[r]){u.update(Te,N,O,re),rS(Ve,Te,N,O,re);for(let he=0;he<Ve.count;he++)o[he].fromArray(Ve.sources,he*4);h.uWakeCount.value=Ve.count,Ve.count&&h.uWakeBox.value.set(...Ve.box),h.uTime.value=N,h.uCamera.value.copy(s.position),d.position.x=Math.round(O/jc)*jc,d.position.z=Math.round(re/jc)*jc,m.position.copy(s.position),Math.hypot(O-M.x,re-M.y)>(j?8:24)&&(M.set(O,re),g.target.position.set(O,0,re),g.position.copy(p).multiplyScalar(160).add(g.target.position),v())}let F=10,[vt,st]=[NaN,0];function L(N){N!==l.uRain.value&&(l.uRain.value=N,T(F))}function T(N){F=N;const O=M5(N),re=l.uRain.value,Te=new ue(.4,.45,.49).multiplyScalar(.06+.94*O.day);O.haze.lerp(Te,.85*re),O.zenith.lerp(Te,.8*re),j===3&&(O.haze.multiply(new ue(.74,.86,.97)),O.zenith.multiply(new ue(.5,.62,.8))),O.sunTint.multiplyScalar(1-re),O.lightLevel*=1-.75*re,O.hemiLevel*=1-.2*re,a.fog.density=al*(1+re)*h.uThick.value,l.uSunDisc.value.copy(O.sun),l.uSun.value.copy(O.light),l.uSunTint.value.copy(O.sunTint),l.uHaze.value.copy(O.haze),l.uZenith.value.copy(O.zenith),l.uDay.value=O.day,a.fog.color.copy(O.haze),p.copy(O.light),g.color.copy(O.lightColor),g.intensity=O.lightLevel;const he=j===3;he&&(g.intensity*=1.45),g.shadow.intensity=he?1:1-.3*O.day,b.color.copy(O.hemiSky),b.groundColor.copy(O.hemiGround),b.intensity=O.hemiLevel*(he?.75-.67*O.day:1),he&&!(Math.abs(N-vt)<.1&&Math.abs(re-st)<.08)&&([vt,st]=[N,re],q.draw()),oE(1-O.day),M.set(1/0,1/0)}Ze(j),T(10);function W(N,O,re,Te){h.uHull.value.copy(N).invert().premultiply(new ze().makeScale(1/O.beam,1,1/O.length)),h.uHullOn.value=N.elements[5]>.5?1:0,h.uGlow.value.copy(re),h.uSpot.value=Te*(1-l.uDay.value)}function J(N,O){t.setSize(N,O,!1);const re=.5*Math.min(devicePixelRatio,1.5);_.setSize(Math.max(4,Math.round(N*re)),Math.max(4,Math.round(O*re))),s.aspect=N/O,s.updateProjectionMatrix()}const ee=N=>c.forEach((O,re)=>{O.z=sm[re][2]*N});let pe=!1;function be(N,O){h.uWaves.value=N&&O?tS:Tl.length,N!==pe&&(pe=N,N?d.material.defines.LIGHT=1:delete d.material.defines.LIGHT,d.material.needsUpdate=!0,d.geometry.dispose(),d.geometry=f(N?[2,2,4]:[1,2,4]))}return{setSwell:ee,setLightWater:be,renderer:t,scene:a,camera:s,waterUniforms:h,update:Qe,wake:r,resize:J,render:yt,invalidateShadows:v,compile:fe,setGraphics:Ge,setLookout:ne,isLight:()=>j===0,setHour:T,setRain:L,setHull:W}}const k5=.05,z5=-1.1;function rm(n,e,t,i,a){const s=t,r=Math.max(0,k5-i);i+=r,n.position.set(e.x-Math.sin(s)*Math.cos(i)*a,e.y+Math.sin(i)*a,e.z-Math.cos(s)*Math.cos(i)*a),n.lookAt(e),n.rotateX(r)}const D5={minPitch:z5,maxPitch:1.45,minDistance:5,maxDistance:80};function I5(n,e,t={},i=()=>!1){const a={...D5,...t},s={...e},r={...e},o=new Map;let c=0;const l=()=>{const[p,x]=[...o.values()];return Math.hypot(p.x-x.x,p.y-x.y)};function u(p){o.set(p.pointerId,{x:p.clientX,y:p.clientY}),n.setPointerCapture(p.pointerId),o.size===2&&(c=l())}function h(p){o.delete(p.pointerId),o.size<2&&(c=0)}function f(p){const x=o.get(p.pointerId);if(x){if(i()){o.set(p.pointerId,{x:p.clientX,y:p.clientY}),o.size===2&&(c=l());return}if(o.size===1)s.yaw-=(p.clientX-x.x)*.006,s.pitch=Math.min(a.maxPitch,Math.max(a.minPitch,s.pitch+(p.clientY-x.y)*.006));else if(o.size===2&&c>0){x.x=p.clientX,x.y=p.clientY;const M=l();M>0&&(s.distance=Math.min(a.maxDistance,Math.max(a.minDistance,s.distance*(c/M)))),c=M;return}x.x=p.clientX,x.y=p.clientY}}function d(p){p.preventDefault(),!i()&&(s.distance=Math.min(a.maxDistance,Math.max(a.minDistance,s.distance*Math.exp(p.deltaY*.001))))}function m(){Object.assign(s,r)}function b(){i()||m()}n.addEventListener("pointerdown",u),n.addEventListener("pointerup",h),n.addEventListener("pointercancel",h),n.addEventListener("lostpointercapture",h);const g=p=>{p.targetTouches.length||(o.clear(),c=0)};for(const p of["touchend","touchcancel"])n.addEventListener(p,g);return n.addEventListener("pointermove",f),n.addEventListener("wheel",d,{passive:!1}),n.addEventListener("dblclick",b),{state:s,home:r,limits:a,reset:m,dispose(){n.removeEventListener("pointerdown",u),n.removeEventListener("pointerup",h),n.removeEventListener("pointercancel",h),n.removeEventListener("lostpointercapture",h);for(const p of["touchend","touchcancel"])n.removeEventListener(p,g);n.removeEventListener("pointermove",f),n.removeEventListener("wheel",d),n.removeEventListener("dblclick",b)}}}const ii=n=>{const e=Math.sin(n*127.1)*43758.5453;return e-Math.floor(e)},js=["#8f7b66","#a88c70","#7b6a5a","#a98468","#9c8468","#c0a583","#96705a","#857463"];function N5(n){const[e,t]=[64,22],{rx:i,rz:a}=ri,s=p=>8.8-3.4*Bl.smoothstep(p,-4,i)+.5*Math.sin(p*1.3),r=(p,x,M)=>(p*.62+x*.72+M*.16)/.85+.35*Math.sin(M*.8+x*.5),o=(p,x)=>{const M=p%e/e*Math.PI*2,[v,w]=[Math.cos(M),Math.sin(M)],_=x/t,S=Math.min(1,_/.8),y=Math.max(0,(_-.8)/.2),E=(1.06-.24*S**2)*(1-y);let R=Math.sign(v)*Math.abs(v)**.75*i*E,k=Math.sign(w)*Math.abs(w)**.75*a*E;const I=-1.4+(s(R)+1.4)*(S**.9*.93+.07*Math.sin(y*Math.PI/2));R-=(1-y)*Math.max(0,-v)*S*1.3;const D=r(R,I,k),z=1+(1-y)*((ii(Math.floor(D))-.5)*.13+(ii(p%e*7+x*31)-.5)*.05);return R*=z,k*=z,[R,I,k]},c=[],l=[],u=new ue,[h,f,d,m]=[0,0,0,0].map(()=>new C),b=(...p)=>{[h,f,d].forEach((w,_)=>w.set(...p[_])),m.subVectors(f,h).cross(d.clone().sub(h)).normalize();const x=h.clone().add(f).add(d).divideScalar(3),M=Math.floor(r(x.x,x.y,x.z)),v=ii(x.x*3+x.y*5+x.z);m.y>.55&&x.y>4?u.set(v>.75?"#5d6b38":"#51463a"):x.y<.7?u.set("#57503f"):u.set(js[(M%js.length+js.length)%js.length]),x.y>s(x.x)-2.4&&x.x>-5&&x.x<1.5&&v>.25&&u.lerp(new ue("#4b4035"),.75),u.multiplyScalar(.86+v*.26);for(const w of p)c.push(...w),l.push(u.r,u.g,u.b)};for(let p=0;p<t;p++)for(let x=0;x<e;x++){const[M,v,w,_]=[o(x,p),o(x+1,p),o(x+1,p+1),o(x,p+1)];b(M,w,v),b(M,_,w)}const g=new gt;g.setAttribute("position",new $e(c,3)),g.setAttribute("color",new $e(l,3)),g.computeVertexNormals(),n.take(g),n.lathe([0,0,0],[[1.22,-2],[1.16,.1],[.9,.5]],"#5f5645",26,!1,[i,1,a]);for(let p=0;p<46;p++){const x=p<26?(ii(p)-.5)*1.7:ii(p)*Math.PI*2,[M,v]=[1.03+ii(p+90)*.16,.35+ii(p+50)*.75];n.box([Math.cos(x)*i*M,.25+ii(p+20)*.5,Math.sin(x)*a*M],[v*1.7,v*.7,v*1.1],js[p%js.length],[ii(p+1),x,ii(p+2)*.7])}}function $r(n,e,t,i,a,s){const r=(o,c,l,u,h,f)=>{const d=o.map((m,b)=>m+c[b]*l);if(n.rod(o,d,u,u*.6,a,5),s&&h<2&&n.add(new jl(l*.62,0),s,new ze().makeScale(1,.75,1).setPosition(...d)),!!h)for(let m=0;m<3;m++){const b=f*1.7+m*2.1,g=.45+ii(f*3+m)*.35,p=new C(c[0]+Math.cos(b)*g,c[1],c[2]+Math.sin(b)*g).normalize();r(d,[p.x,p.y,p.z],l*(.62+ii(f+m)*.15),u*.6,h-1,f*3+m+1)}};r(e,[.08,.99,0],t*.4,t*.018,s?2:3,i)}function F5(n,e){const[t,i]=ri.light,[a,s]=["#c93f3a","#d2504a"];n.box([t,.2,i],[4.6,1.2,3.6],"#77705f").box([t,.86,i],[5,.24,4],"#8b8474"),n.rod([t,.9,i],[t,7.6,i],.5,.5,a,14),n.box([t,7.7,i],[2.9,.16,2.9],a);for(const c of[-1.4,1.4])for(const l of[-1.4,1.4])n.bar([t+c,7.7,i+l],[t+c,9.2,i+l],.08,.08,s);for(const c of[8.45,9.2])for(const l of[-1.4,1.4])n.bar([t-1.4,c,i+l],[t+1.4,c,i+l],.08,.08,s),n.bar([t+l,c,i-1.4],[t+l,c,i+1.4],.08,.08,s);const[r,o]=[[t-1.9,1,i],[t-1.55,8.6,i]];for(const c of[-.3,.3])n.bar([r[0],r[1],i+c],[o[0],o[1],i+c],.09,.09,s);for(let c=1;c<13;c++){const[l,u]=[r[0]+(o[0]-r[0])*c/13,r[1]+(o[1]-r[1])*c/13];n.bar([l,u,i-.3],[l,u,i+.3],.06,.06,s)}n.box([t,8.6,i],[.8,1.7,.8],"#6d7478").rod([t,9.4,i],[t,10.5,i],.05,.05,"#8a9296"),n.box([t,10.6,i],[.9,.06,.7],"#27364a",[.35,0,0]),n.box([t-.35,8.75,i+1.47],[1.5,1,.05],"#f4f4f0"),e.ball([t,9.75,i],.2,"#ff5a4a",[1,1.2,1],8)}function U5(){const[n,e]=[new qe,new qe];N5(n),$r(n,[-5.6,8.2,1.4],4.6,2,"#b9ad93","#6d8a3c"),$r(n,[-3.4,8.3,2.2],3.8,5,"#b9ad93","#7d9a45"),$r(n,[-4.6,8.3,-1.8],4.2,9,"#a89c84","#5f7d36"),$r(n,[1.2,7.4,-2],2.6,4,"#a89c84","#6d8a3c"),$r(n,[5.4,5.4,1.6],4.4,7,"#dcd8cc",null),F5(n,e);const t=new Ye,i=n.mesh(new tn({vertexColors:!0,roughness:.95}));i.castShadow=i.receiveShadow=!0;const a=vd("43",1.5,.95);return a.position.set(ri.light[0]-.35,8.75,ri.light[1]+1.51),t.add(i,e.mesh(Qg(new tn({vertexColors:!0}),16724770,3)),a),t.position.set(ri.x,0,ri.z),t.rotation.y=ri.yaw,t}const O5=[{name:"City waterfront tour",stops:[{name:"Yayasan and the mosque",x:-264,z:110,r:16},{name:"Bandar waterfront",x:-262,z:-20,r:16},{name:"Sungai Kianggeh",x:-335,z:-110,r:9}]},{name:"Kampong Ayer tour",stops:[{name:"the open river",x:-170,z:-120,r:18},{name:"the houses of Kg Setia 'A'",x:-60,z:-60,r:16},{name:"the heart of Kampong Ayer",x:0,z:0,r:16}]},{name:"Monkeys and bridge tour",stops:[{name:"proboscis monkeys in the mangroves",x:50,z:-140,r:16},{name:"the RIPAS bridge",x:255,z:-20,r:18},{name:"the heart of Kampong Ayer",x:0,z:0,r:16}]},{name:"Legend of Jong Batu tour",stops:[{name:"the heart of Kampong Ayer",x:0,z:0,r:16},{name:"Jong Batu",...TS,r:16}]},{name:"Mangrove and crocodile tour",stops:[{name:"Si Buaya, the crocodile of Paya Bakau",...SS,r:18,wild:!0},{name:"proboscis monkeys in the mangroves",x:50,z:-140,r:16}]}],[om,cm,qc,lm,uh]=["#b0622f","#7f3f1f","#a89c8c","#e6cfa6","#d08a62"];function um(n=!1){const e=new qe;e.tube([[0,.1,-.02],[0,.32,0],[0,.5,.03]],[[.2,.18],[.2,.19],[.13,.11]],om,9),e.ball([0,.24,.09],.16,lm,[.95,1.15,.8],8),e.ball([0,.4,-.07],.15,cm,[1.05,1.1,.7],8),e.ball([0,.66,.05],.125,om,[1,1,1],9),e.ball([0,.73,.01],.11,cm,[1,.7,1],8),e.ball([0,.65,.12],.095,uh,[.95,1,.65],8),e.tube([[0,.67,.18],[0,.62,.235],[0,.55,.235]],[.022,.036,.028],uh,7);for(const t of[-1,1])e.ball([t*.04,.69,.175],.014,"#17120e",[1,1,1],5),e.ball([t*.125,.67,.04],.03,uh,[.5,1,.8],5),n?(e.tube([[t*.13,.48,.03],[t*.2,.68,.16],[t*.17,.92,.26]],[.05,.04,.03],qc,6),e.tube([[t*.1,.12,0],[t*.17,-.12,-.05],[t*.14,-.42,-.14]],[.075,.05,.035],qc,6)):(e.tube([[t*.13,.48,.03],[t*.22,.32,.14],[t*.17,.22,.29]],[.05,.04,.03],qc,6),e.tube([[t*.11,.08,.03],[t*.21,.27,.24],[t*.18,0,.33]],[.075,.055,.035],qc,6));return e.tube(n?[[0,.1,-.15],[0,.05,-.45],[0,.2,-.85]]:[[0,.08,-.15],[0,-.12,-.27],[0,-.55,-.3]],[.03,.026,.022],lm,5),e.geometry()}const B5=1.1;function G5(n,e){const[t,i]=[um(),um(!0)],a=new tn({vertexColors:!0,roughness:.95}),s=new Pt,r=e.filter(o=>o.length>2).map((o,c)=>{const l=Math.ceil(o.length*.65),u=new fa(t,a.clone(),l),h=new ft(i,a);h.visible=!1,u.castShadow=!0;const f=Array.from({length:l},(b,g)=>g),d=f.map(b=>b?.85+b*.618%1*.35:1.6),m=(b,g,p=d[b])=>{const{at:x,yaw:M}=o[f[b]];s.position.copy(x),s.rotation.set(0,M+g,0),s.scale.setScalar(p),s.updateMatrix(),u.setMatrixAt(b,s.matrix)};return f.forEach(b=>m(b,0)),u.boundingSphere=new gi().setFromPoints(o.map(b=>b.at)),u.boundingSphere.radius+=2,n.add(u,h),{perches:o,sitting:u,leaper:h,at:f,size:d,put:m,hop:null,next:3+c*2}});return(o,c,l,u)=>{for(const h of r){const{center:f}=h.sitting.boundingSphere,d=Math.hypot(f.x-c,f.z-l)<260;if(h.sitting.visible=d,h.leaper.visible=d&&!!h.hop,!d)continue;if(h.at.forEach((p,x)=>{var M;return h.put(x,.5*Math.sin(o*.35+x*2.3)*Math.sin(o*.13+x),((M=h.hop)==null?void 0:M.i)===x?0:h.size[x])}),h.sitting.instanceMatrix.needsUpdate=!0,!h.hop&&o>h.next&&u>.25){const p=Math.floor(Math.random()*h.at.length),x=h.perches[h.at[p]].at,M=h.perches.findIndex((v,w)=>!h.at.includes(w)&&v.at.distanceTo(x)<9);M>=0&&(h.hop={i:p,to:M,from:o}),h.next=o+(M>=0?4+Math.random()*6:.5)}if(!h.hop)continue;const m=Math.min(1,Math.max(0,(o-h.hop.from)/B5)),[b,g]=[h.perches[h.at[h.hop.i]].at,h.perches[h.hop.to].at];h.leaper.position.lerpVectors(b,g,m).y+=4*1.5*m*(1-m),h.leaper.rotation.set(.9*m,Math.atan2(g.x-b.x,g.z-b.z),0,"YXZ"),h.leaper.scale.setScalar(h.size[h.hop.i]),!(m<1)&&(h.at[h.hop.i]=h.hop.to,h.hop=null)}}}const Zl=n=>()=>{n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};function R1(n,e){const t=new jl(n,e),[i,a]=[t.attributes.position,t.attributes.normal];for(let s=0;s<i.count;s++)a.setXYZ(s,i.getX(s)/n,i.getY(s)/n,i.getZ(s)/n);return t}function C1(n=!1){const e=new qe,t=Zl(4);for(let i=0;i<7;i++){const a=i*2.4,s=i?1.25:0,r=R1(1.1+t()*.6,n?i%2:2),o=r.attributes.position;for(let c=0;c<o.count;c++){const l=.86+.28*Math.abs(Math.sin(o.getX(c)*7.1+o.getY(c)*5.3+o.getZ(c)*6.7+i));o.setXYZ(c,o.getX(c)*l,o.getY(c)*l*.78,o.getZ(c)*l)}e.add(r,br[i%br.length],new ze().makeTranslation(Math.cos(a)*s,3.2+t()*1.3,Math.sin(a)*s),!0)}for(let i=0;i<7&&!n;i++){const a=i*.9,s=(r,o)=>[Math.cos(a)*r,o,Math.sin(a)*r];e.tube([s(1.4,-.7),s(1.25,.1),s(.85,.95),s(.2,1.75)],[.045,.05,.06,.09],"#7d6a54",5,0)}return e.rod([0,1.4,0],[0,3,0],.16,.12,"#7d6a54",6),e.geometry()}function H5(n=!1){const e=new qe;for(let t=0;t<4;t++){const i=1.5+t%3*.35,a=R1(i,n?t%2:2),s=a.attributes.position;for(let r=0;r<s.count;r++){const o=.8+.34*Math.abs(Math.sin(s.getX(r)*6.1+s.getY(r)*4.3+s.getZ(r)*5.7+t));s.setXYZ(r,s.getX(r)*o,s.getY(r)*o*.85,s.getZ(r)*o)}e.add(a,br[(t*2+1)%5],new ze().makeTranslation(Math.cos(t*2.1)*1.7,.5+t%2*.8,Math.sin(t*2.1)*1.7),!0)}return e.geometry()}function V5(n=!1){const e=new qe,t=s=>[.9*(s/5)**2,1.7*s,0];if(e.tube([0,1,2,3,4,5].map(t),[.24,.17,.155,.14,.125,.12],"#b09d84",n?4:9,0),!n)for(let s=.3;s<5;s+=.32)e.tube([t(s),t(s+.05)],[.185-s*.012,.18-s*.012],"#8a7862",9,0);const[i,a]=t(5);for(let s=0;s<11;s++){const r=s*2.4,o=s%2?.75:.15,c=u=>new C(i+Math.cos(r)*u*3.1,a+o*u*1.9-u*u*2.2,Math.sin(r)*u*3.1),l=new C(-Math.sin(r),0,Math.cos(r));if(!n){e.tube([0,.33,.66,1].map(h=>c(h).toArray()),[.035,.028,.018,.008],"#a3b257",4,0);for(let h=0;h<15;h++)for(const f of[-1,1]){const d=.1+.88*h/15,[m,b]=[c(d),c(d+.045)],g=.75*Math.sin(Math.PI*(.14+.8*d))+.12,p=c(d+.1).addScaledVector(l,g*f).add(new C(0,-.42*g,0));e.quad(m.toArray(),b.toArray(),p.toArray(),p.toArray(),br[(s+h)%5],!0)}continue}for(let u=0;u<3;u++){const[h,f]=[c(u/3),c((u+1)/3)],[d,m]=[[.12,.42,.36][u],[.42,.36,.03][u]];for(const b of[-1,1]){const g=(p,x)=>[p.x+l.x*x*b,p.y-x*.5,p.z+l.z*x*b];e.quad(h.toArray(),f.toArray(),g(f,m),g(h,d),br[(s+1)%5],!0)}}}if(!n)for(let s=0;s<4;s++)e.ball([i+Math.cos(s*1.7)*.22,a-.18,Math.sin(s*1.7)*.22],.14,"#8a7a36",[1,1,1],6);return e.geometry()}const[Md,W5]=[Cl(!1),Cl(!0)],j5=90,P1=new C(0,1,0),L1=(n,e)=>e.compose(new C(n.x,n.y,n.z),new vn().setFromAxisAngle(P1,n.r),new C(n.s,n.s*(.85+.3*(n.r*7%1)),n.s));function hh(n,e,t,i,a=W5){const[s,r]=[e(),e(!0)],o=new Map;for(const u of t){const h=`${Math.floor(u.x/170)}|${Math.floor(u.z/170)}`;o.set(h,[...o.get(h)??[],u])}const[c,l]=[new ze,new ue];for(const u of o.values()){const h=new fa(s,a,u.length);u.forEach((m,b)=>{h.setMatrixAt(b,L1(m,c));const g=.8+.45*(m.r*13%1);h.setColorAt(b,l.setRGB(g,g,g*.92))});const f=new fa(r,Md,u.length);f.instanceMatrix=h.instanceMatrix,f.instanceColor=h.instanceColor,h.computeBoundingSphere();const d=new Hl;d.position.copy(h.boundingSphere.center);for(const[m,b]of[[h,0],[f,j5+h.boundingSphere.radius]])m.castShadow=m.receiveShadow=i,m.computeBoundingSphere(),m.position.copy(d.position).negate(),d.addLevel(m,b,.05);n.add(d)}}const hm=fd+14,k1=n=>0;function fm(n,e){const t=34+17*Math.sin(n*3+1)+13*Math.sin(n*7+2.2)+8*Math.sin(n*17)+4*Math.sin(n*41+e*.05),i=Math.min(1,Math.max(0,(e-14)/130));return .9+(t*i*i*(3-2*i)+5*Math.sin(n*60+e*.11)*i)*(1-.82*k1())}const fh=(n,e,t=0)=>n<Bt.x+50&&n>Bt.back+t*2&&e>Bt.z0+t&&e<Bt.z1-t;function q5(n,e){const[t,i]=[260,[-10,0,8,26,50,80,115,150,200,300]],[a,s,r]=[[],[],[]],o=Zl(21),c=new ue;for(let f=0;f<=t;f++){const d=f/t*Math.PI*2;i.forEach((m,b)=>{let g=b===0?-2.5:b===1?.35:fm(d,m)*(m>200?.5:1);const p=hm+m+(b===1?5*Math.sin(d*23)+3*Math.sin(d*51):0),[x,M]=[Ai[0]+Math.cos(d)*p,Ai[1]+Math.sin(d)*p];if(fh(x,M,14)?g=-5:fh(x,M)&&(g=Math.min(g,1.6)),a.push(x,g,M),c.set(b<2?"#5d5038":br[Math.floor(o()*5)]).multiplyScalar(.75+.35*o()),s.push(c.r,c.g,c.b),f<t&&b<i.length-1){const v=f*i.length+b,w=v+i.length;r.push(v,v+1,w,w,v+1,w+1)}})}const l=new gt;l.setAttribute("position",new $e(a,3)),l.setAttribute("color",new $e(s,3)),l.setIndex(r),l.computeVertexNormals();const u=Cl(!1);u.side=on,n.add(new ft(l,u));const h=620;for(let f=0;f<3200;f++){const d=o()*Math.PI*2;if(o()<k1()*.93)continue;const m=f<h,b=m?1+o()*8:8+o()**1.2*150,g=hm+b,p={x:Ai[0]+Math.cos(d)*g,y:.2,z:Ai[1]+Math.sin(d)*g,s:1.1+o()*.9,r:o()*6.28};fh(p.x,p.z,-7)||(m||Object.assign(p,{y:fm(d,b)+.6,s:2+o()*1.9}),o()<.09?e.palm.push({...p,y:p.y+.5,s:m?1.1:1.7}):(m?e.mangrove:e.canopy).push(p))}}const z1=[{a:[0,-2],b:[0,Si.v],r:.95},{a:[Si.u,Si.v],b:[Si.u,Si.v],r:3.2},{a:[Si.u,Si.v],b:[Ja.u,Ja.v+2],r:.5},{a:[Ja.u-1,Ja.v],b:[Ja.u+1,Ja.v],r:1.9},...Xg.map(n=>({a:[n.u,n.v],b:[n.u,n.v],r:.75}))],X5=(n,e)=>z1.some(({a:t,b:i,r:a})=>{const[s,r]=[i[0]-t[0],i[1]-t[1]],o=Math.max(0,Math.min(1,((n-t[0])*s+(e-t[1])*r)/(s*s+r*r||1)));return Math.hypot(n-t[0]-s*o,e-t[1]-r*o)<a+.15});function K5(){const[n,e,t]=[[],[],[]],[i,a]=[new ue(t1).multiplyScalar(.8),new ue("#a8d06a")];for(let g=0;g<9;g++){const[p,x,M]=[g*2.4,.1+.05*(g%4),.42-.035*(g%5)],[v,w,_]=[Math.cos(p),Math.sin(p),.026],S=n.length/3;for(const[y,E,R,k]of[[.03,0,_,0],[.03+x*.35,M*.6,_*.8,.5],[.03+x,M,0,1]])for(const I of R?[-1,1]:[0])n.push(v*y-w*R*I,E,w*y+v*R*I),e.push(...i.clone().lerp(a,k).toArray());t.push(S,S+1,S+2,S+1,S+3,S+2,S+2,S+3,S+4)}const s=new gt;s.setAttribute("position",new $e(n,3)),s.setAttribute("color",new $e(e,3)),s.setAttribute("normal",new $e(n.map((g,p)=>p%3===1?1:0),3)),s.setIndex(t);const r=Zl(21),o=[];for(let g=0;g<7e3;g++){const[p,x]=[r()*Math.PI*2,Ei.r*.9*Math.sqrt(r())],[M,v]=[Math.cos(p)*x,Ei.v+Math.sin(p)*x];Math.sin(M*.55+1)+Math.sin(v*.47)+Math.sin((M+v)*.9)*.6>r()*3-1.3&&!YT(M,v,.1)&&!X5(M,v)&&o.push([M,v])}const c=new tn({vertexColors:!0,roughness:1,side:on});c.onBeforeCompile=g=>{g.fragmentShader=g.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;")};const l=new fa(s,c,o.length),[u,h,f]=[new ze,new vn,new C],[d,m]=mo(0,Ei.v);o.forEach(([g,p],x)=>{const[M,v]=mo(g,p),w=.55+.75*r();l.setMatrixAt(x,u.compose(new C(M-d,bd(Math.hypot(g,p-Ei.v)/Ei.r),v-m),h.setFromAxisAngle(P1,r()*6.28),f.set(w,w*(.8+.4*r()),w)))}),l.receiveShadow=!0,l.layers.set(vo);const b=new Hl;return b.position.set(d,0,m),b.addLevel(l,0).addLevel(new Pt,130),b}function J5(n,e){const t=new qe,i=Zl(8);for(const s of ka){const{x:r,z:o,r:c}=s,l=[...il].reverse().map(([h,f])=>[Math.max(.01,c*h),f]);if(t.lathe([r,0,o],[[c*1.04,-3],...l],"#6b5c40",40),s===Oo){const h=new qe;h.lathe([r,.015,o],l.slice(2),t1,40);const f=h.mesh(n1(z1.map(({a:d,b:m,r:b})=>({a:mo(...d),b:mo(...m),r:b}))));n.add(f,K5());for(const d of qg){const[m,b]=mo(d.u,d.v),g={x:m,z:b,s:d.s,r:d.r,y:bd(Math.hypot(d.u,d.v-Ei.v)/Ei.r)-(d.kind==="palm"?.1:.3)};e[d.kind].push(g)}continue}const u=Math.round(c*1.5);for(let h=0;h<u;h++){const f=h*2.399963,d=c*.92*Math.sqrt((h+.5)/u),m={x:r+Math.cos(f)*d,y:.2,z:o+Math.sin(f)*d,s:.75+i()*.65,r:i()*6.28};h%7===3?e.palm.push({...m,y:.5,s:.75+i()*.4}):e.mangrove.push(m)}}const a=t.mesh(Md);n.add(a)}function Y5(n){const e=C1(),t=new g2,i=O5.flatMap(a=>a.stops).find(a=>a.name.includes("monkeys"));return[[ka[0],i],[ka[4],{x:0,z:0}],[ka[5],{x:200,z:0}]].map(([a,s])=>{const r=n.filter(c=>Math.hypot(c.x-a.x,c.z-a.z)<ka[0].r*2).map(c=>{const l=new ft(e);return L1(c,l.matrixWorld),{t:c,crown:l}}),o=({x:c,z:l})=>Math.hypot(c-s.x,l-s.z);return[...r].sort((c,l)=>o(c.t)-o(l.t)).slice(0,10).flatMap(({t:c})=>{const l=Math.atan2(s.x-c.x,s.z-c.z);t.set(new C(c.x+Math.sin(l)*1.3*c.s,30,c.z+Math.cos(l)*1.3*c.s),new C(0,-1,0));const[u]=t.intersectObjects(r.map(h=>h.crown));return u?[{at:u.point,yaw:l}]:[]})})}function $5(n){const e={mangrove:[],palm:[],canopy:[]};q5(n,e),e.palm.push(...a5);for(const i of s5)e.canopy.push(i);J5(n,e),hh(n,C1,e.mangrove,!0),hh(n,H5,e.canopy,!1),hh(n,V5,e.palm,!0,Md);const t=o5(n);return n.add(U5()),G5(n,Y5(e.mangrove)),t}const Z5=["Anak Kayangan","The Son of Kayangan"],Q5=6.8,eA=[-329.5,-26,1.57],tA={nini:[-334,4,1.2],sari:[-306,9,-1.6],alak:[-359,0,1.57]},nA=[{jenis:"pergi",ke:[-333,1],r:4.5,teks:["Jumpa Nini dekat unggun api","Meet Nini by the fireplace"],petua:["WASD berjalan, seret skrin untuk memandang","WASD to walk, drag to look around"],sentuh:["Kayu ria untuk berjalan, seret skrin untuk memandang","Use the joystick to walk, drag to look around"]},{jenis:"cakap",siapa:"nini",teks:["Bercakap dengan Nini","Talk to Nini"],baris:[["nini","Bangun jua kau, Semaun. Matahari sudah tinggi.","Awak bangun juga, Semaun. Matahari sudah tinggi.","So you are up, Semaun. The sun is already high."],["nini","Kau ani kuat, cu. Tapi urang kuat pun lapar jua.","Awak kuat, cucuku. Tetapi orang kuat pun lapar juga.","You are strong, grandchild. But even the strong go hungry."],["nini","Carikan makanan di hutan. Lima bakul cukup untuk semua.","Carikan makanan di hutan. Lima bakul cukup untuk semua orang.","Go and gather food in the forest. Five baskets will feed everyone."],["semaun","Bah, Nini. Sakajap saja.","Baiklah, Nini. Sekejap sahaja.","Yes, Nini. I will not be long."]]},{jenis:"kumpul",teks:["Kumpulkan bakul makanan","Gather baskets of food"],petua:["Shift berlari, Space melompat. Di batu tinggi, cari akar untuk memanjat","Shift to run, Space to jump. At the tall rock, find the vines to climb"],sentuh:["Butang Lari dan Lompat di bawah. Di batu tinggi, cari akar untuk memanjat","Use the Run and Jump buttons. At the tall rock, find the vines to climb"]},{jenis:"cakap",siapa:"nini",teks:["Bawa makanan kepada Nini","Bring the food to Nini"],baris:[["nini","Banyaknya! Kau panjat batu tinggi atu jua kah?","Banyaknya! Awak panjat batu tinggi itu juga?","So much! Did you climb the tall rock too?"],["semaun","Inda jua tinggi, Nini.","Tidaklah tinggi, Nini.","It is not so tall, Nini."],["nini","Dangar, cu. Kuat atu pemberian. Apa yang kau buat dengannya, atu pilihan mu.","Dengar, cucuku. Kekuatan itu pemberian. Apa yang awak buat dengannya, itulah pilihan awak.","Listen, child. Strength is a gift. What you do with it is your choice."]]}],iA={teks:["Pergerakan asas dikuasai","Basic movement mastered"],stat:{stamina:6,kehormatan:4},warisan:["syair","telur"]},aA={judul:Z5,jam:Q5,mula:eA,letak:tA,langkah:nA,ganjaran:iA},sA=["Kekuatan Sungai","Strength of the River"],rA=9.2,oA=[-308,3,-1.57],cA={sari:[-305,6,-2.4],luntar:[-210,-70,-1.2],idang:[-203,-77,-1.8],nini:[-334,4,1.2]},lA=[{jenis:"cakap",siapa:"sari",teks:["Bercakap dengan Damang Sari di jeti","Talk to Damang Sari at the jetty"],baris:[["sari","Semaun! Hujan malam tadi labat banar. Luntar sama Idang balum balik.","Semaun! Hujan malam tadi sangat lebat. Luntar dan Idang belum balik.","Semaun! It poured last night. Luntar and Idang have not come home."],["sari","Durang tasangkut di beting. Batang kayu jatuh atas parahu durang.","Mereka tersangkut di beting pasir. Sebatang pokok jatuh atas perahu mereka.","They are stranded on the sandbank. A tree fell across their boat."],["semaun","Pakai parahu ku. Tapi aku lapar, bang. Bagi aku mangail dulu.","Kita guna perahu saya. Tetapi saya lapar, bang. Biar saya memancing dahulu.","I will take my boat. But I am hungry, brother. Let me fish first."]]},{jenis:"pancing",n:2,teks:["Pancing ikan di tepi sungai","Catch fish at the river's edge"],petua:["Berdiri di tepi air dan tekan Memancing","Stand at the water's edge and choose Fish"]},{jenis:"naik",teks:["Naik perahumu dekat jeti","Board your boat by the jetty"]},{jenis:"pergi",ke:[-207,-74],r:13,darat:!0,teks:["Dayung ke beting pasir dan naik ke darat","Paddle to the sandbank and go ashore"],petua:["W mendayung, A dan D membelok, S mengundur","W to paddle, A and D to turn, S to back up"],sentuh:["Kayu ria ke atas mendayung, ke tepi membelok","Push the joystick up to paddle, sideways to turn"]},{jenis:"cakap",siapa:"luntar",teks:["Bercakap dengan Luntar","Talk to Luntar"],baris:[["luntar","Semaun! Syukur kau datang. Kaki Idang tasapit di bawah batang atu!","Semaun! Syukur awak datang. Kaki Idang tersepit di bawah batang itu!","Semaun! Thank goodness. Idang's leg is caught under that trunk!"],["luntar","Kami baranam pun inda dapat maangkatnya.","Kami berenam pun tidak dapat mengangkatnya.","Six of us could not lift it."]]},{jenis:"angkat",di:[-203.5,-73.5],teks:["Angkat batang kayu yang tumbang","Lift the fallen tree"],petua:["Tekan E berkali-kali dengan cepat","Press E again and again, quickly"],sentuh:["Tekan butang Angkat berkali-kali dengan cepat","Tap the Lift button again and again, quickly"]},{jenis:"bawa",dari:[-211,-80],ke:"perahu",n:2,teks:["Angkut bekalan ke perahu","Carry the supplies to the boat"]},{jenis:"naik",ikut:["luntar","idang"],teks:["Naik perahu bersama para nelayan","Board the boat with the fishermen"]},{jenis:"pergi",ke:[-308,2],r:9,darat:!0,teks:["Bawa mereka pulang ke kampong","Take them home to the settlement"]},{jenis:"cakap",siapa:"idang",teks:["Bercakap dengan Idang","Talk to Idang"],baris:[["idang","Batang atu kau angkat macam ranting kering saja!","Batang itu awak angkat seperti ranting kering!","You lifted that trunk like a dry twig!"],["idang","Urang tua-tua bakata, kuatmu datang dari ikan yang kau makan.","Orang tua-tua berkata, kekuatan awak datang daripada ikan yang awak makan.","The elders say your strength comes from the fish you eat."],["semaun","Kalau cematu, aku mangail lagi isuk.","Kalau begitu, saya memancing lagi esok.","Then I shall go fishing again tomorrow."]]}],uA={teks:["Kebolehan baharu: Hentaman Semaun (R)","New ability: Semaun's Slam (R)"],stat:{kekuatan:15,pelayaran:8,kehormatan:6},warisan:["ikan"]},hA={judul:sA,jam:rA,mula:oA,letak:cA,langkah:lA,ganjaran:uA},fA=["Kampong yang Musnah","The Broken Settlement"],dA=15.5,pA=[-328,24,0],mA={sari:[-325,30,3.1],tua:[-349,186,1.4],warga1:[-351,189,1.2],warga2:[-348,192,1.8],nini:[-334,4,1.2]},gA=!0,bA=[{jenis:"cakap",siapa:"sari",teks:["Bercakap dengan Damang Sari","Talk to Damang Sari"],baris:[["sari","Semaun, liat asap atu! Kampong Hilir kana sarang!","Semaun, lihat asap itu! Kampong Hilir diserang!","Semaun, see that smoke! Kampong Hilir is under attack!"],["sari","Pakai kayu ani dulu. Ikut jalan di tabing. Lakas!","Guna kayu ini dahulu. Ikut jalan di tebing. Cepat!","Take this staff for now. Follow the path along the bank. Hurry!"]]},{jenis:"pergi",ke:[-326,158],r:7,teks:["Berlari ke Kampong Hilir","Run to Kampong Hilir"]},{jenis:"latih",tangkis:2,elak:1,serang:4,di:[-332,176],teks:["Hadapi penyerang pertama","Face the first raider"],petua:["Tahan K menangkis, L mengelak, J menyerang","Hold K to block, L to dodge, J to strike"],sentuh:["Tahan Tangkis, tekan Elak untuk mengelak dan Serang untuk menyerang","Hold Block, tap Dodge to dodge and Strike to strike"]},{jenis:"lawan",lindung:!0,di:[-338,187],gelombang:[["biasa","biasa"],["biasa","biasa","biasa"],["biasa","biasa","ketua"]],teks:["Lindungi orang kampong","Protect the villagers"],petua:["Dekati penyerang supaya mereka meninggalkan orang kampong","Draw the raiders away from the villagers"]},{jenis:"cakap",siapa:"tua",teks:["Bercakap dengan Tua Kampong","Talk to the village elder"],sebelum:"bayang",baris:[["bayang","Jadi, kau tah Semaun yang durang sabut-sabut atu.","Jadi, awaklah Semaun yang mereka sebut-sebut itu.","So you are the Semaun they all talk about."],["bayang","Kuat. Tapi kampong kamu bapacah-pacah. Lambat laun, semua jadi miliku.","Kuat. Tetapi kampong kamu berpecah-belah. Lambat laun, semuanya menjadi milik saya.","Strong. But your villages are divided. Sooner or later, they will all be mine."],["tua","Atu Panglima Bayang. Ia sudah lama mangintai kami.","Itulah Panglima Bayang. Dia sudah lama mengintai kami.","That is Panglima Bayang. He has watched us for a long time."],["tua","Bekalan kami durang tinggalkan di tapi hutan. Tulung ambilkan.","Bekalan kami mereka tinggalkan di tepi hutan. Tolong ambilkan.","They left our supplies by the forest. Please bring them back."]]},{jenis:"bawa",dari:[-318,206],ke:[-346,187],n:3,teks:["Pulangkan bekalan yang dicuri","Return the stolen supplies"]},{jenis:"cakap",siapa:"tua",teks:["Bercakap dengan Tua Kampong","Talk to the village elder"],baris:[["tua","Parang sama taming ani punya anakku dulu. Sakarang, kau yang punya.","Parang dan perisai ini dahulu milik anak saya. Sekarang, ia milik awak.","This parang and shield were my son's. Now they are yours."],["semaun","Aku jaga baik-baik, Tua. Kampong ani pun aku jaga.","Saya akan menjaganya baik-baik, Tua. Kampong ini juga akan saya jaga.","I will look after them, elder. And I will look after this village."]]}],xA={teks:["Senjata baharu: parang dan perisai kayu","New weapons: parang and wooden shield"],stat:{tempur:18,stamina:8,kehormatan:10},warisan:["bayang","parang"]},vA={judul:fA,jam:dA,mula:pA,letak:mA,bakar:gA,langkah:bA,ganjaran:xA},_A=["Persaudaraan","The Brotherhood"],yA=8.4,MA=[-346,1,-1.57],wA={alak:[-359,0,1.57],sari:[-309,-8,1.2],berbai:[-393,-70,1.2],sinuai:[-380,88,.6],jerambak:"sundar",nini:[-334,4,1.2]},SA=[{jenis:"cakap",siapa:"alak",teks:["Mengadap Awang Alak Betatar di balai","See Awang Alak Betatar in the hall"],baris:[["alak","Semaun. Aku dangar apa yang tajadi di Kampong Hilir.","Semaun. Saya sudah mendengar apa yang berlaku di Kampong Hilir.","Semaun. I have heard what happened at Kampong Hilir."],["alak","Kitani adi-beradi tinggal bajauhan. Satu-satu, senang urang mamacahkan.","Kita adik-beradik tinggal berjauhan. Satu demi satu, mudah orang memecahkan kita.","We brothers live far apart. One by one, we are easily broken."],["alak","Panggil durang ke mari. Sudah masanya kitani duduk sabalai.","Panggil mereka ke mari. Sudah tiba masanya kita duduk bersama di balai.","Call them here. It is time we sat together under one roof."]]},{jenis:"panggil",teks:["Cari saudara-saudaramu dan bawa mereka","Find your brothers and bring them with you"],petua:["Bulatan pada peta menunjukkan tempat mereka","Circles on the map show where they are"],orang:{sari:[["sari","Akhirnya! Sudah lama aku kan bakumpul. Aku ikut.","Akhirnya! Sudah lama saya mahu berkumpul. Saya ikut.","At last! I have long wanted us together. I am coming."]],berbai:[["berbai","Dari bukit ani, aku nampak sungai basar di sabalah sana. Tanahnya bagus.","Dari bukit ini, saya nampak sungai besar di sebelah sana. Tanahnya bagus.","From this hill I can see a great river beyond. Good land."],["semaun","Caritakan di balai, bang. Alak Betatar mamanggil.","Ceritakan di balai, bang. Alak Betatar memanggil.","Tell it in the hall, brother. Alak Betatar is calling us."]],sinuai:[["sinuai","Tunggu dulu. Gasingku balum baranti bapusing!","Tunggu dahulu. Gasing saya belum berhenti berpusing!","Wait. My top has not stopped spinning!"],["semaun","Nanti kitani baadu gasing, Sinuai. Sakarang, ikut aku.","Nanti kita beradu gasing, Sinuai. Sekarang, ikut saya.","We will spin tops another day, Sinuai. Come with me now."]],jerambak:[["jerambak","Kau badayung sampai ka sini? Mesti panting banar.","Awak berdayung sampai ke sini? Mesti penting.","You paddled all this way? It must matter."],["semaun","Panggilan Alak Betatar. Semua saudara kitani.","Panggilan Alak Betatar. Semua saudara kita.","Alak Betatar's call. All of our brothers."]]}},{jenis:"pergi",ke:[-353,0],r:7.5,darat:!0,teks:["Bawa saudara-saudaramu ke balai","Lead your brothers to the hall"]},{jenis:"sidang",teks:["Hadiri majlis","Attend the council"],baris:[["alak","Tarima kasih, saudara-saudaraku. Sudah lama balai ani inda sapanuh ani.","Terima kasih, saudara-saudaraku. Sudah lama balai ini tidak sepenuh ini.","Thank you, my brothers. This hall has not been so full for a long time."],["jerambak","Kampong kitani saling bajauhan. Siapa yang kan manjaga siapa?","Kampong kita saling berjauhan. Siapa yang akan menjaga siapa?","Our villages lie far apart. Who will protect whom?"],["alak","Kekuatan seorang lelaki belum tentu dapat membina sebuah negeri.","Kekuatan seorang lelaki belum tentu dapat membina sebuah negeri.","One man's strength cannot be sure to build a country."],["semaun","Jika kitani bersatu, nada siapa dapat memecahkan kitani.","Jika kita bersatu, tiada siapa dapat memecahkan kita.","If we stand united, no one can break us."],["berbai","Kalau cematu, kitani cari tanah yang baru. Aku tahu ke mana arahnya.","Kalau begitu, kita cari tanah yang baharu. Saya tahu ke mana arahnya.","Then let us find new land. I know which way to look."]]}],TA={teks:["Dunia terbuka: jelajah dengan bebas","Open world unlocked: explore freely"],stat:{kepimpinan:15,kehormatan:10,pelayaran:6},warisan:["saudara","alak"]},EA={judul:_A,jam:yA,mula:MA,letak:wA,langkah:SA,ganjaran:TA},Ea=2600,[dm,pm,AA,RA,CA]=[0,1,2,3,4];function PA(n){const e=new gt,t=(b,g)=>{const p=new Kt(new Float32Array(Ea*g),g).setUsage(vl);return e.setAttribute(b,p),p},[i,a,s]=[t("position",3),t("speed",3),t("life",4)],r={uTime:{value:0},uDay:{value:1},uTall:{value:720}},o=new ig(e,new Ln({uniforms:r,transparent:!0,depthWrite:!1,blending:zf,blendSrc:pl,blendDst:Df,vertexShader:`
      attribute vec3 speed; attribute vec4 life; uniform float uTime; uniform float uTall; varying float vFade; varying float vSeed; varying float vDrop; varying float vKind; varying float vAge;
      void main() {
        vKind = floor(life.w);
        float wet = 1.0 - step(0.5, vKind) * (1.0 - step(3.5, vKind));
        float a = uTime - life.x; float k = a / max(life.y, 0.001);
        if (a < 0.0 || k >= 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 0.0; vFade = 0.0; vSeed = 0.0; vDrop = 0.0; vAge = 0.0; return; }
        vAge = k;
        // The air stops a cloud of fine drops sooner than a big one.
        float slow = (1.0 - exp(-1.6 * a)) / 1.6;
        vec3 p = position + vec3(speed.x * slow, mix(speed.y * a, speed.y * a - 4.9 * a * a, wet), speed.z * slow);
        vDrop = step(life.z, 0.1) * wet;
        vFade = smoothstep(0.0, 0.06, a) * (1.0 - k) * (1.0 - wet * smoothstep(0.1, 0.5, min(position.y, 0.6) - p.y));
        vSeed = fract(life.w);
        vec4 v = viewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * v;
        float grow = vKind == 1.0 ? 1.0 - 0.6 * k : vKind == 4.0 ? 1.0 + 1.1 * a : 1.0 + 2.2 * a * (1.0 - vDrop);
        gl_PointSize = min(life.z * grow * projectionMatrix[1][1] * 0.5 * uTall / max(-v.z, 0.5), wet > 0.5 ? 160.0 : 320.0);
      }`,fragmentShader:`
      uniform float uDay; varying float vFade; varying float vSeed; varying float vDrop; varying float vKind; varying float vAge;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233)) + vSeed * 43.0) * 43758.5453); }
      float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
      void main() {
        float r = length(gl_PointCoord - 0.5) * 2.0;
        if (r > 1.0) discard;
        float torn = mix(smoothstep(0.25, 0.75, noise(gl_PointCoord * 6.0) * 0.6 + noise(gl_PointCoord * 13.0) * 0.4), 1.0, vDrop);
        if (vKind == 4.0) torn = mix(1.0, torn, 0.45);
        float a = vFade * (1.0 - r * r) * torn * mix(0.62, 0.9, vDrop);
        float light = mix(0.32, 1.0, uDay);
        if (vKind == 1.0) {
          // White-hot at the root, orange, then a dull red tongue.
          float hot = (1.0 - vAge) * (1.0 - r * 0.6);
          vec3 fire = mix(vec3(0.75, 0.09, 0.01), mix(vec3(1.0, 0.42, 0.05), vec3(1.0, 0.88, 0.45), smoothstep(0.5, 0.95, hot)), smoothstep(0.12, 0.55, hot));
          gl_FragColor = vec4(fire * a * 1.35, a * 0.35);
        } else {
          vec3 tint = vKind == 2.0 ? mix(vec3(0.05, 0.045, 0.04), vec3(0.3, 0.29, 0.28), vAge) : vec3(0.93, 0.92, 0.87);
          a *= vKind == 0.0 || vKind == 4.0 ? 1.0 : vKind == 2.0 ? 0.9 : 0.45;
          gl_FragColor = vec4(tint * light * a, a);
        }
      }`}));o.frustumCulled=!1,o.renderOrder=3,o.layers.set(1),n.add(o);let[c,l,u,h]=[0,0,0,-1];function f(b,g,p,x,M,v,w,_,S=dm,y=0){i.setXYZ(c,b,g,p),a.setXYZ(c,x,M,v),s.setXYZW(c,u-y,_,w,S+Math.random()*.99),c=(c+1)%Ea,l=Math.min(Ea,l+1),h=Math.max(h,u+_)}const d=b=>(Math.random()*2-1)*b,m=(b,g)=>Math.floor(b*g+Math.random());return{drop:f,blaze(b,g,p,x,M,v,w){const[_,S]=[Math.sin(x),Math.cos(x)],y=()=>{const[E,R]=[d(M/2)*Math.sqrt(v)-M*.12,d(.5)];return[b+_*E+S*R,g+.2+Math.random()*.3,p+S*E-_*R]};for(let E=m(26+60*v,w);E>0;E--)f(...y(),d(.4),1.6+Math.random()*(1.4+2.2*v),d(.4),(.55+Math.random()*.8)*(.6+.6*v),.35+Math.random()*.5,pm);for(let E=m(6+9*v,w);E>0;E--){const[R,k,I]=y();f(R,k+1.2+v,I,.7+d(.4),1.8+Math.random()*1.6,d(.5),.6+Math.random()*.6,2.2+Math.random()*1.8,AA)}for(let E=m(12*v,w);E>0;E--)f(...y(),d(1.4),3+Math.random()*3,d(1.4),.07,.8+Math.random()*.7,pm)},jet(b,g,p,x){const M=.35+Math.hypot(g[0]-b[0],g[2]-b[2])*.042,v=(1-Math.exp(-1.6*M))/1.6;for(let w=m(300,x);w>0;w--){const[_,S,y]=[g[0]+d(.7),g[2]+d(.7),w%4===0];f(...b,(_-b[0])/v,(g[1]+d(.3)-b[1]+4.9*M*M)/M,(S-b[2])/v,y?.06+Math.random()*.035:.24+Math.random()*.16,M*2.4,y?dm:CA,Math.random()*x)}for(let w=m(p?16:0,x);w>0;w--)f(g[0]+d(1.2),g[1]+.3,g[2]+d(1.2),d(.6),1.2+Math.random(),d(.6),.5+Math.random()*.5,1.4+Math.random(),RA);for(let w=m(24,x);w>0;w--)f(g[0]+d(.8),Math.max(.2,g[1]),g[2]+d(.8),d(2),1+Math.random()*1.6,d(2),.05+Math.random()*.2,.5+Math.random()*.3)},burst(b,g,p,x,M=.4){const v=Math.min(1,x/9);for(let w=10+Math.round(50*v);w>0;w--){const[_,S]=[Math.random()*Math.PI*2,.6+Math.random()*(1+3*v)];f(b+d(M),g,p+d(M),Math.cos(_)*S,1.2+Math.random()*(1.5+4.5*v),Math.sin(_)*S,w%3?.03+Math.random()*.05:.25+Math.random()*(.2+.5*v),.7+Math.random()*.7)}},draw(b,g,p){if(u=b,o.visible=b<h,r.uTime.value=b,r.uDay.value=g,r.uTall.value=p,!l)return;const x=(c-l+Ea)%Ea;for(const M of[i,a,s])M.clearUpdateRanges(),M.addUpdateRange(x*M.itemSize,Math.min(l,Ea-x)*M.itemSize),x+l>Ea&&M.addUpdateRange(0,(x+l-Ea)*M.itemSize),M.needsUpdate=!0;l=0}}}const mm=["#8a6d4d","#9b7b55","#7a6148","#a78a60","#83674a","#94785a"],gm=["#9a7f50","#87704a","#a58b5c","#7c6846","#937a52"];function LA(n){const e=new C;n.updateMatrixWorld(!0),n.traverse(t=>{var o;if(!(t instanceof ft))return;const i=t.material,a=cE(i.name);let s=i.color;if((/^(House|Kedai)/.test(t.name)||/^(House|Kedai)/.test(((o=t.parent)==null?void 0:o.name)??""))&&(a==="WallTimber"||a==="Thatch")){t.getWorldPosition(e);const c=Math.abs(Math.round(e.x*3)*73856093^Math.round(e.z*3)*19349663);s=a==="WallTimber"?new ue(mm[c%mm.length]):new ue(gm[(c>>5)%gm.length])}t.material=e1(a,s)})}const bm=90,Sf=130,wd=.24,[D1,Sd]=[320,.7];function kA(n,e,t,i){let a=0;for(const[s,r]of e){const[o,c]=s.split("|").map(Number),l=new C((o+.5)*t,0,(c+.5)*t);for(const{geometry:p}of r)p.translate(-l.x,-l.y,-l.z);const u=ud(r.map(p=>p.geometry),!1);u.computeBoundingSphere();const{color:h}=u.attributes;h.itemSize===4&&u.setAttribute("color",new ua(new Gl(h.array,4),3,0,!0));const f=new Map,d=[[],[]];let m=0;for(const p of r){const x=`${p.material.uuid}|${p.wire}`;f.has(x)||f.set(x,{...p,index:[[],[],[]]});const{index:M}=f.get(x);for(const v of p.geometry.index.array)M[0].push(v+m);if(!p.wire)[p.far??xr(p.geometry,wd),p.farther??xr(p.geometry,Sd)].forEach((v,w)=>{const _=p.glow?M[w+1]:d[w];for(const S of v)_.push(S+m)});else for(const v of p.geometry.index.array)M[1].push(v+m);m+=p.geometry.attributes.position.count,p.geometry.dispose()}const b=new Hl;b.position.copy(l);const g=b.userData.pad=t*.7;[0,Sf-45+g,D1-45+g].forEach((p,x)=>{const M=new Ye,v=(w,_,S=!1,y=!0)=>{if(!w.length)return;const E=vf(u,w);E.boundingSphere=u.boundingSphere;const R=new ft(E,_);R.castShadow=y&&!S,R.receiveShadow=!S,S&&R.layers.set(vo),M.add(R),x||a++};for(const{index:w,material:_,wire:S,shadow:y}of f.values())v(w[x],_,S,y);x&&v(d[x-1],i),b.addLevel(M,p,.05)}),n.add(b)}return a}const zA=(n,e,t)=>`${Math.floor(n/t)}|${Math.floor(e/t)}`,DA=(n,e,t)=>{n.has(e)||n.set(e,[]),n.get(e).push(t)};function IA(n){n.updateMatrixWorld(!0);const e=n.matrixWorld.clone().invert(),t=new Map,i=new Map,a=new C;return n.traverse(s=>{var d;if(!(s instanceof ft)||Array.isArray(s.material))return;const r=s.material;s.getWorldPosition(a);const o=s.geometry.clone().applyMatrix4(e.clone().multiply(s.matrixWorld));o.deleteAttribute("uv");const c=o.attributes.position.count;o.index||o.setIndex(Array.from({length:c},(m,b)=>b));const l=r.color.toArray().map(m=>Math.round(m*65535)),u=new Uint16Array(c*4);for(let m=0;m<c;m++)u.set([...l,65535],m*4);o.setAttribute("color",new Kt(u,4,!0)),i.has(s.geometry)||i.set(s.geometry,[xr(s.geometry,wd),xr(s.geometry,Sd)]);const[h,f]=i.get(s.geometry);DA(t,zA(a.x,a.z,bm),{geometry:o,material:Xp(r),far:h,farther:f,glow:!!r.userData.glow||r.emissive.getHex()>0,wire:/Wire|Power/.test(s.name)||/Wire|Power/.test(((d=s.parent)==null?void 0:d.name)??"")})}),n.clear(),kA(n,t,bm,Xp(e1("Plain",new ue)))}function NA(n){return LA(n),IA(n)}const xm=["#6b4a30","#7d5a3a","#5a4030","#8a6844","#6f5138"].map((n,e)=>({strake:n,band:"#3d2a1c",stripe:e%2?"#8f2f2a":"#a07f4c",wood:"#8a6844",inside:"#7a5a3c",seat:"#94724c",canopy:"#a08a58"}));function FA(n){const t=xm.map((u,h)=>ZE(u,{canopy:h===1?"temuai":"none",engine:"oar",seats:"thwarts",extras:"none",bow:"none"})).map((u,h)=>{const f=pa.moored.filter((m,b)=>b%xm.length===h).map(m=>({...m,m:new ze,placed:!1})),d=[u,vf(u,xr(u,wd)),vf(u,xr(u,Sd))].map(m=>{const b=new fa(m,Ll,f.length);return b.instanceMatrix.setUsage(vl),b.receiveShadow=!0,b.frustumCulled=!1,n.add(b),b});return{boats:f,meshes:d}}),[i,a,s,r]=[new vn,new di(0,0,0,"YXZ"),new C,new C(1,1,1)],[o,c,l]=[new Vl,new ze,new gi(new C,10)];return(u,h,f,d,m)=>{o.setFromProjectionMatrix(c.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse));for(const{boats:b,meshes:g}of t){for(const p of g)p.count=0;for(const p of b){const x=Math.hypot(p.x-h,p.z-f);if(l.center.set(p.x,0,p.z),x>m||!o.intersectsSphere(l))continue;if(!p.placed||x<Sf){const v=p.yaw*Math.PI/180,[w,_]=[Math.sin(v),Math.cos(v)],[S,y]=[u(p.x+w*3,p.z+_*3),u(p.x-w*3,p.z-_*3)],E=u(p.x+_*.7,p.z-w*.7)-u(p.x-_*.7,p.z+w*.7);a.set(-Math.atan2(S-y,6),v,Math.atan2(E,1.4)*.5),p.m.compose(s.set(p.x,(S+y)/2+.12,p.z),i.setFromEuler(a),r),p.placed=!0}const M=g[x<Sf*.6?0:x<D1*.6?1:2];M.setMatrixAt(M.count++,p.m)}for(const p of g)p.instanceMatrix.needsUpdate=!0}}}const _o=[{id:"syair",jenis:"legenda",nama:["Syair Awang Semaun","Syair Awang Semaun"],teks:["Epik puisi Brunei tentang asal-usul negeri dan para pengasasnya. Ia diwarisi melalui lisan dan tulisan, dan mempunyai lebih daripada satu versi.","Brunei's epic poem about the country's origins and its founders. It came down through speech and writing, and exists in more than one version."]},{id:"telur",jenis:"legenda",nama:["Telur dari Kayangan","The Egg from Kayangan"],teks:["Dalam sesetengah versi, bapa para pengasas turun dari Kayangan ke Ulu Limbang di dalam sebiji telur.","In some versions, the founders' father came down from the heavens to Ulu Limbang inside an egg."]},{id:"ikan",jenis:"legenda",nama:["Kekuatan Semaun","Semaun's Strength"],teks:["Cerita rakyat mengaitkan kekuatan luar biasa Awang Semaun dengan ikan yang dimakannya. Penyelamatan nelayan dalam permainan ini direka.","Folk stories link Awang Semaun's extraordinary strength with the fish he ate. The rescue of the fishermen was invented for this game."]},{id:"saudara",jenis:"legenda",nama:["Empat Belas Bersaudara","The Fourteen Brothers"],teks:["Tradisi menyebut empat belas pengasas yang bersaudara, tinggal di tempat yang berlainan sebelum bersatu. Senarai nama berbeza antara sumber.","Tradition speaks of fourteen founders, brothers and kin, who lived apart before uniting. The list of names differs between sources."]},{id:"alak",jenis:"legenda",nama:["Awang Alak Betatar","Awang Alak Betatar"],teks:["Menurut tradisi Brunei, beliau menjadi raja pertama dan kemudian dikenali sebagai Sultan Muhammad Shah. Dialog beliau di sini rekaan.","In Brunei tradition he became the first ruler, later known as Sultan Muhammad Shah. His dialogue here is invented."]},{id:"bayang",jenis:"rekaan",nama:["Panglima Bayang","Panglima Bayang"],teks:["Watak rekaan sepenuhnya. Dia dicipta supaya tiada tokoh sejarah dijadikan penjahat.","A wholly invented character, created so that no historical figure is made the villain."]},{id:"parang",jenis:"sejarah",nama:["Parang dan perisai","Parang and shield"],teks:["Parang ialah alat kerja harian di Borneo: membuka jalan, menebang dan mempertahankan diri. Perisai kayu digunakan oleh banyak masyarakat di pulau ini.","The parang is an everyday tool in Borneo, for clearing paths, cutting wood and defence. Many of the island's peoples used wooden shields."]},{id:"gasing",jenis:"sejarah",nama:["Gasing","Gasing (spinning top)"],teks:["Permainan tradisi yang masih dimainkan di Brunei. Legenda Batu Gasing Awang Semaun akan muncul dalam Bab II.","A traditional game still played in Brunei. The legend of Awang Semaun's stone top will come in Chapter II."]},{id:"gong",jenis:"sejarah",nama:["Gong dan gulingtangan","Gong and gulingtangan"],teks:["Gulingtangan ialah barisan gong kecil yang dimainkan bersama gong besar dan gendang dalam majlis-majlis di Brunei.","The gulingtangan is a row of small gongs, played with large gongs and drums at ceremonies in Brunei."]},{id:"tempayan",jenis:"sejarah",nama:["Tempayan","Tempayan (jar)"],teks:["Tempayan besar, banyak daripadanya dari China, menjadi barang dagangan dan harta keluarga di Borneo.","Large jars, many of them from China, were trade goods and family treasures in Borneo."]},{id:"sumpit",jenis:"sejarah",nama:["Sumpit","Sumpit (blowpipe)"],teks:["Alat memburu dari kayu keras yang ditebuk, digunakan oleh masyarakat di pedalaman Borneo.","A hunting weapon of bored hardwood, used by peoples of Borneo's interior."]},{id:"gubang",jenis:"sejarah",nama:["Gubang","Gubang (dugout)"],teks:["Perahu yang dikorek daripada sebatang kayu. Dalam Bab II, Semaun akan membina gubangnya sendiri.","A boat hollowed from a single trunk. In Chapter II, Semaun will build one of his own."]}],us=[aA,hA,vA,EA],dh=1/120,We=n=>document.getElementById(n),Ua=(n,e,t)=>Math.max(e,Math.min(t,n)),Rn=n=>Math.atan2(Math.sin(n),Math.cos(n)),xt=(n,e)=>n+Math.random()*(e-n),at=(n,e,t,i)=>Math.hypot(n-t,e-i),Tf={kekuatan:["Kekuatan","Strength"],stamina:["Stamina","Stamina"],tempur:["Tempur","Combat"],pelayaran:["Pelayaran","Navigation"],kehormatan:["Kehormatan","Honour"],kepimpinan:["Kepimpinan","Leadership"]},I1="awang-semaun:v1",Td=()=>({misi:0,stat:{kekuatan:25,stamina:30,tempur:10,pelayaran:15,kehormatan:20,kepimpinan:5},warisan:[],lumba:0}),Ql=n=>{try{return localStorage.getItem(n)}catch{return null}},yo=(n,e)=>{try{localStorage.setItem(n,e)}catch{}};function UA(){var n;try{const e=JSON.parse(Ql(I1)??"null");if(!e||typeof e.misi!="number")return null;const t=Td();for(const i of Object.keys(t.stat))Number.isFinite((n=e.stat)==null?void 0:n[i])&&(t.stat[i]=Ua(e.stat[i],0,100));return{misi:Ua(Math.floor(e.misi),0,us.length),stat:t.stat,warisan:Array.isArray(e.warisan)?e.warisan.filter(i=>_o.some(a=>a.id===i)):[],lumba:Number(e.lumba)||0}}catch{return null}}let Je=Td();const Yo=()=>yo(I1,JSON.stringify(Je));let Zn=Ql("awang-semaun:bahasa")==="en"?"en":"ms";const Pe=n=>n[Zn==="en"?1:0],N1=We("app"),{renderer:F1,scene:an,camera:Ot,update:U1,wake:Ef,resize:O1,render:OA,compile:BA,setGraphics:B1,isLight:G1,setHour:eu,setHull:GA,invalidateShadows:HA}=L5(N1),VA=$5(an),WA=t5(an),Go=PA(an),jA=FA(an),qA=u5(an),H1=MT(),tu=H1.map((n,e)=>OT(e)),V1=H1.findIndex(n=>n.name==="Kampong Sundar"),W1=Gg(),XA=[...W1.colliders,{x:Pi.x,z:Pi.z,r:Pi.r*.93}],KA=[...W1.walls,{x1:Bt.x+2.4,z1:Bt.z0-14,x2:Bt.x+2.4,z2:Bt.z1+14,r:1}],_t={},Ed=(n,e)=>{const t=new qe;e(t),n.trunk.add(t.mesh(Vn))};function bi(n,e,t,i,a,s=1){const r=xs(t,i,{seed:a});return r.root.scale.setScalar(s),r.root.visible=!1,an.add(r.root),_t[n]={id:n,nama:e,p:r,x:0,z:0,y:0,yaw:0,ada:!1,jalan:0,laku:"diam"}}bi("nini",["Nini","Nini"],"woman","#6b4a3a",1,.93);bi("alak",["Awang Alak Betatar","Awang Alak Betatar"],"pahlawan","#c49a3a",2,1.04);bi("sari",["Damang Sari","Damang Sari"],"pahlawan","#2f6a5a",1);bi("berbai",["Patih Berbai","Patih Berbai"],"pahlawan","#5a4a86",0);bi("jerambak",["Awang Jerambak","Awang Jerambak"],"pahlawan","#8a4a2a",2);bi("sinuai",["Awang Sinuai","Awang Sinuai"],"pahlawan","#4a6a2f",1,.97);bi("luntar",["Luntar","Luntar"],"man","#4d6a78",0);bi("idang",["Idang","Idang"],"man","#8a7238",2);bi("tua",["Tua Kampong","Village Elder"],"man","#5a5040",1,.95);bi("warga1",["",""],"woman","#8f4a3a",2);bi("warga2",["",""],"woman","#3f6a6f",0);const JA=bi("bayang",["Panglima Bayang","Panglima Bayang"],"pahlawan","#17161a",1,1.1);Ed(JA.p,n=>{n.tube([[0,.46,-.1],[0,.1,-.2],[0,-.42,-.26]],[[.16,.03],[.24,.025],[.3,.02]],"#22181c",8).lathe([0,.45,0],[[.17,0],[.1,.09]],"#22181c",14)});const YA=n=>n==="semaun"?"Awang Semaun":n===""?"":Pe(_t[n].nama);function vr(n,e){const t=_t[n];if(e==="sundar"){const i=tu[V1];e=[i.hi[0]+Math.sin(i.yaw)*9,i.hi[1]+Math.cos(i.yaw)*9,i.yaw+Math.PI]}Object.assign(t,{x:e[0],z:e[1],yaw:e[2],ada:!0,laku:"diam",terkapit:!1,y:kn(e[0],e[1],9)??pt}),t.p.fight("biasa",0),t.p.stride(null)}const j1=[];var Am;{let n=function(a,s){const r=xs(s%2?"woman":"man",e[s%e.length],{seed:s});an.add(r.root),j1.push({p:r,jalan:[...a],ke:1,x:a[0][0],z:a[0][1],y:pt,yaw:0,jauh:s})};const e=["#8f4a3a","#46615c","#8a7238","#5a4668","#a0683c","#4d5f7a","#74814a"];[[[-326,-20],[-326,12],[-343,11]],[[-347,18],[-343,6],[-318,2],[-304,1]],[[-326,44],[-326,6]],[[-367,-13],[-347,-10],[-338,-16]],[[-368,14],[-345,12],[-324,22]]].forEach((a,s)=>n(a,s));const i=LT();for(let a=0;a<10;a++){const s=i[a%2].buildings,r=(Am=s[a*7%Math.max(1,s.length)])==null?void 0:Am.path.slice(1);r&&r.length>1&&n(r,a+5)}}const Ft=xs("pahlawan","#274060",{seed:0});Ft.root.scale.setScalar(1.1);Ed(Ft,n=>{n.tube([[-.13,.44,.06],[-.02,.27,.125],[.12,.08,.12]],[[.035,.012],[.04,.012],[.035,.012]],"#b3452c",7);for(let e=0;e<9;e++)n.ball([Math.sin((e/8-.5)*2.4)*.1,.41-Math.cos((e/8-.5)*2.4)*.045,.1+Math.cos((e/8-.5)*2.4)*.02],.014,e%2?"#e8c35a":"#1f5f63",[1,1,1],6);n.tube([[-.07,.86,-.04],[-.1,1,-.09],[-.09,1.12,-.17]],[[.006,.012],[.006,.026],[.002,.004]],"#15171a",6)});an.add(Ft.root);const nu=n=>{const e=new qe;n(e);const t=e.mesh(Vn);return t.visible=!1,t},q1=nu(n=>n.rod([0,-.5,-.45],[0,-.5,.75],.025,.03,"#7a5434",8)),X1=nu(n=>{n.rod([0,-.5,-.06],[0,-.5,.12],.02,.022,"#4a2e1a",8),n.tube([[0,-.5,.12],[0,-.505,.4],[0,-.52,.62],[0,-.5,.74]],[[.007,.028],[.007,.038],[.006,.048],[.003,.01]],"#b9c1c4",7)});Ft.right.add(q1,X1);const Ad=nu(n=>{n.tube([[-.22,.62,.3],[-.22,.2,.36],[-.22,-.28,.3]],[[.05,.02],[.2,.03],[.05,.02]],"#6b4427",10),n.tube([[-.22,.5,.33],[-.22,.2,.392],[-.22,-.16,.33]],[[.02,.01],[.06,.012],[.02,.01]],"#c48a3a",8)});Ad.position.set(.44,0,0);Ft.trunk.add(Ad);const K1=nu(n=>n.pad([0,.52,-.2],[.5,.36,.34],.1,"#b39a68").rod([-.12,.7,-.2],[.12,.7,-.2],.03,.03,"#5a4426",6));Ft.trunk.add(K1);const P={x:-329,y:pt,z:-26,vy:0,udara:!1,yaw:0,jauh:0,nyawa:100,tenaga:100,pukul:0,kena:0,elak:0,elakArah:0,sudah:!0,kombo:0,tangkis:0,hentam:0,panjat:null},Rr=()=>70+Je.stat.stamina,J1=Di.plank.shape,_r=[-294.8,-10,0],nt=uS([_r[0],0,_r[1]],0,J1),$A=b1({hull:"plank",deck:"boards",bow:"foredeck",seats:"thwarts",canopy:"none",engine:"oar",extras:"none",name:"",paint:{strake:"#6b4a30",band:"#3d2a1c",stripe:"#b3452c",wood:"#7d5a3a",bottom:"#2f2018",inside:"#7a5638",seat:"#8f6b45"}}),Ya=new Ye,Cr=xs("pahlawan","#274060",{sit:!0,seed:0});Cr.root.position.set(...kE("plank"));const Af=(()=>{const n=new qe;return n.rod([0,.75,.2],[0,-.55,.42],.022,.024,"#7a5434",7).tube([[0,-.5,.41],[0,-.75,.45],[0,-1.05,.5]],[[.03,.02],[.1,.014],[.03,.01]],"#8f6b45",8),n.mesh(Vn)})();Cr.trunk.add(Af);Cr.root.visible=!1;const Ho=["#4d6a78","#8a7238"].map((n,e)=>{const t=xs("man",n,{sit:!0,seed:e*2});return t.root.position.set(...LE[e+1]),t.root.visible=!1,t}),Rd=[0,1].map(n=>{const e=new qe;e.pad([0,.12,0],[.5,.36,.45],.1,"#b39a68");const t=e.mesh(Vn);return t.position.set(n?.28:-.28,0,1.9),t.visible=!1,t});Ya.add($A.root,Cr.root,...Ho.map(n=>n.root),...Rd);an.add(Ya);let Lt=!1,ph=0,qs=0;const $o=()=>{const n=bn(nt.q,[0,0,1]);return Math.atan2(n[0],n[2])};function Cd(n,e,t){nt.pos=[n,El(n,e,Xt).height,e],nt.vel=[0,0,0],nt.omega=[0,0,0],nt.q=[0,Math.sin(t/2),0,Math.cos(t/2)]}function Y1(){const[n,,e]=nt.pos;for(const t of tu)if(at(n,e,...t.lo)<8)return[t.hi[0],t.hi[1],t.yaw];for(let t=1.5;t<12.5;t+=.6)for(let i=0;i<20;i++){const[a,s]=[n+Math.sin(i*.314)*t,e+Math.cos(i*.314)*t];if((Ko(a,s)||po(a,s)>.3)&&!Yl(a,s,Zt(a,s)))return[a,s,Math.atan2(a-n,s-e)]}return null}let Xt=0,iu=!1,as=7,Zo=7,Qn=0,hs=0,Li=!1;const mn=I5(N1,{yaw:1.57,pitch:.24,distance:5},{minDistance:2.6,maxDistance:24,minPitch:-.3,maxPitch:1.3});let ao=0;const da=new Set,Mo={x:0,y:0},ma=()=>!iu||!!Cn||!!mi||!We("panel").hidden;addEventListener("keydown",n=>{if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.target.tagName!=="BUTTON"&&n.preventDefault(),n.repeat)return;if(da.add(n.code),mi){["Space","Enter","Escape"].includes(n.code)&&(mi.i=99);return}if(Cn){["Space","Enter","KeyE"].includes(n.code)&&(n.preventDefault(),Z1());return}if(n.code==="Escape"&&!We("panel").hidden)return or();if(ma())return;if(n.code==="KeyM")return ra("peta");if(n.code==="KeyC")return ra("watak");if(n.code==="KeyB")return ra("warisan");So=Dl();const e=So.find(t=>t.kod===n.code||n.code==="Enter"&&t.kod==="KeyE");if(e)return e.buat();n.code==="Space"&&eb(),n.code==="KeyJ"&&tb(),n.code==="KeyL"&&nb(),n.code==="KeyR"&&ib(),n.code==="KeyK"&&(P.tangkis=Xt)});addEventListener("keyup",n=>da.delete(n.code));addEventListener("blur",()=>da.clear());{const n=We("kayu"),e=n.firstElementChild;let t=-1;const i=s=>{const r=n.getBoundingClientRect();let[o,c]=[(s.clientX-r.left)/r.width*2-1,(s.clientY-r.top)/r.height*2-1];const l=Math.hypot(o,c);l>1&&(o/=l,c/=l),Object.assign(Mo,{x:Math.abs(o)<.12?0:o,y:Math.abs(c)<.12?0:-c}),e.style.translate=`${o*38}px ${c*38}px`},a=s=>{s.pointerId===t&&(t=-1,Mo.x=Mo.y=0,e.style.translate="")};n.addEventListener("pointerdown",s=>{t=s.pointerId,n.setPointerCapture(s.pointerId),i(s)}),n.addEventListener("pointermove",s=>{s.pointerId===t&&i(s)}),n.addEventListener("pointerup",a),n.addEventListener("pointercancel",a);for(const s of document.querySelectorAll("#sentuh button")){const r=s.dataset.kod;s.addEventListener("pointerdown",o=>{var c,l;if(o.preventDefault(),s.setPointerCapture(o.pointerId),!ma()){if(r==="ShiftLeft"||r==="KeyK"){da.add(r),r==="KeyK"&&(P.tangkis=Xt);return}(l=(c={Space:eb,KeyJ:tb,KeyL:nb,KeyR:ib})[r])==null||l.call(c)}});for(const o of["pointerup","pointercancel"])s.addEventListener(o,()=>da.delete(r))}}document.addEventListener("gesturestart",n=>n.preventDefault());const $a=(...n)=>n.some(e=>da.has(e)),au=()=>ma()||et||sn?{maju:0,sisi:0,laju:!1}:{maju:Ua(+$a("KeyW","ArrowUp")-+$a("KeyS","ArrowDown")+Mo.y,-1,1),sisi:Ua(+$a("KeyD","ArrowRight")-+$a("KeyA","ArrowLeft")+Mo.x,-1,1),laju:$a("ShiftLeft","ShiftRight")};let Cn=null,vm=0;function rr(n,e){Cn={baris:n,i:0,lepas:e},da.clear(),$1()}function $1(){if(We("dialog").hidden=!Cn,!Cn)return;const[n,e,t,i]=Cn.baris[Cn.i];We("dialog").querySelector("h3").textContent=YA(n);const[a,s]=We("dialog").querySelectorAll("p");a.textContent=e,s.textContent=Zn==="en"?i:t,s.hidden=Zn==="ms"&&t===e,We("dialog").querySelector("button").textContent=Pe(["Terus","Continue"]);const r=_t[n];r!=null&&r.ada&&!Lt&&r.laku!=="duduk"&&(P.yaw=Math.atan2(r.x-P.x,r.z-P.z),r.yaw=Rn(P.yaw+Math.PI)),_s()}function Z1(){if(!Cn||performance.now()-vm<180)return;if(vm=performance.now(),++Cn.i<Cn.baris.length)return $1();const{lepas:n}=Cn;Cn=null,We("dialog").hidden=!0,n==null||n()}We("dialog").addEventListener("click",Z1);let Q1=0;function _n(n,e=2.8){We("kata").textContent=typeof n=="string"?n:Pe(n),We("kata").style.opacity="1",Q1=performance.now()+e*1e3}const bt=(n,e="",t="")=>{const i=document.createElement(n);return i.textContent=e,t&&(i.className=t),i},Ra=(n,e,t="")=>{const i=bt("button",n,t);return i.type="button",i.addEventListener("click",e),i};let Rf=null;function or(){We("panel").hidden=!0;const n=Rf;Rf=null,n==null||n()}We("tutup").addEventListener("click",or);const mh={watak:["Watak","Character"],warisan:["Warisan","Heritage"],peta:["Peta","Map"],tetapan:["Tetapan","Settings"]},ZA={legenda:["Legenda","Folklore"],sejarah:["Budaya dan sejarah","Culture and history"],rekaan:["Rekaan permainan","Game fiction"]};let Js=["auto","low","medium","high"].find(n=>n===Ql("awang-semaun:grafik"))??"auto",Ys=Ql("awang-semaun:senyap")==="1";function ra(n){da.clear();const e=We("panel-isi"),t=bt("nav");for(const i of Object.keys(mh)){const a=Ra(Pe(mh[i]),()=>ra(i),i===n?"kini":"lembut");i===n&&a.setAttribute("aria-current","page"),t.append(a)}if(e.replaceChildren(t,bt("h2",Pe(mh[n]))),n==="watak"){for(const i of Object.keys(Tf)){const a=bt("div","","stat"),s=bt("i"),r=bt("b");r.style.width=`${Je.stat[i]}%`,s.append(r),a.append(bt("span",Pe(Tf[i])),s,bt("span",`${Je.stat[i]}`)),e.append(a)}e.append(bt("h3",Pe(["Kelengkapan","Equipment"])),bt("p",Pe(Je.misi>2?["Parang dan perisai kayu","Parang and wooden shield"]:["Tongkat kayu","Wooden staff"])+(Je.misi>1?`. ${Pe(["Hentaman Semaun (R)","Semaun's Slam (R)"])}`:"")))}else if(n==="warisan"){e.append(bt("p",Pe([`${Je.warisan.length} daripada ${_o.length} ditemui. Lima peninggalan tersembunyi di dunia ini.`,`${Je.warisan.length} of ${_o.length} found. Five keepsakes are hidden in the world.`])));for(const i of _o){const a=bt("article","",Je.warisan.includes(i.id)?"":"kunci");Je.warisan.includes(i.id)?a.append(bt("span",Pe(ZA[i.jenis]),`tanda ${i.jenis}`),bt("h3",Pe(i.nama)),bt("p",Pe(i.teks))):a.append(bt("h3","?"),bt("p",Pe(["Belum ditemui","Not found yet"]))),e.append(a)}}else if(n==="peta"){const i=document.createElement("canvas");[i.width,i.height]=[1e3,1e3],lb(i,-205,25,285,!0),e.append(i,bt("p",Pe(["Kuning ialah tujuan. Peta ini direka untuk permainan, bukan peta Brunei sebenar.","Yellow marks your goal. This map was made for the game; it is not a map of the real Brunei."]),"nota"))}else{const i=bt("div","","baris"),a={auto:["automatik","automatic"],low:["rendah","low"],medium:["sederhana","medium"],high:["tinggi","high"]};if(i.append(Ra(Zn==="ms"?"Bahasa: Melayu":"Language: English",()=>{Zn=Zn==="ms"?"en":"ms",yo("awang-semaun:bahasa",Zn),Nl(),ra("tetapan")},"lembut"),Ra(`${Pe(["Grafik","Graphics"])}: ${Pe(a[Js])}`,()=>{const s=["auto","low","medium","high"];Js=s[(s.indexOf(Js)+1)%4],yo("awang-semaun:grafik",Js),B1(Js),ra("tetapan")},"lembut"),Ra(`${Pe(["Bunyi","Sound"])}: ${Pe(Ys?["tutup","off"]:["buka","on"])}`,()=>{Ys=!Ys,yo("awang-semaun:senyap",Ys?"1":"0"),x1(Ys),ra("tetapan")},"lembut"),Ra(Pe(["Ulang misi ini","Restart this mission"]),()=>{or(),Li?ru():ss(Je.misi)},"lembut")),e.append(i,bt("h3",Pe(["Kawalan","Controls"])),bt("p",Pe(["WASD bergerak, Shift berlari, Space melompat, E bertindak. J menyerang, tahan K menangkis, L mengelak, R hentaman. M peta, C watak, B warisan.","WASD move, Shift run, Space jump, E act. J strike, hold K to block, L dodge, R slam. M map, C character, B heritage."]))),Li){e.append(bt("h3",Pe(["Main semula misi","Replay a mission"])));const s=bt("div","","baris");us.forEach((r,o)=>s.append(Ra(`${o+1}. ${Pe(r.judul)}`,()=>{or(),ss(o)},"lembut"))),e.append(s)}else{e.append(bt("h3",Pe(["Pilih misi","Choose a mission"])));const s=bt("div","","baris");us.slice(0,Je.misi+1).forEach((r,o)=>s.append(Ra(`${o+1}. ${Pe(r.judul)}`,()=>{or(),ss(o)},"lembut"))),e.append(s)}}We("panel").hidden=!1,We("panel").scrollTop=0}We("b-menu").addEventListener("click",()=>{ma()||ra("watak")});function QA(n){if(Je.warisan.includes(n))return;Je.warisan.push(n),Yo();const e=_o.find(t=>t.id===n);_n(`${Pe(["Warisan","Heritage"])}: ${Pe(e.nama)}`,3.4),Ar()}const ui=[];let Fn=null,ki={tangkis:0,elak:0,serang:0};const Mn=()=>ui.filter(n=>n.fasa!=="tewas");function Pd(n,e=!1,t=!1,i=!1,a,s){const r=a??xs("man",e?"#5a2420":["#3c3a44","#3a3228","#2f3a36"][ui.length%3],{seed:ui.length});if(!a){r.root.scale.setScalar(e?1.12:1),Ed(r,u=>u.lathe([0,.62,0],[[.1,0],[.108,.05],[.1,.1]],"#1d1a1c",14,!0,[1,1,1.12]));const l=new qe;l.rod([0,-.5,-.12],[0,-.52,.7],.022,e?.05:.038,"#4a3524",7),r.right.add(l.mesh(Vn)),an.add(r.root)}const o=i?330:e?190:t?999:62,c={p:r,x:n[0],z:n[1],y:kn(n[0],n[1],9)??pt,vy:0,udara:!1,yaw:0,jauh:0,nyawa:o,penuh:o,fasa:"dekat",t:0,lama:xt(.4,1.2),ketua:e,sisi:ui.length%2?1:-1,latih:t,kawan:i,tolak:0,arah:0,nama:s};return ui.push(c),c}function Ld(){for(const n of ui.splice(0))n.kawan?n.p.fight("biasa",0):an.remove(n.p.root)}const fs=(n,e,t,i,a=1)=>{for(let s=0;s<i;s++)Go.drop(n+xt(-.4,.4)*a,e+.1,t+xt(-.4,.4)*a,xt(-2,2)*a,xt(.4,1.8),xt(-2,2)*a,xt(.25,.6),xt(.5,1.1),2)},ds=()=>Mn().length>0;function eb(){Lt||P.udara||P.panjat||et||sn||P.tenaga<8||(P.udara=!0,P.vy=5.9,P.tenaga-=8,_s())}function tb(){if(Lt||P.pukul>.06||P.kena>0||P.elak>0||P.panjat||et||hi||sn||P.tenaga<6)return;P.kombo=Xt-_m<.75?(P.kombo+1)%3:0,_m=Xt,P.pukul=.38,P.sudah=!1,P.tenaga-=6;const n=Mn().filter(e=>at(e.x,e.z,P.x,P.z)<4).sort((e,t)=>at(e.x,e.z,P.x,P.z)-at(t.x,t.z,P.x,P.z))[0];n&&(P.yaw=Math.atan2(n.x-P.x,n.z-P.z)),_s()}let _m=-9;function nb(){if(Lt||P.elak>0||P.udara||P.panjat||et||sn||P.tenaga<14)return;const n=au();P.elakArah=Math.hypot(n.maju,n.sisi)>.2?mn.state.yaw+Math.atan2(-n.sisi,n.maju):P.yaw+Math.PI,P.elak=.34,P.tenaga-=14,P.pukul=0,P.kena=0,_s(),fs(P.x,P.y,P.z,5),Mn().some(e=>(e.fasa==="angkat"||e.fasa==="serang")&&at(e.x,e.z,P.x,P.z)<4)&&ki.elak++}const ns=new ft(new Hi(1,.05,6,48).rotateX(Math.PI/2),new Hn({color:16765562,transparent:!0,opacity:0,depthWrite:!1}));ns.visible=!1;an.add(ns);let so=9;function ib(){if(!(Je.misi<2&&!Li||Lt||P.udara||P.panjat||hi||et||sn)){if(P.hentam>0)return _n([`Hentaman sedia dalam ${Math.ceil(P.hentam)} saat`,`Slam ready in ${Math.ceil(P.hentam)} s`],1.2);P.hentam=9,Qn=1,so=0,ns.position.set(P.x,P.y+.15,P.z),y1(),fs(P.x,P.y,P.z,34,2.4);for(const n of Mn())at(n.x,n.z,P.x,P.z)<5&&kd(n,22,Math.atan2(n.x-P.x,n.z-P.z),9)}}function kd(n,e,t,i=3.4){n.fasa!=="tewas"&&(n.nyawa-=e,n.arah=t,n.tolak=i,n.latih&&e<90&&(n.nyawa=Math.max(1,n.nyawa)),ki.serang++,_d(),fs(n.x,n.y+.9,n.z,4),Qn=Math.max(Qn,.22),!((n.ketua||n.kawan)&&n.nyawa>0&&(n.fasa==="angkat"||n.fasa==="serang"))&&(n.latih&&n.nyawa>0&&(ki.serang>4||n.fasa==="angkat"||n.fasa==="serang")||Object.assign(n,n.nyawa<=0?{fasa:"tewas",t:0,lama:2.4}:{fasa:"kena",t:0,lama:n.ketua||n.kawan?.3:.45})))}function e4(n,e){n.t+=e,jg(n,e)&&fs(n.x,n.y,n.z,3);const t=(l,u)=>ui.some(h=>h!==n&&h.fasa!=="tewas"&&at(h.x,h.z,l,u)<.75&&at(h.x,h.z,l,u)<at(h.x,h.z,n.x,n.z))||at(P.x,P.z,l,u)<.8;n.tolak>.1&&(sr(n,Math.sin(n.arah)*n.tolak*e,Math.cos(n.arah)*n.tolak*e),n.tolak*=Math.exp(-e*6));const i=at(P.x,P.z,n.x,n.z),a=Fn&&i>7.5,[s,r]=a?[Fn.x,Fn.z]:[P.x,P.z],o=Math.atan2(s-n.x,r-n.z);let c=0;if(n.fasa==="tewas")n.p.fight("tewas",Math.min(1,n.t*2.2)),n.t>n.lama&&!n.kawan&&(fs(n.x,n.y+.4,n.z,14),an.remove(n.p.root),ui.splice(ui.indexOf(n),1));else if(n.fasa==="kena")n.p.fight("kena",n.t/n.lama),n.t>n.lama&&Object.assign(n,{fasa:"rehat",t:0,lama:xt(.2,.6)});else if(n.yaw=Rn(n.yaw+Rn(o-n.yaw)*Math.min(1,e*9)),n.fasa==="dekat"||n.fasa==="rehat"){const l=at(s,r,n.x,n.z),u=Mn().filter(m=>m!==n&&(m.fasa==="angkat"||m.fasa==="serang")).length<(n.ketua?3:2),h=a?2.2:u&&n.fasa==="dekat"?1.35:3.1;Math.abs(l-h)>.25&&(c=l>h?n.ketua?3:2.7:-1.4);const f=!a&&l<4?n.sisi*.8:0,d=sr(n,(Math.sin(o)*c+Math.cos(o)*f)*e,(Math.cos(o)*c-Math.sin(o)*f)*e,t);n.jauh+=d*Math.sign(c||1),d>.004?n.p.stride(n.jauh):n.p.fight("sedia",0),a&&l<2.8&&Fn&&(Fn.nyawa-=e*2.4),n.fasa==="rehat"&&n.t>n.lama?Object.assign(n,{fasa:"dekat",t:0,lama:xt(.3,1.1)}):n.fasa==="dekat"&&!a&&i<1.9&&u&&n.t>n.lama&&Object.assign(n,{fasa:"angkat",t:0,lama:n.latih?.85:n.ketua?.52:.62})}else if(n.fasa==="angkat")n.p.fight("angkat",Math.min(1,n.t/n.lama)),n.t>n.lama&&(Object.assign(n,{fasa:"serang",t:0,lama:.32}),_s(),n.arah=n.yaw,n.tolak=2.6);else{if(n.p.fight("serang",n.t/n.lama),n.t>n.lama*.45&&n.t-e<=n.lama*.45){const l=Math.abs(Rn(n.yaw+Math.PI-P.yaw))<1.4;if(i<2.1&&P.elak<=0&&P.y<n.y+.8)if($a("KeyK")&&l&&P.tenaga>2){const u=Xt-P.tangkis<.32;P.tenaga=Math.max(0,P.tenaga-(u?2:11)),ki.tangkis++,e5(),Qn=.2,u&&(Object.assign(n,{fasa:"kena",t:0,lama:1.15}),_n(["Tangkisan tepat!","Perfect block!"],.9))}else{const u=n.latih?4:n.kawan?11:n.ketua?17:10;P.nyawa=Math.max(0,P.nyawa-u*(Je.misi>2?.85:1)),P.kena=.3,P.pukul=0,Qn=.6,_d(),ab=Xt}}n.fasa==="serang"&&n.t>n.lama&&Object.assign(n,{fasa:"rehat",t:0,lama:xt(.7,1.6)*(n.ketua?.7:1)})}n.p.root.position.set(n.x,n.y,n.z),n.p.root.rotation.set(0,n.yaw,0)}let ab=-9,et=null,Qo=0;const sb=()=>!Lt&&!P.udara&&[0,1,2,3,4,5,6,7].some(n=>{const[e,t]=[P.x+Math.sin(n*.785)*4,P.z+Math.cos(n*.785)*4];return kn(e,t,P.y)===null&&!(e<-300&&!Ko(e,t))});function t4(){et={fasa:"tunggu",t:xt(1.2,3.2),zon:xt(.25,.72),jarum:0};for(let n=0;n<16;n++){const e=P.yaw+(n%2?1:-1)*n*.2;if(kn(P.x+Math.sin(e)*4,P.z+Math.cos(e)*4,P.y)===null){P.yaw=Rn(e);break}}yd()}function n4(){if(!et)return;if(et.fasa==="tunggu")return et=null,_n(["Terlalu awal!","Too early!"],1.4);if(et.fasa==="makan")return Object.assign(et,{fasa:"tarik",t:0}),_s();const n=Math.abs(et.jarum-et.zon)<.13;if(et=null,!n)return _n(["Ikan terlepas!","It got away!"],1.6);Qo++,Ar(),P.nyawa=Math.min(100,P.nyawa+30),P.tenaga=Rr(),_n(["Dapat! Ikan memulihkan tenagamu","Got one! Fish restores your strength"])}function i4(n){const e=We("pancing");if(e.hidden=!et,!et)return;et.t+=et.fasa==="tarik"?n:-n;const[t,i]=[e.firstElementChild,e.lastElementChild];i.hidden=et.fasa!=="tarik",et.fasa==="tunggu"?(t.textContent=Pe(["Tunggu ikan makan umpan…","Wait for a bite…"]),et.t<=0&&(Object.assign(et,{fasa:"makan",t:1.4}),yd())):et.fasa==="makan"?(t.textContent=Pe(["Ikan makan umpan! Sentap!","A bite! Pull!"]),et.t<=0&&(et=null,_n(["Ikan sudah lari","It swam off"],1.4))):(t.textContent=Pe(["Tarik bila jarum di kawasan hijau","Reel in when the needle is in the green"]),et.jarum=.5-.5*Math.cos(et.t*2.4),i.children[0].style.cssText=`left:${(et.zon-.13)*100}%;width:26%`,i.children[1].style.left=`${et.jarum*98}%`,et.t>9&&(et=null,_n(["Ikan terlepas","It got away"],1.4)))}let sn=null;const zd=(()=>{const n=new qe;n.tube([[-3.4,0,0],[0,.1,.1],[3.6,0,0]],[.5,.46,.36],"#5f4731",12);for(let t=0;t<6;t++)n.rod([-2+t,.2,0],[-2.2+t,.8+t%3*.3,(t%2?1:-1)*.7],.08,.03,"#5f4731",6);const e=new Ye;return e.add(n.mesh(Vn)),e.visible=!1,an.add(e),e})();let is=0,hi=!1,cr=0;const Dd=[0,1,2].map(()=>{const n=new qe;n.pad([0,.2,0],[.55,.4,.42],.1,"#b39a68").rod([-.1,.42,0],[.1,.42,0],.03,.03,"#5a4426",6);const e=new Ye;return e.add(n.mesh(Vn)),e.visible=!1,an.add(e),e}),oa=rT.map(n=>{const e=c5();return e.position.set(n.x,Zt(n.x,n.z)+n.y,n.z),e.visible=!1,an.add(e),e});let Qt=null,Za=0,Cf=0;const zi=()=>(Qt==null?void 0:Qt.langkah[hs])??null;function ss(n){Je.misi=Math.max(Je.misi,n),Li=!1,Qt=us[n],er=n,rb();for(const a of Object.values(_t))a.ada=!1;for(const[a,s]of Object.entries(Qt.letak))vr(a,s);const[e,t,i]=Qt.mula;Object.assign(P,{x:e,z:t,y:kn(e,t,9)??pt,yaw:i}),Object.assign(mn.state,{yaw:i,pitch:.24,distance:5}),Cd(..._r),Zo=Qt.jam,n===1&&(_t.idang.terkapit=!0,zd.visible=!0,is=0),Yo(),We("tajuk-misi").firstElementChild.textContent=`${Pe(["Misi","Mission"])} ${n+1}`,We("tajuk-misi").lastElementChild.textContent=Pe(Qt.judul),We("tajuk-misi").classList.add("nampak"),setTimeout(()=>We("tajuk-misi").classList.remove("nampak"),3600),Ia(),Id(0)}let er=0;function rb(){Ld(),Fn=null,et=null,sn=null,hi=!1,cr=0,Qo=0,Za=0,Wt=null,wo=!1,Object.assign(P,{udara:!1,vy:0,panjat:null,pukul:0,kena:0,elak:0,nyawa:100,tenaga:Rr()}),Lt&&cb(!1);for(const n of[...Dd,...oa,zd])n.visible=!1;for(const n of Rd)n.visible=!1;for(const n of Ho)n.root.visible=!1}function Id(n){hs=n,Cf=Xt;const e=zi();if(!e)return s4();if(ki={tangkis:0,elak:0,serang:0},cr=0,e.jenis==="kumpul"&&oa.forEach(t=>{t.visible=!0}),e.jenis==="pancing"&&(Qo=0),e.jenis==="bawa"&&Dd.forEach((t,i)=>{t.visible=i<e.n;const[a,s]=[e.dari[0]+(i-1)*.8,e.dari[1]+i%2*.5];t.position.set(a,kn(a,s,9)??0,s)}),e.jenis==="latih"&&Pd(e.di,!1,!0),e.jenis==="lawan"&&(Za=0,Fn=e.lindung?{nyawa:100,x:_t.tua.x+1.5,z:_t.tua.z+2}:null,wo=!1),e.jenis==="cakap"&&e.sebelum){const t=()=>{if(zi()!==e)return;if(Cn||!We("panel").hidden){setTimeout(t,400);return}const a=_t[e.sebelum];P.yaw=Math.atan2(a.x-P.x,a.z-P.z),Object.assign(mn.state,{yaw:P.yaw+.5,pitch:.12,distance:4}),Ia(),rr(e.baris.slice(0,2),()=>{a.ada=!1,fs(a.x,a.y+.5,a.z,30,1.6),_1()})};{const a=[[6,0],[0,-6],[-6,0],[0,6],[4,4],[-4,-4]].map(([s,r])=>[P.x+s,P.z+r]).find(([s,r])=>kn(s,r,9)!==null&&!Yl(s,r,Zt(s,r)))??[P.x+2,P.z];vr(e.sebelum,[a[0],a[1],0])}const i=_t[e.sebelum];i.yaw=Math.atan2(P.x-i.x,P.z-i.z),setTimeout(t,900)}e.petua&&setTimeout(()=>{zi()===e&&_n(matchMedia("(pointer:coarse)").matches&&e.sentuh||e.petua,5.5)},1300)}const wi=()=>{kl(.8),Id(hs+1)};function su(){if(Wt)return[ps[Wt.i]];const n=zi();if(!n)return[];const e=()=>[nt.pos[0],nt.pos[2]],t=i=>{const a=_t[i];return Lt&&i==="jerambak"?[tu[V1].lo]:!Lt&&a.x>-290&&a.x>Pi.x+25&&P.x<-290?[e()]:[[a.x,a.z]]};switch(n.jenis){case"pergi":return[n.ke];case"cakap":return[[_t[n.siapa].x,_t[n.siapa].z]];case"kumpul":return oa.filter(i=>i.visible).map(i=>[i.position.x,i.position.z]).sort((i,a)=>at(...i,P.x,P.z)-at(...a,P.x,P.z));case"pancing":return sb()?[]:[[-301.5,-5]];case"naik":return Lt?[]:[e()];case"angkat":return[n.di];case"bawa":return[hi?n.ke==="perahu"?e():n.ke:n.dari];case"latih":case"lawan":return Mn().length?Mn().map(i=>[i.x,i.z]):[n.di];case"panggil":return Object.keys(n.orang).filter(i=>_t[i].laku!=="ikut").flatMap(t).sort((i,a)=>at(...i,P.x,P.z)-at(...a,P.x,P.z));case"sidang":return[[ln.x,ln.z]]}}let wo=!1;function a4(){if(ma())return;if(P.nyawa<=0||Fn&&Fn.nyawa<=0)return ob();const n=zi();if(!n)return;const[e,t]=Lt?[nt.pos[0],nt.pos[2]]:[P.x,P.z];switch(n.jenis){case"pergi":at(...n.ke,e,t)<n.r&&(!n.darat||!Lt)&&wi();break;case"kumpul":for(const i of oa)i.visible&&Math.hypot(i.position.x-P.x,i.position.y-P.y,i.position.z-P.z)<1.5&&(i.visible=!1,v1(),_n([`Bakul ${oa.filter(a=>!a.visible).length} daripada 5`,`Basket ${oa.filter(a=>!a.visible).length} of 5`],1.6));oa.every(i=>!i.visible)&&wi();break;case"pancing":Qo>=n.n&&wi();break;case"naik":Lt&&wi();break;case"latih":if(ki.tangkis>=n.tangkis&&ki.elak>=n.elak&&ki.serang>=n.serang){for(const i of Mn())i.nyawa=1,kd(i,99,P.yaw);wi()}break;case"lawan":if(!Mn().length&&!wo){const i=n.gelombang[Za];if(!i){Fn=null,wi();break}wo=!0;const[a,s]=[n,Cf];setTimeout(()=>{zi()!==a||Cf!==s||(i.forEach((r,o)=>Pd([n.di[0]+11+o%2*2,n.di[1]-5+o*5],r==="ketua")),Za++,wo=!1,kl(),Ia(),_n([`Gelombang ${Za} daripada ${n.gelombang.length}`,`Wave ${Za} of ${n.gelombang.length}`],2))},Za?1800:500)}break;case"panggil":Object.keys(n.orang).every(i=>_t[i].laku==="ikut")&&wi();break;case"sidang":{const i=[["alak",-3.6,0],["berbai",-1.6,-2.9],["sinuai",1,-2.9],["jerambak",-1.6,2.9],["sari",1,2.9]];for(const[a,s,r]of i)vr(a,[ln.x+s,ln.z+r,0]),_t[a].yaw=Math.atan2(-s-.4,-r),_t[a].laku="duduk";Object.assign(P,{x:ln.x+3.2,z:ln.z,y:pt+.32,yaw:-Math.PI/2}),Object.assign(mn.state,{yaw:-Math.PI/2+.4,pitch:.2,distance:4.4}),zl(),rr(n.baris,wi);break}}}function ob(){const n=zi(),e=Fn;if(Ld(),P.nyawa=100,P.tenaga=Rr(),P.kena=0,lr)return lr=!1,_n(["Damang Sari menang kali ini. Cuba lagi!","Damang Sari wins this one. Try again!"],3);rr([["semaun",e&&e.nyawa<=0?"Aku mesti lakas manulung durang. Sakali lagi!":"Balum lagi. Aku mesti bangun.",e&&e.nyawa<=0?"Saya mesti cepat menolong mereka. Sekali lagi!":"Belum lagi. Saya mesti bangun.",e&&e.nyawa<=0?"I must reach them faster. Once more!":"Not yet. I must get up."]],()=>{n&&Id(hs)})}function s4(){const n=Qt,e=er===Je.misi;if(e){for(const r of Object.keys(n.ganjaran.stat))Je.stat[r]=Math.min(100,Je.stat[r]+n.ganjaran.stat[r]);Je.misi=er+1}for(const r of n.ganjaran.warisan)Je.warisan.includes(r)||Je.warisan.push(r);Yo(),Qt=null,Ar(),zl();const t=er===us.length-1,i=er+1,a=We("panel-isi");if(a.replaceChildren(bt("p",Pe(["Misi selesai","Mission complete"]),"kecil"),bt("h2",Pe(n.judul)),bt("p",Pe(n.ganjaran.teks))),e){const r=bt("div","","naik");for(const o of Object.keys(n.ganjaran.stat))r.append(bt("span",`${Pe(Tf[o])} +${n.ganjaran.stat[o]}`));a.append(r)}t&&a.append(bt("h3",Pe(["Tamat Bab I: Kebangkitan","End of Chapter I: The Awakening"])),bt("p",Pe(["Saudara-saudara sudah bersatu, dan Panglima Bayang masih mengintai. Bab II, Pahlawan Temburong, akan menyusul.","The brothers stand together, and Panglima Bayang is still watching. Chapter II, The Warrior of Temburong, comes next."])));const s=bt("div","","baris");s.append(Ra(Pe(t?["Jelajah dengan bebas","Explore freely"]:["Misi seterusnya","Next mission"]),or)),a.append(s),Rf=()=>t?ru():ss(i),We("panel").hidden=!1}function ru(){Li=!0,Qt=null,rb();for(const e of Object.values(_t))e.ada=!1;const n={nini:[-334,4,1.2],alak:[-359,0,1.57],sari:[-309,-8,1.2],berbai:[-393,-70,1.2],sinuai:[-380,88,.6],jerambak:"sundar",luntar:[-303,9,1.6],idang:[-304,12,1.4],tua:[-349,186,1.4],warga1:[-351,189,1.2]};for(const[e,t]of Object.entries(n))vr(e,t);Object.assign(P,{x:-338,z:-4,y:pt,yaw:1.57}),Object.assign(mn.state,{yaw:1.57,pitch:.24,distance:5}),Cd(..._r),Zo=16.4,_n(["Dunia terbuka","Open world"],3)}const ps=[[-262,-40],[-238,-110],[-178,-112],[-168,-46],[-215,-28],[-282,8]];let Wt=null,lr=!1;const ym={nini:[["nini","Jangan lupa makan, cu. Ikan banyak di tapi sungai.","Jangan lupa makan, cucuku. Ikan banyak di tepi sungai.","Do not forget to eat, child. There are plenty of fish by the river."]],alak:[["alak","Kuat atu di tangan. Bijak atu di hati. Nagari mamarlukan kaduanya.","Kekuatan di tangan. Kebijaksanaan di hati. Negeri memerlukan kedua-duanya.","Strength is in the hand, wisdom in the heart. A country needs both."]],berbai:[["berbai","Nanti kitani mudik ka sungai basar atu. Aku yakin.","Nanti kita mudik ke sungai besar itu. Saya yakin.","One day we will go up that great river. I am sure of it."]],sinuai:[["sinuai","Gasing yang baik inda batariak. Ia bapusing dalam diam.","Gasing yang baik tidak menjerit. Ia berpusing dalam diam.","A good top does not shout. It spins in silence."]],jerambak:[["jerambak","Ombak di laut lain dari sungai. Balajar mambaca angin dulu.","Ombak di laut berbeza dari sungai. Belajar membaca angin dahulu.","The sea is not the river. Learn to read the wind first."]],sari:[["sari","Kau kuat, tapi lakas kah? Mari kitani cuba.","Awak kuat, tetapi pantaskah? Mari kita cuba.","You are strong, but are you quick? Let us find out."]],tua:[["tua","Kampong ani mula bangun balik. Karana kau, Semaun.","Kampong ini mula bangun semula. Kerana awak, Semaun.","The village is rising again. Because of you, Semaun."]],luntar:[["luntar","Kalau lapar, mangail saja di sini.","Kalau lapar, memancing sahaja di sini.","If you are hungry, just fish from here."]],idang:[["idang","Kakiku sudah baik. Tarima kasih lagi.","Kaki saya sudah baik. Terima kasih lagi.","My leg has healed. Thank you again."]]};function r4(){const n=_t.sari;n.ada=!1,n.p.root.visible=!0,lr=!0;const e=Pd([n.x,n.z],!1,!1,!0,n.p,"Damang Sari");e.y=n.y,P.nyawa=100,Ia(),_n(["Latihan bermula!","The bout begins!"],2)}let So=[],Pf="";const o4=Jl.find(n=>n.panjat);function Mm(){zi(),Lt=!0,hi=!1,er===1&&Qt&&(hs===7||hs===8)&&["luntar","idang"].forEach((n,e)=>{_t[n].ada=!1,Ho[e].root.visible=!0}),ao=$o(),Object.assign(mn.state,{yaw:0,pitch:.3,distance:11})}function cb(n=!0){const e=n?Y1():null;if(!(n&&!e)){if(Lt=!1,e){Object.assign(P,{x:e[0],z:e[1],y:kn(e[0],e[1],9)??1,yaw:e[2],udara:!1,vy:0}),Object.assign(mn.state,{yaw:e[2],pitch:.24,distance:5}),Ho[0].root.visible&&(vr("luntar",[e[0]-1.6,e[1]+1.6,1]),vr("idang",[e[0]-1.8,e[1]-1.5,1]));for(const[t,i]of Object.values(_t).filter(a=>a.laku==="ikut").entries())Object.assign(i,{x:e[0]+Math.sin(e[2])*.8*(t%2),z:e[1]+(t-1)*.5,y:P.y})}for(const t of Ho)t.root.visible=!1}}function Dl(){const n=(c,l)=>({nama:c,kod:"KeyE",huruf:"E",buat:l});if(ma()||P.panjat)return[];const e=zi();if(et)return[n(et.fasa==="tunggu"?["Angkat joran","Lift the line"]:et.fasa==="makan"?["Sentap!","Pull!"]:["Tarik!","Reel in!"],n4)];if(sn)return[n(["Angkat!","Lift!"],()=>{sn.k+=.085+Je.stat.kekuatan*8e-4,kl(.5),Qn=.12})];if(Lt)return!Wt&&Uo(nt)<3.5&&Y1()?[n(["Naik ke darat","Go ashore"],()=>cb())]:[];if(ds())return[];if(hi&&(e==null?void 0:e.jenis)==="bawa"){const[c,l]=e.ke==="perahu"?[nt.pos[0],nt.pos[2]]:e.ke;return at(c,l,P.x,P.z)>(e.ke==="perahu"?12.5:2.6)?[]:[n(["Letak bekalan","Put it down"],()=>{hi=!1,e.ke==="perahu"&&(Rd[cr%2].visible=!0),cr++,kl(.6),cr>=e.n&&wi()})]}if((e==null?void 0:e.jenis)==="bawa"){const c=Dd.find(l=>l.visible&&at(l.position.x,l.position.z,P.x,P.z)<1.9);if(c)return[n(["Pikul bekalan","Carry the supplies"],()=>{c.visible=!1,hi=!0,_s()})]}if((e==null?void 0:e.jenis)==="angkat"&&at(...e.di,P.x,P.z)<4.6)return[n(["Angkat batang kayu","Lift the tree"],()=>{sn={k:.05},P.yaw=Math.atan2(e.di[0]-P.x,e.di[1]-P.z)})];const t=Object.values(_t).filter(c=>c.ada&&c.nama[0]&&!c.terkapit&&at(c.x,c.z,P.x,P.z)<2.9&&Math.abs(c.y-P.y)<2).sort((c,l)=>+(l.id===(e==null?void 0:e.siapa))-+(c.id===(e==null?void 0:e.siapa))||at(c.x,c.z,P.x,P.z)-at(l.x,l.z,P.x,P.z))[0];if(t){const c=l=>n([`Bercakap dengan ${t.nama[0]}`,`Talk to ${t.nama[1]}`],l);if((e==null?void 0:e.jenis)==="cakap"&&e.siapa===t.id&&!(e.sebelum&&_t[e.sebelum].ada))return[c(()=>rr(e.sebelum?e.baris.slice(2):e.baris,wi))];if((e==null?void 0:e.jenis)==="panggil"&&e.orang[t.id]&&t.laku!=="ikut")return[c(()=>rr(e.orang[t.id],()=>{t.laku="ikut",Ar(),_n([`${t.nama[0]} mengikutmu`,`${t.nama[1]} joins you`])}))];if(t.laku!=="ikut"&&ym[t.id])return[c(()=>rr(ym[t.id])),...Li&&t.id==="sari"?[{nama:["Latihan tempur","Sparring bout"],kod:"KeyF",huruf:"F",buat:r4},{nama:["Lumba perahu","Boat race"],kod:"KeyG",huruf:"G",buat:()=>{Cd(-287,-12,2.4),Mm(),Wt={i:0,t:0},Ia(),_n(["Kayuh melalui enam gelung!","Paddle through the six rings!"],3)}}]:[]]}const i=ls.find(c=>!Je.warisan.includes(c.id)&&at(c.x,c.z,P.x,P.z)<2.4);if(i)return[n(["Lihat peninggalan","Examine"],()=>QA(i.id))];const a=o4;if(!P.udara&&Math.abs(P.x-a.x)<a.w/2&&P.z>a.z+a.d/2-.1&&P.z<a.z+a.d/2+2.2&&P.y<Zt(a.x,a.z)+1.5)return[n(["Panjat","Climb"],()=>{P.panjat={t:0,dari:[P.x,P.y,a.z+a.d/2+.45],ke:[P.x,Zt(a.x,a.z)+a.h,a.z+a.d/2-.9]},P.yaw=Math.PI})];const s=at(nt.pos[0],nt.pos[2],P.x,P.z)<12.5,r={nama:["Memancing","Fish"],kod:"KeyF",huruf:"F",buat:t4},o=sb();return(e==null?void 0:e.jenis)==="pancing"&&o?[{...r,kod:"KeyE",huruf:"E"}]:[...s?[n(["Naik perahu","Board the boat"],Mm)]:[],...o&&!P.udara?[r]:[]]}function lb(n,e,t,i,a){const s=n.getContext("2d"),r=n.width,o=r/(2*i),[c,l]=[b=>(b-e+i)*o,b=>(b-t+i)*o],u=(b,g,p,x)=>{s.fillStyle=x,s.beginPath(),s.arc(c(b),l(g),p,0,7),s.fill()};s.fillStyle="#2c4a2a",s.fillRect(0,0,r,r),u(...Ai,(fd+14)*o,"#1d5660"),s.fillStyle="#4b6b36",s.fillRect(c(-560),l(Bt.z0-14),(Bt.x+560)*o,(Bt.z1-Bt.z0+28)*o);for(const b of[[-399,-76,34],[-398,112,40]])u(b[0],b[1],b[2]*o,"#5d7c3e");for(const b of ka)u(b.x,b.z,b.r*o,"#4b6b36");u(Pi.x,Pi.z,Pi.r*o,"#cdb786"),s.strokeStyle="#cbb27a",s.lineCap="round";for(const b of dd)s.lineWidth=b.r*2*o,s.beginPath(),s.moveTo(c(b.a[0]),l(b.a[1])),s.lineTo(c(b.b[0]),l(b.b[1])),s.stroke();s.fillStyle="#8a6238";for(const b of[...Xo,ln])s.fillRect(c(b.x-b.w/2),l(b.z-b.d/2),b.w*o,b.d*o);for(const b of pa.instances){const g=Jo(b.model,b.x,b.z,b.yaw);Math.abs(g.x-e)>i*1.2||Math.abs(g.z-t)>i*1.2||(s.save(),s.translate(c(g.x),l(g.z)),s.rotate(-b.yaw*Math.PI/180),s.fillStyle=pd.has(b.model)?"#e2c88f":"#a57b48",s.fillRect(-g.hx*o,-g.hz*o,g.hx*2*o,g.hz*2*o),s.restore())}const h=a?1.5:2;Lt||u(nt.pos[0],nt.pos[2],5*h,"#ffffff");for(const b of Mn())u(b.x,b.z,5*h,"#e0482f");const[f,d,m]=Lt?[nt.pos[0],nt.pos[2],$o()]:[P.x,P.z,P.yaw];for(const[b,g]of(iu?su():[]).entries()){let[p,x]=[g[0]-f,g[1]-d];const M=Math.hypot(p,x);if(!a&&M>i*.84){if(b>3)continue;p*=i*.84/M,x*=i*.84/M}u(f+p,d+x,8*h,"#1c120b"),u(f+p,d+x,6*h,"#f0b63a")}if(a){s.font="700 25px Mukta, sans-serif",s.textAlign="center",s.lineJoin="round",s.lineWidth=6,s.strokeStyle="#1c120b";for(const[b,g,p]of[[Pe(["Kampong Semaun","Semaun's settlement"]),-345,46],["Kampong Hilir",-345,226],["Kampong Garang",0,-175],["Kampong Sundar",-130,112],[Pe(["Beting pasir","Sandbank"]),-207,-98],[Pe(["Bukit Pandang","Lookout hill"]),-412,-112]]){s.fillStyle="#fff";const x=Ua(c(g),130,r-130);s.strokeText(b,x,l(p)),s.fillText(b,x,l(p))}}s.save(),s.translate(c(f),l(d)),s.rotate(-m+Math.PI),s.scale(h,h),s.fillStyle="#fff",s.strokeStyle="#1c120b",s.lineWidth=2,s.beginPath(),s.moveTo(0,-10),s.lineTo(7,8),s.lineTo(0,4),s.lineTo(-7,8),s.closePath(),s.fill(),s.stroke(),s.restore()}We("peta-kecil").addEventListener("click",()=>{ma()||ra("peta")});let mi=null;const tr=(()=>{const n=new Ye;return n.add(new ft(new Fa(1.1,26,20).scale(1,1.35,1),new Hn({color:16773314})),new ft(new Fa(1.9,22,16).scale(1,1.3,1),new Hn({color:16762970,transparent:!0,opacity:.22,depthWrite:!1}))),n.visible=!1,an.add(n),n})(),c4=[{b:"Sebelum berdirinya sebuah kesultanan, sebelum terbinanya sebuah negeri, di bumi Borneo yang diselubungi rimba, lahirlah sebuah legenda.",e:"Before there was a sultanate, before a country was built, in the forest-clad land of Borneo, a legend was born.",lama:7.5,gelap:1,mula:()=>{_1(),setTimeout(Ia,1500)}},{b:"Dari Kayangan, turunlah sebiji telur ke hulu sungai. Daripadanya bermula keturunan para saudara.",e:"From the heavens an egg came down to the head of the river. From it began the line of the brothers.",lama:8,gelap:0,mula:()=>{tr.visible=!0,zl()},kam:n=>{const e=34-30.6*(1-(1-n)**2);tr.position.set(-318,e,5),tr.rotation.y=n*3,Ot.position.set(-300-n*3,4.2+n*1.2,21-n*5),Ot.lookAt(-319,e*.72+1,4),Math.random()<.5&&Go.drop(-318+xt(-1,1),e+1,5+xt(-1,1),xt(-.3,.3),xt(.5,2),xt(-.3,.3),.35,1.2,1)}},{b:"Empat belas saudara. Satu cita-cita. Satu negeri.",e:"Fourteen brothers. One dream. One country.",lama:4.6,gelap:1,mula:()=>{tr.visible=!1,Ia()}},{b:"Dalam kalangan mereka, terdapat seorang pahlawan yang kekuatannya menjadi sebutan, keberaniannya menjadi ingatan, dan kesetiaannya menjadi warisan.",e:"Among them was a warrior whose strength became renown, whose courage became memory, and whose loyalty became a legacy.",lama:8.5,gelap:0,kam:n=>{const e=n*n*(3-2*n);Ot.position.set(-215-100*e,62-55.5*e,-62+50*e),Ot.lookAt(-330-2*e,6-2.2*e,-26)}},{b:"Dialah Awang Semaun.",e:"He is Awang Semaun.",lama:3.8,gelap:0,kam:n=>{Ot.position.set(-326.2+.5*n,4.1,-23.2-.6*n),Ot.lookAt(-329.5,3.75,-26)},mula:()=>Ia()},{b:"AWANG SEMAUN",e:"",lama:5,gelap:.35,tajuk:!0,mula:()=>zl(),kam:n=>{Ot.position.set(-322+4*n,6+2*n,-16+3*n),Ot.lookAt(-332,5,-22)}}];function l4(n){mi={a:c4,i:-1,t:0,lepas:n},We("sinema").hidden=!1,document.body.classList.add("menonton"),as=Zo=6.6,eu(as),ub()}function ub(){var a;const n=mi;n.i++,n.t=0,tr.visible=!1;const e=n.a[n.i];if(!e)return mi=null,tr.visible=!1,We("sinema").hidden=!0,document.body.classList.remove("menonton"),n.lepas();We("sinema").style.setProperty("--gelap",`${e.gelap}`),We("sinema").classList.toggle("tajuk",!!e.tajuk);const[t,i]=We("sinema").querySelectorAll("p");t.textContent=e.b,i.textContent=e.tajuk?`RISE OF BRUNEI
Courage. Loyalty. Legacy.`:Zn==="en"?e.e:"",We("langkau").textContent=Pe(["Langkau","Skip"]),(a=e.mula)==null||a.call(e)}We("langkau").addEventListener("click",()=>{mi&&(mi.i=99)});const Il=new ft(new Wo(.45,.45,70,12,1,!0),new Hn({color:16761402,transparent:!0,opacity:.3,depthWrite:!1,side:on}));Il.renderOrder=1;an.add(Il);const To=new ft(new Hi(5.5,.22,8,40),new Hn({color:16758062}));To.visible=!1;an.add(To);const[Jn,hb]=[new C,new C];let Xc=0,wm=0;function u4(n){for(const a of["pukul","kena","elak","hentam"])P[a]=Math.max(0,P[a]-n);jg(P,n)&&(fs(P.x,P.y,P.z,4),im()),Xt-ab>5&&!ds()&&(P.nyawa=Math.min(100,P.nyawa+n*9));const e=ds(),t=au(),i=e&&$a("KeyK")&&!ma();if(P.panjat){const a=P.panjat;a.t=Math.min(1,a.t+n/2.6);const[s,r]=[Math.min(1,a.t/.82),Math.max(0,(a.t-.82)/.18)];Object.assign(P,{x:a.dari[0],y:a.dari[1]+(a.ke[1]-a.dari[1])*s,z:a.dari[2]+(a.ke[2]-a.dari[2])*r,udara:!1,vy:0}),Ft.stride(a.t*5),Ft.wave(a.t*2.4),a.t>=1&&(P.panjat=null)}else if(et)Ft.stride(null),Ft.hold(0,et.fasa==="tarik"?.8:.1);else if(sn)sn.k=Math.max(0,sn.k-n*.17),is=sn.k,Ft.stride(null),Ft.fight("angkat",Math.min(1,sn.k*1.1)),sn.k>=1&&(sn=null,_t.idang.terkapit=!1,_t.idang.x-=1.6,_t.idang.z-=2.4,Ft.fight("biasa",0),y1(),Qn=.8,is=2,wi());else if(P.elak>0)P.jauh+=sr(P,Math.sin(P.elakArah)*9.5*n,Math.cos(P.elakArah)*9.5*n),Ft.stride(P.jauh,1);else{const a=Math.min(1,Math.hypot(t.maju,t.sisi));let s=0;const r=t.laju&&P.tenaga>1&&!hi&&!i;if(a>.05&&P.pukul<.12&&P.kena<=0){const o=mn.state.yaw+Math.atan2(-t.sisi,t.maju);i||(P.yaw=Rn(P.yaw+Rn(o-P.yaw)*Math.min(1,n*13)));const c=(i?1.5:hi?2.7:r?7:3.7)*a;s=sr(P,Math.sin(o)*c*n,Math.cos(o)*c*n,(l,u)=>Object.values(_t).some(h=>h.ada&&h.laku!=="ikut"&&at(h.x,h.z,l,u)<.62&&at(h.x,h.z,l,u)<at(h.x,h.z,P.x,P.z))),P.jauh+=s,r&&s>0&&(P.tenaga=Math.max(0,P.tenaga-n*9)),s>0&&!P.udara&&P.jauh-wm>(r?1.5:.95)&&(wm=P.jauh,im())}if(!(r&&s>0)&&!i&&P.pukul<=0&&(P.tenaga=Math.min(Rr(),P.tenaga+n*19)),P.kena>0)Ft.fight("kena",1-P.kena/.3);else if(P.pukul>0){const o=1-P.pukul/.38;if(Ft.fight("serang",o),!P.sudah&&o>.4){P.sudah=!0,sr(P,Math.sin(P.yaw)*.35,Math.cos(P.yaw)*.35);const c=(Je.misi>2?21:14)*(1+Je.stat.kekuatan/160)*(P.kombo===2?1.6:1);for(const l of Mn())at(l.x,l.z,P.x,P.z)<2.25&&Math.abs(l.y-P.y)<1.4&&Math.abs(Rn(Math.atan2(l.x-P.x,l.z-P.z)-P.yaw))<1.05&&kd(l,c,P.yaw,P.kombo===2?6:3.2)}}else if(i){const o=Mn().sort((c,l)=>at(c.x,c.z,P.x,P.z)-at(l.x,l.z,P.x,P.z))[0];o&&(P.yaw=Rn(P.yaw+Rn(Math.atan2(o.x-P.x,o.z-P.z)-P.yaw)*Math.min(1,n*14))),Ft.fight("tangkis",0)}else s>5e-4||P.udara?(Ft.fight("biasa",0),Ft.stride(P.udara?.42:P.jauh,t.laju?.85:0)):e?Ft.fight("sedia",0):(Ft.fight("biasa",0),Ft.stride(null))}i&&Mn()[0]&&P.tenaga<=0&&da.delete("KeyK"),q1.visible=e&&Je.misi<=2&&!Li,X1.visible=(Je.misi>2||Li)&&(e||!hi)&&!et&&!P.panjat,Ad.visible=(Je.misi>2||Li)&&e,K1.visible=hi}function h4(n){const e=au();if(Lt){ph+=(-e.sisi-ph)*Math.min(1,n*6);const t=e.laju&&P.tenaga>2&&e.maju>0;P.tenaga=Ua(P.tenaga+(t?-11:12)*n,0,Rr());const i={throttle:e.maju,steer:ph,power:(t?.62:.42)*(1+Je.stat.pelayaran/220)};for(Xc=Math.min(Xc+n,.07);Xc>=dh;){Xc-=dh,hS(nt,dh,Xt,i,(r,o,c)=>El(r,o,c,Ef,.6));const s=Uo(nt);gS(nt,XA)+vS(nt,KA)&&s>2.4&&Qn<.1&&(Qn=.35,_d()),LS(nt)}Math.abs(e.sisi)>.1&&(nt.omega[1]+=(-e.sisi*.7-nt.omega[1])*Math.min(1,n*2.4));const a=qs;if(qs+=n*(e.maju||e.sisi?t?6.4:4.6:.6),(e.maju||e.sisi)&&Math.floor(qs/6.28)>Math.floor(a/6.28)&&yd(),Cr.hold(.75*Math.sin(qs)*(e.maju||e.sisi?1:.1),.5+.5*Math.cos(qs)),Af.rotation.set(.5*Math.sin(qs)*(e.maju||e.sisi?1:.1),0,.32),Af.position.set(-.34,.12,.12),aS(Ef,nt.pos[0],nt.pos[2],Uo(nt),Xt),Object.assign(P,{x:nt.pos[0],z:nt.pos[2]}),Wt&&(Wt.t+=n,at(...ps[Wt.i],nt.pos[0],nt.pos[2])<6.5&&(v1(),Wt.i++,Wt.i>=ps.length))){const s=Wt.t;Wt=null;const r=!Je.lumba||s<Je.lumba;r&&(Je.lumba=Math.round(s*10)/10,Je.stat.pelayaran<85&&(Je.stat.pelayaran+=2),Yo()),Ar(),_n([`${s.toFixed(1)} saat${r?", rekod baharu!":`. Rekod: ${Je.lumba}`}`,`${s.toFixed(1)} s${r?", a new record!":`. Record: ${Je.lumba}`}`],5)}}else{const t=El(nt.pos[0],nt.pos[2],Xt);nt.vel=[0,0,0],nt.pos[1]=t.height*.8+.1;const i=$o();nt.q=[0,Math.sin(i/2),0,Math.cos(i/2)]}}function f4(n){const[e,t]=[P.x,P.z],i=G1()?70:130;let a=0;for(const s of Object.values(_t))if(!ui.some(r=>r.p===s.p)){if(s.laku==="ikut"){a++,s.ada=!Lt;const r=at(s.x,s.z,e,t);r>26&&Object.assign(s,{x:e-Math.sin(P.yaw)*2,z:t-Math.cos(P.yaw)*2});const o={x:s.x,y:s.y,z:s.z,udara:!1};if(r>1.7+a*.85){s.yaw=Rn(s.yaw+Rn(Math.atan2(e-s.x,t-s.z)-s.yaw)*Math.min(1,n*8));const c=Math.min(7.2,1.6+r*.9);s.jalan+=sr(o,Math.sin(s.yaw)*c*n,Math.cos(s.yaw)*c*n),s.p.stride(s.jalan,c>5?.8:0)}else s.p.stride(null);Object.assign(s,{x:o.x,z:o.z,y:kn(o.x,o.z,o.y+.6)??s.y})}s.p.root.visible=s.ada&&at(s.x,s.z,e,t)<i&&!(s.laku==="ikut"&&at(s.x,s.z,Ot.position.x,Ot.position.z)<1.8),s.p.root.visible&&(Qt!=null&&Qt.bakar&&["tua","warga1","warga2"].includes(s.id)&&Mn().length&&s.p.wave(Xt+s.x),s.p.root.position.set(s.x,s.y+(s.terkapit?.1:s.laku==="duduk"?-.44:0),s.z),s.p.root.rotation.set(s.terkapit?-1.45:0,s.yaw,0,"YXZ"),s.laku==="duduk"&&s.p.fight("tewas",.25))}for(const s of j1){const[r,o]=s.jalan[s.ke],c=at(r,o,s.x,s.z);if(s.p.root.visible=at(s.x,s.z,e,t)<i,c<.2){s.ke=(s.ke+1)%s.jalan.length,s.ke||s.jalan.reverse();continue}const l=!Lt&&at(s.x,s.z,e,t)<1;if(!l){const u=Math.min(c,1.25*n);s.x+=(r-s.x)/c*u,s.z+=(o-s.z)/c*u,s.jauh+=u,s.yaw+=Rn(Math.atan2(r-s.x,o-s.z)-s.yaw)*Math.min(1,n*6)}s.p.root.visible&&(s.y=kn(s.x,s.z,s.y+.6)??s.y,s.p.stride(l?null:s.jauh),s.p.root.position.set(s.x,s.y,s.z),s.p.root.rotation.y=s.yaw)}}let Sm=0;function fb(n){if(Xt+=n,Lt?P.hentam=0:u4(n),h4(n),!Cn&&We("panel").hidden)for(const e of[...ui])e4(e,n);if(lr&&!Mn().length&&(lr=!1,Ld(),_t.sari.ada=!0,P.nyawa=100,Je.stat.tempur<95&&(Je.stat.tempur+=3),Yo(),Ar(),_n(["Damang Sari mengaku kalah. Tempur +3","Damang Sari yields. Combat +3"],3)),lr&&P.nyawa<=0&&(ob(),_t.sari.ada=!0),i4(n),f4(n),a4(),so+=n,ns.visible=so<.6,ns.visible&&(ns.scale.setScalar(.5+so*8.5),ns.material.opacity=.8*(1-so/.6)),(Sm+=n)>.07){Sm=0;const e=(t,i,a,s)=>{Go.drop(t+xt(-.3,.3)*s,i,a+xt(-.3,.3)*s,xt(-.2,.2),xt(.8,1.8)*s,xt(-.2,.2),xt(.35,.6)*s,xt(.4,.8),1),Math.random()<.35&&Go.drop(t,i+.8*s,a,xt(-.3,.6),xt(1,2),xt(-.3,.3),xt(.4,.9)*s,xt(1.5,3),2)};if(e(-340,pt+.45,8,.9),Qt!=null&&Qt.bakar){for(const t of Xo)if(t.rosak)for(let i=0;i<2;i++)e(t.x+xt(-3,3),Zt(t.x,t.z)+1.7,t.z+xt(-3,3),2.1)}}zd.position.set(-203.5,(is>1?1:kn(-203.5,-73.5,9)??1)+.35+(is>1?0:is*1.5),is>1?-65.5:-73.5)}function d4(n){var e;if(Qn=Math.max(0,Qn-n*1.8),mi){const t=mi;t.t+=n;const i=t.a[t.i];if(!i||t.t>i.lama)return ub();(e=i.kam)==null||e.call(i,Math.min(1,t.t/i.lama));return}if(Lt)ao=Rn(ao+Rn($o()-ao)*(1-Math.exp(-n*2.6))),Jn.set(nt.pos[0],1.3,nt.pos[2]),rm(Ot,Jn,ao+mn.state.yaw,mn.state.pitch,Math.max(6,mn.state.distance));else{const t=au();Math.abs(t.sisi)>.2&&t.maju>-.3&&!ds()&&(mn.state.yaw-=t.sisi*n*.95),Jn.x+=(P.x-Jn.x)*Math.min(1,n*14),Jn.z+=(P.z-Jn.z)*Math.min(1,n*14),Jn.y+=(P.y+1.55-Jn.y)*Math.min(1,n*9),Math.hypot(Jn.x-P.x,Jn.z-P.z)>6&&Jn.set(P.x,P.y+1.55,P.z);const i=mn.state.distance+(ds()?1.6:0);rm(Ot,Jn,mn.state.yaw,mn.state.pitch,GT(P.x,P.z,mn.state.yaw,i)),Math.abs(P.x-ln.x)<ln.w/2&&Math.abs(P.z-ln.z)<ln.d/2&&(Ot.position.y=Math.min(Ot.position.y,pt+3.3));const a=Ko(Ot.position.x,Ot.position.z)?Zt(Ot.position.x,Ot.position.z)+.35:-9;Ot.position.y<a&&(Ot.position.y=a)}Qn>0&&Ot.position.add(hb.set(xt(-1,1),xt(-1,1),xt(-1,1)).multiplyScalar(Qn*.11))}const Zr=(n,e)=>{We(n).querySelector("b").style.scale=`${Ua(e,0,1)} 1`};function Nl(){document.documentElement.lang=Zn==="en"?"en":"ms";for(const n of document.querySelectorAll("[data-ms]"))n.textContent=n.dataset[Zn]??"";Pf=""}let Tm=0;function p4(n){performance.now()>Q1&&(We("kata").style.opacity="0"),So=Dl();const e=So.map(r=>Pe(r.nama)+r.huruf).join("|");if(e!==Pf&&(Pf=e,We("aksi").replaceChildren(...So.map(r=>{const o=bt("button",Pe(r.nama));o.type="button",o.append(bt("kbd",r.huruf));const c=()=>{var l;return(l=Dl().find(u=>u.kod===r.kod))==null?void 0:l.buat()};return o.addEventListener("pointerdown",l=>{l.preventDefault(),c()}),o.addEventListener("click",l=>{l.detail===0&&c()}),o}))),n-Tm<.08)return;Tm=n;const t=zi();document.body.classList.toggle("tempur",ds()),document.body.classList.toggle("berperahu",Lt),We("hentam").hidden=Je.misi<2&&!Li,Zr("b-nyawa",P.nyawa/100),Zr("b-tenaga",P.tenaga/Rr()),We("tugas-judul").textContent=Pe(Wt?["Lumba perahu","Boat race"]:Qt?Qt.judul:["Dunia terbuka","Open world"]);let i=Wt?`${Wt.i+1}/${ps.length}, ${Wt.t.toFixed(1)} s`:Pe(t?t.teks:[`Jelajah, cari peninggalan (${ls.filter(r=>Je.warisan.includes(r.id)).length}/5), atau jumpa Damang Sari di jeti.`,`Explore, find the keepsakes (${ls.filter(r=>Je.warisan.includes(r.id)).length}/5), or see Damang Sari by the jetty.`]);(t==null?void 0:t.jenis)==="kumpul"&&(i+=` (${oa.filter(r=>!r.visible).length}/5)`),(t==null?void 0:t.jenis)==="pancing"&&(i+=` (${Qo}/${t.n})`),(t==null?void 0:t.jenis)==="bawa"&&(i+=` (${cr}/${t.n})`),(t==null?void 0:t.jenis)==="panggil"&&(i+=` (${Object.keys(t.orang).filter(r=>_t[r].laku==="ikut").length}/4)`),(t==null?void 0:t.jenis)==="latih"&&(i+=`. ${Pe(["Tangkis","Block"])} ${Math.min(t.tangkis,ki.tangkis)}/${t.tangkis}, ${Pe(["elak","dodge"])} ${Math.min(t.elak,ki.elak)}/${t.elak}, ${Pe(["serang","strike"])} ${Math.min(t.serang,ki.serang)}/${t.serang}`),(t==null?void 0:t.jenis)==="lawan"&&(i+=`. ${Pe(["Lawan tinggal","Raiders left"])}: ${Mn().length}`),We("tugas-teks").textContent!==i&&(We("tugas-teks").textContent=i);const a=su()[0];if(We("arah").hidden=!a,a){const r=Ot.getWorldDirection(hb);We("arah").firstElementChild.style.rotate=`${-Rn(Math.atan2(a[0]-P.x,a[1]-P.z)-Math.atan2(r.x,r.z))}rad`,We("arah").lastElementChild.textContent=`${Math.round(at(...a,P.x,P.z))} m`}const s=Mn().find(r=>r.ketua||r.kawan);We("b-musuh").hidden=!s,We("b-warga").hidden=!Fn,We("b-angkat").hidden=!sn,s&&(Zr("b-musuh",s.nyawa/s.penuh),We("b-musuh").firstElementChild.textContent=s.nama??Pe(["Ketua penyerang","Raider captain"])),Fn&&Zr("b-warga",Fn.nyawa/100),sn&&Zr("b-angkat",sn.k),lb(We("peta-kecil"),P.x,P.z,Lt?110:55,!1)}let Lf=0;function m4(){const n=performance.now()/1e3,e=Math.min(.05,n-Lf);Lf=n,fb(e);const t=Zo-as;Math.abs(t)>.01&&(as+=Ua(t,-e*1.5,e*1.5),eu(as)),Ya.position.set(...nt.pos),Ya.quaternion.set(...nt.q),Lt||Ya.rotateZ(.03*Math.sin(Xt*1.2)),Ya.updateMatrixWorld(),GA(Ya.matrixWorld,J1,new ue(0,0,0),0),Cr.root.visible=Lt,Ft.root.visible=!Lt,Ft.root.position.set(P.x,P.y,P.z),Ft.root.rotation.set(0,P.yaw,0),oa.forEach((s,r)=>{s.visible&&(s.rotation.y=Xt*.8+r)}),VA.barang.forEach((s,r)=>{s.visible=!Je.warisan.includes(ls[r].id),s.rotation.y=Xt*.5}),d4(e),U1(Xt,P.x,P.z,[Ef]),jA((s,r)=>El(s,r,Xt).height,P.x,P.z,Ot,G1()?130:420);const i=!mi&&!Cn&&iu&&!ds()?su()[0]:void 0;if(Il.visible=!!i&&!Wt&&at(...i,P.x,P.z)>3,i&&Il.position.set(i[0],(kn(i[0],i[1],9)??.5)+37.8,i[1]),To.visible=!!Wt,Wt){const[s,r]=ps[Wt.i];To.position.set(s,1.4,r);const o=ps[Wt.i-1]??[_r[0],_r[1]];To.rotation.y=Math.atan2(s-o[0],r-o[1])}const a=ma()?[]:Object.values(_t).filter(s=>s.p.root.visible&&s.ada&&s.nama[0]&&!s.terkapit&&at(s.x,s.z,P.x,P.z)<24).map(s=>({text:Pe(s.nama),look:"sight",x:s.x,y:s.y+2,z:s.z,near:!0,size:.5}));qA(a,Ot.position),WA.draw(Xt,P.x,P.z,1),Go.draw(Xt,1,F1.domElement.height),p4(n),OA()}addEventListener("resize",()=>O1(innerWidth,innerHeight));function Em(n,e){var t;if(Je=n,x1(Ys),QE(),iu=!0,We("mula").hidden=!0,We("hud").hidden=!1,Nl(),Object.assign(P,{x:-329.5,z:-26,y:pt,yaw:.9}),e)return l4(()=>ss(0));as=Zo=((t=us[Je.misi])==null?void 0:t.jam)??16.4,eu(as),Je.misi>=us.length?ru():ss(Je.misi)}async function g4(){O1(innerWidth,innerHeight),B1(Js),Nl();const n=()=>{for(const i of document.querySelectorAll("#bahasa button"))i.setAttribute("aria-pressed",String(i.dataset.b===Zn))};for(const i of document.querySelectorAll("#bahasa button"))i.addEventListener("click",()=>{Zn=i.dataset.b,yo("awang-semaun:bahasa",Zn),Nl(),n(),t.disabled||(t.textContent=Pe(e?["Cerita baharu","New story"]:["Mula cerita","Begin the story"]))});n();const e=UA(),t=We("mula-baru");t.addEventListener("click",()=>Em(Td(),!0)),We("sambung").hidden=!e,We("sambung").addEventListener("click",()=>{e&&!t.disabled&&Em(e,!1)});try{const i=await new g3().setMeshoptDecoder(Y3).loadAsync($3);NA(i.scene),an.add(i.scene),i.scene.updateMatrixWorld(!0),i.scene.updateMatrixWorld=()=>{}}catch(i){console.error("kampong tidak dapat dimuatkan",i)}HA(),Object.assign(P,{x:-302,z:-1,y:pt,yaw:1.9}),Object.assign(mn.state,{yaw:-1.2,pitch:.2,distance:8}),Jn.set(P.x,P.y+1.55,P.z),eu(7),U1(0,P.x,P.z),await Promise.race([BA(),new Promise(i=>setTimeout(i,15e3))]),Lf=performance.now()/1e3,F1.setAnimationLoop(m4),t.disabled=!1,t.textContent=Pe(e?["Cerita baharu","New story"]:["Mula cerita","Begin the story"])}g4();new URLSearchParams(location.search).has("uji")&&Object.assign(window,{uji:{get s(){return Je},aku:P,body:nt,orang:_t,musuh:ui,pandang:mn.state,sasar:su,mulaMisi:ss,mulaBebas:ru,langkah:fb,get tunjuk(){return hs},get l(){return zi()},get dialog(){return!!Cn},get sinema(){return mi},get perahu(){return Lt},get pancing(){return et},get lindung(){return Fn},yaw:$o,tindakan:()=>Dl().map(n=>n.nama[0]),landings:tu,GELUNG:ps,PENINGGALAN:ls,get lumba(){return Wt},get bebas(){return Li},boleh:(n,e)=>kn(n,e,30)!==null&&!Yl(n,e,Zt(n,e))&&!Object.values(_t).some(t=>t.ada&&t.laku!=="ikut"&&at(t.x,t.z,n,e)<.95),ikan:()=>{et&&(et.t=et.fasa==="tarik"?et.t:0)},jarum:()=>et&&Math.abs(et.jarum-et.zon)}});
