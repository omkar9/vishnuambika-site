const demoStore={d:{},getItem(k){return this.d[k]??null},setItem(k,v){this.d[k]=v}};
var Eu=0,Xc=1,Cu=2;var Bs=1,Ru=2,Er=3,xs=0,kn=1,Xn=2,ks=0,Cr=1,Rr=2,qc=3,Yc=4,sl=5;var zs=100,Pu=101,Iu=102,Lu=103,Du=104,Nu=200,rl=201,Uu=202,Fu=203,Zc=204,Ra=205,Ou=206,Bu=207,ku=208,zu=209,Gu=210,Vu=211,Hu=212,Wu=213,Xu=214,Mo=0,So=1,bo=2,ur=3,wo=4,To=5,Ao=6,Eo=7,$c=0,qu=1,Yu=2,zi=0,Jc=1,Kc=2,jc=3,Pr=4,Qc=5,eh=6,th=7;var nh=300,Gs=301,Ir=302,al=303,ol=304,dr=1e3,gi=1001,Co=1002,Nn=1003,Zu=1004;var Pa=1005;var Bn=1006,ll=1007;var Ci=1008;var si=1009,ih=1010,sh=1011,Lr=1012,cl=1013,Ri=1014,vi=1015,Pi=1016,hl=1017,ul=1018,Vs=1020,rh=35902,ah=35899,oh=1021,lh=1022,Ii=1023,Ki=1026,ns=1027,dl=1028,fl=1029,_s=1030,pl=1031;var ml=1033,Ia=33776,La=33777,Da=33778,Na=33779,gl=35840,xl=35841,_l=35842,yl=35843,vl=36196,Ml=37492,Sl=37496,bl=37488,wl=37489,Ua=37490,Tl=37491,Al=37808,El=37809,Cl=37810,Rl=37811,Pl=37812,Il=37813,Ll=37814,Dl=37815,Nl=37816,Ul=37817,Fl=37818,Ol=37819,Bl=37820,kl=37821,zl=36492,Gl=36494,Vl=36495,Hl=36283,Wl=36284,Fa=36285,Xl=36286;var ea=2300,Ro=2301,yo=2302,Dc=2303,Nc=2400,Uc=2401,Fc=2402;var $u=3200;var ql=0,Ju=1,is="",Zn="srgb",ta="srgb-linear",na="linear",hn="srgb";var vo=7680;var Ku=519,ju=512,Qu=513,ed=514,ch=515,td=516,nd=517,hh=518,uh=519,id=35044;var dh="300 es",xi=2e3,fr=2001;function bf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function wf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sd(){let i=ia("canvas");return i.style.display="block",i}var qh={},pr=null;function fh(...i){let e="THREE."+i.shift();pr?pr("log",e,...i):console.log(e,...i)}function rd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Lt(...i){i=rd(i);let e="THREE."+i.shift();if(pr)pr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Dt(...i){i=rd(i);let e="THREE."+i.shift();if(pr)pr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Kr(...i){let e=i.join(" ");e in qh||(qh[e]=!0,Lt(...i))}function ad(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var od={[Mo]:Mo,[bo]:Ao,[wo]:wo,[ur]:To,[So]:So,[Ao]:bo,[Eo]:Eo,[To]:ur},Bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var lc=Math.PI/180,Po=180/Math.PI;function Dr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gn[i&255]+Gn[i>>8&255]+Gn[i>>16&255]+Gn[i>>24&255]+"-"+Gn[e&255]+Gn[e>>8&255]+"-"+Gn[e>>16&15|64]+Gn[e>>24&255]+"-"+Gn[t&63|128]+Gn[t>>8&255]+"-"+Gn[t>>16&255]+Gn[t>>24&255]+Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]).toLowerCase()}function jt(i,e,t){return Math.max(e,Math.min(t,i))}function Tf(i,e){return(i%e+e)%e}function cc(i,e,t){return(1-t)*i+t*e}function ld(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ph(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Af(i,e){if(e.constructor===Float32Array)return i;let t=ph(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ef(i,e){if(e.constructor===Float32Array)return i;let t=ph(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var vh=class vh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=jt(this.x,e.x,t.x),this.y=jt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=jt(this.x,e,t),this.y=jt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vh.prototype.isVector2=!0;var Ce=vh,oi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let h=n[s+0],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(u!==v||h!==d||l!==f||c!==g){let p=h*d+l*f+c*g+u*v;p<0&&(d=-d,f=-f,g=-g,v=-v,p=-p);let _=1-o;if(p<.9995){let S=Math.acos(p),A=Math.sin(S);_=Math.sin(_*S)/A,o=Math.sin(o*S)/A,h=h*_+d*o,l=l*_+f*o,c=c*_+g*o,u=u*_+v*o}else{h=h*_+d*o,l=l*_+f*o,c=c*_+g*o,u=u*_+v*o;let S=1/Math.sqrt(h*h+l*l+c*c+u*u);h*=S,l*=S,c*=S,u*=S}}e[t]=h,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],h=n[s+1],l=n[s+2],c=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+c*u+h*f-l*d,e[t+1]=h*g+c*d+l*u-o*f,e[t+2]=l*g+c*f+o*d-h*u,e[t+3]=c*g-o*u-h*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,h=Math.sin,l=o(n/2),c=o(s/2),u=o(r/2),d=h(n/2),f=h(s/2),g=h(r/2);switch(a){case"XYZ":this._x=d*c*u+l*f*g,this._y=l*f*u-d*c*g,this._z=l*c*g+d*f*u,this._w=l*c*u-d*f*g;break;case"YXZ":this._x=d*c*u+l*f*g,this._y=l*f*u-d*c*g,this._z=l*c*g-d*f*u,this._w=l*c*u+d*f*g;break;case"ZXY":this._x=d*c*u-l*f*g,this._y=l*f*u+d*c*g,this._z=l*c*g+d*f*u,this._w=l*c*u-d*f*g;break;case"ZYX":this._x=d*c*u-l*f*g,this._y=l*f*u+d*c*g,this._z=l*c*g-d*f*u,this._w=l*c*u+d*f*g;break;case"YZX":this._x=d*c*u+l*f*g,this._y=l*f*u+d*c*g,this._z=l*c*g-d*f*u,this._w=l*c*u-d*f*g;break;case"XZY":this._x=d*c*u-l*f*g,this._y=l*f*u-d*c*g,this._z=l*c*g+d*f*u,this._w=l*c*u+d*f*g;break;default:Lt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],h=t[9],l=t[2],c=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-h)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(c-h)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(h+c)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(h+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(jt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,h=t._y,l=t._z,c=t._w;return this._x=n*c+a*o+s*l-r*h,this._y=s*c+a*h+r*o-n*l,this._z=r*c+a*l+n*h-s*o,this._w=a*c-n*o-s*h-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let h=1-t;if(o<.9995){let l=Math.acos(o),c=Math.sin(l);h=Math.sin(h*l)/c,t=Math.sin(t*l)/c,this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+a*t,this._onChangeCallback()}else this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Mh=class Mh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,h=e.w,l=2*(a*s-o*n),c=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+h*l+a*u-o*c,this.y=n+h*c+o*l-r*u,this.z=s+h*u+r*c-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=jt(this.x,e.x,t.x),this.y=jt(this.y,e.y,t.y),this.z=jt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=jt(this.x,e,t),this.y=jt(this.y,e,t),this.z=jt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,h=t.z;return this.x=s*h-r*o,this.y=r*a-n*h,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hc.copy(this).projectOnVector(e),this.sub(hc)}reflect(e){return this.sub(hc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mh.prototype.isVector3=!0;var q=Mh,hc=new q,Yh=new oi,Sh=class Sh{constructor(e,t,n,s,r,a,o,h,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,h,l)}set(e,t,n,s,r,a,o,h,l){let c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=r,c[5]=h,c[6]=n,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],h=n[6],l=n[1],c=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],p=s[3],_=s[6],S=s[1],A=s[4],x=s[7],I=s[2],C=s[5],M=s[8];return r[0]=a*v+o*S+h*I,r[3]=a*p+o*A+h*C,r[6]=a*_+o*x+h*M,r[1]=l*v+c*S+u*I,r[4]=l*p+c*A+u*C,r[7]=l*_+c*x+u*M,r[2]=d*v+f*S+g*I,r[5]=d*p+f*A+g*C,r[8]=d*_+f*x+g*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],l=e[7],c=e[8];return t*a*c-t*o*l-n*r*c+n*o*h+s*r*l-s*a*h}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],l=e[7],c=e[8],u=c*a-o*l,d=o*h-c*r,f=l*r-a*h,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*l-c*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(c*t-s*h)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*h-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let h=Math.cos(r),l=Math.sin(r);return this.set(n*h,n*l,-n*(h*a+l*o)+a+e,-s*l,s*h,-s*(-l*a+h*o)+o+t,0,0,1),this}scale(e,t){return Kr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uc.makeScale(e,t)),this}rotate(e){return Kr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uc.makeRotation(-e)),this}translate(e,t){return Kr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Sh.prototype.isMatrix3=!0;var Ft=Sh,uc=new Ft,Zh=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$h=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cf(){let i={enabled:!0,workingColorSpace:ta,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===hn&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===hn&&(s.r=hr(s.r),s.g=hr(s.g),s.b=hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===is?na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ta]:{primaries:e,whitePoint:n,transfer:na,toXYZ:Zh,fromXYZ:$h,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zn},outputColorSpaceConfig:{drawingBufferColorSpace:Zn}},[Zn]:{primaries:e,whitePoint:n,transfer:hn,toXYZ:Zh,fromXYZ:$h,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zn}}}),i}var nn=Cf();function Ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Js,Io=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Js===void 0&&(Js=ia("canvas")),Js.width=e.width,Js.height=e.height;let s=Js.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Js}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ia("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ji(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ji(t[n]/255)*255):t[n]=Ji(t[n]);return{data:t,width:e.width,height:e.height}}else return Lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rf=0,mr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Dr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(dc(s[a].image)):r.push(dc(s[a]))}else r=dc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function dc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Io.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Lt("Texture: Unable to serialize Texture."),{})}var Pf=0,fc=new q,ni=class i extends Bi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=gi,s=gi,r=Bn,a=Ci,o=Ii,h=si,l=i.DEFAULT_ANISOTROPY,c=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=Dr(),this.name="",this.source=new mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=h,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fc).x}get height(){return this.source.getSize(fc).y}get depth(){return this.source.getSize(fc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Lt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Lt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dr:e.x=e.x-Math.floor(e.x);break;case gi:e.x=e.x<0?0:1;break;case Co:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case dr:e.y=e.y-Math.floor(e.y);break;case gi:e.y=e.y<0?0:1;break;case Co:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=nh;ni.DEFAULT_ANISOTROPY=1;var bh=class bh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,h=e.elements,l=h[0],c=h[4],u=h[8],d=h[1],f=h[5],g=h[9],v=h[2],p=h[6],_=h[10];if(Math.abs(c-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(l+1)/2,x=(f+1)/2,I=(_+1)/2,C=(c+d)/4,M=(u+v)/4,T=(g+p)/4;return A>x&&A>I?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=C/n,r=M/n):x>I?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=C/s,r=T/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=M/r,s=T/r),this.set(n,s,r,t),this}let S=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(d-c)*(d-c));return Math.abs(S)<.001&&(S=1),this.x=(p-g)/S,this.y=(u-v)/S,this.z=(d-c)/S,this.w=Math.acos((l+f+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=jt(this.x,e.x,t.x),this.y=jt(this.y,e.y,t.y),this.z=jt(this.z,e.z,t.z),this.w=jt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=jt(this.x,e,t),this.y=jt(this.y,e,t),this.z=jt(this.z,e,t),this.w=jt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bh.prototype.isVector4=!0;var yn=bh,Lo=class extends Bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yn(0,0,e,t),this.scissorTest=!1,this.viewport=new yn(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ni({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new mr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends Lo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sa=class extends ni{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Do=class extends ni{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var il=class il{constructor(e,t,n,s,r,a,o,h,l,c,u,d,f,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,h,l,c,u,d,f,g,v,p)}set(e,t,n,s,r,a,o,h,l,c,u,d,f,g,v,p){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=h,_[2]=l,_[6]=c,_[10]=u,_[14]=d,_[3]=f,_[7]=g,_[11]=v,_[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new il().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ks.setFromMatrixColumn(e,0).length(),r=1/Ks.setFromMatrixColumn(e,1).length(),a=1/Ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),h=Math.cos(s),l=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*c,f=a*u,g=o*c,v=o*u;t[0]=h*c,t[4]=-h*u,t[8]=l,t[1]=f+g*l,t[5]=d-v*l,t[9]=-o*h,t[2]=v-d*l,t[6]=g+f*l,t[10]=a*h}else if(e.order==="YXZ"){let d=h*c,f=h*u,g=l*c,v=l*u;t[0]=d+v*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*c,t[9]=-o,t[2]=f*o-g,t[6]=v+d*o,t[10]=a*h}else if(e.order==="ZXY"){let d=h*c,f=h*u,g=l*c,v=l*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*c,t[9]=v-d*o,t[2]=-a*l,t[6]=o,t[10]=a*h}else if(e.order==="ZYX"){let d=a*c,f=a*u,g=o*c,v=o*u;t[0]=h*c,t[4]=g*l-f,t[8]=d*l+v,t[1]=h*u,t[5]=v*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*h,t[10]=a*h}else if(e.order==="YZX"){let d=a*h,f=a*l,g=o*h,v=o*l;t[0]=h*c,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*c,t[9]=-o*c,t[2]=-l*c,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*h,f=a*l,g=o*h,v=o*l;t[0]=h*c,t[4]=-u,t[8]=l*c,t[1]=d*u+v,t[5]=a*c,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*c,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(If,e,Lf)}lookAt(e,t,n){let s=this.elements;return ri.subVectors(e,t),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),as.crossVectors(n,ri),as.lengthSq()===0&&(Math.abs(n.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),as.crossVectors(n,ri)),as.normalize(),Ya.crossVectors(ri,as),s[0]=as.x,s[4]=Ya.x,s[8]=ri.x,s[1]=as.y,s[5]=Ya.y,s[9]=ri.y,s[2]=as.z,s[6]=Ya.z,s[10]=ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],h=n[8],l=n[12],c=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],p=n[10],_=n[14],S=n[3],A=n[7],x=n[11],I=n[15],C=s[0],M=s[4],T=s[8],B=s[12],D=s[1],X=s[5],J=s[9],ie=s[13],P=s[2],R=s[6],z=s[10],F=s[14],he=s[3],K=s[7],re=s[11],de=s[15];return r[0]=a*C+o*D+h*P+l*he,r[4]=a*M+o*X+h*R+l*K,r[8]=a*T+o*J+h*z+l*re,r[12]=a*B+o*ie+h*F+l*de,r[1]=c*C+u*D+d*P+f*he,r[5]=c*M+u*X+d*R+f*K,r[9]=c*T+u*J+d*z+f*re,r[13]=c*B+u*ie+d*F+f*de,r[2]=g*C+v*D+p*P+_*he,r[6]=g*M+v*X+p*R+_*K,r[10]=g*T+v*J+p*z+_*re,r[14]=g*B+v*ie+p*F+_*de,r[3]=S*C+A*D+x*P+I*he,r[7]=S*M+A*X+x*R+I*K,r[11]=S*T+A*J+x*z+I*re,r[15]=S*B+A*ie+x*F+I*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],h=e[9],l=e[13],c=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],p=e[11],_=e[15],S=h*f-l*d,A=o*f-l*u,x=o*d-h*u,I=a*f-l*c,C=a*d-h*c,M=a*u-o*c;return t*(v*S-p*A+_*x)-n*(g*S-p*I+_*C)+s*(g*A-v*I+_*M)-r*(g*x-v*C+p*M)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],h=e[2],l=e[6],c=e[10];return t*(a*c-o*l)-n*(r*c-o*h)+s*(r*l-a*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],l=e[7],c=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],p=e[14],_=e[15],S=t*o-n*a,A=t*h-s*a,x=t*l-r*a,I=n*h-s*o,C=n*l-r*o,M=s*l-r*h,T=c*v-u*g,B=c*p-d*g,D=c*_-f*g,X=u*p-d*v,J=u*_-f*v,ie=d*_-f*p,P=S*ie-A*J+x*X+I*D-C*B+M*T;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/P;return e[0]=(o*ie-h*J+l*X)*R,e[1]=(s*J-n*ie-r*X)*R,e[2]=(v*M-p*C+_*I)*R,e[3]=(d*C-u*M-f*I)*R,e[4]=(h*D-a*ie-l*B)*R,e[5]=(t*ie-s*D+r*B)*R,e[6]=(p*x-g*M-_*A)*R,e[7]=(c*M-d*x+f*A)*R,e[8]=(a*J-o*D+l*T)*R,e[9]=(n*D-t*J-r*T)*R,e[10]=(g*C-v*x+_*S)*R,e[11]=(u*x-c*C-f*S)*R,e[12]=(o*B-a*X-h*T)*R,e[13]=(t*X-n*B+s*T)*R,e[14]=(v*A-g*I-p*S)*R,e[15]=(c*I-u*A+d*S)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,h=e.z,l=r*a,c=r*o;return this.set(l*a+n,l*o-s*h,l*h+s*o,0,l*o+s*h,c*o+n,c*h-s*a,0,l*h-s*o,c*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,h=t._w,l=r+r,c=a+a,u=o+o,d=r*l,f=r*c,g=r*u,v=a*c,p=a*u,_=o*u,S=h*l,A=h*c,x=h*u,I=n.x,C=n.y,M=n.z;return s[0]=(1-(v+_))*I,s[1]=(f+x)*I,s[2]=(g-A)*I,s[3]=0,s[4]=(f-x)*C,s[5]=(1-(d+_))*C,s[6]=(p+S)*C,s[7]=0,s[8]=(g+A)*M,s[9]=(p-S)*M,s[10]=(1-(d+v))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ks.set(s[0],s[1],s[2]).length(),o=Ks.set(s[4],s[5],s[6]).length(),h=Ks.set(s[8],s[9],s[10]).length();r<0&&(a=-a),bi.copy(this);let l=1/a,c=1/o,u=1/h;return bi.elements[0]*=l,bi.elements[1]*=l,bi.elements[2]*=l,bi.elements[4]*=c,bi.elements[5]*=c,bi.elements[6]*=c,bi.elements[8]*=u,bi.elements[9]*=u,bi.elements[10]*=u,t.setFromRotationMatrix(bi),n.x=a,n.y=o,n.z=h,this}makePerspective(e,t,n,s,r,a,o=xi,h=!1){let l=this.elements,c=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,v;if(h)g=r/(a-r),v=a*r/(a-r);else if(o===xi)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===fr)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=xi,h=!1){let l=this.elements,c=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,v;if(h)g=1/(a-r),v=a/(a-r);else if(o===xi)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===fr)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};il.prototype.isMatrix4=!0;var Xt=il,Ks=new q,bi=new Xt,If=new q(0,0,0),Lf=new q(1,1,1),as=new q,Ya=new q,ri=new q,Jh=new Xt,Kh=new oi,Ai=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],h=s[1],l=s[5],c=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(jt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:Lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Jh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kh.setFromEuler(this),this.setFromQuaternion(Kh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";var gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Df=0,jh=new q,js=new oi,Xi=new Xt,Za=new q,Wr=new q,Nf=new q,Uf=new oi,Qh=new q(1,0,0),eu=new q(0,1,0),tu=new q(0,0,1),nu={type:"added"},Ff={type:"removed"},Qs={type:"childadded",child:null},pc={type:"childremoved",child:null},Rn=class i extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new q,t=new Ai,n=new oi,s=new q(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xt},normalMatrix:{value:new Ft}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(Qh,e)}rotateY(e){return this.rotateOnAxis(eu,e)}rotateZ(e){return this.rotateOnAxis(tu,e)}translateOnAxis(e,t){return jh.copy(e).applyQuaternion(this.quaternion),this.position.add(jh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qh,e)}translateY(e){return this.translateOnAxis(eu,e)}translateZ(e){return this.translateOnAxis(tu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Za.copy(e):Za.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Wr,Za,this.up):Xi.lookAt(Za,Wr,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),js.setFromRotationMatrix(Xi),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nu),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ff),pc.child=e,this.dispatchEvent(pc),pc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nu),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,Nf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,Uf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let l=0,c=h.length;l<c;l++){let u=h[l];r(e.shapes,u)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,l=this.material.length;h<l;h++)o.push(r(e.materials,this.material[h]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];s.animations.push(r(e.animations,h))}}if(t){let o=a(e.geometries),h=a(e.materials),l=a(e.textures),c=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),h.length>0&&(n.materials=h),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let h=[];for(let l in o){let c=o[l];delete c.metadata,h.push(c)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Rn.DEFAULT_UP=new q(0,1,0);Rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wn=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Of={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,h=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),_=this._getHandJoint(l,v);p!==null&&(_.matrix.fromArray(p.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=p.radius),_.visible=p!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Of)))}return o!==null&&(o.visible=s!==null),h!==null&&(h.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Wn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},$a={h:0,s:0,l:0};function mc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=nn.workingColorSpace){return this.r=e,this.g=t,this.b=n,nn.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=nn.workingColorSpace){if(e=Tf(e,1),t=jt(t,0,1),n=jt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=mc(a,r,e+1/3),this.g=mc(a,r,e),this.b=mc(a,r,e-1/3)}return nn.colorSpaceToWorking(this,s),this}setStyle(e,t=Zn){function n(r){r!==void 0&&parseFloat(r)<1&&Lt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Lt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Lt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zn){let n=cd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Lt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zn){return nn.workingToColorSpace(Vn.copy(this),e),Math.round(jt(Vn.r*255,0,255))*65536+Math.round(jt(Vn.g*255,0,255))*256+Math.round(jt(Vn.b*255,0,255))}getHexString(e=Zn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nn.workingColorSpace){nn.workingToColorSpace(Vn.copy(this),t);let n=Vn.r,s=Vn.g,r=Vn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),h,l,c=(o+a)/2;if(o===a)h=0,l=0;else{let u=a-o;switch(l=c<=.5?u/(a+o):u/(2-a-o),a){case n:h=(s-r)/u+(s<r?6:0);break;case s:h=(r-n)/u+2;break;case r:h=(n-s)/u+4;break}h/=6}return e.h=h,e.s=l,e.l=c,e}getRGB(e,t=nn.workingColorSpace){return nn.workingToColorSpace(Vn.copy(this),t),e.r=Vn.r,e.g=Vn.g,e.b=Vn.b,e}getStyle(e=Zn){nn.workingToColorSpace(Vn.copy(this),e);let t=Vn.r,n=Vn.g,s=Vn.b;return e!==Zn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(os),this.setHSL(os.h+e,os.s+t,os.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(os),e.getHSL($a);let n=cc(os.h,$a.h,t),s=cc(os.s,$a.s,t),r=cc(os.l,$a.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new qt;qt.NAMES=cd;var ra=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new qt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Is=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wi=new q,qi=new q,gc=new q,Yi=new q,er=new q,tr=new q,iu=new q,xc=new q,_c=new q,yc=new q,vc=new yn,Mc=new yn,Sc=new yn,us=class i{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),wi.subVectors(e,t),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){wi.subVectors(s,t),qi.subVectors(n,t),gc.subVectors(e,t);let a=wi.dot(wi),o=wi.dot(qi),h=wi.dot(gc),l=qi.dot(qi),c=qi.dot(gc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*h-o*c)*d,g=(a*c-o*h)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,n,s,r,a,o,h){return this.getBarycoord(e,t,n,s,Yi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Yi.x),h.addScaledVector(a,Yi.y),h.addScaledVector(o,Yi.z),h)}static getInterpolatedAttribute(e,t,n,s,r,a){return vc.setScalar(0),Mc.setScalar(0),Sc.setScalar(0),vc.fromBufferAttribute(e,t),Mc.fromBufferAttribute(e,n),Sc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(vc,r.x),a.addScaledVector(Mc,r.y),a.addScaledVector(Sc,r.z),a}static isFrontFacing(e,t,n,s){return wi.subVectors(n,t),qi.subVectors(e,t),wi.cross(qi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),wi.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;er.subVectors(s,n),tr.subVectors(r,n),xc.subVectors(e,n);let h=er.dot(xc),l=tr.dot(xc);if(h<=0&&l<=0)return t.copy(n);_c.subVectors(e,s);let c=er.dot(_c),u=tr.dot(_c);if(c>=0&&u<=c)return t.copy(s);let d=h*u-c*l;if(d<=0&&h>=0&&c<=0&&h-c>0)return a=h/(h-c),t.copy(n).addScaledVector(er,a);yc.subVectors(e,r);let f=er.dot(yc),g=tr.dot(yc);if(g>=0&&f<=g)return t.copy(r);let v=f*l-h*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(tr,o);let p=c*g-f*u;if(p<=0&&u-c>=0&&f-g>=0)return iu.subVectors(r,s),o=(u-c)/(u-c+(f-g)),t.copy(s).addScaledVector(iu,o);let _=1/(p+v+d);return a=v*_,o=d*_,t.copy(n).addScaledVector(er,a).addScaledVector(tr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_i=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ti):Ti.fromBufferAttribute(r,a),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ja.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ja.copy(n.boundingBox)),Ja.applyMatrix4(e.matrixWorld),this.union(Ja)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xr),Ka.subVectors(this.max,Xr),nr.subVectors(e.a,Xr),ir.subVectors(e.b,Xr),sr.subVectors(e.c,Xr),ls.subVectors(ir,nr),cs.subVectors(sr,ir),Es.subVectors(nr,sr);let t=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Es.z,Es.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Es.z,0,-Es.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Es.y,Es.x,0];return!bc(t,nr,ir,sr,Ka)||(t=[1,0,0,0,1,0,0,0,1],!bc(t,nr,ir,sr,Ka))?!1:(ja.crossVectors(ls,cs),t=[ja.x,ja.y,ja.z],bc(t,nr,ir,sr,Ka))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zi=[new q,new q,new q,new q,new q,new q,new q,new q],Ti=new q,Ja=new _i,nr=new q,ir=new q,sr=new q,ls=new q,cs=new q,Es=new q,Xr=new q,Ka=new q,ja=new q,Cs=new q;function bc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Cs.fromArray(i,r);let o=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),h=e.dot(Cs),l=t.dot(Cs),c=n.dot(Cs);if(Math.max(-Math.max(h,l,c),Math.min(h,l,c))>o)return!1}return!0}var En=new q,Qa=new Ce,Bf=0,$n=class extends Bi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=id,this.updateRanges=[],this.gpuType=vi,this.version=0,this._normalizationScale=e!==void 0?ph(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qa.fromBufferAttribute(this,t),Qa.applyMatrix3(e),this.setXY(t,Qa.x,Qa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix3(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Af(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ef(e,this.array)}};var aa=class extends $n{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var oa=class extends $n{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var $t=class extends $n{constructor(e,t,n){super(new Float32Array(e),t,n)}},kf=new _i,qr=new q,wc=new q,Ei=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):kf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qr.subVectors(e,this.center);let t=qr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(qr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qr.copy(e.center).add(wc)),this.expandByPoint(qr.copy(e.center).sub(wc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zf=0,mi=new Xt,Tc=new Rn,rr=new q,ai=new _i,Yr=new _i,Dn=new q,bn=class i extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bf(e)?oa:aa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ft().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mi.makeRotationFromQuaternion(e),this.applyMatrix4(mi),this}rotateX(e){return mi.makeRotationX(e),this.applyMatrix4(mi),this}rotateY(e){return mi.makeRotationY(e),this.applyMatrix4(mi),this}rotateZ(e){return mi.makeRotationZ(e),this.applyMatrix4(mi),this}translate(e,t,n){return mi.makeTranslation(e,t,n),this.applyMatrix4(mi),this}scale(e,t,n){return mi.makeScale(e,t,n),this.applyMatrix4(mi),this}lookAt(e){return Tc.lookAt(e),Tc.updateMatrix(),this.applyMatrix4(Tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Yr.setFromBufferAttribute(o),this.morphTargetsRelative?(Dn.addVectors(ai.min,Yr.min),ai.expandByPoint(Dn),Dn.addVectors(ai.max,Yr.max),ai.expandByPoint(Dn)):(ai.expandByPoint(Yr.min),ai.expandByPoint(Yr.max))}ai.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Dn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Dn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],h=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)Dn.fromBufferAttribute(o,l),h&&(rr.fromBufferAttribute(e,l),Dn.add(rr)),s=Math.max(s,n.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new $n(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],h=[],l=new Uint8Array(n.count);for(let B=0;B<n.count;B++)o[B]=new q,h[B]=new q;let c=new q,u=new q,d=new q,f=new Ce,g=new Ce,v=new Ce,p=new q,_=new q;function S(B,D,X){l[B]=l[D]=l[X]=1,c.fromBufferAttribute(n,B),u.fromBufferAttribute(n,D),d.fromBufferAttribute(n,X),f.fromBufferAttribute(r,B),g.fromBufferAttribute(r,D),v.fromBufferAttribute(r,X),u.sub(c),d.sub(c),g.sub(f),v.sub(f);let J=1/(g.x*v.y-v.x*g.y);isFinite(J)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(d,-g.y).multiplyScalar(J),_.copy(d).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(J),o[B].add(p),o[D].add(p),o[X].add(p),h[B].add(_),h[D].add(_),h[X].add(_))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let B=0,D=A.length;B<D;++B){let X=A[B],J=X.start,ie=X.count;for(let P=J,R=J+ie;P<R;P+=3)S(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let x=new q,I=new q,C=new q,M=new q;function T(B){C.fromBufferAttribute(s,B),M.copy(C);let D=o[B];x.copy(D),x.sub(C.multiplyScalar(C.dot(D))).normalize(),I.crossVectors(M,D);let J=I.dot(h[B])<0?-1:1;a.setXYZW(B,x.x,x.y,x.z,J)}for(let B=0,D=n.count;B<D;++B)l[B]&&T(B);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new $n(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new q,r=new q,a=new q,o=new q,h=new q,l=new q,c=new q,u=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),o.fromBufferAttribute(n,g),h.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),o.add(c),h.add(c),l.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,h.x,h.y,h.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dn.fromBufferAttribute(e,t),Dn.normalize(),e.setXYZ(t,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function e(o,h){let l=o.array,c=o.itemSize,u=o.normalized,d=new l.constructor(h.length*c),f=0,g=0;for(let v=0,p=h.length;v<p;v++){o.isInterleavedBufferAttribute?f=h[v]*o.data.stride+o.offset:f=h[v]*c;for(let _=0;_<c;_++)d[g++]=l[f++]}return new $n(d,c,u)}if(this.index===null)return Lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let h=s[o],l=e(h,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let h=[],l=r[o];for(let c=0,u=l.length;c<u;c++){let d=l[c],f=e(d,n);h.push(f)}t.morphAttributes[o]=h}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,h=a.length;o<h;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let l in h)h[l]!==void 0&&(e[l]=h[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let l=n[h];e.data.attributes[h]=l.toJSON(e.data)}let s={},r=!1;for(let h in this.morphAttributes){let l=this.morphAttributes[h],c=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];c.push(f.toJSON(e.data))}c.length>0&&(s[h]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let c=s[l];this.setAttribute(l,c.clone(t))}let r=e.morphAttributes;for(let l in r){let c=[],u=r[l];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,c=a.length;l<c;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ac=new q,Gf=new q,Vf=new Ft,ti=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ac.subVectors(n,t).cross(Gf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ac),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vf.getNormalMatrix(e),s=this.coplanarPoint(Ac).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Hf=0,ji=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Dr(),this.name="",this.type="Material",this.blending=Cr,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=Ra,this.blendEquation=zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vo,this.stencilZFail=vo,this.stencilZPass=vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Lt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Lt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let h=r[o];delete h.metadata,a.push(h)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ti().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var $i=new q,Ec=new q,eo=new q,to=new q,_r=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ec.copy(e).add(t).multiplyScalar(.5),eo.copy(t).sub(e).normalize(),to.copy(this.origin).sub(Ec);let r=e.distanceTo(t)*.5,a=-this.direction.dot(eo),o=to.dot(this.direction),h=-to.dot(eo),l=to.lengthSq(),c=Math.abs(1-a*a),u,d,f,g;if(c>0)if(u=a*h-o,d=a*o-h,g=r*c,u>=0)if(d>=-g)if(d<=g){let v=1/c;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*h)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*h)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*h)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-h),r),f=-u*u+d*(d+2*h)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-h),r),f=d*(d+2*h)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-h),r),f=-u*u+d*(d+2*h)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*h)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ec).addScaledVector(eo,d),f}intersectSphere(e,t){if(e.radius<0)return null;$i.subVectors(e.center,this.origin);let n=$i.dot(this.direction),s=$i.dot($i)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,h=n+a;return h<0?null:o<0?this.at(h,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,h,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),c>=0?(r=(e.min.y-d.y)*c,a=(e.max.y-d.y)*c):(r=(e.max.y-d.y)*c,a=(e.min.y-d.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,h=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,h=(e.min.z-d.z)*u),n>h||o>s)||((o>n||n!==n)&&(n=o),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,h=o.x,l=o.y,c=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,v=t.y-a.y,p=t.z-a.z,_=n.x-a.x,S=n.y-a.y,A=n.z-a.z,x=Math.abs(h),I=Math.abs(l),C=Math.abs(c),M,T,B,D,X,J,ie,P,R,z,F,he;if(x>=I&&x>=C?(B=h,J=u,R=g,he=_,h>=0?(M=l,T=c,D=d,X=f,ie=v,P=p,z=S,F=A):(M=c,T=l,D=f,X=d,ie=p,P=v,z=A,F=S)):I>=C?(B=l,J=d,R=v,he=S,l>=0?(M=c,T=h,D=f,X=u,ie=p,P=g,z=A,F=_):(M=h,T=c,D=u,X=f,ie=g,P=p,z=_,F=A)):(B=c,J=f,R=p,he=A,c>=0?(M=h,T=l,D=u,X=d,ie=g,P=v,z=_,F=S):(M=l,T=h,D=d,X=u,ie=v,P=g,z=S,F=_)),B===0)return null;let K=M/B,re=T/B,de=1/B,Ke=D-K*J,Pe=X-re*J,oe=ie-K*R,Ue=P-re*R,Qe=z-K*he,at=F-re*he,Re=Qe*Ue-at*oe,ht=Ke*at-Pe*Qe,an=oe*Pe-Ue*Ke;if(s){if(Re<0||ht<0||an<0)return null}else if((Re<0||ht<0||an<0)&&(Re>0||ht>0||an>0))return null;let _t=Re+ht+an;if(_t===0)return null;let Nt=de*(Re*J+ht*R+an*he);return(_t>0?Nt<0:Nt>0)?null:this.at(Nt/_t,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ci=class extends ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=$c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},su=new Xt,Rs=new _r,no=new Ei,ru=new q,io=new q,so=new q,ro=new q,Cc=new q,ao=new q,au=new q,oo=new q,Mn=class extends Rn{constructor(e=new bn,t=new ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ao.set(0,0,0);for(let h=0,l=r.length;h<l;h++){let c=o[h],u=r[h];c!==0&&(Cc.fromBufferAttribute(u,e),a?ao.addScaledVector(Cc,c):ao.addScaledVector(Cc.sub(t),c))}t.add(ao)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(r),Rs.copy(e.ray).recast(e.near),!(no.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(no,ru)===null||Rs.origin.distanceToSquared(ru)>(e.far-e.near)**2))&&(su.copy(r).invert(),Rs.copy(e.ray).applyMatrix4(su),!(n.boundingBox!==null&&Rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Rs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,h=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let p=d[g],_=a[p.materialIndex],S=Math.max(p.start,f.start),A=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let x=S,I=A;x<I;x+=3){let C=o.getX(x),M=o.getX(x+1),T=o.getX(x+2);s=lo(this,_,e,n,l,c,u,C,M,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=g,_=v;p<_;p+=3){let S=o.getX(p),A=o.getX(p+1),x=o.getX(p+2);s=lo(this,a,e,n,l,c,u,S,A,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let p=d[g],_=a[p.materialIndex],S=Math.max(p.start,f.start),A=Math.min(h.count,Math.min(p.start+p.count,f.start+f.count));for(let x=S,I=A;x<I;x+=3){let C=x,M=x+1,T=x+2;s=lo(this,_,e,n,l,c,u,C,M,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(h.count,f.start+f.count);for(let p=g,_=v;p<_;p+=3){let S=p,A=p+1,x=p+2;s=lo(this,a,e,n,l,c,u,S,A,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Wf(i,e,t,n,s,r,a,o){let h;if(e.side===kn?h=n.intersectTriangle(a,r,s,!0,o):h=n.intersectTriangle(s,r,a,e.side===xs,o),h===null)return null;oo.copy(o),oo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(oo);return l<t.near||l>t.far?null:{distance:l,point:oo.clone(),object:i}}function lo(i,e,t,n,s,r,a,o,h,l){i.getVertexPosition(o,io),i.getVertexPosition(h,so),i.getVertexPosition(l,ro);let c=Wf(i,e,t,n,io,so,ro,au);if(c){let u=new q;us.getBarycoord(au,io,so,ro,u),s&&(c.uv=us.getInterpolatedAttribute(s,o,h,l,u,new Ce)),r&&(c.uv1=us.getInterpolatedAttribute(r,o,h,l,u,new Ce)),a&&(c.normal=us.getInterpolatedAttribute(a,o,h,l,u,new q),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:h,c:l,normal:new q,materialIndex:0};us.getNormal(io,so,ro,d.normal),c.face=d,c.barycoord=u}return c}var Ls=class extends ni{constructor(e=null,t=1,n=1,s,r,a,o,h,l=Nn,c=Nn,u,d){super(null,a,o,h,l,c,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ds=class extends $n{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ar=new Xt,ou=new Xt,co=[],lu=new _i,Xf=new Xt,Zr=new Mn,$r=new Ei,la=class extends Mn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ds(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Xf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _i),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ar),lu.copy(e.boundingBox).applyMatrix4(ar),this.boundingBox.union(lu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ar),$r.copy(e.boundingSphere).applyMatrix4(ar),this.boundingSphere.union($r)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$r.copy(this.boundingSphere),$r.applyMatrix4(n),e.ray.intersectsSphere($r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ar),ou.multiplyMatrices(n,ar),Zr.matrixWorld=ou,Zr.raycast(e,co);for(let a=0,o=co.length;a<o;a++){let h=co[a];h.instanceId=r,h.object=this,t.push(h)}co.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ls(new Float32Array(s*this.count),s,this.count,dl,vi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,h=s*e;return r[h]=o,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ps=new Ei,qf=new Ce(.5,.5),ho=new q,ds=class{constructor(e=new ti,t=new ti,n=new ti,s=new ti,r=new ti,a=new ti){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],h=r[2],l=r[3],c=r[4],u=r[5],d=r[6],f=r[7],g=r[8],v=r[9],p=r[10],_=r[11],S=r[12],A=r[13],x=r[14],I=r[15];if(s[0].setComponents(l-a,f-c,_-g,I-S).normalize(),s[1].setComponents(l+a,f+c,_+g,I+S).normalize(),s[2].setComponents(l+o,f+u,_+v,I+A).normalize(),s[3].setComponents(l-o,f-u,_-v,I-A).normalize(),n)s[4].setComponents(h,d,p,x).normalize(),s[5].setComponents(l-h,f-d,_-p,I-x).normalize();else if(s[4].setComponents(l-h,f-d,_-p,I-x).normalize(),t===xi)s[5].setComponents(l+h,f+d,_+p,I+x).normalize();else if(t===fr)s[5].setComponents(h,d,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(e){Ps.center.set(0,0,0);let t=qf.distanceTo(e.center);return Ps.radius=.7071067811865476+t,Ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ho.x=s.normal.x>0?e.max.x:e.min.x,ho.y=s.normal.y>0?e.max.y:e.min.y,ho.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ho)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cu=new Xt,No=class i{constructor(){this.coordinateSystem=xi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];cu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ds),n[s].setFromProjectionMatrix(cu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ds),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Uo=class extends ji{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hu=new Xt,Oc=new _r,uo=new Ei,fo=new q,ca=class extends Rn{constructor(e=new bn,t=new Uo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(s),uo.radius+=r,e.ray.intersectsSphere(uo)===!1)return;hu.copy(s).invert(),Oc.copy(e.ray).applyMatrix4(hu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,v=f;g<v;g++){let p=l.getX(g);fo.fromBufferAttribute(u,p),uu(fo,p,h,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,v=f;g<v;g++)fo.fromBufferAttribute(u,g),uu(fo,g,h,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function uu(i,e,t,n,s,r,a){let o=Oc.distanceSqToPoint(i);if(o<t){let h=new q;Oc.closestPointToPoint(i,h),h.applyMatrix4(n);let l=s.ray.origin.distanceTo(h);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ha=class extends ni{constructor(e=[],t=Gs,n,s,r,a,o,h,l,c){super(e,t,n,s,r,a,o,h,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Qi=class extends ni{constructor(e,t,n=Ri,s,r,a,o=Nn,h=Nn,l,c=Ki,u=1){if(c!==Ki&&c!==ns)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,h,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ua=class extends Qi{constructor(e,t=Ri,n=Gs,s,r,a=Nn,o=Nn,h,l=Ki){let c={width:e,height:e,depth:1},u=[c,c,c,c,c,c];super(e,e,t,n,s,r,a,o,h,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},da=class extends ni{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},es=class i extends bn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],l=[],c=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(u,2));function g(v,p,_,S,A,x,I,C,M,T,B){let D=x/M,X=I/T,J=x/2,ie=I/2,P=C/2,R=M+1,z=T+1,F=0,he=0,K=new q;for(let re=0;re<z;re++){let de=re*X-ie;for(let Ke=0;Ke<R;Ke++){let Pe=Ke*D-J;K[v]=Pe*S,K[p]=de*A,K[_]=P,l.push(K.x,K.y,K.z),K[v]=0,K[p]=0,K[_]=C>0?1:-1,c.push(K.x,K.y,K.z),u.push(Ke/M),u.push(1-re/T),F+=1}}for(let re=0;re<T;re++)for(let de=0;de<M;de++){let Ke=d+de+R*re,Pe=d+de+R*(re+1),oe=d+(de+1)+R*(re+1),Ue=d+(de+1)+R*re;h.push(Ke,Pe,Ue),h.push(Pe,oe,Ue),he+=6}o.addGroup(f,he,B),f+=he,d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ns=class i extends bn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],h=[],l=new q,c=new Ce;a.push(0,0,0),o.push(0,0,1),h.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),c.x=(a[d]/e+1)/2,c.y=(a[d+1]/e+1)/2,h.push(c.x,c.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(o,3)),this.setAttribute("uv",new $t(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},yi=class i extends bn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:h};let l=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],d=[],f=[],g=0,v=[],p=n/2,_=0;S(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(c),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function S(){let x=new q,I=new q,C=0,M=(t-e)/n;for(let T=0;T<=r;T++){let B=[],D=T/r,X=D*(t-e)+e;for(let J=0;J<=s;J++){let ie=J/s,P=ie*h+o,R=Math.sin(P),z=Math.cos(P);I.x=X*R,I.y=-D*n+p,I.z=X*z,u.push(I.x,I.y,I.z),x.set(R,M,z).normalize(),d.push(x.x,x.y,x.z),f.push(ie,1-D),B.push(g++)}v.push(B)}for(let T=0;T<s;T++)for(let B=0;B<r;B++){let D=v[B][T],X=v[B+1][T],J=v[B+1][T+1],ie=v[B][T+1];(e>0||B!==0)&&(c.push(D,X,ie),C+=3),(t>0||B!==r-1)&&(c.push(X,J,ie),C+=3)}l.addGroup(_,C,0),_+=C}function A(x){let I=g,C=new Ce,M=new q,T=0,B=x===!0?e:t,D=x===!0?1:-1;for(let J=1;J<=s;J++)u.push(0,p*D,0),d.push(0,D,0),f.push(.5,.5),g++;let X=g;for(let J=0;J<=s;J++){let P=J/s*h+o,R=Math.cos(P),z=Math.sin(P);M.x=B*z,M.y=p*D,M.z=B*R,u.push(M.x,M.y,M.z),d.push(0,D,0),C.x=R*.5+.5,C.y=z*.5*D+.5,f.push(C.x,C.y),g++}for(let J=0;J<s;J++){let ie=I+J,P=X+J;x===!0?c.push(P,P+1,ie):c.push(P+1,P,ie),T+=3}l.addGroup(_,T,x===!0?1:2),_+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},yr=class i extends yi{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fo=class i extends bn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),c(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let A=new q,x=new q,I=new q;for(let C=0;C<t.length;C+=3)f(t[C+0],A),f(t[C+1],x),f(t[C+2],I),h(A,x,I,S)}function h(S,A,x,I){let C=I+1,M=[];for(let T=0;T<=C;T++){M[T]=[];let B=S.clone().lerp(x,T/C),D=A.clone().lerp(x,T/C),X=C-T;for(let J=0;J<=X;J++)J===0&&T===C?M[T][J]=B:M[T][J]=B.clone().lerp(D,J/X)}for(let T=0;T<C;T++)for(let B=0;B<2*(C-T)-1;B++){let D=Math.floor(B/2);B%2===0?(d(M[T][D+1]),d(M[T+1][D]),d(M[T][D])):(d(M[T][D+1]),d(M[T+1][D+1]),d(M[T+1][D]))}}function l(S){let A=new q;for(let x=0;x<r.length;x+=3)A.x=r[x+0],A.y=r[x+1],A.z=r[x+2],A.normalize().multiplyScalar(S),r[x+0]=A.x,r[x+1]=A.y,r[x+2]=A.z}function c(){let S=new q;for(let A=0;A<r.length;A+=3){S.x=r[A+0],S.y=r[A+1],S.z=r[A+2];let x=p(S)/2/Math.PI+.5,I=_(S)/Math.PI+.5;a.push(x,1-I)}g(),u()}function u(){for(let S=0;S<a.length;S+=6){let A=a[S+0],x=a[S+2],I=a[S+4],C=Math.max(A,x,I),M=Math.min(A,x,I);C>.9&&M<.1&&(A<.2&&(a[S+0]+=1),x<.2&&(a[S+2]+=1),I<.2&&(a[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,A){let x=S*3;A.x=e[x+0],A.y=e[x+1],A.z=e[x+2]}function g(){let S=new q,A=new q,x=new q,I=new q,C=new Ce,M=new Ce,T=new Ce;for(let B=0,D=0;B<r.length;B+=9,D+=6){S.set(r[B+0],r[B+1],r[B+2]),A.set(r[B+3],r[B+4],r[B+5]),x.set(r[B+6],r[B+7],r[B+8]),C.set(a[D+0],a[D+1]),M.set(a[D+2],a[D+3]),T.set(a[D+4],a[D+5]),I.copy(S).add(A).add(x).divideScalar(3);let X=p(I);v(C,D+0,S,X),v(M,D+2,A,X),v(T,D+4,x,X)}}function v(S,A,x,I){I<0&&S.x===1&&(a[A]=S.x-1),x.x===0&&x.z===0&&(a[A]=I/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function _(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Lt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,h=r-1,l;for(;o<=h;)if(s=Math.floor(o+(h-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)h=s-1;else{h=s;break}if(s=h,n[s]===a)return s/(r-1);let c=n[s],d=n[s+1]-c,f=(a-c)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),h=t||(a.isVector2?new Ce:new q);return h.copy(o).sub(a).normalize(),h}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new q,s=[],r=[],a=[],o=new q,h=new Xt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new q)}r[0]=new q,a[0]=new q;let l=Number.MAX_VALUE,c=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);c<=l&&(l=c,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(jt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(h.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(jt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(h.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},vr=class extends hi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=h}getPoint(e,t=new Ce){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,h=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=h-this.aX,f=l-this.aY;h=d*c-f*u+this.aX,l=d*u+f*c+this.aY}return n.set(h,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Oo=class extends vr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function mh(){let i=0,e=0,t=0,n=0;function s(r,a,o,h){i=r,e=o,t=-3*r+3*a-2*o-h,n=2*r-2*a+o+h}return{initCatmullRom:function(r,a,o,h,l){s(a,o,l*(o-r),l*(h-a))},initNonuniformCatmullRom:function(r,a,o,h,l,c,u){let d=(a-r)/l-(o-r)/(l+c)+(o-a)/c,f=(o-a)/c-(h-a)/(c+u)+(h-o)/u;d*=c,f*=c,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var du=new q,fu=new q,Rc=new mh,Pc=new mh,Ic=new mh,Mr=class extends hi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new q){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),h=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:h===0&&o===r-1&&(o=r-2,h=1);let l,c;this.closed||o>0?l=s[(o-1)%r]:(fu.subVectors(s[0],s[1]).add(s[0]),l=fu);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(du.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=du),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(c),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Rc.initNonuniformCatmullRom(l.x,u.x,d.x,c.x,g,v,p),Pc.initNonuniformCatmullRom(l.y,u.y,d.y,c.y,g,v,p),Ic.initNonuniformCatmullRom(l.z,u.z,d.z,c.z,g,v,p)}else this.curveType==="catmullrom"&&(Rc.initCatmullRom(l.x,u.x,d.x,c.x,this.tension),Pc.initCatmullRom(l.y,u.y,d.y,c.y,this.tension),Ic.initCatmullRom(l.z,u.z,d.z,c.z,this.tension));return n.set(Rc.calc(h),Pc.calc(h),Ic.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new q().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function pu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,h=i*o;return(2*t-2*n+r+a)*h+(-3*t+3*n-2*r-a)*o+r*i+t}function Yf(i,e){let t=1-i;return t*t*e}function Zf(i,e){return 2*(1-i)*i*e}function $f(i,e){return i*i*e}function jr(i,e,t,n){return Yf(i,e)+Zf(i,t)+$f(i,n)}function Jf(i,e){let t=1-i;return t*t*t*e}function Kf(i,e){let t=1-i;return 3*t*t*i*e}function jf(i,e){return 3*(1-i)*i*i*e}function Qf(i,e){return i*i*i*e}function Qr(i,e,t,n,s){return Jf(i,e)+Kf(i,t)+jf(i,n)+Qf(i,s)}var fa=class extends hi{constructor(e=new Ce,t=new Ce,n=new Ce,s=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ce){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qr(e,s.x,r.x,a.x,o.x),Qr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bo=class extends hi{constructor(e=new q,t=new q,n=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new q){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qr(e,s.x,r.x,a.x,o.x),Qr(e,s.y,r.y,a.y,o.y),Qr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pa=class extends hi{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends hi{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends hi{constructor(e=new Ce,t=new Ce,n=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ce){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(jr(e,s.x,r.x,a.x),jr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ga=class extends hi{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(jr(e,s.x,r.x,a.x),jr(e,s.y,r.y,a.y),jr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends hi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,h=s[a===0?a:a-1],l=s[a],c=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(pu(o,h.x,l.x,c.x,u.x),pu(o,h.y,l.y,c.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ce().fromArray(s))}return this}},zo=Object.freeze({__proto__:null,ArcCurve:Oo,CatmullRomCurve3:Mr,CubicBezierCurve:fa,CubicBezierCurve3:Bo,EllipseCurve:vr,LineCurve:pa,LineCurve3:ko,QuadraticBezierCurve:ma,QuadraticBezierCurve3:ga,SplineCurve:xa}),Go=class extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],h=o.getLength(),l=h===0?0:1-a/h;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,h=a.getPoints(o);for(let l=0;l<h.length;l++){let c=h[l];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new zo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},_a=class extends Go{constructor(e){super(),this.type="Path",this.currentPoint=new Ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new pa(this.currentPoint.clone(),new Ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ma(this.currentPoint.clone(),new Ce(e,t),new Ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new fa(this.currentPoint.clone(),new Ce(e,t),new Ce(n,s),new Ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new xa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+o,t+h,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,h){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,s,r,a,o,h),this}absellipse(e,t,n,s,r,a,o,h){let l=new vr(e,t,n,s,r,a,o,h);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Jn=class extends _a{constructor(e){super(e),this.uuid=Dr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new _a().fromJSON(s))}return this}};function ep(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=hd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,h,l;if(n&&(r=rp(i,e,r,t)),i.length>80*t){o=i[0],h=i[1];let c=o,u=h;for(let d=t;d<s;d+=t){let f=i[d],g=i[d+1];f<o&&(o=f),g<h&&(h=g),f>c&&(c=f),g>u&&(u=g)}l=Math.max(c-o,u-h),l=l!==0?32767/l:0}return ya(r,a,t,o,h,l,0),a}function hd(i,e,t,n,s){let r;if(s===gp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=mu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=mu(a/n|0,i[a],i[a+1],r);return r&&Sr(r,r.next)&&(Ma(r),r=r.next),r}function Us(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Sr(t,t.next)||vn(t.prev,t,t.next)===0)){if(Ma(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ya(i,e,t,n,s,r,a){if(!i)return;!a&&r&&hp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let h=i.prev,l=i.next;if(r?np(i,n,s,r):tp(i)){e.push(h.i,i.i,l.i),Ma(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=ip(Us(i),e),ya(i,e,t,n,s,r,2)):a===2&&sp(i,e,t,n,s,r):ya(Us(i),e,t,n,s,r,1);break}}}function tp(i){let e=i.prev,t=i,n=i.next;if(vn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,h=t.y,l=n.y,c=Math.min(s,r,a),u=Math.min(o,h,l),d=Math.max(s,r,a),f=Math.max(o,h,l),g=n.next;for(;g!==e;){if(g.x>=c&&g.x<=d&&g.y>=u&&g.y<=f&&Jr(s,o,r,h,a,l,g.x,g.y)&&vn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function np(i,e,t,n){let s=i.prev,r=i,a=i.next;if(vn(s,r,a)>=0)return!1;let o=s.x,h=r.x,l=a.x,c=s.y,u=r.y,d=a.y,f=Math.min(o,h,l),g=Math.min(c,u,d),v=Math.max(o,h,l),p=Math.max(c,u,d),_=Bc(f,g,e,t,n),S=Bc(v,p,e,t,n),A=i.prevZ,x=i.nextZ;for(;A&&A.z>=_&&x&&x.z<=S;){if(A.x>=f&&A.x<=v&&A.y>=g&&A.y<=p&&A!==s&&A!==a&&Jr(o,c,h,u,l,d,A.x,A.y)&&vn(A.prev,A,A.next)>=0||(A=A.prevZ,x.x>=f&&x.x<=v&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&Jr(o,c,h,u,l,d,x.x,x.y)&&vn(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;A&&A.z>=_;){if(A.x>=f&&A.x<=v&&A.y>=g&&A.y<=p&&A!==s&&A!==a&&Jr(o,c,h,u,l,d,A.x,A.y)&&vn(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;x&&x.z<=S;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&Jr(o,c,h,u,l,d,x.x,x.y)&&vn(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function ip(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Sr(n,s)&&dd(n,t,t.next,s)&&va(n,s)&&va(s,n)&&(e.push(n.i,t.i,s.i),Ma(t),Ma(t.next),t=i=s),t=t.next}while(t!==i);return Us(t)}function sp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&fp(a,o)){let h=fd(a,o);a=Us(a,a.next),h=Us(h,h.next),ya(a,e,t,n,s,r,0),ya(h,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function rp(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,h=r<a-1?e[r+1]*n:i.length,l=hd(i,o,h,n,!1);l===l.next&&(l.steiner=!0),s.push(dp(l))}s.sort(ap);for(let r=0;r<s.length;r++)t=op(s[r],t);return t}function ap(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function op(i,e){let t=lp(i,e);if(!t)return e;let n=fd(t,i);return Us(n,n.next),Us(t,t.next)}function lp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Sr(i,t))return t;do{if(Sr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,h=a.x,l=a.y,c=1/0;t=a;do{if(n>=t.x&&t.x>=h&&n!==t.x&&ud(s<l?n:r,s,h,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);va(t,i)&&(u<c||u===c&&(t.x>a.x||t.x===a.x&&cp(a,t)))&&(a=t,c=u)}t=t.next}while(t!==o);return a}function cp(i,e){return vn(i.prev,i,e.prev)<0&&vn(e.next,i,i.next)<0}function hp(i,e,t,n){let s=i;do s.z===0&&(s.z=Bc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,up(s)}function up(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let h=t;for(;o>0||h>0&&a;)o!==0&&(h===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,h--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Bc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function dp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ud(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Jr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&ud(i,e,t,n,s,r,a,o)}function fp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!pp(i,e)&&(va(i,e)&&va(e,i)&&mp(i,e)&&(vn(i.prev,i,e.prev)||vn(i,e.prev,e))||Sr(i,e)&&vn(i.prev,i,i.next)>0&&vn(e.prev,e,e.next)>0)}function vn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Sr(i,e){return i.x===e.x&&i.y===e.y}function dd(i,e,t,n){let s=mo(vn(i,e,t)),r=mo(vn(i,e,n)),a=mo(vn(t,n,i)),o=mo(vn(t,n,e));return!!(s!==r&&a!==o||s===0&&po(i,t,e)||r===0&&po(i,n,e)||a===0&&po(t,i,n)||o===0&&po(t,e,n))}function po(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function mo(i){return i>0?1:i<0?-1:0}function pp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&dd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function va(i,e){return vn(i.prev,i,i.next)<0?vn(i,e,i.next)>=0&&vn(i,i.prev,e)>=0:vn(i,e,i.prev)<0||vn(i,i.next,e)<0}function mp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function fd(i,e){let t=kc(i.i,i.x,i.y),n=kc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function mu(i,e,t,n){let s=kc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ma(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function kc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var zc=class{static triangulate(e,t,n=2){return ep(e,t,n)}},Oi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];gu(e),xu(n,e);let a=e.length;t.forEach(gu);for(let h=0;h<t.length;h++)s.push(a),a+=t[h].length,xu(n,t[h]);let o=zc.triangulate(n,s);for(let h=0;h<o.length;h+=3)r.push(o.slice(h,h+3));return r}};function gu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function xu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ts=class i extends bn{constructor(e=new Jn([new Ce(.5,.5),new Ce(-.5,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,h=e.length;o<h;o++){let l=e[o];a(l)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function a(o){let h=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:xp,A,x=!1,I,C,M,T;if(_){A=_.getSpacedPoints(c),x=!0,d=!1;let xe=_.isCatmullRomCurve3?_.closed:!1;I=_.computeFrenetFrames(c,xe),C=new q,M=new q,T=new q}d||(p=0,f=0,g=0,v=0);let B=o.extractPoints(l),D=B.shape,X=B.holes;if(!Oi.isClockWise(D)){D=D.reverse();for(let xe=0,De=X.length;xe<De;xe++){let Ie=X[xe];Oi.isClockWise(Ie)&&(X[xe]=Ie.reverse())}}function ie(xe){let Ie=10000000000000001e-36,We=xe[0];for(let Ne=1;Ne<=xe.length;Ne++){let Ct=Ne%xe.length,dt=xe[Ct],Ht=dt.x-We.x,Gt=dt.y-We.y,Qt=Ht*Ht+Gt*Gt,Z=Math.max(Math.abs(dt.x),Math.abs(dt.y),Math.abs(We.x),Math.abs(We.y)),gn=Ie*Z*Z;if(Qt<=gn){xe.splice(Ct,1),Ne--;continue}We=dt}}ie(D),X.forEach(ie);let P=X.length,R=D;for(let xe=0;xe<P;xe++){let De=X[xe];D=D.concat(De)}function z(xe,De,Ie){return De||Dt("ExtrudeGeometry: vec does not exist"),xe.clone().addScaledVector(De,Ie)}let F=D.length;function he(xe,De,Ie){let We,Ne,Ct,dt=xe.x-De.x,Ht=xe.y-De.y,Gt=Ie.x-xe.x,Qt=Ie.y-xe.y,Z=dt*dt+Ht*Ht,gn=dt*Qt-Ht*Gt;if(Math.abs(gn)>Number.EPSILON){let zt=Math.sqrt(Z),en=Math.sqrt(Gt*Gt+Qt*Qt),ke=De.x-Ht/zt,on=De.y+dt/zt,yt=Ie.x-Qt/en,ze=Ie.y+Gt/en,L=((yt-ke)*Qt-(ze-on)*Gt)/(dt*Qt-Ht*Gt);We=ke+dt*L-xe.x,Ne=on+Ht*L-xe.y;let w=We*We+Ne*Ne;if(w<=2)return new Ce(We,Ne);Ct=Math.sqrt(w/2)}else{let zt=!1;dt>Number.EPSILON?Gt>Number.EPSILON&&(zt=!0):dt<-Number.EPSILON?Gt<-Number.EPSILON&&(zt=!0):Math.sign(Ht)===Math.sign(Qt)&&(zt=!0),zt?(We=-Ht,Ne=dt,Ct=Math.sqrt(Z)):(We=dt,Ne=Ht,Ct=Math.sqrt(Z/2))}return new Ce(We/Ct,Ne/Ct)}let K=[];for(let xe=0,De=R.length,Ie=De-1,We=xe+1;xe<De;xe++,Ie++,We++)Ie===De&&(Ie=0),We===De&&(We=0),K[xe]=he(R[xe],R[Ie],R[We]);let re=[],de,Ke=K.concat();for(let xe=0,De=P;xe<De;xe++){let Ie=X[xe];de=[];for(let We=0,Ne=Ie.length,Ct=Ne-1,dt=We+1;We<Ne;We++,Ct++,dt++)Ct===Ne&&(Ct=0),dt===Ne&&(dt=0),de[We]=he(Ie[We],Ie[Ct],Ie[dt]);re.push(de),Ke=Ke.concat(de)}let Pe;if(p===0)Pe=Oi.triangulateShape(R,X);else{let xe=[],De=[];for(let Ie=0;Ie<p;Ie++){let We=Ie/p,Ne=f*Math.cos(We*Math.PI/2),Ct=g*Math.sin(We*Math.PI/2)+v;for(let dt=0,Ht=R.length;dt<Ht;dt++){let Gt=z(R[dt],K[dt],Ct);ht(Gt.x,Gt.y,-Ne),We===0&&xe.push(Gt)}for(let dt=0,Ht=P;dt<Ht;dt++){let Gt=X[dt];de=re[dt];let Qt=[];for(let Z=0,gn=Gt.length;Z<gn;Z++){let zt=z(Gt[Z],de[Z],Ct);ht(zt.x,zt.y,-Ne),We===0&&Qt.push(zt)}We===0&&De.push(Qt)}}Pe=Oi.triangulateShape(xe,De)}let oe=Pe.length,Ue=g+v;for(let xe=0;xe<F;xe++){let De=d?z(D[xe],Ke[xe],Ue):D[xe];x?(M.copy(I.normals[0]).multiplyScalar(De.x),C.copy(I.binormals[0]).multiplyScalar(De.y),T.copy(A[0]).add(M).add(C),ht(T.x,T.y,T.z)):ht(De.x,De.y,0)}for(let xe=1;xe<=c;xe++)for(let De=0;De<F;De++){let Ie=d?z(D[De],Ke[De],Ue):D[De];x?(M.copy(I.normals[xe]).multiplyScalar(Ie.x),C.copy(I.binormals[xe]).multiplyScalar(Ie.y),T.copy(A[xe]).add(M).add(C),ht(T.x,T.y,T.z)):ht(Ie.x,Ie.y,u/c*xe)}for(let xe=p-1;xe>=0;xe--){let De=xe/p,Ie=f*Math.cos(De*Math.PI/2),We=g*Math.sin(De*Math.PI/2)+v;for(let Ne=0,Ct=R.length;Ne<Ct;Ne++){let dt=z(R[Ne],K[Ne],We);ht(dt.x,dt.y,u+Ie)}for(let Ne=0,Ct=X.length;Ne<Ct;Ne++){let dt=X[Ne];de=re[Ne];for(let Ht=0,Gt=dt.length;Ht<Gt;Ht++){let Qt=z(dt[Ht],de[Ht],We);x?ht(Qt.x,Qt.y+A[c-1].y,A[c-1].x+Ie):ht(Qt.x,Qt.y,u+Ie)}}}Qe(),at();function Qe(){let xe=s.length/3;if(d){let De=0,Ie=F*De;for(let We=0;We<oe;We++){let Ne=Pe[We];an(Ne[2]+Ie,Ne[1]+Ie,Ne[0]+Ie)}De=c+p*2,Ie=F*De;for(let We=0;We<oe;We++){let Ne=Pe[We];an(Ne[0]+Ie,Ne[1]+Ie,Ne[2]+Ie)}}else{for(let De=0;De<oe;De++){let Ie=Pe[De];an(Ie[2],Ie[1],Ie[0])}for(let De=0;De<oe;De++){let Ie=Pe[De];an(Ie[0]+F*c,Ie[1]+F*c,Ie[2]+F*c)}}n.addGroup(xe,s.length/3-xe,0)}function at(){let xe=s.length/3,De=0;Re(R,De),De+=R.length;for(let Ie=0,We=X.length;Ie<We;Ie++){let Ne=X[Ie];Re(Ne,De),De+=Ne.length}n.addGroup(xe,s.length/3-xe,1)}function Re(xe,De){let Ie=xe.length;for(;--Ie>=0;){let We=Ie,Ne=Ie-1;Ne<0&&(Ne=xe.length-1);for(let Ct=0,dt=c+p*2;Ct<dt;Ct++){let Ht=F*Ct,Gt=F*(Ct+1),Qt=De+We+Ht,Z=De+Ne+Ht,gn=De+Ne+Gt,zt=De+We+Gt;_t(Qt,Z,gn,zt)}}}function ht(xe,De,Ie){h.push(xe),h.push(De),h.push(Ie)}function an(xe,De,Ie){Nt(xe),Nt(De),Nt(Ie);let We=s.length/3,Ne=S.generateTopUV(n,s,We-3,We-2,We-1);Vt(Ne[0]),Vt(Ne[1]),Vt(Ne[2])}function _t(xe,De,Ie,We){Nt(xe),Nt(De),Nt(We),Nt(De),Nt(Ie),Nt(We);let Ne=s.length/3,Ct=S.generateSideWallUV(n,s,Ne-6,Ne-3,Ne-2,Ne-1);Vt(Ct[0]),Vt(Ct[1]),Vt(Ct[3]),Vt(Ct[1]),Vt(Ct[2]),Vt(Ct[3])}function Nt(xe){s.push(h[xe*3+0]),s.push(h[xe*3+1]),s.push(h[xe*3+2])}function Vt(xe){r.push(xe.x),r.push(xe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return _p(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new zo[s.type]().fromJSON(s)),new i(n,e.options)}},xp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],h=e[n*3+1],l=e[s*3],c=e[s*3+1];return[new Ce(r,a),new Ce(o,h),new Ce(l,c)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],h=e[t*3+2],l=e[n*3],c=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],v=e[r*3],p=e[r*3+1],_=e[r*3+2];return Math.abs(o-c)<Math.abs(a-l)?[new Ce(a,1-h),new Ce(l,1-u),new Ce(d,1-g),new Ce(v,1-_)]:[new Ce(o,1-h),new Ce(c,1-u),new Ce(f,1-g),new Ce(p,1-_)]}};function _p(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Sa=class i extends Fo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},br=class i extends bn{constructor(e=[new Ce(0,-.5),new Ce(.5,0),new Ce(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=jt(s,0,Math.PI*2);let r=[],a=[],o=[],h=[],l=[],c=1/t,u=new q,d=new Ce,f=new q,g=new q,v=new q,p=0,_=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:p=e[S+1].x-e[S].x,_=e[S+1].y-e[S].y,f.x=_*1,f.y=-p,f.z=_*0,v.copy(f),f.normalize(),h.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),h.push(v.x,v.y,v.z);break;default:p=e[S+1].x-e[S].x,_=e[S+1].y-e[S].y,f.x=_*1,f.y=-p,f.z=_*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),h.push(f.x,f.y,f.z),v.copy(g)}for(let S=0;S<=t;S++){let A=n+S*c*s,x=Math.sin(A),I=Math.cos(A);for(let C=0;C<=e.length-1;C++){u.x=e[C].x*x,u.y=e[C].y,u.z=e[C].x*I,a.push(u.x,u.y,u.z),d.x=S/t,d.y=C/(e.length-1),o.push(d.x,d.y);let M=h[3*C+0]*x,T=h[3*C+1],B=h[3*C+0]*I;l.push(M,T,B)}}for(let S=0;S<t;S++)for(let A=0;A<e.length-1;A++){let x=A+S*e.length,I=x,C=x+e.length,M=x+e.length+1,T=x+1;r.push(I,C,T),r.push(M,T,C)}this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("uv",new $t(o,2)),this.setAttribute("normal",new $t(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var ui=class i extends bn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),h=Math.floor(s),l=o+1,c=h+1,u=e/o,d=t/h,f=[],g=[],v=[],p=[];for(let _=0;_<c;_++){let S=_*d-a;for(let A=0;A<l;A++){let x=A*u-r;g.push(x,-S,0),v.push(0,0,1),p.push(A/o),p.push(1-_/h)}}for(let _=0;_<h;_++)for(let S=0;S<o;S++){let A=S+l*_,x=S+l*(_+1),I=S+1+l*(_+1),C=S+1+l*_;f.push(A,x,C),f.push(x,I,C)}this.setIndex(f),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(v,3)),this.setAttribute("uv",new $t(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Fs=class i extends bn{constructor(e=new Jn([new Ce(0,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,h=0;if(Array.isArray(e)===!1)l(e);else for(let c=0;c<e.length;c++)l(e[c]),this.addGroup(o,h,c),o+=h,h=0;this.setIndex(n),this.setAttribute("position",new $t(s,3)),this.setAttribute("normal",new $t(r,3)),this.setAttribute("uv",new $t(a,2));function l(c){let u=s.length/3,d=c.extractPoints(t),f=d.shape,g=d.holes;Oi.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,_=g.length;p<_;p++){let S=g[p];Oi.isClockWise(S)===!0&&(g[p]=S.reverse())}let v=Oi.triangulateShape(f,g);for(let p=0,_=g.length;p<_;p++){let S=g[p];f=f.concat(S)}for(let p=0,_=f.length;p<_;p++){let S=f[p];s.push(S.x,S.y,0),r.push(0,0,1),a.push(S.x,S.y)}for(let p=0,_=v.length;p<_;p++){let S=v[p],A=S[0]+u,x=S[1]+u,I=S[2]+u;n.push(A,x,I),h+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return yp(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function yp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Os=class i extends bn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let h=Math.min(a+o,Math.PI),l=0,c=[],u=new q,d=new q,f=[],g=[],v=[],p=[];for(let _=0;_<=n;_++){let S=[],A=_/n,x=a+A*o,I=e*Math.cos(x),C=Math.sqrt(e*e-I*I),M=0;_===0&&a===0?M=.5/t:_===n&&h===Math.PI&&(M=-.5/t);for(let T=0;T<=t;T++){let B=T/t,D=s+B*r;u.x=-C*Math.cos(D),u.y=I,u.z=C*Math.sin(D),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(B+M,1-A),S.push(l++)}c.push(S)}for(let _=0;_<n;_++)for(let S=0;S<t;S++){let A=c[_][S+1],x=c[_][S],I=c[_+1][S],C=c[_+1][S+1];(_!==0||a>0)&&f.push(A,x,C),(_!==n-1||h<Math.PI)&&f.push(x,I,C)}this.setIndex(f),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(v,3)),this.setAttribute("uv",new $t(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var wr=class i extends bn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let h=[],l=[],c=[],u=[],d=new q,f=new q,g=new q;for(let v=0;v<=n;v++){let p=a+v/n*o;for(let _=0;_<=s;_++){let S=_/s*r;f.x=(e+t*Math.cos(p))*Math.cos(S),f.y=(e+t*Math.cos(p))*Math.sin(S),f.z=t*Math.sin(p),l.push(f.x,f.y,f.z),d.x=e*Math.cos(S),d.y=e*Math.sin(S),g.subVectors(f,d).normalize(),c.push(g.x,g.y,g.z),u.push(_/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=s;p++){let _=(s+1)*v+p-1,S=(s+1)*(v-1)+p-1,A=(s+1)*(v-1)+p,x=(s+1)*v+p;h.push(_,S,x),h.push(S,A,x)}this.setIndex(h),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var ba=class i extends bn{constructor(e=new ga(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new q,h=new q,l=new Ce,c=new q,u=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function v(){for(let A=0;A<t;A++)p(A);p(r===!1?t:0),S(),_()}function p(A){c=e.getPointAt(A/t,c);let x=a.normals[A],I=a.binormals[A];for(let C=0;C<=s;C++){let M=C/s*Math.PI*2,T=Math.sin(M),B=-Math.cos(M);h.x=B*x.x+T*I.x,h.y=B*x.y+T*I.y,h.z=B*x.z+T*I.z,h.normalize(),d.push(h.x,h.y,h.z),o.x=c.x+n*h.x,o.y=c.y+n*h.y,o.z=c.z+n*h.z,u.push(o.x,o.y,o.z)}}function _(){for(let A=1;A<=t;A++)for(let x=1;x<=s;x++){let I=(s+1)*(A-1)+(x-1),C=(s+1)*A+(x-1),M=(s+1)*A+x,T=(s+1)*(A-1)+x;g.push(I,C,T),g.push(C,M,T)}}function S(){for(let A=0;A<=t;A++)for(let x=0;x<=s;x++)l.x=A/t,l.y=x/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new zo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Hs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(_u(s))s.isRenderTargetTexture?(Lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(_u(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function qn(i){let e={};for(let t=0;t<i.length;t++){let n=Hs(i[t]);for(let s in n)e[s]=n[s]}return e}function _u(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function vp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function gh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nn.workingColorSpace}var pd={clone:Hs,merge:qn},Mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ii=class extends ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mp,this.fragmentShader=Sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hs(e.uniforms),this.uniformsGroups=vp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"v3":this.uniforms[n].value=new q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new yn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Xt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Vo=class extends ii{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ki=class extends ji{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ql,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ho=class extends ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wo=class extends ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function or(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function go(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var fs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xo=class extends fs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nc,endingEnd:Nc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],h=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Uc:r=e,o=2*t-n;break;case Fc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Uc:a=e,h=2*n-t;break;case Fc:a=1,h=n+s[1]-s[0];break;default:a=e-1,h=t}let l=(n-t)*.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(h-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=e*o,l=h-o,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),v=g*g,p=v*g,_=-d*p+2*d*v-d*g,S=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*g+1,A=(-1-f)*p+(1.5+f)*v+.5*g,x=f*p-f*v;for(let I=0;I!==o;++I)r[I]=_*a[c+I]+S*a[l+I]+A*a[h+I]+x*a[u+I];return r}},qo=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=e*o,l=h-o,c=(n-t)/(s-t),u=1-c;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[h+d]*c;return r}},Yo=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Zo=class extends fs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=e*o,l=h-o,c=this.inTangents,u=this.outTangents;if(!c||!u){let g=(n-t)/(s-t),v=1-g;for(let p=0;p!==o;++p)r[p]=a[l+p]*v+a[h+p]*g;return r}let d=o*2,f=e-1;for(let g=0;g!==o;++g){let v=a[l+g],p=a[h+g],_=f*d+g*2,S=u[_],A=u[_+1],x=e*d+g*2,I=c[x],C=c[x+1],M=wp(n,t,S,I,s);r[g]=md(M,v,A,C,p)}return r}};function md(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function bp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function wp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=md(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let h=bp(r,e,t,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-o/h))}return r}var di=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=or(t,this.TimeBufferType),this.values=or(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:or(e.times,Array),values:or(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),go(e.settings)&&(n.settings={inTangents:or(e.settings.inTangents,Array),outTangents:or(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Zo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ea:t=this.InterpolantFactoryMethodDiscrete;break;case Ro:t=this.InterpolantFactoryMethodLinear;break;case yo:t=this.InterpolantFactoryMethodSmooth;break;case Dc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Lt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ea;case this.InterpolantFactoryMethodLinear:return Ro;case this.InterpolantFactoryMethodSmooth:return yo;case this.InterpolantFactoryMethodBezier:return Dc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;go(this.settings)&&(yu(this.settings.inTangents,e),yu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;go(this.settings)&&(vu(this.settings.inTangents,e),vu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Dt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Dt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let h=n[o];if(typeof h=="number"&&isNaN(h)){Dt("KeyframeTrack: Time is not a valid number.",this,o,h),e=!1;break}if(a!==null&&a>h){Dt("KeyframeTrack: Out of order keys.",this,o,h,a),e=!1;break}a=h}if(s!==void 0&&wf(s))for(let o=0,h=s.length;o!==h;++o){let l=s[o];if(isNaN(l)){Dt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===yo,r=e.length-1,a=1;for(let o=1;o<r;++o){let h=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(s)h=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[f+g]){h=!0;break}}}if(h){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,h=a*n,l=0;l!==n;++l)t[h+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,go(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function vu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}di.prototype.ValueTypeName="";di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=Ro;var ps=class extends di{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=ea;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends di{constructor(e,t,n,s){super(e,t,n,s)}};$o.prototype.ValueTypeName="color";var Jo=class extends di{constructor(e,t,n,s){super(e,t,n,s)}};Jo.prototype.ValueTypeName="number";var Ko=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=(n-t)/(s-t),l=e*o;for(let c=l+o;l!==c;l+=4)oi.slerpFlat(r,0,a,l-o,a,l,h);return r}},wa=class extends di{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ko(this.times,this.values,this.getValueSize(),e)}};wa.prototype.ValueTypeName="quaternion";wa.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends di{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=ea;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends di{constructor(e,t,n,s){super(e,t,n,s)}};jo.prototype.ValueTypeName="vector";var Qo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,h,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),h?h(c):c},this.setURLModifier=function(c){return h=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gd=new Qo,el=class{constructor(e){this.manager=e!==void 0?e:gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};el.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ta=class extends Rn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Tr=class extends Ta{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Lc=new Xt,Mu=new q,Su=new q,tl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ds,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new yn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Mu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mu),Su.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Su),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Lc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Lc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,h=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===fr||e.reversedDepth?t.set(.5*a,0,0,.5*a+h,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+h,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Lc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},xo=new q,_o=new oi,Fi=new q,Aa=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xo,_o,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xo,_o,Fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(xo,_o,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xo,_o,Fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},hs=new q,bu=new Ce,wu=new Ce,Hn=class extends Aa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Po*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Po*2*Math.atan(Math.tan(lc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,bu,wu),t.subVectors(wu,bu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/h,t-=a.offsetY*n/l,s*=a.width/h,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ea=class extends Aa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,h=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=c*this.view.offsetY,h=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gc=class extends tl{constructor(){super(new Ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gs=class extends Ta{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new Gc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var lr=-90,cr=1,Ar=class extends Rn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Hn(lr,cr,e,t);s.layers=this.layers,this.add(s);let r=new Hn(lr,cr,e,t);r.layers=this.layers,this.add(r);let a=new Hn(lr,cr,e,t);a.layers=this.layers,this.add(a);let o=new Hn(lr,cr,e,t);o.layers=this.layers,this.add(o);let h=new Hn(lr,cr,e,t);h.layers=this.layers,this.add(h);let l=new Hn(lr,cr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,h]=t;for(let l of t)this.remove(l);if(e===xi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,h,l,c]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},nl=class extends Hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var xh="\\[\\]\\.:\\/",Tp=new RegExp("["+xh+"]","g"),_h="[^"+xh+"]",Ap="[^"+xh.replace("\\.","")+"]",Ep=/((?:WC+[\/:])*)/.source.replace("WC",_h),Cp=/(WCOD+)?/.source.replace("WCOD",Ap),Rp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_h),Pp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_h),Ip=new RegExp("^"+Ep+Cp+Rp+Pp+"$"),Lp=["material","materials","bones","map"],Vc=class{constructor(e,t,n){let s=n||xn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Tp,"")}static parseTrackName(e){let t=Ip.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Lp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let h=n(o.children);if(h)return h}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Dt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xn.Composite=Vc;xn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xn.prototype.GetterByBindingType=[xn.prototype._getValue_direct,xn.prototype._getValue_array,xn.prototype._getValue_arrayElement,xn.prototype._getValue_toArray];xn.prototype.SetterByBindingTypeAndVersioning=[[xn.prototype._setValue_direct,xn.prototype._setValue_direct_setNeedsUpdate,xn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xn.prototype._setValue_array,xn.prototype._setValue_array_setNeedsUpdate,xn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xn.prototype._setValue_arrayElement,xn.prototype._setValue_arrayElement_setNeedsUpdate,xn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xn.prototype._setValue_fromArray,xn.prototype._setValue_fromArray_setNeedsUpdate,xn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Y_=new Float32Array(1);var Tu=new Xt,Ca=class{constructor(e,t,n=0,s=1/0){this.ray=new _r(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Dt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Tu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tu),this}intersectObject(e,t=!0,n=[]){return Hc(e,this,n,t),n.sort(Au),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Hc(e[s],this,n,t);return n.sort(Au),n}};function Au(i,e){return i.distance-e.distance}function Hc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Hc(r[a],e,t,!0)}}var wh=class wh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};wh.prototype.isMatrix2=!0;var Wc=wh;function yh(i,e,t,n){let s=Dp(n);switch(t){case oh:return i*e;case dl:return i*e/s.components*s.byteLength;case fl:return i*e/s.components*s.byteLength;case _s:return i*e*2/s.components*s.byteLength;case pl:return i*e*2/s.components*s.byteLength;case lh:return i*e*3/s.components*s.byteLength;case Ii:return i*e*4/s.components*s.byteLength;case ml:return i*e*4/s.components*s.byteLength;case Ia:case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Da:case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xl:case yl:return Math.max(i,16)*Math.max(e,8)/4;case gl:case _l:return Math.max(i,8)*Math.max(e,8)/2;case vl:case Ml:case bl:case wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sl:case Ua:case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case zl:case Gl:case Vl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Hl:case Wl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Fa:case Xl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dp(i){switch(i){case si:case ih:return{byteLength:1,components:1};case Lr:case sh:case Pi:return{byteLength:2,components:1};case hl:case ul:return{byteLength:2,components:4};case Ri:case cl:case vi:return{byteLength:4,components:1};case rh:case ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Bd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Up(i){let e=new WeakMap;function t(o,h){let l=o.array,c=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(h,d),i.bufferData(h,l,c),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,h,l){let c=h.array,u=h.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,c);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];i.bufferSubData(l,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=e.get(o);h&&(i.deleteBuffer(h.buffer),e.delete(o))}function a(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,h));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,h),l.version=o.version}}return{get:s,remove:r,update:a}}var Fp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Op=`#ifdef USE_ALPHAHASH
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
#endif`,Bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vp=`#ifdef USE_AOMAP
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
#endif`,Hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wp=`#ifdef USE_BATCHING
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
#endif`,Xp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$p=`#ifdef USE_IRIDESCENCE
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
#endif`,Jp=`#ifdef USE_BUMPMAP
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,rm=`#define PI 3.141592653589793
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
} // validated`,am=`vec3 transformedNormal = objectNormal;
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
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,um="gl_FragColor = linearToOutputTexel( gl_FragColor );",dm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ym=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sm=`#ifdef USE_GRADIENTMAP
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
}`,bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Am=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Em=`#ifdef USE_ENVMAP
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
				#ifdef ENVMAP_TYPE_PMREM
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
#endif`,Cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lm=`PhysicalMaterial material;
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
#endif`,Dm=`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,Nm=`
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Um=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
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
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Om=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
#endif`,Bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xm=`#if defined( USE_POINTS_UV )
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
#endif`,qm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ym=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$m=`#if defined( USE_MORPHCOLORS )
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
#endif`,Jm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`#ifdef USE_MORPHTARGETS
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
#endif`,jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,e0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,s0=`#ifdef USE_NORMALMAP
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
#endif`,r0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,u0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,v0=`float getShadowMask() {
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
}`,M0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S0=`#ifdef USE_SKINNING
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
#endif`,b0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w0=`#ifdef USE_SKINNING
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
#endif`,T0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,E0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,R0=`#ifdef USE_TRANSMISSION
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
#endif`,P0=`#ifdef USE_TRANSMISSION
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F0=`uniform sampler2D t2D;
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
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`#include <common>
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
}`,V0=`#if DEPTH_PACKING == 3200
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
}`,H0=`#define DISTANCE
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
}`,W0=`#define DISTANCE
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
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`uniform float scale;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,$0=`#include <common>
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
}`,J0=`uniform vec3 diffuse;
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
}`,K0=`#define LAMBERT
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
}`,j0=`#define LAMBERT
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
}`,Q0=`#define MATCAP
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
}`,eg=`#define MATCAP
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
}`,tg=`#define NORMAL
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
}`,ng=`#define NORMAL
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
}`,ig=`#define PHONG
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
}`,sg=`#define PHONG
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
}`,rg=`#define STANDARD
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
}`,ag=`#define STANDARD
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
}`,og=`#define TOON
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
}`,lg=`#define TOON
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
}`,cg=`uniform float size;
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
}`,hg=`uniform vec3 diffuse;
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
}`,ug=`#include <common>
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
}`,dg=`uniform vec3 color;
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
}`,fg=`uniform float rotation;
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
}`,pg=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Fp,alphahash_pars_fragment:Op,alphamap_fragment:Bp,alphamap_pars_fragment:kp,alphatest_fragment:zp,alphatest_pars_fragment:Gp,aomap_fragment:Vp,aomap_pars_fragment:Hp,batching_pars_vertex:Wp,batching_vertex:Xp,begin_vertex:qp,beginnormal_vertex:Yp,bsdfs:Zp,iridescence_fragment:$p,bumpmap_pars_fragment:Jp,clipping_planes_fragment:Kp,clipping_planes_pars_fragment:jp,clipping_planes_pars_vertex:Qp,clipping_planes_vertex:em,color_fragment:tm,color_pars_fragment:nm,color_pars_vertex:im,color_vertex:sm,common:rm,defaultnormal_vertex:am,displacementmap_pars_vertex:om,displacementmap_vertex:lm,emissivemap_fragment:cm,emissivemap_pars_fragment:hm,colorspace_fragment:um,colorspace_pars_fragment:dm,envmap_fragment:fm,envmap_common_pars_fragment:pm,envmap_pars_fragment:mm,envmap_pars_vertex:gm,envmap_physical_pars_fragment:Em,envmap_vertex:xm,fog_vertex:_m,fog_pars_vertex:ym,fog_fragment:vm,fog_pars_fragment:Mm,gradientmap_pars_fragment:Sm,lightmap_pars_fragment:bm,lights_lambert_fragment:wm,lights_lambert_pars_fragment:Tm,lights_pars_begin:Am,lights_toon_fragment:Cm,lights_toon_pars_fragment:Rm,lights_phong_fragment:Pm,lights_phong_pars_fragment:Im,lights_physical_fragment:Lm,lights_physical_pars_fragment:Dm,lights_fragment_begin:Nm,lights_fragment_maps:Um,lights_fragment_end:Fm,lightprobes_pars_fragment:Om,logdepthbuf_fragment:Bm,logdepthbuf_pars_fragment:km,logdepthbuf_pars_vertex:zm,logdepthbuf_vertex:Gm,map_fragment:Vm,map_pars_fragment:Hm,map_particle_fragment:Wm,map_particle_pars_fragment:Xm,metalnessmap_fragment:qm,metalnessmap_pars_fragment:Ym,morphinstance_vertex:Zm,morphcolor_vertex:$m,morphnormal_vertex:Jm,morphtarget_pars_vertex:Km,morphtarget_vertex:jm,normal_fragment_begin:Qm,normal_fragment_maps:e0,normal_pars_fragment:t0,normal_pars_vertex:n0,normal_vertex:i0,normalmap_pars_fragment:s0,clearcoat_normal_fragment_begin:r0,clearcoat_normal_fragment_maps:a0,clearcoat_pars_fragment:o0,iridescence_pars_fragment:l0,opaque_fragment:c0,packing:h0,premultiplied_alpha_fragment:u0,project_vertex:d0,dithering_fragment:f0,dithering_pars_fragment:p0,roughnessmap_fragment:m0,roughnessmap_pars_fragment:g0,shadowmap_pars_fragment:x0,shadowmap_pars_vertex:_0,shadowmap_vertex:y0,shadowmask_pars_fragment:v0,skinbase_vertex:M0,skinning_pars_vertex:S0,skinning_vertex:b0,skinnormal_vertex:w0,specularmap_fragment:T0,specularmap_pars_fragment:A0,tonemapping_fragment:E0,tonemapping_pars_fragment:C0,transmission_fragment:R0,transmission_pars_fragment:P0,uv_pars_fragment:I0,uv_pars_vertex:L0,uv_vertex:D0,worldpos_vertex:N0,background_vert:U0,background_frag:F0,backgroundCube_vert:O0,backgroundCube_frag:B0,cube_vert:k0,cube_frag:z0,depth_vert:G0,depth_frag:V0,distance_vert:H0,distance_frag:W0,equirect_vert:X0,equirect_frag:q0,linedashed_vert:Y0,linedashed_frag:Z0,meshbasic_vert:$0,meshbasic_frag:J0,meshlambert_vert:K0,meshlambert_frag:j0,meshmatcap_vert:Q0,meshmatcap_frag:eg,meshnormal_vert:tg,meshnormal_frag:ng,meshphong_vert:ig,meshphong_frag:sg,meshphysical_vert:rg,meshphysical_frag:ag,meshtoon_vert:og,meshtoon_frag:lg,points_vert:cg,points_frag:hg,shadow_vert:ug,shadow_frag:dg,sprite_vert:fg,sprite_frag:pg},st={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},Vi={basic:{uniforms:qn([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:qn([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:qn([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:qn([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:qn([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new qt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:qn([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:qn([st.points,st.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:qn([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:qn([st.common,st.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:qn([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:qn([st.sprite,st.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:qn([st.common,st.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:qn([st.lights,st.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Vi.physical={uniforms:qn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Yl={r:0,b:0,g:0},mg=new Xt,kd=new Ft;kd.set(-1,0,0,0,1,0,0,0,1);function gg(i,e,t,n,s,r){let a=new qt(0),o=s===!0?0:1,h,l,c=null,u=0,d=null;function f(S){let A=S.isScene===!0?S.background:null;if(A&&A.isTexture){let x=S.backgroundBlurriness>0;A=e.get(A,x)}return A}function g(S){let A=!1,x=f(S);x===null?p(a,o):x&&x.isColor&&(p(x,1),A=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?t.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(S,A){let x=f(A);x&&x.isCubeTexture?(l===void 0&&(l=new Mn(new es(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:Hs(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(I,C,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(mg.makeRotationFromEuler(A.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(kd),l.material.toneMapped=nn.getTransfer(x.colorSpace)!==hn,(c!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,c=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(h===void 0&&(h=new Mn(new ui(2,2),new ii({name:"BackgroundMaterial",uniforms:Hs(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=x,h.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,h.material.toneMapped=nn.getTransfer(x.colorSpace)!==hn,x.matrixAutoUpdate===!0&&x.updateMatrix(),h.material.uniforms.uvTransform.value.copy(x.matrix),(c!==x||u!==x.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,c=x,u=x.version,d=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function p(S,A){S.getRGB(Yl,gh(i)),t.buffers.color.setClear(Yl.r,Yl.g,Yl.b,A,r)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,A=1){a.set(S),o=A,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,p(a,o)},render:g,addToRenderList:v,dispose:_}}function xg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(X,J,ie,P,R){let z=!1,F=u(X,P,ie,J);r!==F&&(r=F,l(r.object)),z=f(X,P,ie,R),z&&g(X,P,ie,R),R!==null&&e.update(R,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,x(X,J,ie,P),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function h(){return i.createVertexArray()}function l(X){return i.bindVertexArray(X)}function c(X){return i.deleteVertexArray(X)}function u(X,J,ie,P){let R=P.wireframe===!0,z=n[J.id];z===void 0&&(z={},n[J.id]=z);let F=X.isInstancedMesh===!0?X.id:0,he=z[F];he===void 0&&(he={},z[F]=he);let K=he[ie.id];K===void 0&&(K={},he[ie.id]=K);let re=K[R];return re===void 0&&(re=d(h()),K[R]=re),re}function d(X){let J=[],ie=[],P=[];for(let R=0;R<t;R++)J[R]=0,ie[R]=0,P[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:ie,attributeDivisors:P,object:X,attributes:{},index:null}}function f(X,J,ie,P){let R=r.attributes,z=J.attributes,F=0,he=ie.getAttributes();for(let K in he)if(he[K].location>=0){let de=R[K],Ke=z[K];if(Ke===void 0&&(K==="instanceMatrix"&&X.instanceMatrix&&(Ke=X.instanceMatrix),K==="instanceColor"&&X.instanceColor&&(Ke=X.instanceColor)),de===void 0||de.attribute!==Ke||Ke&&de.data!==Ke.data)return!0;F++}return r.attributesNum!==F||r.index!==P}function g(X,J,ie,P){let R={},z=J.attributes,F=0,he=ie.getAttributes();for(let K in he)if(he[K].location>=0){let de=z[K];de===void 0&&(K==="instanceMatrix"&&X.instanceMatrix&&(de=X.instanceMatrix),K==="instanceColor"&&X.instanceColor&&(de=X.instanceColor));let Ke={};Ke.attribute=de,de&&de.data&&(Ke.data=de.data),R[K]=Ke,F++}r.attributes=R,r.attributesNum=F,r.index=P}function v(){let X=r.newAttributes;for(let J=0,ie=X.length;J<ie;J++)X[J]=0}function p(X){_(X,0)}function _(X,J){let ie=r.newAttributes,P=r.enabledAttributes,R=r.attributeDivisors;ie[X]=1,P[X]===0&&(i.enableVertexAttribArray(X),P[X]=1),R[X]!==J&&(i.vertexAttribDivisor(X,J),R[X]=J)}function S(){let X=r.newAttributes,J=r.enabledAttributes;for(let ie=0,P=J.length;ie<P;ie++)J[ie]!==X[ie]&&(i.disableVertexAttribArray(ie),J[ie]=0)}function A(X,J,ie,P,R,z,F){F===!0?i.vertexAttribIPointer(X,J,ie,R,z):i.vertexAttribPointer(X,J,ie,P,R,z)}function x(X,J,ie,P){v();let R=P.attributes,z=ie.getAttributes(),F=J.defaultAttributeValues;for(let he in z){let K=z[he];if(K.location>=0){let re=R[he];if(re===void 0&&(he==="instanceMatrix"&&X.instanceMatrix&&(re=X.instanceMatrix),he==="instanceColor"&&X.instanceColor&&(re=X.instanceColor)),re!==void 0){let de=re.normalized,Ke=re.itemSize,Pe=e.get(re);if(Pe===void 0)continue;let oe=Pe.buffer,Ue=Pe.type,Qe=Pe.bytesPerElement,at=Ue===i.INT||Ue===i.UNSIGNED_INT||re.gpuType===cl;if(re.isInterleavedBufferAttribute){let Re=re.data,ht=Re.isInterleavedBuffer===!0?Re.stride:Re.itemSize,an=re.offset;if(Re.isInstancedInterleavedBuffer||Re.isInstancedBufferAttribute){for(let _t=0;_t<K.locationSize;_t++)_(K.location+_t,Re.meshPerAttribute);X.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let _t=0;_t<K.locationSize;_t++)p(K.location+_t);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let _t=0;_t<K.locationSize;_t++)A(K.location+_t,Ke/K.locationSize,Ue,de,ht*Qe,(an+Ke/K.locationSize*_t)*Qe,at)}else{if(re.isInstancedBufferAttribute){for(let Re=0;Re<K.locationSize;Re++)_(K.location+Re,re.meshPerAttribute);X.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Re=0;Re<K.locationSize;Re++)p(K.location+Re);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let Re=0;Re<K.locationSize;Re++)A(K.location+Re,Ke/K.locationSize,Ue,de,Ke*Qe,Ke/K.locationSize*Re*Qe,at)}}else if(F!==void 0){let de=F[he];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(K.location,de);break;case 3:i.vertexAttrib3fv(K.location,de);break;case 4:i.vertexAttrib4fv(K.location,de);break;default:i.vertexAttrib1fv(K.location,de)}}}}S()}function I(){B();for(let X in n){let J=n[X];for(let ie in J){let P=J[ie];for(let R in P){let z=P[R];for(let F in z)c(z[F].object),delete z[F];delete P[R]}}delete n[X]}}function C(X){if(n[X.id]===void 0)return;let J=n[X.id];for(let ie in J){let P=J[ie];for(let R in P){let z=P[R];for(let F in z)c(z[F].object),delete z[F];delete P[R]}}delete n[X.id]}function M(X){for(let J in n){let ie=n[J];for(let P in ie){let R=ie[P];if(R[X.id]===void 0)continue;let z=R[X.id];for(let F in z)c(z[F].object),delete z[F];delete R[X.id]}}}function T(X){for(let J in n){let ie=n[J],P=X.isInstancedMesh===!0?X.id:0,R=ie[P];if(R!==void 0){for(let z in R){let F=R[z];for(let he in F)c(F[he].object),delete F[he];delete R[z]}delete ie[P],Object.keys(ie).length===0&&delete n[J]}}}function B(){D(),a=!0,r!==s&&(r=s,l(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:B,resetDefaultState:D,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfObject:T,releaseStatesOfProgram:M,initAttributes:v,enableAttribute:p,disableUnusedAttributes:S}}function _g(i,e,t){let n;function s(h){n=h}function r(h,l){i.drawArrays(n,h,l),t.update(l,n,1)}function a(h,l,c){c!==0&&(i.drawArraysInstanced(n,h,l,c),t.update(l,n,c))}function o(h,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,l,0,c);let d=0;for(let f=0;f<c;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function yg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==Ii&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let T=M===Pi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==si&&M!==vi&&!T&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",c=h(l);c!==l&&(Lt("WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),C=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:_,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:x,maxSamples:I,samples:C}}function vg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ti,o=new Ft,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=c(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,_=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?c(null):l();else{let S=r?0:n,A=S*4,x=_.clippingState||null;h.value=x,x=c(g,d,A,f);for(let I=0;I!==A;++I)x[I]=t[I];_.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function l(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(u,d,f,g){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=h.value,g!==!0||p===null){let _=f+v*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<_)&&(p=new Float32Array(_));for(let A=0,x=f;A!==v;++A,x+=4)a.copy(u[A]).applyMatrix4(S,o),a.normal.toArray(p,x),p[x+3]=a.constant}h.value=p,h.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var ka=class extends li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ha(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new es(5,5,5),r=new ii({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kn,blending:ks});r.uniforms.tEquirect.value=t;let a=new Mn(s,r),o=t.minFilter;return t.minFilter===Ci&&(t.minFilter=Bn),new Ar(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},xd=256,Mg=3,Sg=20,zd=256,Gd=16,bg=3,wg=new q,Tg=new qt,Ur=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ar(1,10,null),this._boxMesh=new Mn(new es(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=wg}=r,h=this._renderer;this._setSize(a);let l=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);let u=h.autoClear,d=h.autoClearColor,f=h.autoClearDepth,g=h.autoClearStencil,v=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,v===null&&(e.background=h.getClearColor(Tg));let p=new Ar(n,s,c);return p.position.copy(o),p.update(h,e),h.autoClear=u,h.autoClearColor=d,h.autoClearDepth=f,h.autoClearStencil=g,e.background=v,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(xd,ld(e))}_fromTexture(e,t){e.mapping===Gs||e.mapping===Ir?this._setSize(e.image.length===0?xd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=_d(e,!1,!1),n=Math.log2(e)-Mg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_d(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Gs||e.mapping===Ir?(this._cubemapMaterial===null&&(this._cubemapMaterial=vd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ag(),this._integrationMaterial=Eg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Gd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-bg)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let h=o>0?Math.log2(t)+.5*Math.log2(6/(zd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=h,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Cg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function _d(i,e,t){return new ka(i,{minFilter:Ci,generateMipmaps:e,type:Pi,colorSpace:ta,depthBuffer:t})}function Ga(i,e,t){return new ii({name:i,uniforms:e,vertexShader:Jt.cube_vert,fragmentShader:t,side:kn,blending:ks,depthTest:!1,depthWrite:!1})}function Ag(){return Ga("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zd}u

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
	`)}function Eg(){return Ga("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gd}},`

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
	`)}function Cg(){return Ga("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sg}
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
	`)}function yd(){return Ga("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vd(){return Ga("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Rg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===al||f===ol)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let v=new ka(g.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",l),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===al||f===ol,v=f===Gs||f===Ir;if(g||v){let p=t.get(d),_=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return n===null&&(n=new Ur(i)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let S=d.image;return g&&S&&S.height>0||v&&S&&h(S)?(n===null&&(n=new Ur(i)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",c),p.texture):null}}}return d}function o(d,f){return f===al?d.mapping=Gs:f===ol&&(d.mapping=Ir),d}function h(d){let f=0,g=6;for(let v=0;v<g;v++)d[v]!==void 0&&f++;return f===g}function l(d){let f=d.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Pg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Kr("WebGLRenderer: "+n+" extension not supported."),s}}}function Ig(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){h(g.target)}function h(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function c(g){let v=g.attributes;for(let p in v)e.update(v[p],i.ARRAY_BUFFER)}function u(g){let v=g.index,p=g.attributes.position,_=0;if(p===void 0)return;let S=v!==null?v.array.length:p.array.length/3-1,A=p.count>=65535?oa:aa,x=new A(Math.ceil(S/3)*6,1),I=x.array;if(v!==null){let M=v.array;_=v.version;for(let T=0,B=0;T<S;T+=3){let D=M[T+0],X=M[T+1],J=M[T+2];I[B++]=D,I[B++]=X,I[B++]=X,I[B++]=J,I[B++]=J,I[B++]=D}}else{_=p.version;for(let M=0,T=0;M<S;M+=3){let B=M+0,D=M+1,X=M+2;I[T++]=B,I[T++]=D,I[T++]=D,I[T++]=X,I[T++]=X,I[T++]=B}}x.version=_;let C=r.get(g);C&&e.remove(C),r.set(g,x)}function d(g){let v=r.get(g);if(v){let p=g.index;p!==null&&v.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let v=s[g].deref();v!==void 0&&h(v)}}return{get:l,update:c,getWireframeAttribute:d,dispose:f}}function Lg(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function h(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function c(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let p=0;p<f;p++)v+=d[p];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=h,this.renderInstances=l,this.renderMultiDraw=c}function Dg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Dt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ng(i,e,t){let n=new WeakMap,s=new yn;function r(a,o,h){let l=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=n.get(o);if(d===void 0||d.count!==u){let B=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",B)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],A=0;f===!0&&(A=1),g===!0&&(A=2),v===!0&&(A=3);let x=o.attributes.position.count*A,I=1;x>e.maxTextureSize&&(I=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let C=new Float32Array(x*I*4*u),M=new sa(C,x,I,u);M.type=vi,M.needsUpdate=!0;let T=A*4;for(let D=0;D<u;D++){let X=p[D],J=_[D],ie=S[D],P=x*I*4*D;for(let R=0;R<X.count;R++){let z=R*T;f===!0&&(s.fromBufferAttribute(X,R),C[P+z+0]=s.x,C[P+z+1]=s.y,C[P+z+2]=s.z,C[P+z+3]=0),g===!0&&(s.fromBufferAttribute(J,R),C[P+z+4]=s.x,C[P+z+5]=s.y,C[P+z+6]=s.z,C[P+z+7]=0),v===!0&&(s.fromBufferAttribute(ie,R),C[P+z+8]=s.x,C[P+z+9]=s.y,C[P+z+10]=s.z,C[P+z+11]=ie.itemSize===4?s.w:1)}}d={count:u,texture:M,size:new Ce(x,I)},n.set(o,d),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let g=o.morphTargetsRelative?1:1-f;h.getUniforms().setValue(i,"morphTargetBaseInfluence",g),h.getUniforms().setValue(i,"morphTargetInfluences",l)}h.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ug(i,e,t,n,s){let r=new WeakMap;function a(l){let c=s.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",h)===!1&&l.addEventListener("dispose",h),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function o(){r=new WeakMap}function h(l){let c=l.target;c.removeEventListener("dispose",h),n.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:o}}var Fg={[Jc]:"LINEAR_TONE_MAPPING",[Kc]:"REINHARD_TONE_MAPPING",[jc]:"CINEON_TONE_MAPPING",[Pr]:"ACES_FILMIC_TONE_MAPPING",[eh]:"AGX_TONE_MAPPING",[th]:"NEUTRAL_TONE_MAPPING",[Qc]:"CUSTOM_TONE_MAPPING"};function Og(i,e,t,n,s,r){let a=new li(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,h=null,l=null,c=new bn;c.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new $t([0,2,0,0,2,0],2));let u=new Vo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Mn(c,u),f=new Ea(-1,1,1,-1,0,1),g=null,v=null,p=!1,_,S=null,A=[],x=!1;this.setSize=function(I,C){a.setSize(I,C),o!==null&&o.setSize(I,C),h!==null&&h.setSize(I,C);for(let M=0;M<A.length;M++){let T=A[M];T.setSize&&T.setSize(I,C)}},this.setEffects=function(I){A=I,x=A.length>0&&A[0].isRenderPass===!0;let C=a.width,M=a.height;A.length>0&&o===null&&(o=new li(C,M,{type:Pi,depthBuffer:!1,stencilBuffer:!1}),h=new li(C,M,{type:Pi,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&A.some(B=>B.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&l===null&&(l=new Qi(C,M),r===!0&&(l.format=ns,l.type=Vs)),a.dispose(),a.depthTexture=T?l:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let B=0;B<A.length;B++){let D=A[B];D.setSize&&D.setSize(C,M),T&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(I,C){if(p||I.toneMapping===zi&&A.length===0)return!1;if(S=C,C!==null){let M=C.width,T=C.height;(a.width!==M||a.height!==T)&&this.setSize(M,T)}return x===!1&&I.setRenderTarget(a),_=I.toneMapping,I.toneMapping=zi,!0},this.hasRenderPass=function(){return x},this.end=function(I,C){I.toneMapping=_,p=!0;let M=a,T=o;for(let B=0;B<A.length;B++){let D=A[B];D.enabled!==!1&&(D.render(I,T,M,C),D.needsSwap!==!1&&(M=T,T=T===o?h:o))}if(g!==I.outputColorSpace||v!==I.toneMapping){g=I.outputColorSpace,v=I.toneMapping,u.defines={},nn.getTransfer(g)===hn&&(u.defines.SRGB_TRANSFER="");let B=Fg[v];B&&(u.defines[B]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=M.texture,I.setRenderTarget(S),I.render(d,f),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),h!==null&&h.dispose(),c.dispose(),u.dispose()}}var Vd=new ni,Hd=new Qi(1,1),Wd=new ua(1),Xd=new sa,qd=new Do,Yd=new ha,Md=[],Sd=[],bd=new Float32Array(16),wd=new Float32Array(9),Td=new Float32Array(4);function Fr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Md[s];if(r===void 0&&(r=new Float32Array(s),Md[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Pn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function In(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function $l(i,e){let t=Sd[e];t===void 0&&(t=new Int32Array(e),Sd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Bg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;i.uniform2fv(this.addr,e),In(t,e)}}function zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pn(t,e))return;i.uniform3fv(this.addr,e),In(t,e)}}function Gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;i.uniform4fv(this.addr,e),In(t,e)}}function Vg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),In(t,e)}else{if(Pn(t,n))return;Td.set(n),i.uniformMatrix2fv(this.addr,!1,Td),In(t,n)}}function Hg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),In(t,e)}else{if(Pn(t,n))return;wd.set(n),i.uniformMatrix3fv(this.addr,!1,wd),In(t,n)}}function Wg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),In(t,e)}else{if(Pn(t,n))return;bd.set(n),i.uniformMatrix4fv(this.addr,!1,bd),In(t,n)}}function Xg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;i.uniform2iv(this.addr,e),In(t,e)}}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pn(t,e))return;i.uniform3iv(this.addr,e),In(t,e)}}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;i.uniform4iv(this.addr,e),In(t,e)}}function $g(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;i.uniform2uiv(this.addr,e),In(t,e)}}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pn(t,e))return;i.uniform3uiv(this.addr,e),In(t,e)}}function jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;i.uniform4uiv(this.addr,e),In(t,e)}}function Jl(i){return i.version===0&&(i.compareFunction=uh,i.needsUpdate=!0),i}function Qg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Jl(Hd):r=Vd,t.setTexture2D(e||r,s)}function ex(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||qd,s)}function tx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Jl(Wd):r=Yd,t.setTextureCube(e||r,s)}function nx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Xd,s)}function ix(i){switch(i){case 5126:return Bg;case 35664:return kg;case 35665:return zg;case 35666:return Gg;case 35674:return Vg;case 35675:return Hg;case 35676:return Wg;case 5124:case 35670:return Xg;case 35667:case 35671:return qg;case 35668:case 35672:return Yg;case 35669:case 35673:return Zg;case 5125:return $g;case 36294:return Jg;case 36295:return Kg;case 36296:return jg;case 35678:case 36198:case 36298:case 36306:case 35682:return Qg;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return tx;case 36289:case 36303:case 36311:case 36292:return nx}}function sx(i,e){i.uniform1fv(this.addr,e)}function rx(i,e){let t=Fr(e,this.size,2);i.uniform2fv(this.addr,t)}function ax(i,e){let t=Fr(e,this.size,3);i.uniform3fv(this.addr,t)}function ox(i,e){let t=Fr(e,this.size,4);i.uniform4fv(this.addr,t)}function lx(i,e){let t=Fr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function cx(i,e){let t=Fr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function hx(i,e){let t=Fr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ux(i,e){i.uniform1iv(this.addr,e)}function dx(i,e){i.uniform2iv(this.addr,e)}function fx(i,e){i.uniform3iv(this.addr,e)}function px(i,e){i.uniform4iv(this.addr,e)}function mx(i,e){i.uniform1uiv(this.addr,e)}function gx(i,e){i.uniform2uiv(this.addr,e)}function xx(i,e){i.uniform3uiv(this.addr,e)}function _x(i,e){i.uniform4uiv(this.addr,e)}function yx(i,e,t){let n=this.cache,s=e.length,r=$l(t,s);Pn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Jl(Hd):a=Vd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function vx(i,e,t){let n=this.cache,s=e.length,r=$l(t,s);Pn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||qd,r[a])}function Mx(i,e,t){let n=this.cache,s=e.length,r=$l(t,s);Pn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Jl(Wd):a=Yd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Sx(i,e,t){let n=this.cache,s=e.length,r=$l(t,s);Pn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Xd,r[a])}function bx(i){switch(i){case 5126:return sx;case 35664:return rx;case 35665:return ax;case 35666:return ox;case 35674:return lx;case 35675:return cx;case 35676:return hx;case 5124:case 35670:return ux;case 35667:case 35671:return dx;case 35668:case 35672:return fx;case 35669:case 35673:return px;case 5125:return mx;case 36294:return gx;case 36295:return xx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return Sx}}var Eh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ix(t.type)}},Ch=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bx(t.type)}},Rh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Th=/(\w+)(\])?(\[|\.)?/g;function Ad(i,e){i.seq.push(e),i.map[e.id]=e}function wx(i,e,t){let n=i.name,s=n.length;for(Th.lastIndex=0;;){let r=Th.exec(n),a=Th.lastIndex,o=r[1],h=r[2]==="]",l=r[3];if(h&&(o=o|0),l===void 0||l==="["&&a+2===s){Ad(t,l===void 0?new Eh(o,i,e):new Ch(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Rh(o),Ad(t,u)),t=u}}}var Nr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),h=e.getUniformLocation(t,o.name);wx(o,h,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],h=n[o.id];h.needsUpdate!==!1&&o.setValue(e,h.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ed(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Tx=37297,Ax=0;function Ex(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Cd=new Ft;function Cx(i){nn._getMatrix(Cd,nn.workingColorSpace,i);let e=`mat3( ${Cd.elements.map(t=>t.toFixed(4))} )`;switch(nn.getTransfer(i)){case na:return[e,"LinearTransferOETF"];case hn:return[e,"sRGBTransferOETF"];default:return Lt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Rd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ex(i.getShaderSource(e),o)}else return r}function Rx(i,e){let t=Cx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Px={[Jc]:"Linear",[Kc]:"Reinhard",[jc]:"Cineon",[Pr]:"ACESFilmic",[eh]:"AgX",[th]:"Neutral",[Qc]:"Custom"};function Ix(i,e){let t=Px[e];return t===void 0?(Lt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Zl=new q;function Lx(){nn.getLuminanceCoefficients(Zl);let i=Zl.x.toFixed(4),e=Zl.y.toFixed(4),t=Zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ba).join(`
`)}function Nx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ux(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ba(i){return i!==""}function Pd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Id(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Fx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ph(i){return i.replace(Fx,Ox)}function Ox(i,e){let t=Jt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ph(t)}var Bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ld(i){return i.replace(Bx,kx)}function kx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var zx={[Bs]:"SHADOWMAP_TYPE_PCF",[Er]:"SHADOWMAP_TYPE_VSM"};function Gx(i){return zx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Vx={[Ir]:"ENVMAP_MODE_REFRACTION"};function Hx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Vx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Wx={[$c]:"ENVMAP_BLENDING_MULTIPLY",[qu]:"ENVMAP_BLENDING_MIX",[Yu]:"ENVMAP_BLENDING_ADD"};function Xx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Wx[i.combine]||"ENVMAP_BLENDING_NONE"}function qx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,h=Gx(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Hx(t),u=Xx(t),d=Dx(t),f=Nx(r),g=s.createProgram(),v,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ba).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ba).join(`
`),p.length>0&&(p+=`
`)):(v=[Dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ba).join(`
`),p=[Dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?Jt.tonemapping_pars_fragment:"",t.toneMapping!==zi?Ix("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Rx("linearToOutputTexel",t.outputColorSpace),Lx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ba).join(`
`)),a=Ph(a),a=Pd(a,t),a=Id(a,t),o=Ph(o),o=Pd(o,t),o=Id(o,t),a=Ld(a),o=Ld(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=_+v+a,A=_+p+o,x=Ed(s,s.VERTEX_SHADER,S),I=Ed(s,s.FRAGMENT_SHADER,A);s.attachShader(g,x),s.attachShader(g,I),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function C(D){if(i.debug.checkShaderErrors){let X=s.getProgramInfoLog(g)||"",J=s.getShaderInfoLog(x)||"",ie=s.getShaderInfoLog(I)||"",P=X.trim(),R=J.trim(),z=ie.trim(),F=!0,he=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,x,I);else{let K=Rd(s,x,"vertex"),re=Rd(s,I,"fragment");Dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+P+`
`+K+`
`+re)}else P!==""?Lt("WebGLProgram: Program Info Log:",P):(R===""||z==="")&&(he=!1);he&&(D.diagnostics={runnable:F,programLog:P,vertexShader:{log:R,prefix:v},fragmentShader:{log:z,prefix:p}})}s.deleteShader(x),s.deleteShader(I),M=new Nr(s,g),T=Ux(s,g)}let M;this.getUniforms=function(){return M===void 0&&C(this),M};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(g,Tx)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ax++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=I,this}var Yx=0,Ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Lh(e),t.set(e,n)),n}},Lh=class{constructor(e){this.id=Yx++,this.code=e,this.usedTimes=0}};function Zx(i){return i===_s||i===Ua||i===Fa}function $x(i,e,t,n,s,r){let a=new gr,o=new Ih,h=new Set,l=[],c=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(M){return h.add(M),M===0?"uv":`uv${M}`}function g(M,T,B,D,X,J){let ie=D.fog,P=X.geometry,R=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?D.environment:null,z=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,F=e.get(M.envMap||R,z),he=d[M.type],K=n.precision;M.precision!==null&&(K=n.getMaxPrecision(M.precision),K!==M.precision&&Lt("WebGLProgram.getParameters:",M.precision,"not supported, using",K,"instead."));let re=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,de=re!==void 0?re.length:0,Ke=0;P.morphAttributes.position!==void 0&&(Ke=1),P.morphAttributes.normal!==void 0&&(Ke=2),P.morphAttributes.color!==void 0&&(Ke=3);let Pe,oe,Ue,Qe;if(he){let $e=Vi[he];Pe=$e.vertexShader,oe=$e.fragmentShader}else{Pe=M.vertexShader,oe=M.fragmentShader;let $e=o.getVertexShaderStage(M),Wt=o.getFragmentShaderStage(M);o.update(M,$e,Wt),Ue=$e.id,Qe=Wt.id}let at=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),ht=X.isInstancedMesh===!0,an=X.isBatchedMesh===!0,_t=!!M.map,Nt=!!M.matcap,Vt=!!F,xe=Vt&&F.isPMREMTexture===!0,De=!!M.aoMap,Ie=!!M.lightMap,We=!!M.bumpMap&&M.wireframe===!1,Ne=!!M.normalMap,Ct=!!M.displacementMap,dt=!!M.emissiveMap,Ht=!!M.metalnessMap,Gt=!!M.roughnessMap,Qt=M.anisotropy>0,Z=M.clearcoat>0,gn=M.diffuseRoughness>0,zt=M.dispersion>0,en=M.retroreflectivity>0,ke=M.iridescence>0,on=M.sheen>0,yt=M.transmission>0,ze=Qt&&!!M.anisotropyMap,L=Z&&!!M.clearcoatMap,w=Z&&!!M.clearcoatNormalMap,ee=Z&&!!M.clearcoatRoughnessMap,be=gn&&!!M.diffuseRoughnessMap,le=ke&&!!M.iridescenceMap,Le=ke&&!!M.iridescenceThicknessMap,Te=on&&!!M.sheenColorMap,ce=on&&!!M.sheenRoughnessMap,ne=!!M.specularMap,Fe=!!M.specularColorMap,G=!!M.specularIntensityMap,pe=yt&&!!M.transmissionMap,te=yt&&!!M.thicknessMap,Me=!!M.gradientMap,Ae=!!M.alphaMap,we=M.alphaTest>0,Xe=!!M.alphaHash,Ut=!!M.extensions,se=zi;M.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(se=i.toneMapping);let Oe=xe?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ot={shaderID:he,shaderType:M.type,shaderName:M.name,vertexShader:Pe,fragmentShader:oe,defines:M.defines,customVertexShaderID:Ue,customFragmentShaderID:Qe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:K,batching:an,batchingColor:an&&X._colorsTexture!==null,instancing:ht,instancingColor:ht&&X.instanceColor!==null,instancingMorph:ht&&X.morphTexture!==null,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:nn.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:_t,matcap:Nt,envMap:Vt,envMapMode:Vt&&F.mapping,envMapPMREM:xe,envMapMaxLod:xe?Oe.length-1:null,envMapSize:xe?Oe[0].width:null,aoMap:De,lightMap:Ie,bumpMap:We,normalMap:Ne,displacementMap:Ct,emissiveMap:dt,normalMapObjectSpace:Ne&&M.normalMapType===Ju,normalMapTangentSpace:Ne&&M.normalMapType===ql,packedNormalMap:Ne&&M.normalMapType===ql&&Zx(M.normalMap.format),metalnessMap:Ht,roughnessMap:Gt,anisotropy:Qt,anisotropyMap:ze,clearcoat:Z,clearcoatMap:L,clearcoatNormalMap:w,clearcoatRoughnessMap:ee,diffuseRoughness:gn,diffuseRoughnessMap:be,dispersion:zt,retroreflection:en,iridescence:ke,iridescenceMap:le,iridescenceThicknessMap:Le,sheen:on,sheenColorMap:Te,sheenRoughnessMap:ce,specularMap:ne,specularColorMap:Fe,specularIntensityMap:G,transmission:yt,transmissionMap:pe,thicknessMap:te,gradientMap:Me,opaque:M.transparent===!1&&M.blending===Cr&&M.alphaToCoverage===!1,alphaMap:Ae,alphaTest:we,alphaHash:Xe,combine:M.combine,mapUv:_t&&f(M.map.channel),aoMapUv:De&&f(M.aoMap.channel),lightMapUv:Ie&&f(M.lightMap.channel),bumpMapUv:We&&f(M.bumpMap.channel),normalMapUv:Ne&&f(M.normalMap.channel),displacementMapUv:Ct&&f(M.displacementMap.channel),emissiveMapUv:dt&&f(M.emissiveMap.channel),metalnessMapUv:Ht&&f(M.metalnessMap.channel),roughnessMapUv:Gt&&f(M.roughnessMap.channel),anisotropyMapUv:ze&&f(M.anisotropyMap.channel),clearcoatMapUv:L&&f(M.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&f(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&f(M.diffuseRoughnessMap.channel),iridescenceMapUv:le&&f(M.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&f(M.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&f(M.sheenColorMap.channel),sheenRoughnessMapUv:ce&&f(M.sheenRoughnessMap.channel),specularMapUv:ne&&f(M.specularMap.channel),specularColorMapUv:Fe&&f(M.specularColorMap.channel),specularIntensityMapUv:G&&f(M.specularIntensityMap.channel),transmissionMapUv:pe&&f(M.transmissionMap.channel),thicknessMapUv:te&&f(M.thicknessMap.channel),alphaMapUv:Ae&&f(M.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Ne||Qt),vertexNormals:!!P.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!P.attributes.uv&&(_t||Ae),fog:!!ie,useFog:M.fog===!0,fogExp2:!!ie&&ie.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||P.attributes.normal===void 0&&Ne===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Re,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Ke,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:J.filter($e=>$e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:_t&&M.map.isVideoTexture===!0&&nn.getTransfer(M.map.colorSpace)===hn,decodeVideoTextureEmissive:dt&&M.emissiveMap.isVideoTexture===!0&&nn.getTransfer(M.emissiveMap.colorSpace)===hn,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Xn,flipSided:M.side===kn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ut&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&M.extensions.multiDraw===!0||an)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ot.vertexUv1s=h.has(1),Ot.vertexUv2s=h.has(2),Ot.vertexUv3s=h.has(3),h.clear(),Ot}function v(M){let T=[];if(M.shaderID?T.push(M.shaderID):(T.push(M.customVertexShaderID),T.push(M.customFragmentShaderID)),M.defines!==void 0)for(let B in M.defines)T.push(B),T.push(M.defines[B]);return M.isRawShaderMaterial===!1&&(p(T,M),_(T,M),T.push(i.outputColorSpace)),T.push(M.customProgramCacheKey),T.join()}function p(M,T){M.push(T.precision),M.push(T.outputColorSpace),M.push(T.envMapMode),M.push(T.envMapPMREM),M.push(T.envMapMaxLod),M.push(T.envMapSize),M.push(T.mapUv),M.push(T.alphaMapUv),M.push(T.lightMapUv),M.push(T.aoMapUv),M.push(T.bumpMapUv),M.push(T.normalMapUv),M.push(T.displacementMapUv),M.push(T.emissiveMapUv),M.push(T.metalnessMapUv),M.push(T.roughnessMapUv),M.push(T.anisotropyMapUv),M.push(T.clearcoatMapUv),M.push(T.clearcoatNormalMapUv),M.push(T.clearcoatRoughnessMapUv),M.push(T.diffuseRoughnessMapUv),M.push(T.iridescenceMapUv),M.push(T.iridescenceThicknessMapUv),M.push(T.sheenColorMapUv),M.push(T.sheenRoughnessMapUv),M.push(T.specularMapUv),M.push(T.specularColorMapUv),M.push(T.specularIntensityMapUv),M.push(T.transmissionMapUv),M.push(T.thicknessMapUv),M.push(T.combine),M.push(T.fogExp2),M.push(T.sizeAttenuation),M.push(T.morphTargetsCount),M.push(T.numSunLights),M.push(T.numDirLights),M.push(T.numPointLights),M.push(T.numSpotLights),M.push(T.numSpotLightMaps),M.push(T.numHemiLights),M.push(T.numRectAreaLights),M.push(T.numSunLightShadows),M.push(T.numDirLightShadows),M.push(T.numPointLightShadows),M.push(T.numSpotLightShadows),M.push(T.numSpotLightShadowsWithMaps),M.push(T.numLightProbes),M.push(T.numLightProbeGrids),M.push(T.shadowMapType),M.push(T.toneMapping),M.push(T.numClippingPlanes),M.push(T.numClipIntersection),M.push(T.depthPacking)}function _(M,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function S(M){let T=d[M.type],B;if(T){let D=Vi[T];B=pd.clone(D.uniforms)}else B=M.uniforms;return B}function A(M,T){let B=c.get(T);return B!==void 0?++B.usedTimes:(B=new qx(i,T,M,s),l.push(B),c.set(T,B)),B}function x(M){if(--M.usedTimes===0){let T=l.indexOf(M);l[T]=l[l.length-1],l.pop(),c.delete(M.cacheKey),M.destroy()}}function I(M){o.remove(M)}function C(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:S,acquireProgram:A,releaseProgram:x,releaseShaderCache:I,programs:l,dispose:C}}function Jx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,h){i.get(a)[o]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Kx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Nd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ud(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,v,p,_){let S=i[e];return S===void 0?(S={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:_},i[e]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=g,S.materialVariant=a(d),S.groupOrder=v,S.renderOrder=d.renderOrder,S.z=p,S.group=_),e++,S}function h(d,f,g,v,p,_,S){S.reversedDepth===!0&&(p=-p);let A=o(d,f,g,v,p,_);g.transmission>0?n.push(A):g.transparent===!0?s.push(A):t.push(A)}function l(d,f,g,v,p,_){let S=o(d,f,g,v,p,_);g.transmission>0?n.unshift(S):g.transparent===!0?s.unshift(S):t.unshift(S)}function c(d,f){t.length>1&&t.sort(d||Kx),n.length>1&&n.sort(f||Nd),s.length>1&&s.sort(f||Nd)}function u(){for(let d=e,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:h,unshift:l,finish:u,sort:c}}function jx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Ud,i.set(n,[a])):s>=r.length?(a=new Ud,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Qx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new q,color:new qt};break;case"SpotLight":t={position:new q,direction:new q,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new qt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":t={color:new qt,position:new q,halfWidth:new q,halfHeight:new q};break}return i[e.id]=t,t}}}function e_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var t_=0;function n_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function i_(i){let e=new Qx,t=e_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new q);let s=new q,r=new Xt,a=new Xt;function o(l){let c=0,u=0,d=0;for(let J=0;J<9;J++)n.probe[J].set(0,0,0);let f=0,g=0,v=0,p=0,_=0,S=0,A=0,x=0,I=0,C=0,M=0,T=0,B=0,D=0;l.sort(n_);for(let J=0,ie=l.length;J<ie;J++){let P=l[J],R=P.color,z=P.intensity,F=P.distance,he=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===_s?he=P.shadow.map.texture:he=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)c+=R.r*z,u+=R.g*z,d+=R.b*z;else if(P.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(P.sh.coefficients[K],z);D++}else if(P.isSunLight){let K=e.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let re=P.shadow,de=t.get(P);de.shadowIntensity=re.intensity,de.shadowBias=re.bias,de.shadowNormalBias=re.normalBias,de.shadowRadius=re.radius,de.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),n.sunShadow[g]=de,n.sunShadowMap[g]=he;let Ke=re.getViewportCount();for(let Pe=0;Pe<Ke;Pe++)n.sunShadowMatrix[v+Pe]=re.getMatrix(Pe),n.sunShadowCascade[v+Pe]=re._cascadeData[Pe];v+=Ke,g++}n.sun[f]=K,f++}else if(P.isDirectionalLight){let K=e.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let re=P.shadow,de=t.get(P);de.shadowIntensity=re.intensity,de.shadowBias=re.bias,de.shadowNormalBias=re.normalBias,de.shadowRadius=re.radius,de.shadowMapSize=re.mapSize,n.directionalShadow[p]=de,n.directionalShadowMap[p]=he,n.directionalShadowMatrix[p]=P.shadow.matrix,I++}n.directional[p]=K,p++}else if(P.isSpotLight){let K=e.get(P);K.position.setFromMatrixPosition(P.matrixWorld),K.color.copy(R).multiplyScalar(z),K.distance=F,K.coneCos=Math.cos(P.angle),K.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),K.decay=P.decay,n.spot[S]=K;let re=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,re.updateMatrices(P),P.castShadow&&B++),n.spotLightMatrix[S]=re.matrix,P.castShadow){let de=t.get(P);de.shadowIntensity=re.intensity,de.shadowBias=re.bias,de.shadowNormalBias=re.normalBias,de.shadowRadius=re.radius,de.shadowMapSize=re.mapSize,n.spotShadow[S]=de,n.spotShadowMap[S]=he,M++}S++}else if(P.isRectAreaLight){let K=e.get(P);K.color.copy(R).multiplyScalar(z),K.halfWidth.set(P.width*.5,0,0),K.halfHeight.set(0,P.height*.5,0),n.rectArea[A]=K,A++}else if(P.isPointLight){let K=e.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),K.distance=P.distance,K.decay=P.decay,P.castShadow){let re=P.shadow,de=t.get(P);de.shadowIntensity=re.intensity,de.shadowBias=re.bias,de.shadowNormalBias=re.normalBias,de.shadowRadius=re.radius,de.shadowMapSize=re.mapSize,de.shadowCameraNear=re.camera.near,de.shadowCameraFar=re.camera.far,n.pointShadow[_]=de,n.pointShadowMap[_]=he,n.pointShadowMatrix[_]=P.shadow.matrix,C++}n.point[_]=K,_++}else if(P.isHemisphereLight){let K=e.get(P);K.skyColor.copy(P.color).multiplyScalar(z),K.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[x]=K,x++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=st.LTC_FLOAT_1,n.rectAreaLTC2=st.LTC_FLOAT_2):(n.rectAreaLTC1=st.LTC_HALF_1,n.rectAreaLTC2=st.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=d;let X=n.hash;(X.sunLength!==f||X.directionalLength!==p||X.pointLength!==_||X.spotLength!==S||X.rectAreaLength!==A||X.hemiLength!==x||X.numSunShadows!==g||X.numDirectionalShadows!==I||X.numPointShadows!==C||X.numSpotShadows!==M||X.numSpotMaps!==T||X.numLightProbes!==D)&&(n.sun.length=f,n.directional.length=p,n.spot.length=S,n.rectArea.length=A,n.point.length=_,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=C,n.pointShadowMap.length=C,n.pointShadowMatrix.length=C,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+T-B,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=B,n.numLightProbes=D,X.sunLength=f,X.directionalLength=p,X.pointLength=_,X.spotLength=S,X.rectAreaLength=A,X.hemiLength=x,X.numSunShadows=g,X.numDirectionalShadows=I,X.numPointShadows=C,X.numSpotShadows=M,X.numSpotMaps=T,X.numLightProbes=D,n.version=t_++)}function h(l,c){let u=0,d=0,f=0,g=0,v=0,p=0,_=c.matrixWorldInverse;for(let S=0,A=l.length;S<A;S++){let x=l[S];if(x.isSunLight){let I=n.sun[u];I.direction.setFromMatrixPosition(x.matrixWorld),I.direction.transformDirection(_),u++}else if(x.isDirectionalLight){let I=n.directional[d];I.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(_),d++}else if(x.isSpotLight){let I=n.spot[g];I.position.setFromMatrixPosition(x.matrixWorld),I.position.applyMatrix4(_),I.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(_),g++}else if(x.isRectAreaLight){let I=n.rectArea[v];I.position.setFromMatrixPosition(x.matrixWorld),I.position.applyMatrix4(_),a.identity(),r.copy(x.matrixWorld),r.premultiply(_),a.extractRotation(r),I.halfWidth.set(x.width*.5,0,0),I.halfHeight.set(0,x.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),v++}else if(x.isPointLight){let I=n.point[f];I.position.setFromMatrixPosition(x.matrixWorld),I.position.applyMatrix4(_),f++}else if(x.isHemisphereLight){let I=n.hemi[p];I.direction.setFromMatrixPosition(x.matrixWorld),I.direction.transformDirection(_),p++}}}return{setup:o,setupView:h,state:n}}function Fd(i){let e=new i_(i),t=[],n=[],s=[];function r(u){c.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function h(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:h,setupLightsView:l,pushLight:a,pushShadow:o}}function s_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Fd(i),e.set(s,[o])):r>=a.length?(o=new Fd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var r_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a_=`uniform sampler2D shadow_pass;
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
}`,o_=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],l_=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Od=new Xt,Oa=new q,Ah=new q;function c_(i,e,t){let n=new ds,s=new Ce,r=new Ce,a=new yn,o=new Ho,h=new Wo,l={},c=t.maxTextureSize,u={[xs]:kn,[kn]:xs,[Xn]:Xn},d=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:r_,fragmentShader:a_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new bn;g.setAttribute("position",new $n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Mn(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bs;let _=this.type;this.render=function(C,M,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;this.type===Ru&&(Lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Bs);let B=i.getRenderTarget(),D=i.getActiveCubeFace(),X=i.getActiveMipmapLevel(),J=i.state;J.setBlending(ks),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let ie=_!==this.type;ie&&M.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(R=>R.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,R=C.length;P<R;P++){let z=C[P],F=z.shadow;if(F===void 0){Lt("WebGLShadowMap:",z,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let he=F.getFrameExtents();s.multiply(he),r.copy(F.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/he.x),s.x=r.x*he.x,F.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/he.y),s.y=r.y*he.y,F.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=K,F.map===null||ie===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Er){if(z.isPointLight){Lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new li(s.x,s.y,{format:_s,type:Pi,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),F.map.texture.name=z.name+".shadowMap",F.map.depthTexture=new Qi(s.x,s.y,vi),F.map.depthTexture.name=z.name+".shadowMapDepth",F.map.depthTexture.format=Ki,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Nn,F.map.depthTexture.magFilter=Nn}else z.isPointLight?(F.map=new ka(s.x),F.map.depthTexture=new ua(s.x,Ri)):(F.map=new li(s.x,s.y),F.map.depthTexture=new Qi(s.x,s.y,Ri)),F.map.depthTexture.name=z.name+".shadowMap",F.map.depthTexture.format=Ki,this.type===Bs?(F.map.depthTexture.compareFunction=K?hh:ch,F.map.depthTexture.minFilter=Bn,F.map.depthTexture.magFilter=Bn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Nn,F.map.depthTexture.magFilter=Nn);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let re=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();z.isPointLight!==!0&&F.updateMatrices(z,T);let de=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:T.layers;for(let Ke=0;Ke<re;Ke++){let Pe=F.getCamera(Ke);if(z.isPointLight){let oe=F.camera,Ue=F.matrix,Qe=z.distance||oe.far;Qe!==oe.far&&(oe.far=Qe,oe.updateProjectionMatrix()),Oa.setFromMatrixPosition(z.matrixWorld),oe.position.copy(Oa),Ah.copy(oe.position),Ah.add(o_[Ke]),oe.up.copy(l_[Ke]),oe.lookAt(Ah),oe.updateMatrixWorld(),Ue.makeTranslation(-Oa.x,-Oa.y,-Oa.z),Od.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Od,oe.coordinateSystem,oe.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,Ke),i.clear();else{Ke===0&&(i.setRenderTarget(F.map),i.clear());let oe=F.getViewport(Ke);a.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),J.viewport(a)}n=F.getFrustum(Ke),x(M,T,Pe,z,de,this.type)}F.isPointLightShadow!==!0&&this.type===Er&&S(F,T),F.needsUpdate=!1}_=this.type,p.needsUpdate=!1,i.setRenderTarget(B,D,X)};function S(C,M){let T=e.update(v);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null?C.mapPass=new li(s.x,s.y,{format:_s,type:Pi}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),d.uniforms.shadow_pass.value=C.map.depthTexture,d.uniforms.resolution.value.set(C.map.width,C.map.height),d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(M,null,T,d,v,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value.set(C.map.width,C.map.height),f.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(M,null,T,f,v,null)}function A(C,M,T,B){let D=null,X=T.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(X!==void 0)D=X;else if(D=T.isPointLight===!0?h:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let J=D.uuid,ie=M.uuid,P=l[J];P===void 0&&(P={},l[J]=P);let R=P[ie];R===void 0&&(R=D.clone(),P[ie]=R,M.addEventListener("dispose",I)),D=R}if(D.visible=M.visible,D.wireframe=M.wireframe,B===Er?D.side=M.shadowSide!==null?M.shadowSide:M.side:D.side=M.shadowSide!==null?M.shadowSide:u[M.side],D.alphaMap=M.alphaMap,D.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,D.map=M.map,D.clipShadows=M.clipShadows,D.clippingPlanes=M.clippingPlanes,D.clipIntersection=M.clipIntersection,D.displacementMap=M.displacementMap,D.displacementScale=M.displacementScale,D.displacementBias=M.displacementBias,D.wireframeLinewidth=M.wireframeLinewidth,D.linewidth=M.linewidth,T.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let J=i.properties.get(D);J.light=T}return D}function x(C,M,T,B,D,X){if(C.visible===!1)return;if(C.layers.test(D)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&X===Er)&&(!C.frustumCulled||C.intersectsFrustum(n))){C.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,C.matrixWorld);let P=e.update(C),R=C.material;if(Array.isArray(R)){let z=P.groups;for(let F=0,he=z.length;F<he;F++){let K=z[F],re=R[K.materialIndex];if(re&&re.visible){let de=A(C,re,B,X);C.onBeforeShadow(i,C,M,T,P,de,K),i.renderBufferDirect(T,null,P,de,C,K),C.onAfterShadow(i,C,M,T,P,de,K)}}}else if(R.visible){let z=A(C,R,B,X);C.onBeforeShadow(i,C,M,T,P,z,null),i.renderBufferDirect(T,null,P,z,C,null),C.onAfterShadow(i,C,M,T,P,z,null)}}let ie=C.children;for(let P=0,R=ie.length;P<R;P++)x(ie[P],M,T,B,D,X)}function I(C){C.target.removeEventListener("dispose",I);for(let T in l){let B=l[T],D=C.target.uuid;D in B&&(B[D].dispose(),delete B[D])}}}function h_(i,e){function t(){let G=!1,pe=new yn,te=null,Me=new yn(0,0,0,0);return{setMask:function(Ae){te!==Ae&&!G&&(i.colorMask(Ae,Ae,Ae,Ae),te=Ae)},setLocked:function(Ae){G=Ae},setClear:function(Ae,we,Xe,Ut,se){se===!0&&(Ae*=Ut,we*=Ut,Xe*=Ut),pe.set(Ae,we,Xe,Ut),Me.equals(pe)===!1&&(i.clearColor(Ae,we,Xe,Ut),Me.copy(pe))},reset:function(){G=!1,te=null,Me.set(-1,0,0,0)}}}function n(){let G=!1,pe=!1,te=null,Me=null,Ae=null;return{setReversed:function(we){if(pe!==we){let Xe=e.get("EXT_clip_control");we?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),pe=we;let Ut=Ae;Ae=null,this.setClear(Ut)}},getReversed:function(){return pe},setTest:function(we){we?Re(i.DEPTH_TEST):ht(i.DEPTH_TEST)},setMask:function(we){te!==we&&!G&&(i.depthMask(we),te=we)},setFunc:function(we){if(pe&&(we=od[we]),Me!==we){switch(we){case Mo:i.depthFunc(i.NEVER);break;case So:i.depthFunc(i.ALWAYS);break;case bo:i.depthFunc(i.LESS);break;case ur:i.depthFunc(i.LEQUAL);break;case wo:i.depthFunc(i.EQUAL);break;case To:i.depthFunc(i.GEQUAL);break;case Ao:i.depthFunc(i.GREATER);break;case Eo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=we}},setLocked:function(we){G=we},setClear:function(we){Ae!==we&&(Ae=we,pe&&(we=1-we),i.clearDepth(we))},reset:function(){G=!1,te=null,Me=null,Ae=null,pe=!1}}}function s(){let G=!1,pe=null,te=null,Me=null,Ae=null,we=null,Xe=null,Ut=null,se=null;return{setTest:function(Oe){G||(Oe?Re(i.STENCIL_TEST):ht(i.STENCIL_TEST))},setMask:function(Oe){pe!==Oe&&!G&&(i.stencilMask(Oe),pe=Oe)},setFunc:function(Oe,Ot,$e){(te!==Oe||Me!==Ot||Ae!==$e)&&(i.stencilFunc(Oe,Ot,$e),te=Oe,Me=Ot,Ae=$e)},setOp:function(Oe,Ot,$e){(we!==Oe||Xe!==Ot||Ut!==$e)&&(i.stencilOp(Oe,Ot,$e),we=Oe,Xe=Ot,Ut=$e)},setLocked:function(Oe){G=Oe},setClear:function(Oe){se!==Oe&&(i.clearStencil(Oe),se=Oe)},reset:function(){G=!1,pe=null,te=null,Me=null,Ae=null,we=null,Xe=null,Ut=null,se=null}}}let r=new t,a=new n,o=new s,h={},l=new WeakMap,c={},u={},d={},f=new WeakMap,g=[],v=null,p=!1,_=null,S=null,A=null,x=null,I=null,C=null,M=null,T=new qt(0,0,0),B=0,D=!1,X=null,J=null,ie=null,P=null,R=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,he=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(K)[1]),F=he>=1):K.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),F=he>=2);let re=null,de={},Ke=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),oe=new yn().fromArray(Ke),Ue=new yn().fromArray(Pe);function Qe(G,pe,te,Me){let Ae=new Uint8Array(4),we=i.createTexture();i.bindTexture(G,we),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<te;Xe++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(pe+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return we}let at={};at[i.TEXTURE_2D]=Qe(i.TEXTURE_2D,i.TEXTURE_2D,1),at[i.TEXTURE_CUBE_MAP]=Qe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[i.TEXTURE_2D_ARRAY]=Qe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),at[i.TEXTURE_3D]=Qe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Re(i.DEPTH_TEST),a.setFunc(ur),We(!1),Ne(Xc),Re(i.CULL_FACE),De(ks);function Re(G){c[G]!==!0&&(i.enable(G),c[G]=!0)}function ht(G){c[G]!==!1&&(i.disable(G),c[G]=!1)}function an(G,pe){return d[G]!==pe?(i.bindFramebuffer(G,pe),d[G]=pe,G===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=pe),G===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function _t(G,pe){let te=g,Me=!1;if(G){te=f.get(pe),te===void 0&&(te=[],f.set(pe,te));let Ae=G.textures;if(te.length!==Ae.length||te[0]!==i.COLOR_ATTACHMENT0){for(let we=0,Xe=Ae.length;we<Xe;we++)te[we]=i.COLOR_ATTACHMENT0+we;te.length=Ae.length,Me=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,Me=!0);Me&&i.drawBuffers(te)}function Nt(G){return v!==G?(i.useProgram(G),v=G,!0):!1}let Vt={[zs]:i.FUNC_ADD,[Pu]:i.FUNC_SUBTRACT,[Iu]:i.FUNC_REVERSE_SUBTRACT};Vt[Lu]=i.MIN,Vt[Du]=i.MAX;let xe={[Nu]:i.ZERO,[rl]:i.ONE,[Uu]:i.SRC_COLOR,[Zc]:i.SRC_ALPHA,[Gu]:i.SRC_ALPHA_SATURATE,[ku]:i.DST_COLOR,[Ou]:i.DST_ALPHA,[Fu]:i.ONE_MINUS_SRC_COLOR,[Ra]:i.ONE_MINUS_SRC_ALPHA,[zu]:i.ONE_MINUS_DST_COLOR,[Bu]:i.ONE_MINUS_DST_ALPHA,[Vu]:i.CONSTANT_COLOR,[Hu]:i.ONE_MINUS_CONSTANT_COLOR,[Wu]:i.CONSTANT_ALPHA,[Xu]:i.ONE_MINUS_CONSTANT_ALPHA};function De(G,pe,te,Me,Ae,we,Xe,Ut,se,Oe){if(G===ks){p===!0&&(ht(i.BLEND),p=!1);return}if(p===!1&&(Re(i.BLEND),p=!0),G!==sl){if(G!==_||Oe!==D){if((S!==zs||I!==zs)&&(i.blendEquation(i.FUNC_ADD),S=zs,I=zs),Oe)switch(G){case Cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rr:i.blendFunc(i.ONE,i.ONE);break;case qc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Dt("WebGLState: Invalid blending: ",G);break}else switch(G){case Cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case qc:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yc:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",G);break}A=null,x=null,C=null,M=null,T.set(0,0,0),B=0,_=G,D=Oe}return}Ae=Ae||pe,we=we||te,Xe=Xe||Me,(pe!==S||Ae!==I)&&(i.blendEquationSeparate(Vt[pe],Vt[Ae]),S=pe,I=Ae),(te!==A||Me!==x||we!==C||Xe!==M)&&(i.blendFuncSeparate(xe[te],xe[Me],xe[we],xe[Xe]),A=te,x=Me,C=we,M=Xe),(Ut.equals(T)===!1||se!==B)&&(i.blendColor(Ut.r,Ut.g,Ut.b,se),T.copy(Ut),B=se),_=G,D=!1}function Ie(G,pe){G.side===Xn?ht(i.CULL_FACE):Re(i.CULL_FACE);let te=G.side===kn;pe&&(te=!te),We(te),G.blending===Cr&&G.transparent===!1?De(ks):De(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);let Me=G.stencilWrite;o.setTest(Me),Me&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),dt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Re(i.SAMPLE_ALPHA_TO_COVERAGE):ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function We(G){X!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),X=G)}function Ne(G){G!==Eu?(Re(i.CULL_FACE),G!==J&&(G===Xc?i.cullFace(i.BACK):G===Cu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ht(i.CULL_FACE),J=G}function Ct(G){G!==ie&&(F&&i.lineWidth(G),ie=G)}function dt(G,pe,te){G?(Re(i.POLYGON_OFFSET_FILL),(P!==pe||R!==te)&&(P=pe,R=te,a.getReversed()&&(pe=-pe,te=-te),i.polygonOffset(pe,te))):ht(i.POLYGON_OFFSET_FILL)}function Ht(G){G?Re(i.SCISSOR_TEST):ht(i.SCISSOR_TEST)}function Gt(G){G===void 0&&(G=i.TEXTURE0+z-1),re!==G&&(i.activeTexture(G),re=G)}function Qt(G,pe,te){te===void 0&&(re===null?te=i.TEXTURE0+z-1:te=re);let Me=de[te];Me===void 0&&(Me={type:void 0,texture:void 0},de[te]=Me),(Me.type!==G||Me.texture!==pe)&&(re!==te&&(i.activeTexture(te),re=te),i.bindTexture(G,pe||at[G]),Me.type=G,Me.texture=pe)}function Z(){let G=de[re];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function gn(){try{i.compressedTexImage2D(...arguments)}catch(G){Dt("WebGLState:",G)}}function zt(){try{i.compressedTexImage3D(...arguments)}catch(G){Dt("WebGLState:",G)}}function en(){try{i.texSubImage2D(...arguments)}catch(G){Dt("WebGLState:",G)}}function ke(){try{i.texSubImage3D(...arguments)}catch(G){Dt("WebGLState:",G)}}function on(){try{i.compressedTexSubImage2D(...arguments)}catch(G){Dt("WebGLState:",G)}}function yt(){try{i.compressedTexSubImage3D(...arguments)}catch(G){Dt("WebGLState:",G)}}function ze(){try{i.texStorage2D(...arguments)}catch(G){Dt("WebGLState:",G)}}function L(){try{i.texStorage3D(...arguments)}catch(G){Dt("WebGLState:",G)}}function w(){try{i.texImage2D(...arguments)}catch(G){Dt("WebGLState:",G)}}function ee(){try{i.texImage3D(...arguments)}catch(G){Dt("WebGLState:",G)}}function be(G){return u[G]!==void 0?u[G]:i.getParameter(G)}function le(G,pe){u[G]!==pe&&(i.pixelStorei(G,pe),u[G]=pe)}function Le(G){oe.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),oe.copy(G))}function Te(G){Ue.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),Ue.copy(G))}function ce(G,pe){let te=l.get(pe);te===void 0&&(te=new WeakMap,l.set(pe,te));let Me=te.get(G);Me===void 0&&(Me=i.getUniformBlockIndex(pe,G.name),i.uniformBlockBinding(pe,Me,Me),te.set(G,Me))}function ne(G,pe,te){let Ae=l.get(pe).get(G);h[Ae]!==te&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ae,te),h[Ae]=te)}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},u={},re=null,de={},d={},h={},f=new WeakMap,g=[],v=null,p=!1,_=null,S=null,A=null,x=null,I=null,C=null,M=null,T=new qt(0,0,0),B=0,D=!1,X=null,J=null,ie=null,P=null,R=null,oe.set(0,0,i.canvas.width,i.canvas.height),Ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Re,disable:ht,bindFramebuffer:an,drawBuffers:_t,useProgram:Nt,setBlending:De,setMaterial:Ie,setFlipSided:We,setCullFace:Ne,setLineWidth:Ct,setPolygonOffset:dt,setScissorTest:Ht,activeTexture:Gt,bindTexture:Qt,unbindTexture:Z,compressedTexImage2D:gn,compressedTexImage3D:zt,texImage2D:w,texImage3D:ee,pixelStorei:le,getParameter:be,updateUBOMapping:ce,uniformBlockBinding:ne,texStorage2D:ze,texStorage3D:L,texSubImage2D:en,texSubImage3D:ke,compressedTexSubImage2D:on,compressedTexSubImage3D:yt,scissor:Le,viewport:Te,reset:Fe}}function u_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ce,c=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,v=new FinalizationRegistry(L=>g.delete(L)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(L,w){return p?new OffscreenCanvas(L,w):ia("canvas")}function S(L,w,ee){let be=1,le=ze(L);if((le.width>ee||le.height>ee)&&(be=ee/Math.max(le.width,le.height)),be<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Le=Math.floor(be*le.width),Te=Math.floor(be*le.height);d===void 0&&(d=_(Le,Te));let ce=w?_(Le,Te):d;return ce.width=Le,ce.height=Te,ce.getContext("2d").drawImage(L,0,0,Le,Te),Lt("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Le+"x"+Te+")."),ce}else return"data"in L&&Lt("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),L;return L}function A(L){return L.generateMipmaps}function x(L){i.generateMipmap(L)}function I(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(L,w,ee,be,le,Le=!1){if(L!==null){if(i[L]!==void 0)return i[L];Lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Te;be&&(Te=e.get("EXT_texture_norm16"),Te||Lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=w;if(w===i.RED&&(ee===i.FLOAT&&(ce=i.R32F),ee===i.HALF_FLOAT&&(ce=i.R16F),ee===i.UNSIGNED_BYTE&&(ce=i.R8),ee===i.UNSIGNED_SHORT&&Te&&(ce=Te.R16_EXT),ee===i.SHORT&&Te&&(ce=Te.R16_SNORM_EXT)),w===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ce=i.R8UI),ee===i.UNSIGNED_SHORT&&(ce=i.R16UI),ee===i.UNSIGNED_INT&&(ce=i.R32UI),ee===i.BYTE&&(ce=i.R8I),ee===i.SHORT&&(ce=i.R16I),ee===i.INT&&(ce=i.R32I)),w===i.RG&&(ee===i.FLOAT&&(ce=i.RG32F),ee===i.HALF_FLOAT&&(ce=i.RG16F),ee===i.UNSIGNED_BYTE&&(ce=i.RG8),ee===i.UNSIGNED_SHORT&&Te&&(ce=Te.RG16_EXT),ee===i.SHORT&&Te&&(ce=Te.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ce=i.RG8UI),ee===i.UNSIGNED_SHORT&&(ce=i.RG16UI),ee===i.UNSIGNED_INT&&(ce=i.RG32UI),ee===i.BYTE&&(ce=i.RG8I),ee===i.SHORT&&(ce=i.RG16I),ee===i.INT&&(ce=i.RG32I)),w===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),ee===i.UNSIGNED_INT&&(ce=i.RGB32UI),ee===i.BYTE&&(ce=i.RGB8I),ee===i.SHORT&&(ce=i.RGB16I),ee===i.INT&&(ce=i.RGB32I)),w===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),ee===i.UNSIGNED_INT&&(ce=i.RGBA32UI),ee===i.BYTE&&(ce=i.RGBA8I),ee===i.SHORT&&(ce=i.RGBA16I),ee===i.INT&&(ce=i.RGBA32I)),w===i.RGB&&(ee===i.UNSIGNED_SHORT&&Te&&(ce=Te.RGB16_EXT),ee===i.SHORT&&Te&&(ce=Te.RGB16_SNORM_EXT),ee===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),ee===i.UNSIGNED_INT_10F_11F_11F_REV&&(ce=i.R11F_G11F_B10F)),w===i.RGBA){let ne=Le?na:nn.getTransfer(le);ee===i.FLOAT&&(ce=i.RGBA32F),ee===i.HALF_FLOAT&&(ce=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(ce=ne===hn?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT&&Te&&(ce=Te.RGBA16_EXT),ee===i.SHORT&&Te&&(ce=Te.RGBA16_SNORM_EXT),ee===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function M(L,w){let ee;return L?w===null||w===Ri||w===Vs?ee=i.DEPTH24_STENCIL8:w===vi?ee=i.DEPTH32F_STENCIL8:w===Lr&&(ee=i.DEPTH24_STENCIL8,Lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ri||w===Vs?ee=i.DEPTH_COMPONENT24:w===vi?ee=i.DEPTH_COMPONENT32F:w===Lr&&(ee=i.DEPTH_COMPONENT16),ee}function T(L,w){return A(L)===!0||L.isFramebufferTexture&&L.minFilter!==Nn&&L.minFilter!==Bn?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function B(L){let w=new WeakRef(L);n.get(L).__ref=w,g.add(w),v.register(L,w,w)}function D(L){let w=n.get(L).__ref;w!==void 0&&(g.delete(w),v.unregister(w))}function X(L){ie(L.target)}function J(L){P(L.target)}function ie(L){L.removeEventListener("dispose",X),D(L),z(L),L.isVideoTexture&&c.delete(L),L.isHTMLTexture&&u.delete(L)}function P(L){L.removeEventListener("dispose",J),D(L),he(L)}function R(){for(let L of g){let w=L.deref();w!==void 0&&(w.isRenderTarget===!0?P(w):ie(w))}g.clear(),u.clear()}function z(L){let w=n.get(L);if(w.__webglInit===void 0)return;let ee=L.source,be=f.get(ee);if(be){let le=be[w.__cacheKey];le.usedTimes--,le.usedTimes===0&&F(L),Object.keys(be).length===0&&f.delete(ee)}n.remove(L)}function F(L){let w=n.get(L);i.deleteTexture(w.__webglTexture);let ee=L.source,be=f.get(ee);delete be[w.__cacheKey],a.memory.textures--}function he(L){let w=n.get(L);w.__depthDisposeCallback&&w.__depthDisposeCallback();let ee=L.depthTexture;if(ee&&ee.renderTarget===L&&ie(ee),L.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(w.__webglFramebuffer[le]))for(let Le=0;Le<w.__webglFramebuffer[le].length;Le++)i.deleteFramebuffer(w.__webglFramebuffer[le][Le]);else i.deleteFramebuffer(w.__webglFramebuffer[le]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[le])}else{if(Array.isArray(w.__webglFramebuffer))for(let le=0;le<w.__webglFramebuffer.length;le++)i.deleteFramebuffer(w.__webglFramebuffer[le]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let le=0;le<w.__webglColorRenderbuffer.length;le++)w.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[le]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let be=L.textures;for(let le=0,Le=be.length;le<Le;le++){let Te=n.get(be[le]);Te.__webglTexture&&(i.deleteTexture(Te.__webglTexture),a.memory.textures--),n.remove(be[le])}n.remove(L)}let K=0;function re(){K=0}function de(){return K}function Ke(L){K=L}function Pe(){let L=K;return L>=s.maxTextures&&Lt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,L}function oe(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.mipmapsAutoUpdate),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function Ue(L,w){let ee=n.get(L);if(L.isVideoTexture&&on(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&ee.__version!==L.version){let be=L.image;if(be===null)Lt("WebGLRenderer: Texture marked for update but no image data found.");else if(be.complete===!1)Lt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ie(ee,L,w);return}}else L.isExternalTexture&&(ee.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+w)}function Qe(L,w){let ee=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&ee.__version!==L.version){Ie(ee,L,w);return}else L.isExternalTexture&&(ee.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+w)}function at(L,w){let ee=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&ee.__version!==L.version){Ie(ee,L,w);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+w)}function Re(L,w){let ee=n.get(L);if(L.version>0&&ee.__version!==L.version){We(ee,L,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+w)}let ht={[dr]:i.REPEAT,[gi]:i.CLAMP_TO_EDGE,[Co]:i.MIRRORED_REPEAT},an={[Nn]:i.NEAREST,[Zu]:i.NEAREST_MIPMAP_NEAREST,[Pa]:i.NEAREST_MIPMAP_LINEAR,[Bn]:i.LINEAR,[ll]:i.LINEAR_MIPMAP_NEAREST,[Ci]:i.LINEAR_MIPMAP_LINEAR},_t={[ju]:i.NEVER,[uh]:i.ALWAYS,[Qu]:i.LESS,[ch]:i.LEQUAL,[ed]:i.EQUAL,[hh]:i.GEQUAL,[td]:i.GREATER,[nd]:i.NOTEQUAL};function Nt(L,w){if(w.type===vi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Bn||w.magFilter===ll||w.magFilter===Pa||w.magFilter===Ci||w.minFilter===Bn||w.minFilter===ll||w.minFilter===Pa||w.minFilter===Ci)&&Lt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,ht[w.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ht[w.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ht[w.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,an[w.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,an[w.minFilter]),w.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,_t[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Nn||w.minFilter!==Pa&&w.minFilter!==Ci||w.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Vt(L,w){let ee=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",X),B(w));let be=w.source,le=f.get(be);le===void 0&&(le={},f.set(be,le));let Le=oe(w);if(Le!==L.__cacheKey){le[Le]===void 0&&(le[Le]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ee=!0),le[Le].usedTimes++;let Te=le[L.__cacheKey];Te!==void 0&&(le[L.__cacheKey].usedTimes--,Te.usedTimes===0&&F(w)),L.__cacheKey=Le,L.__webglTexture=le[Le].texture}return ee}function xe(L,w,ee){return Math.floor(Math.floor(L/ee)/w)}function De(L,w,ee,be){let Le=L.updateRanges;if(Le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,ee,be,w.data);else{Le.sort((G,pe)=>G.start-pe.start);let Te=0;for(let G=1;G<Le.length;G++){let pe=Le[Te],te=Le[G],Me=pe.start+pe.count,Ae=xe(te.start,w.width,4),we=xe(pe.start,w.width,4);te.start<=Me+1&&Ae===we&&xe(te.start+te.count-1,w.width,4)===Ae?pe.count=Math.max(pe.count,te.start+te.count-pe.start):(++Te,Le[Te]=te)}Le.length=Te+1;let ce=t.getParameter(i.UNPACK_ROW_LENGTH),ne=t.getParameter(i.UNPACK_SKIP_PIXELS),Fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let G=0,pe=Le.length;G<pe;G++){let te=Le[G],Me=Math.floor(te.start/4),Ae=Math.ceil(te.count/4),we=Me%w.width,Xe=Math.floor(Me/w.width),Ut=Ae,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,we),t.pixelStorei(i.UNPACK_SKIP_ROWS,Xe),t.texSubImage2D(i.TEXTURE_2D,0,we,Xe,Ut,se,ee,be,w.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ce),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,Fe)}}function Ie(L,w,ee){let be=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(be=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(be=i.TEXTURE_3D);let le=Vt(L,w),Le=w.source;t.bindTexture(be,L.__webglTexture,i.TEXTURE0+ee);let Te=n.get(Le);if(Le.version!==Te.__version||le===!0){if(t.activeTexture(i.TEXTURE0+ee),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let se=nn.getPrimaries(nn.workingColorSpace),Oe=w.colorSpace===is?null:nn.getPrimaries(w.colorSpace),Ot=w.colorSpace===is||se===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let ne=S(w.image,!1,s.maxTextureSize);ne=yt(w,ne);let Fe=r.convert(w.format,w.colorSpace),G=r.convert(w.type),pe=C(w.internalFormat,Fe,G,w.normalized,w.colorSpace,w.isVideoTexture);Nt(be,w);let te,Me=w.mipmaps,Ae=w.isVideoTexture!==!0,we=Te.__version===void 0||le===!0,Xe=Le.dataReady,Ut=T(w,ne);if(w.isDepthTexture)pe=M(w.format===ns,w.type),we&&(Ae?t.texStorage2D(i.TEXTURE_2D,1,pe,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,pe,ne.width,ne.height,0,Fe,G,null));else if(w.isDataTexture)if(Me.length>0){Ae&&we&&t.texStorage2D(i.TEXTURE_2D,Ut,pe,Me[0].width,Me[0].height);for(let se=0,Oe=Me.length;se<Oe;se++)te=Me[se],Ae?Xe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,te.width,te.height,Fe,G,te.data):t.texImage2D(i.TEXTURE_2D,se,pe,te.width,te.height,0,Fe,G,te.data);w.generateMipmaps=!1}else Ae?(we&&t.texStorage2D(i.TEXTURE_2D,Ut,pe,ne.width,ne.height),Xe&&De(w,ne,Fe,G)):t.texImage2D(i.TEXTURE_2D,0,pe,ne.width,ne.height,0,Fe,G,ne.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ae&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,pe,Me[0].width,Me[0].height,ne.depth);for(let se=0,Oe=Me.length;se<Oe;se++)if(te=Me[se],w.format!==Ii)if(Fe!==null)if(Ae){if(Xe)if(w.layerUpdates.size>0){let Ot=yh(te.width,te.height,w.format,w.type);for(let $e of w.layerUpdates){let Wt=te.data.subarray($e*Ot/te.data.BYTES_PER_ELEMENT,($e+1)*Ot/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,$e,te.width,te.height,1,Fe,Wt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,te.width,te.height,ne.depth,Fe,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,pe,te.width,te.height,ne.depth,0,te.data,0,0);else Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?Xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,te.width,te.height,ne.depth,Fe,G,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,pe,te.width,te.height,ne.depth,0,Fe,G,te.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Ae&&we&&t.texStorage2D(i.TEXTURE_2D,Ut,pe,Me[0].width,Me[0].height);for(let se=0,Oe=Me.length;se<Oe;se++)te=Me[se],w.format!==Ii?Fe!==null?Ae?Xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,te.width,te.height,Fe,te.data):t.compressedTexImage2D(i.TEXTURE_2D,se,pe,te.width,te.height,0,te.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?Xe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,te.width,te.height,Fe,G,te.data):t.texImage2D(i.TEXTURE_2D,se,pe,te.width,te.height,0,Fe,G,te.data)}else if(w.isDataArrayTexture)if(Ae){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,pe,ne.width,ne.height,ne.depth),Xe)if(w.layerUpdates.size>0){let se=yh(ne.width,ne.height,w.format,w.type);for(let Oe of w.layerUpdates){let Ot=ne.data.subarray(Oe*se/ne.data.BYTES_PER_ELEMENT,(Oe+1)*se/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Oe,ne.width,ne.height,1,Fe,G,Ot)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,Fe,G,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,pe,ne.width,ne.height,ne.depth,0,Fe,G,ne.data);else if(w.isData3DTexture)Ae?(we&&t.texStorage3D(i.TEXTURE_3D,Ut,pe,ne.width,ne.height,ne.depth),Xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,Fe,G,ne.data)):t.texImage3D(i.TEXTURE_3D,0,pe,ne.width,ne.height,ne.depth,0,Fe,G,ne.data);else if(w.isFramebufferTexture){if(we)if(Ae)t.texStorage2D(i.TEXTURE_2D,Ut,pe,ne.width,ne.height);else{let se=ne.width,Oe=ne.height;for(let Ot=0;Ot<Ut;Ot++)t.texImage2D(i.TEXTURE_2D,Ot,pe,se,Oe,0,Fe,G,null),se>>=1,Oe>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let se=i.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),ne.parentNode!==se){se.appendChild(ne),u.add(w),se.onpaint=Oe=>{let Ot=Oe.changedElements;for(let $e of u)Ot.includes($e.image)&&($e.needsUpdate=!0)},se.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ne);else{let Ot=i.RGBA,$e=i.RGBA,Wt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ot,$e,Wt,ne)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Me.length>0){if(Ae&&we){let se=ze(Me[0]);t.texStorage2D(i.TEXTURE_2D,Ut,pe,se.width,se.height)}for(let se=0,Oe=Me.length;se<Oe;se++)te=Me[se],Ae?Xe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Fe,G,te):t.texImage2D(i.TEXTURE_2D,se,pe,Fe,G,te);w.generateMipmaps=!1}else if(Ae){if(we){let se=ze(ne);t.texStorage2D(i.TEXTURE_2D,Ut,pe,se.width,se.height)}Xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Fe,G,ne)}else t.texImage2D(i.TEXTURE_2D,0,pe,Fe,G,ne);A(w)&&w.mipmapsAutoUpdate===!0&&x(be),Te.__version=Le.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function We(L,w,ee){if(w.image.length!==6)return;let be=Vt(L,w),le=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+ee);let Le=n.get(le);if(le.version!==Le.__version||be===!0){t.activeTexture(i.TEXTURE0+ee);let Te=nn.getPrimaries(nn.workingColorSpace),ce=w.colorSpace===is?null:nn.getPrimaries(w.colorSpace),ne=w.colorSpace===is||Te===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let Fe=w.isCompressedTexture||w.image[0].isCompressedTexture,G=w.image[0]&&w.image[0].isDataTexture,pe=[];for(let $e=0;$e<6;$e++)!Fe&&!G?pe[$e]=S(w.image[$e],!0,s.maxCubemapSize):pe[$e]=G?w.image[$e].image:w.image[$e],pe[$e]=yt(w,pe[$e]);let te=pe[0],Me=r.convert(w.format,w.colorSpace),Ae=r.convert(w.type),we=C(w.internalFormat,Me,Ae,w.normalized,w.colorSpace),Xe=w.isVideoTexture!==!0,Ut=Le.__version===void 0||be===!0,se=le.dataReady,Oe=T(w,te);Nt(i.TEXTURE_CUBE_MAP,w);let Ot;if(w.isDepthTexture){if(we=M(w.format===ns,w.type),Ut)if(Xe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,we,te.width,te.height);else for(let $e=0;$e<6;$e++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,0,we,te.width,te.height,0,Me,Ae,null)}else if(Fe){Xe&&Ut&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,we,te.width,te.height);for(let $e=0;$e<6;$e++){Ot=pe[$e].mipmaps;for(let Wt=0;Wt<Ot.length;Wt++){let mn=Ot[Wt];w.format!==Ii?Me!==null?Xe?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,Wt,0,0,mn.width,mn.height,Me,mn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,Wt,we,mn.width,mn.height,0,mn.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,Wt,0,0,mn.width,mn.height,Me,Ae,mn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,Wt,we,mn.width,mn.height,0,Me,Ae,mn.data)}}}else{if(Ot=w.mipmaps,Xe&&Ut){Ot.length>0&&Oe++;let $e=ze(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,we,$e.width,$e.height)}for(let $e=0;$e<6;$e++)if(G){Xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,0,0,0,pe[$e].width,pe[$e].height,Me,Ae,pe[$e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,0,we,pe[$e].width,pe[$e].height,0,Me,Ae,pe[$e].data);for(let Wt=0;Wt<Ot.length;Wt++){let un=Ot[Wt].image[$e].image;Xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,Wt+1,0,0,un.width,un.height,Me,Ae,un.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,Wt+1,we,un.width,un.height,0,Me,Ae,un.data)}}else{Xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,0,0,0,Me,Ae,pe[$e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,0,we,Me,Ae,pe[$e]);for(let Wt=0;Wt<Ot.length;Wt++){let mn=Ot[Wt];Xe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,Wt+1,0,0,Me,Ae,mn.image[$e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,Wt+1,we,Me,Ae,mn.image[$e])}}}A(w)&&w.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),Le.__version=le.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Ne(L,w,ee,be,le,Le){let Te=r.convert(ee.format,ee.colorSpace),ce=r.convert(ee.type),ne=C(ee.internalFormat,Te,ce,ee.normalized,ee.colorSpace),Fe=n.get(w),G=n.get(ee);if(G.__renderTarget=w,!Fe.__hasExternalTextures){let pe=Math.max(1,w.width>>Le),te=Math.max(1,w.height>>Le);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,Le,ne,pe,te,w.depth,0,Te,ce,null):t.texImage2D(le,Le,ne,pe,te,0,Te,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),ke(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,le,G.__webglTexture,0,en(w)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,be,le,G.__webglTexture,Le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(L,w,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,L),w.depthBuffer){let be=w.depthTexture,le=be&&be.isDepthTexture?be.type:null,Le=M(w.stencilBuffer,le),Te=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ke(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,en(w),Le,w.width,w.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,en(w),Le,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Le,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,L)}else{let be=w.textures;for(let le=0;le<be.length;le++){let Le=be[le],Te=r.convert(Le.format,Le.colorSpace),ce=r.convert(Le.type),ne=C(Le.internalFormat,Te,ce,Le.normalized,Le.colorSpace);ke(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,en(w),ne,w.width,w.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,en(w),ne,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ne,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(L,w,ee){let be=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(w.depthTexture);le.__renderTarget=w;let Le=be?w.depthTexture.image[0]:w.depthTexture.image;(!le.__webglTexture||Le.width!==w.width||Le.height!==w.height)&&(Le.width=w.width,Le.height=w.height,w.depthTexture.needsUpdate=!0),be?Re(w.depthTexture,0):Ue(w.depthTexture,0);let Te=le.__webglTexture,ce=en(w),ne=be?i.TEXTURE_CUBE_MAP_POSITIVE_X+ee:i.TEXTURE_2D,Fe=w.depthTexture.format===ns?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ki)ke(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Fe,ne,Te,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,Fe,ne,Te,0);else if(w.depthTexture.format===ns)ke(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Fe,ne,Te,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,Fe,ne,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ht(L){let w=n.get(L),ee=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let be=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),be){let le=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,be.removeEventListener("dispose",le)};be.addEventListener("dispose",le),w.__depthDisposeCallback=le}w.__boundDepthTexture=be}if(L.depthTexture&&!w.__autoAllocateDepthBuffer)if(ee)for(let be=0;be<6;be++)dt(w.__webglFramebuffer[be],L,be);else L.texture.mipmaps.length>0?dt(w.__webglFramebuffer[0],L,0):dt(w.__webglFramebuffer,L,0);else if(ee){w.__webglDepthbuffer=[];for(let be=0;be<6;be++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[be]),w.__webglDepthbuffer[be]===void 0)w.__webglDepthbuffer[be]=i.createRenderbuffer(),Ct(w.__webglDepthbuffer[be],L,!1);else{let le=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=w.__webglDepthbuffer[be];i.bindRenderbuffer(i.RENDERBUFFER,Le),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,Le)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Ct(w.__webglDepthbuffer,L,!1);else{let le=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Le),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,Le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(L,w,ee){let be=n.get(L);w!==void 0&&Ne(be.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&Ht(L)}function Qt(L){let w=L.texture,ee=n.get(L),be=n.get(w);L.addEventListener("dispose",J),B(L);let le=L.textures,Le=L.isWebGLCubeRenderTarget===!0,Te=le.length>1;if(Te||(be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture()),be.__version=w.version,a.memory.textures++),Le){ee.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(w.mipmaps.length>0){ee.__webglFramebuffer[ce]=[];for(let ne=0;ne<w.mipmaps.length;ne++)ee.__webglFramebuffer[ce][ne]=i.createFramebuffer()}else ee.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(w.mipmaps.length>0){ee.__webglFramebuffer=[];for(let ce=0;ce<w.mipmaps.length;ce++)ee.__webglFramebuffer[ce]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(Te)for(let ce=0,ne=le.length;ce<ne;ce++){let Fe=n.get(le[ce]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&ke(L)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let ce=0;ce<le.length;ce++){let ne=le[ce];ee.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[ce]);let Fe=r.convert(ne.format,ne.colorSpace),G=r.convert(ne.type),pe=C(ne.internalFormat,Fe,G,ne.normalized,ne.colorSpace,L.isXRRenderTarget===!0),te=en(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,pe,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,ee.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),Ct(ee.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Le){t.bindTexture(i.TEXTURE_CUBE_MAP,be.__webglTexture),Nt(i.TEXTURE_CUBE_MAP,w);for(let ce=0;ce<6;ce++)if(w.mipmaps.length>0)for(let ne=0;ne<w.mipmaps.length;ne++)Ne(ee.__webglFramebuffer[ce][ne],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ne);else Ne(ee.__webglFramebuffer[ce],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);A(w)?x(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let ce=0,ne=le.length;ce<ne;ce++){let Fe=le[ce],G=n.get(Fe),pe=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(pe=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,G.__webglTexture),Nt(pe,Fe),Ne(ee.__webglFramebuffer,L,Fe,i.COLOR_ATTACHMENT0+ce,pe,0),A(Fe)&&x(pe)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ce=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,be.__webglTexture),Nt(ce,w),w.mipmaps.length>0)for(let ne=0;ne<w.mipmaps.length;ne++)Ne(ee.__webglFramebuffer[ne],L,w,i.COLOR_ATTACHMENT0,ce,ne);else Ne(ee.__webglFramebuffer,L,w,i.COLOR_ATTACHMENT0,ce,0);A(w)?x(ce):w.mipmaps.length>0&&i.texParameteri(ce,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Ht(L)}function Z(L){let w=L.textures;for(let ee=0,be=w.length;ee<be;ee++){let le=w[ee];if(A(le)&&le.mipmapsAutoUpdate===!0){let Le=I(L),Te=n.get(le).__webglTexture;t.bindTexture(Le,Te),x(Le),t.unbindTexture()}}}let gn=[];function zt(L){if(L.samples>0){if(ke(L)===!1){let w=L.textures,ee=L.width,be=L.height,le=i.COLOR_BUFFER_BIT,Le=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(L),ce=w.length>1;if(ce)for(let Fe=0;Fe<w.length;Fe++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Fe=0;Fe<w.length;Fe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Fe]);let G=n.get(w[Fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,G,0)}i.blitFramebuffer(0,0,ee,be,0,0,ee,be,le,i.NEAREST),h===!0&&(gn.length=0,gn.push(i.COLOR_ATTACHMENT0+Fe),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&gn.push(Le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let Fe=0;Fe<w.length;Fe++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Fe]);let G=n.get(w[Fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,G,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&h){let w=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function en(L){return Math.min(s.maxSamples,L.samples)}function ke(L){let w=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function on(L){let w=a.render.frame;c.get(L)!==w&&(c.set(L,w),L.update())}function yt(L,w){let ee=L.colorSpace,be=L.format,le=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||ee!==ta&&ee!==is&&(nn.getTransfer(ee)===hn?(be!==Ii||le!==si)&&Lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",ee)),w}function ze(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=Pe,this.resetTextureUnits=re,this.getTextureUnits=de,this.setTextureUnits=Ke,this.setTexture2D=Ue,this.setTexture2DArray=Qe,this.setTexture3D=at,this.setTextureCube=Re,this.rebindTextures=Gt,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=ke,this.dispose=R}function d_(i,e){function t(n,s=is){let r,a=nn.getTransfer(s);if(n===si)return i.UNSIGNED_BYTE;if(n===hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ah)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ih)return i.BYTE;if(n===sh)return i.SHORT;if(n===Lr)return i.UNSIGNED_SHORT;if(n===cl)return i.INT;if(n===Ri)return i.UNSIGNED_INT;if(n===vi)return i.FLOAT;if(n===Pi)return i.HALF_FLOAT;if(n===oh)return i.ALPHA;if(n===lh)return i.RGB;if(n===Ii)return i.RGBA;if(n===Ki)return i.DEPTH_COMPONENT;if(n===ns)return i.DEPTH_STENCIL;if(n===dl)return i.RED;if(n===fl)return i.RED_INTEGER;if(n===_s)return i.RG;if(n===pl)return i.RG_INTEGER;if(n===ml)return i.RGBA_INTEGER;if(n===Ia||n===La||n===Da||n===Na)if(a===hn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gl||n===xl||n===_l||n===yl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vl||n===Ml||n===Sl||n===bl||n===wl||n===Ua||n===Tl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vl||n===Ml)return a===hn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sl)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===bl)return r.COMPRESSED_R11_EAC;if(n===wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ua)return r.COMPRESSED_RG11_EAC;if(n===Tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Al||n===El||n===Cl||n===Rl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Al)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===El)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cl)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rl)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pl)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Il)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ll)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dl)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fl)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ol)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bl)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kl)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zl||n===Gl||n===Vl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===zl)return a===hn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hl||n===Wl||n===Fa||n===Xl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var f_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p_=`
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

}`,Dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new da(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ii({vertexShader:f_,fragmentShader:p_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mn(new ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends Bi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",h=1,l=null,c=null,u=null,d=null,f=null,g=null,v=typeof XRWebGLBinding<"u",p=new Dh,_={},S=t.getContextAttributes(),A=null,x=null,I=[],C=[],M=new Ce,T=null,B=null,D=new Hn;D.viewport=new yn;let X=new Hn;X.viewport=new yn;let J=[D,X],ie=new nl,P=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let Ue=I[oe];return Ue===void 0&&(Ue=new xr,I[oe]=Ue),Ue.getTargetRaySpace()},this.getControllerGrip=function(oe){let Ue=I[oe];return Ue===void 0&&(Ue=new xr,I[oe]=Ue),Ue.getGripSpace()},this.getHand=function(oe){let Ue=I[oe];return Ue===void 0&&(Ue=new xr,I[oe]=Ue),Ue.getHandSpace()};function z(oe){let Ue=C.indexOf(oe.inputSource);if(Ue===-1)return;let Qe=I[Ue];Qe!==void 0&&(Qe.update(oe.inputSource,oe.frame,l||a),Qe.dispatchEvent({type:oe.type,data:oe.inputSource}))}function F(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",he);for(let oe=0;oe<I.length;oe++){let Ue=C[oe];Ue!==null&&(C[oe]=null,I[oe].disconnect(Ue))}P=null,R=null,p.reset();for(let oe in _)delete _[oe];if(e.setRenderTarget(A),f=null,d=null,u=null,s=null,x=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(M.width,M.height,!1),B!==null){let oe=B.camera;oe.fov=B.fov,oe.zoom=B.zoom,oe.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){r=oe,n.isPresenting===!0&&Lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){o=oe,n.isPresenting===!0&&Lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(oe){l=oe},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(oe){if(s=oe,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",F),s.addEventListener("inputsourceschange",he),S.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(M),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Qe=null,at=null,Re=null;S.depth&&(Re=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Qe=S.stencil?ns:Ki,at=S.stencil?Vs:Ri);let ht={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ht),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new li(d.textureWidth,d.textureHeight,{format:Ii,type:si,depthTexture:new Qi(d.textureWidth,d.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,Qe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Qe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Qe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new li(f.framebufferWidth,f.framebufferHeight,{format:Ii,type:si,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(h),l=null,a=await s.requestReferenceSpace(o),Pe.setContext(s),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function he(oe){for(let Ue=0;Ue<oe.removed.length;Ue++){let Qe=oe.removed[Ue],at=C.indexOf(Qe);at>=0&&(C[at]=null,I[at].disconnect(Qe))}for(let Ue=0;Ue<oe.added.length;Ue++){let Qe=oe.added[Ue],at=C.indexOf(Qe);if(at===-1){for(let ht=0;ht<I.length;ht++)if(ht>=C.length){C.push(Qe),at=ht;break}else if(C[ht]===null){C[ht]=Qe,at=ht;break}if(at===-1)break}let Re=I[at];Re&&Re.connect(Qe)}}function K(oe,Ue){Ue===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(Ue.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(s===null)return;let Ue=oe.near,Qe=oe.far;p.texture!==null&&(p.depthNear>0&&(Ue=p.depthNear),p.depthFar>0&&(Qe=p.depthFar)),ie.near=X.near=D.near=Ue,ie.far=X.far=D.far=Qe,(P!==ie.near||R!==ie.far)&&(s.updateRenderState({depthNear:ie.near,depthFar:ie.far}),P=ie.near,R=ie.far),ie.layers.mask=oe.layers.mask|6,D.layers.mask=ie.layers.mask&-5,X.layers.mask=ie.layers.mask&-3;let at=oe.parent,Re=ie.cameras;K(ie,at);for(let ht=0;ht<Re.length;ht++)K(Re[ht],at);ie.projectionMatrix.copy(D.projectionMatrix),ie.projectionMatrixInverse.copy(D.projectionMatrixInverse),B===null&&oe.isPerspectiveCamera&&(B={camera:oe,fov:oe.fov,zoom:oe.zoom}),re(oe,ie,at)};function re(oe,Ue,Qe){Qe===null?oe.matrix.copy(Ue.matrixWorld):(oe.matrix.copy(Qe.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(Ue.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(Ue.projectionMatrix),oe.projectionMatrixInverse.copy(Ue.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=Po*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return ie},this.getFoveation=function(){if(!(d===null&&f===null))return h},this.setFoveation=function(oe){h=oe,d!==null&&(d.fixedFoveation=oe),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=oe)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(ie)},this.getCameraTexture=function(oe){return _[oe]};let de=null;function Ke(oe,Ue){if(c=Ue.getViewerPose(l||a),g=Ue,c!==null){let Qe=c.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let at=!1;Qe.length!==ie.cameras.length&&(ie.cameras.length=0,at=!0);for(let _t=0;_t<Qe.length;_t++){let Nt=Qe[_t],Vt=null;if(f!==null)Vt=f.getViewport(Nt);else{let De=u.getViewSubImage(d,Nt);Vt=De.viewport,_t===0&&(e.setRenderTargetTextures(x,De.colorTexture,De.depthStencilTexture),e.setRenderTarget(x))}let xe=J[_t];xe===void 0&&(xe=new Hn,xe.layers.enable(_t),xe.viewport=new yn,J[_t]=xe),xe.matrix.fromArray(Nt.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(Nt.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),_t===0&&(ie.matrix.copy(xe.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale)),at===!0&&ie.cameras.push(xe)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let _t=u.getDepthInformation(Qe[0]);_t&&_t.isValid&&_t.texture&&p.init(_t,s.renderState)}if(Re&&Re.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let _t=0;_t<Qe.length;_t++){let Nt=Qe[_t].camera;if(Nt){let Vt=_[Nt];Vt||(Vt=new da,_[Nt]=Vt);let xe=u.getCameraImage(Nt);Vt.sourceTexture=xe}}}}for(let Qe=0;Qe<I.length;Qe++){let at=C[Qe],Re=I[Qe];at!==null&&Re!==void 0&&Re.update(at,Ue,l||a)}de&&de(oe,Ue),Ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ue}),g=null}let Pe=new Bd;Pe.setAnimationLoop(Ke),this.setAnimationLoop=function(oe){de=oe},this.dispose=function(){}}},m_=new Xt,Zd=new Ft;Zd.set(-1,0,0,0,1,0,0,0,1);function g_(i,e){function t(p,_){p.matrixAutoUpdate===!0&&p.updateMatrix(),_.value.copy(p.matrix)}function n(p,_){_.color.getRGB(p.fogColor.value,gh(i)),_.isFog?(p.fogNear.value=_.near,p.fogFar.value=_.far):_.isFogExp2&&(p.fogDensity.value=_.density)}function s(p,_,S,A,x){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(p,_):_.isMeshLambertMaterial?(r(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(p,_),u(p,_)):_.isMeshPhongMaterial?(r(p,_),c(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(p,_),d(p,_),_.isMeshPhysicalMaterial&&f(p,_,x)):_.isMeshMatcapMaterial?(r(p,_),g(p,_)):_.isMeshDepthMaterial?r(p,_):_.isMeshDistanceMaterial?(r(p,_),v(p,_)):_.isMeshNormalMaterial?r(p,_):_.isLineBasicMaterial?(a(p,_),_.isLineDashedMaterial&&o(p,_)):_.isPointsMaterial?h(p,_,S,A):_.isSpriteMaterial?l(p,_):_.isShadowMaterial?(p.color.value.copy(_.color),p.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(p,_){p.opacity.value=_.opacity,_.color&&p.diffuse.value.copy(_.color),_.emissive&&p.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(p.map.value=_.map,t(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,t(_.alphaMap,p.alphaMapTransform)),_.bumpMap&&(p.bumpMap.value=_.bumpMap,t(_.bumpMap,p.bumpMapTransform),p.bumpScale.value=_.bumpScale,_.side===kn&&(p.bumpScale.value*=-1)),_.normalMap&&(p.normalMap.value=_.normalMap,t(_.normalMap,p.normalMapTransform),p.normalScale.value.copy(_.normalScale),_.side===kn&&p.normalScale.value.negate()),_.displacementMap&&(p.displacementMap.value=_.displacementMap,t(_.displacementMap,p.displacementMapTransform),p.displacementScale.value=_.displacementScale,p.displacementBias.value=_.displacementBias),_.emissiveMap&&(p.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,p.emissiveMapTransform)),_.specularMap&&(p.specularMap.value=_.specularMap,t(_.specularMap,p.specularMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest);let S=e.get(_),A=S.envMap,x=S.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(m_.makeRotationFromEuler(x)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Zd),p.reflectivity.value=_.reflectivity,p.ior.value=_.ior,p.refractionRatio.value=_.refractionRatio),_.lightMap&&(p.lightMap.value=_.lightMap,p.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,p.lightMapTransform)),_.aoMap&&(p.aoMap.value=_.aoMap,p.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,p.aoMapTransform))}function a(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,_.map&&(p.map.value=_.map,t(_.map,p.mapTransform))}function o(p,_){p.dashSize.value=_.dashSize,p.totalSize.value=_.dashSize+_.gapSize,p.scale.value=_.scale}function h(p,_,S,A){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.size.value=_.size*S,p.scale.value=A*.5,_.map&&(p.map.value=_.map,t(_.map,p.uvTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,t(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function l(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.rotation.value=_.rotation,_.map&&(p.map.value=_.map,t(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,t(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function c(p,_){p.specular.value.copy(_.specular),p.shininess.value=Math.max(_.shininess,1e-4)}function u(p,_){_.gradientMap&&(p.gradientMap.value=_.gradientMap)}function d(p,_){p.metalness.value=_.metalness,_.metalnessMap&&(p.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,p.metalnessMapTransform)),p.roughness.value=_.roughness,_.roughnessMap&&(p.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,p.roughnessMapTransform)),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)}function f(p,_,S){p.ior.value=_.ior,_.diffuseRoughness>0&&(p.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),_.sheen>0&&(p.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),p.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(p.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,p.sheenColorMapTransform)),_.sheenRoughnessMap&&(p.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,p.sheenRoughnessMapTransform))),_.clearcoat>0&&(p.clearcoat.value=_.clearcoat,p.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(p.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,p.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(p.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===kn&&p.clearcoatNormalScale.value.negate())),_.dispersion>0&&(p.dispersion.value=_.dispersion),_.retroreflectivity>0&&(p.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(p.iridescence.value=_.iridescence,p.iridescenceIOR.value=_.iridescenceIOR,p.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(p.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,p.iridescenceMapTransform)),_.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),_.transmission>0&&(p.transmission.value=_.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),_.transmissionMap&&(p.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,p.transmissionMapTransform)),p.thickness.value=_.thickness,_.thicknessMap&&(p.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=_.attenuationDistance,p.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(p.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(p.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=_.specularIntensity,p.specularColor.value.copy(_.specularColor),_.specularColorMap&&(p.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,p.specularColorMapTransform)),_.specularIntensityMap&&(p.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,_){_.matcap&&(p.matcap.value=_.matcap)}function v(p,_){let S=e.get(_).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function x_(i,e,t,n){let s={},r={};function a(S,A){let x=A.program;n.uniformBlockBinding(S,x,s[S.id])}function o(S,A){let x=s[S.id];x===void 0&&(g(S),x=h(S),s[S.id]=x,S.addEventListener("dispose",p));let I=A.program;n.updateUBOMapping(S,I);let C=e.render.frame;r[S.id]!==C&&(l(S),r[S.id]=C)}function h(S){let A=i.createBuffer(),x=S.__size,I=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,x,I),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function l(S){let A=s[S.id],x=S.uniforms,I=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let C=0,M=x.length;C<M;C++){let T=x[C];if(Array.isArray(T))for(let B=0,D=T.length;B<D;B++)c(T[B],C,B,I);else c(T,C,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(S,A,x,I){if(d(S,A,x,I)===!0){let C=S.__offset,M=S.value;if(Array.isArray(M)){let T=0;for(let B=0;B<M.length;B++){let D=M[B],X=v(D,!0);u(D,S.__data,T),T+=X.storage/Float32Array.BYTES_PER_ELEMENT}}else u(M,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,C,S.__data)}}function u(S,A,x){typeof S=="number"||typeof S=="boolean"?A[x]=S:S.isMatrix3?(A[x]=S.elements[0],A[x+1]=S.elements[1],A[x+2]=S.elements[2],A[x+3]=0,A[x+4]=S.elements[3],A[x+5]=S.elements[4],A[x+6]=S.elements[5],A[x+7]=0,A[x+8]=S.elements[6],A[x+9]=S.elements[7],A[x+10]=S.elements[8],A[x+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-x),x):S.toArray(A,x)}function d(S,A,x,I){let C=S.value,M=A+"_"+x;if(Array.isArray(C)){I[M]===void 0&&(I[M]=[]);let T=I[M],B=!1;for(let D=0;D<C.length;D++)f(C[D],T,D)===!0&&(B=!0);return B}return f(C,I,M)}function f(S,A,x){if(A[x]===void 0)return typeof S=="number"||typeof S=="boolean"?A[x]=S:ArrayBuffer.isView(S)?A[x]=S.slice():A[x]=S.clone(),!0;{let I=A[x];if(typeof S=="number"||typeof S=="boolean"){if(I!==S)return A[x]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(I.equals(S)===!1)return I.copy(S),!0}}return!1}function g(S){let A=S.uniforms,x=0,I=16;for(let M=0,T=A.length;M<T;M++){let B=Array.isArray(A[M])?A[M]:[A[M]];for(let D=0,X=B.length;D<X;D++){let J=B[D],ie=Array.isArray(J.value)?J.value:[J.value],P=Array.isArray(A[M])||Array.isArray(J.value),R=x;for(let F=0,he=ie.length;F<he;F++){let K=ie[F],re=v(K,P),de=x%I,Ke=de%re.boundary,Pe=de+Ke;x+=Ke,Pe!==0&&I-Pe<re.storage&&(x+=I-Pe),F===0&&(R=x),x+=re.storage}let z=J.type==="int"?Int32Array:J.type==="uint"?Uint32Array:Float32Array;J.__data=new z((x-R)/Float32Array.BYTES_PER_ELEMENT),J.__offset=R}}let C=x%I;return C>0&&(x+=I-C),S.__size=x,S.__cache={},this}function v(S,A){let x={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(x.boundary=4,x.storage=4):S.isVector2?(x.boundary=8,x.storage=8):S.isVector3||S.isColor?(x.boundary=16,x.storage=12):S.isVector4?(x.boundary=16,x.storage=16):S.isMatrix3?(x.boundary=16,x.storage=48):S.isMatrix4?(x.boundary=16,x.storage=64):S.isTexture?Lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(x.boundary=16,x.storage=S.byteLength):Lt("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(S){let A=S.target;A.removeEventListener("dispose",p),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function _(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:_}}var __=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function y_(){return Gi===null&&(Gi=new Ls(__,16,16,_s,Pi),Gi.name="DFG_LUT",Gi.minFilter=Bn,Gi.magFilter=Bn,Gi.wrapS=gi,Gi.wrapT=gi,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var za=class{constructor(e={}){let{canvas:t=sd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=si}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=f,p=new Set([ml,pl,fl]),_=new Set([si,Ri,Lr,Vs,hl,ul]),S=new Uint32Array(4),A=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},I=null,C=null,M=[],T=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,X=!1,J=null,ie=null,P=null,R=null;this._outputColorSpace=Zn;let z=0,F=0,he=null,K=-1,re=null,de=new yn,Ke=new yn,Pe=null,oe=new qt(0),Ue=0,Qe=t.width,at=t.height,Re=1,ht=null,an=null,_t=new yn(0,0,Qe,at),Nt=new yn(0,0,Qe,at),Vt=!1,xe=new ds,De=new No,Ie=!1,We=!1,Ne=new Xt,Ct=new q,dt=new yn,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Gt=!1;function Qt(){return he===null?Re:1}let Z=n;function gn(b,k){return t.getContext(b,k)}let zt,en,ke,on,yt,ze,L,w,ee,be,le,Le,Te,ce,ne,Fe,G,pe,te,Me,Ae,we,Xe;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Oe,!1),t.addEventListener("webglcontextrestored",Ot,!1),t.addEventListener("webglcontextcreationerror",$e,!1),Z===null){let k="webgl2";if(Z=gn(k,b),Z===null)throw gn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ut()}catch(b){throw t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",Ot,!1),t.removeEventListener("webglcontextcreationerror",$e,!1),Dt("WebGLRenderer: "+b.message),b}function Ut(){zt=new Pg(Z),zt.init(),Ae=new d_(Z,zt),en=new yg(Z,zt,e,Ae),ke=new h_(Z,zt),en.reversedDepthBuffer&&d&&ke.buffers.depth.setReversed(!0),ie=Z.createFramebuffer(),P=Z.createFramebuffer(),R=Z.createFramebuffer(),on=new Dg(Z),yt=new Jx,ze=new u_(Z,zt,ke,yt,en,Ae,on),L=new Rg(D),w=new Up(Z),we=new xg(Z,w),ee=new Ig(Z,w,on,we),be=new Ug(Z,ee,w,we,on),pe=new Ng(Z,en,ze),ne=new vg(yt),le=new $x(D,L,zt,en,we,ne),Le=new g_(D,yt),Te=new jx,ce=new s_(zt),G=new gg(D,L,ke,be,g,h),Fe=new c_(D,be,en),Xe=new x_(Z,on,en,ke),te=new _g(Z,zt,on),Me=new Lg(Z,zt,on),on.programs=le.programs,D.capabilities=en,D.extensions=zt,D.properties=yt,D.renderLists=Te,D.shadowMap=Fe,D.state=ke,D.info=on}v!==si&&(B=new Og(v,t.width,t.height,o,s,r));let se=new Nh(D,Z);this.xr=se,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let b=zt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=zt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Re},this.setPixelRatio=function(b){b!==void 0&&(Re=b,this.setSize(Qe,at,!1))},this.getSize=function(b){return b.set(Qe,at)},this.setSize=function(b,k,O=!0){if(se.isPresenting){Lt("WebGLRenderer: Can't change size while VR device is presenting.");return}Qe=b,at=k,t.width=Math.floor(b*Re),t.height=Math.floor(k*Re),O===!0&&(t.style.width=b+"px",t.style.height=k+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(Qe*Re,at*Re).floor()},this.setDrawingBufferSize=function(b,k,O){Qe=b,at=k,Re=O,t.width=Math.floor(b*O),t.height=Math.floor(k*O),this.setViewport(0,0,b,k)},this.setEffects=function(b){if(v===si){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let k=0;k<b.length;k++)if(b[k].isOutputPass===!0){Lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(de)},this.getViewport=function(b){return b.copy(_t)},this.setViewport=function(b,k,O,V){b.isVector4?_t.set(b.x,b.y,b.z,b.w):_t.set(b,k,O,V),ke.viewport(de.copy(_t).multiplyScalar(Qt()).round())},this.getScissor=function(b){return b.copy(Nt)},this.setScissor=function(b,k,O,V){b.isVector4?Nt.set(b.x,b.y,b.z,b.w):Nt.set(b,k,O,V),ke.scissor(Ke.copy(Nt).multiplyScalar(Qt()).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(b){ke.setScissorTest(Vt=b)},this.setOpaqueSort=function(b){ht=b},this.setTransparentSort=function(b){an=b},this.getClearColor=function(b){return b.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(b=!0,k=!0,O=!0){let V=0;if(b){let $=!1;if(he!==null){let Q=he.texture.format;$=p.has(Q)}if($){let Q=he.texture.type,Ee=_.has(Q),fe=G.getClearColor(),me=G.getClearAlpha(),Ge=fe.r,it=fe.g,et=fe.b;Ee?(S[0]=Ge,S[1]=it,S[2]=et,S[3]=me,Z.clearBufferuiv(Z.COLOR,0,S)):(A[0]=Ge,A[1]=it,A[2]=et,A[3]=me,Z.clearBufferiv(Z.COLOR,0,A))}else V|=Z.COLOR_BUFFER_BIT}k&&(V|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),O&&(V|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&Z.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),J=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",Ot,!1),t.removeEventListener("webglcontextcreationerror",$e,!1),G.dispose(),Te.dispose(),ce.dispose(),ze.dispose(),yt.dispose(),L.dispose(),be.dispose(),ee.dispose(),we.dispose(),Xe.dispose(),le.dispose(),se.dispose(),se.removeEventListener("sessionstart",bs),se.removeEventListener("sessionend",wn),fi.stop()};function Oe(b){b.preventDefault(),fh("WebGLRenderer: Context Lost."),X=!0}function Ot(){fh("WebGLRenderer: Context Restored."),X=!1;let b=on.autoReset,k=Fe.enabled,O=Fe.autoUpdate,V=Fe.needsUpdate,$=Fe.type;Ut(),on.autoReset=b,Fe.enabled=k,Fe.autoUpdate=O,Fe.needsUpdate=V,Fe.type=$}function $e(b){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Wt(b){let k=b.target;k.removeEventListener("dispose",Wt),mn(k)}function mn(b){un(b),yt.remove(b)}function un(b){let k=yt.get(b).programs;k!==void 0&&(k.forEach(function(O){le.releaseProgram(O)}),b.isShaderMaterial&&le.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,O,V,$,Q){k===null&&(k=Ht);let Ee=$.isMesh&&$.matrixWorld.determinantAffine()<0,fe=wt(b,k,O,V,$);ke.setMaterial(V,Ee);let me=O.index,Ge=1;if(V.wireframe===!0){if(me=ee.getWireframeAttribute(O),me===void 0)return;Ge=2}let it=O.drawRange,et=O.attributes.position,Be=it.start*Ge,ge=(it.start+it.count)*Ge;Q!==null&&(Be=Math.max(Be,Q.start*Ge),ge=Math.min(ge,(Q.start+Q.count)*Ge)),me!==null?(Be=Math.max(Be,0),ge=Math.min(ge,me.count)):et!=null&&(Be=Math.max(Be,0),ge=Math.min(ge,et.count));let qe=ge-Be;if(qe<0||qe===1/0)return;we.setup($,V,fe,O,me);let lt,ue=te;if(me!==null&&(lt=w.get(me),ue=Me,ue.setIndex(lt)),$.isMesh)V.wireframe===!0?(ke.setLineWidth(V.wireframeLinewidth*Qt()),ue.setMode(Z.LINES)):ue.setMode(Z.TRIANGLES);else if($.isLine){let je=V.linewidth;je===void 0&&(je=1),ke.setLineWidth(je*Qt()),$.isLineSegments?ue.setMode(Z.LINES):$.isLineLoop?ue.setMode(Z.LINE_LOOP):ue.setMode(Z.LINE_STRIP)}else $.isPoints?ue.setMode(Z.POINTS):$.isSprite&&ue.setMode(Z.TRIANGLES);if($.isBatchedMesh)if(zt.get("WEBGL_multi_draw"))ue.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let je=$._multiDrawStarts,ae=$._multiDrawCounts,St=$._multiDrawCount,Ve=me?w.get(me).bytesPerElement:1,bt=yt.get(V).currentProgram.getUniforms();for(let tt=0;tt<St;tt++)bt.setValue(Z,"_gl_DrawID",tt),ue.render(je[tt]/Ve,ae[tt])}else if($.isInstancedMesh)ue.renderInstances(Be,qe,$.count);else if(O.isInstancedBufferGeometry){let je=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,ae=Math.min(O.instanceCount,je);ue.renderInstances(Be,qe,ae)}else ue.render(Be,qe)};function Wi(b,k,O,V){J!==null&&b.isNodeMaterial&&J.setObject(V,b),Ie===!0&&ne.setState(b,O,!1),b.transparent===!0&&b.side===Xn&&b.forceSinglePass===!1?(b.side=kn,b.needsUpdate=!0,Se(b,k,V),b.side=xs,b.needsUpdate=!0,Se(b,k,V),b.side=Xn):Se(b,k,V)}this.compile=function(b,k,O=null){O===null&&(O=b),J!==null&&J.renderStart(b,k,O),C=ce.get(O),C.init(k),T.push(C),O.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(C.pushLight($),$.castShadow&&C.pushShadow($))}),b!==O&&b.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(C.pushLight($),$.castShadow&&C.pushShadow($))}),C.setupLights(),J!==null&&J.updateLights(C.state.lightsArray),We=this.localClippingEnabled,Ie=ne.init(this.clippingPlanes,We),Ie===!0&&ne.setGlobalState(this.clippingPlanes,k),J!==null&&Fe.render(C.state.shadowsArray,O,k);let V=new Set;return b.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Q=$.material;if(Q)if(Array.isArray(Q))for(let Ee=0;Ee<Q.length;Ee++){let fe=Q[Ee];Wi(fe,O,k,$),V.add(fe)}else Wi(Q,O,k,$),V.add(Q)}),C=T.pop(),J!==null&&J.renderEnd(),V},this.compileAsync=function(b,k,O=null){let V=this.compile(b,k,O);return new Promise($=>{function Q(){if(V.forEach(function(Ee){let me=yt.get(Ee).currentProgram;(me===void 0||me.isReady())&&V.delete(Ee)}),V.size===0){$(b);return}setTimeout(Q,10)}zt.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let Cn=null;function Ys(b){Cn&&Cn(b)}function bs(){fi.stop()}function wn(){fi.start()}let fi=new Bd;fi.setAnimationLoop(Ys),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(b){Cn=b,se.setAnimationLoop(b),b===null?fi.stop():fi.start()},se.addEventListener("sessionstart",bs),se.addEventListener("sessionend",wn),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;J!==null&&J.renderStart(b,k);let O=se.enabled===!0&&se.isPresenting===!0,V=B!==null&&(he===null||O)&&B.begin(D,he);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(k),k=se.getCamera()),b.isScene===!0&&b.onBeforeRender(D,b,k,he),C=ce.get(b,T.length),C.init(k),C.state.textureUnits=ze.getTextureUnits(),T.push(C),Ne.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?De.setFromArrayCamera(k):xe.setFromProjectionMatrix(Ne,xi,k.reversedDepth),We=this.localClippingEnabled,Ie=ne.init(this.clippingPlanes,We),I=Te.get(b,M.length),I.init(),M.push(I),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Ee=D.xr.getDepthSensingMesh();Ee!==null&&rs(Ee,k,-1/0,D.sortObjects)}rs(b,k,0,D.sortObjects),I.finish(),J!==null&&J.updateLights(C.state.lightsArray),D.sortObjects===!0&&I.sort(ht,an),Gt=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Gt&&G.addToRenderList(I,b),this.info.autoReset===!0&&this.info.reset(),Ie===!0&&ne.beginShadows();let $=C.state.shadowsArray;if(Fe.render($,b,k),Ie===!0&&ne.endShadows(),(V&&B.hasRenderPass())===!1){let Ee=I.opaque,fe=I.transmissive;if(C.setupLights(),k.isArrayCamera){let me=k.cameras;if(fe.length>0)for(let Ge=0,it=me.length;Ge<it;Ge++){let et=me[Ge];ws(Ee,fe,b,et)}Gt&&G.render(b);for(let Ge=0,it=me.length;Ge<it;Ge++){let et=me[Ge];Zs(I,b,et,et.viewport)}}else fe.length>0&&ws(Ee,fe,b,k),Gt&&G.render(b),Zs(I,b,k)}he!==null&&F===0&&(ze.updateMultisampleRenderTarget(he),ze.updateRenderTargetMipmap(he)),V&&B.end(D),b.isScene===!0&&b.onAfterRender(D,b,k),we.resetDefaultState(),K=-1,re=null,T.pop(),T.length>0?(C=T[T.length-1],ze.setTextureUnits(C.state.textureUnits),Ie===!0&&ne.setGlobalState(D.clippingPlanes,C.state.camera)):C=null,M.pop(),M.length>0?I=M[M.length-1]:I=null,J!==null&&J.renderEnd()};function rs(b,k,O,V){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)O=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)C.pushLight(b),b.castShadow&&C.pushShadow(b);else if(b.isSprite){let Ee=k.isArrayCamera?De:xe;if(!b.frustumCulled||b.intersectsFrustum(Ee)){V&&dt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ne);let fe=be.update(b),me=b.material;me.visible&&I.push(b,fe,me,O,dt.z,null,k)}}else if(b.isMesh||b.isLine||b.isPoints){let Ee=k.isArrayCamera?De:xe;if(!b.frustumCulled||b.intersectsFrustum(Ee)){let fe=be.update(b),me=b.material;if(V&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),dt.copy(b.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),dt.copy(fe.boundingSphere.center)),dt.applyMatrix4(b.matrixWorld).applyMatrix4(Ne)),Array.isArray(me)){let Ge=fe.groups;for(let it=0,et=Ge.length;it<et;it++){let Be=Ge[it],ge=me[Be.materialIndex];ge&&ge.visible&&I.push(b,fe,ge,O,dt.z,Be,k)}}else me.visible&&I.push(b,fe,me,O,dt.z,null,k)}}}let Q=b.children;for(let Ee=0,fe=Q.length;Ee<fe;Ee++)rs(Q[Ee],k,O,V)}function Zs(b,k,O,V){let{opaque:$,transmissive:Q,transparent:Ee}=b;C.setupLightsView(O),Ie===!0&&ne.setGlobalState(D.clippingPlanes,O),V&&ke.viewport(de.copy(V)),$.length>0&&j($,k,O),Q.length>0&&j(Q,k,O),Ee.length>0&&j(Ee,k,O),ke.buffers.depth.setTest(!0),ke.buffers.depth.setMask(!0),ke.buffers.color.setMask(!0),ke.setPolygonOffset(!1)}function ws(b,k,O,V){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[V.id]===void 0){let Be=zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[V.id]=new li(1,1,{generateMipmaps:!0,type:Be?Pi:si,minFilter:Ci,samples:Math.max(4,en.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nn.workingColorSpace})}let Q=C.state.transmissionRenderTarget[V.id],Ee=V.viewport||de;Q.setSize(Ee.z*D.transmissionResolutionScale,Ee.w*D.transmissionResolutionScale);let fe=D.getRenderTarget(),me=D.getActiveCubeFace(),Ge=D.getActiveMipmapLevel();D.setRenderTarget(Q),D.getClearColor(oe),Ue=D.getClearAlpha(),Ue<1&&D.setClearColor(16777215,.5),D.clear(),Gt&&G.render(O);let it=D.toneMapping;D.toneMapping=zi;let et=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),C.setupLightsView(V),Ie===!0&&ne.setGlobalState(D.clippingPlanes,V),j(b,O,V),ze.updateMultisampleRenderTarget(Q),ze.updateRenderTargetMipmap(Q),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let ge=0,qe=k.length;ge<qe;ge++){let lt=k[ge],{object:ue,geometry:je,material:ae,group:St}=lt;if(ae.side===Xn&&ue.layers.test(V.layers)){let Ve=ae.side;ae.side=kn,ae.needsUpdate=!0,ye(ue,O,V,je,ae,St),ae.side=Ve,ae.needsUpdate=!0,Be=!0}}Be===!0&&(ze.updateMultisampleRenderTarget(Q),ze.updateRenderTargetMipmap(Q))}D.setRenderTarget(fe,me,Ge),D.setClearColor(oe,Ue),et!==void 0&&(V.viewport=et),D.toneMapping=it}function j(b,k,O){let V=k.isScene===!0?k.overrideMaterial:null;for(let $=0,Q=b.length;$<Q;$++){let Ee=b[$],{object:fe,geometry:me,group:Ge}=Ee,it=Ee.material;it.allowOverride===!0&&V!==null&&(it=V),fe.layers.test(O.layers)&&ye(fe,k,O,me,it,Ge)}}function ye(b,k,O,V,$,Q){J!==null&&$.isNodeMaterial&&J.setObject(b,$),b.onBeforeRender(D,k,O,V,$,Q),b.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),$.onBeforeRender(D,k,O,V,b,Q),$.transparent===!0&&$.side===Xn&&$.forceSinglePass===!1?($.side=kn,$.needsUpdate=!0,D.renderBufferDirect(O,k,V,$,b,Q),$.side=xs,$.needsUpdate=!0,D.renderBufferDirect(O,k,V,$,b,Q),$.side=Xn):D.renderBufferDirect(O,k,V,$,b,Q),b.onAfterRender(D,k,O,V,$,Q)}function Je(b){let k=0;for(let O of b)O.texture!==null&&k++;return k}function Se(b,k,O){k.isScene!==!0&&(k=Ht);let V=yt.get(b),$=C.state.lights,Q=C.state.shadowsArray,Ee=$.state.version,fe=le.getParameters(b,$.state,Q,k,O,C.state.lightProbeGridArray),me=le.getProgramCacheKey(fe),Ge=V.programs;V.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?k.environment:null,V.fog=k.fog;let it=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;V.envMap=L.get(b.envMap||V.environment,it),V.envMapRotation=V.environment!==null&&b.envMap===null?k.environmentRotation:b.envMapRotation,Ge===void 0&&(b.addEventListener("dispose",Wt),Ge=new Map,V.programs=Ge,V.programVariants=new Map);let et=Ge.get(me);if(et!==void 0){if(V.currentProgram===et&&V.lightsStateVersion===Ee)return vt(b,fe),et}else fe.uniforms=le.getUniforms(b),J!==null&&b.isNodeMaterial&&J.build(b,O,fe),b.onBeforeCompile(fe,D),et=le.acquireProgram(fe,me),Ge.set(me,et),V.uniforms=fe.uniforms;let Be=V.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Be.clippingPlanes=ne.uniform),vt(b,fe),V.needsLights=Kt(b),V.lightsStateVersion=Ee,V.needsLights&&(Be.ambientLightColor.value=$.state.ambient,Be.lightProbe.value=$.state.probe,Be.sunLights.value=$.state.sun,Be.sunLightShadows.value=$.state.sunShadow,Be.directionalLights.value=$.state.directional,Be.directionalLightShadows.value=$.state.directionalShadow,Be.spotLights.value=$.state.spot,Be.spotLightShadows.value=$.state.spotShadow,Be.rectAreaLights.value=$.state.rectArea,Be.ltc_1.value=$.state.rectAreaLTC1,Be.ltc_2.value=$.state.rectAreaLTC2,Be.pointLights.value=$.state.point,Be.pointLightShadows.value=$.state.pointShadow,Be.hemisphereLights.value=$.state.hemi,Be.sunShadowMatrix.value=$.state.sunShadowMatrix,Be.sunShadowCascade.value=$.state.sunShadowCascade,Be.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Be.spotLightMatrix.value=$.state.spotLightMatrix,Be.spotLightMap.value=$.state.spotLightMap,Be.pointShadowMatrix.value=$.state.pointShadowMatrix),V.numLightProbeGrids=Je(C.state.lightProbeGridArray),V.currentProgram=et,V.uniformsList=null,et}function nt(b,k,O,V,$){let Q=yt.get(b),Ee=Q.currentProgram.id+","+V+","+$,fe=Q.programVariants.get(Ee);return fe===void 0?(fe=Se(b,k,O),Q.programVariants.set(Ee,fe)):(Q.currentProgram=fe,Q.uniformsList=null,Q.outputColorSpace=V,Q.toneMapping=$),fe}function Rt(b){if(b.uniformsList===null){let k=b.currentProgram.getUniforms();b.uniformsList=Nr.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function vt(b,k){let O=yt.get(b);O.outputColorSpace=k.outputColorSpace,O.batching=k.batching,O.batchingColor=k.batchingColor,O.instancing=k.instancing,O.instancingColor=k.instancingColor,O.instancingMorph=k.instancingMorph,O.skinning=k.skinning,O.morphTargets=k.morphTargets,O.morphNormals=k.morphNormals,O.morphColors=k.morphColors,O.morphTargetsCount=k.morphTargetsCount,O.numClippingPlanes=k.numClippingPlanes,O.numIntersection=k.numClipIntersection,O.vertexAlphas=k.vertexAlphas,O.vertexTangents=k.vertexTangents,O.toneMapping=k.toneMapping}function wt(b,k,O,V,$){k.isScene!==!0&&(k=Ht),ze.resetTextureUnits();let Q=k.fog,Ee=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?k.environment:null,fe=he===null?D.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:nn.workingColorSpace,me=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ge=L.get(V.envMap||Ee,me),it=V.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,et=!!O.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Be=!!O.morphAttributes.position,ge=!!O.morphAttributes.normal,qe=!!O.morphAttributes.color,lt=zi;V.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(lt=D.toneMapping);let ue=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,je=ue!==void 0?ue.length:0,ae=yt.get(V),St=C.state.lights;if(Ie===!0&&(We===!0||b!==re)){let N=b===re&&V.id===K;ne.setState(V,b,N)}let Ve=!1,bt=!1;V.version===ae.__version?ae.needsLights&&ae.lightsStateVersion!==St.state.version||$.isBatchedMesh&&ae.batching===!1||!$.isBatchedMesh&&ae.batching===!0||$.isBatchedMesh&&ae.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&ae.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&ae.instancing===!1||!$.isInstancedMesh&&ae.instancing===!0||$.isSkinnedMesh&&ae.skinning===!1||!$.isSkinnedMesh&&ae.skinning===!0||$.isInstancedMesh&&ae.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&ae.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&ae.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&ae.instancingMorph===!1&&$.morphTexture!==null||ae.envMap!==Ge||V.fog===!0&&ae.fog!==Q||ae.numClippingPlanes!==void 0&&(ae.numClippingPlanes!==ne.numPlanes||ae.numIntersection!==ne.numIntersection)||ae.vertexAlphas!==it||ae.vertexTangents!==et||ae.morphTargets!==Be||ae.morphNormals!==ge||ae.morphColors!==qe||ae.morphTargetsCount!==je||ae.numLightProbeGrids!==Je(C.state.lightProbeGridArray)?Ve=!0:(ae.outputColorSpace!==fe||ae.toneMapping!==lt)&&(bt=!0):(Ve=!0,ae.__version=V.version);let tt=ae.currentProgram;(Ve===!0||bt===!0)&&(tt=bt===!0?nt(V,k,$,fe,lt):Se(V,k,$),J&&V.isNodeMaterial&&J.onUpdateProgram(V,tt,ae));let sn=!1,ut=!1,Bt=!1,mt=tt.getUniforms(),ft=ae.uniforms;if(ke.useProgram(tt.program)&&(sn=!0,ut=!0,Bt=!0),V.id!==K&&(K=V.id,ut=!0),sn||re!==b){ke.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),mt.setValue(Z,"projectionMatrix",b.projectionMatrix),mt.setValue(Z,"viewMatrix",b.matrixWorldInverse);let W=mt.map.cameraPosition;W!==void 0&&W.setValue(Z,Ct.setFromMatrixPosition(b.matrixWorld)),en.logarithmicDepthBuffer&&mt.setValue(Z,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&mt.setValue(Z,"isOrthographic",b.isOrthographicCamera===!0),re!==b&&(re=b,ut=!0,Bt=!0)}if(ae.needsLights&&(St.state.sunShadowMap.length>0&&mt.setValue(Z,"sunShadowMap",St.state.sunShadowMap,ze),St.state.directionalShadowMap.length>0&&mt.setValue(Z,"directionalShadowMap",St.state.directionalShadowMap,ze),St.state.spotShadowMap.length>0&&mt.setValue(Z,"spotShadowMap",St.state.spotShadowMap,ze),St.state.pointShadowMap.length>0&&mt.setValue(Z,"pointShadowMap",St.state.pointShadowMap,ze)),$.isSkinnedMesh){mt.setOptional(Z,$,"bindMatrix"),mt.setOptional(Z,$,"bindMatrixInverse");let N=$.skeleton;N&&(N.boneTexture===null&&N.computeBoneTexture(),mt.setValue(Z,"boneTexture",N.boneTexture,ze))}$.isBatchedMesh&&(mt.setOptional(Z,$,"batchingTexture"),mt.setValue(Z,"batchingTexture",$._matricesTexture,ze),mt.setOptional(Z,$,"batchingIdTexture"),mt.setValue(Z,"batchingIdTexture",$._indirectTexture,ze),mt.setOptional(Z,$,"batchingColorTexture"),$._colorsTexture!==null&&mt.setValue(Z,"batchingColorTexture",$._colorsTexture,ze));let Zt=O.morphAttributes;if((Zt.position!==void 0||Zt.normal!==void 0||Zt.color!==void 0)&&pe.update($,O,tt),(ut||ae.receiveShadow!==$.receiveShadow)&&(ae.receiveShadow=$.receiveShadow,mt.setValue(Z,"receiveShadow",$.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&k.environment!==null&&(ft.envMapIntensity.value=k.environmentIntensity),ft.dfgLUT!==void 0&&(ft.dfgLUT.value=y_()),ut){if(mt.setValue(Z,"toneMappingExposure",D.toneMappingExposure),ae.needsLights&&rt(ft,Bt),Q&&V.fog===!0&&Le.refreshFogUniforms(ft,Q),Le.refreshMaterialUniforms(ft,V,Re,at,C.state.transmissionRenderTarget[b.id]),ae.needsLights&&ae.numLightProbeGrids>0){let N=x,W=0;for(let _e of C.state.lightProbeGridArray)_e.texture!==null&&(N.textures[W]=_e.texture,N.min[W]=_e.boundingBox.min,N.max[W]=_e.boundingBox.max,N.resolution[W]=_e.resolution,W++);for(let _e in N)N[_e].length=W;ft.probesSH.value=N.textures,ft.probesMin.value=N.min,ft.probesMax.value=N.max,ft.probesResolution.value=N.resolution}Nr.upload(Z,Rt(ae),ft,ze)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Nr.upload(Z,Rt(ae),ft,ze),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&mt.setValue(Z,"center",$.center),mt.setValue(Z,"modelViewMatrix",$.modelViewMatrix),mt.setValue(Z,"normalMatrix",$.normalMatrix),mt.setValue(Z,"modelMatrix",$.matrixWorld),V.uniformsGroups!==void 0){let N=V.uniformsGroups;for(let W=0,_e=N.length;W<_e;W++){let Ye=N[W];Xe.update(Ye,tt),Xe.bind(Ye,tt)}}return tt}function rt(b,k){b.ambientLightColor.needsUpdate=k,b.lightProbe.needsUpdate=k,b.sunLights.needsUpdate=k,b.sunLightShadows.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function Kt(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return he},this.setRenderTargetTextures=function(b,k,O){let V=yt.get(b);V.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),yt.get(b.texture).__webglTexture=k,yt.get(b.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:O,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,k){let O=yt.get(b);O.__webglFramebuffer=k,O.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(b,k=0,O=0){he=b,z=k,F=O;let V=null,$=!1,Q=!1;if(b){let fe=yt.get(b);if(fe.__useDefaultFramebuffer!==void 0){ke.bindFramebuffer(Z.FRAMEBUFFER,fe.__webglFramebuffer),de.copy(b.viewport),Ke.copy(b.scissor),Pe=b.scissorTest,ke.viewport(de),ke.scissor(Ke),ke.setScissorTest(Pe),K=-1;return}else if(fe.__webglFramebuffer===void 0)ze.setupRenderTarget(b);else if(fe.__hasExternalTextures)ze.rebindTextures(b,yt.get(b.texture).__webglTexture,yt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let it=b.depthTexture;if(fe.__boundDepthTexture!==it){if(it!==null&&yt.has(it)&&(b.width!==it.image.width||b.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(b)}}let me=b.texture;(me.isData3DTexture||me.isDataArrayTexture||me.isCompressedArrayTexture)&&(Q=!0);let Ge=yt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ge[k])?V=Ge[k][O]:V=Ge[k],$=!0):b.samples>0&&ze.useMultisampledRTT(b)===!1?V=yt.get(b).__webglMultisampledFramebuffer:Array.isArray(Ge)?V=Ge[O]:V=Ge,de.copy(b.viewport),Ke.copy(b.scissor),Pe=b.scissorTest}else de.copy(_t).multiplyScalar(Re).floor(),Ke.copy(Nt).multiplyScalar(Re).floor(),Pe=Vt;if(O!==0&&(V=ie),ke.bindFramebuffer(Z.FRAMEBUFFER,V)&&ke.drawBuffers(b,V),ke.viewport(de),ke.scissor(Ke),ke.setScissorTest(Pe),$){let fe=yt.get(b.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+k,fe.__webglTexture,O)}else if(Q){let fe=k;for(let me=0;me<b.textures.length;me++){let Ge=yt.get(b.textures[me]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+me,Ge.__webglTexture,O,fe)}}else if(b!==null&&O!==0){let fe=yt.get(b.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,fe.__webglTexture,O)}K=-1};function Mt(b){let k=yt.get(b);return(k.__readFormat!==b.format||k.__readType!==b.type)&&(k.__readFormat=b.format,k.__readType=b.type,k.__formatReadable=en.textureFormatReadable(b.format),k.__typeReadable=en.textureTypeReadable(b.type)),k}this.readRenderTargetPixels=function(b,k,O,V,$,Q,Ee,fe=0){if(!(b&&b.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=yt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ee!==void 0&&(me=me[Ee],Array.isArray(me)&&(me=me[0])),me){ke.bindFramebuffer(Z.FRAMEBUFFER,me);try{let Ge=b.textures[fe],it=Ge.format,et=Ge.type;b.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+fe);let Be=Mt(Ge);if(Be.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-V&&O>=0&&O<=b.height-$&&Z.readPixels(k,O,V,$,Ae.convert(it),Ae.convert(et),Q)}finally{let Ge=he!==null?yt.get(he).__webglFramebuffer:null;ke.bindFramebuffer(Z.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(b,k,O,V,$,Q,Ee,fe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=yt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ee!==void 0&&(me=me[Ee],Array.isArray(me)&&(me=me[0])),me)if(k>=0&&k<=b.width-V&&O>=0&&O<=b.height-$){ke.bindFramebuffer(Z.FRAMEBUFFER,me);let Ge=b.textures[fe],it=Ge.format,et=Ge.type;b.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+fe);let Be=Mt(Ge);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ge=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,ge),Z.bufferData(Z.PIXEL_PACK_BUFFER,Q.byteLength,Z.STREAM_READ),Z.readPixels(k,O,V,$,Ae.convert(it),Ae.convert(et),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let qe=he!==null?yt.get(he).__webglFramebuffer:null;ke.bindFramebuffer(Z.FRAMEBUFFER,qe);let lt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await ad(Z,lt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,ge),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Q),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(ge),Z.deleteSync(lt),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,k=null,O=0){let V=Math.pow(2,-O),$=Math.floor(b.image.width*V),Q=Math.floor(b.image.height*V),Ee=k!==null?k.x:0,fe=k!==null?k.y:0;ze.setTexture2D(b,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,O,0,0,Ee,fe,$,Q),ke.unbindTexture()},this.copyTextureToTexture=function(b,k,O=null,V=null,$=0,Q=0){let Ee,fe,me,Ge,it,et,Be,ge,qe,lt=b.isCompressedTexture?b.mipmaps[Q]:b.image;if(O!==null)Ee=O.max.x-O.min.x,fe=O.max.y-O.min.y,me=O.isBox3?O.max.z-O.min.z:1,Ge=O.min.x,it=O.min.y,et=O.isBox3?O.min.z:0;else{let mt=Math.pow(2,-$);Ee=Math.floor(lt.width*mt),fe=Math.floor(lt.height*mt),b.isDataArrayTexture?me=lt.depth:b.isData3DTexture?me=Math.floor(lt.depth*mt):me=1,Ge=0,it=0,et=0}V!==null?(Be=V.x,ge=V.y,qe=V.z):(Be=0,ge=0,qe=0);let ue=Ae.convert(k.format),je=Ae.convert(k.type),ae;k.isData3DTexture?(ze.setTexture3D(k,0),ae=Z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(ze.setTexture2DArray(k,0),ae=Z.TEXTURE_2D_ARRAY):(ze.setTexture2D(k,0),ae=Z.TEXTURE_2D),ke.activeTexture(Z.TEXTURE0),ke.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,k.flipY),ke.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ke.pixelStorei(Z.UNPACK_ALIGNMENT,k.unpackAlignment);let St=ke.getParameter(Z.UNPACK_ROW_LENGTH),Ve=ke.getParameter(Z.UNPACK_IMAGE_HEIGHT),bt=ke.getParameter(Z.UNPACK_SKIP_PIXELS),tt=ke.getParameter(Z.UNPACK_SKIP_ROWS),sn=ke.getParameter(Z.UNPACK_SKIP_IMAGES);ke.pixelStorei(Z.UNPACK_ROW_LENGTH,lt.width),ke.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,lt.height),ke.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ge),ke.pixelStorei(Z.UNPACK_SKIP_ROWS,it),ke.pixelStorei(Z.UNPACK_SKIP_IMAGES,et);let ut=b.isDataArrayTexture||b.isData3DTexture,Bt=k.isDataArrayTexture||k.isData3DTexture;if(b.isDepthTexture){let mt=yt.get(b),ft=yt.get(k),Zt=yt.get(mt.__renderTarget),N=yt.get(ft.__renderTarget);ke.bindFramebuffer(Z.READ_FRAMEBUFFER,Zt.__webglFramebuffer),ke.bindFramebuffer(Z.DRAW_FRAMEBUFFER,N.__webglFramebuffer);for(let W=0;W<me;W++)ut&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,yt.get(b).__webglTexture,$,et+W),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,yt.get(k).__webglTexture,Q,qe+W)),Z.blitFramebuffer(Ge,it,Ge+Ee,it+fe,Be,ge,Be+Ee,ge+fe,Z.DEPTH_BUFFER_BIT,Z.NEAREST);ke.bindFramebuffer(Z.READ_FRAMEBUFFER,null),ke.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if($!==0||b.isRenderTargetTexture||yt.has(b)){let mt=yt.get(b),ft=yt.get(k);ke.bindFramebuffer(Z.READ_FRAMEBUFFER,P),ke.bindFramebuffer(Z.DRAW_FRAMEBUFFER,R);for(let Zt=0;Zt<me;Zt++)ut?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,mt.__webglTexture,$,et+Zt):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,mt.__webglTexture,$),Bt?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ft.__webglTexture,Q,qe+Zt):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,ft.__webglTexture,Q),$!==0?Z.blitFramebuffer(Ge,it,Ge+Ee,it+fe,Be,ge,Be+Ee,ge+fe,Z.COLOR_BUFFER_BIT,Z.NEAREST):Bt?Z.copyTexSubImage3D(ae,Q,Be,ge,qe+Zt,Ge,it,Ee,fe):Z.copyTexSubImage2D(ae,Q,Be,ge,Ge,it,Ee,fe);ke.bindFramebuffer(Z.READ_FRAMEBUFFER,null),ke.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Bt?b.isDataTexture||b.isData3DTexture?Z.texSubImage3D(ae,Q,Be,ge,qe,Ee,fe,me,ue,je,lt.data):k.isCompressedArrayTexture?Z.compressedTexSubImage3D(ae,Q,Be,ge,qe,Ee,fe,me,ue,lt.data):Z.texSubImage3D(ae,Q,Be,ge,qe,Ee,fe,me,ue,je,lt):b.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Q,Be,ge,Ee,fe,ue,je,lt.data):b.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Q,Be,ge,lt.width,lt.height,ue,lt.data):Z.texSubImage2D(Z.TEXTURE_2D,Q,Be,ge,Ee,fe,ue,je,lt);ke.pixelStorei(Z.UNPACK_ROW_LENGTH,St),ke.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ve),ke.pixelStorei(Z.UNPACK_SKIP_PIXELS,bt),ke.pixelStorei(Z.UNPACK_SKIP_ROWS,tt),ke.pixelStorei(Z.UNPACK_SKIP_IMAGES,sn),Q===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&Z.generateMipmap(ae),ke.unbindTexture()},this.initRenderTarget=function(b){yt.get(b).__webglFramebuffer===void 0&&ze.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?ze.setTextureCube(b,0):b.isData3DTexture?ze.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ze.setTexture2DArray(b,0):ze.setTexture2D(b,0),ke.unbindTexture()},this.resetState=function(){z=0,F=0,he=null,ke.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nn._getDrawingBufferColorSpace(e),t.unpackColorSpace=nn._getUnpackColorSpace()}};var Et=i=>(i-200)/10,tn=i=>(430-i)/10,zn=Math.random,Tt=Math.PI,Ms=Tt*2,Sn=(i,e,t)=>Math.max(e,Math.min(t,i)),Yt=(i,e,t)=>i+(e-i)*t,jl=i=>new qt(i),pn=i=>{let e=jl(i),t=e.r*.3+e.g*.59+e.b*.11;return e.lerp(new qt(t,t,t),.24).multiplyScalar(.86)},pt=(i,e,t=0)=>{let n=Math.imul(i|0,374761393)+Math.imul(e|0,668265263)+Math.imul(t|0,144269);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},Ql=(i,e,t=0,n=0)=>{let s=Math.floor(i),r=Math.floor(e),a=i-s,o=e-r,h=a*a*(3-2*a),l=o*o*(3-2*o),c=u=>t?(u%t+t)%t:u;return Yt(Yt(pt(c(s),c(r),n),pt(c(s+1),c(r),n),h),Yt(pt(c(s),c(r+1),n),pt(c(s+1),c(r+1),n),h),l)},Kn=(i,e,t=4,n=0,s=0)=>{let r=.5,a=0,o=1;for(let h=0;h<t;h++)a+=r*Ql(i*o,e*o,n*o,s+h),r*=.5,o*=2;return a/(1-Math.pow(.5,t))};function Br(i,e,t,n=2,s=!0){let r=new Uint8Array(i*e*4),a=new Float32Array(i*e),o=new Uint8Array(i*e*4);for(let l=0;l<e;l++)for(let c=0;c<i;c++){let u=t(c/i,l/e),d=l*i+c;a[d]=u[3],r[d*4]=Sn(u[0],0,255),r[d*4+1]=Sn(u[1],0,255),r[d*4+2]=Sn(u[2],0,255),r[d*4+3]=255}for(let l=0;l<e;l++)for(let c=0;c<i;c++){let u=a[l*i+(c+i-1)%i],d=a[l*i+(c+1)%i],f=a[(l+e-1)%e*i+c],g=a[(l+1)%e*i+c],v=(u-d)*n,p=(f-g)*n,_=1/Math.hypot(v,p,1),S=(l*i+c)*4;o[S]=127+127*v*_,o[S+1]=127+127*p*_,o[S+2]=127+127*_,o[S+3]=255}let h=(l,c)=>{let u=new Ls(l,i,e);return u.wrapS=u.wrapT=s?dr:gi,u.magFilter=Bn,u.minFilter=Ci,u.generateMipmaps=!0,u.anisotropy=4,c&&(u.colorSpace=Zn),u.needsUpdate=!0,u};return{map:h(r,1),normalMap:h(o)}}var $d=()=>Br(256,256,(i,e)=>{let n=e*8,s=Math.floor(n),r=i*4+s%2*.5,a=Math.floor(r),o=Math.min(r-a,1-(r-a))*2.1,h=Math.min(n-s,1-(n-s)),l=Math.min(o,h),c=Sn((l-.035)*14,0,1),u=Kn(i*8,e*8,3,8,3),d=(pt((a%4+4)%4,s,7)*.2+.82)*(.86+u*.26)*Yt(.62,1,c)*255;return[d,d*.985,d*.96,c*.55+u*.5]},2.6),M_=()=>Br(256,256,(i,e)=>{let t=Kn(i*6,e*6,5,6,11),n=Math.abs(Kn(i*4,e*4,4,4,23)-.5)*9,s=Sn(n,0,1),r=(.72+t*.42)*Yt(.72,1,s)*255;return[r,r*.98,r*.95,t*1.1+s*.35]},3),S_=()=>Br(128,128,(i,e)=>{let t=i*4,n=e*4+Math.floor(t)%2*.5,s=Math.min(t%1,1-t%1,n%1,1-n%1),r=Sn((s-.05)*9,0,1),a=Kn(i*8,e*8,3,8,5),o=(.8+pt(Math.floor(t),Math.floor(n)%4,2)*.16+a*.14)*Yt(.7,1,r)*255;return[o,o*.97,o*.92,r*.5+a*.4]},2),Kl=new Xt,b_=new oi,Jd=new Ai,Un=new q,Ws=new q,w_=new q,Kd=new Ft,At=class{constructor(e=.25){this.p=[],this.n=[],this.c=[],this.u=[],this.l=[],this.v=[],this.us=e}add(e,t,n={}){let s=e.index?e.toNonIndexed():e,r=s.attributes.position,a=s.attributes.normal,o=n.r||[0,0,0],h=n.s==null?[1,1,1]:typeof n.s=="number"?[n.s,n.s,n.s]:n.s,l=n.p||[0,0,0],c=n.ao??.28,u=typeof t=="string"?pn(t):t;Jd.set(o[0],o[1],o[2],n.order||"XYZ"),Kl.compose(Un.set(...l),b_.setFromEuler(Jd),w_.set(...h)),n.m&&Kl.premultiply(n.m),Kd.getNormalMatrix(Kl);let d=1e9,f=-1e9;for(let v=0;v<r.count;v++){let p=r.getY(v);d=Math.min(d,p),f=Math.max(f,p)}let g=[];for(let v=0;v<r.count;v++){let p=r.getY(v);Un.fromBufferAttribute(r,v).applyMatrix4(Kl),Ws.fromBufferAttribute(a,v).applyMatrix3(Kd).normalize();let _=1-c*(1-(p-d)/(f-d||1));this.p.push(Un.x,Un.y,Un.z),this.n.push(Ws.x,Ws.y,Ws.z);let S=n.j?1+(pt(Math.round(Un.x*9),Math.round(Un.y*9+Un.z*5),4)-.5)*n.j:1;if(this.c.push(u.r*_*S,u.g*_*S,u.b*_*S),this.l.push(n.limb||0),this.v.push(n.pv||0),g.push([Un.x,Un.y,Un.z,Ws.x,Ws.y,Ws.z]),v%3==2){if(n.flat)for(let A of g)this.u.push(.125,.0625);else{let A=Math.abs(g[0][3]+g[1][3]+g[2][3]),x=Math.abs(g[0][4]+g[1][4]+g[2][4]),I=Math.abs(g[0][5]+g[1][5]+g[2][5]);for(let C of g)x>A&&x>I?this.u.push(C[0]*this.us,C[2]*this.us):A>I?this.u.push(C[2]*this.us,C[1]*this.us):this.u.push(C[0]*this.us,C[1]*this.us)}g.length=0}}return this}geo(){let e=new bn,t=(n,s)=>new $t(n,s);return e.setAttribute("position",t(this.p,3)),e.setAttribute("normal",t(this.n,3)),e.setAttribute("color",t(this.c,3)),e.setAttribute("uv",t(this.u,2)),e.setAttribute("limb",t(this.l,1)),e.setAttribute("pv",t(this.v,1)),e}mesh(e,t=!0){let n=new Mn(this.geo(),e);return n.castShadow=t,n.receiveShadow=!0,n}},jd={},Qn=(i,e)=>jd[i]||(jd[i]=e()),It=()=>Qn("b",()=>T_(1,1,1,.06)),ct=(i=1,e=1,t=16)=>Qn("c"+i+e+t,()=>new yi(i,e,1,t)),Pt=(i=14)=>Qn("s"+i,()=>new Os(1,i,Math.ceil(i*.7))),On=(i,e=18)=>Qn("t"+i+e,()=>new wr(1,i,8,e)),Tn=(i=10)=>Qn("k"+i,()=>new yr(1,1,i)),rn=()=>Qn("sb",()=>new es(1,1,1));function T_(i,e,t,n){let s=new Jn,r=i/2-n,a=e/2-n;s.moveTo(-r,-a),s.lineTo(r,-a),s.lineTo(r,a),s.lineTo(-r,a),s.closePath();let o=new ts(s,{depth:t-2*n,bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelSegments:1,steps:1});return o.translate(0,0,-(t/2-n)),o}var Va=()=>Qn("on",()=>new br([[0,0],[.82,0],[.98,.16],[1.02,.4],[.9,.72],[.62,1.02],[.3,1.26],[.1,1.42],[.05,1.62],[0,1.72]].map(i=>new Ce(...i)),22));var vs=()=>Qn("ar",()=>{let i=new Jn;return i.moveTo(-.5,0),i.lineTo(-.5,.62),i.quadraticCurveTo(-.46,1,0,1.18),i.quadraticCurveTo(.46,1,.5,.62),i.lineTo(.5,0),new Fs(i,8)}),ys=i=>Qn("rk"+i,()=>{let e=new Sa(1,1),t=e.attributes.position;for(let n=0;n<t.count;n++){Un.fromBufferAttribute(t,n);let s=.72+.5*pt(Math.round(Un.x*50),Math.round(Un.y*50)+Math.round(Un.z*50)*7,i);t.setXYZ(n,Un.x*s,Un.y*s,Un.z*s)}return e.computeVertexNormals(),e}),Ui="#b98a3e",Hi="#aeb8c2",Fn="#5f3d24",Ha="#33201a",Or="#8f5a3a",Di=(i,e,t,n,s,r={})=>{let a=new q(...e),o=new q(...t),h=o.clone().sub(a),l=h.length(),c=new Xt().compose(a.add(o).multiplyScalar(.5),new oi().setFromUnitVectors(new q(0,1,0),h.normalize()),new q(1,1,1));return r.m&&c.premultiply(r.m),i.add(ct(n[1],n[0],7),s,{...r,m:c,s:[1,l,1]})},Li="#6f7984",Ni="#a87a3a",kr="#3b271b",ec="#17100c";function jn(i,e={}){let t=e.cloth,n=e.turb,s=e.m,r=(u,d,f)=>i.add(u,d,Object.assign({m:s},f)),a=e.plate||0,o=e.sash||Ni,h=e.skin||Or;for(let u of[-1,1]){let d={limb:u*.62,pv:1.08};r(ct(.15,.105,8),e.leg||"#4a4038",{p:[u*.15,.74,0],s:[1,.66,1],...d}),r(ct(.115,.1,8),kr,{p:[u*.15,.27,0],s:[1,.42,1],...d}),r(rn(),kr,{p:[u*.15,.06,.07],s:[.17,.12,.36],...d}),a&&r(rn(),Li,{p:[u*.15,.36,.1],s:[.15,.26,.05],...d})}if(r(ct(.27,.4,10),t,{p:[0,.93,0],s:[1,.52,.82],ao:.45}),r(ct(.37,.27,10),a||t,{p:[0,1.42,0],s:[1,.52,.68],ao:.3}),r(ct(.29,.29,10),o,{p:[0,1.15,0],s:[1,.1,.78],ao:0}),a){for(let u=0;u<3;u++)r(ct(.305+u*.028,.29+u*.028,10),Li,{p:[0,1.27+u*.15,.012],s:[1,.045,.71],ao:0});r(ct(.2,.17,8),Ni,{p:[0,1.45,.255],r:[Tt/2,0,0],s:[.42,.05,.42],ao:0})}for(let u of[-1,1])r(Pt(9),a?Li:t,{p:[u*.39,1.63,0],s:[.16,.13,.18]});r(ct(.1,.12,7),h,{p:[0,1.76,0],s:[1,.18,1]}),r(Pt(12),h,{p:[0,1.94,0],s:[.175,.215,.195],ao:.25}),r(rn(),ec,{p:[0,1.985,.172],s:[.25,.036,.05],ao:0});for(let u of[-1,1])r(Pt(6),"#0c0806",{p:[u*.066,1.95,.176],s:[.026,.017,.02],ao:0});r(rn(),h,{p:[0,1.915,.205],r:[-.25,0,0],s:[.042,.1,.05],ao:0});let l=e.hair||ec;r(Pt(9),l,{p:[0,1.82,.075],s:[.15,.13,.135],ao:0}),r(rn(),l,{p:[0,1.862,.19],s:[.19,.03,.045],ao:0}),e.helm?(r(Pt(12),e.helm,{p:[0,2.05,-.01],s:[.21,.21,.225],ao:.2}),r(Tn(6),e.helm,{p:[0,2.33,-.01],s:[.04,.2,.04],ao:0}),r(rn(),e.helm,{p:[0,1.98,.215],s:[.035,.17,.03],ao:0}),r(ct(.2,.27,10),"#4a5058",{p:[0,1.83,-.07],s:[1,.26,.82],ao:.35}),r(On(.24,14),n,{p:[0,2.04,-.01],r:[Tt/2-.1,0,0],s:[.2,.215,.2]})):(r(Pt(12),n,{p:[0,2.09,-.02],s:[.235,.16,.245],ao:.35}),r(On(.36,14),n,{p:[0,2.05,-.01],r:[Tt/2-.16,0,0],s:[.18,.195,.2],ao:.2}),r(On(.3,12),o,{p:[0,2.07,0],r:[Tt/2-.42,0,0],s:[.19,.2,.13],ao:0})),e.plume&&r(Tn(6),e.plume,{p:[0,2.4,-.04],r:[-.25,0,0],s:[.06,.36,.05],ao:0});let c=(u,d)=>{let f=d?{m:s,limb:.75,pv:1.62}:{m:s},g=[u*.42,1.6,0],v=d?[u*.5,1.28,.02]:[u*.52,1.28,.14],p=d?[u*.46,1,.2]:[u*.46,1.24,.46];Di(i,g,v,[.095,.08],t,f),Di(i,v,p,[.078,.06],a?kr:h,f),i.add(Pt(7),h,{p,s:.075,...f})};return c(1,0),c(-1,e.free),i}var Ss={cloth:"#28487a",turb:"#93a1b0",foe:1,sash:"#8a6a3a",helm:"#98a4b0",plate:"#46525f",leg:"#343c48"},nc={cloth:"#8f2716",turb:"#a8301c",sash:"#c9a05a",helm:"#9a8360",plate:"#5c4028",leg:"#4c3a2c"},A_=(i,e,t,n,s,r)=>i.add(Pt(14),r,{p:[e,t,n],s:[s,s,.1]}).add(On(.09,18),Li,{p:[e,t,n+.015],s:[s,s,.6]}).add(Pt(8),Ni,{p:[e,t,n+.1],s:[.09,.09,.06]}),cf=()=>{let i=jn(new At,Ss);return i.add(ct(.03,.03,6),Fn,{p:[.47,1.4,.48],s:[1,2.7,1]}).add(Tn(5),Hi,{p:[.47,2.92,.48],s:[.07,.42,.035],ao:0}).add(ct(.045,.045,6),"#7a2218",{p:[.47,2.66,.48],s:[1,.12,1]}),A_(i,-.47,1.2,.54,.4,"#26344a")},Qd=()=>{let i=jn(new At,{...Ss,helm:0,plate:0,cloth:"#3c4656",turb:"#5f6670"});return i.add(ct(.045,.045,6),Fn,{p:[.46,1.3,.55],r:[-.5,0,0],s:[1,1.4,1],limb:.9,pv:1.2}).add(Tn(5),Hi,{p:[.46,1.95,.47],r:[Tt/2,0,0],s:[.09,.5,.09],limb:.9,pv:1.2}).add(Tn(5),Hi,{p:[.46,1.95,0],r:[-Tt/2,0,0],s:[.09,.5,.09],limb:.9,pv:1.2}),i},E_=()=>{let i=jn(new At,{cloth:"#9a8a70",turb:"#8a5a2a",sash:"#5c3222",leg:"#8a7c66",free:1});return i.add(Pt(10),"#5c4030",{p:[0,1.5,-.36],s:[.32,.36,.24]}).add(ct(.12,.12,8),"#7a6248",{p:[0,1.86,-.34],r:[0,0,Tt/2],s:[1,.62,1]}),i};function tc(i,e,t){for(let n of[-1,1])i.add(rn(),kr,{p:[n*.13,.06,.08],s:[.14,.12,.3],limb:n*.4,pv:.9});i.add(Qn("sk",()=>new br([[0,0],[.44,0],[.42,.1],[.32,.6],[.235,1.02],[0,1.04]].map(n=>new Ce(...n)),14)),e,{p:[0,.1,0],s:[1,1,.85],ao:.45}),i.add(On(.07,16),Ni,{p:[0,.2,0],r:[Tt/2,0,0],s:[.435,.37,.4]}),i.add(ct(.29,.215,10),t,{p:[0,1.35,0],s:[1,.5,.68],ao:.3}),i.add(ct(.085,.1,7),Or,{p:[0,1.67,0],s:[1,.16,1]}),i.add(Pt(12),Or,{p:[0,1.84,.015],s:[.155,.2,.175],ao:.2}),i.add(Pt(9),ec,{p:[0,1.9,-.03],s:[.17,.185,.18],ao:0});for(let n of[-1,1])i.add(Pt(6),"#0c0806",{p:[n*.06,1.85,.175],s:[.024,.016,.02],ao:0}),i.add(rn(),ec,{p:[n*.062,1.89,.172],s:[.07,.015,.03],ao:0});i.add(rn(),Or,{p:[0,1.815,.19],s:[.032,.08,.04],ao:0}),i.add(Pt(12),t,{p:[0,1.9,-.065],s:[.215,.235,.2],ao:.25}),i.add(Tn(9),t,{p:[0,1.42,-.17],s:[.36,1.05,.2],ao:.35});for(let n of[-1,1])Di(i,[n*.31,1.53,0],[n*.38,1.25,.1],[.08,.065],t),Di(i,[n*.38,1.25,.1],[n*.12,1.3,.32],[.06,.05],Or),i.add(Pt(6),Or,{p:[n*.1,1.3,.33],s:.06});return i}var C_=()=>tc(new At,"#6e2230","#a07a34").add(Pt(10),"#6b4632",{p:[0,1.24,.38],s:[.24,.22,.2]}).add(ct(.1,.08,9),"#6b4632",{p:[0,1.46,.38],s:[1,.1,1]}),R_=()=>tc(new At,"#24504a","#8a4a30").add(Pt(9),"#87755a",{p:[0,1.27,.36],s:[.26,.2,.18]}),P_=()=>{let i=jn(new At,{cloth:"#857a68",turb:"#b5ac9a",sash:"#5a4030",leg:"#80745f",hair:"#b9b2a6"});return i.add(ct(.035,.045,6),Fn,{p:[.47,.95,.48],s:[1,1.9,1]}),i},I_=()=>jn(new At,{cloth:"#9a8a70",turb:"#1f3a63",sash:"#1c2c48",leg:"#8a7c66",foe:1,free:1}),ef=()=>Qn("dr",()=>{let i=new Jn;return i.moveTo(0,0),i.lineTo(1,0),i.lineTo(1,2.24),i.quadraticCurveTo(.08,1.9,0,1.18),i.closePath(),new ts(i,{depth:.13,bevelEnabled:!1,curveSegments:8})}),tf=i=>{let e=jn(i||new At,{cloth:"#232a3a",turb:"#171c28",sash:"#4a5264",leg:"#171c28",foe:1});return e.add(Pt(9),"#171c28",{p:[0,1.84,.06],s:[.185,.135,.165],ao:0}),Di(e,[.46,1.2,.44],[.5,1.95,.78],[.035,.012],"#c3ccd6"),e.add(rn(),Ni,{p:[.463,1.27,.47],r:[.4,0,0],s:[.2,.035,.06],ao:0}),e};function Uh(i){let e=new At,t=i?"#54301c":"#2a2428",n=i?"#1f100a":"#100c0c",s=(a,o,h)=>e.add(a,o,h);for(let a of[-1,1])for(let o of[-1,1]){let h={limb:a*o*.8,pv:1.45};s(ct(.17,.1,8),t,{p:[a*.27,1.12,o*.86],s:[1,.75,1],...h}),s(ct(.085,.075,7),t,{p:[a*.27,.5,o*.86],s:[1,.62,1],...h}),s(ct(.09,.125,8),n,{p:[a*.27,.1,o*.86],s:[1,.2,1],...h})}s(Pt(16),t,{p:[0,1.72,0],s:[.45,.5,1.24],ao:.4}),s(Pt(12),t,{p:[0,1.78,.85],s:[.4,.5,.45],ao:.2}),s(Pt(12),t,{p:[0,1.82,-.85],s:[.43,.48,.48],ao:.2}),Di(e,[0,1.95,.98],[0,2.92,1.62],[.33,.2],t),Di(e,[0,2.96,1.52],[0,2.6,2.18],[.2,.115],t),s(Pt(8),t,{p:[0,2.92,1.55],s:[.19,.21,.24]}),s(Pt(8),n,{p:[0,2.57,2.2],s:[.12,.11,.12]});for(let a of[-1,1])s(Tn(6),t,{p:[a*.11,3.2,1.48],s:[.055,.2,.055]}),s(Pt(6),"#080504",{p:[a*.165,2.92,1.72],s:.034,ao:0});for(let a=0;a<7;a++)s(rn(),n,{p:[0,3.06-a*.16,1.42-a*.12],r:[-.7,0,0],s:[.07,.28,.2]});s(Tn(7),n,{p:[0,1.38,-1.42],r:[2.95,0,0],s:[.14,1.1,.14],limb:.25,pv:1.95}),s(rn(),Li,{p:[0,2.86,1.9],r:[.95,0,0],s:[.17,.42,.05],ao:0}),s(ct(.47,.56,12),i?"#6e2015":"#1f3352",{p:[0,1.75,-.1],s:[1.02,.92,1.35],ao:.4}),s(Pt(12),i?"#6e2015":"#1f3352",{p:[0,1.8,-.1],s:[.48,.5,.74],ao:.3}),s(On(.09,14),Ni,{p:[0,2.05,1.05],r:[.9,0,0],s:.37}),s(It(),kr,{p:[0,2.27,-.1],s:[.5,.14,.72]});let r=new Xt().makeTranslation(0,1.32,-.1).scale(new q(.98,.98,.98));return jn(e,i?{...nc,m:r}:{...Ss,m:r}),Di(e,[.46,2.2,-.5],[.46,3.35,2.1],[.032,.03],Fn),Di(e,[.46,3.35,2.1],[.46,3.54,2.53],[.07,.004],Hi),e}var nf=()=>{let i=new At;for(let e of[-1,1])for(let t of[-.55,.55]){i.add(On(.16,18),Ha,{p:[e*.62,.45,t],r:[0,Tt/2,0],s:.4});for(let n=0;n<3;n++)i.add(rn(),Fn,{p:[e*.62,.45,t],r:[n*1.05,0,0],s:[.07,.74,.07]})}i.add(It(),"#6e4422",{p:[0,.72,0],s:[1.1,.2,1.8]});for(let[e,t]of[[-.27,-.4],[.27,-.4],[0,.35]]){i.add(ct(.32,.32,12),"#5a3520",{p:[e,1.2,t],s:[1,.8,1]});for(let n of[.95,1.45])i.add(On(.09,14),"#2e343b",{p:[e,n,t],r:[Tt/2,0,0],s:.33});i.add(ct(.28,.28,12),"#ff9a2e",{p:[e,1.62,t],s:[1,.05,1],ao:0})}return i},sf=()=>{let i=jn(new At,nc);i.add(Qn("bow",()=>new wr(.72,.03,6,16,2.4)),"#4a2814",{p:[.46,.72,.2],r:[0,-Tt/2,.35],m:new Xt}).add(ct(.11,.09,8),kr,{p:[-.12,1.45,-.32],r:[0,0,.3],s:[1,.72,1]});for(let e=0;e<4;e++)i.add(ct(.012,.012,4),"#cfc4b0",{p:[-.27+e*.035,1.9,-.32],r:[0,0,.3],s:[1,.24,1],ao:0});return i},L_=()=>{let i=jn(new At,{...nc,helm:0,plate:0});return i.add(ct(.38,.34,14),"#5a1f14",{p:[0,.95,.68],s:[1,.55,1]}).add(ct(.36,.36,14),"#c9b48c",{p:[0,1.23,.68],s:[1,.05,1],ao:0}),i};function rf(){let i=new At,e="#5a5554",t="#474241",n=(s,r,a,o,h)=>i.add(new ba(new Mr(s.map(l=>new q(...l))),r,a,9),o,h);for(let s of[-1,1])for(let r of[-1,1]){let a={limb:s*r*.45,pv:1.7};i.add(ct(.46,.35,12),t,{p:[s*.58,1.05,r*.98],s:[1,1.3,1],...a}),i.add(ct(.35,.42,12),t,{p:[s*.58,.26,r*.98],s:[1,.52,1],...a}),i.add(On(.1,14),Li,{p:[s*.58,.62,r*.98],r:[Tt/2,0,0],s:.38,...a});for(let o of[-.2,.02,.24])i.add(Pt(6),"#9a8f80",{p:[s*.58+o-.02,.09,r*.98+.38],s:[.09,.08,.06],ao:0,...a})}i.add(Pt(18),e,{p:[0,2,-.15],s:[1.14,1.12,1.68],ao:.45}),i.add(Pt(12),e,{p:[0,2.7,.55],s:[.8,.6,.85],ao:.2}),i.add(Pt(16),e,{p:[0,2.62,1.72],s:[.66,.84,.66],ao:.3});for(let s of[-1,1])i.add(Pt(10),e,{p:[s*.24,3.18,1.6],s:[.32,.32,.38],ao:0});for(let s of[-1,1]){i.add(Pt(12),t,{p:[s*.98,2.42,1.22],r:[.1,s*.85,s*-.1],s:[.56,.82,.07],ao:.35}),i.add(Tn(7),t,{p:[s*1.12,1.78,1],r:[Tt,s*.8,0],s:[.3,.6,.07]}),i.add(Pt(7),"#0a0605",{p:[s*.5,2.52,2.2],s:[.06,.05,.05],ao:0}),i.add(Pt(7),t,{p:[s*.49,2.6,2.2],r:[0,0,s*.38],s:[.17,.05,.1],ao:0}),n([[s*.36,2.1,2.12],[s*.5,1.62,2.55],[s*.56,1.42,3.15],[s*.5,1.62,3.8]],12,.105,"#d9cdb0",{ao:0});for(let r of[[s*.47,1.72,2.46],[s*.545,1.44,3]])i.add(On(.3,10),Li,{p:r,r:[.5,0,0],s:.125});i.add(Tn(7),Hi,{p:[s*.485,1.77,4],r:[1.05,0,0],s:[.1,.5,.1],ao:0})}n([[0,2.35,2.16],[0,1.85,2.62],[0,1.15,2.74],[0,.6,2.74],[0,.32,3.02],[0,.44,3.3]],16,.2,e,{ao:.25}),i.add(Pt(12),e,{p:[0,2.25,2.24],s:[.34,.46,.32],ao:0});for(let s=0;s<5;s++)i.add(On(.12,12),t,{p:[0,1.82-s*.26,2.62+Math.min(2,s)*.05],r:[Tt/2,0,0],s:.2});i.add(Pt(16),Li,{p:[0,2.84,1.78],r:[-.12,0,0],s:[.6,.72,.63],ao:.35}),i.add(On(.07,20),Ni,{p:[0,2.62,1.8],r:[Tt/2-.12,0,0],s:[.6,.63,.7],ao:0}),i.add(Pt(8),Ni,{p:[0,2.9,2.38],s:[.13,.17,.07],ao:0}),i.add(rn(),Ni,{p:[0,3.2,2.2],r:[-.75,0,0],s:[.07,.6,.07],ao:0});for(let s=0;s<3;s++)i.add(Tn(6),Hi,{p:[0,3.42-s*.2,2.08+s*.12],r:[.9,0,0],s:[.05,.3,.05],ao:0});i.add(Pt(16),"#40181a",{p:[0,2.1,-.2],s:[1.2,1.14,1.15],ao:.4});for(let s of[-1,1])for(let r=0;r<4;r++)for(let a=0;a<3;a++){let o=2.62-a*.42;i.add(rn(),(r+a)%2?Li:"#565e68",{p:[s*(1.03+a*.09-(a==2?.03:0)),o,-.92+r*.46],r:[0,0,s*(.34-a*.24)],s:[.07,.38,.42],ao:.25})}for(let s of[.86,-1.28])i.add(On(.05,26),Ni,{p:[0,2.05,s],s:[1,.98,1]});i.add(It(),"#4f3320",{p:[0,3.42,-.25],s:[1.45,.72,1.7]});for(let s of[3.18,3.74])i.add(It(),Li,{p:[0,s,-.25],s:[1.52,.08,1.78]});for(let s of[-1,1])for(let r of[-.8,-.25,.3])i.add(rn(),"#4f3320",{p:[s*.72,3.9,r],s:[.09,.32,.32]}),D_(i,s*.77,3.45,r,s);for(let s of[-.45,.45])i.add(rn(),"#4f3320",{p:[s,3.9,.58],s:[.32,.32,.09]});return i.add(ct(.035,.035,6),Fn,{p:[-.6,4.8,-1],s:[1,2.1,1]}),i.add(rn(),"#1f3a63",{p:[-.6,5.35,-1.42],s:[.03,.8,.8],ao:.2}),i.add(Tn(5),Hi,{p:[-.6,5.98,-1],s:[.06,.3,.06],ao:0}),jn(i,{...Ss,m:new Xt().makeTranslation(0,2.95,-.1).scale(new q(.86,.86,.86))}),Di(i,[.42,3.4,-.2],[.46,5.2,1],[.03,.028],Fn),Di(i,[.46,5.2,1],[.468,5.5,1.2],[.06,.004],Hi),i}var D_=(i,e,t,n,s)=>i.add(Pt(9),"#26344a",{p:[e,t,n],s:[.07,.23,.23]}).add(Pt(6),Ni,{p:[e+s*.06,t,n],s:[.04,.06,.06],ao:0});function N_(){let i=new At,e=8;for(let t=0;t<e;t++){let n=new yi(.12,1.7,2.1,e,1,!0,t/e*Ms,Ms/e);i.add(n,t%2?"#8a7f6e":"#7d7262",{p:[0,1.75,0]});let s=new yi(1.7,1.62,.8,e,1,!0,t/e*Ms,Ms/e);i.add(s,t%2?"#33435c":"#2a3850",{p:[0,.4,0]})}i.add(On(.05,24),Ui,{p:[0,.8,0],r:[Tt/2,0,0],s:1.68}),i.add(vs(),"#16233c",{p:[.3,0,1.6],s:[.9,1.05,1],ao:0}),i.add(ct(.05,.05,6),Fn,{p:[0,3.2,0],s:[1,1.1,1]}).add(Pt(8),Ui,{p:[0,3.8,0],s:.12}).add(rn(),"#1f3a63",{p:[.42,3.5,0],s:[.8,.4,.04]});for(let t=0;t<3;t++)i.add(ct(.09,.09,6),Fn,{p:[2.1,.14,.7],r:[0,t*1.05,1.45],s:[1,.8,1]});return i}function U_(){let i=new At,e=new Jn;e.moveTo(-2.3,.55),e.quadraticCurveTo(-1.7,-.6,0,-.62),e.quadraticCurveTo(1.7,-.6,2.4,.7),e.lineTo(-2.3,.55);let t=new ts(e,{depth:.9,bevelEnabled:!0,bevelSize:.18,bevelThickness:.35,bevelSegments:3});t.translate(0,0,-.45),i.add(t,"#8a4d26",{p:[0,.35,0],ao:.45}),i.add(It(),Ui,{p:[0,.98,0],r:[0,0,.03],s:[4.5,.12,1.6]}),i.add(ct(.09,.11,8),Fn,{p:[-.1,2.7,0],s:[1,3.6,1]});let n=new Os(1,14,10,0,Tt,0,Tt);i.add(n,"#8f8676",{p:[.05,2.95,-.1],r:[0,Tt*.5-Tt/2,0],s:[1.35,1.25,.55],ao:.2}),i.add(Pt(10),"#1f3a63",{p:[.05,2.95,.46],s:[.42,.42,.06],ao:0}),i.add(rn(),"#1f3a63",{p:[.3,4.6,0],s:[.8,.36,.04]});for(let s=0;s<4;s++)i.add(Pt(8),s%2?"#26344a":Li,{p:[-1.4+s*.9,.72,.86],s:[.26,.26,.08],ao:0});return jn(i,{...Ss,m:new Xt().makeTranslation(1.2,.75,0).scale(new q(.75,.75,.75))}),i}var F_=()=>{let i=cf(),e=new Jn;e.moveTo(-1.25,.3),e.quadraticCurveTo(-.8,-.35,0,-.35),e.quadraticCurveTo(.8,-.35,1.3,.35);let t=new ts(e,{depth:.5,bevelEnabled:!0,bevelSize:.1,bevelThickness:.2,bevelSegments:2});return t.translate(0,0,-.25),i.add(t,"#8a4d26",{p:[0,.35,0],r:[0,-.9,0],ao:.4})};function Xs(i,e,t,n,s,r,a,o=!0){i.add(ct(1,1.13,22),a.w,{p:[e,t+r/2,n],s:[s,r,s],ao:.35});for(let h of[.12,.62])i.add(On(.05,26),a.m,{p:[e,t+r*h+.2,n],r:[Tt/2,0,0],s:[s*1.08,s*1.08,1.2]});if(i.add(ct(1.14,1,22),a.m,{flat:1,p:[e,t+r+.1,n],s:[s,.28,s]}),o)for(let h=0;h<9;h++){let l=h/9*Ms+.17;ss(i,e+Math.cos(l)*s*1.02,t+r+.24,n+Math.sin(l)*s*1.02,-l+Tt/2,a.m,.42)}}function ss(i,e,t,n,s,r,a=.45){i.add(Qn("mer",()=>{let o=new Jn;o.moveTo(-.5,0),o.lineTo(-.5,.55),o.quadraticCurveTo(-.48,1.02,0,1.28),o.quadraticCurveTo(.48,1.02,.5,.55),o.lineTo(.5,0);let h=new ts(o,{depth:.4,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1,curveSegments:5});return h.translate(0,0,-.2),h}),r,{flat:1,p:[e,t,n],r:[0,s,0],s:[a,a,a],ao:.25})}function af(i,e,t,n,s,r){i.add(ct(1,1,8),r.tr,{flat:1,p:[e,t+.08*s,n],s:[.62*s,.16*s,.62*s]});for(let a=0;a<4;a++){let o=a/4*Ms+Tt/4;i.add(ct(.07,.08,6),r.tr,{flat:1,p:[e+Math.cos(o)*.48*s,t+.6*s,n+Math.sin(o)*.48*s],s:[s,s*.95,s]})}i.add(ct(1,.86,8),r.m,{flat:1,p:[e,t+1.1*s,n],s:[.78*s,.13*s,.78*s]}),i.add(Va(),r.dm,{flat:1,p:[e,t+1.15*s,n],s:[.56*s,.56*s,.56*s],ao:.25}),i.add(Pt(7),Ui,{p:[e,t+2.13*s,n],s:.09*s,ao:0})}function Fh(i,e,t,n,s,r,a){i.add(It(),a.tr,{flat:1,p:[t+r*.5,n,s],s:[1.05,.16,1.2]}),i.add(Tn(4),a.w,{p:[t+r*.4,n-.4,s],r:[Tt,Tt/4,0],s:[.7,.7,.7]});for(let o of[.06,.95])for(let h of[-.5,.5])i.add(ct(.06,.06,6),a.tr,{flat:1,p:[t+r*o,n+.5,s+h],s:[1,.95,1]});i.add(It(),a.m,{flat:1,p:[t+r*.5,n+.2,s+.52],s:[1,.3,.08]}),i.add(It(),a.m,{flat:1,p:[t+r*1,n+.2,s],s:[.08,.3,1.1]}),i.add(It(),a.m,{flat:1,p:[t+r*.5,n+1,s],s:[1.25,.12,1.4]}),i.add(Va(),a.dm,{flat:1,p:[t+r*.5,n+1.05,s],s:[.52,.46,.56]}),i.add(Pt(7),Ui,{p:[t+r*.5,n+1.88,s],s:.08,ao:0}),e&&e.add(vs(),"#fff",{p:[t+r*.5,n+.32,s+.02],s:[.6,.55,1],ao:0})}function of(i,e,t,n,s,r=1,a=!0){for(let l of[-.55,.55])for(let c of[-.5,.5]){i.add(On(.18,16),Ha,{p:[e+l,t+.36,n+c],s:[.32,.32,.6]}),i.add(ct(.09,.09,8),Ui,{p:[e+l,t+.36,n+c],r:[Tt/2,0,0],s:[1,.2,1]});for(let u=0;u<3;u++)i.add(rn(),Fn,{p:[e+l,t+.36,n+c],r:[0,0,u*1.05],s:[.56,.05,.06]})}let o=.7+s*.22,h=new Xt().makeTranslation(e,t+.62,n).multiply(new Xt().makeRotationZ(r*-.32));i.add(It(),"#5f3d22",{p:[0,o/2,0],s:[1.35,o,1.05],m:h}),i.add(It(),"#6a2015",{p:[0,o+.05,0],s:[1.5,.14,1.2],m:h}),i.add(It(),Ui,{p:[0,.06,0],s:[1.45,.08,1.15],m:h});for(let l=0;l<5;l++)for(let c=0;c<2+s;c++)i.add(Pt(6),"#2a160c",{p:[-.5+l*.25,.2+c*.22,.54],s:[.095,.095,.03],m:h,ao:0}),i.add(ct(.028,.028,5),"#f3e2bd",{p:[-.5+l*.25,o+.32,-.35+c*.2],s:[1,.5,1],m:h}),i.add(Tn(5),a?"#ffb02e":Hi,{p:[-.5+l*.25,o+.66,-.35+c*.2],s:[.07,.2,.07],m:h,ao:0})}function lf(i,e,t){i.add(vs(),"#54361f",{p:[0,0,.02],s:[2,1.9,1]});for(let n=-3;n<4;n++)i.add(rn(),"#5d3216",{p:[n*.27,.8,.05],s:[.03,1.6+(.3-Math.abs(n)*.1),.03]});for(let n of[.35,1.15])i.add(It(),"#3d4650",{p:[0,n,.07],s:[1.95,.16,.08]});i.add(Pt(8),Ui,{p:[.14,.75,.12],s:.09,ao:0});for(let n=0;n<e;n++)for(let s=0;s<5;s++)i.add(Tn(7),"#c5d1dd",{p:[-.72+s*.36,.42+n*.5,.42],r:[Tt/2,0,0],s:[.11,.75,.11],ao:.5})}function hf(i){let e=new za({canvas:i,antialias:!0,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=Bs,e.toneMapping=Pr,e.toneMappingExposure=1.24;let t=new Is,n=new Hn(34,1,10,900);t.fog=new ra("#f3d9a8",75,230);let s=$d(),r=M_(),a=S_(),o=(j={})=>new ki({vertexColors:!0,roughness:.86,metalness:0,...j}),h=o({...s,normalScale:new Ce(.9,.9)}),l=o({...r,normalScale:new Ce(1.1,1.1),roughness:.95}),c=o({...a}),u=o({roughness:.62}),d=new ci({color:"#ffc45a",fog:!1}),f=new ci({color:"#1d0c08"}),g=new gs("#fff0d0",3.4),v=new Tr("#bfe3ff","#b5653a",1),p=new gs("#ffb070",1.2);g.castShadow=!0,g.shadow.mapSize.set(2048,2048),Object.assign(g.shadow.camera,{left:-27,right:27,top:30,bottom:-14,near:5,far:110}),g.shadow.bias=-6e-4,g.shadow.normalBias=.05,g.shadow.radius=3,p.position.set(24,16,-26),t.add(g,g.target,v,p),g.target.position.set(0,10,-3);let _={a:{value:pn("#2f86c9")},b:{value:pn("#9ed7e6")},c:{value:pn("#ffe3ae")},sd:{value:new q(-.36,.2,-1).normalize()},sc:{value:pn("#fff3c9")},t:{value:0},cl:{value:pn("#fff")}},S=new Mn(new Os(300,32,20),new ii({side:kn,depthWrite:!1,fog:!1,uniforms:_,vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 a,b,c,sd,sc,cl;uniform float t;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 k=mix(c,b,smoothstep(-.13,-.015,v.y));k=mix(k,a,smoothstep(-.05,.14,v.y));float s=max(dot(v,sd),0.);k+=sc*(pow(s,1500.)*2.+pow(s,120.)*.35+pow(s,14.)*.08);if(v.y>-.09){vec2 p=v.xz/(v.y+.26)*vec2(1.3,1.5)+vec2(t*.012,0.);float f=n(p)*.55+n(p*2.1+4.)*.28+n(p*4.3)*.17;float m=smoothstep(.47,.7,f)*smoothstep(-.09,.0,v.y);k=mix(k,mix(cl*.82+c*.12,cl,smoothstep(.55,.85,f))+sc*pow(s,8.)*.4,m*.85);}gl_FragColor=vec4(k,1.);
#include <colorspace_fragment>
}`}));S.frustumCulled=!1,t.add(S);let A=new Ur(e),x=new Is,I=null,M=(j=>(j.onBeforeCompile=ye=>{ye.vertexShader=`attribute float limb;attribute float pv;attribute float phase;
`+ye.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
if(limb!=0.){float an=limb*sin(phase)*.85,sn=sin(an),cs=cos(an),yy=transformed.y-pv;transformed.y=pv+yy*cs-transformed.z*sn;transformed.z=yy*sn+transformed.z*cs;}`)},j))(o({roughness:.6})),T=new Rn,B=(j,ye,Je=M,Se=!0)=>{let nt=j instanceof At?j.geo():j,Rt=new la(nt,Je,ye);return Rt.castShadow=Se,Rt.receiveShadow=Se,Rt.frustumCulled=!1,Rt.count=0,j instanceof At&&(Rt.ph=new Ds(new Float32Array(ye),1),nt.setAttribute("phase",Rt.ph)),Rt.setColorAt(0,pn("#fff")),Rt.max=ye,t.add(Rt),Rt},D={s:B(cf(),220),t:B(Qd(),60),e:B(rf(),30),c:B(N_(),8),ship:B(U_(),8),boat:B(F_(),120),ar:B(sf(),10),mi:B(L_(),4),v0:B(E_(),40),v1:B(C_(),40),v2:B(R_(),40),v3:B(P_(),20),y:B(I_(),16),n:B(tf(),70),r:B(Uh(1),30),h:B(Uh(0),14)},X=(()=>{let j=new At;return j.add(ct(.045,.045,5),"#6b3a18",{r:[0,0,Tt/2],s:[1,1.5,1]}).add(Tn(5),Hi,{p:[.88,0,0],r:[0,0,-Tt/2],s:[.11,.32,.11]}).add(rn(),"#fff",{p:[-.68,0,0],s:[.3,.2,.02]}).add(rn(),"#fff",{p:[-.68,0,0],s:[.3,.02,.2]}),j})(),J=B(X,460,u,!1),ie=B(new ui(1,1),420,new ci({color:"#ff9a2e",transparent:!0,opacity:.38,blending:Rr,depthWrite:!1,side:Xn,fog:!1}),!1),P=B(new At().add(ys(1),"#8d7a6e",{s:.62}),30,l),R=B(new At().add(Pt(12),"#2b2f36",{s:.5}),8,u),z=(j,ye,Je,Se,nt=0,Rt=1,vt=0,wt=!1,rt=0,Kt=0)=>{if(j.count>=j.max)return;T.position.set(ye,Je,Se),T.rotation.set(Kt,nt,rt,"ZYX"),T.scale.setScalar(Rt),T.updateMatrix();let Mt=j.count++;j.setMatrixAt(Mt,T.matrix),j.instanceColor.setXYZ(Mt,wt?3.2:1,wt?3:1,wt?2.8:1),j.ph&&j.ph.setX(Mt,vt)},F=700,he=new bn,K={p:new Float32Array(F*3),c:new Float32Array(F*4),s:new Float32Array(F*2)};he.setAttribute("position",new $n(K.p,3)),he.setAttribute("col",new $n(K.c,4)),he.setAttribute("sz",new $n(K.s,2));let re={k:{value:1}},de=new ca(he,new ii({uniforms:re,transparent:!0,depthWrite:!1,blending:sl,blendSrc:rl,blendDst:Ra,vertexShader:"attribute vec4 col;attribute vec2 sz;uniform float k;varying vec4 c;varying float g;void main(){c=col;g=sz.y;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=sz.x*k/-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec4 c;varying float g;void main(){vec2 q=gl_PointCoord-.5;float d=length(q)*2.;float a=smoothstep(1.,.15,d)*c.a;float l=1.-.3*smoothstep(-.3,.5,q.y);gl_FragColor=vec4(c.rgb*l*a*(1.+g),a*(1.-g));}"}));de.frustumCulled=!1,de.renderOrder=5,t.add(de);let Ke=0,Pe=(j,ye,Je,Se,nt,Rt,vt=0)=>{if(Ke>=F)return;let wt=Ke++;K.p[wt*3]=j,K.p[wt*3+1]=ye,K.p[wt*3+2]=Je,K.c[wt*4]=nt.r,K.c[wt*4+1]=nt.g,K.c[wt*4+2]=nt.b,K.c[wt*4+3]=Rt,K.s[wt*2]=Se,K.s[wt*2+1]=vt},oe=new Wn,Ue=new Wn,Qe=new Wn;t.add(oe,Ue,Qe);let at=null,Re=null,ht=[],an=[[78,431],[95,424],[104,390],[112,372],[119,330],[127,300],[133,268],[140,250],[270,250],[284,270],[306,298],[322,328],[348,368],[370,398],[398,431]].map(([j,ye])=>[Et(j),tn(ye)]),_t=j=>{j.traverse(ye=>{ye.geometry&&ye.geometry.dispose(),ye.userData.own&&ye.material.dispose()}),j.clear()};function Nt(j,ye){_t(oe),ht=[],at=Re=null;let Je=j.pal,Se=Je.lay.map(ue=>pn(ue).lerp(pn(ye?"#6a6676":"#8a6a4e"),ye?.25:.5)),nt=ye?-5.4:-.05,Rt=512,vt=320,wt=-13,rt=21,Kt=nt,Mt=18.2,b=[18.5,16.4,13.2,10.4,7.6,4.4,1.6,-9],k=Br(Rt,vt,(ue,je)=>{let ae=Yt(wt,rt,ue),St=Yt(Kt,Mt,je),Ve=(Kn(ae*.35+9,St*.25,3,0,31)-.5)*2.4+Math.sin(ae*.4)*.3,bt=St+Ve,tt=0;for(;tt<6&&bt<b[tt+1];)tt++;let sn=Se[tt%6],ut=Sn((bt-b[tt+1])/.5,0,1),Bt=Kn(ae*.9,St*3.2,4,0,41),mt=Sn(Math.abs(Kn(ae*.55,St*.55,4,0,51)-.5)*14,0,1),ft=Ql(ae*2.1,St*2.1,0,61)>.86?1.16:1,Zt=(.74+Bt*.5)*Yt(.72,1,ut)*Yt(.74,1,mt)*ft*255;return[Math.sqrt(sn.r)*Zt,Math.sqrt(sn.g)*Zt,Math.sqrt(sn.b)*Zt,Bt*.9+mt*.4+ut*.6+(ft>1?.4:0)]},3.2,!1),O=an.slice();ye&&(O[0]=[-13,nt],O.push([21,nt]));let V=new Jn(O.map(ue=>new Ce(...ue))),$=new Fs(V),Q=$.attributes.uv,Ee=$.attributes.position;for(let ue=0;ue<Q.count;ue++)Q.setXY(ue,(Ee.getX(ue)-wt)/(rt-wt),(Ee.getY(ue)-Kt)/(Mt-Kt));let fe=new Mn($,new ki({...k,roughness:.95,normalScale:new Ce(1.3,1.3)}));fe.userData.own=1,fe.receiveShadow=!0,fe.position.z=.02,oe.add(fe);let me=new At(.16),Ge=[],it=[];for(let ue=0;ue<O.length-1;ue++){let[je,ae]=O[ue],[St,Ve]=O[ue+1],bt=Math.max(1,Math.round(Math.hypot(St-je,Ve-ae)/1.6));for(let tt=0;tt<bt;tt++)it.push([Yt(je,St,tt/bt),Yt(ae,Ve,tt/bt)])}it.push(O[O.length-1]);let et=13;for(let ue=0;ue<=et;ue++){let je=-ue*1.7,ae=ue/et,St=[];for(let[Ve,bt]of it){let tt=bt>17.9,sn=Ve<0?-1:1,ut=ue?(Kn(bt*.45+sn*7,je*.35+3,3,0,71)-.35)*2.6*(tt?0:1):0,Bt=1-ae*ae*.35;St.push([tt?Ve*(1-ae*ae*.12):(Ve+sn*ut)*Bt+(ue?sn*.2:0),tt?bt+(ue?(Ql(Ve*.8,je*.8,0,5)-.5)*.2:0):bt*(1-ae*ae*ae*.5),je])}Ge.push(St)}let Be=[],ge=(ue,je,ae)=>Be.push(...ue,...je,...ae);for(let ue=0;ue<et;ue++)for(let je=0;je<it.length-1;je++){let ae=Ge[ue][je],St=Ge[ue][je+1],Ve=Ge[ue+1][je],bt=Ge[ue+1][je+1];ge(ae,St,Ve),ge(St,bt,Ve)}let qe=new bn;qe.setAttribute("position",new $t(Be,3)),qe.computeVertexNormals(),me.add(qe,"#fff",{ao:0});for(let ue=0;ue<me.p.length/3;ue++){let je=me.p[ue*3+1],ae=me.p[ue*3],St=je+(Kn(ae*.3,me.p[ue*3+2]*.3,2,0,3)-.5)*2,Ve=0;for(;Ve<6&&St<b[Ve+1];)Ve++;let bt=me.n[ue*3+1]>.75&&je>17?pn(ye?"#77725f":"#a07c56"):Se[Ve%6],tt=.8+pt(Math.floor(ue/3),1,3)*.28;me.c[ue*3]=bt.r*tt,me.c[ue*3+1]=bt.g*tt,me.c[ue*3+2]=bt.b*tt}oe.add(me.mesh(l));let lt=new At(.3);for(let ue=0;ue<46;ue++){let je=pt(ue,3)<.5?pt(ue,8)*6.6:8+pt(ue,8)*5.6,ae=Math.floor(je),St=je-ae,Ve=an[ae],bt=an[Math.min(ae+1,an.length-1)];if(!Ve||!bt||Ve[1]>17.6&&bt[1]>17.6)continue;let tt=.35+pt(ue,5)*.75,sn=Yt(Ve[0],bt[0],St),ut=Yt(Ve[1],bt[1],St);lt.add(ys(ue%5),Se[ue%6].clone().multiplyScalar(1.05),{p:[sn*(1+.01*tt),ut-.2,-.5-pt(ue,9)*8],r:[ue,ue*2,ue*3],s:[tt*1.2,tt,tt],ao:.3})}if(ye){let ue=new ki({color:"#1a8fb0",roughness:.12,metalness:.05,normalMap:r.normalMap.clone(),normalScale:new Ce(.35,.35),transparent:!0,opacity:.93});ue.normalMap.repeat.set(26,14),ue.normalMap.needsUpdate=!0,at=new Mn(new ui(280,150,1,1),ue),at.rotation.x=-Tt/2,at.position.set(0,0,-75),at.receiveShadow=!0,at.userData.own=1,oe.add(at);let je=new ii({transparent:!0,depthWrite:!1,uniforms:{l:{value:0},t:{value:0},a:{value:pn("#3a8088")},b:{value:pn("#0a2a3c")}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform float l,t;uniform vec3 a,b;void main(){float s=l+sin(p.x*.9+t*2.)*.1+sin(p.x*2.3-t*1.4)*.05;if(p.y>s)discard;float d=(s-p.y)/7.;float ca=pow(abs(sin(p.x*1.3+sin(p.y*1.7+t)*1.2+t*.6)),12.)*exp(-d*3.)*.35;vec3 c=mix(a,b,clamp(d*1.2,0.,1.))+ca;float f=1.-smoothstep(0.,.13,s-p.y);c=mix(c,vec3(1.),f);gl_FragColor=vec4(c,mix(.62,.9,clamp(d,0.,1.))+f*.4);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),ae=new Jn([[-65,-13],[-13.6,-13],[-13,-5.4],[-12.2,0],[-10.5,.6],[-9.6,4],[-65,4]].map(tt=>new Ce(...tt))),St=new Jn([[65,-13],[21.6,-13],[21,-5.4],[19.8,0],[17,3.2],[16,4],[65,4]].map(tt=>new Ce(...tt)));Re=new Wn;for(let tt of[ae,St]){let sn=new Mn(new Fs(tt),je);sn.renderOrder=3,Re.add(sn)}Re.position.z=.1,Re.mat=je,oe.add(Re);let Ve=new At(.08);Ve.add(rn(),"#c9a878",{p:[0,-9.5,-6],s:[130,8,12]});for(let tt=0;tt<24;tt++){let sn=(pt(tt,41)-.5)*50;Ve.add(ys(tt%5),tt%3?"#5b5670":"#e0785f",{p:[sn,-5.3,-1.2-pt(tt,42)*3],s:.4+pt(tt,43)*.7,r:[tt,tt,0]})}oe.add(Ve.mesh(l,!1));let bt=new At(.06);for(let tt=0;tt<9;tt++){let sn=(tt-4)*26+pt(tt,51)*12,ut=-70-pt(tt,52)*40,Bt=4+pt(tt,53)*8;bt.add(ys(tt%5),"#6a7a86",{p:[sn,0,ut],s:[Bt*1.6,Bt,Bt],ao:.3})}oe.add(bt.mesh(l,!1))}else{let ue=new ui(260,130,90,50);ue.rotateX(-Tt/2),ue.translate(0,0,-65);let je=ue.attributes.position;for(let ut=0;ut<je.count;ut++){let Bt=je.getX(ut),mt=je.getZ(ut),ft=Sn((-mt-9)/26,0,1)+Sn((Math.abs(Bt)-24)/30,0,1)*Sn(-mt/6,0,1);je.setY(ut,-.05+(Kn(Bt*.045+5,mt*.07,3,0,81)-.32)*7*Math.min(1,ft))}ue.computeVertexNormals();let ae=new At(.035);ae.add(ue,"#b08a5e",{ao:0});for(let ut=0;ut<ae.p.length/3;ut++){let Bt=.84+Kn(ae.p[ut*3]*.09,ae.p[ut*3+2]*.2,3,0,91)*.34;for(let mt=0;mt<3;mt++)ae.c[ut*3+mt]*=Bt}let St=ae.mesh(o({roughness:1}),!1);St.userData.own=1,oe.add(St);let Ve=Br(256,128,(ut,Bt)=>{let mt=Bt*4,ft=(Kn(ut*6,mt,3,6,13)-.5)*.9,Zt=Sn(Math.floor(mt+ft),0,3),N=[[40,31,28],[54,42,36],[70,55,45],[98,80,62]][Zt],W=Kn(ut*16,Bt*8,4,16,17),_e=Ql(ut*22,Bt*11,22,19)>.83?1.35:1,Ye=(.7+W*.55)*_e;return[N[0]*Ye,N[1]*Ye,N[2]*Ye,W+(_e>1?.6:0)]},3);Ve.map.repeat.set(5,1),Ve.normalMap.repeat.set(5,1);let bt=new Mn(new ui(130,15),new ki({...Ve,roughness:1}));bt.userData.own=1,bt.position.set(0,-7.55,0),bt.receiveShadow=!0,oe.add(bt),lt.add(rn(),"#a8845a",{p:[0,-.13,-.02],s:[130,.2,.16]});let tt=new At(.07);for(let ut=0;ut<17;ut++){let Bt=(ut-8)*17+(pt(ut,1)-.5)*12,mt=-62-pt(ut,2)*62,ft=9+pt(ut,3)*15,Zt=5+pt(ut,4)*10,N=pt(ut,5)*3,W=["#8f6448","#7f563e","#9a7050"][ut%3];tt.add(new yi(Zt*1.02,Zt*1.9,ft*.42,13),"#94704e",{p:[Bt,ft*.2-1,mt],r:[0,N,0],s:[1.25,1,1],ao:.12}),tt.add(new yi(Zt*.9,Zt*1,ft*.62,11),W,{p:[Bt,ft*.7-1,mt],r:[0,N,0],s:[1.25,1,1],ao:.25}),tt.add(new yi(Zt*.8,Zt*.94,ft*.08,11),"#a88460",{p:[Bt,ft*1.04-1,mt],r:[0,N,0],s:[1.25,1,1],ao:0}),ut%2&&tt.add(new yi(Zt*.3,Zt*.42,ft*.7,8),W,{p:[Bt+Zt*1.7,ft*.4,mt+4],ao:.25})}oe.add(tt.mesh(o({...r,normalScale:new Ce(.5,.5),roughness:1}),!1));let sn=new At;for(let ut=0;ut<30;ut++){let Bt=(pt(ut,21)-.5)*78,mt=-3.5-pt(ut,22)*34;if(Bt>-14&&Bt<24&&mt>-26)continue;let ft=.7+pt(ut,23)*.7,Zt=0;if(ut%3==0){for(let N=0;N<6;N++)sn.add(ct(.16,.2,7),"#9a6a3c",{p:[Bt+N*N*.03*ft,Zt+(N*.7+.3)*ft,mt],s:[ft,.75*ft,ft]});for(let N=0;N<8;N++){let W=N/8*Ms;sn.add(Pt(8),N%2?"#4f5f30":"#5c6c38",{p:[Bt+1.1*ft+Math.cos(W)*1*ft,Zt+4.3*ft,mt+Math.sin(W)*1*ft],r:[0,-W,-.42],s:[1.15*ft,.09*ft,.3*ft],ao:0})}}else{sn.add(ct(.12,.22,7),"#7a4a28",{p:[Bt,Zt+.8*ft,mt],s:[ft,1.7*ft,ft]});for(let N=0;N<4;N++)sn.add(Pt(9),["#56613a","#4a5532","#626b40","#505a36"][N],{p:[Bt+(pt(ut,N)-.5)*1.6*ft,Zt+(1.9+pt(ut,N+9)*.6)*ft,mt+(pt(ut,N+4)-.5)*1.2*ft],s:[1.05*ft,.62*ft,.95*ft],ao:.45})}}for(let ut=0;ut<34;ut++){let Bt=(pt(ut,31)-.5)*56,mt=-1.6-pt(ut,32)*9;if(!(Bt>-13&&Bt<21))for(let ft=0;ft<5;ft++)sn.add(Tn(4),ft%2?"#7f7a44":"#928a50",{p:[Bt+(ft-2)*.1,.25,mt],r:[0,0,(2-ft)*.28],s:[.07,.75,.07]})}oe.add(sn.mesh(u))}oe.add(lt.mesh(l))}let Vt=[];function xe(j,ye){let Je=new At(.5);for(let Se=0;Se<j.length-1;Se++){let nt=j[Se],Rt=j[Se+1],vt=Rt[0]-nt[0],wt=Rt[1]-nt[1],rt=Math.hypot(vt,wt),Kt=Math.max(1,Math.round(rt/1.05)),Mt=Math.atan2(wt,vt);for(let b=0;b<Kt;b++){let k=(b+.5)/Kt;Je.add(rn(),b%2?"#a88f6c":"#9a8260",{p:[nt[0]+vt*k,nt[1]+wt*k-.24,.82],r:[0,0,Mt],s:[rt/Kt*1.04,.42,1.75],ao:.35}),b%2&&Je.add(It(),ye,{p:[nt[0]+vt*k,nt[1]+wt*k+.06,1.66],r:[0,0,Mt],s:[.5,.36,.24],ao:.3}),Je.add(Tn(4),ye,{p:[nt[0]+vt*k,nt[1]+wt*k-.78,.35],r:[Tt,Tt/4,0],s:[.62,.8,.5],ao:0})}Je.add(ct(1,.8,14),"#a88f6c",{p:[Rt[0],Rt[1]-.26,.82],s:[1.05,.5,.95],ao:.35})}return Je}let De=(j,ye)=>{let Je=(Se,nt,Rt)=>"#"+jl(Se).lerp(jl(nt),Rt).getHexString();return ye||j.raw?j:{...j,w:Je(j.w,"#a8805a",.55),m:Je(j.m,"#b89068",.6),f1:Je(j.f1,"#b48c64",.55),f2:Je(j.f2,"#a07a56",.55),wl:Je(j.wl,"#3a2018",.6),tr:Je(j.tr,"#8a7258",.55),dm:Je(j.dm,"#6f7a72",.72)}},Ie=null,We=null,Ne=500,Ct=j=>Ne+j/5,dt=j=>-j/5;function Ht(j){We=new Wn,t.add(We);let ye=new ui(200,200,100,100);ye.rotateX(-Tt/2);let Je=ye.attributes.position;for(let rt=0;rt<Je.count;rt++){let Kt=Je.getX(rt),Mt=Je.getZ(rt),b=Sn((Math.abs(Kt)-11.5)/10,0,1)+Sn((-Mt-36)/12,0,1)+Sn((Mt-5)/8,0,1);Je.setY(rt,-.06+Math.min(1,b)*Kn(Kt*.09+3,Mt*.09+40,3,0,17)*7)}ye.computeVertexNormals();let Se=new At(.05);Se.add(ye,"#b08a60",{ao:0});for(let rt=0;rt<Se.p.length/3;rt++){let Kt=.8+Kn(Se.p[rt*3]*.22,Se.p[rt*3+2]*.22,3,0,7)*.42;for(let Mt=0;Mt<3;Mt++)Se.c[rt*3+Mt]*=Kt}let nt=Se.mesh(o({...r,normalScale:new Ce(.45,.45),roughness:1}),!1);We.add(nt);let Rt=new At(.3),vt=new At;for(let rt=0;rt<40;rt++){let Kt=rt%2?1:-1,Mt=Kt*(11.4+pt(rt,1)*9),b=4-pt(rt,2)*46;if(rt%4==0){for(let k=0;k<6;k++)vt.add(ct(.16,.2,7),"#9a6a3c",{p:[Mt+k*k*.03,k*.7+.8,b],s:[1,.75,1]});for(let k=0;k<8;k++){let O=k/8*Ms;vt.add(Pt(8),k%2?"#4f5f30":"#5c6c38",{p:[Mt+1.1+Math.cos(O),4.8,b+Math.sin(O)],r:[0,-O,-.42],s:[1.15,.09,.3],ao:0})}}else Rt.add(ys(rt%5),["#7f5840","#70503c","#8c6448"][rt%3],{p:[Mt,.3,b],r:[rt,rt*2,rt],s:.5+pt(rt,3)*1.6})}for(let rt=0;rt<60;rt++){let Kt=(pt(rt,41)-.5)*20,Mt=-3-pt(rt,42)*31;if(rt%3)for(let b=0;b<4;b++)vt.add(Tn(4),b%2?"#7f7a44":"#928a50",{p:[Kt+(b-1.5)*.1,.22,Mt],r:[0,0,(1.5-b)*.3],s:[.06,.5,.06]});else Rt.add(ys(rt%5),"#8a6648",{p:[Kt,.02,Mt],s:.16+pt(rt,3)*.2})}let wt=new At(.3);for(let rt of[-1,1]){Xs(wt,rt*3.4,-.2,1.6,1.15,2.6,j),wt.add(It(),j.w,{p:[rt*8.6,.9,1.7],s:[8.6,2.1,.9]});for(let Kt=0;Kt<9;Kt++)ss(wt,rt*(4.9+Kt*.95),1.95,1.7,0,j.m,.42);Xs(wt,rt*12.6,-.2,1.6,1.1,2.4,j)}wt.add(It(),j.m,{p:[0,-.02,.9],s:[5,.12,3.4]}),We.add(Rt.mesh(l),vt.mesh(u),wt.mesh(h)),We.position.x=Ne}let Gt=null,Qt=o({roughness:.62,side:Xn}),Z=()=>{let j=Br(32,32,(ye,Je)=>{let Se=Sn(1-Math.hypot(ye-.5,Je-.4)*2,0,1)*255;return[Se,Se,Se,0]},1,!1);return j.normalMap.dispose(),j.map};function gn(j){_t(Ue),_t(Qe),ht=[];let ye=De(j.pal,j.sea),Je=j.lv,Se=new At(.3),nt=new At,Rt=new At,vt=18,wt=j.hw/10,rt=j.he/10,Kt=j.sea;Ue.add(xe(j.road.map(([ge,qe])=>[Et(ge),tn(qe)]),ye.m).mesh(c));let Mt=new At(.4);for(let[ge,qe,lt,ue]of[[-10.5,.6,-8.8,5.8],[-8.8,5.8,-6.7,16]]){let je=Math.round(Math.hypot(lt-ge,ue-qe)/.75);for(let ae=0;ae<je;ae++)Mt.add(ys(ae%5),ae%2?ye.m:ye.w,{p:[Yt(ge,lt,ae/je)-.1,Yt(qe,ue,ae/je)-.35,.45],s:[.62,.3,.8],r:[0,ae,0]})}Ue.add(Mt.mesh(l)),Se.add(rn(),ye.w,{p:[.5,vt+.05,-4.6],s:[14.4,.3,10.6],ao:0}),Xs(Se,Et(147),vt,-.35,.95,wt,ye),Xs(Se,Et(263),vt,-.2,1.05,rt,ye);for(let[ge,qe]of[[Et(147),wt],[Et(263),rt]]){Se.add(It(),ye.w,{p:[ge,vt+qe*.42,-5],s:[.9,qe*.84,8.6]});for(let lt=0;lt<9;lt++)ss(Se,ge,vt+qe*.84,-1.6-lt*.85,Tt/2,ye.m,.42);Xs(Se,ge,vt,-9.3,.8,qe*.9,ye)}Se.add(It(),ye.w,{p:[.45,vt+.75,-.15],s:[9.9,1.5,.7]}),Se.add(It(),ye.m,{flat:1,p:[.45,vt+1.52,-.15],s:[10,.14,.86]});for(let ge=0;ge<13;ge++)ss(Se,-4+ge*.74,vt+1.58,-.12,0,ye.m,.44);for(let ge=0;ge<5;ge++)Se.add(vs(),ye.wl,{p:[-3.5+ge*2,vt+.25,.21],s:[.9,.72,1],ao:0});let b=new At(.3);b.add(It(),ye.w,{p:[0,1.35,-.6],s:[2.9,2.7,1.1]}),b.add(It(),ye.m,{flat:1,p:[0,2.74,-.6],s:[3.1,.16,1.3]});for(let ge=0;ge<4;ge++)ss(b,-1.05+ge*.7,2.8,-.15,0,ye.m,.42);if(Gt=null,j.gate){b.add(vs(),"#24100a",{p:[0,0,.02],s:[2,1.9,1],ao:0});for(let ge of[-1,1])b.add(It(),ye.tr,{p:[ge*1.12,.62,.06],s:[.22,1.25,.22]});for(let ge=0;ge<9;ge++){let qe=Tt*ge/8;b.add(It(),ye.tr,{p:[Math.cos(qe)*1.12,1.2+Math.sin(qe)*1.06,.06],r:[0,0,qe],s:[.24,.36,.22]})}}else lf(b,Je.spike,ye);let k=b.mesh(h);if(k.position.set(6.75,vt,.75),k.rotation.y=.72,Ue.add(k),j.gate){k.position.set(6.6,vt-.1,1.05),k.rotation.y=.5,k.scale.setScalar(1.5);let ge=new Mn(new ui(1.5,1.5),new ci({color:"#ff9a3a",transparent:!0,opacity:.55,map:Z(),blending:Rr,depthWrite:!1,fog:!1}));ge.userData.own=1,ge.position.set(0,.75,.04),k.add(ge),Gt=[1,-1].map(qe=>{let lt=new At;lt.add(ef(),"#5a3a22",{ao:.3});for(let ae=1;ae<4;ae++)lt.add(rn(),"#5d3216",{p:[ae*.25,.9,.14],s:[.03,1.7,.03]});for(let ae of[.35,1.1])lt.add(It(),"#4a545f",{p:[.5,ae,.15],s:[.98,.15,.07]});for(let ae of[.35,1.1])for(let St=0;St<4;St++)lt.add(Tn(6),"#d5dfe8",{p:[.14+St*.24,ae,.27],r:[Tt/2,0,0],s:[.06,.24,.06],ao:.3});let ue=lt.mesh(u),je=new Wn;return qe<0&&(ue.scale.x=-1,ue.material=Qt),je.add(ue),je.position.set(-qe,0,.1),je.userData.s=qe,k.add(je),je})}for(let ge=0;ge<Je.balW;ge++)Fh(Se,nt,Et(147)-.85,vt+Math.max(.9,wt-1.9-ge*2.1),-.1,-1,ye);for(let ge=0;ge<Je.balE;ge++)Fh(Se,nt,Et(263)-1.5+ge*0,vt+Math.max(1.9,rt-1.7-ge*1.6),.75,1,ye);for(let[ge,qe,lt]of[[Je.hwaW,Et(161),wt],[Je.hwaE,Et(245),rt]])if(ge){let ue=vt+lt-.1,je=-1.9;for(let ae of[-.8,.8])for(let St of[-.65,.65])Rt.add(ct(.1,.12,7),Fn,{p:[qe+ae,(ue+vt)/2,je+St],s:[1,ue-vt,1]});Rt.add(It(),"#b0733c",{p:[qe,ue,je],s:[2.1,.2,1.8]});for(let ae=vt+1;ae<ue-.6;ae+=1.5)Rt.add(It(),Fn,{p:[qe,ae,je+.7],r:[0,0,.5],s:[1.9,.1,.1]});of(Rt,qe,ue+.1,je,ge,qe<0?-1:1)}Rt.add(It(),Fn,{p:[.5,vt+1.85,-.9],s:[1.5,.3,.9]}),Rt.add(ct(.26,.36,14),"#c98a2f",{p:[.5,vt+2.45,-.55],r:[.85,0,0],s:[1,1.9,1]}),Rt.add(On(.3,14),Ui,{p:[.5,vt+3.02,.1],r:[.85+Tt/2,0,0],s:.27});for(let ge of[-.6,.6])Rt.add(ct(.42,.42,14),Ha,{p:[.5+ge,vt+2,-.8],r:[0,0,Tt/2],s:[1,.16,1]});Ie=new Wn;let O=new At(.3),V=new At,$=-5.2;for(let ge=0;ge<j.fl;ge++){let qe=8.6-ge*1.55,lt=6-ge*1,ue=vt+ge*2.7;O.add(It(),ge%2?ye.f1:ye.f2,{p:[.5,ue+1.3,$],s:[qe,2.6,lt],ao:.3}),O.add(It(),ye.tr,{flat:1,p:[.5,ue+2.62,$],s:[qe+.55,.2,lt+.55]}),O.add(It(),ye.dm,{flat:1,p:[.5,ue+.3,$],s:[qe+.12,.14,lt+.12]});let je=Math.max(2,Math.floor(qe/1.55));for(let ae=0;ae<je;ae++){let St=.5+(ae-(je-1)/2)*1.5,Ve=$+lt/2;if((ae+ge)%3==1){O.add(It(),ye.tr,{flat:1,p:[St,ue+.72,Ve+.32],s:[1.12,.14,.75]}),O.add(It(),ye.m,{flat:1,p:[St,ue+.98,Ve+.64],s:[1.05,.4,.08]}),O.add(It(),ye.tr,{flat:1,p:[St,ue+1.98,Ve+.34],s:[1.25,.1,.85]}),O.add(Va(),ye.dm,{flat:1,p:[St,ue+2.02,Ve+.32],s:[.42,.3,.34]});for(let bt of[-.46,.46])O.add(ct(.05,.05,6),ye.tr,{flat:1,p:[St+bt,ue+1.45,Ve+.62],s:[1,1.05,1]})}O.add(vs(),ye.tr,{p:[St,ue+.62,Ve+.015],s:[.98,1.18,1],ao:0}),V.add(vs(),"#fff",{p:[St,ue+.7,Ve+.03],s:[.7,1,1],ao:0})}for(let ae of[-1,1])af(O,.5+ae*(qe/2-.35),ue+2.7,$+lt/2-.4,ge==j.fl-1?1:.72,ye)}let Q=vt+j.fl*2.7,Ee=(8.6-(j.fl-1)*1.55)*.2;O.add(ct(1,1.06,20),ye.tr,{flat:1,p:[.5,Q+.4,$],s:[Ee*1.06,.8,Ee*1.06]}),O.add(Va(),ye.dm,{flat:1,p:[.5,Q+.78,$],s:[Ee*1.12,Ee*1.2,Ee*1.12],ao:.22}),O.add(Pt(8),Ui,{p:[.5,Q+.8+Ee*2.1,$],s:.16,ao:0}),O.add(ct(.05,.06,6),Ha,{p:[.5,Q+1.6+Ee*2.1,$],s:[1,2,1]}),Ie.add(O.mesh(h),V.mesh(d,!1)),Ue.add(Ie),j.ruin&&(Ie.rotation.z=.1,Ie.position.set(1.4,-1.6,0));let fe=(ge,qe,lt,ue,je=1)=>{let ae=new Mn(new ui(1.9*je,1.1*je,8,3),new ki({color:ue,side:Xn,roughness:.8}));return ae.userData.own=1,ae.geometry.translate(.95*je,0,0),ae.userData.b=ae.geometry.attributes.position.array.slice(),ae.position.set(ge,qe,lt),ae.castShadow=!0,ht.push(ae),ae};Ie.add(fe(.5,Q+2.05+Ee*2.1,$,j.ruin?"#1f3a63":"#9a2a18",1.15));for(let[ge,qe]of[[Et(147),wt*.9],[Et(263),rt*.9]])Rt.add(ct(.05,.05,6),Ha,{p:[ge,vt+qe+1.4,-9.3],s:[1,2.6,1]}),Ue.add(fe(ge,vt+qe+2.2,-9.3,"#8a2414",.9));Ue.add(Se.mesh(h),Rt.mesh(u)),nt.p.length&&Ue.add(nt.mesh(d,!1));let me=new At(.3),Ge=[2.4,3.5,4.6,5.4][Je.tank],it=[1.5,2.4,3.2,4][Je.tank],et=Et(163),Be=tn(300);me.add(rn(),"#4a1c14",{p:[et,Be-it/2,.05],s:[Ge,it,.06],ao:.4});for(let[ge,qe,lt,ue]of[[et,Be+.12,Ge+.5,.24],[et,Be-it-.12,Ge+.5,.24],[et-Ge/2-.12,Be-it/2,.24,it],[et+Ge/2+.12,Be-it/2,.24,it]])me.add(rn(),ye.m,{p:[ge,qe,.42],s:[lt,ue,.85]});me.add(rn(),ye.m,{p:[et,(18+Be)/2,.16],s:[.55,18-Be,.3]}),me.add(rn(),"#2b7fae",{p:[et,(18+Be)/2,.33],s:[.22,18-Be,.05],ao:0});for(let ge=1;ge<=Je.tank;ge++)me.add(ct(.14,.17,8),ye.m,{flat:1,p:[et-Ge/2+Ge*ge/(Je.tank+1),Be-it/2,.55],s:[1,it,1]});if(Qe.water=new Mn(new es(Ge,it,.5),new ki({color:"#2f7a96",emissive:"#0b3f5a",emissiveIntensity:.5,roughness:.1,transparent:!0,opacity:.86})),Qe.water.userData={own:1,H:it,W:Ge,tx:et,tt:Be},Qe.add(Qe.water),Je.ct){me.add(Qn("cave",()=>new Ns(1,20)),"#24100a",{p:[Et(240),tn(405),.05],s:[2.3,1.75,1],ao:0});for(let ge of[-1,1])me.add(ct(.14,.16,7),Fn,{p:[Et(240)+ge*1.75,tn(406),.4],s:[1,2.4,1]});me.add(It(),Fn,{p:[Et(240),tn(405)+1.3,.4],s:[4.1,.26,.5]}),me.add(rn(),"#c98a52",{p:[Et(240),tn(418)-.1,.45],s:[3.9,.2,.9]}),me.add(Pt(10),"#24100a",{p:[Et(216),tn(410),.02],s:[1.4,.8,.04],ao:0})}if(Kt)for(let ge=0;ge<16;ge++)me.add(Qn("cave",()=>new Ns(1,20)),"#101a28",{p:[Yt(-13.2,.5,ge/15),-1.95,.04],s:[1.5,1.25+pt(ge,2)*.25,1],ao:0});Qe.add(me.mesh(u))}let zt=new Ns(1,18),en=[B(zt,90,new ci({color:"#5a2a1b"}),!1),B(zt,90,new ci({color:"#1c0b07"}),!1)],ke=B(new At().add(It(),Fn,{p:[-.78,.75,.2],s:[.18,1.7,.3]}).add(It(),Fn,{p:[.78,.75,.2],s:[.18,1.7,.3]}).add(It(),"#a4693a",{p:[0,1.65,.2],s:[1.95,.2,.36]}),20,u),on=B((()=>{let j=new At;for(let ye of[-.36,.36])j.add(ct(.085,.085,6),"#b9824a",{p:[ye,2.5,0],s:[1,5.05,1]});for(let ye=0;ye<8;ye++)j.add(ct(.06,.06,6),"#d09a5a",{p:[0,.35+ye*.62,0],r:[0,0,Tt/2],s:[1,.74,1]});return j})(),24,u),yt=B(new At().add(It(),"#8a5a30",{s:[1.7,.16,1.5]}).add(It(),"#5d3a1c",{p:[0,.1,.5],s:[1.75,.1,.14]}).add(It(),"#5d3a1c",{p:[0,.1,-.5],s:[1.75,.1,.14]}),24,u),ze=B(nf(),6,u),L=(()=>{let j=new At;for(let Je of[-.32,.32])j.add(ct(.07,.07,6),"#a8713c",{p:[Je,2.8,0],s:[1,5.6,1]});for(let Je=0;Je<11;Je++)j.add(ct(.05,.05,6),"#c08a4e",{p:[0,.3+Je*.5,0],r:[0,0,Tt/2],s:[1,.66,1]});let ye=j.mesh(u);return ye.rotation.set(0,Tt/2-.5,0),t.add(ye),ye})(),w=new Mn(new yr(1.5,4.6,20,1,!0),new ci({color:"#ff2a12",transparent:!0,opacity:.3,depthWrite:!1,side:Xn,fog:!1})),ee=w.clone();t.add(w,ee);let be="",le=Math.min(2,devicePixelRatio||1),Le=9,Te=0,ce=0,ne="",Fe="",G="",pe=0,te=1,Me=1,Ae=0,we=0,Xe=null,Ut,se=new Map,Oe=j=>{let ye=se.get(j);return ye||se.set(j,ye=jl(j)),ye},Ot=!0;function $e(j,ye,Je,Se,nt=null){nt&&(nt.top=Je,nt.bot=Se),nt!=Xe&&(Xe=nt,Ot&&(Ae=0,Le=9,we=-1e5)),te=j,Me=ye;let Rt=j+"x"+ye+"x"+le;be!=Rt&&(be=Rt,e.setPixelRatio(le),e.setSize(j,ye,!1),n.aspect=j/ye),nt&&nt.ride&&(nt={...nt,x:12,y:10,w:18,h:24});let vt=ye-Je-Se,wt=nt?Math.min(j/nt.w,vt/nt.h,34):Math.min(j/40.5,vt/34.5,26),rt=nt?Je+vt/2+(nt.y-13.1)*wt:Math.max(Je+vt/2,ye-Se-18.6*wt),Kt=nt?-nt.x*wt:0;return we=we<-9e4?Kt:Yt(we,Kt,.1),Le=Le==9?wt:Yt(Le,wt,.12),Ae=Ae?Yt(Ae,rt,.12):rt,{l:200-j/Le*5,r:200+j/Le*5}}let Wt=new q,mn=new Ca,un=new ti(new q(0,0,1),-.6),Wi=new Ce;function Cn(j,ye){var Zt;let{dt:Je,T:Se,parts:nt,arrows:Rt,vol:vt,shells:wt,rocks:rt,shake:Kt,at:Mt,lev:b,cap:k,F:O,wallH:V,ROADS:$}=ye,Q=j.fort=="sea",Ee=ye.calm,fe=j.lv,me=j.fort;me!=ne&&(ne=me,Nt(O,Q),Fe="",G="");let Ge=j.phase=="gate"?Math.min(4,ye.floors||1):Math.min(4,1+Math.floor((j.wave-1)/2.5)),it=j.phase=="end"&&!j.won||j.over=="fell",et=j.phase=="gate",Be=ye.skin||{},ge=me+JSON.stringify(fe)+Ge+it+et+JSON.stringify(Be);ge!=Fe&&(Fe=ge,gn({pal:Be.marble||Be.gold?{...O.pal,...Be.marble?{raw:1,w:"#efe4d2",wl:"#a8957a",m:"#fff8ea",f1:"#f6ecda",f2:"#e9dcc4",tr:"#e2b25a"}:{},...Be.gold?{dm:"#f7b52f"}:{}}:O.pal,lv:fe,hw:V(fe.wallW),he:V(fe.wallE),fl:Ge,road:$[fe.zig],sea:Q,ruin:it,gate:et}));let qe=j.wave>10?.5+.5*Math.cos((j.wave-10)*.7):(j.wave-1)/9,lt=et&&!!j.night,ue=me+Math.round(qe*18)+lt;if(ue!=G){G=ue,Ut=void 0;let N=(_e,Ye)=>pn(_e).lerp(pn(Ye),qe);Q?(_.a.value=N("#43627c","#24243c"),_.b.value=N("#9aa6aa","#8a4e4a"),_.c.value=N("#d8c4a0","#d88a4c")):(_.a.value=N("#4b6a84","#262338"),_.b.value=N("#a8a89c","#8a4634"),_.c.value=N("#e0c090","#e08a3c")),_.cl.value=N("#c4bdb0","#7a4c40"),_.sd.value.set(-.36,Yt(.3,.07,qe),-1).normalize(),g.color=N("#fff1d6","#ffab66"),g.intensity=Yt(3.5,2.7,qe),g.position.set(Yt(-20,-29,qe),Yt(32,18,qe),Yt(25,20,qe)),v.color=N("#c4e4ff","#b48ad8"),v.groundColor=N("#7a5a42","#4a2a2c"),v.intensity=Yt(.75,.7,qe),p.color=N("#ffd9a0","#ff7a4a"),p.intensity=Yt(1,2.2,qe),t.fog.color=N(Q?"#a9b4b4":"#c0ae90",Q?"#8a5650":"#a4603c"),d.color=pn("#7a3b22").lerp(pn("#ffd27a"),Sn(qe*1.8-.1,0,1)),at&&(at.material.color=N("#1f5a68","#2c2c48")),lt?(_.a.value=pn("#050a24"),_.b.value=pn("#152350"),_.c.value=pn("#33406f"),_.cl.value=pn("#2a3767"),_.sc.value=pn("#dfe8ff"),_.sd.value.set(.3,.34,-1).normalize(),g.color=pn("#a9bcff"),g.intensity=1.5,g.position.set(18,34,20),v.color=pn("#7f95dd"),v.groundColor=pn("#2b2a4a"),v.intensity=.55,p.intensity=.5,p.color=pn("#7fa0ff"),t.fog.color=pn("#1a2650"),d.color=pn("#ffc766")):_.sc.value=pn("#fff3c9"),S.position.set(0,0,0),x.add(S);let W=A.fromScene(x,0,1,400);t.add(S),I==null||I.dispose(),I=W,t.environment=W.texture,t.environmentIntensity=.55}_.t.value=Se;let je=Me/(2*Math.tan(n.fov*Tt/360)*Le),ae=Ee?0:Math.sin(Se*.22)*2.2,St=Ee?0:Kt*.05;n.position.set(1+ae+(zn()-.5)*St,14.5+je*.2+(zn()-.5)*St,je*.98),n.lookAt(ae*.12,13.1,-.5),n.setViewOffset(te,Me,-we,Me/2-Ae,te,Me);let Ve=et&&j.ride;if(Ve){We||Ht(De(O.pal,!1));let N=Math.max(75*(.513/(te/Me)),50),W=((Xe==null?void 0:Xe.top)||60)/2+(Me-((Xe==null?void 0:Xe.bot)||90))/2;n.position.set(Ne+ae*.3+(zn()-.5)*St,N*.84,-15.5+N*.54),n.lookAt(Ne,0,-15.5),n.setViewOffset(te,Me,0,Me/2-W,te,Me)}We&&(We.visible=!!Ve),g.target.position.x=Ve?Ne:0,g.target.position.z=Ve?-15:-3,Ve!=Ut&&(Ve?g.position.x+=Ne:Ut&&(g.position.x-=Ne),Ut=Ve),n.updateMatrixWorld(),t.fog.near=je+10,t.fog.far=je+175,S.position.copy(n.position),re.k.value=Me*le/(2*Math.tan(n.fov*Tt/360));for(let N of[...Object.values(D),J,ie,P,R,...en,ke,on,yt,ze])N.count=0;Ke=0;let bt=Q?tn(b()):0;at&&(at.position.y=bt+Math.sin(Se*1.1)*.05,at.material.normalMap.offset.set(Se*.02,Se*.013),Re.mat.uniforms.l.value=bt,Re.mat.uniforms.t.value=Se);let tt=N=>Math.sin(Se*2.2+N)*.03;for(let N=0;N<=fe.wallW;N++)z(D.ar,Et(143+N*5)-.05,18+V(fe.wallW)/10+.22+tt(N),-.35-N%2*.35,-1,1.2);for(let N=0;N<=fe.wallE;N++)z(D.ar,Et(268-N*5)+.1,18+V(fe.wallE)/10+.22+tt(N+4),-.2-N%2*.35,1,1.2);for(let N=0;N<fe.ct;N++)z(D.mi,Et(228+N*11),tn(418),.75,-.5,.85,0,!1,0,Math.sin(Se*8+N*2)*.08);if(Gt)for(let N of Gt)N.rotation.y=-N.userData.s*j.door*1.95;if(Qe.visible=!et,et&&j.type&&j.type!="gate"){let N=j.type;if(N!="ride")for(let W=0;W<(N=="wall"||N=="night"?4:0)+j.archers;W++)z(D.ar,-3.6+W*1.15,19.7+tt(W+9),-.35,W%2?.2:-.2,1.15);if(N=="wall")for(let W of j.ladders){if(!W.on&&!W.fall)continue;let _e=W.fall?-.05+W.fall*W.fall*1.55:Yt(1.25,-.055,W.up*W.up*(3-2*W.up)),Ye=2;for(let gt=0;gt<4;gt++){let xt=gt*4.95;z(on,Et(W.x),xt*Math.cos(_e)-.05,Ye+xt*Math.sin(_e),0,1,0,!1,0,_e)}if(W.roof&&W.up>.8)for(let gt=0;gt<6;gt++){let xt=3+gt*2.8;z(yt,Et(W.x),xt,Ye+xt*Math.sin(_e)+1.15,0,1,0,!1,0,-.5)}}if(N=="ele")for(let W of j.carts){let _e=W,Ye=-Se*12;z(ze,Et(_e.x),tn(_e.y)-.05+Math.abs(Math.sin(Se*20))*.06,1.4,-(_e.dir||1)*1.3,1.15,0);for(let gt=0;gt<5;gt++)Pe(Et(_e.x)+(_e.dir||1)*(gt*.28)+(zn()-.5)*.3,tn(_e.y)+2+gt*.28+zn()*.3,1.7,2.4-gt*.3,Oe(gt<2?"#ffd35a":"#ff7a1c"),.75-gt*.1,1);Pe(Et(_e.x),tn(_e.y)+3.4,1.4,2.2,Oe("#5a4a44"),.25)}if(N=="ride"){for(let W of j.camps){let _e=Ct(W.x),Ye=dt(W.y);if(!W.f)z(D.c,_e,0,Ye,.3+Math.sin(W.a)*.5,.8);else{z(D.c,_e,-.05-Math.min(1.2,W.f*.35),Ye,.3,.8*Math.max(.35,1-W.f*.12),0,!1,.1);for(let gt=0;gt<6;gt++){let xt=(Se*1.3+gt/6+W.a)%1;Pe(_e+(pt(gt,3)-.5)*1.8,.5+xt*2.8,Ye+(pt(gt,4)-.5)*1.4,2.6*(1-xt)+.5,Oe(xt<.4?"#ffd35a":"#ff6a1c"),.8*(1-xt*.6),1)}for(let gt=0;gt<4;gt++){let xt=(Se*.35+gt/4+W.a)%1;Pe(_e+xt*1.5,2.5+xt*7,Ye-xt,2+xt*3.5,Oe("#4a3c3a"),.4*(1-xt))}}}for(let W=0;W<j.riders;W++){let _e=W?j.pos(W):j.lead,Ye=j.moving;z(D.r,Ct(_e.x),Ye?Math.abs(Math.sin(Se*13+W))*.16:0,dt(_e.y),_e.a+Tt/2,.72,Ye?Se*15+W*1.3:0),Ye&&zn()<.3&&Pe(Ct(_e.x)-Math.cos(_e.a)*.8,.25,dt(_e.y)+Math.sin(_e.a)*.8,1.5,Oe("#ecc08a"),.35)}for(let W of j.units)W.gone||z(W.k=="h"?D.h:D.s,Ct(W.x),Math.abs(Math.sin(Se*11+W.ph))*.1,dt(W.y),(W.dir??0)+Tt/2,W.k=="h"?.72:.95,Se*(W.k=="h"?15:11)+W.ph);if(j.storm>.02)for(let W=0;W<60;W++){let _e=(Se*(.12+pt(W,81)*.1)+pt(W,82))%1;Pe(Ne+Yt(14,-14,_e),1.5+pt(W,84)*3,-pt(W,83)*36,5+pt(W,85)*5,Oe(W%3?"#e0a968":"#c98d52"),.4*j.storm*Math.sin(_e*Tt))}}else for(let W of j.units){if(W.gone||W.wait>0)continue;let _e=Se*(W.k=="e"?6:11)+W.ph,Ye=W.k=="e"?D.e:W.k=="t"?D.t:W.k=="n"?D.n:D.s;if(N=="dig"){W.seen>.03&&z(Ye,Et(W.x),tn(W.y)-.75,1.3,W.ry,1.05*Math.min(1,.4+W.seen),_e,!1);continue}if(N=="ele"){let gt=W.flee?-(W.dir||1):W.dir||1;if(z(Ye,Et(W.x),tn(W.y)+Math.abs(Math.sin(_e))*.09,W.z,gt*1.08,W.k=="e"&&W.arm?.98:W.s,W.stun>0?0:_e,W.hit>0,0,.06),W.k=="e"&&(W.flee||W.mad)&&zn()<.7&&Pe(Et(W.x)-gt*1.5,tn(W.y)+.3,2,2.8,Oe("#ecc08a"),.4),W.arm&&!W.flee)for(let xt=0;xt<3;xt++)Pe(Et(W.x)+(zn()-.5)*2,tn(W.y)+2+zn()*3,2.6,.5,Oe("#ffe27a"),.9,1);continue}z(Ye,Et(W.x),tn(W.y),W.z,W.ry+Math.sin(_e)*.12,W.s,_e,W.hit>0,Math.sin(_e)*.05,W.rx||-.04)}if(N=="dig")for(let W of j.holes){let _e=Math.min(1,W.t*6);if(z(en[0],Et(W.x),tn(W.y),.06,0,_e*1.2),z(en[1],Et(W.x),tn(W.y),.09,0,_e*.98),W.t<1.2)for(let Ye=0;Ye<4;Ye++)Pe(Et(W.x)+(zn()-.5)*2,tn(W.y)+(zn()-.5)*2+W.t,1.2,2.2,Oe(W.ok?"#5cc4ff":"#8a5a3c"),.5*(1.2-W.t))}if(N=="ele"&&j.storm>.02)for(let W=0;W<70;W++){let _e=(Se*(.16+pt(W,81)*.12)+pt(W,82))%1,Ye=pt(W,83)*17;Pe(Yt(26,1,_e),Ye-.5,2+pt(W,84)*2,5+pt(W,85)*5,Oe(W%3?"#e0a968":"#c98d52"),.34*j.storm*Math.sin(_e*Tt)*Sn((17-Ye)/5,.2,1))}if(N=="wall"&&j.rain>0)for(let W=0;W<150;W++){let _e=(Se*1.6+pt(W,91))%1;Pe(Yt(-10,11,pt(W,92))-_e*2,Yt(24,-1,_e),3+pt(W,93)*3,.28,Oe("#cfe6ff"),.75),Pe(Yt(-10,11,pt(W,92))-_e*2+.05,Yt(24,-1,_e)+.45,3+pt(W,93)*3,.2,Oe("#cfe6ff"),.6)}if(j.night)for(let W of j.flares){let _e=1-W.t/4.5;for(let Ye=0;Ye<4;Ye++)Pe(Et(W.x)+(zn()-.5)*.6,tn(W.y)+Ye*.4+zn()*.3,1.4,2.6*_e+.5,Oe(Ye<2?"#ffd35a":"#ff7a1c"),.8*_e,1)}}else if(et){for(let N=0;N<j.archers;N++)z(D.ar,1.9+N*1.05,19.7+tt(N+9),-.35,.35,1.15);for(let N of j.units){if(N.gone||N.wait>0)continue;let W=j.p.len,_e=Mt(N.p||j.p,N.d),Ye=Sn((N.d-W+16)/16,0,1),gt=Yt(1.45+N.z*.55,1.35,Ye),xt=Et(_e.x)+(N.k=="e"?0:N.z*.25),dn=tn(_e.y),ei=N.flee||N.carry,An=ei?-_e.dir:_e.dir,_n=Se*(N.k=="v"?13:11)+N.ph,Ts=Math.abs(Math.sin(_n))*.12,Ln=An*1.12*(1-Ye*0),Gr=0;if(N.k=="v"){let Vr=D["v"+N.vk];N.cap?z(Vr,xt,dn+.1,gt+.25,Ln+Tt,.95,0,!1,0,.25):N.duck>0?z(Vr,xt,dn-.45,gt,Ln,1.02,0,!1,0,.5):z(Vr,xt,dn+Ts,gt,Ln,1.08,_n,!1,0,.14)}else N.k=="y"?z(D.y,xt,dn+Ts*.5,gt,Ln,1.1,_n*.7,N.hit>0):N.k=="g"?z(D.s,xt,dn+Ts,gt,Ln,1.2,N.d>=W-20&&!ei&&j.door<.3?0:_n,N.hit>0,0,.1):(z(D.e,xt,dn+Math.abs(Math.sin(_n*.5))*.08,1.35,An*1.05,N.boss?1.12:.86,_n*.55,N.hit>0),N.flee&&zn()<.7&&Pe(xt-An*1.5,dn+.3,2,2.8,Oe("#ecc08a"),.4));N.k!="e"&&zn()<.05&&Pe(xt,dn+.1,gt+.2,1.1,Oe("#ecc08a"),.35)}if(j.storm>.02)for(let N=0;N<70;N++){let W=(Se*(.16+pt(N,81)*.12)+pt(N,82))%1,_e=pt(N,83)*17;Pe(Yt(26,1,W),_e-.5,2+pt(N,84)*2,5+pt(N,85)*5,Oe(N%3?"#e0a968":"#c98d52"),.34*j.storm*Math.sin(W*Tt)*Sn((17-_e)/5,.2,1))}}let sn=!1,ut=(N,W,_e)=>{let Ye=Sn(_e,0,1);return Yt(N,W,Ye*Ye*(3-2*Ye))};if(!et)for(let N of j.units){if(N.dead||N.wait>0)continue;let W=Mt(N.p,N.d),_e=Et(W.x),Ye=tn(W.y),gt=N.flee?-W.dir:W.dir,xt=Se*9+N.ph,dn=N.hit>0,ei=!(N.pause>0);if(N.k=="s"){let An=N.p.d[1],_n=N.p.d[2];if(N.d>_n-14&&(sn=!0),Q&&W.seg==1){z(D.boat,_e,bt-.25+Math.sin(Se*2+N.ph)*.12,-1.1,.9,.95,0,dn,Math.sin(Se*1.7+N.ph)*.05);continue}let Ts=W.seg==1?ut(-1,.85,(N.d-An+18)/18):W.seg==2?.85:ut(.85,.15,(N.d-_n)/8),Ln=Q?Math.max(Ye,bt):Ye,Gr=W.seg==3;z(D.s,_e-(Gr?.55:.15),Ln+(ei?Math.abs(Math.sin(xt))*.09:0),Ts,Gr?1.35:W.seg==2?1.1:.95,1.22,ei?xt:0,dn,0,W.seg==2?-.12:0)}if(N.k=="e"){let An=W.seg==1?ut(-1.8,.85,(N.d-N.p.d[1]+30)/30):.85,_n=N.d>=N.p.len;z(D.e,_e+(_n?1.7+Math.sin(Se*8)*.35:.2),Ye+(ei&&!_n?Math.abs(Math.sin(xt*.6))*.07:0),An,gt<0?-1:1,1,ei&&!N.wade?xt*.62:0,dn),N.ch>.75&&!_n&&zn()<.6&&Pe(_e-gt*1.6,Ye+.2,1.4,2.6,Oe("#ecc08a"),.35)}if(N.k=="t"){let An=W.seg<=1?-.9:ut(-.9,.55,(N.d-N.p.d[1])/12);if(Q&&W.seg<4){z(D.t,_e,Ye-.6,W.seg==1?-.6:.5,1.2,.82,xt,dn,-1.1);for(let _n=0;_n<3;_n++)Pe(_e+.7+_n*.2,Ye+(Se*1.6+_n*.6+N.ph)%2,.9,.32,Oe("#e6fbff"),.8)}else z(D.t,_e,Ye-(W.seg>2?.7:0),An,1.15,1,xt,dn);W.seg>2&&(Pe(_e+.5,Ye+.9,1.2,2.6,Oe("#ff9a35"),.32,1),zn()<.25&&Pe(_e+1,Ye,.9,1.4,Oe("#8a5a3c"),.5))}if(N.k=="c")if(Q)z(D.ship,_e,bt-.15+Math.sin(Se*1.6+N.ph)*.14,-2.1,W.dir<0?Tt:0,.85,0,dn,Math.sin(Se*1.2+N.ph)*.04);else if(N.d<N.p.len)z(D.s,_e,Ye,-1.6,gt*.95,.98,xt,dn);else{z(D.c,_e,Ye-.05,-1.7,-.3,.95,0,dn);let An=_e+2,_n=.8+Math.sin(Se*13+N.ph)*.15;Pe(An,.55,-.9,2.1*_n,Oe("#ff8a24"),.8,1),Pe(An,.4,-.9,.9*_n,Oe("#fff0a8"),.95,1),Pe(An+Math.sin(Se+N.ph)*.2,1.4+(Se*1.1+N.ph)%1.6,-.95,1.6,Oe("#8f8580"),.16)}}for(let N of nt)N.body&&z(N.body=="#23456f"?D.t:D.s,Et(N.x),tn(N.y)-.5,1.7,1,.95,9,!1,-N.a);L.visible=sn,sn&&(L.position.set(Et(131),18-.1,.35),L.rotation.z=-.12);let Bt=j.phase=="build",mt=.14+.08*Math.sin(Se*4);if(w.visible=Bt&&!fe.balW,ee.visible=Bt&&!fe.balE&&j.wave>1,w.material.opacity=mt,w.position.set(Et(131),19.8,.6),ee.position.set(Et(283),19.8,1.2),j.dug){let N=j.units.find(_e=>_e.k=="t"),W=N?N.p:j._tp;if(N&&(j._tp=N.p),W){let _e=Q?W.d[3]:W.d[1];for(let Ye=0,gt=_e;gt<=j.dug&&Ye<88;gt+=4.6,Ye++){let xt=Mt(W,gt),dn=.92+pt(Ye,3)*.22;z(en[0],Et(xt.x),tn(xt.y)+.35,.035,0,dn*1.22),z(en[1],Et(xt.x),tn(xt.y)+.35,.05,0,dn),Ye%7==3&&xt.seg==3&&z(ke,Et(xt.x),tn(xt.y)-.75,.05)}}}{let N=Qe.water;if(N){let W=N.userData,_e=Sn(j.phase=="fight"?j.water/k():1,.001,1);N.scale.y=_e,N.position.set(W.tx,W.tt-W.H+W.H*_e/2,.34+Math.sin(Se*2)*.01)}}let ft=(N,W,_e,Ye,gt=1)=>{z(J,N,W,_e,0,gt,0,!1,Ye)};for(let N of Rt)ft(Et(N.x),tn(N.y),1,Math.atan2(-(N.y-(N.py??N.y)),N.x-(N.px??N.x-1)),.95);for(let N of vt){if(N.t<0)continue;let W=An=>[N.x0+(N.tx-N.x0)*An,N.y0+(N.ty-N.y0)*An-Math.sin(An*Tt)*N.h],[_e,Ye]=W(N.t),[gt,xt]=W(N.t-.04),dn=Math.atan2(-(Ye-xt),_e-gt),ei=Yt(-1.6,.9+(N.h-80)*.02,Math.min(1,N.t*1.6));ft(Et(_e),tn(Ye),ei,dn,.8),T.position.set(Et(_e)-Math.cos(dn)*1.5,tn(Ye)-Math.sin(dn)*1.5,ei),T.rotation.set(0,0,dn),T.scale.set(2.6,.13,1),T.updateMatrix(),ie.count<ie.max&&ie.setMatrixAt(ie.count++,T.matrix),Pe(Et(_e)-Math.cos(dn)*.6,tn(Ye)-Math.sin(dn)*.6,ei,.95,Oe("#ff8a1e"),.32*Sn(N.t*3,.15,1),1)}for(let N of rt)z(P,Et(N.x),tn(N.y),.7,Se*4,1,0,!1,Se*6);for(let N of wt){let W=Math.min(1,N.t),_e=205+(N.x-205)*W,Ye=185+(N.y-185)*W-Math.sin(W*Tt)*46,gt=Yt(0,1.2,W);z(R,Et(_e),tn(Ye),gt);for(let xt=0;xt<4;xt++)Pe(Et(_e)-(Et(N.x)-Et(205))*.03*xt,tn(Ye)+.12*xt,gt,1.6-xt*.2,Oe(xt?"#d9cfc6":"#ffb347"),.55-xt*.1,xt?0:1)}for(let N of nt)if(!N.body){let W=N.col=="#ffb03a"||N.col=="#ff9a3c",_e=Math.min(1,N.life*2)*(W?.9:.55);Pe(Et(N.x),tn(N.y),1.5,N.r*(W?.55:.62)+(.9-N.life)*1.1,Oe(N.col),_e,W?1:0)}if(qe>.35&&!et)for(let[N,W]of[[-5.3,19.6],[6.2,20.4],[-3,19.7],[4,19.7]])Pe(N,W,.6,2.2+Math.sin(Se*11+N)*.25,Oe("#ff9a35"),.55*qe,1);if(it)for(let N=0;N<14;N++){let W=(Se*.35+N/14)%1;Pe(-1.5+N*.35+Math.sin(Se+N)*.5,20+W*11,-1,2+W*5,Oe(N%3?"#3b302e":"#5c4a45"),.5*(1-W)),N<6&&Pe(-2+N*1.1,19.6+Math.sin(Se*9+N)*.3,-.6,2.4,Oe("#ff7a1c"),.7,1)}for(let N=0;N<16;N++){let W=(Se*.03+pt(N,71))%1;Pe(Yt(-22,22,W),3+pt(N,72)*24+Math.sin(Se*.5+N)*.8,3+pt(N,73)*4,.24,Oe("#fff1c9"),.6,.6)}for(let N=0;N<5;N++){let W=(Se*.018+N*.045)%1,_e=Yt(-34,34,W),Ye=27+N%3*1.1+Math.sin(Se*.6+N)*.5,gt=Math.sin(Se*7+N)*.35;Pe(_e,Ye,-22,.5,Oe("#3a2a30"),.8),Pe(_e-.45,Ye+.12+gt*.6,-22,.42,Oe("#3a2a30"),.7),Pe(_e+.45,Ye+.12+gt*.6,-22,.42,Oe("#3a2a30"),.7)}for(let N of ht){let W=N.userData.b,_e=N.geometry.attributes.position;for(let Ye=0;Ye<_e.count;Ye++){let gt=W[Ye*3];_e.setZ(Ye,Math.sin(gt*2.6-Se*6)*.16*gt),_e.setY(Ye,W[Ye*3+1]+Math.sin(gt*2-Se*5)*.05*gt)}_e.needsUpdate=!0}for(let N of[...Object.values(D),J,ie,P,R,...en,ke,on,yt,ze])N.visible=N.count>0,N.count&&(N.instanceMatrix.needsUpdate=!0,N.instanceColor.needsUpdate=!0,N.ph&&(N.ph.needsUpdate=!0));he.setDrawRange(0,Ke);for(let N of["position","col","sz"])he.attributes[N].needsUpdate=!0;e.render(t,n),Je>0&&(Te=Yt(Te,Je,.03),++ce>150&&Te>.027&&!ye.test&&(ce=0,le>1.3?le=Math.max(1.25,le-.4):g.shadow.mapSize.x>1024?(g.shadow.mapSize.set(1024,1024),(Zt=g.shadow.map)==null||Zt.dispose(),g.shadow.map=null):le>.9&&(le=.85)))}let Ys=(j,ye,Je=.8)=>(Wt.set(Et(j),tn(ye),Je).project(n),[(Wt.x+1)/2*te,(1-Wt.y)/2*Me]),bs=(j,ye,Je=.6)=>{un.constant=-Je,Wi.set(j/te*2-1,1-ye/Me*2),mn.setFromCamera(Wi,n);let Se=mn.ray.intersectPlane(un,Wt);return Se?[Se.x*10+200,430-Se.y*10]:[0,0]};function wn(j){var k;let Je=new za({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});Je.setSize(220,220,!1),Je.toneMapping=Pr,Je.toneMappingExposure=1.25,Je.shadowMap.enabled=!0;let Se={},nt=De(j.hill.pal,!1),Rt=()=>$d(),vt=Rt(),wt=o({...vt}),rt=o({roughness:.6}),Kt=new ci({color:"#5a1f14"}),Mt=(O,V,$=.6,Q=.45)=>{let Ee=new Wn;V(Ee);let fe=new Is;fe.add(Ee,new Tr("#b8c4d0","#5a3a28",1.15));let me=new gs("#ffe0b4",4.2);me.position.set(-7,6,5),me.castShadow=!0,me.shadow.mapSize.set(512,512),Object.assign(me.shadow.camera,{left:-6,right:6,top:6,bottom:-6}),me.shadow.normalBias=.04;let Ge=new gs("#ff8a44",3);Ge.position.set(6,4,-6),fe.add(me,Ge);let it=new _i().setFromObject(Ee),et=it.getCenter(new q),Be=it.getBoundingSphere(new Ei).radius,ge=new Hn(28,1,.1,200),qe=Be/Math.sin(14*Tt/180)*.9;ge.position.set(et.x+Math.sin($)*qe*Math.cos(Q),et.y+Math.sin(Q)*qe,et.z+Math.cos($)*qe*Math.cos(Q)),ge.lookAt(et),me.target.position.copy(et),fe.add(me.target),me.position.add(et),Je.render(fe,ge),Se[O]=Je.domElement.toDataURL("image/webp",.9),Ee.traverse(lt=>{var ue;return(ue=lt.geometry)==null?void 0:ue.dispose()})},b=(O,V)=>$=>{let Q=new At(.3);O(Q),$.add(Q.mesh(V))};Mt("wall",b(O=>{Xs(O,0,0,0,1.25,3.4,nt),O.add(It(),nt.w,{p:[1.9,1.2,-.2],s:[2.4,2.4,.8]});for(let V=0;V<3;V++)ss(O,1.45+V*.65,2.4,-.2,0,nt.m,.5)},wt),-.3,.35),Mt("bal",O=>{let V=new At(.3),$=new At;V.add(It(),nt.w,{p:[1.2,1,0],s:[2.2,3.6,2.4]}),Fh(V,$,.15,.6,.35,-1,nt),V.add(ys(1),"#7d6d64",{p:[-.45,-.75,.4],s:.36}),O.add(V.mesh(wt),$.mesh(Kt,!1))},-.55,.2),Mt("hwa",b(O=>of(O,0,0,0,2,-1),rt),-.4,.35),Mt("spike",b(O=>{O.add(It(),nt.w,{p:[0,1.35,-.6],s:[3,2.7,1.1]});for(let V=0;V<4;V++)ss(O,-1.05+V*.7,2.72,-.3,0,nt.m,.45);lf(O,3,nt)},wt),.6,.22),Mt("zig",O=>{let V=new At(.2);V.add(Tn(9),nt.lay[0],{p:[0,1.6,-1.3],s:[3.3,4.6,2.2],ao:.4}),O.add(V.mesh(l));let $=xe([[2.5,-.4],[-1.8,.35],[1.6,1.35],[-1,2.25],[.7,3.1],[0,3.6]],nt.m).mesh(c);$.position.z=-.2,$.scale.z=.8,O.add($)},0,.3),Mt("tank",b(O=>{for(let V of[-1.45,1.45])O.add(It(),nt.m,{flat:1,p:[V,1,0],s:[.35,2.2,2.6]});O.add(It(),nt.m,{flat:1,p:[0,1,-1.2],s:[3.2,2.2,.3]}),O.add(It(),nt.m,{flat:1,p:[0,.45,1.2],s:[3.2,1.1,.3]}),O.add(rn(),"#2f7a96",{p:[0,.85,0],s:[2.7,1.5,2.2],ao:.3});for(let V=0;V<5;V++)O.add(Pt(8),"#7fdcff",{p:[-1+V*.5,2.5+V%2*.6,.2],s:[.12,.26,.12],ao:0})},rt),.5,.5),Mt("ct",b(O=>{jn(O,nc),O.add(ct(1,.8,20),"#5a1f14",{p:[0,.6,1.15],s:[.75,.8,.75]}),O.add(ct(1,1,20),"#c9b48c",{p:[0,1.02,1.15],s:[.74,.06,.74],ao:0}),O.add(On(.09,22),Ui,{p:[0,1,1.15],r:[Tt/2,0,0],s:.75})},rt),.4,.3),Mt("vill",b(O=>{tc(O,"#6e2230","#a07a34")},rt),.35,.1),Mt("gate",O=>{let V=new At(.3);V.add(It(),nt.w,{p:[0,1.35,-.6],s:[3.4,2.7,1.1]});for(let me=0;me<4;me++)ss(V,-1.2+me*.8,2.72,-.3,0,nt.m,.5);V.add(vs(),"#ffb648",{p:[0,0,.02],s:[2,1.9,1],ao:.3}),O.add(V.mesh(wt));let $=new At;for(let me of[-1,1])$.add(ef(),"#5a3a22",{p:[-me,0,.1],r:[0,-me*1.5,0],s:[me,1,1]});let Q=$.mesh(o({roughness:.6,side:Xn}));O.add(Q);let Ee=new At;jn(Ee,{...Ss,m:new Xt().makeTranslation(1.9,-.3,1.5)}),tc(Ee,"#6e2230","#a07a34");let fe=Ee.mesh(rt);fe.position.set(-.2,0,.9),O.add(fe)},.25,.2),Mt("b_wall",b(O=>{O.add(It(),nt.w,{p:[0,1.8,-.7],s:[4,3.6,1]});for(let V=0;V<4;V++)ss(O,-1.35+V*.9,3.6,-.5,0,nt.m,.6);for(let V of[-.36,.36])O.add(ct(.09,.09,6),"#b9824a",{p:[V+.1,1.7,.5],r:[-.22,0,0],s:[1,4,1]});for(let V=0;V<7;V++)O.add(ct(.06,.06,6),"#d09a5a",{p:[.1,.3+V*.5,.82-V*.11],r:[0,0,Tt/2],s:[1,.74,1]});jn(O,{...Ss,m:new Xt().makeTranslation(.1,.7,1.2).multiply(new Xt().makeRotationY(2.6))})},rt),.55,.2),Mt("b_night",b(O=>{tf(O)},rt),.35,.05),Mt("b_ele",O=>{O.add(rf().mesh(rt))},.6,.18),Mt("b_ride",O=>{O.add(Uh(1).mesh(rt))},.75,.15),Mt("b_dig",O=>{O.add(Qd().mesh(rt))},.45,.1),Mt("arch",O=>{O.add(sf().mesh(rt))},.4,.08),Mt("cart",O=>{O.add(nf().mesh(rt))},.6,.35),Mt("foe",b(O=>{jn(O,Ss),O.add(ct(1,1,24),"#1b4691",{p:[0,.6,-.6],s:[.01,.01,.01]})},rt),.35,.06);for(let O in j){let V=De(j[O].pal,O=="sea");Mt("fort_"+O,$=>{let Q=new At(.2);Q.add(ct(.62,1,11),V.lay[0],{p:[0,-1.7,0],s:[4.6,3.4,3.4],ao:.4}),O=="sea"?Q.add(ct(1,1,30),"#1f5a68",{p:[0,-3.1,0],s:[6,.5,4.6]}):Q.add(ct(1,1,30),"#a8845a",{p:[0,-3.3,0],s:[6,.3,4.6]}),$.add(Q.mesh(l));let Ee=new At(.3);for(let fe of[-2.3,2.3])Xs(Ee,fe,0,1,.6,1.9,V);Ee.add(It(),V.w,{p:[0,.5,1.1],s:[4.4,1,.5]});for(let fe=0;fe<3;fe++)Ee.add(It(),fe%2?V.f1:V.f2,{p:[0,.8+fe*1.3,-.4],s:[3.4-fe*.8,1.3,2.2-fe*.4]}),Ee.add(It(),V.tr,{p:[0,1.45+fe*1.3,-.4],s:[3.7-fe*.8,.14,2.5-fe*.4]});Ee.add(Va(),V.dm,{flat:1,p:[0,4.1,-.4],s:.8});for(let fe of[-1.2,1.2])af(Ee,fe,1.5,.4,.6,V);$.add(Ee.mesh(wt))},.5,.3)}return Je.dispose(),(k=Je.forceContextLoss)==null||k.call(Je),Se}let fi=(j,ye,Je=1)=>(Wt.set(Ct(j),Je,dt(ye)).project(n),[(Wt.x+1)/2*te,(1-Wt.y)/2*Me]),rs=new ti(new q(0,1,0),-.6);return{view:$e,render:Cn,project:Ys,unproject:bs,fproject:fi,funproject:(j,ye)=>{Wi.set(j/te*2-1,1-ye/Me*2),mn.setFromCamera(Wi,n);let Je=mn.ray.intersectPlane(rs,Wt);return Je?[(Je.x-Ne)*5,-Je.z*5]:[0,0]},quality:j=>{le=j=="low"?1:Math.min(2,devicePixelRatio||1),be=""},pictures:wn,renderer:e,scene:t,camera:n}}var O_=i=>{let e=[0];for(let t=1;t<i.length;t++)e.push(e[t-1]+Math.hypot(i[t][0]-i[t-1][0],i[t][1]-i[t-1][1]));return{pts:i,d:e,len:e[e.length-1]}},Wa=(i,e)=>{e=Math.max(0,Math.min(i.len,e));let t=1;for(;t<i.d.length-1&&e>i.d[t];)t++;let n=i.pts[t-1],s=i.pts[t],r=(e-i.d[t-1])/(i.d[t]-i.d[t-1]||1);return{x:n[0]+(s[0]-n[0])*r,y:n[1]+(s[1]-n[1])*r,seg:t,dir:s[0]<n[0]?-1:1}},Oh=[[400,430],[256,407],[356,382],[254,354],[330,326],[256,298],[298,276],[276,252]],uf=20,qs=110,B_=i=>Math.min(14,11+i),df=["ele","spy","storm"];function ff({level:i=1,archers:e=0,R:t=Math.random,on:n={},boss:s=0,m:r={hp:100,mx:100,dmg:1,wide:1,reload:1,trample:1}}={}){let a=O_([[445,431],...Oh]),o=(P,...R)=>{var z;return(z=n[P])==null?void 0:z.call(n,...R)},h=1+Math.min(i-1,5)*.65+Math.max(0,i-6)*.08,l=B_(i),c={phase:"gate",fort:"hill",wave:7,level:i,lv:{wallW:1,wallE:1,balW:0,balE:0,spike:0,zig:3,tank:0,ct:0,hwaW:0,hwaE:1},hp:r.hp,mx:r.mx,boss:s,need:l,water:30,tide:0,tt:0,units:[],vol:[],arrows:[],p:a,t:0,door:1,shutAt:null,saved:0,lost:0,stock:2,storm:0,msg:null,over:null,perfect:0,shots:0,freed:0,kills:0,archers:e,gateHit:0},u=(P,R="#fff")=>{c.msg={t:P,c:R,life:2.3}},d=(P,R)=>{let z=Object.assign({k:P,d:0,wait:0,hit:0,ph:t()*9,z:(t()-.5)*.7,id:c.units.length},R);return z.max=z.hp,c.units.push(z),z},f=0,g=(P=0,R=0,z=!1)=>{let F=z?3:f++%3;d("v",{vk:F,sp:F==3?21:26+t()*2.5,d:P,wait:R,hp:1,duck:0,safe:0})},v=(P=0,R=0,z=35)=>d("g",{sp:z+Math.min(6,h*.6)+t()*5,d:P,wait:R,hp:7.5+Math.min(9,h*.9)}),p=(P=0)=>d("e",{sp:17+Math.min(3,h*.3),wait:P,hp:70+Math.min(50,h*7)}),_=(P=0)=>d("y",{sp:24,wait:P,hp:6}),S=Math.min(8,3+Math.floor(h*.6));[205,232,262,325].forEach(P=>g(P)),v(110),v(86);let A=[],x=P=>A.push([P,()=>{for(let R=0;R<3;R++)g(0,R*.75);for(let R=0;R<S;R++)v(0,2.6+R*(R%2?.5:.75))}]);[4,12,20,38].forEach(x);let I=df.slice(),C=i==1?["rush"]:i<5?[df[i-2]]:[I.splice(t()*3|0,1)[0],I.splice(t()*2|0,1)[0]];c.twist=C,C.forEach((P,R)=>A.push([28+R*5,()=>{if(P=="rush"){u("They are coming faster!","#ffd54a");for(let z=0;z<4;z++)v(0,z*.6,46)}if(P=="ele"&&(u("Elephant! Turn it back!","#ffd54a"),o("sfx","ele"),p()),P=="spy"){u("Spies! Look for blue turbans","#9fd4ff");for(let z=0;z<Math.min(5,2+i/3|0);z++)_(z*2.6+1)}P=="storm"&&(u("Dust storm!","#ffd9a0"),c.stormT=17)}])),A.push([48,()=>{u("The last families are running!","#ffe27a"),o("sfx","horn");for(let P=0;P<3;P++)g(0,P*.7);g(0,0,!0)}]),s&&A.push([40,()=>{u("The general himself!","#ff8a6a"),o("sfx","ele");let P=p();P.hp=P.max=95+h*8,P.sp=19,P.boss=1}]),A.push([50.6,()=>{u("The whole army is behind them!","#ff8a6a");for(let P=0;P<14+Math.min(16,h*2);P++)v(0,P*.38);i>3&&p(2)}]),A.sort((P,R)=>P[0]-R[0]);let M=1,T=P=>Wa(a,P.d),B=P=>!P.gone&&P.wait<=0;c.pos=T,c.live=B,c.volley=(P,R,z,F)=>{if(c.stock<1||c.over||c.shutAt!=null)return!1;let he=Math.hypot(z-P,F-R);if(he<34){let K=(P+z)/2,re=(R+F)/2,de=he>6?17/he:0,Ke=de?(z-P)*de:17,Pe=de?(F-R)*de:0;P=K-Ke,z=K+Ke,R=re-Pe,F=re+Pe}else he>qs&&(z=P+(z-P)*qs/he,F=R+(F-R)*qs/he);c.stock--,c.shots++;for(let K=0;K<100;K++){let re=(K+t())/100;c.vol.push({x0:246+(t()-.5)*12,y0:190+(t()-.5)*6,tx:P+(z-P)*re+(t()+t()-1)*8,ty:R+(F-R)*re+(t()+t()-1)*8,t:-t()*.22,h:34+t()*26})}return o("sfx","horn2"),!0},c.shut=()=>{if(c.shutAt!=null||c.over)return!1;c.shutAt=c.t,o("sfx","creak");let P=c.units.filter(z=>B(z)&&z.k!="v"&&!z.flee&&!z.carry).map(z=>a.len-z.d),R=Math.min(...P,999);return c.near=R,!0};let D=P=>{let R=T(P);if(P.k=="e"){P.flee=1,P.hp=0,o("pop","Turned back!",R.x,R.y-40,"#fff"),o("sfx","ele");return}if(P.gone=1,c.kills++,o("die",R.x,R.y,P.k),P.carry){let z=P.carry;z.cap=null,z.safe=1.6,z.duck=0,c.freed++,o("pop","Freed!",R.x,R.y-20,"#b6ff9a"),o("sfx","save")}},X=(P,R)=>{P.flee||P.gone||(P.hp-=R,P.hit=.14,P.hp<=0&&D(P))};c.step=P=>{for(c.over&&(c.overT=(c.overT||0)+P),c.t+=P,c.msg&&(c.msg.life-=P)<=0&&(c.msg=null);A.length&&c.t>=A[0][0]&&c.shutAt==null;)A.shift()[1]();c.stormT=Math.max(0,(c.stormT||0)-P),c.storm+=((c.stormT>0?1:0)-c.storm)*Math.min(1,P*1.5),c.stock=Math.min(2,c.stock+P/(3+Math.min(.8,h*.1))*r.reload),c.gateHit=Math.max(0,c.gateHit-P*4),c.shutAt!=null&&c.door>0&&(c.door=Math.max(0,c.door-P/.75),c.door||o("slam"));let R=c.door>.3,z=c.units.filter(F=>F.k=="v"&&B(F)&&!F.cap);for(let F of c.units){if(F.gone)continue;if(F.wait>0){c.shutAt==null&&(F.wait-=P);continue}if(F.hit-=P,F.k=="v"){if(F.safe-=P,F.cap){F.d=Math.max(0,F.cap.d+5);continue}if(F.duck>0){F.duck-=P;continue}F.d+=F.sp*P,F.d>=a.len&&(R?(F.gone=1,F.home=1,c.saved++,o("save",c.saved),c.saved==uf&&c.shutAt==null&&u("All home! Shut the gate!","#b6ff9a")):F.d=a.len-2);continue}if(F.flee){F.d-=P*62;let K=F.d;for(let re of c.units)re.k=="g"&&B(re)&&Math.abs(re.d-K)<13*r.trample&&D(re);F.d<=0&&(F.gone=1);continue}if(F.carry){F.d-=P*20,F.d<=0&&(F.gone=1,F.carry.gone=1,c.lost++,o("lost"));continue}if(F.k=="g"&&c.shutAt==null){let K=z.find(re=>!re.cap&&!re.gone&&re.safe<=0&&Math.abs(re.d-F.d)<7);if(K&&F.d<a.len-26){F.carry=K,K.cap=F;let re=T(F);o("pop","Caught!",re.x,re.y-20,"#ff6a4a"),o("sfx","caught");continue}}F.d+=F.sp*P;let he=a.len-(F.k=="e"?16:0);if(F.d>=he)if(R){F.gone=1;let K=F.k=="e"?55:F.k=="y"?22:13;c.hp=Math.max(0,c.hp-K),o("inside",K,F.k)}else F.d=he-(F.k=="e"?0:F.id%5*4),F.bash=(F.bash??t()*.6)-P,F.bash<=0&&(F.bash=1.1,c.gateHit=1,o("bash",F.k))}for(let F of c.vol){if(F.t+=P/.42,F.t<1)continue;F.dead=1;let he=null,K=9*r.wide;for(let re of c.units){if(!B(re)||re.flee)continue;let de=T(re),Ke=re.k=="e",Pe=Math.hypot(de.x-F.tx,(de.y-(Ke?16:7)-F.ty)*(Ke?.5:.8))*(Ke?.5:1);if(re.k=="v"){Pe<7&&!re.cap&&re.duck<=0&&re.safe<=0&&(re.duck=.9,re.safe=2);continue}Pe<K&&(K=Pe,he=re)}he&&X(he,r.dmg)}if(c.vol=c.vol.filter(F=>!F.dead),M-=P*c.archers,M<=0&&c.archers){let F=null;for(let he of c.units)he.k!="v"&&B(he)&&!he.flee&&(!F||he.d>F.d)&&(F=he);F&&F.d>a.len-330?(M=2.6,c.arrows.push({x0:264,y0:190,x:264,y:190,u:F,t:0})):M=.3}for(let F of c.arrows){F.t+=P*2.6;let he=T(F.u);F.px=F.x,F.py=F.y,F.x=F.x0+(he.x-F.x0)*F.t,F.y=F.y0+(he.y-9-F.y0)*F.t-Math.sin(Math.min(1,F.t)*Math.PI)*16,F.t>=1&&(F.dead=1,F.u.gone||X(F.u,2*r.dmg))}c.arrows=c.arrows.filter(F=>!F.dead),c.over||(c.hp<=0?J("fell"):c.shutAt!=null&&!c.door&&c.t-c.shutAt>2.6&&J(c.saved>=l?"won":"few"))};let J=P=>{c.over=P,c.won=P=="won",c.perfect=c.won&&c.near<75&&c.hp==c.hpShut,c.stars=c.won?c.saved>=uf-1?3:c.saved>=17?2:1:0,c.score=c.won?c.saved*20+c.stars*60+c.kills*4+i*40+(c.perfect?80:0):0,o("end",P)},ie=c.shut;return c.shut=()=>(c.hpShut=c.hp,ie()),c.outside=()=>c.units.filter(P=>P.k=="v"&&!P.gone).length,c}var Bh=Math.PI*2,Si=(i,e,t)=>Math.max(e,Math.min(t,i)),Mi=(i,e,t)=>i+(e-i)*t,zr={gate:{n:"Close the gate",d:"Bring the villagers home, then shut the gate in time."},wall:{n:"Wall attack",d:"Rain arrows on the climbers and push the ladders down."},night:{n:"Night attack",d:"Move the light. Your archers shoot only what you light."},ele:{n:"Elephant charge",d:"Roll burning carts and blow them up at the right moment."},ride:{n:"Ride out",d:"Lead your riders with a finger, burn the camps, come home."},dig:{n:"Tunnel hunt",d:"Listen inside the hill and strike the hidden diggers."}},pf=i=>{let e=[0];for(let t=1;t<i.length;t++)e.push(e[t-1]+Math.hypot(i[t][0]-i[t-1][0],i[t][1]-i[t-1][1]));return{pts:i,d:e,len:e[e.length-1]}},kh=(i,e,t,n)=>{let s=Math.hypot(t-i,n-e);if(s>qs)t=i+(t-i)*qs/s,n=e+(n-e)*qs/s;else if(s<34){let r=(i+t)/2,a=(e+n)/2,o=s>6?17/s:0,h=o?(t-i)*o:17,l=o?(n-e)*o:0;i=r-h,t=r+h,e=a-l,n=a+l}return[i,e,t,n]},k_=i=>1+Math.min(i-1,5)*.65+Math.max(0,i-6)*.08;function Xa(i,{level:e=1,mods:t={},R:n=Math.random,on:s={}}){let r={hp:100,mx:100,dmg:1,wide:1,reload:1,archers:0,riders:0,trample:1,...t},a=(l,...c)=>{var u;return(u=s[l])==null?void 0:u.call(s,...c)},o={type:i,phase:"gate",fort:"hill",wave:7,level:e,lv:{wallW:1,wallE:1,balW:0,balE:0,spike:0,zig:3,tank:0,ct:0,hwaW:0,hwaE:1},hp:r.hp,mx:r.mx,water:30,tide:0,units:[],vol:[],arrows:[],t:0,door:0,stock:2,cap:2,storm:0,stormT:0,msg:null,over:null,shots:0,kills:0,archers:r.archers,m:r,score:0,near:999,ev:[]},h=0;return o.say=(l,c="#fff")=>{o.msg={t:l,c,life:2.3}},o.add=(l,c)=>{let u=Object.assign({k:l,hit:0,ph:n()*9,wait:0,z:1,ry:0,s:1.15,id:h++},c);return u.max=u.hp,o.units.push(u),u},o.live=l=>!l.gone&&l.wait<=0,o.at=(l,c)=>o.ev.push([l,c]),o.hurt=(l,c)=>{l.gone||l.flee||(l.hp-=c,l.hit=.14,l.hp<=0&&(l.gone=1,o.kills++,a("die",l.x,l.y,l.k)))},o.fort_=(l,c,u,d)=>{o.hp=Math.max(0,o.hp-l),a("inside",l,d,c,u)},o.shoot=(l,c,u,d,f=205,g=190,v=.42)=>{if(o.stock<1||o.over)return!1;o.stock--,o.shots++;for(let p=0;p<100;p++){let _=(p+n())/100;o.vol.push({x0:f+(n()-.5)*30,y0:g+(n()-.5)*6,tx:l+(u-l)*_+(n()+n()-1)*8,ty:c+(d-c)*_+(n()+n()-1)*8,t:-n()*.22,h:34+n()*26})}return a("sfx","horn2"),!0},o.pre=l=>{for(o.t+=l,o.over&&(o.overT=(o.overT||0)+l),o.msg&&(o.msg.life-=l)<=0&&(o.msg=null);!o.over&&o.ev.length&&o.t>=o.ev[0][0];)o.ev.shift()[1]();o.stormT=Math.max(0,o.stormT-l),o.storm+=((o.stormT>0?1:0)-o.storm)*Math.min(1,l*1.5)},o.reload=(l,c)=>{o.stock=Math.min(o.cap,o.stock+l/c*r.reload)},o.shots_=(l,c=()=>!0)=>{for(let u of o.vol){if(u.t+=l/.42,u.t<1)continue;u.dead=1;let d=null,f=9*r.wide;for(let g of o.units){if(!o.live(g)||g.flee||!c(g))continue;let v=Math.hypot(g.x-u.tx,(g.y-7-u.ty)*.8);v<f&&(f=v,d=g)}d&&o.hurt(d,r.dmg)}o.vol=o.vol.filter(u=>!u.dead);for(let u of o.arrows)u.t+=l*3,u.px=u.x,u.py=u.y,u.x=u.x0+(u.u.x-u.x0)*u.t,u.y=u.y0+(u.u.y-9-u.y0)*u.t-Math.sin(Math.min(1,u.t)*Math.PI)*12,u.t>=1&&(u.dead=1,u.u.gone||o.hurt(u.u,u.n));o.arrows=o.arrows.filter(u=>!u.dead)},o.arrow=(l,c,u,d)=>o.arrows.push({x0:c,y0:u,x:c,y:u,u:l,t:0,n:d}),o.end=(l,c=0,u="")=>{o.over||(o.over=l,o.won=l=="won",o.stars=o.won?c:0,o.why=u,o.score=o.won?Math.round(o.hp*3+o.stars*100+o.kills*4+e*40):0,a("end",l))},o.byHp=()=>o.hp>=o.mx*.8?3:o.hp>=o.mx*.45?2:1,o.fx=a,o.L=k_(e),o.R=n,o}var z_=(i,e,t)=>{e=e.slice();let n=[];for(;t--&&e.length;)n.push(e.splice(i()*e.length|0,1)[0]);return n},qa=(i,e)=>{let t=i.level<4?1:2;i.twist=z_(i.R,Object.keys(e),t),i.twist.forEach((n,s)=>i.at(24+s*13,e[n]))};function G_(i){let e=Xa("wall",i),t=e.L,n=e.R,s=e.m,r=[146,176,206,236,264],a=430,o=250,h=58;e.ladders=r.map((c,u)=>({x:c,i:u,up:0,on:0,next:[.3,9,2.5,14,20][u],fall:0,sp:0,roof:0})),e.push=1,e.rain=0,qa(e,{rain:()=>{e.say("Rain! Arrows reload slowly","#9fd4ff"),e.rain=13},roof:()=>{e.say("Wooden roof! Push that ladder","#ffd54a");let c=e.ladders[n()*5|0];c.roof=1,c.on||(c.next=0)},all:()=>{e.say("Ladders everywhere!","#ff8a6a");for(let c of e.ladders)c.next=Math.min(c.next,n()*1.5)}}),e.ev.sort((c,u)=>c[0]-u[0]),e.at(44,()=>{e.say("Last attack! Hold the wall!","#ff8a6a"),e.rush=1;for(let c of e.ladders)c.next=Math.min(c.next,n()*2)}),e.ev.sort((c,u)=>c[0]-u[0]),e.pushL=c=>{if(!c||!c.on||c.up<.9||e.push<1||e.over)return!1;e.push=0,c.on=0,c.fall=.001,c.roof=0,c.next=4.5+n()*3-Math.min(1.5,t*.25);let u=0;for(let d of e.units)d.l==c&&e.live(d)&&(d.gone=1,u++,e.kills++,e.fx("die",d.x,d.y,"s"));return e.fx("push",c.x,u),!0},e.tapAt=(c,u)=>{let d=e.ladders.filter(f=>f.on&&Math.abs(f.x-c)<17&&u<340).sort((f,g)=>Math.abs(f.x-c)-Math.abs(g.x-c))[0];return d?e.pushL(d)||"wait":!1};let l=2;return e.step=c=>{e.pre(c),e.rain=Math.max(0,e.rain-c),e.reload(c,(2.15+t*.04)*(e.rain>0?1.7:1)),e.push=Math.min(1,e.push+c/(4.4+t*.08)*s.reload);let u=999;for(let d of e.ladders){if(d.fall){d.fall+=c*1.6,d.fall>1&&(d.fall=0,d.up=0);continue}if(!d.on){d.next-=c,d.next<=0&&e.t<h&&(d.on=1,d.sp=.6);continue}d.up=Math.min(1,d.up+c/1.3),!(d.up<1)&&(d.sp-=c,d.sp<=0&&e.t<h&&(d.sp=(e.rush?2.05:2.95)-Math.min(.85,t*.17)+n()*.9,e.add("s",{l:d,x:d.x,y:a,z:1.75,ry:Math.PI,s:1.2,hp:3.9+t*.55,sp:11.2+Math.min(3.4,t*.6)+n()*2,walk:1})))}for(let d of e.units)e.live(d)&&(d.hit-=c,d.y-=d.sp*c,d.z=Mi(1,1.75,(d.y-o)/180),u=Math.min(u,d.y-o),d.y<=o-8&&(d.gone=1,e.fort_(7,d.x,o-14,"wall")));if(e.near=u,s.archers&&(l-=c*s.archers,l<=0)){let d=e.units.filter(e.live).sort((f,g)=>f.y-g.y)[0];d?(l=2.8,e.arrow(d,205,222,2*s.dmg)):l=.3}e.shots_(c,d=>!d.l.roof),e.over||(e.hp<=0?e.end("fell",0,"Too many climbed over. Push a ladder when it is full, and shoot the men near the top first."):e.t>=h&&!e.units.some(e.live)&&e.end("won",e.byHp(),"Your wall stayed yours."))},e.hud=()=>{var c;return{goal:"Hold "+Math.max(0,Math.ceil(h-e.t))+" s",frac:Si(e.t/h,0,1),btn:e.push<1?"Pushing pole\u2026":"Push a ladder",on:e.push>=1&&e.ladders.some(u=>u.on&&u.up>=.9),now:e.near<60,tip:e.t<9?"Drag across the climbers":e.t<18?"Tap the top of a ladder to push it down":(c=e.twist)!=null&&c.includes("roof")&&e.ladders.some(u=>u.roof)?"The roof stops arrows. Push that ladder":"Wait until a ladder is full, then push"}},e.button=()=>{let c=u=>e.units.filter(d=>d.l==u&&e.live(d)).reduce((d,f)=>d+1+(330-f.y)/90,u.roof*3);return e.pushL(e.ladders.filter(u=>u.on&&u.up>=.9).sort((u,d)=>c(d)-c(u))[0])},e.foc={x:.5,y:10.4,w:17.4,h:24},e.aim="line",e}function V_(i){let e=Xa("night",i),t=e.L,n=e.R,s=e.m,r=58;e.night=1,e.lamp={x:230,y:340,r:35*Math.sqrt(s.wide)},e.want={x:230,y:340},e.out=0,e.flares=[];let a=0,o=.8;qa(e,{out:()=>{e.say("The wind blew out your light!","#9fd4ff"),e.out=4,e.fx("sfx","caught"),e.stock=Math.max(1,e.stock)},fast:()=>{e.say("Shadow runners!","#ffd54a");for(let l=0;l<3+t/2;l++)h(1,l*.9)},both:()=>{e.say("They climb on both sides!","#ff8a6a");for(let l=0;l<4+t/2;l++)h(0,l*.5,l%2)}});function h(l=0,c=0,u=null){let d=u==null?n():u?.88+n()*.12:n()*.12,f=Mi(108,372,d),g=Mi(152,262,Si(d*.8+n()*.2,0,1));e.add("n",{xb:f,xt:g,q:0,x:f,y:430,wait:c,z:1.5,ry:Math.PI,rx:-.15,s:l?1:1.15,hp:l?3:5.2+t*.5,sp:l?21:11.6+Math.min(3.6,t*.62)+n()*2.5,walk:1,fast:l})}return e.at(44,()=>{e.say("Dawn is close. They all come!","#ff8a6a");for(let l=0;l<6+t*1.1;l++)h(0,l*.6)}),e.ev.sort((l,c)=>l[0]-c[0]),e.lit=l=>e.out<=0&&Math.hypot(l.x-e.lamp.x,l.y-9-e.lamp.y)<e.lamp.r?!0:e.flares.some(c=>Math.hypot(l.x-c.x,l.y-9-c.y)<30),e.tapAt=(l,c)=>{if(e.stock<1||e.over)return"wait";e.stock--,e.shots++,e.flares.push({x:l,y:c,t:0}),e.fx("sfx","flare");for(let u of e.units)e.live(u)&&Math.hypot(u.x-l,u.y-9-c)<20&&e.hurt(u,2*s.dmg);return!0},e.step=l=>{e.pre(l),e.reload(l,6),e.out=Math.max(0,e.out-l);let c=Math.min(1,l*14);e.lamp.x+=(e.want.x-e.lamp.x)*c,e.lamp.y+=(e.want.y-e.lamp.y)*c;for(let f of e.flares)f.t+=l;e.flares=e.flares.filter(f=>f.t<4.5),o-=l,o<=0&&e.t<r-7&&(o=2.15-Math.min(.95,t*.19)+n()*.9,h());let u=999,d=[];for(let f of e.units)if(!f.gone){if(f.wait>0){f.wait-=l;continue}f.hit-=l,f.lit=e.lit(f),f.seen=Si((f.seen||0)+(f.lit?l*6:-l*3),0,1),f.lit&&d.push(f),f.q+=f.sp*l*(f.lit?.5:1)/182,f.x=Mi(f.xb,f.xt,f.q)+Math.sin(f.q*14+f.ph)*3,f.y=Mi(430,250,f.q),u=Math.min(u,(1-f.q)*182),f.q>=1&&(f.gone=1,e.fort_(9,f.x,238,"night"))}if(e.near=u,a-=l*(3.6+s.archers*.45),a<=0){let f=d.filter(g=>e.arrows.filter(v=>v.u==g).length<4).sort((g,v)=>v.q-g.q)[0];f?(a=1,e.arrow(f,150+n()*112,232,1.5*s.dmg),e.fx("sfx","arrow")):a=.05}e.shots_(l),e.over||(e.hp<=0?e.end("fell",0,"They reached the wall in the dark. Sweep the light from the top down, and look for eyes."):e.t>=r&&!e.units.some(f=>!f.gone)&&e.end("won",e.byHp(),"The sun rises over your fort."))},e.hud=()=>({goal:"Dawn "+Math.max(0,Math.ceil(r-e.t))+" s",frac:Si(e.t/r,0,1),btn:"Fire arrow",on:e.stock>=1,now:e.out>0,tip:e.t<8?"Drag the light. Look for eyes in the dark":e.t<17?"Tap a dark place: a fire arrow lights it":e.out>0?"No light! Use fire arrows":"Enemies in the light climb slowly"}),e.button=()=>{let l=e.units.filter(c=>e.live(c)&&!c.lit).sort((c,u)=>u.q-c.q)[0];return e.tapAt(l?l.x+(n()-.5)*20:e.lamp.x,l?l.y-9:e.lamp.y)},e.foc={x:4,y:10.4,w:28,h:24},e.aim="lamp",e}function H_(i){let e=Xa("ele",i),t=e.L,n=e.R,s=e.m,r=pf([[445,431],...Oh]),a=56;e.p=r,e.carts=[],e.cartN=2;let o=2,h=(g,v,p=0,_=0)=>e.add("e",{d:0,sp:g,hp:v,wait:p,mad:_,arm:v>3?1:0,z:1.35,s:.86,x:445,y:431}),l=(g,v=0)=>{for(let p=0;p<g;p++)e.add("g",{d:0,sp:30+n()*5,hp:6+t*.6,wait:v+p*.7,z:1.2+n()*.5,s:1.2,x:445,y:431})},c=()=>27+Math.min(9,t*1.5)+n()*4,u=.2;for(;u<a-14;){let g=u;e.at(g,()=>{h(c(),3),n()<.55&&l(1+(t>2?1:0),1.3)}),u+=5-Math.min(2.2,t*.44)+n()*1.2}qa(e,{mad:()=>{e.say("A mad elephant! Very fast!","#ffd54a"),e.fx("sfx","ele"),h(52,3,0,1)},gold:()=>{e.say("Golden armour! Hit it twice","#ffd54a"),e.fx("sfx","ele"),h(24,6)},dust:()=>{e.say("Dust storm!","#ffd9a0"),e.stormT=14}}),e.at(43,()=>{e.say("The whole herd!","#ff8a6a"),e.fx("sfx","ele");for(let g=0;g<3+t*.6;g++)h(c()-1,3,g*2);l(3,1)}),e.ev.sort((g,v)=>g[0]-v[0]);let d=g=>{let v=Wa(r,g.d);g.x=v.x,g.y=v.y,g.dir=v.dir};e.front=g=>e.units.filter(v=>v.k=="e"&&e.live(v)&&!v.flee&&v.d<g.d+6).map(v=>g.d-v.d).sort((v,p)=>v-p)[0]??999;let f=(g,v)=>{g.dead=1;let p=0;e.fx("boomAt",g.x,g.y);for(let _ of e.units){if(!e.live(_)||_.flee)continue;let S=Math.abs(g.d-_.d);if(_.k=="g"){S<44*s.wide&&e.hurt(_,99);continue}let A=v?1:S<27*s.wide?3:S<58?2:0;A&&(p=Math.max(p,A),_.hp-=A,_.hit=.2,_.hp<=0?(_.flee=1,e.kills++,e.fx("pop","Turned back!",_.x,_.y-40,"#fff"),e.fx("sfx","ele")):_.stun=.7)}p==3?(e.perfects=(e.perfects||0)+1,e.fx("pop","Perfect!",g.x,g.y-26,"#ffe27a")):v?e.fx("pop","Too late!",g.x,g.y-26,"#ff8a6a"):p||e.fx("pop","Too early!",g.x,g.y-26,"#9fd4ff")};return e.button=()=>{if(e.over)return!1;let g=e.carts[0];return g?(f(g,!1),!0):e.cartN<1?!1:(e.cartN--,e.carts.push({d:r.len-8,x:276,y:252}),e.fx("sfx","creak"),!0)},e.tapAt=()=>e.button()||"wait",e.step=g=>{e.pre(g),e.reload(g,3.4),e.cartN=Math.min(2,e.cartN+g/(4.1+t*.06)*s.reload);let v=999;for(let p of e.carts){p.d-=g*118;let _=Wa(r,p.d);p.x=_.x,p.y=_.y,p.dir=_.dir,p.gap=e.front(p),p.gap<7?f(p,!0):p.d<=6&&(p.dead=1)}e.carts=e.carts.filter(p=>!p.dead);for(let p of e.units)if(!p.gone){if(p.wait>0){p.wait-=g;continue}if(p.hit-=g,p.flee){p.d-=g*70,d(p);for(let _ of e.units)_.k=="g"&&e.live(_)&&Math.abs(_.d-p.d)<15*s.trample&&e.hurt(_,99);if(s.trample>1)for(let _ of e.units)_!=p&&_.k=="e"&&e.live(_)&&!_.flee&&Math.abs(_.d-p.d)<12&&!_.bump&&(_.bump=1,_.hp-=1,_.hp<=0&&(_.flee=1));p.d<=0&&(p.gone=1);continue}if(p.stun>0){p.stun-=g;continue}p.d+=p.sp*g,d(p),v=Math.min(v,r.len-p.d),p.d>=r.len-(p.k=="e"?14:2)&&(p.gone=1,e.fort_(p.k=="e"?24:6,264,232,p.k=="e"?"e":"g"))}if(e.near=v,s.archers&&(o-=g*s.archers,o<=0)){let p=e.units.filter(_=>_.k=="g"&&e.live(_)&&_.d>r.len-330)[0];p?(o=2.6,e.arrow(p,264,190,2.4*s.dmg)):o=.3}e.shots_(g,p=>p.k=="g"),e.over||(e.hp<=0?e.end("fell",0,"The gate broke. Blow up the cart just before it touches the elephant, when the ring is green."):!e.ev.length&&!e.units.some(p=>!p.gone)&&e.end("won",e.byHp(),"The herd ran back through its own army."))},e.hud=()=>{let g=e.carts[0],v=e.units.filter(p=>p.k=="e"&&!p.gone&&!p.flee).length;return{goal:"Turned "+e.units.filter(p=>p.k=="e"&&p.flee).length,frac:Si(e.t/a,0,1),btn:g?"Blow it up!":e.cartN<1?"Loading a cart\u2026":"Roll a cart",on:!!g||e.cartN>=1,now:!!g&&g.gap<30*s.wide,tip:e.t<9?"Roll a burning cart down the road":e.t<20?"Blow it up when the ring turns green":v?"Drag arrows on the soldiers. Elephants ignore them":"More are coming"}},e.foc={x:12,y:9.7,w:18.2,h:24},e.aim="line",e}function W_(i){let e=Xa("ride",i),t=e.L,n=e.R,s=e.m;e.ride=1,e.n0=10+s.riders,e.need=Math.min(6,3+Math.floor(t*.7)),e.shutT=58;let r=Math.min(8,e.need+2);e.camps=[],e.lead={x:0,y:6,a:Math.PI/2},e.want=null,e.trail=[],e.riders=e.n0,e.burnt=0,e.cool=0;let a=0;for(;e.camps.length<r&&a++<400;){let l=-41+n()*82,c=56+n()*90;e.camps.every(u=>Math.hypot(u.x-l,u.y-c)>27)&&e.camps.push({x:l,y:c,f:0,a:n()*6})}let o=(l,c,u,d=0,f=3)=>{let g={x:l,y:c,sp:u,horse:d,home:[l,c],a:n()*Bh,r:13+n()*8,men:[]};for(let v=0;v<f;v++)g.men.push(e.add(d?"h":"s",{x:l,y:c,z:0,s:d?1:1.1,hp:1,pat:g,ox:(v%3-1)*6+(v>2?3:0),oy:(v/3|0)*-6,walk:1}));return g};e.pats=e.camps.slice(0,Math.min(r,2+Math.round(t*.75))).map(l=>o(l.x+(n()<.5?-17:17),l.y-8,12.5+Math.min(4,t*.7))),e.pats.push(o(0,46,11.5+t*.5)),qa(e,{dust:()=>{e.say("Dust storm!","#ffd9a0"),e.stormT=12},horse:()=>{e.say("Enemy riders behind you!","#ff8a6a"),e.fx("sfx","horn"),e.pats.push(o(n()<.5?-48:48,40+n()*60,20+Math.min(3,t*.5),1,2+(t>3?1:0)))},guard:()=>{e.say("They guard the last camps","#ffd54a");for(let l of e.camps)l.f||e.pats.push(o(l.x,l.y-14,12+t*.5,0,2))}}),e.ev=e.ev.map(([l,c])=>[l*.62,c]),e.at(36,()=>{e.say("The gate shuts in 20 seconds!","#ff8a6a"),e.fx("sfx","horn")}),e.ev.sort((l,c)=>l[0]-c[0]),e.pos=l=>{let c=l*6.2,u=e.trail;for(let f=u.length-1;f>0;f--){let g=u[f],v=u[f-1],p=Math.hypot(g.x-v.x,g.y-v.y);if(c<=p){let _=p?c/p:0;return{x:Mi(g.x,v.x,_),y:Mi(g.y,v.y,_),a:Math.atan2(g.y-v.y,g.x-v.x)}}c-=p}let d=u[0]||e.lead;return{x:d.x,y:d.y-c,a:Math.PI/2}};let h=()=>{let l=e.riders;e.end("won",e.burnt==r&&l>=e.n0*.7?3:e.burnt>e.need||l>=e.n0*.6?2:1,e.burnt+" camps burnt and "+l+" of "+e.n0+" riders came home.")};return e.step=l=>{if(e.pre(l),e.cool-=l,e.over)return;let c=e.lead,u=e.want;if(u){let v=Math.hypot(u.x-c.x,u.y-c.y);if(v>2.5){let _=Math.atan2(u.y-c.y,u.x-c.x)-c.a;for(;_>Math.PI;)_-=Bh;for(;_<-Math.PI;)_+=Bh;c.a+=Si(_,-l*7,l*7);let S=Math.min(25,v*2.4+6);c.x=Si(c.x+Math.cos(c.a)*S*l,-49,49),c.y=Si(c.y+Math.sin(c.a)*S*l,2,168),e.moving=1}else e.moving=0}else e.moving=0;let d=e.trail[e.trail.length-1];!d||Math.hypot(d.x-c.x,d.y-c.y)>1.6?e.trail.push({x:c.x,y:c.y}):(d.x=c.x,d.y=c.y),e.trail.length>140&&e.trail.shift();for(let v of e.camps){if(v.f){v.f+=l;continue}Math.hypot(v.x-c.x,v.y-c.y)<11*Math.sqrt(s.wide)&&(v.f=.01,e.burnt++,e.fx("burn",v.x,v.y,e.burnt),e.burnt==e.need&&e.say("Enough! Go home, or burn more?","#b6ff9a"))}let f=[];for(let v=0;v<e.riders;v++)f.push(v?e.pos(v):c);let g=999;for(let v of e.pats){if(!v.men.some(e.live))continue;let p=null,_=1e9;for(let C of f){let M=Math.hypot(C.x-v.x,C.y-v.y);M<_&&(_=M,p=C)}v.hot=_<(v.horse?200:33);let S,A,x=v.sp;v.hot?(S=p.x,A=p.y,g=Math.min(g,_)):(v.a+=l*.7,S=v.home[0]+Math.cos(v.a)*v.r,A=v.home[1]+Math.sin(v.a)*v.r,x*=.6);let I=Math.hypot(S-v.x,A-v.y)||1;I>1&&(v.x+=(S-v.x)/I*x*l,v.y+=(A-v.y)/I*x*l,v.dir=Math.atan2(A-v.y,S-v.x));for(let C of v.men){if(!e.live(C))continue;let M=Math.cos((v.dir||0)-Math.PI/2),T=Math.sin((v.dir||0)-Math.PI/2);C.x+=(v.x+C.ox*M-C.oy*T-C.x)*Math.min(1,l*6),C.y=Si(C.y+(v.y+C.ox*T+C.oy*M-C.y)*Math.min(1,l*6),12,168),C.dir=v.dir;for(let B of f)if(e.cool<=0&&c.y>9&&Math.hypot(B.x-C.x,B.y-C.y)<5){C.gone=1,e.kills++,e.riders--,e.cool=.45,e.fx("lostR",B.x,B.y,e.riders);break}}}e.near=g*3,e.riders<=0?e.end("few",0,"All riders were lost. Go around the soldiers, not through them."):c.y<8&&Math.abs(c.x)<14&&e.burnt>=e.need&&e.t>3?h():e.t>=e.shutT&&e.end("few",0,e.burnt<e.need?"You burnt "+e.burnt+" camps and needed "+e.need+". Take a shorter way.":"The gate shut while your riders were still outside.")},e.hud=()=>({goal:"Camps "+e.burnt+"/"+e.need,frac:e.burnt/r,need:e.need/r,btn:null,big:Math.max(0,Math.ceil(e.shutT-e.t)),riders:e.riders,tip:e.t<6?"Put your finger down and lead the riders":e.burnt>=e.need?"Ride back into the gate, or burn more":"Touch a camp to burn it. Stay away from soldiers"}),e.button=()=>!1,e.foc={x:0,y:0,w:1,h:1,ride:1},e.aim="ride",e}function X_(i){let e=Xa("dig",i),t=e.L,n=e.R,s=e.m,r=56;e.dig=1,e.cap=3,e.stock=3,e.lens={x:205,y:360,r:30*Math.sqrt(s.wide),on:0},e.want={x:205,y:360},e.rings=[],e.holes=[],e.quiet=0;let a=1,o=0,h=(l=0,c=0)=>{let u=n()<.5,d=432+n()*-10,f=u?100:392,g=[[u?Mi(120,190,n()):Mi(230,340,n()),Mi(425,370,n())],[Mi(150,270,n()),Mi(370,300,n())]],v=pf([[f,d],...g,[205+(n()-.5)*50,258]]);e.add("t",{p:v,d:0,wait:c,x:f,y:d,z:1.25,s:1.05,hp:1,sp:(l?17:9.4+Math.min(4.6,t*.8))+n()*2,ring:n()*1.5,seen:0,walk:1})};return qa(e,{rats:()=>{e.say("Rats! Small rings are not men","#ffd54a"),e.rats=16},quiet:()=>{e.say("They work quietly now. Listen!","#9fd4ff"),e.quiet=12},fast:()=>{e.say("Fast diggers!","#ff8a6a");for(let l=0;l<2+t*.4;l++)h(1,l*1.8)}}),e.at(43,()=>{e.say("They dig from every side!","#ff8a6a");for(let l=0;l<3+t*.55;l++)h(0,l*.9)}),e.ev.sort((l,c)=>l[0]-c[0]),e.tapAt=(l,c)=>{if(e.over)return!1;if(e.stock<1)return"wait";if(c<262||c>445)return!1;e.stock--,e.shots++;let u=null,d=27*Math.sqrt(s.wide);for(let f of e.units)if(e.live(f)){let g=Math.hypot(f.x-l,f.y-6-c);g<d&&(d=g,u=f)}if(e.holes.push({x:l,y:c,t:0,ok:!!u}),e.holes.length>14&&e.holes.shift(),u){for(let f of e.units)(f==u||e.live(f)&&Math.hypot(f.x-l,f.y-6-c)<17)&&(f.gone=1,e.kills++);e.fx("found",u.x,u.y)}else e.fort_(4,l,c,"empty");return!0},e.button=()=>e.tapAt(e.lens.x,e.lens.y),e.step=l=>{e.pre(l),e.reload(l,3.1+t*.08),e.quiet=Math.max(0,e.quiet-l),e.rats=Math.max(0,(e.rats||0)-l);let c=Math.min(1,l*16);e.lens.x+=(e.want.x-e.lens.x)*c,e.lens.y+=(e.want.y-e.lens.y)*c,a-=l,a<=0&&e.t<r-15&&(a=4.1-Math.min(2,t*.4)+n(),h()),e.rats>0&&n()<l*1.1&&e.rings.push({x:120+n()*220,y:300+n()*125,t:0,rat:1});let u=0,d=999;for(let f of e.units){if(f.gone)continue;if(f.wait>0){f.wait-=l;continue}f.d+=f.sp*l;let g=Wa(f.p,f.d);f.x=g.x,f.y=g.y,f.ry=g.dir*1.1;let v=Math.hypot(f.x-e.lens.x,f.y-6-e.lens.y);e.lens.on&&(u=Math.max(u,Si(1-(v-14)/105,0,1))),f.seen=Si((f.seen||0)+(e.lens.on&&v<e.lens.r?l*2.6:-l*1.5),0,1),f.ring-=l,f.ring<=0&&(f.ring=2.5+n()*.8,e.quiet||(e.rings.push({x:f.x+(n()-.5)*20,y:f.y-6+(n()-.5)*16,t:0}),e.fx("sfx","dig"))),d=Math.min(d,f.p.len-f.d),f.d>=f.p.len&&(f.gone=1,e.fort_(20,f.x,262,"dig"))}e.hot=u,e.near=d*1.6;for(let f of e.rings)f.t+=l/1.15;e.rings=e.rings.filter(f=>f.t<1);for(let f of e.holes)f.t+=l;e.lens.on&&u>.05&&(o-=l*(1.2+u*u*11),o<=0&&(o=1,e.fx("beep",u))),e.over||(e.hp<=0?e.end("fell",0,"They came up inside the fort. Drag to listen: the sound gets faster when you are close."):e.t>=r-13&&!e.ev.length&&!e.units.some(f=>!f.gone)&&e.end("won",e.byHp(),"No digger came out alive. The hill is silent."))},e.hud=()=>({goal:"Found "+e.kills,frac:Si(e.t/r,0,1),btn:"Strike here",on:e.stock>=1,now:e.hot>.93,tip:e.t<8?"Rings show where someone digs":e.t<18?"Drag to listen. Faster sound means closer":e.quiet>0?"No rings now. Drag and listen":"Tap to strike. A wrong hole hurts your fort"}),e.foc={x:.8,y:9.8,w:20,h:24},e.aim="lens",e}var q_={wall:G_,night:V_,ele:H_,ride:W_,dig:X_};function mf(i,e){if(i!="gate"){let s=q_[i](e);return s.boss=0,s}let t={hp:100,mx:100,dmg:1,wide:1,reload:1,archers:0,trample:1,...e.mods},n=ff({...e,archers:t.archers,m:t});return n.type="gate",n.m=t,n.aim="line",n.foc={x:12,y:9.7,w:18.2,h:24},n.cap=2,n.button=()=>n.shut(),n.hud=()=>{let s=n.outside();return{goal:"Home "+n.saved+"/"+n.need,frac:n.saved/20,need:n.need/20,btn:n.shutAt!=null?"The gate is shut":"Shut the gate",on:n.shutAt==null&&n.t>=4,now:n.saved>=n.need&&n.near2<130||n.saved>=20,tip:n.shutAt!=null?"":n.t<8?"Drag a short line: more arrows hit one enemy":n.t<20?"Hit a soldier who holds a villager to free them":"Still outside: "+Math.max(0,20-n.saved-n.lost)+". Shut it before the enemy gets in"}},n}var ln={app:!1,adReady:()=>!1,showAd:async()=>!1,prices:{},buy:async()=>!1,restore:async()=>[],score(){},award(){},boards(){return!1},awards(){return!1},vib(i){var e;try{(e=navigator.vibrate)==null||e.call(navigator,i)}catch{}},save(){},load:async()=>null,privacy:()=>!1,onBack(){},onPause(){},start:async()=>{},link(i){window.open(i,"_blank","noopener")}};var gf,xf;{let he=function(){let m={};_.forEach(U=>m[U]=0),g.slice(0,R.up.old).forEach(U=>m[U]++);let y=100+10*R.up.hp;return{fort:R.fort,earn:0,tt:0,tide:.12,wave:1,hp:y,mx:y,up:{...R.up},lv:m,main:"W",extra:null,phase:"build",cards:["wall","bal","spike"],used:[],hist:F(),last:F(),units:[],water:30,quote:"So this is the last fort. "+l[R.fort].plan.W,cd:{},am:3,done:!1}},oe=function(){let m=Object.keys(p).filter(Ke),y=[],U=Pe[x.main].filter(E=>m.includes(E));for(U.length&&y.push(U[r()*U.length|0]);y.length<3;){let E=m.filter(Y=>!y.includes(Y));if(!E.length)break;y.push(E[r()*E.length|0])}x.cards=y.sort(()=>r()-.5)},Ue=function(m,y){let U=p[x.cards[m]].s[y];if(!U||x.lv[U]>=3||x.used.length>=2||x.used.some(H=>H.i===m))return!1;x.lv[U]++,x.used.push({i:m,s:U});let[E,Y]=v[y];return te(E+(y=="W"?35:y=="E"?-45:0),Y+35,"#f3c98b",22),ne("place"),un=null,Cn(),!0},Qe=function(){let m=x.used.pop();m&&(x.lv[m.s]--,Cn())},Vt=function(m,y,U){let E=x.wave,Y=Math.min(-20,_t.l-20),H=Math.max(420,_t.r+20),ve=(He,ot,Ze)=>x.units.push(Object.assign({d:0,wait:U+ot*Ze,side:m,pause:0,seg:1,hit:0,ph:r()*9,max:He.hp},He));if(m=="W"){let He=at([[Y,430],[95,430],[138,250],[138,250-ht(x.lv.wallW)]]);for(let ot=0,Ze=Nt("W",y);ot<Ze;ot++)ve({k:"s",hp:2.6+E*.44,sp:30+r()*6,p:He},ot,1.05)}if(m=="E"){let He=S[x.lv.zig],ot=at([[H,430],...He]);for(let Ze=0,kt=Nt("E",y);Ze<kt;Ze++)ve({k:"e",hp:8+E*4.1,sp:33,p:ot,since:0},Ze,4.2)}if(m=="U"){let He=at([[Y,d()?452:430],[d()?30:42,d()?452:430],[62,455],[205,455],[205,285]]);for(let ot=0,Ze=Nt("U",y);ot<Ze;ot++)ve({k:"t",hp:3+E*.95,sp:23,p:He},ot,2.2)}if(m=="Q"){let He=[24,372,56,392,40,8];for(let ot=0,Ze=Nt("Q",y);ot<Ze;ot++){let kt=He[ot],fn=at([[kt<200?Y:H,434],[kt,434]]);ve({k:"c",hp:4.5+E*.7,sp:60,p:fn,stay:22},ot,.6)}}},xe=function(){if(x.used.length<Math.min(2,x.cards.length))return;Te(),x.water=K(),x.phase="fight",x.last=F(),x.am=3,x.units=[],x.cd={},un=null;let m=de();if(x.extra=[],Vt(x.main,1,.3),x.wave>1&&(x.extra=[m],Vt(m,.6,6)),x.wave>=10){let y=de([x.main,m]);x.extra.push(y),Vt(y,.6,12)}t("tip").textContent="Tap the battlefield to fire the cannon",ne("horn"),x.wave>1?x.quote="You guarded one side. I strike your weakest: "+c[m].toLowerCase()+"!":x.quote="Climb! Bring me that fort!",Cn()},De=function(m,y,U,E){x.hp=Math.max(0,x.hp-y),x.last[m]+=y,x.hist[m]+=y,U!=null&&(Me("-"+Math.round(y),U,E,"#d9583a"),D=Math.min(9,D+y*.6))},Ie=function(m,y){m.dead=1,te(y.x,y.y-6,"#d9b37c",8),m.k!="c"?I.push({x:y.x,y:y.y-8,vx:(r()-.5)*60,vy:-90,life:.8,g:260,body:m.k=="t"?"#23456f":"#2c62a8",a:0}):te(y.x,y.y-8,"#6b8fbf",14)},We=function(m,y){m.hp-=y,m.hit=.15;let U=Re(m.p,m.d);m.hp<=0&&!m.dead&&!m.flee&&(m.k=="e"?(m.flee=1,Me("Turned back!",U.x,U.y-34,"#fff"),ne("ele")):Ie(m,U))},Ct=function(m){if(x.phase!="fight")return;let y=x.lv,U=0;d()&&(x.tt+=m,x.tide=.5-.5*Math.cos(x.tt*a/24)),x.am=Math.min(3,x.am+m/3.6*(1+.12*x.up.gun));for(let E of x.units){if(E.dead)continue;if(E.hit-=m,E.wait>0){E.wait-=m;continue}if(E.flee){E.d-=m*75,E.d<=0&&(E.dead=1);continue}if(E.pause>0){E.pause-=m;continue}let Y=Re(E.p,E.d);if(E.k=="s"){let H=E.p.d[2],ve=E.sp;Y.seg==2&&(ve*=d()&&Y.y>Ne()?2.4:.62),Y.seg==3&&(ve*=.5),E.d+=ve*m,E.blind=E.d>H-16,E.d-H>an-8&&!E.sh&&ht(y.wallW)>an&&(E.sh=1,E.pause=2.2*(y.wallW-1),Me("Too short!",Y.x-16,Y.y-12,"#fff")),E.d>=E.p.len&&(De("W",4.5,150,250-ht(y.wallW)-6),E.dead=1,te(146,245-ht(y.wallW),"#c4573a",10),ne("hit"))}if(E.k=="e"){if(d()&&x.tide>.5&&Y.y>395&&Y.x<402){E.wade=1,E.since=0;continue}if(E.wade=0,E.d<E.p.len){Y.seg!=E.seg&&(E.seg=Y.seg,Y.seg>2&&(E.pause=.55,E.since=0));let H=Math.min(1,E.since/130),ve=E.sp*(Y.seg==1?1:.7+H*.9);E.d+=ve*m,E.since+=ve*m*(Y.seg==1?0:1),E.ch=H,H>.8&&r()<.3&&te(Y.x+8,Y.y,"#e9c48f",1)}else E.t=(E.t??0)-m,E.t<=0&&(E.t=1.7,De("E",(3.2+6.5*(E.ch||0))*(1-.17*y.wallE),266,235),E.ch=0,te(276,240,"#c98a52",12),ne("bash"),y.spike&&We(E,4.5*y.spike));E.blind=E.d>E.p.len-14}if(E.k=="t"){let H=Y.seg>2?E.sp*(Y.seg>3?.62:1):E.sp*1.5;if(y.ct&&Y.seg>2&&Math.hypot(Y.x-205,Y.y-425)<75&&(H*=.75,E.hp-=m*(.68*y.ct),E.hit=.05,r()<.12&&te(Y.x,Y.y-6,y.ct>2?"#4aa3dd":"#ffd98f",1),E.hp<=0)){Ie(E,Y),ne("hit");continue}E.d+=H*m,Y.seg>1&&(x.dug=Math.max(x.dug||0,E.d)),E.d>=E.p.len&&(De("U",8,205,270),E.dead=1,te(205,275,"#ff9a3c",26),ne("boom"))}E.k=="c"&&(E.d<E.p.len?E.d+=E.sp*m:(U++,E.stay-=m,E.stay<=0&&(E.dead=1,te(Y.x,Y.y-8,"#d9b37c",8))))}if(U){let E=U*1.05*m;if(x.water-=E,x.water<0){let Y=-x.water;x.water=0,De("Q",Y*.75),r()<m*1.5&&Me("Thirst",200,215,"#9fd4ff")}}for(let E of["W","E"]){let Y=1+y[E=="W"?"wallW":"wallE"],H=E=="W"?147:263,ve=250-ht(y[E=="W"?"wallW":"wallE"])-6,He="a"+E;if(x.cd[He]=(x.cd[He]||0)-m*Y,x.cd[He]<=0){let kt=null,fn=-1;for(let cn of x.units){if(cn.dead||cn.wait>0||cn.blind||cn.flee||cn.side!=E)continue;let Yn=Re(cn.p,cn.d);Math.hypot(Yn.x-H,Yn.y-ve)<245&&cn.d>fn&&(kt=cn,fn=cn.d)}kt?(x.cd[He]=1.25,M.push({x:H+(E=="W"?-3:3),y:ve,x0:H,y0:ve,u:kt,t:0,n:(E=="W"?1.15:1.35)*(1+.15*x.up.bow)}),ne("arrow")):x.cd[He]=0}let ot=y[E=="W"?"balW":"balE"],Ze="b"+E;if(ot&&(x.cd[Ze]=(x.cd[Ze]||0)-m,x.cd[Ze]<=0)){let kt=x.units.filter(fn=>!fn.dead&&fn.wait<=0&&!fn.flee&&fn.side==E&&fn.blind).sort((fn,cn)=>cn.d-fn.d)[0];kt&&(x.cd[Ze]=[0,2.5,1.8,1.25][ot],B.push({x:E=="W"?132:279,y:250-ht(y[E=="W"?"wallW":"wallE"])+14,u:kt,vy:30,n:E=="W"?3.2:3.5}))}}for(let E of["W","E"]){let Y=y["hwa"+E];if(!Y)continue;let H="h"+E;if(x.cd[H]=(x.cd[H]??1.5)-m,x.cd[H]>0)continue;let ve=E=="W"?160:246,He=250-ht(y["wall"+E])-16,ot=[];for(let Ze of x.units){if(Ze.dead||Ze.wait>0||Ze.blind||Ze.flee||Ze.side!=E)continue;let kt=Re(Ze.p,Ze.d+Ze.sp*(Ze.k=="e"?.55:.9));Math.hypot(kt.x-ve,kt.y-He)<270&&ot.push(kt)}if(!ot.length||ot.length<3&&E=="W"&&x.units.some(Ze=>Ze.wait>0&&Ze.side==E)){x.cd[H]=.2;continue}x.cd[H]=[0,8.5,6.5,5][Y],ne("horn2");for(let Ze=0;Ze<100;Ze++){let kt=ot[Ze%ot.length];A.push({x0:ve+(r()-.5)*12,y0:He+(r()-.5)*6,tx:kt.x+(r()+r()-1)*30,ty:kt.y-5+(r()-.5)*8,t:-r()*.35,h:60+r()*45,s:E})}te(ve,He,"#efe7dd",8)}for(let E of A)if(E.t+=m/.85,E.t>=1){E.dead=1;for(let Y of x.units){if(Y.dead||Y.wait>0||Y.flee||Y.blind||Y.side!=E.s)continue;let H=Re(Y.p,Y.d);if(Math.abs(H.x-E.tx)<(Y.k=="e"?17:7)&&Math.abs(H.y-6-E.ty)<(Y.k=="e"?26:15)){We(Y,.2);break}}}A=A.filter(E=>!E.dead);for(let E of M){E.t+=m*2.8;let Y=Re(E.u.p,E.u.d);E.px=E.x,E.py=E.y,E.x=E.x0+(Y.x-E.x0)*E.t,E.y=E.y0+(Y.y-10-E.y0)*E.t-Math.sin(Math.min(1,E.t)*Math.PI)*18,E.t>=1&&(E.dead=1,E.u.dead||We(E.u,E.n))}for(let E of B){E.vy+=420*m,E.y+=E.vy*m;let Y=Re(E.u.p,E.u.d);(E.y>=Y.y-10||E.y>262)&&(E.dead=1,te(E.x,E.y,"#8a7468",6),ne("hit"),E.u.dead||We(E.u,E.n))}for(let E of T)E.t+=m/.38,E.t>=1&&(E.dead=1,dt(E));if(M=M.filter(E=>!E.dead),B=B.filter(E=>!E.dead),T=T.filter(E=>!E.dead),x.hp<=0)return Z(!1);x.units.every(E=>E.dead)&&!T.length&&(x.wave==10?Z(!0):Gt())},dt=function(m){te(m.x,m.y,"#ffb03a",16),te(m.x,m.y,"#6b5046",12),D=Math.min(9,D+3),ne("boom");for(let y of x.units){if(y.dead||y.wait>0||y.flee)continue;let U=Re(y.p,y.d),E=y.k=="e"?U.y-14:U.y-7;Math.hypot(U.x-m.x,E-m.y)<(y.k=="e"?36:29)&&We(y,y.k=="t"&&U.seg>2?1.2:2)}},Ht=function(m,y){return x.phase!="fight"||x.am<1?!1:(x.am--,T.push({x:m,y,t:0}),ne("cannon"),!0)},Gt=function(){x.hp=Math.min(x.mx,x.hp+10),Qt(4+x.wave+(Object.values(x.last).every(Y=>Y<1)?4:0));let m=x.main,y=x.last[m]<2;x.wave++,zt();let U=re(),E=Y=>x.last[Y]*.35+(5-U[Y])*1.1+r()*2.6-(Y==m?3.2:0);x.main=Object.keys(U).map(Y=>[E(Y),Y]).sort((Y,H)=>H[0]-Y[0])[0][1],x.wave==2&&(x.main="E"),x.quote=(y?u().held[m]:u().hurt[m])+" "+(x.wave==10?"Last day. Everything I have. ":"")+u().plan[x.main],x.used=[],x.extra=null,x.units=[],x.dug=0,M=[],B=[],T=[],A=[],x.phase="build",x.water=K(),oe(),ne("win"),zt(),Cn()},Qt=function(m){m*=Be(),x.earn+=m,R.coins+=m,z(),Me("+"+m+" coins",205,150,"#dca84a")},Z=function(m){m&&Qt(40),R.best[x.fort]=Math.max(R.best[x.fort]||0,m?10:x.wave),z(),x.phase="end",x.won=m,x.reached=m?10:x.wave,x.reached>P&&(P=x.reached);try{demoStore.setItem("ak-best",P),demoStore.removeItem("ak-run")}catch{}if(ln.score("endless",x.reached),m&&void 0,ne(m?"win":"lose"),!m){for(let y=0;y<9;y++)te(150+r()*115,170+r()*80,"#c4573a",12);D=10}Cn()},zt=function(){if(x.phase=="build")try{demoStore.setItem("ak-run",JSON.stringify(gn()))}catch{}},Te=function(){var m;if(!ze)try{ze=new(window.AudioContext||webkitAudioContext);let y=ze.createDynamicsCompressor();y.threshold.value=-12,y.ratio.value=5,y.attack.value=.004,y.release.value=.18,y.connect(ze.destination),L=ze.createGain(),L.gain.value=.85,L.connect(y),w=ze.createGain(),w.gain.value=.42,w.connect(y),window.sndReady=Promise.all(["tap",...new Set(Object.values(en).flatMap(U=>U[0])),"battle","drums"].map(Le))}catch{}(m=ze==null?void 0:ze.resume)==null||m.call(ze).catch(()=>{})},ce=function(m,y,U=1){let E=on[m];if(!E)return;let Y=ze.createBufferSource(),H=ze.createGain();Y.buffer=E,Y.playbackRate.value=U,H.gain.value=y,Y.connect(H).connect(L),Y.start()},ne=function(m){let y=en[m];if(!y||!ze||ie||ze.state!="running")return;let U=ze.currentTime;if(U-(yt[m]??-9)<.06)return;yt[m]=U;let[E,Y,H,ve=1,He]=y;if(ce(Array.isArray(E)?E[r()*E.length|0]:E,Y*(.88+r()*.12),ve*(1+(r()*2-1)*H)),He){let ot=w.gain;ot.cancelScheduledValues(U),ot.setTargetAtTime(.12,U,.04),ot.setTargetAtTime(.42,U+He,.5)}},Fe=function(m,y,U){let E=ze.createBufferSource(),Y=ze.createGain();return E.buffer=on[m],E.loop=!0,E.loopStart=.1,E.loopEnd=.1+ke[m],Y.gain.value=0,Y.gain.setTargetAtTime(y,U,m=="battle"?.2:.8),E.connect(Y).connect(w),E.start(U,.2),{n:m,s:E,g:Y}},G=function(m){if(!ze||!w||ze.state!="running")return;let y=ze.currentTime;if(be&&(le=m=="battle"?le:0,Math.abs(le-be.v)>.04&&(be.v=le,be.g.gain.setTargetAtTime(le*1.3,y,.5))),!((ee?ee.n:null)===m||m&&(!on[m]||m=="battle"&&!on.drums))){for(let U of[ee,be])U&&(U.g.gain.cancelScheduledValues(y),U.g.gain.setTargetAtTime(0,y,.25),U.s.stop(y+1.8));ee=be=null,m&&(ee=Fe(m,m=="night"?.75:1,y+.05),m=="battle"&&(be=Fe("drums",le*1.3,y+.05),be.v=le))}},te=function(m,y,U,E){if(h&&(E=Math.min(E,3)),!(I.length>260))for(let Y=0;Y<E;Y++)I.push({x:m+(r()-.5)*10,y:y+(r()-.5)*8,vx:(r()-.5)*90,vy:-r()*70,life:.4+r()*.5,g:90,r:2+r()*4.5,col:U})},Me=function(m,y,U,E){C.push({t:m,x:y,y:U,col:E,life:1.1})},Ut=function(){Ae=Math.min(2,devicePixelRatio||1),we=innerWidth,Xe=innerHeight,n.width=we*Ae,n.height=Xe*Ae},Ot=function(){if(se||!t("home").hidden){_t=!se?i.view(we,Xe,70,Xe*.6,Oe):i.view(we,Xe,64,t("panel").offsetHeight-10,se.foc);return}_t=i.view(we,Xe,58,t("panel").offsetHeight-14)},mn=function(){if(se)return _f();if(!t("home").hidden){i.render({phase:"gate",type:"home",fort:"hill",wave:4,lv:{wallW:1,wallE:1,balW:0,balE:1,spike:0,zig:3,tank:0,ct:0,hwaW:1,hwaE:0},units:[],door:0,archers:Math.min(5,1+R.won),storm:0,tide:0,water:1},Wt()),s.setTransform(Ae,0,0,Ae,0,0),s.clearRect(0,0,we,Xe);return}i.render(x,Wt()),s.setTransform(Ae,0,0,Ae,0,0),s.clearRect(0,0,we,Xe);for(let m of x.units){if(m.dead||m.wait>0||m.flee||m.k!="e"&&m.k!="c"||m.hp>=m.max)continue;let y=Re(m.p,m.d),[U,E]=i.project(y.x,y.y-(m.k=="e"?58:d()?52:46)),Y=36;s.fillStyle="#2c0f18cc",s.beginPath(),s.roundRect(U-Y/2-2,E-2,Y+4,9,2),s.fill(),s.fillStyle=m.k=="e"?"#c0883a":"#ff6a4a",s.beginPath(),s.roundRect(U-Y/2,E,Math.max(4,Y*m.hp/m.max),5,1),s.fill()}s.textAlign="center",s.lineJoin="round";for(let m of C){let[y,U]=i.project(m.x,m.y),E=Math.min(1,(1.1-m.life)*7),Y=(m.t[0]=="-"?24:19)*(1.35-.35*E);s.globalAlpha=Math.min(1,m.life*2.2),s.font="800 "+Y+"px "+o,s.lineWidth=3.5,s.strokeStyle="#120c08",s.strokeText(m.t,y,U),s.fillStyle=m.col,s.fillText(m.t,y,U)}if(x.phase=="fight")for(let m of T){let[y,U]=i.project(m.x,m.y);s.globalAlpha=.8,s.strokeStyle="#fff",s.lineWidth=3,s.beginPath(),s.arc(y,U,30*(1.35-Math.min(1,m.t)*.5),0,a),s.stroke()}s.globalAlpha=1},Cn=function(){let m=x.phase=="build",y=x.phase=="end";if(c=u().sides,t("shopB").textContent=R.coins,t("shopE").textContent=R.coins,t("shopB").setAttribute("aria-label","Treasury, "+R.coins+" coins"),t("shopE").setAttribute("aria-label","Treasury, "+R.coins+" coins"),t("build").hidden=!m,t("fight").hidden=x.phase!="fight",t("end").hidden=!y,t("say").hidden=y,t("sides").hidden=y,t("wave").textContent=x.wave>10?"Endless, wave "+x.wave:"Wave "+x.wave+" of 10",t("sayT").textContent=x.quote+(m&&x.wave==2?" He will also hit your weakest side.":""),Wi(),m){x.water=K(),t("cards").innerHTML=x.cards.map((E,Y)=>{let H=p[E],ve=Math.max(...Object.values(H.s).map(He=>x.lv[He]));return`<button class="card${x.used.some(He=>He.i==Y)||x.used.length>=2?" used":""}${un==Y?" sel":""}" data-i="${Y}"><img alt="" src="${e[E]||""}"><b>${H.n}</b><span class="lv">${[0,1,2].map(He=>`<i class="${He<ve?"y":""}"></i>`).join("")}</span><span>${H.t}</span></button>`}).join("");let U=Math.min(2,x.cards.length)-x.used.length;t("go").disabled=U>0,t("go").textContent=U>0?un!=null?"Choose a place":"Place "+U+(U>1?" parts":" more"):"Start battle",t("undo").disabled=!x.used.length}if(Ys(),t("more").hidden=!(y&&x.won),y){t("eH").textContent=x.won?"The fort still stands":"The fort fell in wave "+x.wave;let U=Object.entries(x.hist).sort((Y,H)=>H[1]-Y[1]),E=Math.max(1,U[0][1]);t("eP").textContent=(x.won?"You out-thought him for ten waves. Keep going to face endless waves. ":"He found your weak side: "+c[Object.entries(x.last).sort((Y,H)=>H[1]-Y[1])[0][0]].toLowerCase()+". ")+"You earned "+x.earn+" coins. Best here: wave "+(R.best[x.fort]||1)+". Damage by side:",t("eR").innerHTML=U.map(([Y,H])=>`<div class="r">${c[Y]}<u><i style="width:${H/E*100}%"></i></u><b>${Math.round(H)}</b></div>`).join("")}zt()},Ys=function(){let m=t("zones");if(un==null||x.phase!="build"){m.innerHTML="";return}let y=p[x.cards[un]];m.innerHTML=Object.keys(y.s).filter(U=>x.lv[y.s[U]]<3).map(U=>`<button data-k="${U}">${c[U]}<br>Level ${x.lv[y.s[U]]+1}</button>`).join(""),bs()},bs=function(){for(let m of t("zones").children){let y=i.project(...v[m.dataset.k]);m.style.left=Math.max(60,Math.min(we-60,y[0]))+"px",m.style.top=y[1]+"px"}},j=function(){ye=t("home").hidden?0:1,t("shH").hidden=t("shP").hidden=ln.shop===!1,t("shP").innerHTML=Object.keys(ws).map(m=>`<div class="upg"><div><b>${ws[m][0]}</b><p>${ws[m][1]}</p></div>${R.own2[m]?"<b>Yours</b>":ln.prices[m]?`<button class="btn" data-p="${m}">${V(ln.prices[m])}</button>`:'<span style="font-size:14px;text-align:right">'+(ln.app?"Not ready":"In the<br>Android app")+"</span>"}</div>`).join(""),t("shC").textContent=R.coins,t("shF").innerHTML=Object.keys(l).map(m=>{let y=l[m],U=R.own.includes(m);return`<div class="fort"><img alt="" src="${e["fort_"+m]||""}"><div><b>${y.n}</b><p>${y.d}${R.best[m]?" Best: wave "+R.best[m]+".":""}</p><button class="btn" data-f="${m}" ${!U&&R.coins<y.cost?"disabled":""}>${U?"New game":"Unlock "+y.cost}</button></div></div>`}).join(""),t("shU").innerHTML=Object.keys(f).map(m=>{let y=f[m],U=R.up[m],E=y.c[U];return`<div class="upg"><div><b>${y.n}</b><s>${[0,1,2].map(Y=>`<i class="${Y<U?"y":""}"></i>`).join("")}</s><p>${y.t}</p></div><button class="btn" data-u="${m}" ${E==null||R.coins<E?"disabled":""}>${E==null?"Full":"Buy "+E}</button></div>`}).join(""),t("shop").hidden=!1},nt=function(m){let y=Math.min(.05,(m-Se)/1e3||0);if(Se=m,X+=y,$e=y,!se&&x.phase=="fight"){let H=0;for(let ve of x.units)!ve.dead&&!ve.flee&&!(ve.wait>0)&&(H=Math.max(H,ve.d/ve.p.len));le=H>.7?1:H>.4?.6:.2}if(pe(),window.noDraw){requestAnimationFrame(nt);return}let U=k.some(H=>!t(H).hidden)||!t("shop").hidden;if(!se&&!U)for(let H=0;H<J;H++)Ct(y);D=Math.max(0,D-y*22),se&&_n(y);for(let H of I)H.life-=y,H.vy+=H.g*y,H.x+=H.vx*y,H.y+=H.vy*y,H.body&&(H.a+=y*9);I=I.filter(H=>H.life>0);for(let H of C)H.life-=y,H.y-=y*22;if(C=C.filter(H=>H.life>0),(!U||!t("home").hidden)&&(Ot(),un!=null&&bs(),mn()),se){Gh(),requestAnimationFrame(nt);return}let E=Math.ceil(x.hp);t("hpB").style.width=E/x.mx*100+"%",t("hpT").textContent="Fort "+E;let Y=Math.round(x.water);if(t("waB").style.width=Y/K()*100+"%",t("waT").textContent="Water "+Y+"/"+K(),x.phase=="fight"&&d()){let H=x.tide>.5?"High tide: elephants wait, boats land higher":"Low tide: elephants can cross";t("tip").textContent!=H&&(t("tip").textContent=H)}x.phase=="fight"&&[...t("am").children].forEach((H,ve)=>H.style.setProperty("--f",Math.max(0,Math.min(1,x.am-ve))*100+"%")),requestAnimationFrame(nt)},lt=function(m,y){t("toast").innerHTML="<b>"+V(m)+"</b>"+(y?"<span>"+V(y)+"</span>":""),t("toast").hidden=!1,clearTimeout(Ge),Ge=setTimeout(()=>t("toast").hidden=!0,2600)},ue=function(m){},bt=function(){I=[],C=[],t("paus").hidden=!0,xt("gate",1,{title:"Free demo",mods:W(null),replay:bt})},sn=function(){let m={step:0,hp:100+10*R.up.hp,mx:100+10*R.up.hp,b:[],used:[],free:1,ad:1,stars:[],coins:0,opts:[],last:""};R.sg=m,ut(),z()},ut=function(){let m=R.sg,y=tt();if(m.step>=4){m.opts=["gate"];return}if(y){m.opts=y[m.step];return}let U=vt.filter(Y=>Y!=m.last&&Y!=m.used[m.used.length-2]),E=[];for(;E.length<2&&U.length;)E.push(U.splice(r()*U.length|0,1)[0]);m.opts=E},Zt=function(){R.sg||sn();let m=R.sg;O("map");let y=m.step>=4,U=m.step==0;t("mH").textContent="Siege "+(R.won+1),t("mD").innerHTML=[0,1,2,3,4].map(E=>`<i class="${E<m.step?"y":E==m.step?"n":""}">${E==4?"\u2605":E+1}</i>`).join(""),t("mF2").style.width=m.hp/m.mx*100+"%",t("mFt").textContent="Fort "+Math.ceil(m.hp)+" of "+m.mx,t("mFace").src=e.foe,t("mSay").innerHTML="<b>"+Bt[R.won%5]+"</b> "+V(y?"Enough! I come myself.":m.say||mt[m.opts[0]]),t("mCap").hidden=!U,U&&(t("mCaps").innerHTML=rt.map((E,Y)=>`<button class="cap ${R.cap==E?"on":""}" data-cap="${E}" ${R.won<Y?"disabled":""}><b>${wt[E].n}</b><span>${R.won<Y?"Win "+Y+(Y>1?" sieges":" siege"):wt[E].t}</span></button>`).join("")),t("mR").innerHTML=(m.opts.length>1?"<h3>Choose your road</h3>":"")+m.opts.map((E,Y)=>{let H=zr[E],ve=m.opts.length>1&&Y==1;return`<button class="mode" data-t="${E}" data-r="${ve?"heal":"coin"}"><img alt="" src="${e[y?"b_ele":Rt[E]]}"><span style="margin:0"><b>${y?"The general\u2019s battle":H.n}</b><span>${y?"Villagers, soldiers and his own war elephant.":H.d}</span><em class="${ve?"g":""}">${y?"+60 coins":ve?"Repair +15":"+15 coins"}</em></span></button>`}).join("")},N=function(){let m=R.sg;O("map"),t("mH").textContent="Choose one",t("mCap").hidden=!0,t("mSay").innerHTML="<b>Your people</b> We held. What should we prepare tonight?",t("mFace").src=e.vill;let y=Object.keys(Kt).filter(E=>(E!="heal"||m.hp<m.mx-15)&&(E!="archer"||m.b.filter(Y=>Y=="archer").length<3)),U=[];if(!m.pick){for(;U.length<3;)U.push(y.splice(r()*y.length|0,1)[0]);m.pick=U,z()}t("mR").innerHTML=m.pick.map(E=>`<button class="mode sm" data-b="${E}"><img alt="" src="${e[Kt[E].i]||""}"><span style="margin:0"><b>${Kt[E].n}</b><span>${Kt[E].t}</span></span></button>`).join("")},W=function(m){let y={hp:m?m.hp:100,mx:m?m.mx:100,dmg:1+.08*R.up.bow,wide:1,reload:1+.05*R.up.gun,archers:0,riders:0,trample:1},U=wt[R.cap].m;for(let E in U)E=="riders"?y.riders+=U[E]:y[E]*=U[E];if(m){for(let E of m.b)E=="dmg"&&(y.dmg*=1.25),E=="wide"&&(y.wide*=1.2),E=="reload"&&(y.reload*=1.2),E=="archer"&&y.archers++,E=="horse"&&(y.riders+=4);y.archers+=m.arch||0,y.archers=Math.min(5,y.archers)}return y},_e=function(){O("free"),t("fL").innerHTML=vt.map(m=>`<button class="mode sm" data-f="${m}"><img alt="" src="${e[Rt[m]]}"><span style="margin:0"><b>${zr[m].n}</b><span>${R.st["w_"+m]?"Won "+R.st["w_"+m]+" times. Next: level "+(1+Math.min(11,R.st["l_"+m]||0)):zr[m].d}</span></span></button>`).join("")},Ye=function(){O("aw"),t("aL").innerHTML=Object.keys(Mt).map(m=>`<div class="aw ${R.ach[m]?"y":""}"><i>${R.ach[m]?"\u2605":""}</i><div><b>${Mt[m][0]}</b><span>${Mt[m][1]}</span></div></div>`).join(""),t("aG").hidden=!ln.app||ln.games===!1},gt=function(){O("setg"),t("sS").textContent=ie?"Off":"On",t("sV").textContent=R.set.vib?"On":"Off",t("sQ").textContent=R.set.low?"Faster":"Best";for(let m of["sR","sP"])t(m).hidden=!ln.app},xt=function(m,y,U){Te(),$=U,I=[],C=[],Q=null,Ee=1,me=0,it=null,t("gT").textContent="",t("shop").hidden=!0,O(null),se=mf(m,{level:y,boss:U.boss?1:0,mods:U.mods||W(null),R:U.R||Math.random,on:{sfx:ne,pop:Me,die:(Y,H,ve)=>{te(Y,H-6,"#d9b37c",7),I.push({x:Y,y:H-8,vx:(r()-.5)*90,vy:-90,life:.8,g:260,body:ve=="t"?"#23456f":"#2c62a8",a:0}),ne("hit")},save:Y=>{Me("Home!",262,236,"#d8d29a"),ne("save"),Y==se.need&&(se.msg={t:"Enough saved! Now you choose",c:"#d8d29a",life:2.4})},lost:()=>Me("Taken",392,418,"#d98068"),inside:(Y,H,ve=262,He=226)=>{Me("-"+Y,ve,He,"#d9583a"),D=Math.min(9,D+4),ne("bash"),et(40),se.type=="gate"&&(se.msg={t:H=="y"?"A spy got in!":"Enemy inside!",c:"#d98068",life:1.3}),H=="empty"&&Me("Empty",ve,He+14,"#fff")},slam:()=>{D=h?0:9,ne("slam"),et([60,40,90]),te(266,248,"#e9c48f",26),te(278,250,"#d9b37c",18)},bash:Y=>{D=Math.min(9,D+(Y=="e"?4:1.2)),ne("bash"),te(276,240,"#c98a52",5)},push:(Y,H)=>{ne("push"),D=Math.min(9,D+3),et(30),H&&Me(H+" down!",Y,250,"#e6c078"),H>=5&&void 0},boomAt:(Y,H)=>{te(Y,H-10,"#ffb03a",20),te(Y,H-10,"#6b5046",12),D=Math.min(9,D+4),ne("boom"),et(30)},burn:(Y,H,ve)=>{An("Camp "+ve,Y,H,"#e6c078"),ne("burn"),et(30),qe("camps",1),R.st.camps>=20&&void 0},lostR:(Y,H,ve)=>{An("-1 rider",Y,H,"#d98068"),ne("caught"),et(40)},found:(Y,H)=>{te(Y,H,"#8fa8b8",18),Me("Found!",Y,H-16,"#d8d29a"),ne("boom"),et(30)},beep:Y=>ei(Y),end:Ts}}),t("gp").hidden=!1,t("gE").hidden=!0,t("gQ").hidden=!1;for(let Y of["say","sides","build","fight","end"])t(Y).hidden=!0;t("spd").hidden=!0,t("b2").classList.add("v"),t("b2").classList.remove("w"),t("wave").textContent=U.title,ne("horn");let E=m=="ride";t("gS").hidden=E,t("gA").hidden=E||m=="x",t("gA").innerHTML="<i></i>".repeat(se.cap),t("gK").hidden=!E,R.seenT[m]||(se.hold=1,t("how").hidden=!1,t("hwI").src=e[Rt[m]],t("hwN").textContent=zr[m].n,t("hwL").innerHTML=dn[m].map(Y=>"<li>"+Y+"</li>").join(""))},An=function(m,y,U,E){C.push({t:m,x:y,y:U,col:E,life:1.1,f:1})},_n=function(m){let y=se;if(y.hold||y.pause)return;let U=y.type=="gate"&&!R.gate.seen&&!y.shots&&y.t>1.1&&!y.over;me+=m;let E=1;Q&&Q.on&&y.aim=="line"&&Q.mv&&y.stock>=1&&(Q.h+=m,Q.h<1.8&&(E=.28)),U&&(E=.08),y.shutAt!=null&&y.t-y.shutAt<.95&&(E=.42),y.over&&y.overT<.5&&(E=.35),Ee+=(E-Ee)*Math.min(1,m*12),y.step(m*Ee);let Y=y.near??999;if(y.type=="gate"){Y=999;for(let H of y.units)H.k!="v"&&y.live(H)&&!H.flee&&!H.carry&&(Y=Math.min(Y,y.p.len-H.d));y.near2=Y}if(le=Y<70?1:Y<170?.6:.2,it&&performance.now()>it.t){let H=it.f;it=null,H()}},Ts=function(m){let y=se,U=$;Q=null,ne(y.won?"win":"lose"),y.type=="gate"&&(R.gate.seen=1),R.seenT[y.type]=1;let E=y.won?10+y.stars*8+(y.perfect?10:0)+(U.coin||0):y.type=="gate"?Math.floor(y.saved/3):3;E*=Be(),y.won&&(qe("w_"+y.type,1),y.type=="gate"&&(qe("saved",y.saved),y.saved>=20&&void 0,y.perfect&&void 0),y.type=="night"&&y.hp>=y.m.hp&&void 0,y.type=="ride"&&y.riders==y.n0&&void 0,y.type=="dig"&&!y.holes.some(H=>!H.ok)&&y.shots&&void 0),(y.type=="ele"||y.type=="gate")&&(qe("herd",y.units.filter(H=>H.k=="e"&&H.flee).length),R.st.herd>=25&&void 0),U.free&&y.won&&(R.st["l_"+y.type]=Math.max(R.st["l_"+y.type]||0,y.level)),U.daily&&R.daily.d!=U.daily&&(R.daily={d:U.daily,s:y.score,n:(R.daily.n||0)+1},ln.score("daily",y.score),R.daily.n>=7&&void 0);let Y=0;if(U.siege){let H=R.sg;if(y.won){H.stars.push(y.stars),H.used.push(y.type),H.last=y.type,H.hp=Math.min(H.mx,y.type=="ride"?H.hp+8:y.hp+8+(U.heal||0)),H.arch=y.type=="gate"?Math.min(3,Math.floor(y.saved/6)):H.arch||0;let ve=y.shots>9?"shot":"tap";H.step++,H.step>4?(Y=1,E+=60*Be(),R.won++,ln.score("sieges",R.won),R.won>=5&&void 0,H.stars.every(He=>He==3)&&void 0,R.sg=null):(ut(),H.say=null,H.pick=null,H.wait=1)}}R.coins+=E,$.coins=E,$.sw=Y,z(),it={t:performance.now()+(y.won?900:1200),f:()=>Gr(y,E,Y)}},Gr=function(m,y,U){let E=$;t("gQ").hidden=!0,t("gT").textContent="",t("gE").hidden=!1;let Y=Ze=>`<svg viewBox="0 0 24 24" class="${Ze?"y":""}" aria-hidden="true"><path d="M12 1.8l3.1 6.5 7.1 1-5.200 5 1.300 7.100L12 18l-6.300 3.400 1.300-7.100-5.200-5 7.100-1z" fill="${Ze?"#d8a23a":"#0006"}" stroke="${Ze?"#5c3c14":"#fff5"}" stroke-width="1.4" stroke-linejoin="round"/></svg>`;t("stars").innerHTML=[1,2,3].map(Ze=>Y(Ze<=m.stars)).join(""),t("stars").setAttribute("aria-label",m.stars+" of 3 stars"),t("gH").textContent=U?"You won the siege!":m.won?m.perfect?"Perfect moment!":"You held!":m.over=="fell"?"The fort fell":"Not this time";let H=m.why;m.type=="gate"&&(H=m.won?m.saved+" of 20 came home.":m.over=="fell"?"Too many enemies ran inside. Shut the gate a little sooner.":m.saved+" came home and you needed "+m.need+". "+(m.lost>2?m.lost+" were taken on the road. Hit the soldier who holds a villager.":"Keep the gate open longer and hold the enemy back with arrows.")),U&&(H="Your palace has a new floor, and it stays forever."),E.daily&&(H+=" Your score: "+m.score+"."),t("gX").innerHTML=V(H)+"<br><b>5 more battles are in the full game.</b> Free, works offline.";let ve=ln.adReady(),He=[],ot="";if(m.won&&ve&&!R.own2.supporter&&(ot=Ln("dbl","grn","\u25B6 Double the coins")),E.siege)if(m.won)He.push(Ln("next","",U?"See your palace":"Continue"));else{let Ze=R.sg;Ze.free?He.push(Ln("free","","Second chance")):Ze.ad&&ve&&(ot=Ln("rev","grn","\u25B6 Continue with 60 health")),He.push(Ln("again",Ze.free?"sky":"","New siege"))}else E.daily?He.push(Ln("share","sky","Share"),Ln("home","","Done")):(He.push(Ln("re",m.won?"sky":"",m.won?"Again":"Try again")),m.won&&He.push(Ln("lv","","Next level")));t("gB").innerHTML='<a class="btn grn" href="https://play.google.com/store/apps/details?id=com.omkar.aakhrikila&amp;referrer=utm_source%3Dwebsite%26utm_campaign%3Ddemo" target="_blank" rel="noopener">\u092E\u0941\u092B\u093C\u094D\u0924 \u0921\u093E\u0909\u0928\u0932\u094B\u0921 \u0915\u0930\u0947\u0902 \xB7 Download free</a><button class="btn alt" data-e="re">Play again</button>'},Vr=function(m,y){let U=R.sg,E=U.step>=4,Y=()=>xt(m,1+R.won+(U.step>2?1:0)+(E?1:0),{siege:1,boss:E,title:"Siege "+(R.won+1)+", battle "+(U.step+1),mods:W(U),coin:y=="coin"&&!E?15:0,heal:y=="heal"?15:0,replay:Y});Y()},ic=function(m,y){let U=()=>xt(m,y,{free:1,title:"Level "+y,mods:{...W(null),archers:Math.min(3,y-1)},replay:U});U()},zh=function(){let m=je(),y=ae(),U=vt[y%6];if(R.daily.d==m){lt("Done for today","Your score: "+R.daily.s+". A new siege comes tomorrow.");return}xt(U,4,{daily:m,title:"Daily siege",mods:{archers:2},R:St(y*7919)})},Gh=function(){let m=se,y=m.hud(),U=t("gS");if(t("hpB").style.width=m.hp/m.mx*100+"%",t("hpT").textContent=m.type=="ride"?"Riders "+m.riders:"Fort "+Math.ceil(m.hp),m.type=="ride"&&(t("hpB").style.width=m.riders/m.n0*100+"%"),t("waB").style.width=y.frac*100+"%",t("waT").textContent!=y.goal&&(t("waT").textContent=y.goal),t("waN").hidden=!y.need,y.need&&(t("waN").style.left=y.need*100+"%"),[...t("gA").children].forEach((E,Y)=>E.style.setProperty("--f",Math.max(0,Math.min(1,m.stock-Y))*100+"%")),y.btn&&(U.textContent!=y.btn&&(U.textContent=y.btn),U.disabled=!y.on||!!m.over||m.type=="gate"&&!R.gate.seen&&!m.shots,U.classList.toggle("now",!!y.now&&!U.disabled)),y.big!=null){let E=y.big+" s";t("gK").textContent!=E&&(t("gK").textContent=E),t("gK").classList.toggle("hot",y.big<=15)}if(!m.over){let E=m.type=="gate"&&!m.shots&&!R.gate.seen?"Drag a line across the soldiers":y.tip;t("gT").textContent!=E&&(t("gT").textContent=E)}},_f=function(){let m=se;i.render(m,{...Wt(),arrows:m.arrows,vol:m.vol,shells:[],rocks:[],floors:ge()}),s.setTransform(Ae,0,0,Ae,0,0),s.clearRect(0,0,we,Xe);let y=(H,ve)=>i.project(H,ve,1.4),U=(H,ve,He)=>i.fproject(H,ve,He),E=(y(210,300)[0]-y(200,300)[0])/10,Y=m.type;if(s.lineJoin=s.lineCap="round",Y=="night"){s.fillStyle="rgba(3,6,24,"+(m.over?Math.max(0,.64-m.overT*.6):.64)+")",s.fillRect(0,0,we,Xe),s.globalCompositeOperation="destination-out";let[H,ve]=y(m.lamp.x,m.lamp.y),He=m.lamp.r*E*1.12;m.out<=0&&sc(H,ve,He,1);for(let kt of m.flares){let[fn,cn]=y(kt.x,kt.y);sc(fn,cn,36*E*Math.min(1,4.6-kt.t),.95)}let[ot,Ze]=y(205,236);if(sc(ot,Ze,60*E,.4),s.globalCompositeOperation="source-over",m.out<=0){s.globalAlpha=.16,s.fillStyle="#ffb84a",s.beginPath(),s.arc(H,ve,He*.92,0,a),s.fill(),s.globalAlpha=1;let[kt,fn]=y(205,222);s.globalAlpha=.1,s.beginPath(),s.moveTo(kt,fn);let cn=Math.atan2(ve-fn,H-kt);s.lineTo(H-Math.sin(cn)*He*.9,ve+Math.cos(cn)*He*.9),s.lineTo(H+Math.sin(cn)*He*.9,ve-Math.cos(cn)*He*.9),s.fill(),s.globalAlpha=1}for(let kt of m.units)if(m.live(kt)&&!kt.lit&&Math.sin(X*1.7+kt.ph)>-.86){let[fn,cn]=y(kt.x,kt.y-17*(kt.s||1));s.fillStyle="#ffb04a",s.globalAlpha=.9;for(let Yn of[-1,1])s.beginPath(),s.ellipse(fn+Yn*3.2,cn,2.3,1.05,Yn*-.3,0,a),s.fill();s.globalAlpha=1}}if(Y=="dig"){let[H,ve]=y(m.lens.x,m.lens.y),He=m.lens.r*E,ot=m.hot||0;for(let Ze of m.rings){let[kt,fn]=y(Ze.x,Ze.y);for(let cn of[0,.22]){let Yn=Ze.t-cn;Yn<0||(s.globalAlpha=(1-Ze.t)*(Ze.rat?.6:.95),s.strokeStyle=Ze.rat?"#cfd6e6":"#fff3c4",s.lineWidth=Ze.rat?2:4,s.beginPath(),s.arc(kt,fn,(Ze.rat?5:9)+Yn*(Ze.rat?14:34)*E*.55,0,a),s.stroke())}}if(s.globalAlpha=1,m.lens.on){let Ze=1+Math.sin(X*(5+ot*22))*.03*(1+ot);s.fillStyle="rgba(20,6,10,.34)",s.beginPath(),s.rect(0,0,we,Xe),s.arc(H,ve,He*Ze,0,a,!0),s.fill(),s.strokeStyle=ot>.9?"#7fd14a":ot>.55?"#dca84a":ot>.25?"#ff9a4a":"#cfe0ff",s.lineWidth=4+ot*5,s.beginPath(),s.arc(H,ve,He*Ze,0,a),s.stroke(),s.lineWidth=2,s.globalAlpha=.7,s.beginPath(),s.moveTo(H-7,ve),s.lineTo(H+7,ve),s.moveTo(H,ve-7),s.lineTo(H,ve+7),s.stroke(),s.globalAlpha=1,$s(ot>.9?"Here!":ot>.55?"Close":ot>.2?"Warmer":"Silent",H,ve-He-12,20,s.strokeStyle)}else s.strokeStyle="#ffffff90",s.lineWidth=3,s.setLineDash([6,8]),s.beginPath(),s.arc(H,ve,He,0,a),s.stroke(),s.setLineDash([])}if(Y=="ele")for(let H of m.carts){let[ve,He]=y(H.x,H.y-8),ot=H.gap??999,Ze=ot<27*m.m.wide,kt=ot<58;s.strokeStyle=Ze?"#7fd14a":kt?"#dca84a":"#ffffffb0",s.lineWidth=Ze?7:4,s.beginPath(),s.arc(ve,He,27*m.m.wide*E*(Ze?1+Math.sin(X*24)*.05:1),0,a),s.stroke(),Ze&&$s("NOW!",ve,He-34*E,24,"#d8d29a")}if(Y=="wall"&&!m.over)for(let H of m.ladders){if(!H.on||H.up<.95)continue;let ve=m.units.filter(Ze=>Ze.l==H&&m.live(Ze)).length,[He,ot]=y(H.x,250);if(m.push>=1&&ve){let Ze=17+Math.sin(X*8)*1.6;s.fillStyle=ve>=3?"#9a2f1c":"#c0883a",s.strokeStyle="#fff",s.lineWidth=3,s.beginPath(),s.arc(He,ot,Ze,0,a),s.fill(),s.stroke(),s.fillStyle="#fff",s.font="800 17px "+o,s.textAlign="center",s.fillText(ve,He,ot+6)}}if(Y=="ride"){for(let H of m.pats){if(!H.men.some(m.live))continue;let[ve,He]=U(H.x,H.y,.1),[ot]=U(H.x+30,H.y,.1);s.globalAlpha=H.hot?.3:.13,s.fillStyle=H.hot?"#ff3a1c":"#fff",s.beginPath(),s.ellipse(ve,He,ot-ve,(ot-ve)*.8,0,0,a),s.fill(),s.globalAlpha=1,H.hot&&rc(U(H.x,H.y,4),"!","#9a2f1c")}for(let H of m.camps)if(!H.f){let[ve,He]=U(H.x,H.y,4.2);s.fillStyle="#c0883a",s.strokeStyle="#fff",s.lineWidth=2.5,s.beginPath(),s.moveTo(ve,He+9+Math.sin(X*5)*3),s.lineTo(ve-8,He-4+Math.sin(X*5)*3),s.lineTo(ve+8,He-4+Math.sin(X*5)*3),s.closePath(),s.fill(),s.stroke()}if(m.burnt>=m.need&&!m.over){let[H,ve]=U(0,2,2);$s("Home",H,ve-10+Math.sin(X*6)*3,24,"#d8d29a")}if(m.want&&(Q!=null&&Q.on)){let[H,ve]=U(m.want.x,m.want.y,.3);s.strokeStyle="#fff",s.lineWidth=4,s.beginPath(),s.arc(H,ve,13+Math.sin(X*9)*2,0,a),s.stroke()}}if(Y=="gate"||Y=="ele")for(let H of m.units){if(H.gone||H.wait>0)continue;let ve=Y=="gate"?m.pos(H):H;if(H.k=="e"&&!H.flee&&(Y=="gate"||H.max>3||H.hp<H.max)){let[He,ot]=y(ve.x,ve.y-56),Ze=52;s.fillStyle="#2c0f18cc",s.beginPath(),s.roundRect(He-Ze/2-2,ot-2,Ze+4,11,2),s.fill(),s.fillStyle="#c0883a",s.beginPath(),s.roundRect(He-Ze/2,ot,Math.max(4,Ze*H.hp/H.max),7,1),s.fill()}if(H.k=="v"&&!H.cap){let He=99;for(let ot of m.units)ot.k=="g"&&m.live(ot)&&!ot.carry&&ot.d<H.d&&(He=Math.min(He,H.d-ot.d));(He<38||H.duck>0)&&rc(y(ve.x,ve.y-31),"!",H.duck>0?"#d8a23a":"#9a2f1c")}H.k=="v"&&H.cap&&rc(y(ve.x,ve.y-34),"Help",X*4%1<.6?"#9a2f1c":"#a02414")}if(Q&&Q.on&&Q.mv&&m.aim=="line"){let[H,ve,He,ot]=kh(Q.x0,Q.y0,Q.x1,Q.y1),Ze=m.stock>=1,[kt,fn]=y(H,ve),[cn,Yn]=y(He,ot);if(s.globalAlpha=.34,s.strokeStyle=Ze?"#c0883a":"#8b8f98",s.lineWidth=20*E*m.m.wide,s.beginPath(),s.moveTo(kt,fn),s.lineTo(cn,Yn),s.stroke(),s.globalAlpha=1,s.setLineDash([2,11]),s.lineDashOffset=-X*30,s.strokeStyle=Ze?"#fff":"#d5d8de",s.lineWidth=5,s.beginPath(),s.moveTo(kt,fn),s.lineTo(cn,Yn),s.stroke(),s.setLineDash([]),Ze||$s("Not ready",(kt+cn)/2,Math.min(fn,Yn)-22,20,"#fff"),Ze&&!h){let As=s.createRadialGradient(we/2,Xe*.45,Xe*.25,we/2,Xe*.45,Xe*.62);As.addColorStop(0,"#2b0c1700"),As.addColorStop(1,"#2b0c1788"),s.globalAlpha=Math.min(1,(1-Ee)*1.4),s.fillStyle=As,s.fillRect(0,0,we,Xe),s.globalAlpha=1}}if(Y=="gate"&&!R.gate.seen&&!m.shots&&m.t>.9&&!m.over&&!(Q&&Q.on)){let H=m.units.filter(ve=>ve.k=="g"&&m.live(ve)&&!ve.carry).slice(0,2);if(H.length){let ve=me*.55%1,He=ve<.2?0:ve>.8?1:(ve-.2)/.6,ot=m.pos({d:Math.min(...H.map(As=>As.d))-16}),Ze=m.pos({d:Math.max(...H.map(As=>As.d))+22}),kt=y(ot.x,ot.y-8),fn=y(Ze.x,Ze.y-8),cn=kt[0]+(fn[0]-kt[0])*He,Yn=kt[1]+(fn[1]-kt[1])*He;s.globalAlpha=.4,s.strokeStyle="#c0883a",s.lineWidth=36,s.beginPath(),s.moveTo(...kt),s.lineTo(cn,Yn),s.stroke(),s.globalAlpha=ve>.92?(1-ve)*12:1,Mf(cn,Yn,ve<.2||ve>.85?1.12:1),s.globalAlpha=1}}s.textAlign="center";for(let H of C){let[ve,He]=H.f?U(H.x,H.y,3):y(H.x,H.y),ot=Math.min(1,(1.1-H.life)*7);s.globalAlpha=Math.min(1,H.life*2.2),$s(H.t,Math.max(46,Math.min(we-46,ve)),He,19*(1.35-.35*ot),H.col),s.globalAlpha=1}if(m.msg&&!m.over&&!m.hold){let H=Math.min(1,(2.3-m.msg.life)*6),ve=Math.min(1,m.msg.life*3);s.globalAlpha=ve,s.font="800 30px "+o;let He=30*Math.min(1,(we-44)/s.measureText(m.msg.t).width);$s(m.msg.t,we/2,yf()+112,He*(.7+.3*Math.max(0,H)),m.msg.c),s.globalAlpha=1}},Xh=function(m){var U;x=he();let y=m&&m.lv?m:null;if(!y)try{y=JSON.parse(demoStore.getItem("ak-run"))}catch{}if(y&&y.lv)for(let E of _)y.lv[E]??=0;y&&y.lv&&y.wave>=1&&y.wave<9999&&p[(U=y.cards)==null?void 0:U[0]]&&_.every(E=>E in y.lv)&&(!y.fort||l[y.fort])&&(y.fort||(y.fort="hill"),Object.assign(x,y)),e=i.pictures(l),t("face").innerHTML='<img alt="" src="'+e.foe+'">',Ut(),Cn(),R.set.low&&i.quality("low"),bt(),Ot(),mn(),t("load").remove(),ln.start({own:oc,refresh:()=>{t("shop").hidden||j()}}),requestAnimationFrame(nt)},i=hf(document.getElementById("gl")),e={},t=m=>document.getElementById(m),n=t("cv"),s=n.getContext("2d",{willReadFrequently:!0}),r=Math.random,a=Math.PI*2,o='"Roboto Condensed","sans-serif-condensed","Arial Narrow",sans-serif',h=matchMedia("(prefers-reduced-motion:reduce)").matches,l={hill:{n:"Sandstone hill",d:"Ladders, elephants, tunnels and siege camps.",cost:0,sides:{W:"West wall",E:"Gate",U:"Tunnels",Q:"Water"},plan:{W:"Ladders on the west wall.",E:"My elephants take your gate.",U:"I dig under your hill.",Q:"I sit outside until your water ends."},held:{W:"Your wall threw down my ladders.",E:"Your gate turned my elephants.",U:"You heard my diggers.",Q:"You still have water."},hurt:{W:"Your west wall is soft.",E:"Your gate cracks nicely.",U:"You never heard my diggers.",Q:"I saw your men thirsty."},pal:{hill:"#7a4a36",lay:["#8f5a42","#74432f","#84503a","#6c3c2b","#7b4733","#633626"],w:"#9a5a42",wl:"#5e2c20",m:"#ad6c50",f1:"#a86a4c",f2:"#9a5c42",tr:"#b98a64",dm:"#c9b48c",sky:[[72,164,172],[178,220,200],[255,226,164]]}},sea:{n:"Sea fort",d:"The tide rises and falls. High tide stops elephants but lifts the boats.",cost:80,sides:{W:"Sea wall",E:"Causeway",U:"Sea cave",Q:"Water"},plan:{W:"My boats land at the sea wall.",E:"At low tide my elephants cross.",U:"My divers know your sea cave.",Q:"My ships block you. Drink the sea!"},held:{W:"Your wall sank my landing.",E:"Your causeway cost me elephants.",U:"You heard my divers.",Q:"You still have sweet water."},hurt:{W:"Your sea wall is soft.",E:"Your causeway is open to me.",U:"You never heard my divers.",Q:"I saw your men thirsty."},pal:{hill:"#5d5668",lay:["#6f667a","#544d60","#665e72","#4b4557","#5b5467","#433d4e"],w:"#a3967f",wl:"#6e6250",m:"#b5a88f",f1:"#afa28a",f2:"#9e917a",tr:"#7a4030",dm:"#6e3a2c",sky:[[86,142,206],[176,214,234],[255,214,196]]}}},c=l.hill.sides,u=()=>l[x.fort],d=()=>x.fort=="sea",f={hp:{n:"Thick walls",t:"Fort starts with 10 more health",c:[25,50,90]},gun:{n:"Better gunpowder",t:"Cannon and arrows are ready sooner",c:[25,50,90]},bow:{n:"Sharp arrows",t:"Arrows hit 15% harder",c:[25,50,90]},old:{n:"Old foundations",t:"Start with one more part built",c:[40,70,110]}},g=["wallW","spike","ct"],v={W:[104,205],E:[318,205],U:[215,425],Q:[163,335]},p={wall:{n:"High wall",t:"Taller, one more archer",s:{W:"wallW",E:"wallE"}},bal:{n:"Stone balcony",t:"Drops rocks on the wall foot",s:{W:"balW",E:"balE"}},hwa:{n:"Arrow machine",t:"100 arrows at one time",s:{W:"hwaW",E:"hwaE"}},spike:{n:"Spiked gate",t:"Scares elephants back",s:{E:"spike"}},zig:{n:"Zigzag road",t:"Elephants lose speed",s:{E:"zig"}},tank:{n:"Rain tank",t:"Outlast a siege",s:{Q:"tank"}},ct:{n:"Listening post",t:"Finds and stops diggers",s:{U:"ct"}}},_=["wallW","wallE","balW","balE","spike","zig","tank","ct","hwaW","hwaE"],S=[[[400,430],[276,252]],[[400,430],[262,385],[325,330],[276,252]],[[400,430],[258,398],[345,365],[256,325],[306,295],[276,252]],[[400,430],[256,407],[356,382],[254,354],[330,326],[256,298],[298,276],[276,252]]],A=[],x,I=[],C=[],M=[],T=[],B=[],D=0,X=0,J=1,ie=!1,P=0,R={coins:0,up:{hp:0,gun:0,bow:0,old:0},own:["hill"],fort:"hill",best:{}},z=()=>{let m=JSON.stringify(R);ln.save("ak-meta",m);try{demoStore.setItem("ak-meta",m)}catch{}};{let m=await ln.load("ak-meta"),y=null;try{y=demoStore.getItem("ak-meta"),m&&!y&&demoStore.setItem("ak-meta",m)}catch{}}try{let m=JSON.parse(demoStore.getItem("ak-meta"));if(m&&m.up){Object.assign(R.up,m.up),R.coins=+m.coins||0,R.own=m.own||R.own,R.fort=l[m.fort]?m.fort:"hill",R.best=m.best||{};for(let y of["gate","sg","won","st","ach","daily","own2","set","cap","seenT"])m[y]!=null&&(R[y]=m[y])}}catch{}try{P=+demoStore.getItem("ak-best")||0,ie=demoStore.getItem("ak-mute")==="1"}catch{}let F=()=>({W:0,E:0,U:0,Q:0}),K=()=>30+30*x.lv.tank,re=()=>{let m=x.lv;return{W:(m.wallW+m.balW+m.hwaW)*.85,E:(m.wallE+m.balE+m.hwaE+m.spike+m.zig)*.55,U:m.ct*1.7,Q:m.tank*1.7}},de=(m=[x.main])=>{let y=re();return Object.keys(y).filter(U=>!m.includes(U)).sort((U,E)=>y[U]-y[E]||x.hist[E]-x.hist[U]||"EUQW".indexOf(U)-"EUQW".indexOf(E))[0]},Ke=m=>(m!="hwa"||x.wave>2)&&Object.values(p[m].s).some(y=>x.lv[y]<3),Pe={W:["wall","bal","hwa"],E:["spike","zig","bal","hwa"],U:["ct"],Q:["tank"]},at=m=>{let y=[0];for(let U=1;U<m.length;U++)y.push(y[U-1]+Math.hypot(m[U][0]-m[U-1][0],m[U][1]-m[U-1][1]));return{pts:m,d:y,len:y[y.length-1]}},Re=(m,y)=>{let U=1;for(;U<m.d.length-1&&y>m.d[U];)U++;let E=m.pts[U-1],Y=m.pts[U],H=Math.max(0,Math.min(1,(y-m.d[U-1])/(m.d[U]-m.d[U-1]||1)));return{x:E[0]+(Y[0]-E[0])*H,y:E[1]+(Y[1]-E[1])*H,seg:U,dir:Y[0]<E[0]?-1:1}},ht=m=>36+16*m,an=56,_t={l:0,r:400},Nt=(m,y)=>{let U=x.wave;return m=="W"?Math.round((3+1.7*U+U*U*.06)*y):m=="E"?Math.max(1,Math.round((.3+U*.52)*y)):m=="U"?Math.max(1,Math.round((1.5+U*.72)*y)):Math.min(6,Math.max(1,Math.round((2+U*.34)*y)))},Ne=()=>432-32*x.tide,gn=()=>({fort:x.fort,mx:x.mx,up:x.up,earn:x.earn,wave:x.wave,hp:x.hp,lv:x.lv,main:x.main,cards:x.cards,used:x.used,hist:x.hist,quote:x.quote}),en={click:["click",.35,.03],place:["place",.7,.05],arrow:[["arrow1","arrow2"],.22,.12],horn2:["volley",.6,.06],hit:[["hit1","hit2"],.4,.12],bash:["bash",.6,.08],slam:["slam",1,0],creak:["creak",.5,.04],push:["push",.75,.06],boom:["boom",.75,.08],burn:["burn",.7,.06],flare:["burn",.35,.1,1.5],cannon:["cannon",.75,.06],save:["save",.5,.02],caught:["caught",.7,.02],dig:["dig",.45,.1],ele:["ele",.6,.1],horn:["horn",.8,0,1,2],award:["award",.75,0,1,1.4],win:["win",.9,0,1,4],lose:["lose",.9,0,1,3.8]},ke={home:29.09091,battle:20,drums:20,night:32},on={},yt={},ze,L,w,ee=null,be=null,le=0,Le=m=>fetch("snd/"+m+".mp3").then(y=>y.arrayBuffer()).then(y=>new Promise((U,E)=>ze.decodeAudioData(y,U,E))).then(y=>{on[m]=y}).catch(()=>{}),pe=()=>G(ie?null:se?se.over?null:se.type=="night"||se.type=="dig"?"night":"battle":!k.every(m=>t(m).hidden)||!t("shop").hidden||x.phase=="build"?"home":x.phase=="fight"?"battle":null);document.addEventListener("click",m=>{var U,E;let y=(E=(U=m.target).closest)==null?void 0:E.call(U,"button");y&&!y.disabled&&y.id!="gS"&&ne("click")},!0),document.addEventListener("pointerdown",()=>Te(),!0);let Ae=1,we=0,Xe=0,se=null,Oe={x:4.5,y:19.5,w:21,h:20},$e=0,Wt=()=>({dt:$e,T:X,parts:I,arrows:M,vol:A,shells:T,rocks:B,shake:D,skin:{marble:R.own2.marble,gold:R.own2.supporter},floors:ge(),at:Re,lev:Ne,cap:K,F:u(),wallH:ht,ROADS:S,calm:h,test:window.noDraw!=null}),un=null,Wi=()=>{let m=re(),y=x.phase=="build"&&x.wave>1?[de()]:x.phase=="fight"?x.extra:[];x.phase=="build"&&x.wave>=10&&y.push(de([x.main,y[0]])),t("sides").innerHTML=Object.keys(c).map(U=>`<div class="${x.phase!="end"&&U==x.main?"main":y.includes(U)?"weak":""}">${c[U]}<u><i style="width:${Math.min(100,m[U]/5.1*100)}%"></i></u><em>${x.phase=="end"?"":U==x.main?"Attack: "+Nt(U,1):y.includes(U)?"Weakest: "+Nt(U,.6):""}</em></div>`).join("")};t("zones").addEventListener("click",m=>{let y=m.target.closest("button");y&&un!=null&&(Te(),Ue(un,y.dataset.k))});let wn=null,fi=(m,y)=>{let U=null,E=95;for(let Y of t("zones").children){let H=Y.getBoundingClientRect(),ve=Math.hypot(m-H.x-H.width/2,y-H.y-H.height/2);ve<E&&(E=ve,U=Y)}return U};t("cards").addEventListener("pointerdown",m=>{let y=m.target.closest(".card");y&&(Te(),wn={i:+y.dataset.i,x:m.clientX,y:m.clientY,id:m.pointerId,was:un})}),addEventListener("pointermove",m=>{if(!(!wn||m.pointerId!=wn.id)){if(!wn.g&&Math.hypot(m.clientX-wn.x,m.clientY-wn.y)>8){un=wn.i,Ys();let y=document.querySelector(`.card[data-i="${wn.i}"]`).cloneNode(!0);y.id="ghost",y.classList.remove("sel"),document.body.append(y),wn.g=y}if(wn.g){wn.g.style.left=m.clientX+"px",wn.g.style.top=m.clientY+"px";let y=fi(m.clientX,m.clientY);for(let U of t("zones").children)U.classList.toggle("on",U==y)}}});let rs=m=>{if(!wn||m.pointerId!=wn.id)return;let y=wn;if(wn=null,y.g){y.g.remove(),Zs=performance.now();let U=m.type=="pointerup"&&fi(m.clientX,m.clientY);U?Ue(y.i,U.dataset.k):(un=null,Cn())}},Zs=-1e4;addEventListener("pointerup",rs),addEventListener("pointercancel",rs),t("cards").addEventListener("click",m=>{let y=m.target.closest(".card");if(!y||performance.now()-Zs<80)return;let U=+y.dataset.i;un=un===U?null:U,Cn()}),n.addEventListener("pointerdown",m=>{se||(x.phase=="fight"?(Te(),Ht(...i.unproject(m.clientX,m.clientY))):un!=null&&(un=null,Cn()))});let ws={supporter:["Supporter pack","Double coins forever without videos, and a golden dome","fort_hill"],marble:["White marble fort","A new look for your fort. It is not stronger","fort_sea"]};t("shopB").onclick=t("shopE").onclick=()=>{un=null,j()},t("close").onclick=()=>{t("shop").hidden=!0,ye?bt():Cn()};let ye=0;t("shP").onclick=async m=>{let y=m.target.closest("button");if(!y||y.disabled)return;y.disabled=!0,await ln.buy(y.dataset.p)&&(oc([y.dataset.p]),ne("award"),lt("Thank you!","It is yours forever")),j()},t("shop").addEventListener("click",m=>{let y=m.target.closest("button");if(!y||y.disabled)return;Te();let U=y.dataset.f,E=y.dataset.u;if(E){let Y=f[E].c[R.up[E]];if(Y==null||R.coins<Y)return;R.coins-=Y,R.up[E]++,z(),ne("place"),j()}if(U){if(!R.own.includes(U)){if(R.coins<l[U].cost)return;R.coins-=l[U].cost,R.own.push(U),z(),ne("award"),j();return}R.fort=U,z(),x=he(),I=[],M=[],B=[],T=[],A=[],t("shop").hidden=!0,t("home").hidden=!1,[...t("hT").children].find(Y=>Y.dataset.go=="endless").click()}}),t("go").onclick=xe,t("undo").onclick=Qe,t("more").onclick=()=>{x.won=!1,Gt()},t("again").onclick=()=>{x=he(),I=[],Cn()},t("spd").onclick=()=>{J=J==1?2:1,t("spd").textContent=J+"\xD7"};let Je=()=>{t("snd").querySelector(".wv").style.display=ie?"none":"",t("snd").setAttribute("aria-label",ie?"Sound off":"Sound on")};t("snd").onclick=()=>{ie=!ie,Te();try{demoStore.setItem("ak-mute",ie?1:0)}catch{}Je()},Je(),addEventListener("resize",Ut);let Se=0,Rt={gate:"gate",wall:"b_wall",night:"b_night",ele:"b_ele",ride:"b_ride",dig:"b_dig"},vt=["gate","wall","night","ele","ride","dig"],wt={archer:{n:"Archer",t:"Arrow lines are wider",m:{wide:1.3}},rider:{n:"Rider",t:"Five more riders, and quicker arrows",m:{riders:5,reload:1.12}},keeper:{n:"Elephant keeper",t:"Elephants that turn back crush more",m:{trample:1.8,dmg:1.12}},engineer:{n:"Engineer",t:"Everything is ready sooner",m:{reload:1.28}}},rt=Object.keys(wt),Kt={dmg:{n:"Fire arrows",t:"Arrows hit 25% harder",i:"hwa"},wide:{n:"Sharp eyes",t:"Arrows, light and strikes reach wider",i:"arch"},reload:{n:"Quick hands",t:"Everything is ready 20% sooner",i:"cart"},archer:{n:"One more archer",t:"He shoots by himself",i:"arch"},stone:{n:"Thick stone",t:"Fort health +25",i:"wall"},heal:{n:"Repair the wall",t:"Get back 40 health",i:"spike"},horse:{n:"Fresh horses",t:"Four more riders",i:"b_ride"}},Mt={first:["First stand","Win your first battle"],home20:["Nobody left behind","Bring all 20 villagers home"],perfgate:["Perfect moment","Shut the gate in the last second"],push5:["Heave!","Push 5 men down with one ladder"],owl:["Night owl","Win a night attack without damage"],herd:["Turn them back","Turn back 25 elephants"],camps:["Fire in the desert","Burn 20 camps"],allhome:["All riders home","Finish a ride without losing a rider"],ears:["Sharp ears","Win a tunnel hunt with no wrong hole"],siege1:["The fort still stands","Win your first siege"],siege5:["Five generals","Win 5 sieges"],stars:["Flawless","Win a siege with 3 stars in every battle"],wave10:["Ten waves","Win ten waves in Endless fort"],daily:["Every day","Play 7 daily sieges"]},b={gate:{lv:1,arch:0,seen:0},sg:null,won:0,st:{},ach:{},daily:{},own2:{},set:{vib:1,low:0},cap:"archer",seenT:{}};for(let m in b)R[m]??=b[m];let k=["home","map","free","aw","setg"],O=m=>{for(let U of k)t(U).hidden=U!=m;let y=!m;t("panel").hidden=t("hud").hidden=!y},V=m=>String(m).replace(/[&<>"]/g,y=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[y]),$=null,Q=null,Ee=1,fe=0,me=0,Ge=0,it=null,et=m=>{R.set.vib&&ln.vib(m)},Be=()=>R.own2.supporter?2:1,ge=()=>Math.min(4,1+R.won),qe=(m,y)=>R.st[m]=(R.st[m]||0)+y,je=()=>{let m=new Date;return m.getFullYear()*1e4+(m.getMonth()+1)*100+m.getDate()},ae=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5),St=m=>()=>{m|=0,m=m+1831565813|0;let y=Math.imul(m^m>>>15,1|m);return y=y+Math.imul(y^y>>>7,61|y)^y,((y^y>>>14)>>>0)/4294967296},Ve=(m,y,U,E,Y="")=>`<button class="tile ${Y}" data-go="${m}"><img alt="" src="${e[y]||""}"><b>${U}</b><span>${E}</span></button>`,tt=()=>{let m=R.won;return m==0?[["gate"],["wall"],["night"],["ele","ride"]]:m==1?[["ride","dig"],["wall","gate"],["ele","night"],["dig","ride"]]:null},Bt=["The Climber","The Elephant Queen","The Mole","The Patient One","The Mirror"],mt={gate:"Your people are still outside. I will arrive with them.",wall:"My ladders are longer than your courage.",night:"You will not even see us.",ele:"My elephants are hungry for wood. Your gate is wood.",ride:"I sit here with my tents. Come out, if you dare.",dig:"Listen. Do you hear nothing? Good."},ft={shot:["Your arrows hurt me. Now my men carry more shields.","hp"],tap:["You act fast. Now I come faster.","sp"]},dn={gate:["Drag a line on the road. 100 arrows fall on it.","Shoot a soldier who holds a villager, and she runs free.","Tap <b>Shut the gate</b> once, before the enemy gets in."],wall:["Drag a line across the climbers. 100 arrows fall on it.","Tap the top of a ladder to push it down.","Wait until the ladder is full, then push."],night:["Drag to move the light. Look for eyes in the dark.","Your archers shoot only the men you light.","Tap a dark place to send a fire arrow."],ele:["Tap to roll a burning cart down the road.","Tap again to blow it up, when the ring turns <b>green</b>.","Arrows work on soldiers, not on elephants."],ride:["Hold your finger down. The riders follow it.","Touch a camp to burn it. Go around soldiers.","Ride back into the gate before the time ends."],dig:["Drag to listen. The sound gets faster when you are close.","Tap to strike the hidden digger.","A wrong hole hurts your own fort."]},ei=m=>{!ze||ie||ze.state!="running"||(ce("tap",.25+m*.55,.7+m*.8),m>.9&&et(12))},Ln=(m,y,U)=>`<button class="btn ${y}" data-e="${m}">${U}</button>`;t("gB").onclick=async m=>{let y=m.target.closest("button");if(!y)return;let U=y.dataset.e,E=$,Y=R.sg;if(Te(),U=="home"&&bt(),U=="next"&&(E.sw?(bt(),lt("Your palace grew!",ge()+" floors")):N()),U=="free"&&(Y.free=0,Y.hp=Math.max(60,Y.hp),z(),E.replay()),U=="again"&&(sn(),Zt()),U=="re"&&E.replay(),U=="lv"&&ic(se.type,se.level+1),U=="dbl"||U=="rev"){if(y.disabled=!0,!await ln.showAd()){y.disabled=!1,lt("No video right now","Please try again later");return}U=="dbl"?(R.coins+=E.coins,z(),lt("+"+E.coins+" coins"),y.parentElement.remove()):(Y.ad=0,Y.hp=60,z(),E.replay())}if(U=="share"){let H="Aakhri Kila daily siege: "+R.daily.s+" points in "+zr[se.type].n+". Can you hold it?";if(ln.share)return ln.share(H,e.gate);try{navigator.share?await navigator.share({text:H}):(await navigator.clipboard.writeText(H),lt("Copied","Paste it anywhere"))}catch{}}};let sc=(m,y,U,E)=>{let Y=s.createRadialGradient(m,y,U*.25,m,y,U);Y.addColorStop(0,"rgba(0,0,0,"+E+")"),Y.addColorStop(.7,"rgba(0,0,0,"+E*.8+")"),Y.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=Y,s.beginPath(),s.arc(m,y,U,0,a),s.fill()},yf=()=>t("hud").offsetHeight>70?t("hud").offsetHeight-64:0,vf={"#b6ff9a":"#d8d29a","#9fd4ff":"#a9bfcc","#ff6a4a":"#e0785a","#ff8a6a":"#e08a6e","#ffd54a":"#e6c078","#ffd9a0":"#e0c8a0","#ffe27a":"#e6c078"},$s=(m,y,U,E,Y)=>{Y=vf[Y]||Y,s.textAlign="center",s.font="800 "+E+"px "+o,s.lineWidth=E*.16,s.strokeStyle="#120c08",s.lineJoin="round",s.strokeText(m,y,U),s.fillStyle=Y,s.fillText(m,y,U)},rc=([m,y],U,E)=>{let Y=U=="!"?20:42;s.fillStyle="#1a120c",s.beginPath(),s.roundRect(m-Y/2-2,y-13,Y+4,24,4),s.fill(),s.fillStyle=E,s.beginPath(),s.roundRect(m-Y/2,y-11,Y,20,3),s.fill(),s.fillStyle="#fff",s.font="800 15px "+o,s.textAlign="center",s.fillText(U,m,y+4.5)},Mf=(m,y,U)=>{s.save(),s.translate(m,y),s.scale(U,U),s.rotate(-.35),s.fillStyle="#fff",s.strokeStyle="#3a1210",s.lineWidth=3,s.beginPath(),s.roundRect(-7,-2,14,34,7),s.fill(),s.stroke(),s.beginPath(),s.roundRect(-9,20,34,28,11),s.fill(),s.stroke(),s.fillRect(-5,16,10,14),s.restore()},Sf={lamp:30,lens:46,ride:26},ac=(m,y=0)=>se.aim=="ride"?i.funproject(m.clientX,m.clientY-y):i.unproject(m.clientX,m.clientY-y,1.4),Vh=m=>{let[y,U]=ac(m,Sf[se.aim]),E={x:y,y:U};se.aim!="ride"?(E.x=Math.max(85,Math.min(405,y)),E.y=Math.max(225,Math.min(435,U))):(E.x=Math.max(-49,Math.min(49,y)),E.y=Math.max(0,Math.min(168,U))),se.want=E};n.addEventListener("pointerdown",m=>{if(!se||se.over||se.hold||se.pause||Q!=null&&Q.on)return;Te();let[y,U]=ac(m);Q={x0:y,y0:U,x1:y,y1:U,sx:m.clientX,sy:m.clientY,id:m.pointerId,on:1,h:0,mv:0,t:performance.now()},se.aim=="ride"&&(Vh(m),Q.mv=1);try{n.setPointerCapture(m.pointerId)}catch{}}),n.addEventListener("pointermove",m=>{!se||!(Q!=null&&Q.on)||m.pointerId!=Q.id||(!Q.mv&&Math.hypot(m.clientX-Q.sx,m.clientY-Q.sy)>9&&(Q.mv=1),Q.mv&&(se.aim=="line"?[Q.x1,Q.y1]=ac(m):(Vh(m),se.aim=="lens"&&(se.lens.on=1))))});let Hh=m=>{if(!se||!(Q!=null&&Q.on)||m.pointerId!=Q.id)return;Q.on=0;let y=se;if(y.lens&&(y.lens.on=0),m.type=="pointercancel"||y.over||y.aim=="ride")return;let U=()=>Me("Not ready",(Q.x0+Q.x1)/2,(Q.y0+Q.y1)/2,"#fff");if(y.aim=="line"){if(!Q.mv&&y.tapAt){let Y=y.tapAt(Q.x0,Q.y0);if(Y=="wait"){U();return}if(Y)return}let E=kh(Q.x0,Q.y0,Q.x1,Q.y1);!(y.type=="gate"?y.volley(...E):y.shoot(...E,y.type=="ele"?250:205,190))&&y.stock<1&&U()}else Q.mv||y.tapAt(Q.x0,Q.y0)=="wait"&&U()};n.addEventListener("pointerup",Hh),n.addEventListener("pointercancel",Hh),t("gS").onclick=()=>{Te(),se&&!se.over&&!se.pause&&se.button()},t("hwB").onclick=()=>{Te(),t("how").hidden=!0,se&&(se.hold=0,se.type!="gate"&&(R.seenT[se.type]=1))},t("hBig").onclick=()=>{var m;Te(),(m=R.sg)!=null&&m.wait&&!R.sg.b2?N():Zt()},t("hT").onclick=m=>{let y=m.target.closest("button");if(!y)return;Te();let U=y.dataset.go;U=="daily"&&zh(),U=="free"&&_e(),U=="aw"&&Ye(),U=="shop"&&j(),U=="boards"&&!ln.boards()&&lt("Leaderboard","It works in the Android app with Google Play Games"),U=="endless"&&(O(null),t("gp").hidden=!0,t("spd").hidden=!1,t("b2").classList.remove("v"),t("b2").classList.add("w"),t("waN").hidden=!0,Cn())},t("mCaps").onclick=m=>{let y=m.target.closest("button");y&&!y.disabled&&(R.cap=y.dataset.cap,z(),Te(),ne("place"),Zt())},t("mR").onclick=m=>{let y=m.target.closest("button");if(!y)return;Te();let U=R.sg;if(y.dataset.b){let E=y.dataset.b;E=="heal"?U.hp=Math.min(U.mx,U.hp+40):E=="stone"?(U.mx+=25,U.hp+=25):U.b.push(E),U.pick=null,U.wait=0,z(),ne("place"),Zt()}else Vr(y.dataset.t,y.dataset.r)},t("fL").onclick=m=>{let y=m.target.closest("button");y&&ic(y.dataset.f,1+Math.min(11,R.st["l_"+y.dataset.f]||0))};for(let m of document.querySelectorAll("[data-home]"))m.onclick=()=>{Te(),t("shop").hidden=!0,bt()};t("hS").onclick=()=>{Te(),gt()},t("sSb").onclick=()=>{t("snd").onclick(),gt()},t("sVb").onclick=()=>{R.set.vib=R.set.vib?0:1,z(),et(40),gt()},t("sQb").onclick=()=>{R.set.low=R.set.low?0:1,i.quality(R.set.low?"low":"best"),z(),gt()},t("sP").onclick=()=>ln.privacy(),t("sL").onclick=()=>ln.link("https://vishnuambika.in/aakhri-kila/privacy-policy/"),t("aG").hidden=ln.games===!1,t("sR").onclick=async()=>{let m=await ln.restore();oc(m),lt(m.length?"Purchases restored":"Nothing to restore")},t("aG").onclick=()=>ln.awards();let oc=m=>{for(let y of m||[])R.own2[y]=1;z()},Hr=m=>!se||se.over||se.hold?!1:(se.pause=m,t("paus").hidden=!m,!0);t("pz").onclick=()=>{Te(),Hr(1)||bt()},t("pR").onclick=()=>Hr(0),t("pH").onclick=()=>{t("paus").hidden=!0,bt()},ln.onBack(()=>t("how").hidden?t("paus").hidden?t("shop").hidden?se&&!se.over?(Hr(1),!0):t("home").hidden?(bt(),!0):!1:(t("shop").hidden=!0,bt(),!0):(Hr(0),!0):(t("how").hidden=!0,bt(),!0));let Wh=()=>{var m;Hr(1),(m=ze==null?void 0:ze.suspend)==null||m.call(ze)};ln.onPause(Wh,()=>{var m;return(m=ze==null?void 0:ze.resume)==null?void 0:m.call(ze)}),document.addEventListener("visibilitychange",()=>{document.hidden&&Wh()});let pi=(gf=window.claude)==null?void 0:gf.hot;(xf=pi==null?void 0:pi.snapshot)==null||xf.call(pi,()=>x&&x.phase=="build"?gn():{}),window.fortTest={draw:mn,aim:Ot,world:i,tick(m){X+=m,Ct(m);for(let y of I)y.life-=m,y.vy+=y.g*m,y.x+=y.vx*m,y.y+=y.vy*m,y.body&&(y.a+=m*9);I=I.filter(y=>y.life>0);for(let y of C)y.life-=m,y.y-=m*22;C=C.filter(y=>y.life>0),D=Math.max(0,D-m*22)},get G(){return x},set G(m){x=m},fresh:he,M:R,shop:j,place:Ue,start:xe,step:Ct,fire:Ht,at:Re,PARTS:p,weakest:de,COUNTER:Pe,ui:Cn,home:bt,play:xt,free:ic,mapS:Zt,pickS:N,daily:zh,native:ln,gateStep:_n,gateHud:Gh,set T(m){X=m},get GT(){return se}},pi!=null&&pi.ready?pi.ready(Xh):Xh(pi==null?void 0:pi.data)}
