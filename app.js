(()=>{var Pf=0,Eh=1,If=2;var Ia=1,Lf=2,Cr=3,ms=0,Pn=1,Li=2,Bs=0,Pr=1,Ah=2,Rh=3,Ch=4,Df=5;var ks=100,Nf=101,Uf=102,Ff=103,Of=104,Bf=200,kf=201,zf=202,Gf=203,Ph=204,Ih=205,Vf=206,Hf=207,Wf=208,Xf=209,$f=210,qf=211,Yf=212,Zf=213,Jf=214,Xo=0,$o=1,qo=2,yr=3,Yo=4,Zo=5,Jo=6,Ko=7,Lh=0,Kf=1,jf=2,ei=0,Dh=1,Nh=2,Uh=3,Fh=4,Oh=5,Bh=6,kh=7;var zh=300,zs=301,Ir=302,Sl=303,bl=304,jo=1e3,Ri=1001,Qo=1002,cn=1003,Qf=1004;var La=1005;var Rn=1006,wl=1007;var Ji=1008;var zn=1009,Gh=1010,Vh=1011,Lr=1012,Tl=1013,gi=1014,ni=1015,_i=1016,El=1017,Al=1018,Gs=1020,Hh=35902,Wh=35899,Xh=1021,$h=1022,xi=1023,Yi=1026,Ki=1027,Rl=1028,Cl=1029,gs=1030,Pl=1031;var Il=1033,Da=33776,Na=33777,Ua=33778,Fa=33779,Ll=35840,Dl=35841,Nl=35842,Ul=35843,Fl=36196,Ol=37492,Bl=37496,kl=37488,zl=37489,Oa=37490,Gl=37491,Vl=37808,Hl=37809,Wl=37810,Xl=37811,$l=37812,ql=37813,Yl=37814,Zl=37815,Jl=37816,Kl=37817,jl=37818,Ql=37819,tc=37820,ec=37821,nc=36492,ic=36494,sc=36495,rc=36283,ac=36284,Ba=36285,oc=36286;var aa=2300,tl=2301,Ho=2302,xh=2303,yh=2400,vh=2401,Mh=2402;var td=3200;var lc=0,ed=1,ji="",xn="srgb",oa="srgb-linear",la="linear",ve="srgb";var Wo=7680;var nd=519,id=512,sd=513,rd=514,qh=515,ad=516,od=517,Yh=518,Zh=519,ld=35044;var Jh="300 es",Qn=2e3,vr=2001;function Im(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Lm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ca(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function cd(){let n=ca("canvas");return n.style.display="block",n}var nf={},Mr=null;function Kh(...n){let t="THREE."+n.shift();Mr?Mr("log",t,...n):console.log(t,...n)}function hd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Wt(...n){n=hd(n);let t="THREE."+n.shift();if(Mr)Mr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Xt(...n){n=hd(n);let t="THREE."+n.shift();if(Mr)Mr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ra(...n){let t=n.join(" ");t in nf||(nf[t]=!0,Wt(...n))}function ud(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var fd={[Xo]:Xo,[qo]:Jo,[Yo]:Yo,[yr]:Zo,[$o]:$o,[Jo]:qo,[Ko]:Ko,[Zo]:yr},Ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jc=Math.PI/180,el=180/Math.PI;function ka(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function fe(n,t,e){return Math.max(t,Math.min(e,n))}function Dm(n,t){return(n%t+t)%t}function Kc(n,t,e){return(1-e)*n+e*t}function dd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function jh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nm(n,t){if(t.constructor===Float32Array)return n;let e=jh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Um(n,t){if(t.constructor===Float32Array)return n;let e=jh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var iu=class iu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};iu.prototype.isVector2=!0;var ne=iu,Bn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],p=r[a+1],_=r[a+2],y=r[a+3];if(f!==y||l!==u||c!==p||h!==_){let m=l*u+c*p+h*_+f*y;m<0&&(u=-u,p=-p,_=-_,y=-y,m=-m);let g=1-o;if(m<.9995){let b=Math.acos(m),I=Math.sin(b);g=Math.sin(g*b)/I,o=Math.sin(o*b)/I,l=l*g+u*o,c=c*g+p*o,h=h*g+_*o,f=f*g+y*o}else{l=l*g+u*o,c=c*g+p*o,h=h*g+_*o,f=f*g+y*o;let b=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=b,c*=b,h*=b,f*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],u=r[a+1],p=r[a+2],_=r[a+3];return t[e]=o*_+h*f+l*p-c*u,t[e+1]=l*_+h*u+c*f-o*p,t[e+2]=c*_+h*p+o*u-l*f,t[e+3]=h*_-o*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),u=l(i/2),p=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*p*_,this._y=c*p*f-u*h*_,this._z=c*h*_+u*p*f,this._w=c*h*f-u*p*_;break;case"YXZ":this._x=u*h*f+c*p*_,this._y=c*p*f-u*h*_,this._z=c*h*_-u*p*f,this._w=c*h*f+u*p*_;break;case"ZXY":this._x=u*h*f-c*p*_,this._y=c*p*f+u*h*_,this._z=c*h*_+u*p*f,this._w=c*h*f-u*p*_;break;case"ZYX":this._x=u*h*f-c*p*_,this._y=c*p*f+u*h*_,this._z=c*h*_-u*p*f,this._w=c*h*f+u*p*_;break;case"YZX":this._x=u*h*f+c*p*_,this._y=c*p*f+u*h*_,this._z=c*h*_-u*p*f,this._w=c*h*f-u*p*_;break;case"XZY":this._x=u*h*f-c*p*_,this._y=c*p*f-u*h*_,this._z=c*h*_+u*p*f,this._w=c*h*f+u*p*_;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>f){let p=2*Math.sqrt(1+i-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-i-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},su=class su{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return jc.copy(this).projectOnVector(t),this.sub(jc)}reflect(t){return this.sub(jc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};su.prototype.isVector3=!0;var H=su,jc=new H,sf=new Bn,ru=class ru{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],p=i[5],_=i[8],y=s[0],m=s[3],g=s[6],b=s[1],I=s[4],E=s[7],C=s[2],R=s[5],d=s[8];return r[0]=a*y+o*b+l*C,r[3]=a*m+o*I+l*R,r[6]=a*g+o*E+l*d,r[1]=c*y+h*b+f*C,r[4]=c*m+h*I+f*R,r[7]=c*g+h*E+f*d,r[2]=u*y+p*b+_*C,r[5]=u*m+p*I+_*R,r[8]=u*g+p*E+_*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,p=c*r-a*l,_=e*f+i*u+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return t[0]=f*y,t[1]=(s*c-h*i)*y,t[2]=(o*i-s*a)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=p*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ra("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qc.makeScale(t,e)),this}rotate(t){return ra("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qc.makeRotation(-t)),this}translate(t,e){return ra("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ru.prototype.isMatrix3=!0;var qt=ru,Qc=new qt,rf=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),af=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fm(){let n={enabled:!0,workingColorSpace:oa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ve&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ve&&(s.r=xr(s.r),s.g=xr(s.g),s.b=xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?la:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[oa]:{primaries:t,whitePoint:i,transfer:la,toXYZ:rf,fromXYZ:af,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:t,whitePoint:i,transfer:ve,toXYZ:rf,fromXYZ:af,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),n}var he=Fm();function qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var sr,nl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{sr===void 0&&(sr=ca("canvas")),sr.width=t.width,sr.height=t.height;let s=sr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=sr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ca("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(qi(e[i]/255)*255):e[i]=qi(e[i]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Om=0,Sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=ka(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(th(s[a].image)):r.push(th(s[a]))}else r=th(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function th(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?nl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var Bm=0,eh=new H,Cn=class n extends Ci{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ri,s=Ri,r=Rn,a=Ji,o=xi,l=zn,c=n.DEFAULT_ANISOTROPY,h=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=ka(),this.name="",this.source=new Sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(eh).x}get height(){return this.source.getSize(eh).y}get depth(){return this.source.getSize(eh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jo:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case Qo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jo:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case Qo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=zh;Cn.DEFAULT_ANISOTROPY=1;var au=class au{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],_=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(c+1)/2,E=(p+1)/2,C=(g+1)/2,R=(h+u)/4,d=(f+y)/4,x=(_+m)/4;return I>E&&I>C?I<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(I),s=R/i,r=d/i):E>C?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=R/s,r=x/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=d/r,s=x/r),this.set(i,s,r,e),this}let b=Math.sqrt((m-_)*(m-_)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-_)/b,this.y=(f-y)/b,this.z=(u-h)/b,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};au.prototype.isVector4=!0;var Fe=au,il=class extends Ci{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Cn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Sr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends il{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ha=class extends Cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sl=class extends Cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ml=class Ml{constructor(t,e,i,s,r,a,o,l,c,h,f,u,p,_,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,f,u,p,_,y,m)}set(t,e,i,s,r,a,o,l,c,h,f,u,p,_,y,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=p,g[7]=_,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ml().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/rr.setFromMatrixColumn(t,0).length(),r=1/rr.setFromMatrixColumn(t,1).length(),a=1/rr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*f,_=o*h,y=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+_*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=_+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,_=c*h,y=c*f;e[0]=u+y*o,e[4]=_*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=p*o-_,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,_=c*h,y=c*f;e[0]=u-y*o,e[4]=-a*f,e[8]=_+p*o,e[1]=p+_*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,p=a*f,_=o*h,y=o*f;e[0]=l*h,e[4]=_*c-p,e[8]=u*c+y,e[1]=l*f,e[5]=y*c+u,e[9]=p*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,_=o*l,y=o*c;e[0]=l*h,e[4]=y-u*f,e[8]=_*f+p,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*f+_,e[10]=u-y*f}else if(t.order==="XZY"){let u=a*l,p=a*c,_=o*l,y=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+y,e[5]=a*h,e[9]=p*f-_,e[2]=_*f-p,e[6]=o*h,e[10]=y*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(km,t,zm)}lookAt(t,e,i){let s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),ns.crossVectors(i,Wn),ns.lengthSq()===0&&(Math.abs(i.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),ns.crossVectors(i,Wn)),ns.normalize(),So.crossVectors(Wn,ns),s[0]=ns.x,s[4]=So.x,s[8]=Wn.x,s[1]=ns.y,s[5]=So.y,s[9]=Wn.y,s[2]=ns.z,s[6]=So.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],p=i[13],_=i[2],y=i[6],m=i[10],g=i[14],b=i[3],I=i[7],E=i[11],C=i[15],R=s[0],d=s[4],x=s[8],v=s[12],T=s[1],w=s[5],D=s[9],k=s[13],P=s[2],O=s[6],B=s[10],L=s[14],Y=s[3],W=s[7],j=s[11],rt=s[15];return r[0]=a*R+o*T+l*P+c*Y,r[4]=a*d+o*w+l*O+c*W,r[8]=a*x+o*D+l*B+c*j,r[12]=a*v+o*k+l*L+c*rt,r[1]=h*R+f*T+u*P+p*Y,r[5]=h*d+f*w+u*O+p*W,r[9]=h*x+f*D+u*B+p*j,r[13]=h*v+f*k+u*L+p*rt,r[2]=_*R+y*T+m*P+g*Y,r[6]=_*d+y*w+m*O+g*W,r[10]=_*x+y*D+m*B+g*j,r[14]=_*v+y*k+m*L+g*rt,r[3]=b*R+I*T+E*P+C*Y,r[7]=b*d+I*w+E*O+C*W,r[11]=b*x+I*D+E*B+C*j,r[15]=b*v+I*k+E*L+C*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],_=t[3],y=t[7],m=t[11],g=t[15],b=l*p-c*u,I=o*p-c*f,E=o*u-l*f,C=a*p-c*h,R=a*u-l*h,d=a*f-o*h;return e*(y*b-m*I+g*E)-i*(_*b-m*C+g*R)+s*(_*I-y*C+g*d)-r*(_*E-y*R+m*d)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],_=t[12],y=t[13],m=t[14],g=t[15],b=e*o-i*a,I=e*l-s*a,E=e*c-r*a,C=i*l-s*o,R=i*c-r*o,d=s*c-r*l,x=h*y-f*_,v=h*m-u*_,T=h*g-p*_,w=f*m-u*y,D=f*g-p*y,k=u*g-p*m,P=b*k-I*D+E*w+C*T-R*v+d*x;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/P;return t[0]=(o*k-l*D+c*w)*O,t[1]=(s*D-i*k-r*w)*O,t[2]=(y*d-m*R+g*C)*O,t[3]=(u*R-f*d-p*C)*O,t[4]=(l*T-a*k-c*v)*O,t[5]=(e*k-s*T+r*v)*O,t[6]=(m*E-_*d-g*I)*O,t[7]=(h*d-u*E+p*I)*O,t[8]=(a*D-o*T+c*x)*O,t[9]=(i*T-e*D-r*x)*O,t[10]=(_*R-y*E+g*b)*O,t[11]=(f*E-h*R-p*b)*O,t[12]=(o*v-a*w-l*x)*O,t[13]=(e*w-i*v+s*x)*O,t[14]=(y*I-_*C-m*b)*O,t[15]=(h*C-f*I+u*b)*O,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,p=r*h,_=r*f,y=a*h,m=a*f,g=o*f,b=l*c,I=l*h,E=l*f,C=i.x,R=i.y,d=i.z;return s[0]=(1-(y+g))*C,s[1]=(p+E)*C,s[2]=(_-I)*C,s[3]=0,s[4]=(p-E)*R,s[5]=(1-(u+g))*R,s[6]=(m+b)*R,s[7]=0,s[8]=(_+I)*d,s[9]=(m-b)*d,s[10]=(1-(u+y))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=rr.set(s[0],s[1],s[2]).length(),o=rr.set(s[4],s[5],s[6]).length(),l=rr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),hi.copy(this);let c=1/a,h=1/o,f=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=f,hi.elements[9]*=f,hi.elements[10]*=f,e.setFromRotationMatrix(hi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Qn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),p=(i+s)/(i-s),_,y;if(l)_=r/(a-r),y=a*r/(a-r);else if(o===Qn)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===vr)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Qn,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),p=-(i+s)/(i-s),_,y;if(l)_=1/(a-r),y=a/(a-r);else if(o===Qn)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===vr)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ml.prototype.isMatrix4=!0;var Te=Ml,rr=new H,hi=new Te,km=new H(0,0,0),zm=new H(1,1,1),ns=new H,So=new H,Wn=new H,of=new Te,lf=new Bn,mi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return of.makeRotationFromQuaternion(t),this.setFromRotationMatrix(of,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lf.setFromEuler(this),this.setFromQuaternion(lf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var br=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gm=0,cf=new H,ar=new Bn,Vi=new Te,bo=new H,Qr=new H,Vm=new H,Hm=new Bn,hf=new H(1,0,0),uf=new H(0,1,0),ff=new H(0,0,1),df={type:"added"},Wm={type:"removed"},or={type:"childadded",child:null},nh={type:"childremoved",child:null},hn=class n extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=ka(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new H,e=new mi,i=new Bn,s=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Te},normalMatrix:{value:new qt}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.multiply(ar),this}rotateOnWorldAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.premultiply(ar),this}rotateX(t){return this.rotateOnAxis(hf,t)}rotateY(t){return this.rotateOnAxis(uf,t)}rotateZ(t){return this.rotateOnAxis(ff,t)}translateOnAxis(t,e){return cf.copy(t).applyQuaternion(this.quaternion),this.position.add(cf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hf,t)}translateY(t){return this.translateOnAxis(uf,t)}translateZ(t){return this.translateOnAxis(ff,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?bo.copy(t):bo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(Qr,bo,this.up):Vi.lookAt(bo,Qr,this.up),this.quaternion.setFromRotationMatrix(Vi),s&&(Vi.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(Vi),this.quaternion.premultiply(ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(df),or.child=t,this.dispatchEvent(or),or.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wm),nh.child=t,this.dispatchEvent(nh),nh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(df),or.child=t,this.dispatchEvent(or),or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,t,Vm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,Hm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),p=a(t.animations),_=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};hn.DEFAULT_UP=new H(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var di=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xm={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,_=.005;c.inputState.pinching&&u>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new di;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},wo={h:0,s:0,l:0};function ih(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var te=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=he.workingColorSpace){if(t=Dm(t,1),e=fe(e,0,1),i=fe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=ih(a,r,t+1/3),this.g=ih(a,r,t),this.b=ih(a,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=xn){function i(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){let i=pd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=xr(t.r),this.g=xr(t.g),this.b=xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return he.workingToColorSpace(_n.copy(this),t),Math.round(fe(_n.r*255,0,255))*65536+Math.round(fe(_n.g*255,0,255))*256+Math.round(fe(_n.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(_n.copy(this),e);let i=_n.r,s=_n.g,r=_n.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=xn){he.workingToColorSpace(_n.copy(this),t);let e=_n.r,i=_n.g,s=_n.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(is),this.setHSL(is.h+t,is.s+e,is.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(is),t.getHSL(wo);let i=Kc(is.h,wo.h,e),s=Kc(is.s,wo.s,e),r=Kc(is.l,wo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new te;te.NAMES=pd;var ua=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ui=new H,Hi=new H,sh=new H,Wi=new H,lr=new H,cr=new H,pf=new H,rh=new H,ah=new H,oh=new H,lh=new Fe,ch=new Fe,hh=new Fe,os=class n{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ui.subVectors(t,e),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ui.subVectors(s,e),Hi.subVectors(i,e),sh.subVectors(t,e);let a=ui.dot(ui),o=ui.dot(Hi),l=ui.dot(sh),c=Hi.dot(Hi),h=Hi.dot(sh),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-p-_,_,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wi.x),l.addScaledVector(a,Wi.y),l.addScaledVector(o,Wi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return lh.setScalar(0),ch.setScalar(0),hh.setScalar(0),lh.fromBufferAttribute(t,e),ch.fromBufferAttribute(t,i),hh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(lh,r.x),a.addScaledVector(ch,r.y),a.addScaledVector(hh,r.z),a}static isFrontFacing(t,e,i,s){return ui.subVectors(i,e),Hi.subVectors(t,e),ui.cross(Hi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ui.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),ui.cross(Hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;lr.subVectors(s,i),cr.subVectors(r,i),rh.subVectors(t,i);let l=lr.dot(rh),c=cr.dot(rh);if(l<=0&&c<=0)return e.copy(i);ah.subVectors(t,s);let h=lr.dot(ah),f=cr.dot(ah);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(lr,a);oh.subVectors(t,r);let p=lr.dot(oh),_=cr.dot(oh);if(_>=0&&p<=_)return e.copy(r);let y=p*c-l*_;if(y<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(i).addScaledVector(cr,o);let m=h*_-p*f;if(m<=0&&f-h>=0&&p-_>=0)return pf.subVectors(r,s),o=(f-h)/(f-h+(p-_)),e.copy(s).addScaledVector(pf,o);let g=1/(m+y+u);return a=y*g,o=u*g,e.copy(i).addScaledVector(lr,a).addScaledVector(cr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pi=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fi):fi.fromBufferAttribute(r,a),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),To.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),To.copy(i.boundingBox)),To.applyMatrix4(t.matrixWorld),this.union(To)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ta),Eo.subVectors(this.max,ta),hr.subVectors(t.a,ta),ur.subVectors(t.b,ta),fr.subVectors(t.c,ta),ss.subVectors(ur,hr),rs.subVectors(fr,ur),Ls.subVectors(hr,fr);let e=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Ls.z,Ls.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Ls.z,0,-Ls.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Ls.y,Ls.x,0];return!uh(e,hr,ur,fr,Eo)||(e=[1,0,0,0,1,0,0,0,1],!uh(e,hr,ur,fr,Eo))?!1:(Ao.crossVectors(ss,rs),e=[Ao.x,Ao.y,Ao.z],uh(e,hr,ur,fr,Eo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xi=[new H,new H,new H,new H,new H,new H,new H,new H],fi=new H,To=new Pi,hr=new H,ur=new H,fr=new H,ss=new H,rs=new H,Ls=new H,ta=new H,Eo=new H,Ao=new H,Ds=new H;function uh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ds.fromArray(n,r);let o=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),l=t.dot(Ds),c=e.dot(Ds),h=i.dot(Ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ke=new H,Ro=new ne,$m=0,pi=class extends Ci{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$m++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ld,this.updateRanges=[],this.gpuType=ni,this.version=0,this._normalizationScale=t!==void 0?jh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ro.fromBufferAttribute(this,e),Ro.applyMatrix3(t),this.setXY(e,Ro.x,Ro.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Um(t,this.array)}};var fa=class extends pi{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var da=class extends pi{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ue=class extends pi{constructor(t,e,i){super(new Float32Array(t),e,i)}},qm=new Pi,ea=new H,fh=new H,ls=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):qm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ea.subVectors(t,this.center);let e=ea.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ea,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ea.copy(t.center).add(fh)),this.expandByPoint(ea.copy(t.center).sub(fh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ym=0,jn=new Te,dh=new hn,dr=new H,Xn=new Pi,na=new Pi,ln=new H,ti=class n extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=ka(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Im(t)?da:fa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return jn.makeRotationFromQuaternion(t),this.applyMatrix4(jn),this}rotateX(t){return jn.makeRotationX(t),this.applyMatrix4(jn),this}rotateY(t){return jn.makeRotationY(t),this.applyMatrix4(jn),this}rotateZ(t){return jn.makeRotationZ(t),this.applyMatrix4(jn),this}translate(t,e,i){return jn.makeTranslation(t,e,i),this.applyMatrix4(jn),this}scale(t,e,i){return jn.makeScale(t,e,i),this.applyMatrix4(jn),this}lookAt(t){return dh.lookAt(t),dh.updateMatrix(),this.applyMatrix4(dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ue(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(Xn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];na.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(Xn.min,na.min),Xn.expandByPoint(ln),ln.addVectors(Xn.max,na.max),Xn.expandByPoint(ln)):(Xn.expandByPoint(na.min),Xn.expandByPoint(na.max))}Xn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ln.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ln));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ln.fromBufferAttribute(o,c),l&&(dr.fromBufferAttribute(t,c),ln.add(dr)),s=Math.max(s,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new pi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let v=0;v<i.count;v++)o[v]=new H,l[v]=new H;let h=new H,f=new H,u=new H,p=new ne,_=new ne,y=new ne,m=new H,g=new H;function b(v,T,w){c[v]=c[T]=c[w]=1,h.fromBufferAttribute(i,v),f.fromBufferAttribute(i,T),u.fromBufferAttribute(i,w),p.fromBufferAttribute(r,v),_.fromBufferAttribute(r,T),y.fromBufferAttribute(r,w),f.sub(h),u.sub(h),_.sub(p),y.sub(p);let D=1/(_.x*y.y-y.x*_.y);isFinite(D)&&(m.copy(f).multiplyScalar(y.y).addScaledVector(u,-_.y).multiplyScalar(D),g.copy(u).multiplyScalar(_.x).addScaledVector(f,-y.x).multiplyScalar(D),o[v].add(m),o[T].add(m),o[w].add(m),l[v].add(g),l[T].add(g),l[w].add(g))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let v=0,T=I.length;v<T;++v){let w=I[v],D=w.start,k=w.count;for(let P=D,O=D+k;P<O;P+=3)b(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let E=new H,C=new H,R=new H,d=new H;function x(v){R.fromBufferAttribute(s,v),d.copy(R);let T=o[v];E.copy(T),E.sub(R.multiplyScalar(R.dot(T))).normalize(),C.crossVectors(d,T);let D=C.dot(l[v])<0?-1:1;a.setXYZW(v,E.x,E.y,E.z,D)}for(let v=0,T=i.count;v<T;++v)c[v]&&x(v);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new pi(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H,f=new H;if(t)for(let u=0,p=t.count;u<p;u+=3){let _=t.getX(u+0),y=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),p=0,_=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*h;for(let g=0;g<h;g++)u[_++]=c[p++]}return new pi(u,h,f)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ph=new H,Zm=new H,Jm=new qt,$n=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ph.subVectors(i,e).cross(Zm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(ph),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Jm.getNormalMatrix(t),s=this.coplanarPoint(ph).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Km=0,cs=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=ka(),this.name="",this.type="Material",this.blending=Pr,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ph,this.blendDst=Ih,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wo,this.stencilZFail=Wo,this.stencilZPass=Wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new $n().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ne().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var $i=new H,mh=new H,Co=new H,Po=new H,pa=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($i.copy(this.origin).addScaledVector(this.direction,e),$i.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){mh.copy(t).add(e).multiplyScalar(.5),Co.copy(e).sub(t).normalize(),Po.copy(this.origin).sub(mh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Co),o=Po.dot(this.direction),l=-Po.dot(Co),c=Po.lengthSq(),h=Math.abs(1-a*a),f,u,p,_;if(h>0)if(f=a*l-o,u=a*o-l,_=r*h,f>=0)if(u>=-_)if(u<=_){let y=1/h;f*=y,u*=y,p=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-_?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=_?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(mh).addScaledVector(Co,u),p}intersectSphere(t,e){if(t.radius<0)return null;$i.subVectors(t.center,this.origin);let i=$i.dot(this.direction),s=$i.dot($i)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,$i)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,p=t.z-a.z,_=e.x-a.x,y=e.y-a.y,m=e.z-a.z,g=i.x-a.x,b=i.y-a.y,I=i.z-a.z,E=Math.abs(l),C=Math.abs(c),R=Math.abs(h),d,x,v,T,w,D,k,P,O,B,L,Y;if(E>=C&&E>=R?(v=l,D=f,O=_,Y=g,l>=0?(d=c,x=h,T=u,w=p,k=y,P=m,B=b,L=I):(d=h,x=c,T=p,w=u,k=m,P=y,B=I,L=b)):C>=R?(v=c,D=u,O=y,Y=b,c>=0?(d=h,x=l,T=p,w=f,k=m,P=_,B=I,L=g):(d=l,x=h,T=f,w=p,k=_,P=m,B=g,L=I)):(v=h,D=p,O=m,Y=I,h>=0?(d=l,x=c,T=f,w=u,k=_,P=y,B=g,L=b):(d=c,x=l,T=u,w=f,k=y,P=_,B=b,L=g)),v===0)return null;let W=d/v,j=x/v,rt=1/v,St=T-W*D,It=w-j*D,Q=k-W*O,Mt=P-j*O,Et=B-W*Y,Lt=L-j*Y,yt=Et*Mt-Lt*Q,$t=St*Lt-It*Et,He=Q*It-Mt*St;if(s){if(yt<0||$t<0||He<0)return null}else if((yt<0||$t<0||He<0)&&(yt>0||$t>0||He>0))return null;let Ot=yt+$t+He;if(Ot===0)return null;let ae=rt*(yt*D+$t*O+He*Y);return(Ot>0?ae<0:ae>0)?null:this.at(ae/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tr=class extends cs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=Lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},mf=new Te,Ns=new pa,Io=new ls,gf=new H,Lo=new H,Do=new H,No=new H,gh=new H,Uo=new H,_f=new H,Fo=new H,un=class extends hn{constructor(t=new ti,e=new Tr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Uo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(gh.fromBufferAttribute(f,t),a?Uo.addScaledVector(gh,h):Uo.addScaledVector(gh.sub(e),h))}e.add(Uo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Io.copy(i.boundingSphere),Io.applyMatrix4(r),Ns.copy(t.ray).recast(t.near),!(Io.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(Io,gf)===null||Ns.origin.distanceToSquared(gf)>(t.far-t.near)**2))&&(mf.copy(r).invert(),Ns.copy(t.ray).applyMatrix4(mf),!(i.boundingBox!==null&&Ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ns)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let m=u[_],g=a[m.materialIndex],b=Math.max(m.start,p.start),I=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let E=b,C=I;E<C;E+=3){let R=o.getX(E),d=o.getX(E+1),x=o.getX(E+2);s=Oo(this,g,t,i,c,h,f,R,d,x),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let m=_,g=y;m<g;m+=3){let b=o.getX(m),I=o.getX(m+1),E=o.getX(m+2);s=Oo(this,a,t,i,c,h,f,b,I,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let m=u[_],g=a[m.materialIndex],b=Math.max(m.start,p.start),I=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let E=b,C=I;E<C;E+=3){let R=E,d=E+1,x=E+2;s=Oo(this,g,t,i,c,h,f,R,d,x),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=_,g=y;m<g;m+=3){let b=m,I=m+1,E=m+2;s=Oo(this,a,t,i,c,h,f,b,I,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function jm(n,t,e,i,s,r,a,o){let l;if(t.side===Pn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ms,o),l===null)return null;Fo.copy(o),Fo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Fo);return c<e.near||c>e.far?null:{distance:c,point:Fo.clone(),object:n}}function Oo(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Lo),n.getVertexPosition(l,Do),n.getVertexPosition(c,No);let h=jm(n,t,e,i,Lo,Do,No,_f);if(h){let f=new H;os.getBarycoord(_f,Lo,Do,No,f),s&&(h.uv=os.getInterpolatedAttribute(s,o,l,c,f,new ne)),r&&(h.uv1=os.getInterpolatedAttribute(r,o,l,c,f,new ne)),a&&(h.normal=os.getInterpolatedAttribute(a,o,l,c,f,new H),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new H,materialIndex:0};os.getNormal(Lo,Do,No,u.normal),h.face=u,h.barycoord=f}return h}var ma=class extends Cn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=cn,h=cn,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ga=class extends pi{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},pr=new Te,xf=new Te,Bo=[],yf=new Pi,Qm=new Te,ia=new un,sa=new ls,_a=class extends un{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ga(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Qm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,pr),yf.copy(t.boundingBox).applyMatrix4(pr),this.boundingBox.union(yf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ls),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,pr),sa.copy(t.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(sa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ia.geometry=this.geometry,ia.material=this.material,ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sa.copy(this.boundingSphere),sa.applyMatrix4(i),t.ray.intersectsSphere(sa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pr),xf.multiplyMatrices(i,pr),ia.matrixWorld=xf,ia.raycast(t,Bo);for(let a=0,o=Bo.length;a<o;a++){let l=Bo[a];l.instanceId=r,l.object=this,e.push(l)}Bo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ga(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ma(new Float32Array(s*this.count),s,this.count,Rl,ni));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Us=new ls,t0=new ne(.5,.5),ko=new H,hs=class{constructor(t=new $n,e=new $n,i=new $n,s=new $n,r=new $n,a=new $n){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Qn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],_=r[8],y=r[9],m=r[10],g=r[11],b=r[12],I=r[13],E=r[14],C=r[15];if(s[0].setComponents(c-a,p-h,g-_,C-b).normalize(),s[1].setComponents(c+a,p+h,g+_,C+b).normalize(),s[2].setComponents(c+o,p+f,g+y,C+I).normalize(),s[3].setComponents(c-o,p-f,g-y,C-I).normalize(),i)s[4].setComponents(l,u,m,E).normalize(),s[5].setComponents(c-l,p-u,g-m,C-E).normalize();else if(s[4].setComponents(c-l,p-u,g-m,C-E).normalize(),e===Qn)s[5].setComponents(c+l,p+u,g+m,C+E).normalize();else if(e===vr)s[5].setComponents(l,u,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(t){Us.center.set(0,0,0);let e=t0.distanceTo(t.center);return Us.radius=.7071067811865476+e,Us.applyMatrix4(t.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ko.x=s.normal.x>0?t.max.x:t.min.x,ko.y=s.normal.y>0?t.max.y:t.min.y,ko.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ko)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vf=new Te,rl=class n{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];vf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new hs),i[s].setFromProjectionMatrix(vf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new hs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var xa=class extends Cn{constructor(t=[],e=zs,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Er=class extends Cn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zi=class extends Cn{constructor(t,e,i=gi,s,r,a,o=cn,l=cn,c,h=Yi,f=1){if(h!==Yi&&h!==Ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ya=class extends Zi{constructor(t,e=gi,i=zs,s,r,a=cn,o=cn,l,c=Yi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},va=class extends Cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},kn=class n extends ti{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,p=0;_("z","y","x",-1,-1,i,e,t,a,r,0),_("z","y","x",1,-1,i,e,-t,a,r,1),_("x","z","y",1,1,t,i,e,s,a,2),_("x","z","y",1,-1,t,i,-e,s,a,3),_("x","y","z",1,-1,t,e,i,s,r,4),_("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(f,2));function _(y,m,g,b,I,E,C,R,d,x,v){let T=E/d,w=C/x,D=E/2,k=C/2,P=R/2,O=d+1,B=x+1,L=0,Y=0,W=new H;for(let j=0;j<B;j++){let rt=j*w-k;for(let St=0;St<O;St++){let It=St*T-D;W[y]=It*b,W[m]=rt*I,W[g]=P,c.push(W.x,W.y,W.z),W[y]=0,W[m]=0,W[g]=R>0?1:-1,h.push(W.x,W.y,W.z),f.push(St/d),f.push(1-j/x),L+=1}}for(let j=0;j<x;j++)for(let rt=0;rt<d;rt++){let St=u+rt+O*j,It=u+rt+O*(j+1),Q=u+(rt+1)+O*(j+1),Mt=u+(rt+1)+O*j;l.push(St,It,Mt),l.push(It,Q,Mt),Y+=6}o.addGroup(p,Y,v),p+=Y,u+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Fs=class n extends ti{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],_=0,y=[],m=i/2,g=0;b(),a===!1&&(t>0&&I(!0),e>0&&I(!1)),this.setIndex(h),this.setAttribute("position",new Ue(f,3)),this.setAttribute("normal",new Ue(u,3)),this.setAttribute("uv",new Ue(p,2));function b(){let E=new H,C=new H,R=0,d=(e-t)/i;for(let x=0;x<=r;x++){let v=[],T=x/r,w=T*(e-t)+t;for(let D=0;D<=s;D++){let k=D/s,P=k*l+o,O=Math.sin(P),B=Math.cos(P);C.x=w*O,C.y=-T*i+m,C.z=w*B,f.push(C.x,C.y,C.z),E.set(O,d,B).normalize(),u.push(E.x,E.y,E.z),p.push(k,1-T),v.push(_++)}y.push(v)}for(let x=0;x<s;x++)for(let v=0;v<r;v++){let T=y[v][x],w=y[v+1][x],D=y[v+1][x+1],k=y[v][x+1];(t>0||v!==0)&&(h.push(T,w,k),R+=3),(e>0||v!==r-1)&&(h.push(w,D,k),R+=3)}c.addGroup(g,R,0),g+=R}function I(E){let C=_,R=new ne,d=new H,x=0,v=E===!0?t:e,T=E===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,m*T,0),u.push(0,T,0),p.push(.5,.5),_++;let w=_;for(let D=0;D<=s;D++){let P=D/s*l+o,O=Math.cos(P),B=Math.sin(P);d.x=v*B,d.y=m*T,d.z=v*O,f.push(d.x,d.y,d.z),u.push(0,T,0),R.x=O*.5+.5,R.y=B*.5*T+.5,p.push(R.x,R.y),_++}for(let D=0;D<s;D++){let k=C+D,P=w+D;E===!0?h.push(P,P+1,k):h.push(P+1,P,k),x+=3}c.addGroup(g,x,E===!0?1:2),g+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ma=class n extends Fs{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var us=class n extends ti{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,p=[],_=[],y=[],m=[];for(let g=0;g<h;g++){let b=g*u-a;for(let I=0;I<c;I++){let E=I*f-r;_.push(E,-b,0),y.push(0,0,1),m.push(I/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){let I=b+c*g,E=b+c*(g+1),C=b+1+c*(g+1),R=b+1+c*g;p.push(I,E,R),p.push(E,C,R)}this.setIndex(p),this.setAttribute("position",new Ue(_,3)),this.setAttribute("normal",new Ue(y,3)),this.setAttribute("uv",new Ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Sa=class n extends ti{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=t,u=(e-t)/s,p=new H,_=new ne;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let g=r+m/i*a;p.x=f*Math.cos(g),p.y=f*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),_.x=(p.x/e+1)/2,_.y=(p.y/e+1)/2,h.push(_.x,_.y)}f+=u}for(let y=0;y<s;y++){let m=y*(i+1);for(let g=0;g<i;g++){let b=g+m,I=b,E=b+i+1,C=b+i+2,R=b+1;o.push(I,E,R),o.push(E,C,R)}}this.setIndex(o),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(c,3)),this.setAttribute("uv",new Ue(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ba=class n extends ti{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new H,u=new H,p=[],_=[],y=[],m=[];for(let g=0;g<=i;g++){let b=[],I=g/i,E=a+I*o,C=t*Math.cos(E),R=Math.sqrt(t*t-C*C),d=0;g===0&&a===0?d=.5/e:g===i&&l===Math.PI&&(d=-.5/e);for(let x=0;x<=e;x++){let v=x/e,T=s+v*r;f.x=-R*Math.cos(T),f.y=C,f.z=R*Math.sin(T),_.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),m.push(v+d,1-I),b.push(c++)}h.push(b)}for(let g=0;g<i;g++)for(let b=0;b<e;b++){let I=h[g][b+1],E=h[g][b],C=h[g+1][b],R=h[g+1][b+1];(g!==0||a>0)&&p.push(I,E,R),(g!==i-1||l<Math.PI)&&p.push(E,C,R)}this.setIndex(p),this.setAttribute("position",new Ue(_,3)),this.setAttribute("normal",new Ue(y,3)),this.setAttribute("uv",new Ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ar=class n extends ti{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new H,p=new H,_=new H;for(let y=0;y<=i;y++){let m=a+y/i*o;for(let g=0;g<=s;g++){let b=g/s*r;p.x=(t+e*Math.cos(m))*Math.cos(b),p.y=(t+e*Math.cos(m))*Math.sin(b),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),_.subVectors(p,u).normalize(),h.push(_.x,_.y,_.z),f.push(g/s),f.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=s;m++){let g=(s+1)*y+m-1,b=(s+1)*(y-1)+m-1,I=(s+1)*(y-1)+m,E=(s+1)*y+m;l.push(g,b,E),l.push(b,I,E)}this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Vs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Mf(s))s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Mf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function yn(n){let t={};for(let e=0;e<n.length;e++){let i=Vs(n[e]);for(let s in i)t[s]=i[s]}return t}function Mf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function e0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Qh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var md={clone:Vs,merge:yn},n0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ii=class extends cs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n0,this.fragmentShader=i0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vs(t.uniforms),this.uniformsGroups=e0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new te().setHex(s.value);break;case"v2":this.uniforms[i].value=new ne().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Fe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new qt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Te().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},al=class extends Ii{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Os=class extends cs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lc,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ol=class extends cs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ll=class extends cs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function mr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function zo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var fs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cl=class extends fs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yh,endingEnd:yh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vh:r=t,o=2*e-i;break;case Mh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case vh:a=t,l=2*i-e;break;case Mh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,_=(i-e)/(s-e),y=_*_,m=y*_,g=-u*m+2*u*y-u*_,b=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*_+1,I=(-1-p)*m+(1.5+p)*y+.5*_,E=p*m-p*y;for(let C=0;C!==o;++C)r[C]=g*a[h+C]+b*a[c+C]+I*a[l+C]+E*a[f+C];return r}},hl=class extends fs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},ul=class extends fs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},fl=class extends fs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let _=(i-e)/(s-e),y=1-_;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*_;return r}let u=o*2,p=t-1;for(let _=0;_!==o;++_){let y=a[c+_],m=a[l+_],g=p*u+_*2,b=f[g],I=f[g+1],E=t*u+_*2,C=h[E],R=h[E+1],d=r0(i,e,b,C,s);r[_]=gd(d,y,I,R,m)}return r}};function gd(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function s0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function r0(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=gd(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=s0(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Yn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=mr(e,this.TimeBufferType),this.values=mr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:mr(t.times,Array),values:mr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),zo(t.settings)&&(i.settings={inTangents:mr(t.settings.inTangents,Array),outTangents:mr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new fl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case aa:e=this.InterpolantFactoryMethodDiscrete;break;case tl:e=this.InterpolantFactoryMethodLinear;break;case Ho:e=this.InterpolantFactoryMethodSmooth;break;case xh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Wt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return aa;case this.InterpolantFactoryMethodLinear:return tl;case this.InterpolantFactoryMethodSmooth:return Ho;case this.InterpolantFactoryMethodBezier:return xh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;zo(this.settings)&&(Sf(this.settings.inTangents,t),Sf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;zo(this.settings)&&(bf(this.settings.inTangents,t),bf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Xt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Xt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Lm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ho,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,u=f-i,p=f+i;for(let _=0;_!==i;++_){let y=e[f+_];if(y!==e[u+_]||y!==e[p+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,u=a*i;for(let p=0;p!==i;++p)e[u+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,zo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Sf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function bf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=tl;var ds=class extends Yn{constructor(t,e,i){super(t,e,i)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=aa;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends Yn{constructor(t,e,i,s){super(t,e,i,s)}};dl.prototype.ValueTypeName="color";var pl=class extends Yn{constructor(t,e,i,s){super(t,e,i,s)}};pl.prototype.ValueTypeName="number";var ml=class extends fs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Bn.slerpFlat(r,0,a,c-o,a,c,l);return r}},wa=class extends Yn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ml(this.times,this.values,this.getValueSize(),t)}};wa.prototype.ValueTypeName="quaternion";wa.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Yn{constructor(t,e,i){super(t,e,i)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=aa;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var gl=class extends Yn{constructor(t,e,i,s){super(t,e,i,s)}};gl.prototype.ValueTypeName="vector";var _l=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],_=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_d=new _l,xl=class{constructor(t){this.manager=t!==void 0?t:_d,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};xl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ta=class extends hn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ea=class extends Ta{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},_h=new Te,wf=new H,Tf=new H,yl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hs,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;wf.setFromMatrixPosition(t.matrixWorld),e.position.copy(wf),Tf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Tf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){_h.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(_h,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===vr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(_h)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Go=new H,Vo=new Bn,Ai=new H,Aa=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Go,Vo,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Go,Vo,Ai.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Go,Vo,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Go,Vo,Ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},as=new H,Ef=new ne,Af=new ne,An=class extends Aa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=el*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return el*2*Math.atan(Math.tan(Jc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(as.x,as.y).multiplyScalar(-t/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(as.x,as.y).multiplyScalar(-t/as.z)}getViewSize(t,e){return this.getViewBounds(t,Ef,Af),e.subVectors(Af,Ef)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ra=class extends Aa{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Sh=class extends yl{constructor(){super(new Ra(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ca=class extends Ta{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new Sh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var gr=-90,_r=1,Rr=class extends hn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(gr,_r,t,e);s.layers=this.layers,this.add(s);let r=new An(gr,_r,t,e);r.layers=this.layers,this.add(r);let a=new An(gr,_r,t,e);a.layers=this.layers,this.add(a);let o=new An(gr,_r,t,e);o.layers=this.layers,this.add(o);let l=new An(gr,_r,t,e);l.layers=this.layers,this.add(l);let c=new An(gr,_r,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},vl=class extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var tu="\\[\\]\\.:\\/",a0=new RegExp("["+tu+"]","g"),eu="[^"+tu+"]",o0="[^"+tu.replace("\\.","")+"]",l0=/((?:WC+[\/:])*)/.source.replace("WC",eu),c0=/(WCOD+)?/.source.replace("WCOD",o0),h0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eu),u0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eu),f0=new RegExp("^"+l0+c0+h0+u0+"$"),d0=["material","materials","bones","map"],bh=class{constructor(t,e,i){let s=i||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Le=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(a0,"")}static parseTrackName(t){let e=f0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);d0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=bh;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uM=new Float32Array(1);var Rf=new Te,Pa=class{constructor(t,e,i=0,s=1/0){this.ray=new pa(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Xt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Rf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rf),this}intersectObject(t,e=!0,i=[]){return wh(t,this,i,e),i.sort(Cf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)wh(t[s],this,i,e);return i.sort(Cf),i}};function Cf(n,t){return n.distance-t.distance}function wh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)wh(r[a],t,e,!0)}}var ou=class ou{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};ou.prototype.isMatrix2=!0;var Th=ou;function nu(n,t,e,i){let s=p0(i);switch(e){case Xh:return n*t;case Rl:return n*t/s.components*s.byteLength;case Cl:return n*t/s.components*s.byteLength;case gs:return n*t*2/s.components*s.byteLength;case Pl:return n*t*2/s.components*s.byteLength;case $h:return n*t*3/s.components*s.byteLength;case xi:return n*t*4/s.components*s.byteLength;case Il:return n*t*4/s.components*s.byteLength;case Da:case Na:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ua:case Fa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Dl:case Ul:return Math.max(n,16)*Math.max(t,8)/4;case Ll:case Nl:return Math.max(n,8)*Math.max(t,8)/2;case Fl:case Ol:case kl:case zl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Bl:case Oa:case Gl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case $l:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ql:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case jl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ql:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case tc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ec:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case nc:case ic:case sc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case rc:case ac:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ba:case oc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function p0(n){switch(n){case zn:case Gh:return{byteLength:1,components:1};case Lr:case Vh:case _i:return{byteLength:2,components:1};case El:case Al:return{byteLength:2,components:4};case gi:case Tl:case ni:return{byteLength:4,components:1};case Hh:case Wh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function kd(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function g0(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,h);else{f.sort((p,_)=>p.start-_.start);let u=0;for(let p=1;p<f.length;p++){let _=f[u],y=f[p];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++u,f[u]=y)}f.length=u+1;for(let p=0,_=f.length;p<_;p++){let y=f[p];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var _0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,x0=`#ifdef USE_ALPHAHASH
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
#endif`,y0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,M0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,b0=`#ifdef USE_AOMAP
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
#endif`,w0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,T0=`#ifdef USE_BATCHING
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
#endif`,E0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,R0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,C0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P0=`#ifdef USE_IRIDESCENCE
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
#endif`,I0=`#ifdef USE_BUMPMAP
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
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,O0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,k0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,z0=`#define PI 3.141592653589793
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
} // validated`,G0=`vec3 transformedNormal = objectNormal;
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
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,H0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$0="gl_FragColor = linearToOutputTexel( gl_FragColor );",q0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Y0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ng=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ig=`#ifdef USE_GRADIENTMAP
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
}`,sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,og=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lg=`#ifdef USE_ENVMAP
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
#endif`,cg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ug=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dg=`PhysicalMaterial material;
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
#endif`,pg=`uniform sampler2D dfgLUT;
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
}`,mg=`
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
#endif`,gg=`#if defined( RE_IndirectDiffuse )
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
#endif`,_g=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Eg=`#if defined( USE_POINTS_UV )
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
#endif`,Ag=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lg=`#ifdef USE_MORPHTARGETS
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
#endif`,Dg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ng=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kg=`#ifdef USE_NORMALMAP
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
#endif`,zg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e_=`float getShadowMask() {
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
}`,n_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i_=`#ifdef USE_SKINNING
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
#endif`,s_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r_=`#ifdef USE_SKINNING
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
#endif`,a_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h_=`#ifdef USE_TRANSMISSION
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
#endif`,u_=`#ifdef USE_TRANSMISSION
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
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,g_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,__=`uniform sampler2D t2D;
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
}`,x_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y_=`uniform float backgroundBlurriness;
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
}`,v_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S_=`#include <common>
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
}`,b_=`#if DEPTH_PACKING == 3200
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
}`,w_=`#define DISTANCE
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
}`,T_=`#define DISTANCE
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
}`,E_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R_=`uniform float scale;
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
}`,C_=`uniform vec3 diffuse;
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
}`,P_=`#include <common>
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
}`,I_=`uniform vec3 diffuse;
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
}`,L_=`#define LAMBERT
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
}`,D_=`#define LAMBERT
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
}`,N_=`#define MATCAP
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
}`,U_=`#define MATCAP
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
}`,F_=`#define NORMAL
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
}`,O_=`#define NORMAL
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
}`,B_=`#define PHONG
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
}`,k_=`#define PHONG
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
}`,z_=`#define STANDARD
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
}`,G_=`#define STANDARD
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
}`,V_=`#define TOON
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
}`,H_=`#define TOON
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
}`,W_=`uniform float size;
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
}`,X_=`uniform vec3 diffuse;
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
}`,$_=`#include <common>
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
}`,q_=`uniform vec3 color;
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
}`,Y_=`uniform float rotation;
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
}`,Z_=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:_0,alphahash_pars_fragment:x0,alphamap_fragment:y0,alphamap_pars_fragment:v0,alphatest_fragment:M0,alphatest_pars_fragment:S0,aomap_fragment:b0,aomap_pars_fragment:w0,batching_pars_vertex:T0,batching_vertex:E0,begin_vertex:A0,beginnormal_vertex:R0,bsdfs:C0,iridescence_fragment:P0,bumpmap_pars_fragment:I0,clipping_planes_fragment:L0,clipping_planes_pars_fragment:D0,clipping_planes_pars_vertex:N0,clipping_planes_vertex:U0,color_fragment:F0,color_pars_fragment:O0,color_pars_vertex:B0,color_vertex:k0,common:z0,defaultnormal_vertex:G0,displacementmap_pars_vertex:V0,displacementmap_vertex:H0,emissivemap_fragment:W0,emissivemap_pars_fragment:X0,colorspace_fragment:$0,colorspace_pars_fragment:q0,envmap_fragment:Y0,envmap_common_pars_fragment:Z0,envmap_pars_fragment:J0,envmap_pars_vertex:K0,envmap_physical_pars_fragment:lg,envmap_vertex:j0,fog_vertex:Q0,fog_pars_vertex:tg,fog_fragment:eg,fog_pars_fragment:ng,gradientmap_pars_fragment:ig,lightmap_pars_fragment:sg,lights_lambert_fragment:rg,lights_lambert_pars_fragment:ag,lights_pars_begin:og,lights_toon_fragment:cg,lights_toon_pars_fragment:hg,lights_phong_fragment:ug,lights_phong_pars_fragment:fg,lights_physical_fragment:dg,lights_physical_pars_fragment:pg,lights_fragment_begin:mg,lights_fragment_maps:gg,lights_fragment_end:_g,lightprobes_pars_fragment:xg,logdepthbuf_fragment:yg,logdepthbuf_pars_fragment:vg,logdepthbuf_pars_vertex:Mg,logdepthbuf_vertex:Sg,map_fragment:bg,map_pars_fragment:wg,map_particle_fragment:Tg,map_particle_pars_fragment:Eg,metalnessmap_fragment:Ag,metalnessmap_pars_fragment:Rg,morphinstance_vertex:Cg,morphcolor_vertex:Pg,morphnormal_vertex:Ig,morphtarget_pars_vertex:Lg,morphtarget_vertex:Dg,normal_fragment_begin:Ng,normal_fragment_maps:Ug,normal_pars_fragment:Fg,normal_pars_vertex:Og,normal_vertex:Bg,normalmap_pars_fragment:kg,clearcoat_normal_fragment_begin:zg,clearcoat_normal_fragment_maps:Gg,clearcoat_pars_fragment:Vg,iridescence_pars_fragment:Hg,opaque_fragment:Wg,packing:Xg,premultiplied_alpha_fragment:$g,project_vertex:qg,dithering_fragment:Yg,dithering_pars_fragment:Zg,roughnessmap_fragment:Jg,roughnessmap_pars_fragment:Kg,shadowmap_pars_fragment:jg,shadowmap_pars_vertex:Qg,shadowmap_vertex:t_,shadowmask_pars_fragment:e_,skinbase_vertex:n_,skinning_pars_vertex:i_,skinning_vertex:s_,skinnormal_vertex:r_,specularmap_fragment:a_,specularmap_pars_fragment:o_,tonemapping_fragment:l_,tonemapping_pars_fragment:c_,transmission_fragment:h_,transmission_pars_fragment:u_,uv_pars_fragment:f_,uv_pars_vertex:d_,uv_vertex:p_,worldpos_vertex:m_,background_vert:g_,background_frag:__,backgroundCube_vert:x_,backgroundCube_frag:y_,cube_vert:v_,cube_frag:M_,depth_vert:S_,depth_frag:b_,distance_vert:w_,distance_frag:T_,equirect_vert:E_,equirect_frag:A_,linedashed_vert:R_,linedashed_frag:C_,meshbasic_vert:P_,meshbasic_frag:I_,meshlambert_vert:L_,meshlambert_frag:D_,meshmatcap_vert:N_,meshmatcap_frag:U_,meshnormal_vert:F_,meshnormal_frag:O_,meshphong_vert:B_,meshphong_frag:k_,meshphysical_vert:z_,meshphysical_frag:G_,meshtoon_vert:V_,meshtoon_frag:H_,points_vert:W_,points_frag:X_,shadow_vert:$_,shadow_frag:q_,sprite_vert:Y_,sprite_frag:Z_},wt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Ni={basic:{uniforms:yn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:yn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:yn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:yn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:yn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new te(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:yn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:yn([wt.points,wt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:yn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:yn([wt.common,wt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:yn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:yn([wt.sprite,wt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:yn([wt.common,wt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:yn([wt.lights,wt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Ni.physical={uniforms:yn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var cc={r:0,b:0,g:0},J_=new Te,zd=new qt;zd.set(-1,0,0,0,1,0,0,0,1);function K_(n,t,e,i,s,r){let a=new te(0),o=s===!0?0:1,l,c,h=null,f=0,u=null;function p(b){let I=b.isScene===!0?b.background:null;if(I&&I.isTexture){let E=b.backgroundBlurriness>0;I=t.get(I,E)}return I}function _(b){let I=!1,E=p(b);E===null?m(a,o):E&&E.isColor&&(m(E,1),I=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||I)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(b,I){let E=p(I);E&&E.isCubeTexture?(c===void 0&&(c=new un(new kn(1,1,1),new Ii({name:"BackgroundCubeMaterial",uniforms:Vs(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,R,d){this.matrixWorld.copyPosition(d.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=E,c.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(J_.makeRotationFromEuler(I.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(zd),c.material.toneMapped=he.getTransfer(E.colorSpace)!==ve,(h!==E||f!==E.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=E,f=E.version,u=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new un(new us(2,2),new Ii({name:"BackgroundMaterial",uniforms:Vs(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.toneMapped=he.getTransfer(E.colorSpace)!==ve,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=E,f=E.version,u=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,I){b.getRGB(cc,Qh(n)),e.buffers.color.setClear(cc.r,cc.g,cc.b,I,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,I=1){a.set(b),o=I,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:_,addToRenderList:y,dispose:g}}function j_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(w,D,k,P,O){let B=!1,L=f(w,P,k,D);r!==L&&(r=L,c(r.object)),B=p(w,P,k,O),B&&_(w,P,k,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,E(w,D,k,P),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function h(w){return n.deleteVertexArray(w)}function f(w,D,k,P){let O=P.wireframe===!0,B=i[D.id];B===void 0&&(B={},i[D.id]=B);let L=w.isInstancedMesh===!0?w.id:0,Y=B[L];Y===void 0&&(Y={},B[L]=Y);let W=Y[k.id];W===void 0&&(W={},Y[k.id]=W);let j=W[O];return j===void 0&&(j=u(l()),W[O]=j),j}function u(w){let D=[],k=[],P=[];for(let O=0;O<e;O++)D[O]=0,k[O]=0,P[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:P,object:w,attributes:{},index:null}}function p(w,D,k,P){let O=r.attributes,B=D.attributes,L=0,Y=k.getAttributes();for(let W in Y)if(Y[W].location>=0){let rt=O[W],St=B[W];if(St===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(St=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(St=w.instanceColor)),rt===void 0||rt.attribute!==St||St&&rt.data!==St.data)return!0;L++}return r.attributesNum!==L||r.index!==P}function _(w,D,k,P){let O={},B=D.attributes,L=0,Y=k.getAttributes();for(let W in Y)if(Y[W].location>=0){let rt=B[W];rt===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(rt=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(rt=w.instanceColor));let St={};St.attribute=rt,rt&&rt.data&&(St.data=rt.data),O[W]=St,L++}r.attributes=O,r.attributesNum=L,r.index=P}function y(){let w=r.newAttributes;for(let D=0,k=w.length;D<k;D++)w[D]=0}function m(w){g(w,0)}function g(w,D){let k=r.newAttributes,P=r.enabledAttributes,O=r.attributeDivisors;k[w]=1,P[w]===0&&(n.enableVertexAttribArray(w),P[w]=1),O[w]!==D&&(n.vertexAttribDivisor(w,D),O[w]=D)}function b(){let w=r.newAttributes,D=r.enabledAttributes;for(let k=0,P=D.length;k<P;k++)D[k]!==w[k]&&(n.disableVertexAttribArray(k),D[k]=0)}function I(w,D,k,P,O,B,L){L===!0?n.vertexAttribIPointer(w,D,k,O,B):n.vertexAttribPointer(w,D,k,P,O,B)}function E(w,D,k,P){y();let O=P.attributes,B=k.getAttributes(),L=D.defaultAttributeValues;for(let Y in B){let W=B[Y];if(W.location>=0){let j=O[Y];if(j===void 0&&(Y==="instanceMatrix"&&w.instanceMatrix&&(j=w.instanceMatrix),Y==="instanceColor"&&w.instanceColor&&(j=w.instanceColor)),j!==void 0){let rt=j.normalized,St=j.itemSize,It=t.get(j);if(It===void 0)continue;let Q=It.buffer,Mt=It.type,Et=It.bytesPerElement,Lt=Mt===n.INT||Mt===n.UNSIGNED_INT||j.gpuType===Tl;if(j.isInterleavedBufferAttribute){let yt=j.data,$t=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,He=j.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Ot=0;Ot<W.locationSize;Ot++)g(W.location+Ot,yt.meshPerAttribute);w.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Ot=0;Ot<W.locationSize;Ot++)m(W.location+Ot);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let Ot=0;Ot<W.locationSize;Ot++)I(W.location+Ot,St/W.locationSize,Mt,rt,$t*Et,(He+St/W.locationSize*Ot)*Et,Lt)}else{if(j.isInstancedBufferAttribute){for(let yt=0;yt<W.locationSize;yt++)g(W.location+yt,j.meshPerAttribute);w.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let yt=0;yt<W.locationSize;yt++)m(W.location+yt);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let yt=0;yt<W.locationSize;yt++)I(W.location+yt,St/W.locationSize,Mt,rt,St*Et,St/W.locationSize*yt*Et,Lt)}}else if(L!==void 0){let rt=L[Y];if(rt!==void 0)switch(rt.length){case 2:n.vertexAttrib2fv(W.location,rt);break;case 3:n.vertexAttrib3fv(W.location,rt);break;case 4:n.vertexAttrib4fv(W.location,rt);break;default:n.vertexAttrib1fv(W.location,rt)}}}}b()}function C(){v();for(let w in i){let D=i[w];for(let k in D){let P=D[k];for(let O in P){let B=P[O];for(let L in B)h(B[L].object),delete B[L];delete P[O]}}delete i[w]}}function R(w){if(i[w.id]===void 0)return;let D=i[w.id];for(let k in D){let P=D[k];for(let O in P){let B=P[O];for(let L in B)h(B[L].object),delete B[L];delete P[O]}}delete i[w.id]}function d(w){for(let D in i){let k=i[D];for(let P in k){let O=k[P];if(O[w.id]===void 0)continue;let B=O[w.id];for(let L in B)h(B[L].object),delete B[L];delete O[w.id]}}}function x(w){for(let D in i){let k=i[D],P=w.isInstancedMesh===!0?w.id:0,O=k[P];if(O!==void 0){for(let B in O){let L=O[B];for(let Y in L)h(L[Y].object),delete L[Y];delete O[B]}delete k[P],Object.keys(k).length===0&&delete i[D]}}}function v(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:v,resetDefaultState:T,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfObject:x,releaseStatesOfProgram:d,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function Q_(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function tx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==xi&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let x=d===_i&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==zn&&d!==ni&&!x&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Wt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),I=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),R=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:I,maxFragmentUniforms:E,maxSamples:C,samples:R}}function ex(n){let t=this,e=null,i=0,s=!1,r=!1,a=new $n,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||i!==0||s;return s=u,i=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let _=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let b=r?0:i,I=b*4,E=g.clippingState||null;l.value=E,E=h(_,u,I,p);for(let C=0;C!==I;++C)E[C]=e[C];g.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,p,_){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,_!==!0||m===null){let g=p+y*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let I=0,E=p;I!==y;++I,E+=4)a.copy(f[I]).applyMatrix4(b,o),a.normal.toArray(m,E),m[E+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var Va=class extends qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new xa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kn(5,5,5),r=new Ii({name:"CubemapFromEquirect",uniforms:Vs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:Bs});r.uniforms.tEquirect.value=e;let a=new un(s,r),o=e.minFilter;return e.minFilter===Ji&&(e.minFilter=Rn),new Rr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},xd=256,nx=3,ix=20,Gd=256,Vd=16,sx=3,rx=new H,ax=new te,uc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Rr(1,10,null),this._boxMesh=new un(new kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=rx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,_=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(ax));let m=new Rr(i,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=_,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Md(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(xd,dd(t))}_fromTexture(t,e){t.mapping===zs||t.mapping===Ir?this._setSize(t.image.length===0?xd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=yd(t,!1,!1),i=Math.log2(t)-nx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=yd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===zs||t.mapping===Ir?(this._cubemapMaterial===null&&(this._cubemapMaterial=Md()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ox(),this._integrationMaterial=lx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Vd);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-sx)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Gd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=cx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function yd(n,t,e){return new Va(n,{minFilter:Ji,generateMipmaps:t,type:_i,colorSpace:oa,depthBuffer:e})}function Ha(n,t,e){return new Ii({name:n,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:e,side:Pn,blending:Bs,depthTest:!1,depthWrite:!1})}function ox(){return Ha("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gd}u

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
	`)}function lx(){return Ha("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vd}},`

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
	`)}function cx(){return Ha("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ix}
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
	`)}function vd(){return Ha("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Md(){return Ha("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function hx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Sl||p===bl)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let y=new Va(_.height);return y.fromEquirectangularTexture(n,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,_=p===Sl||p===bl,y=p===zs||p===Ir;if(_||y){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new uc(n)),m=_?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let b=u.image;return _&&b&&b.height>0||y&&b&&l(b)?(i===null&&(i=new uc(n)),m=_?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,p){return p===Sl?u.mapping=zs:p===bl&&(u.mapping=Ir),u}function l(u){let p=0,_=6;for(let y=0;y<_;y++)u[y]!==void 0&&p++;return p===_}function c(u){let p=u.target;p.removeEventListener("dispose",c);let _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function ux(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ra("WebGLRenderer: "+i+" extension not supported."),s}}}function fx(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let y=r.get(_);y&&(t.remove(y),r.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(_){let y=_.attributes;for(let m in y)t.update(y[m],n.ARRAY_BUFFER)}function f(_){let y=_.index,m=_.attributes.position,g=0;if(m===void 0)return;let b=y!==null?y.array.length:m.array.length/3-1,I=m.count>=65535?da:fa,E=new I(Math.ceil(b/3)*6,1),C=E.array;if(y!==null){let d=y.array;g=y.version;for(let x=0,v=0;x<b;x+=3){let T=d[x+0],w=d[x+1],D=d[x+2];C[v++]=T,C[v++]=w,C[v++]=w,C[v++]=D,C[v++]=D,C[v++]=T}}else{g=m.version;for(let d=0,x=0;d<b;d+=3){let v=d+0,T=d+1,w=d+2;C[x++]=v,C[x++]=T,C[x++]=T,C[x++]=w,C[x++]=w,C[x++]=v}}E.version=g;let R=r.get(_);R&&t.remove(R),r.set(_,E)}function u(_){let y=r.get(_);if(y){let m=_.index;m!==null&&y.version<m.version&&f(_)}else f(_);return r.get(_)}function p(){for(let _ in s){let y=s[_].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function dx(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*a),e.update(u,i,1)}function c(f,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,f*a,p),e.update(u,i,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,p);let y=0;for(let m=0;m<p;m++)y+=u[m];e.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function px(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Xt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function mx(n,t,e){let i=new WeakMap,s=new Fe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let v=function(){d.dispose(),i.delete(o),o.removeEventListener("dispose",v)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],I=0;p===!0&&(I=1),_===!0&&(I=2),y===!0&&(I=3);let E=o.attributes.position.count*I,C=1;E>t.maxTextureSize&&(C=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let R=new Float32Array(E*C*4*f),d=new ha(R,E,C,f);d.type=ni,d.needsUpdate=!0;let x=I*4;for(let T=0;T<f;T++){let w=m[T],D=g[T],k=b[T],P=E*C*4*T;for(let O=0;O<w.count;O++){let B=O*x;p===!0&&(s.fromBufferAttribute(w,O),R[P+B+0]=s.x,R[P+B+1]=s.y,R[P+B+2]=s.z,R[P+B+3]=0),_===!0&&(s.fromBufferAttribute(D,O),R[P+B+4]=s.x,R[P+B+5]=s.y,R[P+B+6]=s.z,R[P+B+7]=0),y===!0&&(s.fromBufferAttribute(k,O),R[P+B+8]=s.x,R[P+B+9]=s.y,R[P+B+10]=s.z,R[P+B+11]=k.itemSize===4?s.w:1)}}u={count:f,texture:d,size:new ne(E,C)},i.set(o,u),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function gx(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var _x={[Dh]:"LINEAR_TONE_MAPPING",[Nh]:"REINHARD_TONE_MAPPING",[Uh]:"CINEON_TONE_MAPPING",[Fh]:"ACES_FILMIC_TONE_MAPPING",[Bh]:"AGX_TONE_MAPPING",[kh]:"NEUTRAL_TONE_MAPPING",[Oh]:"CUSTOM_TONE_MAPPING"};function xx(n,t,e,i,s,r){let a=new qn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ti;h.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ue([0,2,0,0,2,0],2));let f=new al({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new un(h,f),p=new Ra(-1,1,1,-1,0,1),_=null,y=null,m=!1,g,b=null,I=[],E=!1;this.setSize=function(C,R){a.setSize(C,R),o!==null&&o.setSize(C,R),l!==null&&l.setSize(C,R);for(let d=0;d<I.length;d++){let x=I[d];x.setSize&&x.setSize(C,R)}},this.setEffects=function(C){I=C,E=I.length>0&&I[0].isRenderPass===!0;let R=a.width,d=a.height;I.length>0&&o===null&&(o=new qn(R,d,{type:_i,depthBuffer:!1,stencilBuffer:!1}),l=new qn(R,d,{type:_i,depthBuffer:!1,stencilBuffer:!1}));let x=s===!0&&I.some(v=>v.needsDepthTexture===!0);x!==(a.depthTexture!==null)&&(x===!0&&c===null&&(c=new Zi(R,d),r===!0&&(c.format=Ki,c.type=Gs)),a.dispose(),a.depthTexture=x?c:null,a.resolveDepthBuffer=x,a.storeMultisampledDepthBuffer=x);for(let v=0;v<I.length;v++){let T=I[v];T.setSize&&T.setSize(R,d),x&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(C,R){if(m||C.toneMapping===ei&&I.length===0)return!1;if(b=R,R!==null){let d=R.width,x=R.height;(a.width!==d||a.height!==x)&&this.setSize(d,x)}return E===!1&&C.setRenderTarget(a),g=C.toneMapping,C.toneMapping=ei,!0},this.hasRenderPass=function(){return E},this.end=function(C,R){C.toneMapping=g,m=!0;let d=a,x=o;for(let v=0;v<I.length;v++){let T=I[v];T.enabled!==!1&&(T.render(C,x,d,R),T.needsSwap!==!1&&(d=x,x=x===o?l:o))}if(_!==C.outputColorSpace||y!==C.toneMapping){_=C.outputColorSpace,y=C.toneMapping,f.defines={},he.getTransfer(_)===ve&&(f.defines.SRGB_TRANSFER="");let v=_x[y];v&&(f.defines[v]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=d.texture,C.setRenderTarget(b),C.render(u,p),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Hd=new Cn,Wd=new Zi(1,1),Xd=new ya(1),$d=new ha,qd=new sl,Yd=new xa,Sd=[],bd=[],wd=new Float32Array(16),Td=new Float32Array(9),Ed=new Float32Array(4);function Nr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Sd[s];if(r===void 0&&(r=new Float32Array(s),Sd[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function tn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function en(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function dc(n,t){let e=bd[t];e===void 0&&(e=new Int32Array(t),bd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function yx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function vx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2fv(this.addr,t),en(e,t)}}function Mx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;n.uniform3fv(this.addr,t),en(e,t)}}function Sx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4fv(this.addr,t),en(e,t)}}function bx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;Ed.set(i),n.uniformMatrix2fv(this.addr,!1,Ed),en(e,i)}}function wx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;Td.set(i),n.uniformMatrix3fv(this.addr,!1,Td),en(e,i)}}function Tx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;wd.set(i),n.uniformMatrix4fv(this.addr,!1,wd),en(e,i)}}function Ex(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ax(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2iv(this.addr,t),en(e,t)}}function Rx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;n.uniform3iv(this.addr,t),en(e,t)}}function Cx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4iv(this.addr,t),en(e,t)}}function Px(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ix(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2uiv(this.addr,t),en(e,t)}}function Lx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;n.uniform3uiv(this.addr,t),en(e,t)}}function Dx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4uiv(this.addr,t),en(e,t)}}function pc(n){return n.version===0&&(n.compareFunction=Zh,n.needsUpdate=!0),n}function Nx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=pc(Wd):r=Hd,e.setTexture2D(t||r,s)}function Ux(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||qd,s)}function Fx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=pc(Xd):r=Yd,e.setTextureCube(t||r,s)}function Ox(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||$d,s)}function Bx(n){switch(n){case 5126:return yx;case 35664:return vx;case 35665:return Mx;case 35666:return Sx;case 35674:return bx;case 35675:return wx;case 35676:return Tx;case 5124:case 35670:return Ex;case 35667:case 35671:return Ax;case 35668:case 35672:return Rx;case 35669:case 35673:return Cx;case 5125:return Px;case 36294:return Ix;case 36295:return Lx;case 36296:return Dx;case 35678:case 36198:case 36298:case 36306:case 35682:return Nx;case 35679:case 36299:case 36307:return Ux;case 35680:case 36300:case 36308:case 36293:return Fx;case 36289:case 36303:case 36311:case 36292:return Ox}}function kx(n,t){n.uniform1fv(this.addr,t)}function zx(n,t){let e=Nr(t,this.size,2);n.uniform2fv(this.addr,e)}function Gx(n,t){let e=Nr(t,this.size,3);n.uniform3fv(this.addr,e)}function Vx(n,t){let e=Nr(t,this.size,4);n.uniform4fv(this.addr,e)}function Hx(n,t){let e=Nr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Wx(n,t){let e=Nr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Xx(n,t){let e=Nr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function $x(n,t){n.uniform1iv(this.addr,t)}function qx(n,t){n.uniform2iv(this.addr,t)}function Yx(n,t){n.uniform3iv(this.addr,t)}function Zx(n,t){n.uniform4iv(this.addr,t)}function Jx(n,t){n.uniform1uiv(this.addr,t)}function Kx(n,t){n.uniform2uiv(this.addr,t)}function jx(n,t){n.uniform3uiv(this.addr,t)}function Qx(n,t){n.uniform4uiv(this.addr,t)}function ty(n,t,e){let i=this.cache,s=t.length,r=dc(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=pc(Wd):a=Hd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ey(n,t,e){let i=this.cache,s=t.length,r=dc(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||qd,r[a])}function ny(n,t,e){let i=this.cache,s=t.length,r=dc(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=pc(Xd):a=Yd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function iy(n,t,e){let i=this.cache,s=t.length,r=dc(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||$d,r[a])}function sy(n){switch(n){case 5126:return kx;case 35664:return zx;case 35665:return Gx;case 35666:return Vx;case 35674:return Hx;case 35675:return Wx;case 35676:return Xx;case 5124:case 35670:return $x;case 35667:case 35671:return qx;case 35668:case 35672:return Yx;case 35669:case 35673:return Zx;case 5125:return Jx;case 36294:return Kx;case 36295:return jx;case 36296:return Qx;case 35678:case 36198:case 36298:case 36306:case 35682:return ty;case 35679:case 36299:case 36307:return ey;case 35680:case 36300:case 36308:case 36293:return ny;case 36289:case 36303:case 36311:case 36292:return iy}}var hu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Bx(e.type)}},uu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sy(e.type)}},fu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},lu=/(\w+)(\])?(\[|\.)?/g;function Ad(n,t){n.seq.push(t),n.map[t.id]=t}function ry(n,t,e){let i=n.name,s=i.length;for(lu.lastIndex=0;;){let r=lu.exec(i),a=lu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ad(e,c===void 0?new hu(o,n,t):new uu(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new fu(o),Ad(e,f)),e=f}}}var Dr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);ry(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Rd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var ay=37297,oy=0;function ly(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Cd=new qt;function cy(n){he._getMatrix(Cd,he.workingColorSpace,n);let t=`mat3( ${Cd.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(n)){case la:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Pd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ly(n.getShaderSource(t),o)}else return r}function hy(n,t){let e=cy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var uy={[Dh]:"Linear",[Nh]:"Reinhard",[Uh]:"Cineon",[Fh]:"ACESFilmic",[Bh]:"AgX",[kh]:"Neutral",[Oh]:"Custom"};function fy(n,t){let e=uy[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var hc=new H;function dy(){he.getLuminanceCoefficients(hc);let n=hc.x.toFixed(4),t=hc.y.toFixed(4),e=hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function py(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function my(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function gy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ga(n){return n!==""}function Id(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ld(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _y=/^[ \t]*#include +<([\w\d./]+)>/gm;function du(n){return n.replace(_y,xy)}function xy(n,t){let e=ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return du(e)}var yy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dd(n){return n.replace(yy,vy)}function vy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nd(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var My={[Ia]:"SHADOWMAP_TYPE_PCF",[Cr]:"SHADOWMAP_TYPE_VSM"};function Sy(n){return My[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var by={[Ir]:"ENVMAP_MODE_REFRACTION"};function wy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":by[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ty={[Lh]:"ENVMAP_BLENDING_MULTIPLY",[Kf]:"ENVMAP_BLENDING_MIX",[jf]:"ENVMAP_BLENDING_ADD"};function Ey(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Ty[n.combine]||"ENVMAP_BLENDING_NONE"}function Ay(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Sy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=wy(e),f=Ey(e),u=py(e),p=my(r),_=s.createProgram(),y,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ga).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ga).join(`
`),m.length>0&&(m+=`
`)):(y=[Nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),m=[Nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?ee.tonemapping_pars_fragment:"",e.toneMapping!==ei?fy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,hy("linearToOutputTexel",e.outputColorSpace),dy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ga).join(`
`)),a=du(a),a=Id(a,e),a=Ld(a,e),o=du(o),o=Id(o,e),o=Ld(o,e),a=Dd(a),o=Dd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===Jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=g+y+a,I=g+m+o,E=Rd(s,s.VERTEX_SHADER,b),C=Rd(s,s.FRAGMENT_SHADER,I);s.attachShader(_,E),s.attachShader(_,C),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(T){if(n.debug.checkShaderErrors){let w=s.getProgramInfoLog(_)||"",D=s.getShaderInfoLog(E)||"",k=s.getShaderInfoLog(C)||"",P=w.trim(),O=D.trim(),B=k.trim(),L=!0,Y=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,E,C);else{let W=Pd(s,E,"vertex"),j=Pd(s,C,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+P+`
`+W+`
`+j)}else P!==""?Wt("WebGLProgram: Program Info Log:",P):(O===""||B==="")&&(Y=!1);Y&&(T.diagnostics={runnable:L,programLog:P,vertexShader:{log:O,prefix:y},fragmentShader:{log:B,prefix:m}})}s.deleteShader(E),s.deleteShader(C),d=new Dr(s,_),x=gy(s,_)}let d;this.getUniforms=function(){return d===void 0&&R(this),d};let x;this.getAttributes=function(){return x===void 0&&R(this),x};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,ay)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=oy++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=C,this}var Ry=0,pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new mu(t),e.set(t,i)),i}},mu=class{constructor(t){this.id=Ry++,this.code=t,this.usedTimes=0}};function Cy(n){return n===gs||n===Oa||n===Ba}function Py(n,t,e,i,s,r){let a=new br,o=new pu,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return l.add(d),d===0?"uv":`uv${d}`}function _(d,x,v,T,w,D){let k=T.fog,P=w.geometry,O=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?T.environment:null,B=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,L=t.get(d.envMap||O,B),Y=u[d.type],W=i.precision;d.precision!==null&&(W=i.getMaxPrecision(d.precision),W!==d.precision&&Wt("WebGLProgram.getParameters:",d.precision,"not supported, using",W,"instead."));let j=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,rt=j!==void 0?j.length:0,St=0;P.morphAttributes.position!==void 0&&(St=1),P.morphAttributes.normal!==void 0&&(St=2),P.morphAttributes.color!==void 0&&(St=3);let It,Q,Mt,Et;if(Y){let vt=Ni[Y];It=vt.vertexShader,Q=vt.fragmentShader}else{It=d.vertexShader,Q=d.fragmentShader;let vt=o.getVertexShaderStage(d),ge=o.getFragmentShaderStage(d);o.update(d,vt,ge),Mt=vt.id,Et=ge.id}let Lt=n.getRenderTarget(),yt=n.state.buffers.depth.getReversed(),$t=w.isInstancedMesh===!0,He=w.isBatchedMesh===!0,Ot=!!d.map,ae=!!d.matcap,me=!!L,Kt=me&&L.isPMREMTexture===!0,qe=!!d.aoMap,De=!!d.lightMap,an=!!d.bumpMap&&d.wireframe===!1,Ee=!!d.normalMap,Nn=!!d.displacementMap,ye=!!d.emissiveMap,dn=!!d.metalnessMap,Tn=!!d.roughnessMap,Un=d.anisotropy>0,z=d.clearcoat>0,Fn=d.diffuseRoughness>0,Pe=d.dispersion>0,Se=d.retroreflectivity>0,xt=d.iridescence>0,We=d.sheen>0,Dt=d.transmission>0,Ht=Un&&!!d.anisotropyMap,A=z&&!!d.clearcoatMap,M=z&&!!d.clearcoatNormalMap,q=z&&!!d.clearcoatRoughnessMap,lt=Fn&&!!d.diffuseRoughnessMap,it=xt&&!!d.iridescenceMap,ct=xt&&!!d.iridescenceThicknessMap,ut=We&&!!d.sheenColorMap,J=We&&!!d.sheenRoughnessMap,tt=!!d.specularMap,mt=!!d.specularColorMap,F=!!d.specularIntensityMap,nt=Dt&&!!d.transmissionMap,K=Dt&&!!d.thicknessMap,pt=!!d.gradientMap,ht=!!d.alphaMap,gt=d.alphaTest>0,Rt=!!d.alphaHash,Jt=!!d.extensions,ot=ei;d.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(ot=n.toneMapping);let Nt=Kt?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Gt={shaderID:Y,shaderType:d.type,shaderName:d.name,vertexShader:It,fragmentShader:Q,defines:d.defines,customVertexShaderID:Mt,customFragmentShaderID:Et,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:W,batching:He,batchingColor:He&&w._colorsTexture!==null,instancing:$t,instancingColor:$t&&w.instanceColor!==null,instancingMorph:$t&&w.morphTexture!==null,outputColorSpace:Lt===null?n.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Ot,matcap:ae,envMap:me,envMapMode:me&&L.mapping,envMapPMREM:Kt,envMapMaxLod:Kt?Nt.length-1:null,envMapSize:Kt?Nt[0].width:null,aoMap:qe,lightMap:De,bumpMap:an,normalMap:Ee,displacementMap:Nn,emissiveMap:ye,normalMapObjectSpace:Ee&&d.normalMapType===ed,normalMapTangentSpace:Ee&&d.normalMapType===lc,packedNormalMap:Ee&&d.normalMapType===lc&&Cy(d.normalMap.format),metalnessMap:dn,roughnessMap:Tn,anisotropy:Un,anisotropyMap:Ht,clearcoat:z,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:q,diffuseRoughness:Fn,diffuseRoughnessMap:lt,dispersion:Pe,retroreflection:Se,iridescence:xt,iridescenceMap:it,iridescenceThicknessMap:ct,sheen:We,sheenColorMap:ut,sheenRoughnessMap:J,specularMap:tt,specularColorMap:mt,specularIntensityMap:F,transmission:Dt,transmissionMap:nt,thicknessMap:K,gradientMap:pt,opaque:d.transparent===!1&&d.blending===Pr&&d.alphaToCoverage===!1,alphaMap:ht,alphaTest:gt,alphaHash:Rt,combine:d.combine,mapUv:Ot&&p(d.map.channel),aoMapUv:qe&&p(d.aoMap.channel),lightMapUv:De&&p(d.lightMap.channel),bumpMapUv:an&&p(d.bumpMap.channel),normalMapUv:Ee&&p(d.normalMap.channel),displacementMapUv:Nn&&p(d.displacementMap.channel),emissiveMapUv:ye&&p(d.emissiveMap.channel),metalnessMapUv:dn&&p(d.metalnessMap.channel),roughnessMapUv:Tn&&p(d.roughnessMap.channel),anisotropyMapUv:Ht&&p(d.anisotropyMap.channel),clearcoatMapUv:A&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:it&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(d.sheenRoughnessMap.channel),specularMapUv:tt&&p(d.specularMap.channel),specularColorMapUv:mt&&p(d.specularColorMap.channel),specularIntensityMapUv:F&&p(d.specularIntensityMap.channel),transmissionMapUv:nt&&p(d.transmissionMap.channel),thicknessMapUv:K&&p(d.thicknessMap.channel),alphaMapUv:ht&&p(d.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Ee||Un),vertexNormals:!!P.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!P.attributes.uv&&(Ot||ht),fog:!!k,useFog:d.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||P.attributes.normal===void 0&&Ee===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:yt,skinning:w.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:St,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:D.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:n.shadowMap.enabled&&v.length>0,shadowMapType:n.shadowMap.type,toneMapping:ot,decodeVideoTexture:Ot&&d.map.isVideoTexture===!0&&he.getTransfer(d.map.colorSpace)===ve,decodeVideoTextureEmissive:ye&&d.emissiveMap.isVideoTexture===!0&&he.getTransfer(d.emissiveMap.colorSpace)===ve,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Li,flipSided:d.side===Pn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Jt&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&d.extensions.multiDraw===!0||He)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function y(d){let x=[];if(d.shaderID?x.push(d.shaderID):(x.push(d.customVertexShaderID),x.push(d.customFragmentShaderID)),d.defines!==void 0)for(let v in d.defines)x.push(v),x.push(d.defines[v]);return d.isRawShaderMaterial===!1&&(m(x,d),g(x,d),x.push(n.outputColorSpace)),x.push(d.customProgramCacheKey),x.join()}function m(d,x){d.push(x.precision),d.push(x.outputColorSpace),d.push(x.envMapMode),d.push(x.envMapPMREM),d.push(x.envMapMaxLod),d.push(x.envMapSize),d.push(x.mapUv),d.push(x.alphaMapUv),d.push(x.lightMapUv),d.push(x.aoMapUv),d.push(x.bumpMapUv),d.push(x.normalMapUv),d.push(x.displacementMapUv),d.push(x.emissiveMapUv),d.push(x.metalnessMapUv),d.push(x.roughnessMapUv),d.push(x.anisotropyMapUv),d.push(x.clearcoatMapUv),d.push(x.clearcoatNormalMapUv),d.push(x.clearcoatRoughnessMapUv),d.push(x.diffuseRoughnessMapUv),d.push(x.iridescenceMapUv),d.push(x.iridescenceThicknessMapUv),d.push(x.sheenColorMapUv),d.push(x.sheenRoughnessMapUv),d.push(x.specularMapUv),d.push(x.specularColorMapUv),d.push(x.specularIntensityMapUv),d.push(x.transmissionMapUv),d.push(x.thicknessMapUv),d.push(x.combine),d.push(x.fogExp2),d.push(x.sizeAttenuation),d.push(x.morphTargetsCount),d.push(x.numSunLights),d.push(x.numDirLights),d.push(x.numPointLights),d.push(x.numSpotLights),d.push(x.numSpotLightMaps),d.push(x.numHemiLights),d.push(x.numRectAreaLights),d.push(x.numSunLightShadows),d.push(x.numDirLightShadows),d.push(x.numPointLightShadows),d.push(x.numSpotLightShadows),d.push(x.numSpotLightShadowsWithMaps),d.push(x.numLightProbes),d.push(x.numLightProbeGrids),d.push(x.shadowMapType),d.push(x.toneMapping),d.push(x.numClippingPlanes),d.push(x.numClipIntersection),d.push(x.depthPacking)}function g(d,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function b(d){let x=u[d.type],v;if(x){let T=Ni[x];v=md.clone(T.uniforms)}else v=d.uniforms;return v}function I(d,x){let v=h.get(x);return v!==void 0?++v.usedTimes:(v=new Ay(n,x,d,s),c.push(v),h.set(x,v)),v}function E(d){if(--d.usedTimes===0){let x=c.indexOf(d);c[x]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function C(d){o.remove(d)}function R(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:b,acquireProgram:I,releaseProgram:E,releaseShaderCache:C,programs:c,dispose:R}}function Iy(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Ly(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Ud(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Fd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,_,y,m,g){let b=n[t];return b===void 0?(b={id:u.id,object:u,geometry:p,material:_,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:m,group:g},n[t]=b):(b.id=u.id,b.object=u,b.geometry=p,b.material=_,b.materialVariant=a(u),b.groupOrder=y,b.renderOrder=u.renderOrder,b.z=m,b.group=g),t++,b}function l(u,p,_,y,m,g,b){b.reversedDepth===!0&&(m=-m);let I=o(u,p,_,y,m,g);_.transmission>0?i.push(I):_.transparent===!0?s.push(I):e.push(I)}function c(u,p,_,y,m,g){let b=o(u,p,_,y,m,g);_.transmission>0?i.unshift(b):_.transparent===!0?s.unshift(b):e.unshift(b)}function h(u,p){e.length>1&&e.sort(u||Ly),i.length>1&&i.sort(p||Ud),s.length>1&&s.sort(p||Ud)}function f(){for(let u=t,p=n.length;u<p;u++){let _=n[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Dy(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Fd,n.set(i,[a])):s>=r.length?(a=new Fd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ny(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new te};break;case"SpotLight":e={position:new H,direction:new H,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function Uy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Fy=0;function Oy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function By(n){let t=new Ny,e=Uy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);let s=new H,r=new Te,a=new Te;function o(c){let h=0,f=0,u=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let p=0,_=0,y=0,m=0,g=0,b=0,I=0,E=0,C=0,R=0,d=0,x=0,v=0,T=0;c.sort(Oy);for(let D=0,k=c.length;D<k;D++){let P=c[D],O=P.color,B=P.intensity,L=P.distance,Y=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===gs?Y=P.shadow.map.texture:Y=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=O.r*B,f+=O.g*B,u+=O.b*B;else if(P.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(P.sh.coefficients[W],B);T++}else if(P.isSunLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,rt=e.get(P);rt.shadowIntensity=j.intensity,rt.shadowBias=j.bias,rt.shadowNormalBias=j.normalBias,rt.shadowRadius=j.radius,rt.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[_]=rt,i.sunShadowMap[_]=Y;let St=j.getViewportCount();for(let It=0;It<St;It++)i.sunShadowMatrix[y+It]=j.getMatrix(It),i.sunShadowCascade[y+It]=j._cascadeData[It];y+=St,_++}i.sun[p]=W,p++}else if(P.isDirectionalLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,rt=e.get(P);rt.shadowIntensity=j.intensity,rt.shadowBias=j.bias,rt.shadowNormalBias=j.normalBias,rt.shadowRadius=j.radius,rt.shadowMapSize=j.mapSize,i.directionalShadow[m]=rt,i.directionalShadowMap[m]=Y,i.directionalShadowMatrix[m]=P.shadow.matrix,C++}i.directional[m]=W,m++}else if(P.isSpotLight){let W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(O).multiplyScalar(B),W.distance=L,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,i.spot[b]=W;let j=P.shadow;if(P.map&&(i.spotLightMap[x]=P.map,x++,j.updateMatrices(P),P.castShadow&&v++),i.spotLightMatrix[b]=j.matrix,P.castShadow){let rt=e.get(P);rt.shadowIntensity=j.intensity,rt.shadowBias=j.bias,rt.shadowNormalBias=j.normalBias,rt.shadowRadius=j.radius,rt.shadowMapSize=j.mapSize,i.spotShadow[b]=rt,i.spotShadowMap[b]=Y,d++}b++}else if(P.isRectAreaLight){let W=t.get(P);W.color.copy(O).multiplyScalar(B),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),i.rectArea[I]=W,I++}else if(P.isPointLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let j=P.shadow,rt=e.get(P);rt.shadowIntensity=j.intensity,rt.shadowBias=j.bias,rt.shadowNormalBias=j.normalBias,rt.shadowRadius=j.radius,rt.shadowMapSize=j.mapSize,rt.shadowCameraNear=j.camera.near,rt.shadowCameraFar=j.camera.far,i.pointShadow[g]=rt,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=P.shadow.matrix,R++}i.point[g]=W,g++}else if(P.isHemisphereLight){let W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(B),W.groundColor.copy(P.groundColor).multiplyScalar(B),i.hemi[E]=W,E++}}I>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let w=i.hash;(w.sunLength!==p||w.directionalLength!==m||w.pointLength!==g||w.spotLength!==b||w.rectAreaLength!==I||w.hemiLength!==E||w.numSunShadows!==_||w.numDirectionalShadows!==C||w.numPointShadows!==R||w.numSpotShadows!==d||w.numSpotMaps!==x||w.numLightProbes!==T)&&(i.sun.length=p,i.directional.length=m,i.spot.length=b,i.rectArea.length=I,i.point.length=g,i.hemi.length=E,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=d,i.spotShadowMap.length=d,i.spotLightMatrix.length=d+x-v,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=v,i.numLightProbes=T,w.sunLength=p,w.directionalLength=m,w.pointLength=g,w.spotLength=b,w.rectAreaLength=I,w.hemiLength=E,w.numSunShadows=_,w.numDirectionalShadows=C,w.numPointShadows=R,w.numSpotShadows=d,w.numSpotMaps=x,w.numLightProbes=T,i.version=Fy++)}function l(c,h){let f=0,u=0,p=0,_=0,y=0,m=0,g=h.matrixWorldInverse;for(let b=0,I=c.length;b<I;b++){let E=c[b];if(E.isSunLight){let C=i.sun[f];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(g),f++}else if(E.isDirectionalLight){let C=i.directional[u];C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),u++}else if(E.isSpotLight){let C=i.spot[_];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),_++}else if(E.isRectAreaLight){let C=i.rectArea[y];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(E.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(E.width*.5,0,0),C.halfHeight.set(0,E.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),y++}else if(E.isPointLight){let C=i.point[p];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(g),p++}else if(E.isHemisphereLight){let C=i.hemi[m];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Od(n){let t=new By(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ky(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Od(n),t.set(s,[o])):r>=a.length?(o=new Od(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var zy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gy=`uniform sampler2D shadow_pass;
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
}`,Vy=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Hy=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Bd=new Te,za=new H,cu=new H;function Wy(n,t,e){let i=new hs,s=new ne,r=new ne,a=new Fe,o=new ol,l=new ll,c={},h=e.maxTextureSize,f={[ms]:Pn,[Pn]:ms,[Li]:Li},u=new Ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:zy,fragmentShader:Gy}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let _=new ti;_.setAttribute("position",new pi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new un(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ia;let g=this.type;this.render=function(R,d,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;this.type===Lf&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ia);let v=n.getRenderTarget(),T=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Bs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let k=g!==this.type;k&&d.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(O=>O.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,O=R.length;P<O;P++){let B=R[P],L=B.shadow;if(L===void 0){Wt("WebGLShadowMap:",B,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let Y=L.getFrameExtents();s.multiply(Y),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,L.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(L.camera._reversedDepth=W,L.map===null||k===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Cr){if(B.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new qn(s.x,s.y,{format:gs,type:_i,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),L.map.texture.name=B.name+".shadowMap",L.map.depthTexture=new Zi(s.x,s.y,ni),L.map.depthTexture.name=B.name+".shadowMapDepth",L.map.depthTexture.format=Yi,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=cn,L.map.depthTexture.magFilter=cn}else B.isPointLight?(L.map=new Va(s.x),L.map.depthTexture=new ya(s.x,gi)):(L.map=new qn(s.x,s.y),L.map.depthTexture=new Zi(s.x,s.y,gi)),L.map.depthTexture.name=B.name+".shadowMap",L.map.depthTexture.format=Yi,this.type===Ia?(L.map.depthTexture.compareFunction=W?Yh:qh,L.map.depthTexture.minFilter=Rn,L.map.depthTexture.magFilter=Rn):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=cn,L.map.depthTexture.magFilter=cn);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let j=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();B.isPointLight!==!0&&L.updateMatrices(B,x);let rt=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:x.layers;for(let St=0;St<j;St++){let It=L.getCamera(St);if(B.isPointLight){let Q=L.camera,Mt=L.matrix,Et=B.distance||Q.far;Et!==Q.far&&(Q.far=Et,Q.updateProjectionMatrix()),za.setFromMatrixPosition(B.matrixWorld),Q.position.copy(za),cu.copy(Q.position),cu.add(Vy[St]),Q.up.copy(Hy[St]),Q.lookAt(cu),Q.updateMatrixWorld(),Mt.makeTranslation(-za.x,-za.y,-za.z),Bd.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),L._frustum.setFromProjectionMatrix(Bd,Q.coordinateSystem,Q.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)n.setRenderTarget(L.map,St),n.clear();else{St===0&&(n.setRenderTarget(L.map),n.clear());let Q=L.getViewport(St);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),D.viewport(a)}i=L.getFrustum(St),E(d,x,It,B,rt,this.type)}L.isPointLightShadow!==!0&&this.type===Cr&&b(L,x),L.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(v,T,w)};function b(R,d){let x=t.update(y);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null?R.mapPass=new qn(s.x,s.y,{format:gs,type:_i}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),u.uniforms.shadow_pass.value=R.map.depthTexture,u.uniforms.resolution.value.set(R.map.width,R.map.height),u.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(d,null,x,u,y,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value.set(R.map.width,R.map.height),p.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(d,null,x,p,y,null)}function I(R,d,x,v){let T=null,w=x.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(w!==void 0)T=w;else if(T=x.isPointLight===!0?l:o,n.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let D=T.uuid,k=d.uuid,P=c[D];P===void 0&&(P={},c[D]=P);let O=P[k];O===void 0&&(O=T.clone(),P[k]=O,d.addEventListener("dispose",C)),T=O}if(T.visible=d.visible,T.wireframe=d.wireframe,v===Cr?T.side=d.shadowSide!==null?d.shadowSide:d.side:T.side=d.shadowSide!==null?d.shadowSide:f[d.side],T.alphaMap=d.alphaMap,T.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,T.map=d.map,T.clipShadows=d.clipShadows,T.clippingPlanes=d.clippingPlanes,T.clipIntersection=d.clipIntersection,T.displacementMap=d.displacementMap,T.displacementScale=d.displacementScale,T.displacementBias=d.displacementBias,T.wireframeLinewidth=d.wireframeLinewidth,T.linewidth=d.linewidth,x.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let D=n.properties.get(T);D.light=x}return T}function E(R,d,x,v,T,w){if(R.visible===!1)return;if(R.layers.test(T)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&w===Cr)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,R.matrixWorld);let P=t.update(R),O=R.material;if(Array.isArray(O)){let B=P.groups;for(let L=0,Y=B.length;L<Y;L++){let W=B[L],j=O[W.materialIndex];if(j&&j.visible){let rt=I(R,j,v,w);R.onBeforeShadow(n,R,d,x,P,rt,W),n.renderBufferDirect(x,null,P,rt,R,W),R.onAfterShadow(n,R,d,x,P,rt,W)}}}else if(O.visible){let B=I(R,O,v,w);R.onBeforeShadow(n,R,d,x,P,B,null),n.renderBufferDirect(x,null,P,B,R,null),R.onAfterShadow(n,R,d,x,P,B,null)}}let k=R.children;for(let P=0,O=k.length;P<O;P++)E(k[P],d,x,v,T,w)}function C(R){R.target.removeEventListener("dispose",C);for(let x in c){let v=c[x],T=R.target.uuid;T in v&&(v[T].dispose(),delete v[T])}}}function Xy(n,t){function e(){let F=!1,nt=new Fe,K=null,pt=new Fe(0,0,0,0);return{setMask:function(ht){K!==ht&&!F&&(n.colorMask(ht,ht,ht,ht),K=ht)},setLocked:function(ht){F=ht},setClear:function(ht,gt,Rt,Jt,ot){ot===!0&&(ht*=Jt,gt*=Jt,Rt*=Jt),nt.set(ht,gt,Rt,Jt),pt.equals(nt)===!1&&(n.clearColor(ht,gt,Rt,Jt),pt.copy(nt))},reset:function(){F=!1,K=null,pt.set(-1,0,0,0)}}}function i(){let F=!1,nt=!1,K=null,pt=null,ht=null;return{setReversed:function(gt){if(nt!==gt){let Rt=t.get("EXT_clip_control");gt?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),nt=gt;let Jt=ht;ht=null,this.setClear(Jt)}},getReversed:function(){return nt},setTest:function(gt){gt?yt(n.DEPTH_TEST):$t(n.DEPTH_TEST)},setMask:function(gt){K!==gt&&!F&&(n.depthMask(gt),K=gt)},setFunc:function(gt){if(nt&&(gt=fd[gt]),pt!==gt){switch(gt){case Xo:n.depthFunc(n.NEVER);break;case $o:n.depthFunc(n.ALWAYS);break;case qo:n.depthFunc(n.LESS);break;case yr:n.depthFunc(n.LEQUAL);break;case Yo:n.depthFunc(n.EQUAL);break;case Zo:n.depthFunc(n.GEQUAL);break;case Jo:n.depthFunc(n.GREATER);break;case Ko:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pt=gt}},setLocked:function(gt){F=gt},setClear:function(gt){ht!==gt&&(ht=gt,nt&&(gt=1-gt),n.clearDepth(gt))},reset:function(){F=!1,K=null,pt=null,ht=null,nt=!1}}}function s(){let F=!1,nt=null,K=null,pt=null,ht=null,gt=null,Rt=null,Jt=null,ot=null;return{setTest:function(Nt){F||(Nt?yt(n.STENCIL_TEST):$t(n.STENCIL_TEST))},setMask:function(Nt){nt!==Nt&&!F&&(n.stencilMask(Nt),nt=Nt)},setFunc:function(Nt,Gt,vt){(K!==Nt||pt!==Gt||ht!==vt)&&(n.stencilFunc(Nt,Gt,vt),K=Nt,pt=Gt,ht=vt)},setOp:function(Nt,Gt,vt){(gt!==Nt||Rt!==Gt||Jt!==vt)&&(n.stencilOp(Nt,Gt,vt),gt=Nt,Rt=Gt,Jt=vt)},setLocked:function(Nt){F=Nt},setClear:function(Nt){ot!==Nt&&(n.clearStencil(Nt),ot=Nt)},reset:function(){F=!1,nt=null,K=null,pt=null,ht=null,gt=null,Rt=null,Jt=null,ot=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,_=[],y=null,m=!1,g=null,b=null,I=null,E=null,C=null,R=null,d=null,x=new te(0,0,0),v=0,T=!1,w=null,D=null,k=null,P=null,O=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,Y=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(W)[1]),L=Y>=1):W.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),L=Y>=2);let j=null,rt={},St=n.getParameter(n.SCISSOR_BOX),It=n.getParameter(n.VIEWPORT),Q=new Fe().fromArray(St),Mt=new Fe().fromArray(It);function Et(F,nt,K,pt){let ht=new Uint8Array(4),gt=n.createTexture();n.bindTexture(F,gt),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Rt=0;Rt<K;Rt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(nt,0,n.RGBA,1,1,pt,0,n.RGBA,n.UNSIGNED_BYTE,ht):n.texImage2D(nt+Rt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ht);return gt}let Lt={};Lt[n.TEXTURE_2D]=Et(n.TEXTURE_2D,n.TEXTURE_2D,1),Lt[n.TEXTURE_CUBE_MAP]=Et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[n.TEXTURE_2D_ARRAY]=Et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Lt[n.TEXTURE_3D]=Et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(n.DEPTH_TEST),a.setFunc(yr),an(!1),Ee(Eh),yt(n.CULL_FACE),qe(Bs);function yt(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function $t(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function He(F,nt){return u[F]!==nt?(n.bindFramebuffer(F,nt),u[F]=nt,F===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=nt),F===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=nt),!0):!1}function Ot(F,nt){let K=_,pt=!1;if(F){K=p.get(nt),K===void 0&&(K=[],p.set(nt,K));let ht=F.textures;if(K.length!==ht.length||K[0]!==n.COLOR_ATTACHMENT0){for(let gt=0,Rt=ht.length;gt<Rt;gt++)K[gt]=n.COLOR_ATTACHMENT0+gt;K.length=ht.length,pt=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,pt=!0);pt&&n.drawBuffers(K)}function ae(F){return y!==F?(n.useProgram(F),y=F,!0):!1}let me={[ks]:n.FUNC_ADD,[Nf]:n.FUNC_SUBTRACT,[Uf]:n.FUNC_REVERSE_SUBTRACT};me[Ff]=n.MIN,me[Of]=n.MAX;let Kt={[Bf]:n.ZERO,[kf]:n.ONE,[zf]:n.SRC_COLOR,[Ph]:n.SRC_ALPHA,[$f]:n.SRC_ALPHA_SATURATE,[Wf]:n.DST_COLOR,[Vf]:n.DST_ALPHA,[Gf]:n.ONE_MINUS_SRC_COLOR,[Ih]:n.ONE_MINUS_SRC_ALPHA,[Xf]:n.ONE_MINUS_DST_COLOR,[Hf]:n.ONE_MINUS_DST_ALPHA,[qf]:n.CONSTANT_COLOR,[Yf]:n.ONE_MINUS_CONSTANT_COLOR,[Zf]:n.CONSTANT_ALPHA,[Jf]:n.ONE_MINUS_CONSTANT_ALPHA};function qe(F,nt,K,pt,ht,gt,Rt,Jt,ot,Nt){if(F===Bs){m===!0&&($t(n.BLEND),m=!1);return}if(m===!1&&(yt(n.BLEND),m=!0),F!==Df){if(F!==g||Nt!==T){if((b!==ks||C!==ks)&&(n.blendEquation(n.FUNC_ADD),b=ks,C=ks),Nt)switch(F){case Pr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ah:n.blendFunc(n.ONE,n.ONE);break;case Rh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ch:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Xt("WebGLState: Invalid blending: ",F);break}else switch(F){case Pr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ah:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Rh:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ch:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",F);break}I=null,E=null,R=null,d=null,x.set(0,0,0),v=0,g=F,T=Nt}return}ht=ht||nt,gt=gt||K,Rt=Rt||pt,(nt!==b||ht!==C)&&(n.blendEquationSeparate(me[nt],me[ht]),b=nt,C=ht),(K!==I||pt!==E||gt!==R||Rt!==d)&&(n.blendFuncSeparate(Kt[K],Kt[pt],Kt[gt],Kt[Rt]),I=K,E=pt,R=gt,d=Rt),(Jt.equals(x)===!1||ot!==v)&&(n.blendColor(Jt.r,Jt.g,Jt.b,ot),x.copy(Jt),v=ot),g=F,T=!1}function De(F,nt){F.side===Li?$t(n.CULL_FACE):yt(n.CULL_FACE);let K=F.side===Pn;nt&&(K=!K),an(K),F.blending===Pr&&F.transparent===!1?qe(Bs):qe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let pt=F.stencilWrite;o.setTest(pt),pt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ye(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?yt(n.SAMPLE_ALPHA_TO_COVERAGE):$t(n.SAMPLE_ALPHA_TO_COVERAGE)}function an(F){w!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),w=F)}function Ee(F){F!==Pf?(yt(n.CULL_FACE),F!==D&&(F===Eh?n.cullFace(n.BACK):F===If?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$t(n.CULL_FACE),D=F}function Nn(F){F!==k&&(L&&n.lineWidth(F),k=F)}function ye(F,nt,K){F?(yt(n.POLYGON_OFFSET_FILL),(P!==nt||O!==K)&&(P=nt,O=K,a.getReversed()&&(nt=-nt,K=-K),n.polygonOffset(nt,K))):$t(n.POLYGON_OFFSET_FILL)}function dn(F){F?yt(n.SCISSOR_TEST):$t(n.SCISSOR_TEST)}function Tn(F){F===void 0&&(F=n.TEXTURE0+B-1),j!==F&&(n.activeTexture(F),j=F)}function Un(F,nt,K){K===void 0&&(j===null?K=n.TEXTURE0+B-1:K=j);let pt=rt[K];pt===void 0&&(pt={type:void 0,texture:void 0},rt[K]=pt),(pt.type!==F||pt.texture!==nt)&&(j!==K&&(n.activeTexture(K),j=K),n.bindTexture(F,nt||Lt[F]),pt.type=F,pt.texture=nt)}function z(){let F=rt[j];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Fn(){try{n.compressedTexImage2D(...arguments)}catch(F){Xt("WebGLState:",F)}}function Pe(){try{n.compressedTexImage3D(...arguments)}catch(F){Xt("WebGLState:",F)}}function Se(){try{n.texSubImage2D(...arguments)}catch(F){Xt("WebGLState:",F)}}function xt(){try{n.texSubImage3D(...arguments)}catch(F){Xt("WebGLState:",F)}}function We(){try{n.compressedTexSubImage2D(...arguments)}catch(F){Xt("WebGLState:",F)}}function Dt(){try{n.compressedTexSubImage3D(...arguments)}catch(F){Xt("WebGLState:",F)}}function Ht(){try{n.texStorage2D(...arguments)}catch(F){Xt("WebGLState:",F)}}function A(){try{n.texStorage3D(...arguments)}catch(F){Xt("WebGLState:",F)}}function M(){try{n.texImage2D(...arguments)}catch(F){Xt("WebGLState:",F)}}function q(){try{n.texImage3D(...arguments)}catch(F){Xt("WebGLState:",F)}}function lt(F){return f[F]!==void 0?f[F]:n.getParameter(F)}function it(F,nt){f[F]!==nt&&(n.pixelStorei(F,nt),f[F]=nt)}function ct(F){Q.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Q.copy(F))}function ut(F){Mt.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),Mt.copy(F))}function J(F,nt){let K=c.get(nt);K===void 0&&(K=new WeakMap,c.set(nt,K));let pt=K.get(F);pt===void 0&&(pt=n.getUniformBlockIndex(nt,F.name),n.uniformBlockBinding(nt,pt,pt),K.set(F,pt))}function tt(F,nt,K){let ht=c.get(nt).get(F);l[ht]!==K&&(n.bindBufferBase(n.UNIFORM_BUFFER,ht,K),l[ht]=K)}function mt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},j=null,rt={},u={},l={},p=new WeakMap,_=[],y=null,m=!1,g=null,b=null,I=null,E=null,C=null,R=null,d=null,x=new te(0,0,0),v=0,T=!1,w=null,D=null,k=null,P=null,O=null,Q.set(0,0,n.canvas.width,n.canvas.height),Mt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:yt,disable:$t,bindFramebuffer:He,drawBuffers:Ot,useProgram:ae,setBlending:qe,setMaterial:De,setFlipSided:an,setCullFace:Ee,setLineWidth:Nn,setPolygonOffset:ye,setScissorTest:dn,activeTexture:Tn,bindTexture:Un,unbindTexture:z,compressedTexImage2D:Fn,compressedTexImage3D:Pe,texImage2D:M,texImage3D:q,pixelStorei:it,getParameter:lt,updateUBOMapping:J,uniformBlockBinding:tt,texStorage2D:Ht,texStorage3D:A,texSubImage2D:Se,texSubImage3D:xt,compressedTexSubImage2D:We,compressedTexSubImage3D:Dt,scissor:ct,viewport:ut,reset:mt}}function $y(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,h=new WeakMap,f=new Set,u,p=new WeakMap,_=new Set,y=new FinalizationRegistry(A=>_.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return m?new OffscreenCanvas(A,M):ca("canvas")}function b(A,M,q){let lt=1,it=Ht(A);if((it.width>q||it.height>q)&&(lt=q/Math.max(it.width,it.height)),lt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ct=Math.floor(lt*it.width),ut=Math.floor(lt*it.height);u===void 0&&(u=g(ct,ut));let J=M?g(ct,ut):u;return J.width=ct,J.height=ut,J.getContext("2d").drawImage(A,0,0,ct,ut),Wt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+ct+"x"+ut+")."),J}else return"data"in A&&Wt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),A;return A}function I(A){return A.generateMipmaps}function E(A){n.generateMipmap(A)}function C(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function R(A,M,q,lt,it,ct=!1){if(A!==null){if(n[A]!==void 0)return n[A];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ut;lt&&(ut=t.get("EXT_texture_norm16"),ut||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=M;if(M===n.RED&&(q===n.FLOAT&&(J=n.R32F),q===n.HALF_FLOAT&&(J=n.R16F),q===n.UNSIGNED_BYTE&&(J=n.R8),q===n.UNSIGNED_SHORT&&ut&&(J=ut.R16_EXT),q===n.SHORT&&ut&&(J=ut.R16_SNORM_EXT)),M===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(J=n.R8UI),q===n.UNSIGNED_SHORT&&(J=n.R16UI),q===n.UNSIGNED_INT&&(J=n.R32UI),q===n.BYTE&&(J=n.R8I),q===n.SHORT&&(J=n.R16I),q===n.INT&&(J=n.R32I)),M===n.RG&&(q===n.FLOAT&&(J=n.RG32F),q===n.HALF_FLOAT&&(J=n.RG16F),q===n.UNSIGNED_BYTE&&(J=n.RG8),q===n.UNSIGNED_SHORT&&ut&&(J=ut.RG16_EXT),q===n.SHORT&&ut&&(J=ut.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(J=n.RG8UI),q===n.UNSIGNED_SHORT&&(J=n.RG16UI),q===n.UNSIGNED_INT&&(J=n.RG32UI),q===n.BYTE&&(J=n.RG8I),q===n.SHORT&&(J=n.RG16I),q===n.INT&&(J=n.RG32I)),M===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(J=n.RGB8UI),q===n.UNSIGNED_SHORT&&(J=n.RGB16UI),q===n.UNSIGNED_INT&&(J=n.RGB32UI),q===n.BYTE&&(J=n.RGB8I),q===n.SHORT&&(J=n.RGB16I),q===n.INT&&(J=n.RGB32I)),M===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),q===n.UNSIGNED_INT&&(J=n.RGBA32UI),q===n.BYTE&&(J=n.RGBA8I),q===n.SHORT&&(J=n.RGBA16I),q===n.INT&&(J=n.RGBA32I)),M===n.RGB&&(q===n.UNSIGNED_SHORT&&ut&&(J=ut.RGB16_EXT),q===n.SHORT&&ut&&(J=ut.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),M===n.RGBA){let tt=ct?la:he.getTransfer(it);q===n.FLOAT&&(J=n.RGBA32F),q===n.HALF_FLOAT&&(J=n.RGBA16F),q===n.UNSIGNED_BYTE&&(J=tt===ve?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&ut&&(J=ut.RGBA16_EXT),q===n.SHORT&&ut&&(J=ut.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function d(A,M){let q;return A?M===null||M===gi||M===Gs?q=n.DEPTH24_STENCIL8:M===ni?q=n.DEPTH32F_STENCIL8:M===Lr&&(q=n.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===gi||M===Gs?q=n.DEPTH_COMPONENT24:M===ni?q=n.DEPTH_COMPONENT32F:M===Lr&&(q=n.DEPTH_COMPONENT16),q}function x(A,M){return I(A)===!0||A.isFramebufferTexture&&A.minFilter!==cn&&A.minFilter!==Rn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function v(A){let M=new WeakRef(A);i.get(A).__ref=M,_.add(M),y.register(A,M,M)}function T(A){let M=i.get(A).__ref;M!==void 0&&(_.delete(M),y.unregister(M))}function w(A){k(A.target)}function D(A){P(A.target)}function k(A){A.removeEventListener("dispose",w),T(A),B(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&f.delete(A)}function P(A){A.removeEventListener("dispose",D),T(A),Y(A)}function O(){for(let A of _){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?P(M):k(M))}_.clear(),f.clear()}function B(A){let M=i.get(A);if(M.__webglInit===void 0)return;let q=A.source,lt=p.get(q);if(lt){let it=lt[M.__cacheKey];it.usedTimes--,it.usedTimes===0&&L(A),Object.keys(lt).length===0&&p.delete(q)}i.remove(A)}function L(A){let M=i.get(A);n.deleteTexture(M.__webglTexture);let q=A.source,lt=p.get(q);delete lt[M.__cacheKey],a.memory.textures--}function Y(A){let M=i.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let q=A.depthTexture;if(q&&q.renderTarget===A&&k(q),A.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(M.__webglFramebuffer[it]))for(let ct=0;ct<M.__webglFramebuffer[it].length;ct++)n.deleteFramebuffer(M.__webglFramebuffer[it][ct]);else n.deleteFramebuffer(M.__webglFramebuffer[it]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[it])}else{if(Array.isArray(M.__webglFramebuffer))for(let it=0;it<M.__webglFramebuffer.length;it++)n.deleteFramebuffer(M.__webglFramebuffer[it]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let it=0;it<M.__webglColorRenderbuffer.length;it++)M.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[it]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let lt=A.textures;for(let it=0,ct=lt.length;it<ct;it++){let ut=i.get(lt[it]);ut.__webglTexture&&(n.deleteTexture(ut.__webglTexture),a.memory.textures--),i.remove(lt[it])}i.remove(A)}let W=0;function j(){W=0}function rt(){return W}function St(A){W=A}function It(){let A=W;return A>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,A}function Q(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function Mt(A,M){let q=i.get(A);if(A.isVideoTexture&&We(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&q.__version!==A.version){let lt=A.image;if(lt===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{De(q,A,M);return}}else A.isExternalTexture&&(q.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+M)}function Et(A,M){let q=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&q.__version!==A.version){De(q,A,M);return}else A.isExternalTexture&&(q.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+M)}function Lt(A,M){let q=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&q.__version!==A.version){De(q,A,M);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+M)}function yt(A,M){let q=i.get(A);if(A.version>0&&q.__version!==A.version){an(q,A,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+M)}let $t={[jo]:n.REPEAT,[Ri]:n.CLAMP_TO_EDGE,[Qo]:n.MIRRORED_REPEAT},He={[cn]:n.NEAREST,[Qf]:n.NEAREST_MIPMAP_NEAREST,[La]:n.NEAREST_MIPMAP_LINEAR,[Rn]:n.LINEAR,[wl]:n.LINEAR_MIPMAP_NEAREST,[Ji]:n.LINEAR_MIPMAP_LINEAR},Ot={[id]:n.NEVER,[Zh]:n.ALWAYS,[sd]:n.LESS,[qh]:n.LEQUAL,[rd]:n.EQUAL,[Yh]:n.GEQUAL,[ad]:n.GREATER,[od]:n.NOTEQUAL};function ae(A,M){if(M.type===ni&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Rn||M.magFilter===wl||M.magFilter===La||M.magFilter===Ji||M.minFilter===Rn||M.minFilter===wl||M.minFilter===La||M.minFilter===Ji)&&Wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,$t[M.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,$t[M.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,$t[M.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,He[M.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,He[M.minFilter]),M.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Ot[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===cn||M.minFilter!==La&&M.minFilter!==Ji||M.type===ni&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function me(A,M){let q=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",w),v(M));let lt=M.source,it=p.get(lt);it===void 0&&(it={},p.set(lt,it));let ct=Q(M);if(ct!==A.__cacheKey){it[ct]===void 0&&(it[ct]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),it[ct].usedTimes++;let ut=it[A.__cacheKey];ut!==void 0&&(it[A.__cacheKey].usedTimes--,ut.usedTimes===0&&L(M)),A.__cacheKey=ct,A.__webglTexture=it[ct].texture}return q}function Kt(A,M,q){return Math.floor(Math.floor(A/q)/M)}function qe(A,M,q,lt){let ct=A.updateRanges;if(ct.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,q,lt,M.data);else{ct.sort((F,nt)=>F.start-nt.start);let ut=0;for(let F=1;F<ct.length;F++){let nt=ct[ut],K=ct[F],pt=nt.start+nt.count,ht=Kt(K.start,M.width,4),gt=Kt(nt.start,M.width,4);K.start<=pt+1&&ht===gt&&Kt(K.start+K.count-1,M.width,4)===ht?nt.count=Math.max(nt.count,K.start+K.count-nt.start):(++ut,ct[ut]=K)}ct.length=ut+1;let J=e.getParameter(n.UNPACK_ROW_LENGTH),tt=e.getParameter(n.UNPACK_SKIP_PIXELS),mt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let F=0,nt=ct.length;F<nt;F++){let K=ct[F],pt=Math.floor(K.start/4),ht=Math.ceil(K.count/4),gt=pt%M.width,Rt=Math.floor(pt/M.width),Jt=ht,ot=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(n.TEXTURE_2D,0,gt,Rt,Jt,ot,q,lt,M.data)}A.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,J),e.pixelStorei(n.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(n.UNPACK_SKIP_ROWS,mt)}}function De(A,M,q){let lt=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(lt=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(lt=n.TEXTURE_3D);let it=me(A,M),ct=M.source;e.bindTexture(lt,A.__webglTexture,n.TEXTURE0+q);let ut=i.get(ct);if(ct.version!==ut.__version||it===!0){if(e.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ot=he.getPrimaries(he.workingColorSpace),Nt=M.colorSpace===ji?null:he.getPrimaries(M.colorSpace),Gt=M.colorSpace===ji||ot===Nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let tt=b(M.image,!1,s.maxTextureSize);tt=Dt(M,tt);let mt=r.convert(M.format,M.colorSpace),F=r.convert(M.type),nt=R(M.internalFormat,mt,F,M.normalized,M.colorSpace,M.isVideoTexture);ae(lt,M);let K,pt=M.mipmaps,ht=M.isVideoTexture!==!0,gt=ut.__version===void 0||it===!0,Rt=ct.dataReady,Jt=x(M,tt);if(M.isDepthTexture)nt=d(M.format===Ki,M.type),gt&&(ht?e.texStorage2D(n.TEXTURE_2D,1,nt,tt.width,tt.height):e.texImage2D(n.TEXTURE_2D,0,nt,tt.width,tt.height,0,mt,F,null));else if(M.isDataTexture)if(pt.length>0){ht&&gt&&e.texStorage2D(n.TEXTURE_2D,Jt,nt,pt[0].width,pt[0].height);for(let ot=0,Nt=pt.length;ot<Nt;ot++)K=pt[ot],ht?Rt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,K.width,K.height,mt,F,K.data):e.texImage2D(n.TEXTURE_2D,ot,nt,K.width,K.height,0,mt,F,K.data);M.generateMipmaps=!1}else ht?(gt&&e.texStorage2D(n.TEXTURE_2D,Jt,nt,tt.width,tt.height),Rt&&qe(M,tt,mt,F)):e.texImage2D(n.TEXTURE_2D,0,nt,tt.width,tt.height,0,mt,F,tt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ht&&gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Jt,nt,pt[0].width,pt[0].height,tt.depth);for(let ot=0,Nt=pt.length;ot<Nt;ot++)if(K=pt[ot],M.format!==xi)if(mt!==null)if(ht){if(Rt)if(M.layerUpdates.size>0){let Gt=nu(K.width,K.height,M.format,M.type);for(let vt of M.layerUpdates){let ge=K.data.subarray(vt*Gt/K.data.BYTES_PER_ELEMENT,(vt+1)*Gt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,vt,K.width,K.height,1,mt,ge)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,K.width,K.height,tt.depth,mt,K.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ot,nt,K.width,K.height,tt.depth,0,K.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Rt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,K.width,K.height,tt.depth,mt,F,K.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ot,nt,K.width,K.height,tt.depth,0,mt,F,K.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ht&&gt&&e.texStorage2D(n.TEXTURE_2D,Jt,nt,pt[0].width,pt[0].height);for(let ot=0,Nt=pt.length;ot<Nt;ot++)K=pt[ot],M.format!==xi?mt!==null?ht?Rt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ot,0,0,K.width,K.height,mt,K.data):e.compressedTexImage2D(n.TEXTURE_2D,ot,nt,K.width,K.height,0,K.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Rt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,K.width,K.height,mt,F,K.data):e.texImage2D(n.TEXTURE_2D,ot,nt,K.width,K.height,0,mt,F,K.data)}else if(M.isDataArrayTexture)if(ht){if(gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Jt,nt,tt.width,tt.height,tt.depth),Rt)if(M.layerUpdates.size>0){let ot=nu(tt.width,tt.height,M.format,M.type);for(let Nt of M.layerUpdates){let Gt=tt.data.subarray(Nt*ot/tt.data.BYTES_PER_ELEMENT,(Nt+1)*ot/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Nt,tt.width,tt.height,1,mt,F,Gt)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,mt,F,tt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,nt,tt.width,tt.height,tt.depth,0,mt,F,tt.data);else if(M.isData3DTexture)ht?(gt&&e.texStorage3D(n.TEXTURE_3D,Jt,nt,tt.width,tt.height,tt.depth),Rt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,mt,F,tt.data)):e.texImage3D(n.TEXTURE_3D,0,nt,tt.width,tt.height,tt.depth,0,mt,F,tt.data);else if(M.isFramebufferTexture){if(gt)if(ht)e.texStorage2D(n.TEXTURE_2D,Jt,nt,tt.width,tt.height);else{let ot=tt.width,Nt=tt.height;for(let Gt=0;Gt<Jt;Gt++)e.texImage2D(n.TEXTURE_2D,Gt,nt,ot,Nt,0,mt,F,null),ot>>=1,Nt>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){let ot=n.canvas;if(ot.hasAttribute("layoutsubtree")||ot.setAttribute("layoutsubtree","true"),tt.parentNode!==ot){ot.appendChild(tt),f.add(M),ot.onpaint=Nt=>{let Gt=Nt.changedElements;for(let vt of f)Gt.includes(vt.image)&&(vt.needsUpdate=!0)},ot.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,tt);else{let Gt=n.RGBA,vt=n.RGBA,ge=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Gt,vt,ge,tt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(pt.length>0){if(ht&&gt){let ot=Ht(pt[0]);e.texStorage2D(n.TEXTURE_2D,Jt,nt,ot.width,ot.height)}for(let ot=0,Nt=pt.length;ot<Nt;ot++)K=pt[ot],ht?Rt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,mt,F,K):e.texImage2D(n.TEXTURE_2D,ot,nt,mt,F,K);M.generateMipmaps=!1}else if(ht){if(gt){let ot=Ht(tt);e.texStorage2D(n.TEXTURE_2D,Jt,nt,ot.width,ot.height)}Rt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,F,tt)}else e.texImage2D(n.TEXTURE_2D,0,nt,mt,F,tt);I(M)&&M.mipmapsAutoUpdate===!0&&E(lt),ut.__version=ct.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function an(A,M,q){if(M.image.length!==6)return;let lt=me(A,M),it=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+q);let ct=i.get(it);if(it.version!==ct.__version||lt===!0){e.activeTexture(n.TEXTURE0+q);let ut=he.getPrimaries(he.workingColorSpace),J=M.colorSpace===ji?null:he.getPrimaries(M.colorSpace),tt=M.colorSpace===ji||ut===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let mt=M.isCompressedTexture||M.image[0].isCompressedTexture,F=M.image[0]&&M.image[0].isDataTexture,nt=[];for(let vt=0;vt<6;vt++)!mt&&!F?nt[vt]=b(M.image[vt],!0,s.maxCubemapSize):nt[vt]=F?M.image[vt].image:M.image[vt],nt[vt]=Dt(M,nt[vt]);let K=nt[0],pt=r.convert(M.format,M.colorSpace),ht=r.convert(M.type),gt=R(M.internalFormat,pt,ht,M.normalized,M.colorSpace),Rt=M.isVideoTexture!==!0,Jt=ct.__version===void 0||lt===!0,ot=it.dataReady,Nt=x(M,K);ae(n.TEXTURE_CUBE_MAP,M);let Gt;if(M.isDepthTexture){if(gt=d(M.format===Ki,M.type),Jt)if(Rt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,gt,K.width,K.height);else for(let vt=0;vt<6;vt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,gt,K.width,K.height,0,pt,ht,null)}else if(mt){Rt&&Jt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,gt,K.width,K.height);for(let vt=0;vt<6;vt++){Gt=nt[vt].mipmaps;for(let ge=0;ge<Gt.length;ge++){let pe=Gt[ge];M.format!==xi?pt!==null?Rt?ot&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ge,0,0,pe.width,pe.height,pt,pe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ge,gt,pe.width,pe.height,0,pe.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ge,0,0,pe.width,pe.height,pt,ht,pe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ge,gt,pe.width,pe.height,0,pt,ht,pe.data)}}}else{if(Gt=M.mipmaps,Rt&&Jt){Gt.length>0&&Nt++;let vt=Ht(nt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,gt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(F){Rt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,nt[vt].width,nt[vt].height,pt,ht,nt[vt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,gt,nt[vt].width,nt[vt].height,0,pt,ht,nt[vt].data);for(let ge=0;ge<Gt.length;ge++){let On=Gt[ge].image[vt].image;Rt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ge+1,0,0,On.width,On.height,pt,ht,On.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ge+1,gt,On.width,On.height,0,pt,ht,On.data)}}else{Rt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,pt,ht,nt[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,gt,pt,ht,nt[vt]);for(let ge=0;ge<Gt.length;ge++){let pe=Gt[ge];Rt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ge+1,0,0,pt,ht,pe.image[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ge+1,gt,pt,ht,pe.image[vt])}}}I(M)&&M.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),ct.__version=it.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Ee(A,M,q,lt,it,ct){let ut=r.convert(q.format,q.colorSpace),J=r.convert(q.type),tt=R(q.internalFormat,ut,J,q.normalized,q.colorSpace),mt=i.get(M),F=i.get(q);if(F.__renderTarget=M,!mt.__hasExternalTextures){let nt=Math.max(1,M.width>>ct),K=Math.max(1,M.height>>ct);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,ct,tt,nt,K,M.depth,0,ut,J,null):e.texImage2D(it,ct,tt,nt,K,0,ut,J,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),xt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,it,F.__webglTexture,0,Se(M)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,lt,it,F.__webglTexture,ct),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Nn(A,M,q){if(n.bindRenderbuffer(n.RENDERBUFFER,A),M.depthBuffer){let lt=M.depthTexture,it=lt&&lt.isDepthTexture?lt.type:null,ct=d(M.stencilBuffer,it),ut=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xt(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(M),ct,M.width,M.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(M),ct,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ct,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,A)}else{let lt=M.textures;for(let it=0;it<lt.length;it++){let ct=lt[it],ut=r.convert(ct.format,ct.colorSpace),J=r.convert(ct.type),tt=R(ct.internalFormat,ut,J,ct.normalized,ct.colorSpace);xt(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(M),tt,M.width,M.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(M),tt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,tt,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ye(A,M,q){let lt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(M.depthTexture);it.__renderTarget=M;let ct=lt?M.depthTexture.image[0]:M.depthTexture.image;(!it.__webglTexture||ct.width!==M.width||ct.height!==M.height)&&(ct.width=M.width,ct.height=M.height,M.depthTexture.needsUpdate=!0),lt?yt(M.depthTexture,0):Mt(M.depthTexture,0);let ut=it.__webglTexture,J=Se(M),tt=lt?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,mt=M.depthTexture.format===Ki?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===Yi)xt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,tt,ut,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,mt,tt,ut,0);else if(M.depthTexture.format===Ki)xt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,tt,ut,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,mt,tt,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dn(A){let M=i.get(A),q=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let lt=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),lt){let it=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,lt.removeEventListener("dispose",it)};lt.addEventListener("dispose",it),M.__depthDisposeCallback=it}M.__boundDepthTexture=lt}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(q)for(let lt=0;lt<6;lt++)ye(M.__webglFramebuffer[lt],A,lt);else A.texture.mipmaps.length>0?ye(M.__webglFramebuffer[0],A,0):ye(M.__webglFramebuffer,A,0);else if(q){M.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[lt]),M.__webglDepthbuffer[lt]===void 0)M.__webglDepthbuffer[lt]=n.createRenderbuffer(),Nn(M.__webglDepthbuffer[lt],A,!1);else{let it=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=M.__webglDepthbuffer[lt];n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,ct)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Nn(M.__webglDepthbuffer,A,!1);else{let it=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,ct)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Tn(A,M,q){let lt=i.get(A);M!==void 0&&Ee(lt.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&dn(A)}function Un(A){let M=A.texture,q=i.get(A),lt=i.get(M);A.addEventListener("dispose",D),v(A);let it=A.textures,ct=A.isWebGLCubeRenderTarget===!0,ut=it.length>1;if(ut||(lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture()),lt.__version=M.version,a.memory.textures++),ct){q.__webglFramebuffer=[];for(let J=0;J<6;J++)if(M.mipmaps.length>0){q.__webglFramebuffer[J]=[];for(let tt=0;tt<M.mipmaps.length;tt++)q.__webglFramebuffer[J][tt]=n.createFramebuffer()}else q.__webglFramebuffer[J]=n.createFramebuffer()}else{if(M.mipmaps.length>0){q.__webglFramebuffer=[];for(let J=0;J<M.mipmaps.length;J++)q.__webglFramebuffer[J]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(ut)for(let J=0,tt=it.length;J<tt;J++){let mt=i.get(it[J]);mt.__webglTexture===void 0&&(mt.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&xt(A)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let J=0;J<it.length;J++){let tt=it[J];q.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[J]);let mt=r.convert(tt.format,tt.colorSpace),F=r.convert(tt.type),nt=R(tt.internalFormat,mt,F,tt.normalized,tt.colorSpace,A.isXRRenderTarget===!0),K=Se(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,nt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,q.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),Nn(q.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ct){e.bindTexture(n.TEXTURE_CUBE_MAP,lt.__webglTexture),ae(n.TEXTURE_CUBE_MAP,M);for(let J=0;J<6;J++)if(M.mipmaps.length>0)for(let tt=0;tt<M.mipmaps.length;tt++)Ee(q.__webglFramebuffer[J][tt],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,tt);else Ee(q.__webglFramebuffer[J],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);I(M)?E(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let J=0,tt=it.length;J<tt;J++){let mt=it[J],F=i.get(mt),nt=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(nt=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,F.__webglTexture),ae(nt,mt),Ee(q.__webglFramebuffer,A,mt,n.COLOR_ATTACHMENT0+J,nt,0),I(mt)&&E(nt)}e.unbindTexture()}else{let J=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,lt.__webglTexture),ae(J,M),M.mipmaps.length>0)for(let tt=0;tt<M.mipmaps.length;tt++)Ee(q.__webglFramebuffer[tt],A,M,n.COLOR_ATTACHMENT0,J,tt);else Ee(q.__webglFramebuffer,A,M,n.COLOR_ATTACHMENT0,J,0);I(M)?E(J):M.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&dn(A)}function z(A){let M=A.textures;for(let q=0,lt=M.length;q<lt;q++){let it=M[q];if(I(it)&&it.mipmapsAutoUpdate===!0){let ct=C(A),ut=i.get(it).__webglTexture;e.bindTexture(ct,ut),E(ct),e.unbindTexture()}}}let Fn=[];function Pe(A){if(A.samples>0){if(xt(A)===!1){let M=A.textures,q=A.width,lt=A.height,it=n.COLOR_BUFFER_BIT,ct=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=i.get(A),J=M.length>1;if(J)for(let mt=0;mt<M.length;mt++)e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let mt=0;mt<M.length;mt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ut.__webglColorRenderbuffer[mt]);let F=i.get(M[mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,F,0)}n.blitFramebuffer(0,0,q,lt,0,0,q,lt,it,n.NEAREST),l===!0&&(Fn.length=0,Fn.push(n.COLOR_ATTACHMENT0+mt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Fn.push(ct),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Fn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let mt=0;mt<M.length;mt++){e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,ut.__webglColorRenderbuffer[mt]);let F=i.get(M[mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,F,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let M=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Se(A){return Math.min(s.maxSamples,A.samples)}function xt(A){let M=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function We(A){let M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function Dt(A,M){let q=A.colorSpace,lt=A.format,it=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||q!==oa&&q!==ji&&(he.getTransfer(q)===ve?(lt!==xi||it!==zn)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",q)),M}function Ht(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=It,this.resetTextureUnits=j,this.getTextureUnits=rt,this.setTextureUnits=St,this.setTexture2D=Mt,this.setTexture2DArray=Et,this.setTexture3D=Lt,this.setTextureCube=yt,this.rebindTextures=Tn,this.setupRenderTarget=Un,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=dn,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=xt,this.dispose=O}function qy(n,t){function e(i,s=ji){let r,a=he.getTransfer(s);if(i===zn)return n.UNSIGNED_BYTE;if(i===El)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Al)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gh)return n.BYTE;if(i===Vh)return n.SHORT;if(i===Lr)return n.UNSIGNED_SHORT;if(i===Tl)return n.INT;if(i===gi)return n.UNSIGNED_INT;if(i===ni)return n.FLOAT;if(i===_i)return n.HALF_FLOAT;if(i===Xh)return n.ALPHA;if(i===$h)return n.RGB;if(i===xi)return n.RGBA;if(i===Yi)return n.DEPTH_COMPONENT;if(i===Ki)return n.DEPTH_STENCIL;if(i===Rl)return n.RED;if(i===Cl)return n.RED_INTEGER;if(i===gs)return n.RG;if(i===Pl)return n.RG_INTEGER;if(i===Il)return n.RGBA_INTEGER;if(i===Da||i===Na||i===Ua||i===Fa)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ll||i===Dl||i===Nl||i===Ul)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fl||i===Ol||i===Bl||i===kl||i===zl||i===Oa||i===Gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Fl||i===Ol)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Bl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===kl)return r.COMPRESSED_R11_EAC;if(i===zl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Oa)return r.COMPRESSED_RG11_EAC;if(i===Gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Vl||i===Hl||i===Wl||i===Xl||i===$l||i===ql||i===Yl||i===Zl||i===Jl||i===Kl||i===jl||i===Ql||i===tc||i===ec)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Vl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$l)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ql)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Kl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ql)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===tc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ec)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===nc||i===ic||i===sc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===nc)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rc||i===ac||i===Ba||i===oc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===rc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Yy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zy=`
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

}`,gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new va(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ii({vertexShader:Yy,fragmentShader:Zy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new un(new us(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_u=class extends Ci{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,_=null,y=typeof XRWebGLBinding<"u",m=new gu,g={},b=e.getContextAttributes(),I=null,E=null,C=[],R=[],d=new ne,x=null,v=null,T=new An;T.viewport=new Fe;let w=new An;w.viewport=new Fe;let D=[T,w],k=new vl,P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let Mt=C[Q];return Mt===void 0&&(Mt=new wr,C[Q]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(Q){let Mt=C[Q];return Mt===void 0&&(Mt=new wr,C[Q]=Mt),Mt.getGripSpace()},this.getHand=function(Q){let Mt=C[Q];return Mt===void 0&&(Mt=new wr,C[Q]=Mt),Mt.getHandSpace()};function B(Q){let Mt=R.indexOf(Q.inputSource);if(Mt===-1)return;let Et=C[Mt];Et!==void 0&&(Et.update(Q.inputSource,Q.frame,c||a),Et.dispatchEvent({type:Q.type,data:Q.inputSource}))}function L(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",Y);for(let Q=0;Q<C.length;Q++){let Mt=R[Q];Mt!==null&&(R[Q]=null,C[Q].disconnect(Mt))}P=null,O=null,m.reset();for(let Q in g)delete g[Q];if(t.setRenderTarget(I),p=null,u=null,f=null,s=null,E=null,It.stop(),i.isPresenting=!1,t.setPixelRatio(x),t.setSize(d.width,d.height,!1),v!==null){let Q=v.camera;Q.fov=v.fov,Q.zoom=v.zoom,Q.updateProjectionMatrix(),v=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(I=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",L),s.addEventListener("inputsourceschange",Y),b.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(d),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Lt=null,yt=null;b.depth&&(yt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=b.stencil?Ki:Yi,Lt=b.stencil?Gs:gi);let $t={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer($t),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),E=new qn(u.textureWidth,u.textureHeight,{format:xi,type:zn,depthTexture:new Zi(u.textureWidth,u.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Et={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new qn(p.framebufferWidth,p.framebufferHeight,{format:xi,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),It.setContext(s),It.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(Q){for(let Mt=0;Mt<Q.removed.length;Mt++){let Et=Q.removed[Mt],Lt=R.indexOf(Et);Lt>=0&&(R[Lt]=null,C[Lt].disconnect(Et))}for(let Mt=0;Mt<Q.added.length;Mt++){let Et=Q.added[Mt],Lt=R.indexOf(Et);if(Lt===-1){for(let $t=0;$t<C.length;$t++)if($t>=R.length){R.push(Et),Lt=$t;break}else if(R[$t]===null){R[$t]=Et,Lt=$t;break}if(Lt===-1)break}let yt=C[Lt];yt&&yt.connect(Et)}}function W(Q,Mt){Mt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(Mt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let Mt=Q.near,Et=Q.far;m.texture!==null&&(m.depthNear>0&&(Mt=m.depthNear),m.depthFar>0&&(Et=m.depthFar)),k.near=w.near=T.near=Mt,k.far=w.far=T.far=Et,(P!==k.near||O!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),P=k.near,O=k.far),k.layers.mask=Q.layers.mask|6,T.layers.mask=k.layers.mask&-5,w.layers.mask=k.layers.mask&-3;let Lt=Q.parent,yt=k.cameras;W(k,Lt);for(let $t=0;$t<yt.length;$t++)W(yt[$t],Lt);k.projectionMatrix.copy(T.projectionMatrix),k.projectionMatrixInverse.copy(T.projectionMatrixInverse),v===null&&Q.isPerspectiveCamera&&(v={camera:Q,fov:Q.fov,zoom:Q.zoom}),j(Q,k,Lt)};function j(Q,Mt,Et){Et===null?Q.matrix.copy(Mt.matrixWorld):(Q.matrix.copy(Et.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(Mt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(Mt.projectionMatrix),Q.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=el*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(Q){return g[Q]};let rt=null;function St(Q,Mt){if(h=Mt.getViewerPose(c||a),_=Mt,h!==null){let Et=h.views;p!==null&&(t.setRenderTargetFramebuffer(E,p.framebuffer),t.setRenderTarget(E));let Lt=!1;Et.length!==k.cameras.length&&(k.cameras.length=0,Lt=!0);for(let Ot=0;Ot<Et.length;Ot++){let ae=Et[Ot],me=null;if(p!==null)me=p.getViewport(ae);else{let qe=f.getViewSubImage(u,ae);me=qe.viewport,Ot===0&&(t.setRenderTargetTextures(E,qe.colorTexture,qe.depthStencilTexture),t.setRenderTarget(E))}let Kt=D[Ot];Kt===void 0&&(Kt=new An,Kt.layers.enable(Ot),Kt.viewport=new Fe,D[Ot]=Kt),Kt.matrix.fromArray(ae.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(ae.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(me.x,me.y,me.width,me.height),Ot===0&&(k.matrix.copy(Kt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Lt===!0&&k.cameras.push(Kt)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=i.getBinding();let Ot=f.getDepthInformation(Et[0]);Ot&&Ot.isValid&&Ot.texture&&m.init(Ot,s.renderState)}if(yt&&yt.includes("camera-access")&&y){t.state.unbindTexture(),f=i.getBinding();for(let Ot=0;Ot<Et.length;Ot++){let ae=Et[Ot].camera;if(ae){let me=g[ae];me||(me=new va,g[ae]=me);let Kt=f.getCameraImage(ae);me.sourceTexture=Kt}}}}for(let Et=0;Et<C.length;Et++){let Lt=R[Et],yt=C[Et];Lt!==null&&yt!==void 0&&yt.update(Lt,Mt,c||a)}rt&&rt(Q,Mt),Mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Mt}),_=null}let It=new kd;It.setAnimationLoop(St),this.setAnimationLoop=function(Q){rt=Q},this.dispose=function(){}}},Jy=new Te,Zd=new qt;Zd.set(-1,0,0,0,1,0,0,0,1);function Ky(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Qh(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,b,I,E){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&p(m,g,E)):g.isMeshMatcapMaterial?(r(m,g),_(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,b,I):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Pn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Pn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=t.get(g),I=b.envMap,E=b.envMapRotation;I&&(m.envMap.value=I,m.envMapRotation.value.setFromMatrix4(Jy.makeRotationFromEuler(E)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Zd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,b,I){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=I*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Pn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let b=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function jy(n,t,e,i){let s={},r={};function a(b,I){let E=I.program;i.uniformBlockBinding(b,E,s[b.id])}function o(b,I){let E=s[b.id];E===void 0&&(_(b),E=l(b),s[b.id]=E,b.addEventListener("dispose",m));let C=I.program;i.updateUBOMapping(b,C);let R=t.render.frame;r[b.id]!==R&&(c(b),r[b.id]=R)}function l(b){let I=n.createBuffer(),E=b.__size,C=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,I),n.bufferData(n.UNIFORM_BUFFER,E,C),n.bindBuffer(n.UNIFORM_BUFFER,null),I}function c(b){let I=s[b.id],E=b.uniforms,C=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,I);for(let R=0,d=E.length;R<d;R++){let x=E[R];if(Array.isArray(x))for(let v=0,T=x.length;v<T;v++)h(x[v],R,v,C);else h(x,R,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(b,I,E,C){if(u(b,I,E,C)===!0){let R=b.__offset,d=b.value;if(Array.isArray(d)){let x=0;for(let v=0;v<d.length;v++){let T=d[v],w=y(T,!0);f(T,b.__data,x),x+=w.storage/Float32Array.BYTES_PER_ELEMENT}}else f(d,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,R,b.__data)}}function f(b,I,E){typeof b=="number"||typeof b=="boolean"?I[E]=b:b.isMatrix3?(I[E]=b.elements[0],I[E+1]=b.elements[1],I[E+2]=b.elements[2],I[E+3]=0,I[E+4]=b.elements[3],I[E+5]=b.elements[4],I[E+6]=b.elements[5],I[E+7]=0,I[E+8]=b.elements[6],I[E+9]=b.elements[7],I[E+10]=b.elements[8],I[E+11]=0):ArrayBuffer.isView(b)?I.set(b.subarray(0,I.length-E),E):b.toArray(I,E)}function u(b,I,E,C){let R=b.value,d=I+"_"+E;if(Array.isArray(R)){C[d]===void 0&&(C[d]=[]);let x=C[d],v=!1;for(let T=0;T<R.length;T++)p(R[T],x,T)===!0&&(v=!0);return v}return p(R,C,d)}function p(b,I,E){if(I[E]===void 0)return typeof b=="number"||typeof b=="boolean"?I[E]=b:ArrayBuffer.isView(b)?I[E]=b.slice():I[E]=b.clone(),!0;{let C=I[E];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return I[E]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(C.equals(b)===!1)return C.copy(b),!0}}return!1}function _(b){let I=b.uniforms,E=0,C=16;for(let d=0,x=I.length;d<x;d++){let v=Array.isArray(I[d])?I[d]:[I[d]];for(let T=0,w=v.length;T<w;T++){let D=v[T],k=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(I[d])||Array.isArray(D.value),O=E;for(let L=0,Y=k.length;L<Y;L++){let W=k[L],j=y(W,P),rt=E%C,St=rt%j.boundary,It=rt+St;E+=St,It!==0&&C-It<j.storage&&(E+=C-It),L===0&&(O=E),E+=j.storage}let B=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new B((E-O)/Float32Array.BYTES_PER_ELEMENT),D.__offset=O}}let R=E%C;return R>0&&(E+=C-R),b.__size=E,b.__cache={},this}function y(b,I){let E={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(E.boundary=4,E.storage=4):b.isVector2?(E.boundary=8,E.storage=8):b.isVector3||b.isColor?(E.boundary=16,E.storage=12):b.isVector4?(E.boundary=16,E.storage=16):b.isMatrix3?(E.boundary=16,E.storage=48):b.isMatrix4?(E.boundary=16,E.storage=64):b.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(E.boundary=16,E.storage=b.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",b),I===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(b){let I=b.target;I.removeEventListener("dispose",m),n.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function g(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:g}}var Qy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function tv(){return Di===null&&(Di=new ma(Qy,16,16,gs,_i),Di.name="DFG_LUT",Di.minFilter=Rn,Di.magFilter=Rn,Di.wrapS=Ri,Di.wrapT=Ri,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var fc=class{constructor(t={}){let{canvas:e=cd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=zn}=t;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;let y=p,m=new Set([Il,Pl,Cl]),g=new Set([zn,gi,Lr,Gs,El,Al]),b=new Uint32Array(4),I=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},C=null,R=null,d=[],x=[],v=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,w=!1,D=null,k=null,P=null,O=null;this._outputColorSpace=xn;let B=0,L=0,Y=null,W=-1,j=null,rt=new Fe,St=new Fe,It=null,Q=new te(0),Mt=0,Et=e.width,Lt=e.height,yt=1,$t=null,He=null,Ot=new Fe(0,0,Et,Lt),ae=new Fe(0,0,Et,Lt),me=!1,Kt=new hs,qe=new rl,De=!1,an=!1,Ee=new Te,Nn=new H,ye=new Fe,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tn=!1;function Un(){return Y===null?yt:1}let z=i;function Fn(S,N){return e.getContext(S,N)}let Pe,Se,xt,We,Dt,Ht,A,M,q,lt,it,ct,ut,J,tt,mt,F,nt,K,pt,ht,gt,Rt;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Nt,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),z===null){let N="webgl2";if(z=Fn(N,S),z===null)throw Fn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(S){throw e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Xt("WebGLRenderer: "+S.message),S}function Jt(){Pe=new ux(z),Pe.init(),ht=new qy(z,Pe),Se=new tx(z,Pe,t,ht),xt=new Xy(z,Pe),Se.reversedDepthBuffer&&u&&xt.buffers.depth.setReversed(!0),k=z.createFramebuffer(),P=z.createFramebuffer(),O=z.createFramebuffer(),We=new px(z),Dt=new Iy,Ht=new $y(z,Pe,xt,Dt,Se,ht,We),A=new hx(T),M=new g0(z),gt=new j_(z,M),q=new fx(z,M,We,gt),lt=new gx(z,q,M,gt,We),nt=new mx(z,Se,Ht),tt=new ex(Dt),it=new Py(T,A,Pe,Se,gt,tt),ct=new Ky(T,Dt),ut=new Dy,J=new ky(Pe),F=new K_(T,A,xt,lt,_,l),mt=new Wy(T,lt,Se),Rt=new jy(z,We,Se,xt),K=new Q_(z,Pe,We),pt=new dx(z,Pe,We),We.programs=it.programs,T.capabilities=Se,T.extensions=Pe,T.properties=Dt,T.renderLists=ut,T.shadowMap=mt,T.state=xt,T.info=We}y!==zn&&(v=new xx(y,e.width,e.height,o,s,r));let ot=new _u(T,z);this.xr=ot,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let S=Pe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Pe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(S){S!==void 0&&(yt=S,this.setSize(Et,Lt,!1))},this.getSize=function(S){return S.set(Et,Lt)},this.setSize=function(S,N,$=!0){if(ot.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=S,Lt=N,e.width=Math.floor(S*yt),e.height=Math.floor(N*yt),$===!0&&(e.style.width=S+"px",e.style.height=N+"px"),v!==null&&v.setSize(e.width,e.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(Et*yt,Lt*yt).floor()},this.setDrawingBufferSize=function(S,N,$){Et=S,Lt=N,yt=$,e.width=Math.floor(S*$),e.height=Math.floor(N*$),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(y===zn){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(rt)},this.getViewport=function(S){return S.copy(Ot)},this.setViewport=function(S,N,$,V){S.isVector4?Ot.set(S.x,S.y,S.z,S.w):Ot.set(S,N,$,V),xt.viewport(rt.copy(Ot).multiplyScalar(Un()).round())},this.getScissor=function(S){return S.copy(ae)},this.setScissor=function(S,N,$,V){S.isVector4?ae.set(S.x,S.y,S.z,S.w):ae.set(S,N,$,V),xt.scissor(St.copy(ae).multiplyScalar(Un()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(S){xt.setScissorTest(me=S)},this.setOpaqueSort=function(S){$t=S},this.setTransparentSort=function(S){He=S},this.getClearColor=function(S){return S.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,$=!0){let V=0;if(S){let G=!1;if(Y!==null){let ft=Y.texture.format;G=m.has(ft)}if(G){let ft=Y.texture.type,Tt=g.has(ft),dt=F.getClearColor(),_t=F.getClearAlpha(),bt=dt.r,zt=dt.g,Qt=dt.b;Tt?(b[0]=bt,b[1]=zt,b[2]=Qt,b[3]=_t,z.clearBufferuiv(z.COLOR,0,b)):(I[0]=bt,I[1]=zt,I[2]=Qt,I[3]=_t,z.clearBufferiv(z.COLOR,0,I))}else V|=z.COLOR_BUFFER_BIT}N&&(V|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(V|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&z.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),D=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),F.dispose(),ut.dispose(),J.dispose(),Ht.dispose(),Dt.dispose(),A.dispose(),lt.dispose(),q.dispose(),gt.dispose(),Rt.dispose(),it.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Jr),ot.removeEventListener("sessionend",Kr),Ne.stop()};function Nt(S){S.preventDefault(),Kh("WebGLRenderer: Context Lost."),w=!0}function Gt(){Kh("WebGLRenderer: Context Restored."),w=!1;let S=We.autoReset,N=mt.enabled,$=mt.autoUpdate,V=mt.needsUpdate,G=mt.type;Jt(),We.autoReset=S,mt.enabled=N,mt.autoUpdate=$,mt.needsUpdate=V,mt.type=G}function vt(S){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ge(S){let N=S.target;N.removeEventListener("dispose",ge),pe(N)}function pe(S){On(S),Dt.remove(S)}function On(S){let N=Dt.get(S).programs;N!==void 0&&(N.forEach(function($){it.releaseProgram($)}),S.isShaderMaterial&&it.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,$,V,G,ft){N===null&&(N=dn);let Tt=G.isMesh&&G.matrixWorld.determinantAffine()<0,dt=oe(S,N,$,V,G);xt.setMaterial(V,Tt);let _t=$.index,bt=1;if(V.wireframe===!0){if(_t=q.getWireframeAttribute($),_t===void 0)return;bt=2}let zt=$.drawRange,Qt=$.attributes.position,Ct=zt.start*bt,ce=(zt.start+zt.count)*bt;ft!==null&&(Ct=Math.max(Ct,ft.start*bt),ce=Math.min(ce,(ft.start+ft.count)*bt)),_t!==null?(Ct=Math.max(Ct,0),ce=Math.min(ce,_t.count)):Qt!=null&&(Ct=Math.max(Ct,0),ce=Math.min(ce,Qt.count));let Je=ce-Ct;if(Je<0||Je===1/0)return;gt.setup(G,V,dt,$,_t);let Ie,Ae=K;if(_t!==null&&(Ie=M.get(_t),Ae=pt,Ae.setIndex(Ie)),G.isMesh)V.wireframe===!0?(xt.setLineWidth(V.wireframeLinewidth*Un()),Ae.setMode(z.LINES)):Ae.setMode(z.TRIANGLES);else if(G.isLine){let pn=V.linewidth;pn===void 0&&(pn=1),xt.setLineWidth(pn*Un()),G.isLineSegments?Ae.setMode(z.LINES):G.isLineLoop?Ae.setMode(z.LINE_LOOP):Ae.setMode(z.LINE_STRIP)}else G.isPoints?Ae.setMode(z.POINTS):G.isSprite&&Ae.setMode(z.TRIANGLES);if(G.isBatchedMesh)if(Pe.get("WEBGL_multi_draw"))Ae.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let pn=G._multiDrawStarts,Pt=G._multiDrawCounts,En=G._multiDrawCount,_e=_t?M.get(_t).bytesPerElement:1,Ps=Dt.get(V).currentProgram.getUniforms();for(let mn=0;mn<En;mn++)Ps.setValue(z,"_gl_DrawID",mn),Ae.render(pn[mn]/_e,Pt[mn])}else if(G.isInstancedMesh)Ae.renderInstances(Ct,Je,G.count);else if($.isInstancedBufferGeometry){let pn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Pt=Math.min($.instanceCount,pn);Ae.renderInstances(Ct,Je,Pt)}else Ae.render(Ct,Je)};function Cs(S,N,$,V){D!==null&&S.isNodeMaterial&&D.setObject(V,S),De===!0&&tt.setState(S,$,!1),S.transparent===!0&&S.side===Li&&S.forceSinglePass===!1?(S.side=Pn,S.needsUpdate=!0,at(S,N,V),S.side=ms,S.needsUpdate=!0,at(S,N,V),S.side=Li):at(S,N,V)}this.compile=function(S,N,$=null){$===null&&($=S),D!==null&&D.renderStart(S,N,$),R=J.get($),R.init(N),x.push(R),$.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(R.pushLight(G),G.castShadow&&R.pushShadow(G))}),S!==$&&S.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(R.pushLight(G),G.castShadow&&R.pushShadow(G))}),R.setupLights(),D!==null&&D.updateLights(R.state.lightsArray),an=this.localClippingEnabled,De=tt.init(this.clippingPlanes,an),De===!0&&tt.setGlobalState(this.clippingPlanes,N),D!==null&&mt.render(R.state.shadowsArray,$,N);let V=new Set;return S.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ft=G.material;if(ft)if(Array.isArray(ft))for(let Tt=0;Tt<ft.length;Tt++){let dt=ft[Tt];Cs(dt,$,N,G),V.add(dt)}else Cs(ft,$,N,G),V.add(ft)}),R=x.pop(),D!==null&&D.renderEnd(),V},this.compileAsync=function(S,N,$=null){let V=this.compile(S,N,$);return new Promise(G=>{function ft(){if(V.forEach(function(Tt){let _t=Dt.get(Tt).currentProgram;(_t===void 0||_t.isReady())&&V.delete(Tt)}),V.size===0){G(S);return}setTimeout(ft,10)}Pe.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Zr=null;function vo(S){Zr&&Zr(S)}function Jr(){Ne.stop()}function Kr(){Ne.start()}let Ne=new kd;Ne.setAnimationLoop(vo),typeof self<"u"&&Ne.setContext(self),this.setAnimationLoop=function(S){Zr=S,ot.setAnimationLoop(S),S===null?Ne.stop():Ne.start()},ot.addEventListener("sessionstart",Jr),ot.addEventListener("sessionend",Kr),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;D!==null&&D.renderStart(S,N);let $=ot.enabled===!0&&ot.isPresenting===!0,V=v!==null&&(Y===null||$)&&v.begin(T,Y);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(v===null||v.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(N),N=ot.getCamera()),S.isScene===!0&&S.onBeforeRender(T,S,N,Y),R=J.get(S,x.length),R.init(N),R.state.textureUnits=Ht.getTextureUnits(),x.push(R),Ee.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?qe.setFromArrayCamera(N):Kt.setFromProjectionMatrix(Ee,Qn,N.reversedDepth),an=this.localClippingEnabled,De=tt.init(this.clippingPlanes,an),C=ut.get(S,d.length),C.init(),d.push(C),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Tt=T.xr.getDepthSensingMesh();Tt!==null&&jr(Tt,N,-1/0,T.sortObjects)}jr(S,N,0,T.sortObjects),C.finish(),D!==null&&D.updateLights(R.state.lightsArray),T.sortObjects===!0&&C.sort($t,He),Tn=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Tn&&F.addToRenderList(C,S),this.info.autoReset===!0&&this.info.reset(),De===!0&&tt.beginShadows();let G=R.state.shadowsArray;if(mt.render(G,S,N),De===!0&&tt.endShadows(),(V&&v.hasRenderPass())===!1){let Tt=C.opaque,dt=C.transmissive;if(R.setupLights(),N.isArrayCamera){let _t=N.cameras;if(dt.length>0)for(let bt=0,zt=_t.length;bt<zt;bt++){let Qt=_t[bt];X(Tt,dt,S,Qt)}Tn&&F.render(S);for(let bt=0,zt=_t.length;bt<zt;bt++){let Qt=_t[bt];ir(C,S,Qt,Qt.viewport)}}else dt.length>0&&X(Tt,dt,S,N),Tn&&F.render(S),ir(C,S,N)}Y!==null&&L===0&&(Ht.updateMultisampleRenderTarget(Y),Ht.updateRenderTargetMipmap(Y)),V&&v.end(T),S.isScene===!0&&S.onAfterRender(T,S,N),gt.resetDefaultState(),W=-1,j=null,x.pop(),x.length>0?(R=x[x.length-1],Ht.setTextureUnits(R.state.textureUnits),De===!0&&tt.setGlobalState(T.clippingPlanes,R.state.camera)):R=null,d.pop(),d.length>0?C=d[d.length-1]:C=null,D!==null&&D.renderEnd()};function jr(S,N,$,V){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)$=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)R.pushLight(S),S.castShadow&&R.pushShadow(S);else if(S.isSprite){let Tt=N.isArrayCamera?qe:Kt;if(!S.frustumCulled||S.intersectsFrustum(Tt)){V&&ye.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ee);let dt=lt.update(S),_t=S.material;_t.visible&&C.push(S,dt,_t,$,ye.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let Tt=N.isArrayCamera?qe:Kt;if(!S.frustumCulled||S.intersectsFrustum(Tt)){let dt=lt.update(S),_t=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ye.copy(S.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),ye.copy(dt.boundingSphere.center)),ye.applyMatrix4(S.matrixWorld).applyMatrix4(Ee)),Array.isArray(_t)){let bt=dt.groups;for(let zt=0,Qt=bt.length;zt<Qt;zt++){let Ct=bt[zt],ce=_t[Ct.materialIndex];ce&&ce.visible&&C.push(S,dt,ce,$,ye.z,Ct,N)}}else _t.visible&&C.push(S,dt,_t,$,ye.z,null,N)}}}let ft=S.children;for(let Tt=0,dt=ft.length;Tt<dt;Tt++)jr(ft[Tt],N,$,V)}function ir(S,N,$,V){let{opaque:G,transmissive:ft,transparent:Tt}=S;R.setupLightsView($),De===!0&&tt.setGlobalState(T.clippingPlanes,$),V&&xt.viewport(rt.copy(V)),G.length>0&&Z(G,N,$),ft.length>0&&Z(ft,N,$),Tt.length>0&&Z(Tt,N,$),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function X(S,N,$,V){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[V.id]===void 0){let Ct=Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[V.id]=new qn(1,1,{generateMipmaps:!0,type:Ct?_i:zn,minFilter:Ji,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let ft=R.state.transmissionRenderTarget[V.id],Tt=V.viewport||rt;ft.setSize(Tt.z*T.transmissionResolutionScale,Tt.w*T.transmissionResolutionScale);let dt=T.getRenderTarget(),_t=T.getActiveCubeFace(),bt=T.getActiveMipmapLevel();T.setRenderTarget(ft),T.getClearColor(Q),Mt=T.getClearAlpha(),Mt<1&&T.setClearColor(16777215,.5),T.clear(),Tn&&F.render($);let zt=T.toneMapping;T.toneMapping=ei;let Qt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),R.setupLightsView(V),De===!0&&tt.setGlobalState(T.clippingPlanes,V),Z(S,$,V),Ht.updateMultisampleRenderTarget(ft),Ht.updateRenderTargetMipmap(ft),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let ce=0,Je=N.length;ce<Je;ce++){let Ie=N[ce],{object:Ae,geometry:pn,material:Pt,group:En}=Ie;if(Pt.side===Li&&Ae.layers.test(V.layers)){let _e=Pt.side;Pt.side=Pn,Pt.needsUpdate=!0,et(Ae,$,V,pn,Pt,En),Pt.side=_e,Pt.needsUpdate=!0,Ct=!0}}Ct===!0&&(Ht.updateMultisampleRenderTarget(ft),Ht.updateRenderTargetMipmap(ft))}T.setRenderTarget(dt,_t,bt),T.setClearColor(Q,Mt),Qt!==void 0&&(V.viewport=Qt),T.toneMapping=zt}function Z(S,N,$){let V=N.isScene===!0?N.overrideMaterial:null;for(let G=0,ft=S.length;G<ft;G++){let Tt=S[G],{object:dt,geometry:_t,group:bt}=Tt,zt=Tt.material;zt.allowOverride===!0&&V!==null&&(zt=V),dt.layers.test($.layers)&&et(dt,N,$,_t,zt,bt)}}function et(S,N,$,V,G,ft){D!==null&&G.isNodeMaterial&&D.setObject(S,G),S.onBeforeRender(T,N,$,V,G,ft),S.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),G.onBeforeRender(T,N,$,V,S,ft),G.transparent===!0&&G.side===Li&&G.forceSinglePass===!1?(G.side=Pn,G.needsUpdate=!0,T.renderBufferDirect($,N,V,G,S,ft),G.side=ms,G.needsUpdate=!0,T.renderBufferDirect($,N,V,G,S,ft),G.side=Li):T.renderBufferDirect($,N,V,G,S,ft),S.onAfterRender(T,N,$,V,G,ft)}function st(S){let N=0;for(let $ of S)$.texture!==null&&N++;return N}function at(S,N,$){N.isScene!==!0&&(N=dn);let V=Dt.get(S),G=R.state.lights,ft=R.state.shadowsArray,Tt=G.state.version,dt=it.getParameters(S,G.state,ft,N,$,R.state.lightProbeGridArray),_t=it.getProgramCacheKey(dt),bt=V.programs;V.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,V.fog=N.fog;let zt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;V.envMap=A.get(S.envMap||V.environment,zt),V.envMapRotation=V.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,bt===void 0&&(S.addEventListener("dispose",ge),bt=new Map,V.programs=bt,V.programVariants=new Map);let Qt=bt.get(_t);if(Qt!==void 0){if(V.currentProgram===Qt&&V.lightsStateVersion===Tt)return Zt(S,dt),Qt}else dt.uniforms=it.getUniforms(S),D!==null&&S.isNodeMaterial&&D.build(S,$,dt),S.onBeforeCompile(dt,T),Qt=it.acquireProgram(dt,_t),bt.set(_t,Qt),V.uniforms=dt.uniforms;let Ct=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ct.clippingPlanes=tt.uniform),Zt(S,dt),V.needsLights=le(S),V.lightsStateVersion=Tt,V.needsLights&&(Ct.ambientLightColor.value=G.state.ambient,Ct.lightProbe.value=G.state.probe,Ct.sunLights.value=G.state.sun,Ct.sunLightShadows.value=G.state.sunShadow,Ct.directionalLights.value=G.state.directional,Ct.directionalLightShadows.value=G.state.directionalShadow,Ct.spotLights.value=G.state.spot,Ct.spotLightShadows.value=G.state.spotShadow,Ct.rectAreaLights.value=G.state.rectArea,Ct.ltc_1.value=G.state.rectAreaLTC1,Ct.ltc_2.value=G.state.rectAreaLTC2,Ct.pointLights.value=G.state.point,Ct.pointLightShadows.value=G.state.pointShadow,Ct.hemisphereLights.value=G.state.hemi,Ct.sunShadowMatrix.value=G.state.sunShadowMatrix,Ct.sunShadowCascade.value=G.state.sunShadowCascade,Ct.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ct.spotLightMatrix.value=G.state.spotLightMatrix,Ct.spotLightMap.value=G.state.spotLightMap,Ct.pointShadowMatrix.value=G.state.pointShadowMatrix),V.numLightProbeGrids=st(R.state.lightProbeGridArray),V.currentProgram=Qt,V.uniformsList=null,Qt}function kt(S,N,$,V,G){let ft=Dt.get(S),Tt=ft.currentProgram.id+","+V+","+G,dt=ft.programVariants.get(Tt);return dt===void 0?(dt=at(S,N,$),ft.programVariants.set(Tt,dt)):(ft.currentProgram=dt,ft.uniformsList=null,ft.outputColorSpace=V,ft.toneMapping=G),dt}function Ft(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=Dr.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Zt(S,N){let $=Dt.get(S);$.outputColorSpace=N.outputColorSpace,$.batching=N.batching,$.batchingColor=N.batchingColor,$.instancing=N.instancing,$.instancingColor=N.instancingColor,$.instancingMorph=N.instancingMorph,$.skinning=N.skinning,$.morphTargets=N.morphTargets,$.morphNormals=N.morphNormals,$.morphColors=N.morphColors,$.morphTargetsCount=N.morphTargetsCount,$.numClippingPlanes=N.numClippingPlanes,$.numIntersection=N.numClipIntersection,$.vertexAlphas=N.vertexAlphas,$.vertexTangents=N.vertexTangents,$.toneMapping=N.toneMapping}function oe(S,N,$,V,G){N.isScene!==!0&&(N=dn),Ht.resetTextureUnits();let ft=N.fog,Tt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?N.environment:null,dt=Y===null?T.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:he.workingColorSpace,_t=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,bt=A.get(V.envMap||Tt,_t),zt=V.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Qt=!!$.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ct=!!$.morphAttributes.position,ce=!!$.morphAttributes.normal,Je=!!$.morphAttributes.color,Ie=ei;V.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ie=T.toneMapping);let Ae=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,pn=Ae!==void 0?Ae.length:0,Pt=Dt.get(V),En=R.state.lights;if(De===!0&&(an===!0||S!==j)){let ke=S===j&&V.id===W;tt.setState(V,S,ke)}let _e=!1,Ps=!1;V.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==En.state.version||G.isBatchedMesh&&Pt.batching===!1||!G.isBatchedMesh&&Pt.batching===!0||G.isBatchedMesh&&Pt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Pt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Pt.instancing===!1||!G.isInstancedMesh&&Pt.instancing===!0||G.isSkinnedMesh&&Pt.skinning===!1||!G.isSkinnedMesh&&Pt.skinning===!0||G.isInstancedMesh&&Pt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Pt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Pt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Pt.instancingMorph===!1&&G.morphTexture!==null||Pt.envMap!==bt||V.fog===!0&&Pt.fog!==ft||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==tt.numPlanes||Pt.numIntersection!==tt.numIntersection)||Pt.vertexAlphas!==zt||Pt.vertexTangents!==Qt||Pt.morphTargets!==Ct||Pt.morphNormals!==ce||Pt.morphColors!==Je||Pt.morphTargetsCount!==pn||Pt.numLightProbeGrids!==st(R.state.lightProbeGridArray)?_e=!0:(Pt.outputColorSpace!==dt||Pt.toneMapping!==Ie)&&(Ps=!0):(_e=!0,Pt.__version=V.version);let mn=Pt.currentProgram;(_e===!0||Ps===!0)&&(mn=Ps===!0?kt(V,N,G,dt,Ie):at(V,N,G),D&&V.isNodeMaterial&&D.onUpdateProgram(V,mn,Pt));let Mo=!1,es=!1,Is=!1,de=mn.getUniforms(),fn=Pt.uniforms;if(xt.useProgram(mn.program)&&(Mo=!0,es=!0,Is=!0),V.id!==W&&(W=V.id,es=!0),Mo||j!==S){xt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),de.setValue(z,"projectionMatrix",S.projectionMatrix),de.setValue(z,"viewMatrix",S.matrixWorldInverse);let on=de.map.cameraPosition;on!==void 0&&on.setValue(z,Nn.setFromMatrixPosition(S.matrixWorld)),Se.logarithmicDepthBuffer&&de.setValue(z,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&de.setValue(z,"isOrthographic",S.isOrthographicCamera===!0),j!==S&&(j=S,es=!0,Is=!0)}if(Pt.needsLights&&(En.state.sunShadowMap.length>0&&de.setValue(z,"sunShadowMap",En.state.sunShadowMap,Ht),En.state.directionalShadowMap.length>0&&de.setValue(z,"directionalShadowMap",En.state.directionalShadowMap,Ht),En.state.spotShadowMap.length>0&&de.setValue(z,"spotShadowMap",En.state.spotShadowMap,Ht),En.state.pointShadowMap.length>0&&de.setValue(z,"pointShadowMap",En.state.pointShadowMap,Ht)),G.isSkinnedMesh){de.setOptional(z,G,"bindMatrix"),de.setOptional(z,G,"bindMatrixInverse");let ke=G.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),de.setValue(z,"boneTexture",ke.boneTexture,Ht))}G.isBatchedMesh&&(de.setOptional(z,G,"batchingTexture"),de.setValue(z,"batchingTexture",G._matricesTexture,Ht),de.setOptional(z,G,"batchingIdTexture"),de.setValue(z,"batchingIdTexture",G._indirectTexture,Ht),de.setOptional(z,G,"batchingColorTexture"),G._colorsTexture!==null&&de.setValue(z,"batchingColorTexture",G._colorsTexture,Ht));let ci=$.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&nt.update(G,$,mn),(es||Pt.receiveShadow!==G.receiveShadow)&&(Pt.receiveShadow=G.receiveShadow,de.setValue(z,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&N.environment!==null&&(fn.envMapIntensity.value=N.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=tv()),es){if(de.setValue(z,"toneMappingExposure",T.toneMappingExposure),Pt.needsLights&&jt(fn,Is),ft&&V.fog===!0&&ct.refreshFogUniforms(fn,ft),ct.refreshMaterialUniforms(fn,V,yt,Lt,R.state.transmissionRenderTarget[S.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let ke=E,on=0;for(let Gi of R.state.lightProbeGridArray)Gi.texture!==null&&(ke.textures[on]=Gi.texture,ke.min[on]=Gi.boundingBox.min,ke.max[on]=Gi.boundingBox.max,ke.resolution[on]=Gi.resolution,on++);for(let Gi in ke)ke[Gi].length=on;fn.probesSH.value=ke.textures,fn.probesMin.value=ke.min,fn.probesMax.value=ke.max,fn.probesResolution.value=ke.resolution}Dr.upload(z,Ft(Pt),fn,Ht)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Dr.upload(z,Ft(Pt),fn,Ht),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&de.setValue(z,"center",G.center),de.setValue(z,"modelViewMatrix",G.modelViewMatrix),de.setValue(z,"normalMatrix",G.normalMatrix),de.setValue(z,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let ke=V.uniformsGroups;for(let on=0,Gi=ke.length;on<Gi;on++){let ef=ke[on];Rt.update(ef,mn),Rt.bind(ef,mn)}}return mn}function jt(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function le(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(S,N,$){let V=Dt.get(S);V.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Dt.get(S.texture).__webglTexture=N,Dt.get(S.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:$,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let $=Dt.get(S);$.__webglFramebuffer=N,$.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,$=0){Y=S,B=N,L=$;let V=null,G=!1,ft=!1;if(S){let dt=Dt.get(S);if(dt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(z.FRAMEBUFFER,dt.__webglFramebuffer),rt.copy(S.viewport),St.copy(S.scissor),It=S.scissorTest,xt.viewport(rt),xt.scissor(St),xt.setScissorTest(It),W=-1;return}else if(dt.__webglFramebuffer===void 0)Ht.setupRenderTarget(S);else if(dt.__hasExternalTextures)Ht.rebindTextures(S,Dt.get(S.texture).__webglTexture,Dt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let zt=S.depthTexture;if(dt.__boundDepthTexture!==zt){if(zt!==null&&Dt.has(zt)&&(S.width!==zt.image.width||S.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(S)}}let _t=S.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ft=!0);let bt=Dt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(bt[N])?V=bt[N][$]:V=bt[N],G=!0):S.samples>0&&Ht.useMultisampledRTT(S)===!1?V=Dt.get(S).__webglMultisampledFramebuffer:Array.isArray(bt)?V=bt[$]:V=bt,rt.copy(S.viewport),St.copy(S.scissor),It=S.scissorTest}else rt.copy(Ot).multiplyScalar(yt).floor(),St.copy(ae).multiplyScalar(yt).floor(),It=me;if($!==0&&(V=k),xt.bindFramebuffer(z.FRAMEBUFFER,V)&&xt.drawBuffers(S,V),xt.viewport(rt),xt.scissor(St),xt.setScissorTest(It),G){let dt=Dt.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+N,dt.__webglTexture,$)}else if(ft){let dt=N;for(let _t=0;_t<S.textures.length;_t++){let bt=Dt.get(S.textures[_t]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+_t,bt.__webglTexture,$,dt)}}else if(S!==null&&$!==0){let dt=Dt.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,dt.__webglTexture,$)}W=-1};function ue(S){let N=Dt.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=Se.textureFormatReadable(S.format),N.__typeReadable=Se.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,$,V,G,ft,Tt,dt=0){if(!(S&&S.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Dt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Tt!==void 0&&(_t=_t[Tt],Array.isArray(_t)&&(_t=_t[0])),_t){xt.bindFramebuffer(z.FRAMEBUFFER,_t);try{let bt=S.textures[dt],zt=bt.format,Qt=bt.type;S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+dt);let Ct=ue(bt);if(Ct.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-V&&$>=0&&$<=S.height-G&&z.readPixels(N,$,V,G,ht.convert(zt),ht.convert(Qt),ft)}finally{let bt=Y!==null?Dt.get(Y).__webglFramebuffer:null;xt.bindFramebuffer(z.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(S,N,$,V,G,ft,Tt,dt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Dt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Tt!==void 0&&(_t=_t[Tt],Array.isArray(_t)&&(_t=_t[0])),_t)if(N>=0&&N<=S.width-V&&$>=0&&$<=S.height-G){xt.bindFramebuffer(z.FRAMEBUFFER,_t);let bt=S.textures[dt],zt=bt.format,Qt=bt.type;S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+dt);let Ct=ue(bt);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ce),z.bufferData(z.PIXEL_PACK_BUFFER,ft.byteLength,z.STREAM_READ),z.readPixels(N,$,V,G,ht.convert(zt),ht.convert(Qt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Je=Y!==null?Dt.get(Y).__webglFramebuffer:null;xt.bindFramebuffer(z.FRAMEBUFFER,Je);let Ie=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await ud(z,Ie,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ce),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ft),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ce),z.deleteSync(Ie),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,$=0){let V=Math.pow(2,-$),G=Math.floor(S.image.width*V),ft=Math.floor(S.image.height*V),Tt=N!==null?N.x:0,dt=N!==null?N.y:0;Ht.setTexture2D(S,0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,Tt,dt,G,ft),xt.unbindTexture()},this.copyTextureToTexture=function(S,N,$=null,V=null,G=0,ft=0){let Tt,dt,_t,bt,zt,Qt,Ct,ce,Je,Ie=S.isCompressedTexture?S.mipmaps[ft]:S.image;if($!==null)Tt=$.max.x-$.min.x,dt=$.max.y-$.min.y,_t=$.isBox3?$.max.z-$.min.z:1,bt=$.min.x,zt=$.min.y,Qt=$.isBox3?$.min.z:0;else{let de=Math.pow(2,-G);Tt=Math.floor(Ie.width*de),dt=Math.floor(Ie.height*de),S.isDataArrayTexture?_t=Ie.depth:S.isData3DTexture?_t=Math.floor(Ie.depth*de):_t=1,bt=0,zt=0,Qt=0}V!==null?(Ct=V.x,ce=V.y,Je=V.z):(Ct=0,ce=0,Je=0);let Ae=ht.convert(N.format),pn=ht.convert(N.type),Pt;N.isData3DTexture?(Ht.setTexture3D(N,0),Pt=z.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ht.setTexture2DArray(N,0),Pt=z.TEXTURE_2D_ARRAY):(Ht.setTexture2D(N,0),Pt=z.TEXTURE_2D),xt.activeTexture(z.TEXTURE0),xt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,N.flipY),xt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),xt.pixelStorei(z.UNPACK_ALIGNMENT,N.unpackAlignment);let En=xt.getParameter(z.UNPACK_ROW_LENGTH),_e=xt.getParameter(z.UNPACK_IMAGE_HEIGHT),Ps=xt.getParameter(z.UNPACK_SKIP_PIXELS),mn=xt.getParameter(z.UNPACK_SKIP_ROWS),Mo=xt.getParameter(z.UNPACK_SKIP_IMAGES);xt.pixelStorei(z.UNPACK_ROW_LENGTH,Ie.width),xt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ie.height),xt.pixelStorei(z.UNPACK_SKIP_PIXELS,bt),xt.pixelStorei(z.UNPACK_SKIP_ROWS,zt),xt.pixelStorei(z.UNPACK_SKIP_IMAGES,Qt);let es=S.isDataArrayTexture||S.isData3DTexture,Is=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let de=Dt.get(S),fn=Dt.get(N),ci=Dt.get(de.__renderTarget),ke=Dt.get(fn.__renderTarget);xt.bindFramebuffer(z.READ_FRAMEBUFFER,ci.__webglFramebuffer),xt.bindFramebuffer(z.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let on=0;on<_t;on++)es&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Dt.get(S).__webglTexture,G,Qt+on),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Dt.get(N).__webglTexture,ft,Je+on)),z.blitFramebuffer(bt,zt,bt+Tt,zt+dt,Ct,ce,Ct+Tt,ce+dt,z.DEPTH_BUFFER_BIT,z.NEAREST);xt.bindFramebuffer(z.READ_FRAMEBUFFER,null),xt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(G!==0||S.isRenderTargetTexture||Dt.has(S)){let de=Dt.get(S),fn=Dt.get(N);xt.bindFramebuffer(z.READ_FRAMEBUFFER,P),xt.bindFramebuffer(z.DRAW_FRAMEBUFFER,O);for(let ci=0;ci<_t;ci++)es?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,de.__webglTexture,G,Qt+ci):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,de.__webglTexture,G),Is?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,fn.__webglTexture,ft,Je+ci):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,fn.__webglTexture,ft),G!==0?z.blitFramebuffer(bt,zt,bt+Tt,zt+dt,Ct,ce,Ct+Tt,ce+dt,z.COLOR_BUFFER_BIT,z.NEAREST):Is?z.copyTexSubImage3D(Pt,ft,Ct,ce,Je+ci,bt,zt,Tt,dt):z.copyTexSubImage2D(Pt,ft,Ct,ce,bt,zt,Tt,dt);xt.bindFramebuffer(z.READ_FRAMEBUFFER,null),xt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Is?S.isDataTexture||S.isData3DTexture?z.texSubImage3D(Pt,ft,Ct,ce,Je,Tt,dt,_t,Ae,pn,Ie.data):N.isCompressedArrayTexture?z.compressedTexSubImage3D(Pt,ft,Ct,ce,Je,Tt,dt,_t,Ae,Ie.data):z.texSubImage3D(Pt,ft,Ct,ce,Je,Tt,dt,_t,Ae,pn,Ie):S.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ft,Ct,ce,Tt,dt,Ae,pn,Ie.data):S.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ft,Ct,ce,Ie.width,Ie.height,Ae,Ie.data):z.texSubImage2D(z.TEXTURE_2D,ft,Ct,ce,Tt,dt,Ae,pn,Ie);xt.pixelStorei(z.UNPACK_ROW_LENGTH,En),xt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,_e),xt.pixelStorei(z.UNPACK_SKIP_PIXELS,Ps),xt.pixelStorei(z.UNPACK_SKIP_ROWS,mn),xt.pixelStorei(z.UNPACK_SKIP_IMAGES,Mo),ft===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&z.generateMipmap(Pt),xt.unbindTexture()},this.initRenderTarget=function(S){Dt.get(S).__webglFramebuffer===void 0&&Ht.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ht.setTextureCube(S,0):S.isData3DTexture?Ht.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ht.setTexture2DArray(S,0):Ht.setTexture2D(S,0),xt.unbindTexture()},this.resetState=function(){B=0,L=0,Y=null,xt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var Wa=new H;function ii(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Wa.copy(t),Wa[i]=0,Wa.normalize();let c=.5*a/(a+o),h=1-Wa.angleTo(n)/l;return Math.sign(Wa[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Hs=class n extends kn{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new H,c=new H,h=new H(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,_=f.length/6,y=new H,m=.5/a;for(let g=0,b=0;g<f.length;g+=3,b+=2)switch(l.fromArray(f,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[g+0]=h.x*Math.sign(l.x)+c.x*r,f[g+1]=h.y*Math.sign(l.y)+c.y*r,f[g+2]=h.z*Math.sign(l.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/_)){case 0:y.set(1,0,0),p[b+0]=ii(y,c,"z","y",r,i),p[b+1]=1-ii(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),p[b+0]=1-ii(y,c,"z","y",r,i),p[b+1]=1-ii(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),p[b+0]=1-ii(y,c,"x","z",r,t),p[b+1]=ii(y,c,"z","x",r,i);break;case 3:y.set(0,-1,0),p[b+0]=1-ii(y,c,"x","z",r,t),p[b+1]=1-ii(y,c,"z","x",r,i);break;case 4:y.set(0,0,1),p[b+0]=1-ii(y,c,"x","y",r,t),p[b+1]=1-ii(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),p[b+0]=ii(y,c,"x","y",r,t),p[b+1]=1-ii(y,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var Oe=[{n:"\u0627\u0644\u0637\u064A\u0648\u0631",c:"#8a5a3b",ic:"bird",cost:50},{n:"\u0627\u0644\u0628\u062D\u0631",c:"#c8622d",ic:"boat",cost:60},{n:"\u0627\u0644\u0641\u0648\u0627\u0643\u0647",c:"#7b8f2e",ic:"cherry",cost:100},{n:"\u0627\u0644\u0631\u064A\u0627\u0636\u0629",c:"#b8323f",ic:"cup",cost:110},{n:"\u0627\u0644\u0645\u0639\u0631\u0641\u0629",c:"#3a78b5",ic:"book",cost:140},{n:"\u0627\u0644\u062C\u0628\u0644",c:"#4a4f9e",ic:"peak",cost:160},{n:"\u0627\u0644\u0641\u0636\u0627\u0621",c:"#b04a86",ic:"planet",cost:190},{n:"\u0627\u0644\u0643\u0646\u0648\u0632",c:"#1f8a83",ic:"gem",cost:200}],Xa=(n,t=5)=>Math.max(2,Math.round(n/t)*t),Xe=(n,t,e)=>{let i=Math.round(e*(.058+t*.0075)),s=t/7,r=[i,Xa(i*5),Xa(i*14),Xa(e*(2.45+.85*s),10),Xa(e*(3.2+.85*s),10),Xa(e*(4+.85*s),10)];return{k:"land",n,g:t,p:e,r}},mc=n=>({k:"station",n,p:200}),Jd=n=>({k:"company",n,p:150}),si=(n,t,e)=>({k:n,n:t,...e}),At=[si("start","\u0627\u0644\u0628\u062F\u0627\u064A\u0629"),Xe("\u0634\u0627\u0631\u0639 \u0627\u0644\u0628\u0644\u0628\u0644",0,70),Xe("\u0634\u0627\u0631\u0639 \u0627\u0644\u0647\u062F\u0647\u062F",0,70),si("chest","\u0635\u0646\u062F\u0648\u0642"),Xe("\u0634\u0627\u0631\u0639 \u0627\u0644\u0637\u0627\u0648\u0648\u0633",0,90),si("tax","\u0636\u0631\u064A\u0628\u0629 \u0627\u0644\u062F\u062E\u0644",{a:200}),Xe("\u0634\u0627\u0631\u0639 \u0627\u0644\u0634\u0631\u0627\u0639",1,110),mc("\u0627\u0644\u0645\u0637\u0627\u0631"),Xe("\u0634\u0627\u0631\u0639 \u0627\u0644\u0645\u0631\u0633\u0627\u0629",1,110),Xe("\u0634\u0627\u0631\u0639 \u0627\u0644\u0633\u0641\u064A\u0646\u0629",1,130),si("free","\u0645\u0648\u0642\u0641 \u0645\u062C\u0627\u0646\u064A"),Xe("\u0634\u0627\u0631\u0639 \u0627\u0644\u0643\u0631\u0632",2,150),si("chance","\u062D\u0638"),Xe("\u0634\u0627\u0631\u0639 \u0627\u0644\u0631\u0645\u0627\u0646",2,150),Jd("\u0634\u0631\u0643\u0629 \u0627\u0644\u0627\u062A\u0635\u0627\u0644\u0627\u062A"),Xe("\u0634\u0627\u0631\u0639 \u0627\u0644\u0639\u0646\u0628",2,170),Xe("\u0634\u0627\u0631\u0639 \u0627\u0644\u0645\u0644\u0639\u0628",3,190),mc("\u0645\u062D\u0637\u0629 \u0627\u0644\u0642\u0637\u0627\u0631"),Xe("\u0634\u0627\u0631\u0639 \u0627\u0644\u0643\u0623\u0633",3,210),si("chest","\u0635\u0646\u062F\u0648\u0642"),si("jail","\u0627\u0644\u0633\u062C\u0646"),Xe("\u0634\u0627\u0631\u0639 \u0627\u0644\u0645\u0643\u062A\u0628\u0629",4,230),Xe("\u0634\u0627\u0631\u0639 \u0627\u0644\u0645\u0633\u0631\u062D",4,230),si("chance","\u062D\u0638"),Xe("\u0634\u0627\u0631\u0639 \u0627\u0644\u0645\u062A\u062D\u0641",4,250),Jd("\u0634\u0631\u0643\u0629 \u0627\u0644\u0637\u0627\u0642\u0629"),Xe("\u0634\u0627\u0631\u0639 \u0627\u0644\u0643\u0647\u0641",5,270),mc("\u0627\u0644\u0645\u064A\u0646\u0627\u0621"),Xe("\u0634\u0627\u0631\u0639 \u0627\u0644\u0642\u0645\u0629",5,290),si("chest","\u0635\u0646\u062F\u0648\u0642"),si("gojail","\u0627\u0630\u0647\u0628 \u0644\u0644\u0633\u062C\u0646"),Xe("\u0634\u0627\u0631\u0639 \u0627\u0644\u0642\u0645\u0631",6,310),Xe("\u0634\u0627\u0631\u0639 \u0627\u0644\u0643\u0648\u0643\u0628",6,310),si("tax","\u0631\u0633\u0648\u0645 \u0627\u0644\u062E\u062F\u0645\u0627\u062A",{a:100}),Xe("\u0634\u0627\u0631\u0639 \u0627\u0644\u0645\u062F\u0627\u0631",6,330),si("chance","\u062D\u0638"),Xe("\u0634\u0627\u0631\u0639 \u0627\u0644\u0641\u0636\u0629",7,350),mc("\u0645\u062D\u0637\u0629 \u0627\u0644\u0645\u062A\u0631\u0648"),Xe("\u0634\u0627\u0631\u0639 \u0627\u0644\u0630\u0647\u0628",7,350),Xe("\u0634\u0627\u0631\u0639 \u0627\u0644\u0623\u0644\u0645\u0627\u0633",7,400)],gc=20,Kd=1500,Ur=200,Qi=50,jd=32,Qd=12,yi=Oe.map((n,t)=>At.map((e,i)=>e.g===t?i:-1).filter(e=>e>=0)),$a=At.map((n,t)=>n.k==="station"?t:-1).filter(n=>n>=0),qa=At.map((n,t)=>n.k==="company"?t:-1).filter(n=>n>=0),_s=n=>!!At[n]?.p,Ya={chance:[{t:"\u0645\u0639\u0632\u0648\u0645 \u0639\u0644\u0649 \u0627\u0644\u0639\u0634\u0627 \u0641\u064A \u0634\u0627\u0631\u0639 \u0627\u0644\u0623\u0644\u0645\u0627\u0633",go:39},{t:"\u0639\u0646\u062F\u0643 \u0645\u0648\u0639\u062F \u0641\u064A \u0634\u0627\u0631\u0639 \u0627\u0644\u0639\u0646\u0628",go:15},{t:"\u0622\u062E\u0631 \u0642\u0637\u0627\u0631 \u0628\u064A\u0645\u0634\u064A. \u0627\u0646\u062A\u0642\u0644 \u0644\u0623\u0642\u0631\u0628 \u0645\u062D\u0637\u0629\u060C \u0648\u0644\u0648 \u0644\u0647\u0627 \u0635\u0627\u062D\u0628 \u062A\u062F\u0641\u0639 \u0644\u0647 \u0627\u0644\u0636\u0639\u0641",near:"station"},{t:"\u0641\u0632\u062A \u0628\u0645\u0633\u0627\u0628\u0642\u0629 \u062A\u0635\u0648\u064A\u0631",cash:120},{t:"\u0636\u0627\u0639\u062A \u0634\u0646\u0637\u062A\u0643 \u0648\u0639\u0648\u0651\u0636\u062A\u0643 \u0627\u0644\u0634\u0631\u0643\u0629",cash:60},{t:"\u0645\u062E\u0627\u0644\u0641\u0629 \u0648\u0642\u0648\u0641",cash:-40},{t:"\u0646\u0633\u064A\u062A \u062C\u0648\u0627\u0644\u0643 \u0648\u0631\u0627. \u0627\u0631\u062C\u0639 3 \u0645\u0631\u0628\u0639\u0627\u062A",back:3},{t:"\u062A\u0639\u0628\u062A \u0645\u0646 \u0627\u0644\u0633\u0648\u0627\u0642\u0629. \u0627\u0631\u062A\u0627\u062D \u0641\u064A \u0627\u0644\u0645\u0648\u0642\u0641 \u0627\u0644\u0645\u062C\u0627\u0646\u064A",go:10},{t:"\u062F\u062E\u0644\u062A \u0645\u0643\u0627\u0646 \u0645\u0645\u0646\u0648\u0639. \u0631\u0648\u062D \u0627\u0644\u0633\u062C\u0646",jail:1},{t:"\u0645\u062D\u0627\u0645\u064A \u0634\u0627\u0637\u0631. \u0627\u062D\u062A\u0641\u0638 \u0628\u0647\u0627 \u0648\u062A\u0637\u0644\u0639\u0643 \u0645\u0646 \u0627\u0644\u0633\u062C\u0646 \u0645\u0631\u0629 \u0648\u062D\u062F\u0629",free:1},{t:"\u062A\u0633\u0631\u0651\u0628 \u0645\u0627\u0621 \u0641\u064A \u0623\u0645\u0644\u0627\u0643\u0643. \u0627\u062F\u0641\u0639 30 \u0639\u0646 \u0643\u0644 \u0628\u064A\u062A \u0648110 \u0639\u0646 \u0643\u0644 \u0641\u0646\u062F\u0642",fix:[30,110]},{t:"\u0627\u0644\u0639\u0634\u0627 \u0639\u0644\u0649 \u062D\u0633\u0627\u0628\u0643. \u0627\u062F\u0641\u0639 25 \u0644\u0643\u0644 \u0644\u0627\u0639\u0628",each:-25},{t:"\u0628\u0639\u062A \u0633\u064A\u0627\u0631\u062A\u0643 \u0627\u0644\u0642\u062F\u064A\u0645\u0629",cash:150},{t:"\u0627\u0646\u0643\u0633\u0631\u062A \u0634\u0627\u0634\u0629 \u062C\u0648\u0627\u0644\u0643",cash:-60},{t:"\u0645\u0646 \u062C\u062F\u064A\u062F! \u0631\u0648\u062D \u0627\u0644\u0628\u062F\u0627\u064A\u0629",go:0},{t:"\u0631\u062D\u0644\u062A\u0643 \u062A\u0623\u062E\u0631\u062A. \u0627\u0646\u062A\u0638\u0631 \u0641\u064A \u0627\u0644\u0645\u0637\u0627\u0631",go:7}],chest:[{t:"\u0646\u0632\u0644 \u0644\u0643 \u0631\u0627\u062A\u0628 \u0645\u062A\u0623\u062E\u0631",cash:100},{t:"\u0647\u062F\u064A\u0629 \u0646\u062C\u0627\u062D \u0645\u0646 \u0623\u0647\u0644\u0643",cash:50},{t:"\u0631\u062C\u0639\u062A \u0644\u0643 \u0641\u0644\u0648\u0633 \u0641\u0627\u062A\u0648\u0631\u0629 \u063A\u0644\u0637",cash:20},{t:"\u0631\u0628\u062D\u062A \u0633\u062D\u0628 \u0627\u0644\u0645\u0631\u0643\u0632 \u0627\u0644\u062A\u062C\u0627\u0631\u064A",cash:80},{t:"\u0641\u0627\u062A\u0648\u0631\u0629 \u0637\u0628\u064A\u0628 \u0627\u0644\u0623\u0633\u0646\u0627\u0646",cash:-70},{t:"\u0631\u0633\u0648\u0645 \u062F\u0648\u0631\u0629 \u062A\u062F\u0631\u064A\u0628\u064A\u0629",cash:-90},{t:"\u062A\u062C\u062F\u064A\u062F \u062A\u0623\u0645\u064A\u0646 \u0627\u0644\u0633\u064A\u0627\u0631\u0629",cash:-45},{t:"\u0628\u0639\u062A \u0645\u062D\u0635\u0648\u0644 \u062D\u062F\u064A\u0642\u062A\u0643",cash:35},{t:"\u0646\u0642\u0644\u062A \u0644\u0628\u064A\u062A \u062C\u062F\u064A\u062F\u060C \u0648\u0643\u0644 \u0644\u0627\u0639\u0628 \u064A\u0647\u062F\u064A\u0643 20",each:20},{t:"\u0634\u0627\u0647\u062F \u0634\u0647\u062F \u0645\u0639\u0643. \u0627\u062D\u062A\u0641\u0638 \u0628\u0647\u0627 \u0648\u062A\u0637\u0644\u0639\u0643 \u0645\u0646 \u0627\u0644\u0633\u062C\u0646 \u0645\u0631\u0629 \u0648\u062D\u062F\u0629",free:1},{t:"\u0633\u0642\u062A \u0648\u0631\u062E\u0635\u062A\u0643 \u0645\u0646\u062A\u0647\u064A\u0629. \u0631\u0648\u062D \u0627\u0644\u0633\u062C\u0646",jail:1},{t:"\u0635\u0628\u063A \u0648\u062A\u0631\u0645\u064A\u0645. \u0627\u062F\u0641\u0639 40 \u0639\u0646 \u0643\u0644 \u0628\u064A\u062A \u0648120 \u0639\u0646 \u0643\u0644 \u0641\u0646\u062F\u0642",fix:[40,120]},{t:"\u0643\u0633\u0628\u062A \u0642\u0636\u064A\u0629 \u062A\u0639\u0648\u064A\u0636",cash:130},{t:"\u0633\u0627\u0647\u0645\u062A \u0641\u064A \u0645\u0643\u062A\u0628\u0629 \u0627\u0644\u062D\u064A",cash:-30},{t:"\u0639\u0637\u0644 \u0641\u064A \u0627\u0644\u0634\u0628\u0643\u0629. \u0627\u0646\u062A\u0642\u0644 \u0644\u0623\u0642\u0631\u0628 \u0634\u0631\u0643\u0629\u060C \u0648\u0644\u0648 \u0644\u0647\u0627 \u0635\u0627\u062D\u0628 \u062A\u062F\u0641\u0639 \u0644\u0647 10 \u0623\u0636\u0639\u0627\u0641 \u0627\u0644\u0646\u0631\u062F",near:"company"},{t:"\u0623\u0631\u0628\u0627\u062D \u0623\u0633\u0647\u0645\u0643 \u0648\u0635\u0644\u062A",cash:45}]};var nv={bird:'<g fill="currentColor"><path d="M8.200 4.200a4.300 4.300 0 0 1 6.900 2.300c2.900 1.600 5.400 4.700 7.700 10.300-3.200-1.200-5.300-1.600-7-1.500-1.200 2.300-3.500 3.600-6.300 3.600-4.500 0-7.300-3-7.300-7 0-2 .9-3.700 2.400-4.800L1 6.300l5-.3z"/><path d="M9.500 18.500V22.500M12.700 18V22" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"/></g><circle cx="10.200" cy="7" r="1.200" fill="var(--cut)"/><path d="M9.800 11.500c1.400 2.200 3.500 3 6 2.700" fill="none" stroke="var(--cut)" stroke-width="1.400" stroke-linecap="round"/>',boat:'<g fill="currentColor"><path d="M11 1.500V15H2.800C6.500 11.500 9.500 7 11 1.500z"/><path d="M12.800 4.500c4 2.500 6.700 6 7.700 10.500h-7.700z"/><path d="M1.500 17h21c-1 3.500-3.300 5.500-6.500 5.500H8c-3.200 0-5.500-2-6.500-5.500z"/></g>',cherry:'<g fill="currentColor"><circle cx="6.700" cy="16.800" r="5.400"/><circle cx="17.600" cy="18" r="4.900"/><path d="M14.500 3.800c2.200-2.500 5.200-3 8-2.300-1.200 3-4.200 4.500-8 2.300z"/></g><path d="M7.200 12C8 8 10.500 5 14.500 3.800 14.700 7.500 15.800 10.500 17.800 13.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/><path d="M4 15.800c.3-1.200 1-1.900 2.100-2.200" fill="none" stroke="var(--cut)" stroke-width="1.400" stroke-linecap="round"/>',cup:'<g fill="currentColor"><path d="M6 1.500h12V8c0 4.300-2.500 7.200-6 7.200S6 12.300 6 8z"/><path d="M10.800 14.500h2.400V19h-2.400zM7 18.500h10V22.500H7z"/></g><path d="M6 4H2.500c0 4 1.500 6.300 4.500 6.800M18 4h3.500c0 4-1.500 6.300-4.500 6.800" fill="none" stroke="currentColor" stroke-width="1.900"/>',book:'<g fill="currentColor"><path d="M11 5.500C8.500 3.500 5 3 1.500 3.500v15.500c3.500-.5 7 0 9.500 2zM13 5.500c2.500-2 6-2.500 9.500-2v15.500c-3.500-.5-7 0-9.500 2z"/></g><path d="M4 8c1.700 0 3.200.3 4.600 1M4 12c1.700 0 3.200.3 4.600 1M20 8c-1.700 0-3.200.3-4.600 1M20 12c-1.700 0-3.200.3-4.600 1" fill="none" stroke="var(--cut)" stroke-width="1.400" stroke-linecap="round"/>',peak:'<path fill="currentColor" d="M9 3.500l5 8.200 2.300-3.500L23.500 21H.5z"/><path d="M9 3.500l3 5-1.600 1.300L9 8.500 7.400 9.800 6 8.800z" fill="var(--cut)"/>',planet:'<circle cx="12" cy="12" r="6.800" fill="currentColor"/><ellipse cx="12" cy="12" rx="11.200" ry="3.700" transform="rotate(-22 12 12)" fill="none" stroke="currentColor" stroke-width="1.800"/><path d="M5.800 14.600c4 .2 9-1.800 12.400-5.200" fill="none" stroke="var(--cut)" stroke-width="1.500" stroke-linecap="round"/>',gem:'<path fill="currentColor" d="M6 2.500h12l5 6.500L12 22.500 1 9z"/><path d="M1.800 9h20.400M8 9l4 12M16 9l-4 12M8 9l4-6 4 6" fill="none" stroke="var(--cut)" stroke-width="1.200" stroke-linejoin="round"/>',start:'<g fill="currentColor"><path d="M4 1.500h2.600V23H4z"/><path d="M6.600 3c4-2.200 6.500 2 10 .8 1.500-.4 2.700-1 4.400-1.800v11c-3 2-5 2-7.200 1-2.700-1.200-4.700-1.300-7.200.2z"/></g>',jail:'<g fill="currentColor"><path fill-rule="evenodd" d="M4 1.500h16a1.500 1.500 0 0 1 1.500 1.500v18a1.500 1.500 0 0 1-1.500 1.500H4A1.500 1.500 0 0 1 2.500 21V3A1.500 1.500 0 0 1 4 1.500zM5.500 4.500v15h13v-15z"/><path d="M8 4h1.800v16H8zM11.100 4h1.800v16h-1.800zM14.200 4H16v16h-1.800z"/></g>',gojail:'<g fill="currentColor"><path fill-rule="evenodd" d="M1 2h12.500v20H1zM3.300 4.300v15.400h7.900V4.300z"/><path d="M5 4h1.500v16H5zM8 4h1.500v16H8z"/><path d="M23 10.400h-3.700V6.500L13.800 12l5.500 5.500v-3.900H23z"/></g>',luck:'<g fill="currentColor"><path d="M12 1.500l3.200 6.700 7.300 1-5.300 5.100 1.300 7.300L12 18l-6.500 3.600 1.300-7.300L1.500 9.200l7.300-1z"/></g>',tax:'<g fill="currentColor"><circle cx="12" cy="12" r="10.500"/><path d="M16 7.500L8 16.500" stroke="var(--cut)" stroke-width="2" stroke-linecap="round"/><circle cx="8.600" cy="8.600" r="1.900" fill="var(--cut)"/><circle cx="15.400" cy="15.400" r="1.900" fill="var(--cut)"/></g>',plane:'<path fill="currentColor" d="M21.500 3.200c-1-1-2.600-.8-3.700.3L14.200 7 5 4.800 3.300 6.500l7.600 4-3.700 3.800-3-.4-1.400 1.400 3.700 2 2 3.700 1.400-1.400-.4-3 3.800-3.700 4 7.600 1.700-1.700L16.800 9.800l3.600-3.600c1.100-1.100 2.100-2 1.100-3z"/>',train:'<path fill="currentColor" fill-rule="evenodd" d="M7 2h10a3 3 0 0 1 3 3v10a3.500 3.500 0 0 1-3 3.400L19.500 22h-3l-2-2.500h-5L7.500 22h-3L7 18.400A3.500 3.500 0 0 1 4 15V5a3 3 0 0 1 3-3zm-.5 3.500V11h11V5.500zM8 13.300a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3zm8 0a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3z"/>',port:'<path d="M12 8v13M6.500 11h11M4 14c.5 4.500 3.500 7 8 7s7.500-2.500 8-7" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/><circle cx="12" cy="5" r="2.700" fill="none" stroke="currentColor" stroke-width="2.200"/>',metro:'<circle cx="12" cy="12" r="10.500" fill="currentColor"/><path d="M6.500 17V8l5.500 6 5.500-6v9" fill="none" stroke="var(--cut)" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>',tele:'<path d="M12 10l-5 12M12 10l5 12M9 17.500h6" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/><circle cx="12" cy="8" r="2.300" fill="currentColor"/><path d="M7.300 12a6 6 0 0 1 0-8M16.700 12a6 6 0 0 0 0-8M4.300 14.500a10 10 0 0 1 0-13M19.700 14.500a10 10 0 0 0 0-13" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round"/>',power:'<path fill="currentColor" d="M14 1L4 14h6l-1.500 9L20 9.500h-6.500z"/>',chest:'<path fill="currentColor" fill-rule="evenodd" d="M5 4h14a3 3 0 0 1 3 3v4H2V7a3 3 0 0 1 3-3zM2 12.500h7.500v2.500h5v-2.500H22V20H2zM11 11.500h2V14h-2z"/>',free:'<path fill="currentColor" fill-rule="evenodd" d="M4 1.500h16a2.500 2.500 0 0 1 2.500 2.500v16a2.500 2.500 0 0 1-2.500 2.500H4A2.500 2.500 0 0 1 1.500 20V4A2.500 2.500 0 0 1 4 1.500zM8 6v12.500h2.800v-4h2.400a4.250 4.250 0 0 0 0-8.500zm2.800 2.500h2.200a1.800 1.800 0 0 1 0 3.600h-2.200z"/>',chance:'<path d="M7.500 8.500C7.500 5.500 9.500 3.500 12 3.500s4.700 1.800 4.700 4.400c0 3.600-4.700 3.600-4.700 7.300" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="12" cy="20" r="2.100" fill="currentColor"/>',p0:'<path fill="currentColor" fill-rule="evenodd" d="M1.500 5.500h13V17H9.700a2.700 2.700 0 0 0-5.300 0H1.500zM15.500 8.500h4l3 4V17h-1.600a2.700 2.700 0 0 0-5.300 0h-.1zM17.200 10v2.800h3.400L18.700 10z"/><circle cx="7" cy="17.600" r="1.900" fill="currentColor"/><circle cx="18.200" cy="17.600" r="1.900" fill="currentColor"/>',p1:'<path fill="currentColor" d="M21.500 3.200c-1-1-2.600-.8-3.700.3L14.200 7 5 4.800 3.300 6.500l7.600 4-3.700 3.800-3-.4-1.400 1.400 3.700 2 2 3.700 1.400-1.400-.4-3 3.800-3.700 4 7.600 1.700-1.700L16.800 9.800l3.600-3.600c1.100-1.100 2.100-2 1.100-3z"/>',p2:'<path fill="currentColor" d="M12 1.500c4.700 0 8 3.200 8 7.300 0 3.400-2.800 6.300-5 8.200H9c-2.200-1.900-5-4.800-5-8.200 0-4.100 3.300-7.300 8-7.300zM9.500 18.500h5V22h-5z"/><path d="M12 2v14.500" stroke="var(--cut)" stroke-width="1.300"/><path d="M12 2C7.500 5.500 7.700 12 10 16.500M12 2c4.500 3.500 4.300 10 2 14.500" fill="none" stroke="var(--cut)" stroke-width="1.200"/>',p3:'<path fill="currentColor" fill-rule="evenodd" d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2h3.500A2.500 2.500 0 0 1 22 8.500V19a2.500 2.500 0 0 1-2.500 2.500h-15A2.500 2.500 0 0 1 2 19V8.500A2.500 2.500 0 0 1 4.500 6zm2 0h4V4h-4z"/><path d="M7 6.500V21M17 6.500V21" stroke="var(--cut)" stroke-width="1.500"/>'},Ws=(n,t="currentColor",e="#12302b",i="")=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"${i?` width="${i}" height="${i}"`:""} aria-hidden="true" style="color:${t};--cut:${e}">${nv[n]}</svg>`,Za=(n,t,e,i=128)=>new Promise(s=>{let r=new Image;r.onload=()=>s(r),r.onerror=()=>s(null),r.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(Ws(n,t,e,i).replaceAll("var(--cut)",e).replaceAll("currentColor",t))});var Mi=["#d1382f","#1f6fd0","#e08a00","#7a3fb0"],vi=1.62,Ye=4.5+vi,Ja="#f3e7c9",Fr="#1b2a25",iv="#173d36",sv=n=>n<.5?4*n*n*n:1-(-2*n+2)**3/2,_c=(n,t,e)=>n<t?t:n>e?e:n,Ui=(n,t,e)=>n+(t-n)*e,xc=n=>Math.floor(n/10)%4;function rv(n){let t=xc(n),e=n%10,i=e?-Ye+vi+e-.5:-Ye+vi/2,s=e?1:vi,r=Ye-vi/2,[a,o]=[[i,r],[r,-i],[-i,-r],[-r,i]][t];return{s:t,k:e,x:a,z:o,w:t%2?vi:s,d:t%2?s:vi}}var xs=At.map((n,t)=>rv(t)),xu=[[0,-1],[-1,0],[0,1],[1,0]],tp=[[1,0],[0,-1],[-1,0],[0,1]],av=n=>n.k==="land"?Oe[n.g].ic:n.k==="station"?{\u0627\u0644\u0645\u0637\u0627\u0631:"plane","\u0645\u062D\u0637\u0629 \u0627\u0644\u0642\u0637\u0627\u0631":"train",\u0627\u0644\u0645\u064A\u0646\u0627\u0621:"port"}[n.n]??"metro":n.k==="company"?n.n.includes("\u0627\u062A\u0635\u0627\u0644\u0627\u062A")?"tele":"power":{start:"start",jail:"jail",gojail:"gojail",free:"free",tax:"tax",chance:"chance",chest:"chest"}[n.k],ep=n=>n.k==="land"?Oe[n.g].c:{station:"#2b3f4a",company:"#5b6472",chance:"#e9b44c",chest:"#9fc5b0",tax:"#e3d3a6"}[n.k]??"#e3d3a6",np=n=>["land","station","company"].includes(n.k)?"#fff":Fr;async function ip(n,{onTap:t,onView:e,light:i=!1}={}){let s=new fc({canvas:n,antialias:!0,alpha:!1,powerPreference:"high-performance"});s.shadowMap.enabled=!i,s.shadowMap.autoUpdate=!1,s.toneMapping=ei;let r=Math.min(window.devicePixelRatio||1,i?1.25:2.5),a=new ua,o=new An(30,1,.5,120);a.background=new te("#d9c59b"),a.add(new Ea("#fff8e8","#b59b6a",2.1));let l=new Ca("#fff3da",1.9);l.position.set(-5,13,6),l.castShadow=!i,l.shadow.mapSize.setScalar(2048),Object.assign(l.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:2,far:30}),l.shadow.bias=-5e-4,l.shadow.normalBias=.02,l.shadow.radius=3,a.add(l);let c=(X,Z=.7,et=0)=>new Os({color:X,roughness:Z,metalness:et}),h=(X,Z,et=[0,0,0],st)=>{let at=new un(X,Z);return at.position.set(...et),st&&at.rotation.set(...st),at.castShadow=at.receiveShadow=!0,at},f=new un(new us(90,90).rotateX(-Math.PI/2),c("#d9c59b",1));f.position.y=-.42,f.receiveShadow=!0,a.add(f),a.add(h(new Hs(Ye*2+.5,.38,Ye*2+.5,3,.12),c("#0f2822",.6),[0,-.2,0]));let u={az:0,el:.95,zoom:1,fx:0,fz:0,span:13,top:!1,inset:{t:70,b:150,l:0,r:0}},p=!1,_=!1,y=!0,m=!1,g=0,b=0,I=!1,E="",C=new H,R=new H,d=()=>e?.({off:p,top:u.top}),x=i?1464:Math.min(s.capabilities.maxTextureSize,3172),v=x/(Ye*2),T=document.createElement("canvas");T.width=T.height=x;let w=T.getContext("2d"),D=new Er(T);D.colorSpace=xn,D.anisotropy=s.capabilities.getMaxAnisotropy();let k=new un(new us(Ye*2,Ye*2).rotateX(-Math.PI/2),new Os({map:D,roughness:.75}));k.receiveShadow=!0,a.add(k);let P={};await Promise.all([...At.map((X,Z)=>Za(av(X),np(X),ep(X),256).then(et=>P["t"+Z]=et)),...[0,1,2,3].map(X=>Za("p"+X,"#fff",Mi[X],128).then(Z=>P["p"+X]=Z)),Za("chance",Fr,"#e9b44c",256).then(X=>P.c=X),Za("chest",Fr,"#9fc5b0",256).then(X=>P.h=X)]);try{await Promise.all([document.fonts.load("600 20px Plex","\u0623\u0628"),document.fonts.load("400 20px Plex","\u0623\u0628"),document.fonts.load("600 20px Plex","09"),document.fonts.load("400 20px Plex","09")])}catch{}let O=(X,Z,et,st,at)=>{w.beginPath(),w.roundRect(X,Z,et,st,at)};function B(X,Z,et,st,at,kt,Ft=1.12){let Zt=X.split(" "),oe=ue=>`600 ${ue}px Plex, system-ui, sans-serif`,jt=at,le;for(w.fillStyle=kt,w.textAlign="center",w.textBaseline="middle";jt>at*.5&&(w.font=oe(jt),le=Zt.length>1&&(X.startsWith("\u0634\u0627\u0631\u0639 ")||w.measureText(X).width>st)?[Zt.slice(0,Math.ceil(Zt.length/2)).join(" "),Zt.slice(Math.ceil(Zt.length/2)).join(" ")]:[X],!le.every(ue=>w.measureText(ue).width<=st));jt*=.95);return le.forEach((ue,S)=>w.fillText(ue,Z,et+(S-(le.length-1)/2)*jt*Ft)),jt}let L=null,Y=!1;function W(X){let Z=At[X],et=xs[X],st=L?L.own[X]:-1,at=L?.m[X],kt=ep(Z),Ft=np(Z),Zt=!et.k,oe=Y;w.save(),w.translate((et.x+Ye)*v,(et.z+Ye)*v),oe||w.rotate([0,-1,2,1][et.s]*Math.PI/2);let jt=(oe?et.w:Zt?vi:1)*v,le=(oe?et.d:vi)*v,ue=.022*v,S=jt>le*1.2;if(w.beginPath(),w.rect(-jt/2,-le/2,jt,le),w.clip(),w.fillStyle=Zt?Ja:kt,O(-jt/2+ue,-le/2+ue,jt-2*ue,le-2*ue,.075*v),w.fill(),Zt){let N=P["t"+X];w.fillStyle="#d8a63f",w.beginPath(),w.arc(0,-.22*v,.43*v,0,7),w.fill(),N&&w.drawImage(N,-.27*v,-.49*v,.54*v,.54*v),B(Z.n,0,.5*v,jt*.92,.26*v,Fr,1)}else{let N=P["t"+X],$=st>=0?.3*v:0,V=oe?[[0,1],[1,0],[0,-1],[-1,0]][et.s]:[0,1],G=jt-(V[0]?$:0),ft=le-(V[1]?$:0),Tt=-V[0]*$/2,dt=-V[1]*$/2,_t=Z.n.includes(" ");if(w.save(),w.translate(Tt,dt),at&&(w.globalAlpha=.5),S?(N&&w.drawImage(N,G*.5-.62*v,-.27*v,.52*v,.52*v),B(Z.n,-G*.5+(G-.66*v)/2+.03*v,Z.p??Z.a?(_t?-.17:-.13)*v:0,G-.74*v,(_t?.22:.25)*v,Ft,1.05),(Z.p??Z.a)&&B(String(Z.p??Z.a).replace(/\d/g,bt=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[bt]),-G*.5+(G-.66*v)/2+.03*v,.3*v,G-.74*v,.22*v,Ft)):(N&&w.drawImage(N,(_t?-.23:-.25)*v,-ft/2+(_t?.07:.1)*v,(_t?.46:.5)*v,(_t?.46:.5)*v),B(Z.n,0,-ft/2+(_t?.75:.8)*v,jt*.93,(_t?.2:.25)*v,Ft,1.05),(Z.p??Z.a)&&B(String(Z.p??Z.a).replace(/\d/g,bt=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[bt]),0,ft/2-.17*v,jt*.9,.215*v,Ft)),w.restore(),at&&(w.save(),w.translate(Tt,dt),w.rotate(-.35),w.fillStyle=Fr,O(-.46*v,-.16*v,.92*v,.32*v,.06*v),w.fill(),B("\u0645\u0631\u0647\u0648\u0646\u0629",0,0,.84*v,.24*v,"#ffd772"),w.restore()),st>=0){let bt=V[0]?[V[0]>0?jt/2-$:-jt/2,-le/2,$,le]:[-jt/2,V[1]>0?le/2-$:-le/2,jt,$];w.fillStyle=Ja,w.fillRect(...bt);let zt=.035*v;w.fillStyle=Mi[st],O(bt[0]+zt,bt[1]+zt,bt[2]-2*zt,bt[3]-2*zt,.06*v),w.fill();let Qt=.22*v;P["p"+st]&&w.drawImage(P["p"+st],bt[0]+bt[2]/2-Qt/2,bt[1]+bt[3]/2-Qt/2,Qt,Qt)}}w.restore()}function j(){let X=vi*v,Z=x-2*X;w.fillStyle=iv,w.fillRect(X,X,Z,Z),w.strokeStyle="#d8a63f",w.lineWidth=.035*v,O(X+.2*v,X+.2*v,Z-.4*v,Z-.4*v,.25*v),w.stroke();let et=[[-3.2,2.6],[-1.4,3.1],[.4,2.2],[2.6,2.9],[3.3,.9],[2.9,-1.6],[3.1,-3],[.9,-2.6],[-1.1,-3.1],[-3,-2.3],[-3.3,-.2]].map(([st,at])=>[x/2+st*v,x/2+at*v]);w.setLineDash([.16*v,.13*v]),w.strokeStyle="rgba(243,231,201,.35)",w.lineWidth=.045*v,w.beginPath(),w.moveTo(...et[0]);for(let st=1;st<et.length;st++){let[at,kt]=et[st-1],[Ft,Zt]=et[st];w.quadraticCurveTo(at+(Zt-kt)*.25,kt-(Ft-at)*.25,Ft,Zt)}w.stroke(),w.setLineDash([]),et.forEach(([st,at],kt)=>{w.fillStyle=kt%3?"#8fc0a7":"#ffd772",w.beginPath(),w.arc(st,at,.085*v,0,7),w.fill()}),B("\u062F\u0631\u0628 \u0627\u0644\u0642\u0648\u0627\u0641\u0644",x/2,x/2-.05*v,4.4*v,.86*v,Ja);for(let[st,at,kt,Ft,Zt,oe]of[["c",-2.05,1.45,"#e9b44c","\u062D\u0638",-.12],["h",2.05,1.45,"#9fc5b0","\u0635\u0646\u062F\u0648\u0642",.12]])w.save(),w.translate(x/2+at*v,x/2+kt*v),w.rotate(oe),w.fillStyle="#0c211c",O(-.83*v,-.49*v,1.72*v,1.1*v,.1*v),w.fill(),w.fillStyle=Ja,O(-.87*v,-.55*v,1.74*v,1.1*v,.1*v),w.fill(),w.fillStyle=Ft,O(-.8*v,-.48*v,1.6*v,.96*v,.07*v),w.fill(),P[st]&&w.drawImage(P[st],.1*v,-.28*v,.56*v,.56*v),B(Zt,-.34*v,0,.8*v,.3*v,Fr),w.restore()}function rt(X){let Z=L?L.own.join()+L.m.join()+Y:"x"+Y;Z===E&&!X||(E=Z,w.fillStyle=Ja,w.fillRect(0,0,x,x),j(),At.forEach((et,st)=>W(st)),D.needsUpdate=!0,Ne())}let St=c("#f7f1e1",.5),It=c("#26333a",.6),Q=c("#d8a63f",.4,.3),Mt=(X,Z=18)=>new ba(X,Z,12),Et=(X,Z,et,st=18)=>new Fs(X,Z,et,st),Lt=(X,Z,et,st=.03)=>new Hs(X,Z,et,2,st),yt=Mi.map((X,Z)=>{let et=new di,st=c(X,.42),at=h(Et(.27,.3,.07,28),St,[0,.035,0]),kt=h(Et(.22,.22,.03,28),st,[0,.08,0]);et.add(at,kt);let Ft=new di;if(Ft.position.y=.1,et.add(Ft),Z===0){Ft.add(h(Lt(.4,.26,.24),st,[-.07,.22,0]),h(Lt(.17,.2,.24),St,[.23,.19,0]),h(Lt(.06,.08,.2,.01),It,[.29,.22,0]));for(let oe of[-.16,.2])for(let jt of[-.11,.11])Ft.add(h(Et(.065,.065,.05).rotateX(Math.PI/2),It,[oe,.07,jt]))}if(Z===1){let oe=new di;oe.position.y=.3,oe.rotation.z=.2;let jt=Mt(.1);jt.scale(2.7,1,1);let le=Lt(.16,.03,.62,.012);oe.add(h(jt,st),h(le,St,[0,.01,0]),h(Lt(.09,.025,.26,.01),St,[-.23,.03,0]),h(Lt(.1,.16,.025,.01),st,[-.23,.1,0])),Ft.add(h(Et(.02,.03,.24),Q,[0,.12,0]),oe)}if(Z===2){let oe=Mt(.22,24);oe.scale(1,1.08,1);let jt=new Ar(.222,.022,8,28);Ft.add(h(oe,st,[0,.46,0]),h(jt,St,[0,.46,0],[Math.PI/2,0,0]),h(new Fs(.13,.06,.1,18),St,[0,.24,0]),h(Lt(.13,.1,.13,.02),It,[0,.06,0]));for(let le of[-.05,.05])Ft.add(h(Et(.008,.008,.12),Q,[le,.15,0]))}Z===3&&Ft.add(h(Lt(.42,.32,.18,.05),st,[0,.2,0]),h(Lt(.04,.33,.19,.01),St,[-.12,.2,0]),h(Lt(.04,.33,.19,.01),St,[.12,.2,0]),h(new Ar(.075,.02,8,18,Math.PI),It,[0,.36,0]));let Zt=new un(new Sa(.36,.44,40).rotateX(-Math.PI/2),new Tr({color:"#ffd772",transparent:!0,depthWrite:!1}));return Zt.position.y=.012,Zt.visible=!1,et.add(Zt),et.userData={ring:Zt,q:Ft},et.scale.setScalar(1.12),a.add(et),et}),$t=(X,Z,et)=>{let st=xs[Z],at=[0,1,2,3].filter(S=>et[S]===Z),kt=at.indexOf(X),Ft=at.length,[Zt,oe]=tp[st.s],[jt,le]=xu[st.s],ue=[[[0,-.12]],[[-.24,-.12],[.24,-.12]],[[-.25,.18],[.25,.18],[0,-.32]],[[-.25,.2],[.25,.2],[-.25,-.32],[.25,-.32]]][Ft-1]?.[kt]??[0,0];return[st.x+Zt*ue[0]-jt*-ue[1],st.z+oe*ue[0]-le*-ue[1]]},He=()=>{let X=new Ma(.165,.13,4).rotateY(Math.PI/4);return X.translate(0,.225,0),X},Ot=(X,Z,et)=>{let st=new _a(X,Z,et);return st.castShadow=!0,st.frustumCulled=!1,st.count=0,a.add(st),st},ae=(X,...Z)=>X.translate(...Z),me=Ot(ae(new kn(.17,.16,.19),0,.08,0),c("#f7edd2"),32),Kt=Ot(He(),c("#fff",.55),32),qe=Ot(ae(new Hs(.5,.46,.26,2,.03),0,.23,0),c("#f7edd2"),12),De=Ot(ae(new kn(.56,.07,.32),0,.49,0),c("#fff",.55),12),an=Ot(ae(new kn(.3,.14,.05),0,.6,0),Q,12),Ee=Ot(ae(new kn(.38,.1,.275),0,.3,0),c("#3b5a66",.3),12),Nn=Ot(ae(new kn(.38,.1,.275),0,.13,0),c("#3b5a66",.3),12),ye=new hn,dn=new te,Tn="";function Un(X){let Z=L?L.h.map((at,kt)=>at?at+"x"+L.own[kt]:"").join():"";if(Z===Tn&&!X)return;Tn=Z;let et=0,st=0;L&&L.h.forEach((at,kt)=>{if(!at)return;let Ft=xs[kt],[Zt,oe]=xu[Ft.s],[jt,le]=tp[Ft.s],ue=vi/2+.16,S=Ft.s*Math.PI/2;if(dn.set(Mi[L.own[kt]]??"#888"),at===5){ye.position.set(Ft.x+Zt*ue,0,Ft.z+oe*ue),ye.rotation.set(0,S,0),ye.scale.setScalar(1),ye.updateMatrix();for(let N of[qe,De,an,Ee,Nn])N.setMatrixAt(st,ye.matrix);De.setColorAt(st,dn),st++}else for(let N=0;N<at;N++){let $=(N-(at-1)/2)*.235;ye.position.set(Ft.x+Zt*ue+jt*$,0,Ft.z+oe*ue+le*$),ye.rotation.set(0,S,0),ye.scale.setScalar(1),ye.updateMatrix(),me.setMatrixAt(et,ye.matrix),Kt.setMatrixAt(et,ye.matrix),Kt.setColorAt(et,dn),et++}});for(let at of[me,Kt])at.count=et;for(let at of[qe,De,an,Ee,Nn])at.count=st;for(let at of[me,Kt,qe,De,an,Ee,Nn])at.instanceMatrix.needsUpdate=!0,at.instanceColor&&(at.instanceColor.needsUpdate=!0);ct(),Ne()}let z=X=>{let Z=document.createElement("canvas");Z.width=Z.height=128;let et=Z.getContext("2d");et.fillStyle="#fffaf0",et.fillRect(0,0,128,128),et.fillStyle="#a5322c";let st={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]}[X];for(let[kt,Ft]of st)et.beginPath(),et.arc(64+kt*31,64+Ft*31,13.5,0,7),et.fill();let at=new Er(Z);return at.colorSpace=xn,at.anisotropy=4,new Os({map:at,roughness:.4})},Fn=[3,4,1,6,2,5].map(z),Pe=new Hs(.62,.62,.62,3,.09),Se=[0,1].map(()=>{let X=new un(Pe,Fn);return X.castShadow=!0,X.visible=!1,a.add(X),X}),xt={1:[0,0,0],6:[Math.PI,0,0],2:[-Math.PI/2,0,0],5:[Math.PI/2,0,0],3:[0,0,Math.PI/2],4:[0,0,-Math.PI/2]},We=X=>new Bn().setFromEuler(new mi(...xt[X])),Dt=null,Ht=()=>{let[X,Z]=ht()||u.top?[0,-1.75]:[u.fx,u.fz];return new H(X,.31,Z)},A=[],M=null,q=matchMedia("(prefers-reduced-motion: reduce)").matches,lt=()=>i||q?.45:1,it=(X,Z,et=0)=>new Promise(st=>{A.push({t0:performance.now()+et*lt(),dur:X*lt(),step:Z,done:st}),Ne()}),ct=()=>{i||(s.shadowMap.needsUpdate=!0)},ut=[0,0,0,0],J=[0,0,0,0],tt=-1;function mt(X=-1){let Z=ut.map((et,st)=>J[st]?-1:et);yt.forEach((et,st)=>{if(et.visible=!J[st]&&!!L,st===X||J[st])return;let[at,kt]=$t(st,ut[st],Z);if(Math.hypot(et.position.x-at,et.position.z-kt)>.01){let Ft=et.position.x,Zt=et.position.z;it(220,oe=>et.position.set(Ui(Ft,at,oe),0,Ui(Zt,kt,oe)))}et.rotation.y=xc(ut[st])*Math.PI/2}),ct()}let F=()=>{let X=ut.map((Z,et)=>J[et]?-1:Z);yt.forEach((Z,et)=>{if(Z.visible=!J[et]&&!!L,!J[et]){let[st,at]=$t(et,ut[et],X);Z.position.set(st,0,at),Z.rotation.y=xc(ut[et])*Math.PI/2}}),ct(),Ne()};async function nt(X,Z,et,st){let at=yt[X],kt=Z,Ft=Math.sign(et),Zt=Math.abs(et),oe=st?70:Zt>12?85:165;for(let jt=0;jt<Zt;jt++){let le=(kt+Ft+40)%40,ue=at.position.clone(),S=xs[le],N=xc(le)*Math.PI/2,$=at.rotation.y,V=Math.atan2(Math.sin(N-$),Math.cos(N-$));ut[X]=le,X===tt&&Rt(),await it(oe,G=>{at.position.set(Ui(ue.x,S.x,G),Math.sin(Math.PI*G)*.28,Ui(ue.z,S.z,G)),at.rotation.y=$+V*G,ct()}),kt=le}mt()}async function K(X,Z){let et=yt[X],st=et.position.clone();ut[X]=Z;let at=xs[Z];Rt(),await it(700,kt=>{let Ft=sv(kt);et.position.set(Ui(st.x,at.x,Ft),Math.sin(Math.PI*Ft)*2.4,Ui(st.z,at.z,Ft)),ct()}),mt()}let pt={tumble(){if(Dt)return;Dt={t:performance.now()};let X=Ht();Se.forEach((Z,et)=>{Z.visible=!0,Z.position.copy(X).add(new H(et?.5:-.5,.9,0))}),Ne()},stopDice(){Dt=null},async roll([X,Z]){let et=Dt;Dt=null;let st=Ht(),at=u.az;await Promise.all(Se.map((kt,Ft)=>{kt.visible=!0;let Zt=new H(Ft?.52:-.52,0,Ft?-.12:.14).applyAxisAngle(new H(0,1,0),at).add(st),oe=et?kt.position.clone():Zt.clone().add(new H(0,2.6,2).applyAxisAngle(new H(0,1,0),at)),jt=new Bn().setFromAxisAngle(new H(0,1,0),at+(Ft?-.22:.3)).multiply(We(Ft?Z:X)),le=new H(1,.4,Ft?-.7:.6).normalize(),ue=new Bn;return it(620,S=>{let N=1-(1-S)**2,$=S<.55?Ui(oe.y,Zt.y,(S/.55)**2):Zt.y+Math.abs(Math.sin((S-.55)/.45*Math.PI))*.3*(1-S);kt.position.set(Ui(oe.x,Zt.x,N),$,Ui(oe.z,Zt.z,N)),kt.quaternion.copy(jt).premultiply(ue.setFromAxisAngle(le,(1-N)*9)),ct()})})),await it(160,()=>{})},setDice(X){let Z=Ht(),et=u.az;Se.forEach((st,at)=>{st.visible=!!X?.[0],st.visible&&(st.position.copy(new H(at?.52:-.52,0,at?-.12:.14).applyAxisAngle(new H(0,1,0),et).add(Z)),st.quaternion.setFromAxisAngle(new H(0,1,0),et+(at?-.22:.3)).multiply(We(X[at])))}),ct(),Ne()},set(X,{place:Z=!0}={}){L=X,rt(),Un(),J=X?X.p.map(et=>et.o):[0,0,0,0],Z?(ut=X?X.p.map(et=>et.s):[0,0,0,0],F()):mt()},walk:nt,jump:K,turnTo(X,Z=!0){let et=X!==tt;tt=X,yt.forEach((st,at)=>st.userData.ring.visible=at===X&&Z),et&&Rt(),Ne()},setTop(X){u.top=X,pt.resetView()},resetView(X){p=!1,_=!1,Rt(!0,X),d()},scenicView(){_=!0,p=!1,Object.assign(u,{az:.62,el:.5,zoom:1,fx:0,fz:0,span:ht()?11:8.2}),M=null,ot(),Ne()},setInset(X){Object.assign(u.inset,X),_?pt.scenicView():p?ot():Rt(!0),Ne()},view:u,gl:s,get idle(){return!A.length&&!M&&!Dt},start(){y=!1,ir(),Ne()},screenOf(X){let Z=xs[X],et=new H(Z.x,0,Z.z).project(o);return[(et.x+1)/2*n.clientWidth,(1-et.y)/2*n.clientHeight]},redraw:()=>rt(!0),get off(){return p}},ht=()=>n.clientWidth>n.clientHeight;function gt(){if(u.top)return{az:0,el:1.5,zoom:1,fx:0,fz:0,span:Ye*2+.3};if(ht())return{az:0,el:1.02,zoom:1,fx:0,fz:.1,span:Ye*2+.5};let X=tt<0?0:tt,Z=ut[X],et=xs[Z],st=et.s,[at,kt]=xu[st],Ft=_c(st%2?et.z:et.x,-Ye+3.1,Ye-3.1),Zt=Ye-2.75;return{az:st*Math.PI/2,el:1.02,zoom:1,fx:st%2?-at*Zt:Ft,fz:st%2?Ft:-kt*Zt,span:6.5}}function Rt(X,Z){if((p||_)&&!X)return;let et=gt();et.az=u.az+Math.atan2(Math.sin(et.az-u.az),Math.cos(et.az-u.az)),Z?(Object.assign(u,et),M=null,ot()):M={to:et,from:{...u},t0:performance.now(),d:(u.top||ht()?500:620)*(i?.5:1)},Jt(u.top),Ne()}function Jt(X){Y!==X&&(Y=X,rt())}function ot(){let X=n.clientWidth||1,Z=n.clientHeight||1,et=u.inset,st=Math.max(80,X-et.l-et.r),at=Math.max(80,Z-et.t-et.b);o.fov=28,o.aspect=X/Z,o.clearViewOffset(),R.set(u.fx,0,u.fz);let kt=u.el,Ft=C.set(Math.sin(u.az)*Math.cos(kt),Math.sin(kt),Math.cos(u.az)*Math.cos(kt)).clone(),Zt=Math.tan(o.fov*Math.PI/360),oe=u.span>12,jt=X/2,le=Z/2,ue;if(oe){let S=6,N=90,$=()=>{let G=9,ft=-9,Tt=9,dt=-9;for(let _t of[-1,1])for(let bt of[-1,1]){let zt=C.set(_t*(Ye+.25),-.2,bt*(Ye+.25)).project(o);G=Math.min(G,zt.x),ft=Math.max(ft,zt.x),Tt=Math.min(Tt,zt.y),dt=Math.max(dt,zt.y)}return[(ft-G)/2*X,(dt-Tt)/2*Z,(G+ft)/4*X+X/2,Z/2-(Tt+dt)/4*Z]},V=[R.x,R.z];R.set(0,0,0);for(let G=0;G<18;G++){ue=(S+N)/2,Nt(Ft,ue);let[ft,Tt]=$();ft>st||Tt>at?S=ue:N=ue}Nt(Ft,N),[,,jt,le]=$(),R.set(V[0],0,V[1]),Nt(Ft,N/u.zoom),o.setViewOffset(X,Z,jt-(et.l+st/2),le-(et.t+at/2),X,Z)}else{ue=u.span/2/Zt*Z/st,Nt(Ft,ue/u.zoom);let S=-C.set(R.x+Math.sin(u.az)*3,-.1,R.z+Math.cos(u.az)*3).project(o).y/2*Z;o.setViewOffset(X,Z,jt-(et.l+st/2),le-(et.t+(_?at*.5:Math.min(at*.62,at-S-4))),X,Z)}o.updateProjectionMatrix(),o.updateMatrixWorld()}function Nt(X,Z){o.position.copy(R).addScaledVector(X,Z),o.lookAt(R),o.updateProjectionMatrix(),o.updateMatrixWorld()}let Gt=new Map,vt=new Pa,ge=new $n(new H(0,1,0),0),pe=null,On=0,Cs=X=>{let Z=n.getBoundingClientRect();return vt.setFromCamera(new ne((X.clientX-Z.left)/Z.width*2-1,1-(X.clientY-Z.top)/Z.height*2),o),vt.ray.intersectPlane(ge,new H)},Zr=X=>X?xs.findIndex(Z=>Math.abs(X.x-Z.x)<=Z.w/2&&Math.abs(X.z-Z.z)<=Z.d/2):-1,vo=()=>{p||(p=!0,d())};n.addEventListener("pointerdown",X=>{n.setPointerCapture?.(X.pointerId),Gt.set(X.pointerId,[X.clientX,X.clientY]),On=0,pe=Gt.size>1?null:{x:X.clientX,y:X.clientY,p:Cs(X),moved:!1,touch:X.pointerType==="touch"}}),n.addEventListener("pointermove",X=>{if(!Gt.has(X.pointerId))return;if(Gt.set(X.pointerId,[X.clientX,X.clientY]),Gt.size===2){let[et,st]=[...Gt.values()],at=Math.hypot(et[0]-st[0],et[1]-st[1]);On&&Kr(u.zoom*at/On),On=at;return}if(!pe||_)return;if(!pe.moved){if(Math.hypot(X.clientX-pe.x,X.clientY-pe.y)<(pe.touch?12:6))return;pe.moved=!0,M=null,vo()}let Z=Cs(X);Z&&pe.p&&(u.fx=_c(u.fx+pe.p.x-Z.x,-Ye,Ye),u.fz=_c(u.fz+pe.p.z-Z.z,-Ye,Ye),ot(),pe.p=Cs(X),Ne())});let Jr=X=>{let Z=pe;Gt.delete(X.pointerId),pe=null,On=0,Z&&!Z.moved&&X.type==="pointerup"&&!Gt.size&&t?.(Zr(Cs(X)))};n.addEventListener("pointerup",Jr),n.addEventListener("pointercancel",Jr),n.addEventListener("wheel",X=>{X.preventDefault(),Kr(u.zoom*Math.exp(-X.deltaY*.0012))},{passive:!1});function Kr(X){_||(M=null,u.zoom=_c(X,.5,3),vo(),ot(),Ne())}function Ne(){!m&&!y&&(m=!0,requestAnimationFrame(jr))}function jr(X){m=!1;let Z=performance.now(),et=!1;if(A.length){let st=A;A=[];for(let at of st){let kt=(Z-at.t0)/Math.max(1,at.dur);kt<0?A.push(at):kt>=1?(at.step(1),at.done()):(at.step(kt),A.push(at))}et=!0}if(Dt){let st=(Z-Dt.t)/1e3;Se.forEach((at,kt)=>{at.rotation.set(st*9+kt,st*7.5,st*6+kt*2),at.position.y=1.15+Math.sin(st*8+kt*2)*.16}),et=!0,i||ct()}if(M){let st=Math.min(1,(Z-M.t0)/M.d),at=1-(1-st)**3;for(let kt of["az","el","zoom","fx","fz","span"])u[kt]=Ui(M.from[kt],M.to[kt],at);st>=1&&(M=null),ot(),et=!0}s.render(a,o),et&&I&&(b=b*.85+Math.min(X-g,400)*.15,b>45&&r>1&&(r=Math.max(1,r-.5),b=16,ir())),g=X,I=et,(et||A.length)&&Ne()}function ir(){let X=n.clientWidth,Z=n.clientHeight;!X||!Z||(s.setPixelRatio(r),s.setSize(X,Z,!1),ot(),ct(),Ne())}return addEventListener("resize",()=>{_?pt.scenicView():p||Rt(!0,!0),ir()}),n.addEventListener("webglcontextrestored",()=>{ct(),Ne()}),rt(!0),F(),pt}var vu=()=>[...Array(16).keys()];function ap({first:n=0,auc:t=1}={}){return{p:[0,1,2,3].map(()=>({c:Kd,s:0,j:0,k:[],o:0})),own:Array(40).fill(-1),h:Array(40).fill(0),m:Array(40).fill(0),t:n,first:n,auc:t,ph:"roll",d:[0,0],db:0,tn:1,rd:1,dk:{chance:vu(),chest:vu()},cd:null,q:[],mv:0,a:null,aq:[],of:[],on:0,bo:[0,0,0,0],ev:[],lg:[],win:-1,why:"",sn:0}}var Fi=n=>[0,1,2,3].filter(t=>!n.p[t].o),Si=n=>n.ph==="over"?"over":n.q.length?"debt":n.a?"auc":n.ph,Ka=n=>jd-n.h.reduce((t,e)=>t+(e<5?e:0),0),Mu=n=>Qd-n.h.filter(t=>t===5).length,ja=(n,t)=>{let e=n.own[t];return e>=0&&At[t].k==="land"&&yi[At[t].g].every(i=>n.own[i]===e)},Oi=(n,t)=>At[t].k==="land"&&yi[At[t].g].some(e=>n.h[e]>0),bi=n=>At[n].p/2,qs=n=>Math.ceil(At[n].p/2*1.1),Zs=n=>Math.ceil(At[n].p/20),sp=(n,t,e)=>t.filter(i=>n.own[i]===e).length;function Su(n,t,{x:e=1,sum:i=n.d[0]+n.d[1],ten:s=!1}={}){let r=At[t],a=n.own[t];return a<0||n.m[t]?0:r.k==="station"?25*2**(sp(n,$a,a)-1)*e:r.k==="company"?i*(s||sp(n,qa,a)===2?10:4):r.r[n.h[t]]*(n.h[t]===0&&ja(n,t)?2:1)}var vs=(n,t)=>n.p[t].c+n.own.reduce((e,i,s)=>i!==t?e:e+(n.m[s]?bi(s):At[s].p)+(n.h[s]?n.h[s]*Oe[At[s].g].cost:0),0),Ys=(n,t)=>n.p[t].c+n.own.reduce((e,i,s)=>i!==t?e:e+(n.m[s]?0:bi(s))+(n.h[s]?n.h[s]*Oe[At[s].g].cost/2:0),0),Re=(n,t,e,i={})=>{n.lg.push({p:t,k:e,...i}),n.lg.length>40&&n.lg.shift(),n.ev.push({p:t,k:e,...i})};function ov(n){for(let t=0;t<60&&n.ph!=="over";t++){let e=n.q[0];if(e){if(n.p[e.p].o){n.q.shift();continue}if(n.p[e.p].c<e.a)return;n.p[e.p].c-=e.a,e.to>=0&&!n.p[e.to].o&&(n.p[e.to].c+=e.a),n.q.shift(),Re(n,e.p,"pay",{a:e.a,to:e.to,w:e.w,i:e.i});continue}if(n.mv){let i=n.mv;n.mv=0,Or(n,n.t,i);continue}if(!n.a&&n.aq.length){let i=n.aq.shift();n.a={i,b:0,by:-1,in:Fi(n)},Re(n,-1,"auc",{i});return}if(n.a)return;n.ph==="dead"&&op(n);return}}var ys=(n,t,e,i,s,r)=>{e>0&&n.q.push({p:t,a:e,to:i,w:s,i:r})};function op(n){n.db=0,n.cd=null;do n.t=(n.t+1)%4,n.t===n.first&&n.rd++;while(n.p[n.t].o);n.ph="roll",n.tn++}var yc=n=>{n.ph=n.db?"roll":"end"};function bu(n,t){let e=n.p[t];Re(n,t,"jail",{from:e.s}),e.s=gc,e.j=1,n.db=0,n.ph="end"}function Or(n,t,e,i){let s=n.p[t],r=s.s;s.s=(r+e+40)%40,Re(n,t,"move",{from:r,to:s.s,n:e}),e>0&&s.s<r&&(s.c+=Ur,Re(n,t,"pass",{a:Ur})),lv(n,t,i)}function lv(n,t,e={}){let i=n.p[t].s,s=At[i];if(yc(n),s.k==="gojail")return bu(n,t);if(s.k==="tax")return ys(n,t,s.a,-1,"tax",i);if(s.k==="chance"||s.k==="chest"){n.ph="card";return}if(!_s(i))return;let r=n.own[i];if(r<0){n.ph="buy";return}r!==t&&!n.m[i]&&ys(n,t,Su(n,i,e),r,"rent",i)}function cv(n,t,e,i){let s=n.dk[e],r=s.splice(i,1)[0],a=Ya[e][r],o=n.p[t];if(!s.length){let l=n.p.flatMap(c=>c.k);n.dk[e]=vu().filter(c=>!l.includes(e+c)&&!(a.free&&c===r))}if(n.cd={d:e,i:r,p:t},Re(n,t,"card",{d:e,i:r}),yc(n),a.free&&o.k.push(e+r),a.cash>0&&(o.c+=a.cash),a.cash<0&&ys(n,t,-a.cash,-1,"card"),a.each)for(let l of Fi(n))l!==t&&(a.each>0?ys(n,l,a.each,t,"card"):ys(n,t,-a.each,l,"card"));if(a.fix){let l=0;n.own.forEach((c,h)=>{c===t&&n.h[h]&&(l+=n.h[h]===5?a.fix[1]:n.h[h]*a.fix[0])}),ys(n,t,l,-1,"card")}if(a.jail)return bu(n,t);if(a.back)return Or(n,t,-a.back);if(a.go!==void 0)return Or(n,t,(a.go-o.s+40)%40||40);if(a.near){let l=a.near==="station"?$a:qa,c=l.find(h=>h>o.s)??l[0];Or(n,t,(c-o.s+40)%40,a.near==="station"?{x:2}:{ten:!0})}}function yu(n){let t=n.a;n.a=null,t.by>=0?(n.p[t.by].c-=t.b,n.own[t.i]=t.by,Re(n,t.by,"won",{i:t.i,a:t.b})):Re(n,-1,"unsold",{i:t.i})}function Qa(n,t,e){let i=At[e];if(i?.k!=="land"||n.own[e]!==t||!ja(n,e))return"set";let s=yi[i.g];return s.some(r=>n.m[r])?"mort":n.h[e]>=5?"max":s.some(r=>n.h[r]<n.h[e])?"even":(n.h[e]<4?Ka(n)<1:Mu(n)<1)?"bank":n.p[t].c<Oe[i.g].cost?"cash":""}var vc=(n,t,e)=>At[e]?.k==="land"&&n.own[e]===t&&n.h[e]>0&&yi[At[e].g].every(i=>n.h[i]<=n.h[e]),Mc=(n,t,e)=>_s(e)&&n.own[e]===t&&!n.m[e]&&!Oi(n,e),to=(n,t,e)=>_s(e)&&n.own[e]===t&&!!n.m[e]&&n.p[t].c>=qs(e)&&!(n.a?.by===t&&n.p[t].c-qs(e)<n.a.b);function lp(n,t,e){let i=yi[At[e].g],s=Oe[At[e].g].cost/2;if(n.h[e]===5&&Ka(n)<4){let r=Ka(n)+i.reduce((c,h)=>c+(n.h[h]<5?n.h[h]:0),0),a=i.reduce((c,h)=>c+n.h[h],0),o=Math.min(r,i.length*4),l=Math.floor(o/i.length);o-=l*i.length,i.forEach((c,h)=>{n.h[c]=Math.min(4,l+(h<o?1:0))}),n.p[t].c+=(a-i.reduce((c,h)=>c+n.h[h],0))*s}else n.h[e]--,n.p[t].c+=s}function hv(n,t,e){let i=n.p[t],s=()=>At.map((a,o)=>o).filter(a=>n.own[a]===t),r=(a,o)=>At[a].p-At[o].p;for(let a of[0,1,2])for(;i.c<e;){if(a===1){let l=s().filter(c=>vc(n,t,c)).sort(r)[0];if(l===void 0)break;lp(n,t,l),Re(n,t,"sell",{i:l});continue}let o=s().filter(l=>Mc(n,t,l)&&(a||!ja(n,l))).sort(r)[0];if(o===void 0)break;n.m[o]=1,i.c+=bi(o),Re(n,t,"mort",{i:o})}return i.c>=e}var rp=(n,t,e)=>e&&Array.isArray(e.l)&&new Set(e.l).size===e.l.length&&e.l.length<=28&&e.l.every(i=>Number.isInteger(i)&&_s(i)&&n.own[i]===t&&!Oi(n,i))&&Number.isInteger(e.c)&&e.c>=0&&Number.isInteger(e.k)&&e.k>=0&&e.k<=n.p[t].k.length;function $s(n,t){if(!t||t.f===t.t||![t.f,t.t].every(r=>Number.isInteger(r)&&n.p[r]&&!n.p[r].o))return"who";if(!rp(n,t.f,t.g)||!rp(n,t.t,t.r))return"own";let e=r=>r.l.length||r.c||r.k;if(!e(t.g)||!e(t.r))return"empty";let i=r=>r.l.reduce((a,o)=>a+(n.m[o]?Zs(o):0),0),s=r=>n.a?.by===r?n.a.b:0;return n.p[t.f].c-t.g.c+t.r.c-i(t.r)<s(t.f)||n.p[t.f].c<t.g.c?"cashF":n.p[t.t].c-t.r.c+t.g.c-i(t.g)<s(t.t)||n.p[t.t].c<t.r.c?"cashT":""}function uv(n,t){let e=(i,s,r)=>{for(let a of r.l)n.own[a]=s,n.m[a]&&(n.p[s].c-=Zs(a));n.p[i].c-=r.c,n.p[s].c+=r.c,n.p[s].k.push(...n.p[i].k.splice(0,r.k))};e(t.f,t.t,t.g),e(t.t,t.f,t.r),Re(n,t.f,"trade",{to:t.t,g:t.g,r:t.r})}function fv(n,t){let e=n.q[0].to,i=n.p[t],s=At.map((a,o)=>o).filter(a=>n.own[a]===t);for(let a of s)n.h[a]&&(i.c+=n.h[a]*Oe[At[a].g].cost/2,n.h[a]=0);if(i.o=1,i.j=0,n.q=n.q.filter(a=>a.p!==t),Re(n,t,"broke",{to:e}),n.a&&(n.a.in=n.a.in.filter(a=>a!==t)),e>=0&&!n.p[e].o){n.p[e].c+=i.c;let a=0;for(let o of s)n.own[o]=e,n.m[o]&&(a+=Zs(o));n.p[e].k.push(...i.k),ys(n,e,a,-1,"fee")}else{for(let a of s)n.own[a]=-1,n.m[a]=0;for(let a of i.k){let o=a.startsWith("chance")?"chance":"chest";n.dk[o].push(+a.slice(o.length))}n.auc&&Fi(n).length>1&&n.aq.push(...s)}i.c=0,i.k=[],t===n.t&&(n.ph="dead",n.mv=0);let r=Fi(n);r.length===1&&cp(n,r[0],"last")}function cp(n,t,e){n.ph="over",n.win=t,n.why=e,n.a=null,n.q=[],n.aq=[],n.of=[],Re(n,t,"over",{w:e})}function Ms(n,t,e){if(n.ph==="over")return null;let i=structuredClone(n),s=i.p[t],r=Si(i),a=t===i.t;i.ev=[],i.sn=(n.sn??0)+1;let o=()=>(ov(i),i.of=i.of.filter(l=>!$s(i,l)),i);if(t===-1){if(e.t==="dice"&&r==="roll"&&e.d?.every(l=>Number.isInteger(l)&&l>=1&&l<=6)){let[l,c]=i.d=e.d,h=i.p[i.t],f=l===c;return i.cd=null,Re(i,i.t,"dice",{d:[l,c]}),h.j?f?(h.j=0,i.db=0,Re(i,i.t,"out",{w:"dbl"}),Or(i,i.t,l+c)):h.j<3?(h.j++,i.ph="end"):(h.j=0,i.db=0,i.ph="end",ys(i,i.t,Qi,-1,"bail"),i.mv=l+c):(i.db=f?i.db+1:0,i.db===3?bu(i,i.t):Or(i,i.t,l+c)),o()}if(e.t==="draw"&&r==="card"){let l=At[i.p[i.t].s].k;return e.i>=0&&e.i<i.dk[l].length?(cv(i,i.t,l,e.i),o()):null}if(e.t==="aucend"&&i.a)return yu(i),o();if(e.t==="time"){let l=Fi(i).sort((c,h)=>vs(i,h)-vs(i,c)||i.p[h].c-i.p[c].c);return cp(i,l[0],"time"),i}return null}if(!s||s.o)return null;switch(e.t){case"buy":{let l=s.s;if(!a||r!=="buy"||s.c<At[l].p)return null;s.c-=At[l].p,i.own[l]=t,Re(i,t,"buy",{i:l,a:At[l].p}),yc(i);break}case"skip":if(!a||r!=="buy")return null;yc(i),Re(i,t,"skip",{i:s.s}),i.auc&&i.aq.push(s.s);break;case"bid":{let l=i.a;if(r!=="auc"||!l.in.includes(t)||l.by===t||!Number.isInteger(e.n)||e.n<=l.b||e.n>s.c)return null;l.b=e.n,l.by=t,Re(i,t,"bid",{i:l.i,a:e.n}),l.in.length===1&&yu(i);break}case"pass":{let l=i.a;if(r!=="auc"||!l.in.includes(t)||l.by===t)return null;l.in=l.in.filter(c=>c!==t),Re(i,t,"fold",{i:l.i}),(!l.in.length||l.in.length===1&&l.by===l.in[0])&&yu(i);break}case"bail":if(!a||r!=="roll"||!s.j||s.c<Qi)return null;s.c-=Qi,s.j=0,Re(i,t,"out",{w:"pay"});break;case"card":{if(!a||r!=="roll"||!s.j||!s.k.length)return null;let l=s.k.shift(),c=l.startsWith("chance")?"chance":"chest";i.dk[c].push(+l.slice(c.length)),s.j=0,Re(i,t,"out",{w:"card"});break}case"build":if(!a||!["roll","end"].includes(r)||Qa(i,t,e.i))return null;s.c-=Oe[At[e.i].g].cost,i.h[e.i]++,Re(i,t,"build",{i:e.i,h:i.h[e.i]});break;case"sell":if(!vc(i,t,e.i))return null;lp(i,t,e.i),Re(i,t,"sell",{i:e.i});break;case"mort":if(!Mc(i,t,e.i))return null;i.m[e.i]=1,s.c+=bi(e.i),Re(i,t,"mort",{i:e.i});break;case"free":if(!to(i,t,e.i))return null;i.m[e.i]=0,s.c-=qs(e.i),Re(i,t,"free",{i:e.i});break;case"auto":if(r!=="debt"||i.q[0].p!==t||Ys(i,t)<i.q[0].a)return null;hv(i,t,i.q[0].a);break;case"broke":if(r!=="debt"||i.q[0].p!==t||Ys(i,t)>=i.q[0].a)return null;fv(i,t);break;case"offer":{let l={id:i.on+1,f:t,t:e.to,g:e.g,r:e.r};if($s(i,l))return null;i.on++,i.of=i.of.filter(c=>c.f!==t&&!(c.f===e.to&&c.t===t&&c.id===e.re)),i.of.push(l),i.bo[t]=i.tn,Re(i,t,"offer",{to:e.to,id:l.id});break}case"yes":{let l=i.of.find(c=>c.id===e.id&&c.t===t);if(!l||$s(i,l))return null;i.of=i.of.filter(c=>c!==l),uv(i,l);break}case"no":{let l=i.of.find(c=>c.id===e.id&&(c.t===t||c.f===t));if(!l)return null;i.of=i.of.filter(c=>c!==l),Re(i,t,l.t===t?"refuse":"cancel",{to:l.t===t?l.f:l.t});break}case"end":if(!a||r!=="end")return null;op(i);break;default:return null}return o()}var Xs=(n,t,e)=>Number.isInteger(n)&&n>=t&&n<=e;function hp(n){return!!n&&Array.isArray(n.p)&&n.p.length===4&&n.p.every(t=>Xs(t.c,0,1e7)&&Xs(t.s,0,39)&&Xs(t.j,0,3)&&Array.isArray(t.k))&&["own","h","m"].every(t=>Array.isArray(n[t])&&n[t].length===40)&&n.own.every(t=>Xs(t,-1,3))&&n.h.every(t=>Xs(t,0,5))&&Xs(n.t,0,3)&&["roll","card","buy","end","over","dead"].includes(n.ph)&&Array.isArray(n.q)&&Array.isArray(n.of)&&Array.isArray(n.lg)&&Array.isArray(n.ev)&&!!n.dk&&Array.isArray(n.dk.chance)&&Array.isArray(n.dk.chest)&&(n.a===null||Xs(n.a.i,0,39)&&Array.isArray(n.a.in))}function Sc(n,t,e=n.own){let i=0;yi.forEach((a,o)=>{let l=a.filter(h=>e[h]===t).length;if(!l)return;let c=a.reduce((h,f)=>h+(e[f]===t?n.m[f]?bi(f):At[f].p:0),0);i+=c*(l===a.length?2.5:l===a.length-1?1.25:1)+(l===a.length?Oe[o].cost*2:0)});let s=$a.filter(a=>e[a]===t).length,r=qa.filter(a=>e[a]===t).length;return i+200*s*(.85+.15*s)+150*r*(.75+.2*r)}var dv=(n,t)=>{let e=[...n.own];for(let i of t.g.l)e[i]=t.t;for(let i of t.r.l)e[i]=t.f;return e};function fp(n,t,e){let i=dv(n,t),s=e===t.f?t.t:t.f,r=a=>{let[o,l]=a===t.f?[t.r,t.g]:[t.g,t.r];return o.c-l.c+45*(o.k-l.k)-o.l.reduce((c,h)=>c+(n.m[h]?Zs(h):0),0)+Sc(n,a,i)-Sc(n,a)};return[r(e),r(s)]}var dp=(n,t,e)=>{let[i,s]=fp(n,t,e),r=e===t.f?n.p[e].c-t.g.c+t.r.c:n.p[e].c-t.r.c+t.g.c;return i>15&&i>=s*.55&&r>=60};function pv(n,t,e){let i=[];return yi.forEach(s=>{let r=s.filter(u=>n.own[u]===t),a=s.filter(u=>n.own[u]!==t);if(!r.length||a.length!==1)return;let o=a[0],l=n.own[o];if(l<0||Oi(n,o))return;let c=At.map((u,p)=>p).filter(u=>n.own[u]===t&&!s.includes(u)&&!Oi(n,u)&&!(At[u].k==="land"&&yi[At[u].g].every(p=>n.own[p]===t))),h={f:t,t:l,r:{l:[o],c:0,k:0}},f=n.p[t].c-120;for(let u of[null,...c])for(let p of[0,.4,.8,1.3,1.9,2.6]){let _=Math.round(At[o].p*p/10)*10;if(_>f||!u&&!_)continue;let y={...h,g:{l:u===null?[]:[u],c:_,k:0}};if($s(n,y))continue;let[m,g]=fp(n,y,t);dp(n,y,t)&&g>20&&g>=m*.55&&i.push([m,y])}}),i.sort((s,r)=>r[0]-s[0]),i.length?i[Math.floor(e()*Math.min(3,i.length))][1]:null}var mv=(n,t)=>{let e=0;for(let i=2;i<=12;i++){let s=(n.p[t].s+i)%40;_s(s)&&n.own[s]>=0&&n.own[s]!==t&&(e=Math.max(e,Su(n,s,{sum:7})))}return Math.min(e,500)};function up(n,t,e){let i=[...n.own];i[e]=t;let s=Sc(n,t,i)-Sc(n,t),r=At[e].k==="land"?yi[At[e].g]:null;if(r)for(let a of Fi(n))a!==t&&r.every(o=>o===e||n.own[o]===a)&&(s=Math.max(s,At[e].p*1.35));return Math.floor(Math.min(s*.95,n.p[t].c-40)/5)*5}function pp(n,t,e=Math.random){if(n.ph==="over"||n.p[t].o)return null;let i=n.p[t],s=Si(n),r=n.of.find(l=>l.t===t);if(r)return{t:dp(n,r,t)?"yes":"no",id:r.id};if(s==="debt")return n.q[0].p!==t?null:{t:Ys(n,t)>=n.q[0].a?"auto":"broke"};if(s==="auc"){let l=n.a;if(!l.in.includes(t)||l.by===t)return null;let c=up(n,t,l.i),h=l.b+(c-l.b>120?40:c-l.b>40?20:5);return h<=c&&h<=i.c?{t:"bid",n:h}:{t:"pass"}}if(n.t!==t)return null;let a=n.own.filter((l,c)=>_s(c)&&l<0).length,o=90+mv(n,t);if(s==="buy"){let l=At[i.s].p;return{t:i.c>=l+30||i.c>=l&&up(n,t,i.s)>l?"buy":"skip"}}if(s==="roll"&&i.j){if(i.k.length&&a>4)return{t:"card"};if(a>6&&i.c>Qi+200)return{t:"bail"}}if(s==="roll"||s==="end"){let l=At.map((h,f)=>f).filter(h=>!Qa(n,t,h)&&i.c-Oe[At[h].g].cost>=o).sort((h,f)=>(At[f].r[n.h[f]+1]-At[f].r[n.h[f]])/Oe[At[f].g].cost-(At[h].r[n.h[h]+1]-At[h].r[n.h[h]])/Oe[At[h].g].cost)[0];if(l!==void 0)return{t:"build",i:l};let c=At.map((h,f)=>f).filter(h=>to(n,t,h)&&i.c-qs(h)>=o+120)[0];if(c!==void 0)return{t:"free",i:c}}if(s==="end"){if(n.tn-n.bo[t]>=8&&!n.of.some(l=>l.f===t)&&e()<.7){let l=pv(n,t,e);if(l)return{t:"offer",to:l.t,g:l.g,r:l.r}}return{t:"end"}}return null}var gv=new TextEncoder,mp=n=>[...new Uint8Array(n)].map(t=>t.toString(16).padStart(2,"0")).join(""),gp=async n=>mp(await crypto.subtle.digest("SHA-256",gv.encode(n))),Js=()=>mp(crypto.getRandomValues(new Uint8Array(16))),eo=(n,t)=>gp(`darb:commit:${n}:${t}`);async function wu(n,t,e){for(let i=0;;i++){let s=await gp(`${n}:${t}:${i}`),r=parseInt(s.slice(0,12),16),a=Math.floor(2**48/e)*e;if(r<a)return r%e}}async function bc(n,t,e,i,s){let r=`darb:${n}:${t}:${e}:${i}`;return n==="dice"?[1+await wu(r,"a",6),1+await wu(r,"b",6)]:[await wu(r,"c",s)]}async function _p(n){return!n||n.solo?!0:await eo(n.id,n.r)===n.c&&(await bc(n.k,n.id,n.r,n.x,n.m)).join()===n.v.join()}var Tu=new TextEncoder,xp=new TextDecoder,yp={brokers:["wss://broker.hivemq.com:8884/mqtt","wss://broker.emqx.io:8084/mqtt","wss://test.mosquitto.org:8081/mqtt"],eager:2,ice:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun.cloudflare.com:3478"}]},Bi=(n=10)=>[...crypto.getRandomValues(new Uint8Array(n))].map(t=>"23456789abcdefghjkmnpqrstuvwxyz"[t%31]).join(""),Eu=class{constructor(t,e,{onMsg:i,onUp:s,onDown:r}){Object.assign(this,{url:t,topic:e,onMsg:i,onUp:s,onDown:r}),this.up=!1,this.tries=0,this.dead=!1,this.open()}open(){if(this.dead)return;clearTimeout(this.retry);let t;try{t=new WebSocket(this.url,"mqtt")}catch{return this.again()}this.ws=t,t.binaryType="arraybuffer",this.buf=new Uint8Array(0),this.guard=setTimeout(()=>this.up||t.close(),14e3),t.onopen=()=>this.raw(16,[...wc("MQTT"),4,2,0,40,...wc("drb"+Bi(14))]),t.onmessage=e=>this.feed(new Uint8Array(e.data)),t.onclose=()=>{this.ws===t&&(clearInterval(this.ping),clearTimeout(this.guard),this.up&&(this.up=!1,this.onDown?.()),this.again())},t.onerror=()=>{}}again(){this.dead||(this.retry=setTimeout(()=>this.open(),Math.min(1e3*1.7**this.tries++,15e3)))}kick(){this.dead||(!this.ws||this.ws.readyState>1?(this.tries=0,this.open()):this.up&&this.probe())}probe(){this.pong=!1,this.raw(192,[]),setTimeout(()=>{if(!this.pong&&this.up){let t=this.ws;this.up=!1,this.ws=null;try{t.close()}catch{}this.onDown?.(),this.tries=0,this.open()}},3500)}close(){this.dead=!0,clearInterval(this.ping),clearTimeout(this.retry),clearTimeout(this.guard);try{this.ws?.close()}catch{}}raw(t,e){if(this.ws?.readyState!==1)return;let i=[],s=e.length;do{let a=s%128;s>>=7,s&&(a|=128),i.push(a)}while(s);let r=new Uint8Array(1+i.length+e.length);r[0]=t,r.set(i,1),r.set(e,1+i.length),this.ws.send(r)}pub(t,e,i){if(!this.up)return!1;let s=wc(t),r=new Uint8Array(s.length+e.length);return r.set(s),r.set(e,s.length),this.raw(i?49:48,r),!0}feed(t){let e=new Uint8Array(this.buf.length+t.length);e.set(this.buf),e.set(t,this.buf.length);let i=0;for(;e.length-i>=2;){let s=0,r=1,a=i+1,o;do{if(a>=e.length){this.buf=e.slice(i);return}o=e[a++],s+=(o&127)*r,r*=128}while(o&128);if(a+s>e.length)break;this.packet(e[i],e.subarray(a,a+s)),i=a+s}this.buf=e.slice(i)}packet(t,e){let i=t>>4;if(i===2){if(e[1])return this.ws.close();this.raw(130,[0,1,...wc(this.topic+"/#"),0]),this.ping=setInterval(()=>this.raw(192,[]),25e3)}else if(i===9)this.up=!0,this.tries=0,clearTimeout(this.guard),this.onUp?.();else if(i===13)this.pong=!0;else if(i===3){let s=e[0]<<8|e[1];this.pong=!0,this.onMsg(xp.decode(e.subarray(2,2+s)),e.slice(2+s))}}},wc=n=>{let t=Tu.encode(n);return[t.length>>8,t.length&255,...t]};async function vp(n,t,{onJson:e,onAudio:i,onLink:s,cfg:r}){let a=async b=>new Uint8Array(await crypto.subtle.digest("SHA-256",Tu.encode("darb:"+b+":"+n))),o="darb1/"+[...(await a("topic")).slice(0,12)].map(b=>b.toString(16).padStart(2,"0")).join(""),l=await crypto.subtle.importKey("raw",await a("key"),"AES-GCM",!1,["encrypt","decrypt"]),c=async b=>{let I=crypto.getRandomValues(new Uint8Array(12)),E=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:I},l,b)),C=new Uint8Array(12+E.length);return C.set(I),C.set(E,12),C},h=async b=>new Uint8Array(await crypto.subtle.decrypt({name:"AES-GCM",iv:b.slice(0,12)},l,b.slice(12))),f=new Set,u=[];async function p(b,I){try{let E=await h(I),C=b.slice(o.length+1);if(C[0]==="a")return i?.(E,C.slice(2));let R=JSON.parse(xp.decode(E));if(R.f===t||f.has(R.q))return;f.add(R.q),f.size>400&&f.delete(f.values().next().value),e(R.k,R.d,R.f,R.r)}catch{}}let _=()=>s?.(u.filter(b=>b.up).length),y=b=>u.push(new Eu(b,o,{onMsg:p,onUp:()=>{_(),m.onUp?.()},onDown:_})),m={get online(){return u.some(b=>b.up)},get brokers(){return u.map((b,I)=>b.up?r.brokers.indexOf(b.url):-1).filter(b=>b>=0)},async send(b,I,E,C){let R=await c(Tu.encode(JSON.stringify({f:t,q:Bi(8),k:b,d:I,r:E}))),d=`${o}/${C?b+"/"+E:b}`;for(let x of u)x.pub(d,R,!!C)},async audio(b,I,E){let C=await c(b),R=u.filter(v=>v.up),d=v=>r.brokers.indexOf(v.url),x=I.filter(v=>v.length);for(;x.length;){let v=R.map(T=>[T,x.filter(w=>w.includes(d(T))).length]).sort((T,w)=>w[1]-T[1])[0];if(!v?.[1])break;v[0].pub(o+"/a/"+E,C),x=x.filter(T=>!T.includes(d(v[0])))}},kick(){u.forEach(b=>b.kick())},close(){u.forEach(b=>b.close()),clearTimeout(g)}};r.brokers.slice(0,r.eager).forEach(y);let g=setTimeout(()=>{m.online||r.brokers.slice(r.eager).forEach(y)},6e3);return m}var Au=[];for(let n=0,t=7;n<89;n++)Au.push(Math.min(32767,Math.round(t))),t=Math.max(t+1,t*1.1);var Mp=[-1,-1,-1,-1,2,4,6,8],Tc=(n,t,e)=>n<t?t:n>e?e:n;function _v(n){let t=n[0],e=20,i=new Uint8Array(4+n.length/2);i[0]=t&255,i[1]=t>>8&255,i[2]=e;for(let s=0;s<n.length;s++){let r=n[s]-t,a=0,o=Au[e],l=o>>3;r<0&&(a=8,r=-r),r>=o&&(a|=4,r-=o,l+=o),r>=o>>1&&(a|=2,r-=o>>1,l+=o>>1),r>=o>>2&&(a|=1,l+=o>>2),t=Tc(a&8?t-l:t+l,-32768,32767),e=Tc(e+Mp[a&7],0,88),i[4+(s>>1)]|=s&1?a<<4:a}return i}function xv(n){let t=(n[0]|n[1]<<8)<<16>>16,e=n[2],i=new Float32Array((n.length-4)*2);for(let s=0;s<i.length;s++){let r=n[4+(s>>1)]>>(s&1?4:0)&15,a=Au[e],o=a>>3;r&4&&(o+=a),r&2&&(o+=a>>1),r&1&&(o+=a>>2),t=Tc(r&8?t-o:t+o,-32768,32767),e=Tc(e+Mp[r&7],0,88),i[s]=t/32768}return i}var yv=`registerProcessor('tap', class extends AudioWorkletProcessor{constructor(){super();this.o=new Int16Array(1600);this.n=0;this.s=0;this.c=0;this.t=0;this.k=sampleRate/16000}
process(i){const x=i[0][0];if(x)for(let j=0;j<x.length;j++){this.s+=x[j];this.c++;this.t++;if(this.t>=this.k){this.t-=this.k;const v=this.s/this.c;this.s=this.c=0;this.o[this.n++]=Math.max(-1,Math.min(1,v))*32767;if(this.n===1600){this.port.postMessage(this.o.slice());this.n=0}}}return true}})`;function Sp({me:n,canTalk:t,ice:e,send:i,relay:s,onChange:r}){let a="all",o=null,l=null,c=null,h=!1,f=null,u=null,p=0,_=0,y=!1,m=new Map,g=new Map,b=document.createElement("div");b.hidden=!0,document.body.append(b);let I=()=>r?.(),E=O=>a==="all"||O.mate,C=()=>{for(let O of m.values())O.sender?.replaceTrack(c&&E(O)?c:null).catch(()=>{})};function R(){let O=!o;if(o??(o=new(window.AudioContext||window.webkitAudioContext)),o.state!=="running"&&o.resume().catch(()=>{}),O)for(let B of m.values())B.watch();return o}let d=O=>{let B=o.createAnalyser();return B.fftSize=512,O.connect(B),B},x=O=>{if(!O)return 0;let B=new Float32Array(O.fftSize);O.getFloatTimeDomainData(B);let L=0;for(let Y of B)L+=Y*Y;return Math.min(1,Math.sqrt(L/B.length)*7)},v=O=>new Promise(B=>{if(O.iceGatheringState==="complete")return B();let L=setTimeout(B,2200);O.addEventListener("icegatheringstatechange",()=>O.iceGatheringState==="complete"&&(clearTimeout(L),B()))});class T{constructor(B){Object.assign(this,B,{mode:"connecting",pc:null,pid:null,sender:null,answer:null,remote:null,an:null,fails:0,nextT:0,rxLevel:0,rxAt:0,seen:[],dead:!1}),this.start()}start(){if(this.relayOnly){this.mode="relay",P();return}this.offerer?this.connect():this.wait=setTimeout(()=>!this.dead&&this.mode==="connecting"&&this.giveUp(),15e3)}drop(){clearTimeout(this.timer),this.pc&&(this.pc.onconnectionstatechange=this.pc.ontrack=null,this.pc.close()),this.pc=this.sender=null}end(){this.dead=!0,clearTimeout(this.retry),clearTimeout(this.wait),this.drop(),this.el?.remove(),this.node?.disconnect()}set(B){this.mode!==B&&(this.mode=B,P(),I())}fresh(B){this.drop(),this.pid=B;let L=this.pc=new RTCPeerConnection({iceServers:e});return L.ontrack=Y=>{this.remote=Y.streams[0]??new MediaStream([Y.track]),this.el||(this.el=Object.assign(document.createElement("audio"),{autoplay:!0}),this.el.setAttribute("playsinline",""),b.append(this.el)),this.el.srcObject=this.remote,this.play(),this.watch()},L.onconnectionstatechange=()=>{if(this.pc!==L)return;let Y=L.connectionState;Y==="connected"?(clearTimeout(this.timer),this.fails=0,this.set("direct")):Y==="failed"?this.giveUp():Y==="disconnected"&&(clearTimeout(this.timer),this.timer=setTimeout(()=>this.pc===L&&L.connectionState!=="connected"&&this.giveUp(),4e3))},this.timer=setTimeout(()=>this.pc===L&&L.connectionState!=="connected"&&this.giveUp(),12e3),this.mode!=="relay"&&this.set("connecting"),L}giveUp(){this.drop(),!this.dead&&(this.fails++,this.set("relay"),this.offerer&&(clearTimeout(this.retry),this.retry=setTimeout(()=>!this.dead&&this.mode!=="direct"&&this.connect(),Math.min(15e3*this.fails,6e4))))}async connect(){let B=Math.random().toString(36).slice(2,9),L=this.fresh(B);try{let Y=L.addTransceiver("audio",{direction:this.talks?"sendrecv":"sendonly"});if(this.sender=Y.sender,c&&E(this)&&await this.sender.replaceTrack(c),await L.setLocalDescription(await L.createOffer()),await v(L),this.pc!==L)return;let W={k:"offer",id:B,sdp:L.localDescription.sdp};i(this.id,W);for(let j of[3e3,6500])setTimeout(()=>this.pc===L&&L.signalingState==="have-local-offer"&&i(this.id,W),j)}catch{this.pc===L&&this.giveUp()}}async signal(B){try{if(B.k==="offer"&&!this.offerer){if(this.pc&&B.id===this.pid){this.answer?.id===this.pid&&i(this.id,this.answer);return}let L=this.fresh(B.id);await L.setRemoteDescription({type:"offer",sdp:B.sdp});let Y=L.getTransceivers()[0];if(t()?(Y.direction="sendrecv",this.sender=Y.sender,c&&E(this)&&await this.sender.replaceTrack(c)):Y.direction="recvonly",await L.setLocalDescription(await L.createAnswer()),await v(L),this.pc!==L)return;this.answer={k:"answer",id:B.id,sdp:L.localDescription.sdp},i(this.id,this.answer)}else B.k==="answer"&&this.offerer&&B.id===this.pid&&this.pc?.signalingState==="have-local-offer"&&await this.pc.setRemoteDescription({type:"answer",sdp:B.sdp})}catch{this.giveUp()}}play(){this.el?.play().then(()=>{y&&(y=!1,I())}).catch(B=>{B.name==="NotAllowedError"&&!y&&(y=!0,I())})}watch(){!o||!this.remote||(this.node?.disconnect(),this.node=o.createMediaStreamSource(this.remote),this.an=d(this.node))}hear(B){if(this.mode==="direct")return;let L=B[3];if(this.seen.includes(L))return;this.seen.push(L),this.seen.length>12&&this.seen.shift();let Y=R();if(Y.state!=="running"){y||(y=!0,I());return}let W=xv(B),j=Y.createBuffer(1,W.length,16e3);j.copyToChannel(W,0);let rt=Y.createBufferSource();rt.buffer=j,rt.connect(Y.destination);let St=Y.currentTime;if(this.nextT<St+.02&&(this.nextT=St+.22),this.nextT>St+1.2)return;rt.start(this.nextT),this.nextT+=j.duration;let It=0;for(let Q of W)It+=Q*Q;this.rxLevel=Math.min(1,Math.sqrt(It/W.length)*7),this.rxAt=performance.now()}get level(){return this.mode==="direct"?x(this.an):performance.now()-this.rxAt<260?this.rxLevel:0}}function w(O){let B=new Map(O.map(L=>[L.id,L]));for(let[L,Y]of m){let W=B.get(L);!W||W.sn!==Y.sn||W.offerer!==Y.offerer||W.talks!==Y.talks?(Y.end(),m.delete(L),I()):Y.mate!==W.mate&&(Y.mate=W.mate,C())}for(let[L,Y]of B)if(!m.has(L)){let W=new T(Y);m.set(L,W);let j=g.get(L);j&&(g.delete(L),!W.offerer&&performance.now()-j.at<15e3&&W.signal(j.m))}}async function D(O){if(O&&!c){if(!navigator.mediaDevices?.getUserMedia)throw Object.assign(new Error,{name:"Unsupported"});l=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),c=l.getAudioTracks()[0],c.onended=()=>{c=null,h=!1,u?.disconnect(),u=null;for(let B of m.values())B.sender?.replaceTrack(null).catch(()=>{});I()},R(),f=d(o.createMediaStreamSource(l)),C()}h=O,c&&(c.enabled=O),P(),I()}let k=()=>[...m.values()].filter(O=>O.mode==="relay"&&E(O)).map(O=>O.id);async function P(){if(!(!(h&&c&&k().length)||u))try{R();let O=URL.createObjectURL(new Blob([yv],{type:"text/javascript"}));if(await o.audioWorklet.addModule(O),URL.revokeObjectURL(O),u||!l)return;u=new AudioWorkletNode(o,"tap",{numberOfOutputs:0}),o.createMediaStreamSource(l).connect(u),u.port.onmessage=B=>{let L=h?k():[];if(!L.length)return;let Y=B.data,W=0;for(let j=0;j<Y.length;j+=4)W+=Y[j]*Y[j];if(Math.sqrt(W/(Y.length/4))>220&&(p=performance.now()),performance.now()-p<700){let j=_v(Y);j[3]=_=_+1&255,s(j,L,a)}}}catch{u=null}}return{setPeers:w,setMic:D,links:m,get scope(){return a},setScope(O){a!==O&&(a=O,C(),P(),I())},onSignal(O,B){let L=m.get(O);L&&!(B.k==="offer"&&L.offerer)?L.signal(B):B.k==="offer"&&g.set(O,{m:B,at:performance.now()})},onRelay(O,B){m.get(O)?.hear(B)},get micOn(){return h},get blocked(){return y},mode(O){return m.get(O)?.mode},unlock(){R();let O=!1;for(let B of m.values())B.el&&(B.play(),O=!0),B.remote&&!B.an&&B.watch();!O&&y&&(y=!1,I())},level(O){return O===n?h?x(f):0:m.get(O)?.level??0},stats:O=>m.get(O)?.pc?.getStats()}}var Br=function(n,t){let s=n,r=no[t],a=null,o=0,l=null,c=[],h={},f=function(d,x){o=s*4+17,a=(function(v){let T=new Array(v);for(let w=0;w<v;w+=1){T[w]=new Array(v);for(let D=0;D<v;D+=1)T[w][D]=null}return T})(o),u(0,0),u(o-7,0),u(0,o-7),y(),_(),g(d,x),s>=7&&m(d),l==null&&(l=E(s,r,c)),b(l,x)},u=function(d,x){for(let v=-1;v<=7;v+=1)if(!(d+v<=-1||o<=d+v))for(let T=-1;T<=7;T+=1)x+T<=-1||o<=x+T||(0<=v&&v<=6&&(T==0||T==6)||0<=T&&T<=6&&(v==0||v==6)||2<=v&&v<=4&&2<=T&&T<=4?a[d+v][x+T]=!0:a[d+v][x+T]=!1)},p=function(){let d=0,x=0;for(let v=0;v<8;v+=1){f(!0,v);let T=bs.getLostPoint(h);(v==0||d>T)&&(d=T,x=v)}return x},_=function(){for(let d=8;d<o-8;d+=1)a[d][6]==null&&(a[d][6]=d%2==0);for(let d=8;d<o-8;d+=1)a[6][d]==null&&(a[6][d]=d%2==0)},y=function(){let d=bs.getPatternPosition(s);for(let x=0;x<d.length;x+=1)for(let v=0;v<d.length;v+=1){let T=d[x],w=d[v];if(a[T][w]==null)for(let D=-2;D<=2;D+=1)for(let k=-2;k<=2;k+=1)D==-2||D==2||k==-2||k==2||D==0&&k==0?a[T+D][w+k]=!0:a[T+D][w+k]=!1}},m=function(d){let x=bs.getBCHTypeNumber(s);for(let v=0;v<18;v+=1){let T=!d&&(x>>v&1)==1;a[Math.floor(v/3)][v%3+o-8-3]=T}for(let v=0;v<18;v+=1){let T=!d&&(x>>v&1)==1;a[v%3+o-8-3][Math.floor(v/3)]=T}},g=function(d,x){let v=r<<3|x,T=bs.getBCHTypeInfo(v);for(let w=0;w<15;w+=1){let D=!d&&(T>>w&1)==1;w<6?a[w][8]=D:w<8?a[w+1][8]=D:a[o-15+w][8]=D}for(let w=0;w<15;w+=1){let D=!d&&(T>>w&1)==1;w<8?a[8][o-w-1]=D:w<9?a[8][15-w-1+1]=D:a[8][15-w-1]=D}a[o-8][8]=!d},b=function(d,x){let v=-1,T=o-1,w=7,D=0,k=bs.getMaskFunction(x);for(let P=o-1;P>0;P-=2)for(P==6&&(P-=1);;){for(let O=0;O<2;O+=1)if(a[T][P-O]==null){let B=!1;D<d.length&&(B=(d[D]>>>w&1)==1),k(T,P-O)&&(B=!B),a[T][P-O]=B,w-=1,w==-1&&(D+=1,w=7)}if(T+=v,T<0||o<=T){T-=v,v=-v;break}}},I=function(d,x){let v=0,T=0,w=0,D=new Array(x.length),k=new Array(x.length);for(let L=0;L<x.length;L+=1){let Y=x[L].dataCount,W=x[L].totalCount-Y;T=Math.max(T,Y),w=Math.max(w,W),D[L]=new Array(Y);for(let It=0;It<D[L].length;It+=1)D[L][It]=255&d.getBuffer()[It+v];v+=Y;let j=bs.getErrorCorrectPolynomial(W),St=io(D[L],j.getLength()-1).mod(j);k[L]=new Array(j.getLength()-1);for(let It=0;It<k[L].length;It+=1){let Q=It+St.getLength()-k[L].length;k[L][It]=Q>=0?St.getAt(Q):0}}let P=0;for(let L=0;L<x.length;L+=1)P+=x[L].totalCount;let O=new Array(P),B=0;for(let L=0;L<T;L+=1)for(let Y=0;Y<x.length;Y+=1)L<D[Y].length&&(O[B]=D[Y][L],B+=1);for(let L=0;L<w;L+=1)for(let Y=0;Y<x.length;Y+=1)L<k[Y].length&&(O[B]=k[Y][L],B+=1);return O},E=function(d,x,v){let T=bp.getRSBlocks(d,x),w=wp();for(let k=0;k<v.length;k+=1){let P=v[k];w.put(P.getMode(),4),w.put(P.getLength(),bs.getLengthInBits(P.getMode(),d)),P.write(w)}let D=0;for(let k=0;k<T.length;k+=1)D+=T[k].dataCount;if(w.getLengthInBits()>D*8)throw"code length overflow. ("+w.getLengthInBits()+">"+D*8+")";for(w.getLengthInBits()+4<=D*8&&w.put(0,4);w.getLengthInBits()%8!=0;)w.putBit(!1);for(;!(w.getLengthInBits()>=D*8||(w.put(236,8),w.getLengthInBits()>=D*8));)w.put(17,8);return I(w,T)};h.addData=function(d,x){x=x||"Byte";let v=null;switch(x){case"Numeric":v=vv(d);break;case"Alphanumeric":v=Mv(d);break;case"Byte":v=Sv(d);break;case"Kanji":v=bv(d);break;default:throw"mode:"+x}c.push(v),l=null},h.isDark=function(d,x){if(d<0||o<=d||x<0||o<=x)throw d+","+x;return a[d][x]},h.getModuleCount=function(){return o},h.make=function(){if(s<1){let d=1;for(;d<40;d++){let x=bp.getRSBlocks(d,r),v=wp();for(let w=0;w<c.length;w++){let D=c[w];v.put(D.getMode(),4),v.put(D.getLength(),bs.getLengthInBits(D.getMode(),d)),D.write(v)}let T=0;for(let w=0;w<x.length;w++)T+=x[w].dataCount;if(v.getLengthInBits()<=T*8)break}s=d}f(!1,p())},h.createTableTag=function(d,x){d=d||2,x=typeof x>"u"?d*4:x;let v="";v+='<table style="',v+=" border-width: 0px; border-style: none;",v+=" border-collapse: collapse;",v+=" padding: 0px; margin: "+x+"px;",v+='">',v+="<tbody>";for(let T=0;T<h.getModuleCount();T+=1){v+="<tr>";for(let w=0;w<h.getModuleCount();w+=1)v+='<td style="',v+=" border-width: 0px; border-style: none;",v+=" border-collapse: collapse;",v+=" padding: 0px; margin: 0px;",v+=" width: "+d+"px;",v+=" height: "+d+"px;",v+=" background-color: ",v+=h.isDark(T,w)?"#000000":"#ffffff",v+=";",v+='"/>';v+="</tr>"}return v+="</tbody>",v+="</table>",v},h.createSvgTag=function(d,x,v,T){let w={};typeof arguments[0]=="object"&&(w=arguments[0],d=w.cellSize,x=w.margin,v=w.alt,T=w.title),d=d||2,x=typeof x>"u"?d*4:x,v=typeof v=="string"?{text:v}:v||{},v.text=v.text||null,v.id=v.text?v.id||"qrcode-description":null,T=typeof T=="string"?{text:T}:T||{},T.text=T.text||null,T.id=T.text?T.id||"qrcode-title":null;let D=h.getModuleCount()*d+x*2,k,P,O,B,L="",Y;for(Y="l"+d+",0 0,"+d+" -"+d+",0 0,-"+d+"z ",L+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',L+=w.scalable?"":' width="'+D+'px" height="'+D+'px"',L+=' viewBox="0 0 '+D+" "+D+'" ',L+=' preserveAspectRatio="xMinYMin meet"',L+=T.text||v.text?' role="img" aria-labelledby="'+C([T.id,v.id].join(" ").trim())+'"':"",L+=">",L+=T.text?'<title id="'+C(T.id)+'">'+C(T.text)+"</title>":"",L+=v.text?'<description id="'+C(v.id)+'">'+C(v.text)+"</description>":"",L+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',L+='<path d="',O=0;O<h.getModuleCount();O+=1)for(B=O*d+x,k=0;k<h.getModuleCount();k+=1)h.isDark(O,k)&&(P=k*d+x,L+="M"+P+","+B+Y);return L+='" stroke="transparent" fill="black"/>',L+="</svg>",L},h.createDataURL=function(d,x){d=d||2,x=typeof x>"u"?d*4:x;let v=h.getModuleCount()*d+x*2,T=x,w=v-x;return Av(v,v,function(D,k){if(T<=D&&D<w&&T<=k&&k<w){let P=Math.floor((D-T)/d),O=Math.floor((k-T)/d);return h.isDark(O,P)?0:1}else return 1})},h.createImgTag=function(d,x,v){d=d||2,x=typeof x>"u"?d*4:x;let T=h.getModuleCount()*d+x*2,w="";return w+="<img",w+=' src="',w+=h.createDataURL(d,x),w+='"',w+=' width="',w+=T,w+='"',w+=' height="',w+=T,w+='"',v&&(w+=' alt="',w+=C(v),w+='"'),w+="/>",w};let C=function(d){let x="";for(let v=0;v<d.length;v+=1){let T=d.charAt(v);switch(T){case"<":x+="&lt;";break;case">":x+="&gt;";break;case"&":x+="&amp;";break;case'"':x+="&quot;";break;default:x+=T;break}}return x},R=function(d){d=typeof d>"u"?2:d;let v=h.getModuleCount()*1+d*2,T=d,w=v-d,D,k,P,O,B,L={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},Y={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},W="";for(D=0;D<v;D+=2){for(P=Math.floor((D-T)/1),O=Math.floor((D+1-T)/1),k=0;k<v;k+=1)B="\u2588",T<=k&&k<w&&T<=D&&D<w&&h.isDark(P,Math.floor((k-T)/1))&&(B=" "),T<=k&&k<w&&T<=D+1&&D+1<w&&h.isDark(O,Math.floor((k-T)/1))?B+=" ":B+="\u2588",W+=d<1&&D+1>=w?Y[B]:L[B];W+=`
`}return v%2&&d>0?W.substring(0,W.length-v-1)+Array(v+1).join("\u2580"):W.substring(0,W.length-1)};return h.createASCII=function(d,x){if(d=d||1,d<2)return R(x);d-=1,x=typeof x>"u"?d*2:x;let v=h.getModuleCount()*d+x*2,T=x,w=v-x,D,k,P,O,B=Array(d+1).join("\u2588\u2588"),L=Array(d+1).join("  "),Y="",W="";for(D=0;D<v;D+=1){for(P=Math.floor((D-T)/d),W="",k=0;k<v;k+=1)O=1,T<=k&&k<w&&T<=D&&D<w&&h.isDark(P,Math.floor((k-T)/d))&&(O=0),W+=O?B:L;for(P=0;P<d;P+=1)Y+=W+`
`}return Y.substring(0,Y.length-1)},h.renderTo2dContext=function(d,x){x=x||2;let v=h.getModuleCount();for(let T=0;T<v;T++)for(let w=0;w<v;w++)d.fillStyle=h.isDark(T,w)?"black":"white",d.fillRect(w*x,T*x,x,x)},h};Br.stringToBytes=function(n){let t=[];for(let e=0;e<n.length;e+=1){let i=n.charCodeAt(e);t.push(i&255)}return t};Br.createStringToBytes=function(n,t){let e=(function(){let s=Tv(n),r=function(){let l=s.read();if(l==-1)throw"eof";return l},a=0,o={};for(;;){let l=s.read();if(l==-1)break;let c=r(),h=r(),f=r(),u=String.fromCharCode(l<<8|c),p=h<<8|f;o[u]=p,a+=1}if(a!=t)throw a+" != "+t;return o})(),i=63;return function(s){let r=[];for(let a=0;a<s.length;a+=1){let o=s.charCodeAt(a);if(o<128)r.push(o);else{let l=e[s.charAt(a)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(i)}}return r}};var vn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},no={L:1,M:0,Q:3,H:2},Ss={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},bs=(function(){let n=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,i=21522,s={},r=function(a){let o=0;for(;a!=0;)o+=1,a>>>=1;return o};return s.getBCHTypeInfo=function(a){let o=a<<10;for(;r(o)-r(t)>=0;)o^=t<<r(o)-r(t);return(a<<10|o)^i},s.getBCHTypeNumber=function(a){let o=a<<12;for(;r(o)-r(e)>=0;)o^=e<<r(o)-r(e);return a<<12|o},s.getPatternPosition=function(a){return n[a-1]},s.getMaskFunction=function(a){switch(a){case Ss.PATTERN000:return function(o,l){return(o+l)%2==0};case Ss.PATTERN001:return function(o,l){return o%2==0};case Ss.PATTERN010:return function(o,l){return l%3==0};case Ss.PATTERN011:return function(o,l){return(o+l)%3==0};case Ss.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case Ss.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case Ss.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case Ss.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+a}},s.getErrorCorrectPolynomial=function(a){let o=io([1],0);for(let l=0;l<a;l+=1)o=o.multiply(io([1,ws.gexp(l)],0));return o},s.getLengthInBits=function(a,o){if(1<=o&&o<10)switch(a){case vn.MODE_NUMBER:return 10;case vn.MODE_ALPHA_NUM:return 9;case vn.MODE_8BIT_BYTE:return 8;case vn.MODE_KANJI:return 8;default:throw"mode:"+a}else if(o<27)switch(a){case vn.MODE_NUMBER:return 12;case vn.MODE_ALPHA_NUM:return 11;case vn.MODE_8BIT_BYTE:return 16;case vn.MODE_KANJI:return 10;default:throw"mode:"+a}else if(o<41)switch(a){case vn.MODE_NUMBER:return 14;case vn.MODE_ALPHA_NUM:return 13;case vn.MODE_8BIT_BYTE:return 16;case vn.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+o},s.getLostPoint=function(a){let o=a.getModuleCount(),l=0;for(let f=0;f<o;f+=1)for(let u=0;u<o;u+=1){let p=0,_=a.isDark(f,u);for(let y=-1;y<=1;y+=1)if(!(f+y<0||o<=f+y))for(let m=-1;m<=1;m+=1)u+m<0||o<=u+m||y==0&&m==0||_==a.isDark(f+y,u+m)&&(p+=1);p>5&&(l+=3+p-5)}for(let f=0;f<o-1;f+=1)for(let u=0;u<o-1;u+=1){let p=0;a.isDark(f,u)&&(p+=1),a.isDark(f+1,u)&&(p+=1),a.isDark(f,u+1)&&(p+=1),a.isDark(f+1,u+1)&&(p+=1),(p==0||p==4)&&(l+=3)}for(let f=0;f<o;f+=1)for(let u=0;u<o-6;u+=1)a.isDark(f,u)&&!a.isDark(f,u+1)&&a.isDark(f,u+2)&&a.isDark(f,u+3)&&a.isDark(f,u+4)&&!a.isDark(f,u+5)&&a.isDark(f,u+6)&&(l+=40);for(let f=0;f<o;f+=1)for(let u=0;u<o-6;u+=1)a.isDark(u,f)&&!a.isDark(u+1,f)&&a.isDark(u+2,f)&&a.isDark(u+3,f)&&a.isDark(u+4,f)&&!a.isDark(u+5,f)&&a.isDark(u+6,f)&&(l+=40);let c=0;for(let f=0;f<o;f+=1)for(let u=0;u<o;u+=1)a.isDark(u,f)&&(c+=1);let h=Math.abs(100*c/o/o-50)/5;return l+=h*10,l},s})(),ws=(function(){let n=new Array(256),t=new Array(256);for(let i=0;i<8;i+=1)n[i]=1<<i;for(let i=8;i<256;i+=1)n[i]=n[i-4]^n[i-5]^n[i-6]^n[i-8];for(let i=0;i<255;i+=1)t[n[i]]=i;let e={};return e.glog=function(i){if(i<1)throw"glog("+i+")";return t[i]},e.gexp=function(i){for(;i<0;)i+=255;for(;i>=256;)i-=255;return n[i]},e})(),io=function(n,t){if(typeof n.length>"u")throw n.length+"/"+t;let e=(function(){let s=0;for(;s<n.length&&n[s]==0;)s+=1;let r=new Array(n.length-s+t);for(let a=0;a<n.length-s;a+=1)r[a]=n[a+s];return r})(),i={};return i.getAt=function(s){return e[s]},i.getLength=function(){return e.length},i.multiply=function(s){let r=new Array(i.getLength()+s.getLength()-1);for(let a=0;a<i.getLength();a+=1)for(let o=0;o<s.getLength();o+=1)r[a+o]^=ws.gexp(ws.glog(i.getAt(a))+ws.glog(s.getAt(o)));return io(r,0)},i.mod=function(s){if(i.getLength()-s.getLength()<0)return i;let r=ws.glog(i.getAt(0))-ws.glog(s.getAt(0)),a=new Array(i.getLength());for(let o=0;o<i.getLength();o+=1)a[o]=i.getAt(o);for(let o=0;o<s.getLength();o+=1)a[o]^=ws.gexp(ws.glog(s.getAt(o))+r);return io(a,0).mod(s)},i},bp=(function(){let n=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let a={};return a.totalCount=s,a.dataCount=r,a},e={},i=function(s,r){switch(r){case no.L:return n[(s-1)*4+0];case no.M:return n[(s-1)*4+1];case no.Q:return n[(s-1)*4+2];case no.H:return n[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let a=i(s,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let o=a.length/3,l=[];for(let c=0;c<o;c+=1){let h=a[c*3+0],f=a[c*3+1],u=a[c*3+2];for(let p=0;p<h;p+=1)l.push(t(f,u))}return l},e})(),wp=function(){let n=[],t=0,e={};return e.getBuffer=function(){return n},e.getAt=function(i){let s=Math.floor(i/8);return(n[s]>>>7-i%8&1)==1},e.put=function(i,s){for(let r=0;r<s;r+=1)e.putBit((i>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(i){let s=Math.floor(t/8);n.length<=s&&n.push(0),i&&(n[s]|=128>>>t%8),t+=1},e},vv=function(n){let t=vn.MODE_NUMBER,e=n,i={};i.getMode=function(){return t},i.getLength=function(a){return e.length},i.write=function(a){let o=e,l=0;for(;l+2<o.length;)a.put(s(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?a.put(s(o.substring(l,l+1)),4):o.length-l==2&&a.put(s(o.substring(l,l+2)),7))};let s=function(a){let o=0;for(let l=0;l<a.length;l+=1)o=o*10+r(a.charAt(l));return o},r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return i},Mv=function(n){let t=vn.MODE_ALPHA_NUM,e=n,i={};i.getMode=function(){return t},i.getLength=function(r){return e.length},i.write=function(r){let a=e,o=0;for(;o+1<a.length;)r.put(s(a.charAt(o))*45+s(a.charAt(o+1)),11),o+=2;o<a.length&&r.put(s(a.charAt(o)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return i},Sv=function(n){let t=vn.MODE_8BIT_BYTE,e=n,i=Br.stringToBytes(n),s={};return s.getMode=function(){return t},s.getLength=function(r){return i.length},s.write=function(r){for(let a=0;a<i.length;a+=1)r.put(i[a],8)},s},bv=function(n){let t=vn.MODE_KANJI,e=n,i=Br.stringToBytes;(function(a,o){let l=i(a);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("\u53CB",38726);let s=i(n),r={};return r.getMode=function(){return t},r.getLength=function(a){return~~(s.length/2)},r.write=function(a){let o=s,l=0;for(;l+1<o.length;){let c=(255&o[l])<<8|255&o[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),a.put(c,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},r},Tp=function(){let n=[],t={};return t.writeByte=function(e){n.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,i,s){i=i||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+i])},t.writeString=function(e){for(let i=0;i<e.length;i+=1)t.writeByte(e.charCodeAt(i))},t.toByteArray=function(){return n},t.toString=function(){let e="";e+="[";for(let i=0;i<n.length;i+=1)i>0&&(e+=","),e+=n[i];return e+="]",e},t},wv=function(){let n=0,t=0,e=0,i="",s={},r=function(o){i+=String.fromCharCode(a(o&63))},a=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return s.writeByte=function(o){for(n=n<<8|o&255,t+=8,e+=1;t>=6;)r(n>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(n<<6-t),n=0,t=0),e%3!=0){let o=3-e%3;for(let l=0;l<o;l+=1)i+="="}},s.toString=function(){return i},s},Tv=function(n){let t=n,e=0,i=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;i=i<<6|a(l.charCodeAt(0)),s+=6}let o=i>>>s-8&255;return s-=8,o};let a=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return r},Ev=function(n,t){let e=n,i=t,s=new Array(n*t),r={};r.setPixel=function(c,h,f){s[h*e+c]=f},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(i),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(i),c.writeByte(0);let h=2,f=o(h);c.writeByte(h);let u=0;for(;f.length-u>255;)c.writeByte(255),c.writeBytes(f,u,255),u+=255;c.writeByte(f.length-u),c.writeBytes(f,u,f.length-u),c.writeByte(0),c.writeString(";")};let a=function(c){let h=c,f=0,u=0,p={};return p.write=function(_,y){if(_>>>y)throw"length over";for(;f+y>=8;)h.writeByte(255&(_<<f|u)),y-=8-f,_>>>=8-f,u=0,f=0;u=_<<f|u,f=f+y},p.flush=function(){f>0&&h.writeByte(u)},p},o=function(c){let h=1<<c,f=(1<<c)+1,u=c+1,p=l();for(let b=0;b<h;b+=1)p.add(String.fromCharCode(b));p.add(String.fromCharCode(h)),p.add(String.fromCharCode(f));let _=Tp(),y=a(_);y.write(h,u);let m=0,g=String.fromCharCode(s[m]);for(m+=1;m<s.length;){let b=String.fromCharCode(s[m]);m+=1,p.contains(g+b)?g=g+b:(y.write(p.indexOf(g),u),p.size()<4095&&(p.size()==1<<u&&(u+=1),p.add(g+b)),g=b)}return y.write(p.indexOf(g),u),y.write(f,u),y.flush(),_.toByteArray()},l=function(){let c={},h=0,f={};return f.add=function(u){if(f.contains(u))throw"dup key:"+u;c[u]=h,h+=1},f.size=function(){return h},f.indexOf=function(u){return c[u]},f.contains=function(u){return typeof c[u]<"u"},f};return r},Av=function(n,t,e){let i=Ev(n,t);for(let o=0;o<t;o+=1)for(let l=0;l<n;l+=1)i.setPixel(l,o,e(l,o));let s=Tp();i.write(s);let r=wv(),a=s.toByteArray();for(let o=0;o<a.length;o+=1)r.writeByte(a[o]);return r.flush(),"data:image/gif;base64,"+r},Ep=Br,sw=Br.stringToBytes;var Mn,Ap=()=>{try{return Mn??(Mn=new(window.AudioContext||window.webkitAudioContext)),Mn.state==="suspended"&&Mn.resume(),Mn.state!=="closed"}catch{return!1}};function In(n,t,e,i,s="sine",r=n){let a=Mn.createOscillator(),o=Mn.createGain();a.type=s,a.frequency.setValueAtTime(n,t),a.frequency.exponentialRampToValueAtTime(r,t+e),o.gain.setValueAtTime(i,t),o.gain.exponentialRampToValueAtTime(1e-4,t+e),a.connect(o).connect(Mn.destination),a.start(t),a.stop(t+e)}function Ts(n,t,e,i,s=1){let r=Mn.sampleRate*t|0,a=Mn.createBuffer(1,r,Mn.sampleRate),o=a.getChannelData(0);for(let f=0;f<r;f++)o[f]=(Math.random()*2-1)*(1-f/r)**3;let l=Mn.createBufferSource(),c=Mn.createBiquadFilter(),h=Mn.createGain();l.buffer=a,c.type="bandpass",c.frequency.value=i,c.Q.value=s,h.gain.value=e,l.connect(c).connect(h).connect(Mn.destination),l.start(n)}var Gn=n=>()=>{Ap()&&n(Mn.currentTime)},ze={unlock:Ap,dice:Gn(n=>[0,.09,.16,.3,.37].forEach((t,e)=>{Ts(n+t,.045,.42-e*.05,1900-e*130,1.4),In(260-e*18,n+t,.05,.1,"triangle",150)})),step:Gn(n=>Ts(n,.03,.16,1300,1.6)),coin:Gn(n=>{In(1320,n,.12,.06,"triangle"),In(1760,n+.07,.2,.06,"triangle")}),pay:Gn(n=>{In(440,n,.14,.08,"triangle",330),In(330,n+.1,.2,.08,"triangle",247)}),build:Gn(n=>{Ts(n,.05,.4,700,1.2),Ts(n+.13,.05,.4,800,1.2),In(190,n+.13,.1,.16,"triangle",120)}),card:Gn(n=>Ts(n,.16,.28,3200,.6)),jail:Gn(n=>{for(let t of[0,.16])In(150,n+t,.3,.26,"square",70),Ts(n+t,.06,.3,2600,2)}),bid:Gn(n=>In(880,n,.09,.07,"sine",990)),sold:Gn(n=>{Ts(n,.05,.6,600,1),In(160,n,.16,.3,"sine",80)}),turn:Gn(n=>{In(523,n,.16,.09,"triangle"),In(784,n+.12,.26,.09,"triangle")}),ask:Gn(n=>[660,660,880].forEach((t,e)=>In(t,n+e*.12,.14,.08,"triangle"))),tick:Gn(n=>Ts(n,.03,.22,2400,3)),join:Gn(n=>[392,440,587].forEach((t,e)=>In(t,n+e*.11,.42,.1,"triangle"))),end:Gn(n=>[392,523,659,784].forEach((t,e)=>{In(t,n+e*.14,.5,.11,"triangle"),In(t/2,n+e*.14,.4,.07,"sine")}))};var Yt=n=>document.querySelector(n),nn=n=>String(n).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),re=()=>performance.now(),Gc=n=>String(n??"").replace(/[\u0000-\u001f‪-‮⁦-⁩<>]/g,"").replace(/\s+/g," ").trim().slice(0,14),Zn=n=>String(n).replace(/&#\d+;|\d%?/g,t=>t[0]==="&"?t:"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[t[0]]+(t[1]?"\u066A":"")).replace(/[\ue000-\ue009]/g,t=>t.charCodeAt(0)-57344),po=n=>String(n).replace(/\d/g,t=>String.fromCharCode(57344+ +t)),Lc=n=>n.replace(/(^|>)([^<]+)/g,(t,e,i)=>e+Zn(i)),Rv=(document.currentScript?.src.match(/v=(\w+)/)??[])[1];async function Cv(){try{let n=((await(await fetch(location.pathname,{cache:"no-store"})).text()).match(/app\.js\?v=(\w+)/)??[])[1];if(!n||n===Rv||sessionStorage.getItem("darb:upd")===n||!fo.includes(ie))return;sessionStorage.setItem("darb:upd",n),location.reload()}catch{}}var li={...yp,...window.DARB_CFG||{}},Wu=6048e5,qr={get(n){try{return JSON.parse(localStorage.getItem(n))}catch{return null}},set(n,t){try{localStorage.setItem(n,JSON.stringify(t))}catch{}}},Qe={get:n=>qr.get("darb:"+n),set:(n,t)=>qr.set("darb:"+n,t)},mo={get(n){try{return sessionStorage.getItem("darb:"+n)}catch{return null}},set(n,t){try{sessionStorage.setItem("darb:"+n,t)}catch{}}},Pv=()=>Gc(qr.get("store:nm")??qr.get("shz:nm")??""),Iv=n=>qr.set("store:nm",n);try{for(let n of Object.keys(localStorage))n.startsWith("darb:room:")&&Date.now()-(qr.get(n)?.t??0)>Wu&&localStorage.removeItem(n)}catch{}var Kp=(n={})=>({e:0,n:0,by:null,h:null,seats:[null,null,null,null],on:!1,opt:{time:0,auc:1,turn:0},g:null,gm:0,rng:null,fair:null,done:[],el:0,sc:[0,0,0,0],al:null,out:[],rt:[1e3,1e3,1e3,1e3],...n}),zr=n=>Number.isInteger(n),Yr=n=>typeof n=="string"&&n.length<40,Xu=n=>!!n&&zr(n.e)&&zr(n.n)&&Array.isArray(n.seats)&&n.seats.length===4&&n.seats.every(t=>t===null||Yr(t?.id)&&typeof t.nm=="string"&&t.nm.length<24)&&!!n.opt&&Array.isArray(n.done)&&Array.isArray(n.sc)&&n.sc.length===4&&(n.g===null||hp(n.g))&&(n.rng===null||Yr(n.rng?.id)&&Array.isArray(n.rng.sk))&&(n.out===void 0||Array.isArray(n.out)&&n.out.every(t=>zr(t)&&t>=0&&t<4))&&(n.rt===void 0||Array.isArray(n.rt)&&n.rt.length===4&&n.rt.every(t=>zr(t)&&t>=0&&t<5e3)),Rp=(n,t)=>n.e-t.e||n.n-t.n,U=Kp(),$e=null,Ut=null,ai="p",Rs=null,co=Pv(),Qs=(n=>({time:[0,60,90].includes(n?.time)?n.time:0,auc:[0,1].includes(n?.auc)?n.auc:1,turn:[0,60].includes(n?.turn)?n.turn:0}))(Qe.get("opt")),Ge=null,je=null,go=0,Ze=!1,ie=null,Be=null,Dc=1/0,be=null,bn=null,ro=[],ao=!1,Me={v:0,open:!0,mute:[],q:[]},rn=new Map,Lv=Bi(6),jp=8,Dv=6,Kn=n=>U.seats.findIndex(t=>t?.id===n),xe=()=>Ut?Kn(Ut):-1,zi=n=>{if(n===Ut)return!0;let t=rn.get(n);return!!t&&re()-t.at<17e3},_o=n=>!!U.seats[n]&&zi(U.seats[n].id),Lu=()=>U.seats.every(Boolean),ho=()=>U.h&&Kn(U.h)>=0&&zi(U.h)?U.h:U.seats.find((n,t)=>_o(t))?.id??null,Qp=()=>U.seats.filter((n,t)=>_o(t)).map(n=>n.id),Gr=new Map,ts=n=>zi(n)?(Gr.delete(n),0):(Gr.has(n)||Gr.set(n,re()),re()-Gr.get(n)),Vc=()=>[...rn].filter(([n,t])=>t.in&&zi(n)&&Kn(n)<0).map(([n])=>n).sort(),nr=()=>U.g?.ph==="over",Ln=()=>U.on&&!!U.g&&!nr(),ki=n=>po(U.seats[n]?.nm??"")||(U.seats[n]?n===xe()?"\u0623\u0646\u062A":`\u0644\u0627\u0639\u0628 ${n+1}`:`\u0643\u0645\u0628\u064A\u0648\u062A\u0631 ${n+1}`),sn=n=>n===xe()?"\u0623\u0646\u062A":ki(n),Nc=n=>{let t=Kn(n);return t>=0?sn(t):po(rn.get(n)?.nm??"")||"\u0636\u064A\u0641"},$u=()=>location.origin+location.pathname,Du=()=>$u()+"#"+$e,Nu=()=>$u()+"#g-"+$e,Nv=()=>go>0?re()-Dc>(U.on?2500:0):U.seats.filter(Boolean).length<2,wn=()=>Ze&&!!Ut&&ho()===Ut&&(U.h===Ut||U.by===Ut||re()-Dc>12e3);function oi(){return!wn()||!Nv()?!1:(U.by!==Ut&&(U={...U,e:U.e+1,by:Ut,rng:null},Dn({})),!0)}var wi=0,Cp=re();function Dn(n){if(U={...U,...n,el:Math.round(wi),n:U.n+1},U.g){let t=U.out??[],e=[0,1,2,3].filter(i=>U.g.p[i].o&&!t.includes(i));e.length&&(U.out=[...t,...e])}Xc(!0)}var tm=n=>[...U.done.slice(-23),n],em=n=>n?n===Ut?se.r:rn.get(n)?.rt??1e3:Am;function uo(){wi=0,Dn({on:!0,g:ap({first:Math.floor(Math.random()*4),auc:U.opt.auc}),gm:U.gm+1,rng:null,fair:null,al:null,out:[],rt:U.seats.map(n=>em(n?.id))})}var nm=["roll","buy","skip","end","bail","card"];function im(n,t){let e=Kn(n);if(e<0||t?.p!==e||!t.a)return"seat";if(U.done.includes(t.aid))return Wc(),"";if(!Ln())return"off";if(nm.includes(t.a.t)&&t.tn!==U.g.tn)return"late";if(t.a.t==="roll")return rm(e,n,t.aid,t.a.c);let i=Ms(U.g,e,t.a);return i?(Dn({g:i,done:tm(t.aid)}),""):t.a.t==="bid"?"bid":["yes","offer"].includes(t.a.t)?"trade":"no"}var sm=n=>{try{let t=JSON.parse(mo.get(n)??"{}");return t&&typeof t=="object"&&!Array.isArray(t)?t:{}}catch{return{}}},ri=sm("sec"),Es=sm("wit"),Ks={},Ru={key:"",at:0},Wr=!1,qu=(n,t)=>{ri[n]=t;for(let e of Object.keys(ri).slice(0,-6))delete ri[e];mo.set("sec",JSON.stringify(ri))},Cc=(n,t)=>typeof n=="string"&&n.length===t&&/^[0-9a-f]+$/.test(n);function rm(n,t,e,i){let s=Si(U.g);if(U.rng||!["roll","card"].includes(s)||n!==U.g.t||i&&!Cc(i,64))return"no";let r=s==="roll"?"dice":At[U.g.p[n].s].k;return Dn({rng:{id:e,k:r,m:r==="dice"?0:U.g.dk[r].length,p:n,by:t,c:i??null,w:null,x:null,sk:[],no:[]},done:tm(e)}),om(),""}function am(n,t,e){let i=Ms(U.g,-1,n.k==="dice"?{t:"dice",d:t}:{t:"draw",i:t[0]});Dn({rng:null,...i?{g:i,fair:e}:{}})}function om(){let n=U.rng;if(!n||Wr)return;let t=[n.id,n.by,!!n.c,n.w,!!n.x].join();Ru.key!==t&&(Ru={key:t,at:re()});let e=re()-Ru.at,i=Qp(),s=a=>Dn({rng:{...n,...a}});if(i.length<2){Wr=!0;let a=Js(),o=Js();bc(n.k,n.id,a,o,n.m).then(l=>{Wr=!1,U.rng?.id===n.id&&am(n,l,{solo:1,id:n.id,k:n.k,v:l,p:n.p})});return}let r=a=>{U={...U,al:{k:"reroll",id:n.by,n:U.n}},s({id:Bi(12),c:null,by:a,w:null,x:null,sk:[],no:[...n.no,n.by]})};if(!n.c){if(e>5e3||!zi(n.by)){let a=i.filter(o=>o!==n.by&&!n.no.includes(o));r(a[0]??i.find(o=>o!==n.by)??Ut)}return}if(n.x===null){if(n.w&&zi(n.w)&&e<2e3)return;let a=i.filter(l=>l!==n.by),o=a.find(l=>l!==n.w&&!n.sk.includes(l))??(a.length>1?a.find(l=>l!==n.w):null);o&&s({w:o,sk:n.w?[...new Set([...n.sk,n.w])]:n.sk});return}if(e>5e3||!zi(n.by)){let a=i.filter(o=>o!==n.by&&o!==n.w);a.length?r(a.find(o=>!n.no.includes(o))??a[0]):zi(n.by)||r(Ut)}}function lm(n,t,e){if(!oi())return;let i=U.rng;!i||i.id!==t.id||(n==="c"&&e===i.by&&!i.c&&Cc(t.c,64)?Dn({rng:{...i,c:t.c}}):n==="w"&&e===i.w&&i.c&&i.x===null&&Cc(t.x,32)?Dn({rng:{...i,x:t.x}}):n==="v"&&e===i.by&&i.x!==null&&Cc(t.r,32)&&!Wr&&(Wr=!0,(async()=>{let s=await eo(i.id,t.r)===i.c,r=s&&await bc(i.k,i.id,t.r,i.x,i.m);Wr=!1,s&&U.rng?.id===i.id&&am(U.rng,r,{id:i.id,k:i.k,m:i.m,p:i.p,by:i.by,w:i.w,c:i.c,x:i.x,r:t.r,v:r})})()))}var Cu=(n,t)=>{Uc(n,t,Ut),wn()?setTimeout(()=>lm(n,t,Ut)):Ge?.send(n,t,"r")};function Uc(n,t,e){var r,a;if(!Yr(t?.id))return;let i=Ks[r=t.id]??(Ks[r]={xs:{}});n==="c"&&(i.c??(i.c=t.c)),n==="w"&&((a=i.xs)[e]??(a[e]={x:t.x,at:re()}));let s=Object.keys(Ks);s.length>12&&delete Ks[s[0]]}var Pu={k:"",at:0};async function cm(){let n=U.rng;if(!n||!Ze)return;let t=n.by===Ut&&!n.c?"c":n.w===Ut&&n.c&&n.x===null?"w":n.by===Ut&&n.x!==null?"v":"";if(!t||t===li.hold)return;let e=n.id+t;if(!(Pu.k===e&&re()-Pu.at<900)){if(Pu={k:e,at:re()},t==="c"&&(ri[n.id]||qu(n.id,Js()),Cu("c",{id:n.id,c:await eo(n.id,ri[n.id])})),t==="w"){if(!Es[n.id]){Es[n.id]=Js();for(let i of Object.keys(Es).slice(0,-6))delete Es[i];mo.set("wit",JSON.stringify(Es))}Cu("w",{id:n.id,x:Es[n.id]})}t==="v"&&ri[n.id]&&Cu("v",{id:n.id,r:ri[n.id]})}}var Pp=new Set,Fc=0;async function Uv(){let n=U.rng;if(n)for(let s of n.sk){let r=Ks[n.id]?.xs[s];r&&re()-r.at>900&&!r.told&&(r.told=1,Ve(`\u062A\u0646\u0628\u064A\u0647: \u0631\u0642\u0645 ${Nc(s)} \u0648\u0635\u0644 \u0648\u0645\u0627 \u0627\u0646\u062D\u0633\u0628 \u0641\u064A \u0647\u0630\u064A \u0627\u0644\u0631\u0645\u064A\u0629`,6e3))}let t=U.fair;if(!t||Pp.has(t.id)||(Pp.add(t.id),t.solo))return;let e=Ks[t.id],i=t.by===Ut&&ri[t.id]&&t.r!==ri[t.id];(!await _p(t)||i||t.w===Ut&&Es[t.id]&&Es[t.id]!==t.x||e?.c&&e.c!==t.c||e?.xs[t.w]&&e.xs[t.w].x!==t.x)&&(Fc++,Ve("\u062A\u0646\u0628\u064A\u0647: \u0646\u062A\u064A\u062C\u0629 \u0647\u0630\u064A \u0627\u0644\u0631\u0645\u064A\u0629 \u0645\u0627 \u062A\u0637\u0627\u0628\u0642 \u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0645\u0643\u0634\u0648\u0641\u0629",8e3))}var Ip="",Lp=0,Dp="",hm=0,Np="",Hc=0,Up="",um=0,Fv=[15e3,1e4],Ov=n=>n.reduce((t,e)=>t+(e.k==="dice"?850:e.k==="move"?Math.min(Math.abs(e.n),12)*165+250:e.k==="card"?1900:e.k==="jail"?800:0),0)*(li.fast?.1:1),Bv=n=>U.opt.turn&&U.g&&(n===U.g.t&&re()-Hc>U.opt.turn*1e3||U.g.q[0]?.p===n&&re()-um>U.opt.turn*1e3),kv=n=>!U.seats[n]||ts(U.seats[n].id)>6e3||Bv(n);function zv(){let n=U.g;if(!n)return;let t=n.a?`${U.gm}.${n.a.i}.${n.a.b}.${n.a.by}`:"",e=`${U.gm}.${n.tn}`,i=n.q[0]?`${e}.${n.q[0].p}.${n.q[0].a}`:"";t!==Dp&&(Dp=t,hm=re()),e!==Np&&(Np=e,Hc=re()),i!==Up&&(Up=i,um=re())}var fm=()=>U.g?.a?Math.max(0,Fv[U.g.a.by<0?0:1]-(re()-hm)):0;function Gv(){let n=re(),t=Math.min(n-Cp,3e3);if(Cp=n,U.g?.a&&(Hc+=t),!oi()||!Ln())return;wi+=t;let e=U.g,i=Si(e);if(U.rng)return om();let s=`${U.gm}.${e.sn}`;s!==Ip&&(Ip=s,Lp=n);let r=n-Lp-Ov(e.ev),a=li.fast?.1:1;if(U.opt.time&&wi>U.opt.time*6e4&&(i==="roll"&&!e.db||wi>U.opt.time*6e4+12e4)){let o=Ms(e,-1,{t:"time"});if(o)return Dn({g:o})}if(!(r<0)){if(i==="auc"&&fm()<=0)return Dn({g:Ms(e,-1,{t:"aucend"})});for(let o of[0,1,2,3]){if(!kv(o)||e.p[o].o)continue;let l=pp(e,o);if(l){let c={yes:1500,no:1500,bid:650+e.sn*37%900,pass:500+e.sn*53%700,end:750,build:450,offer:900,buy:900,skip:900}[l.t]??700;if(r<c*a)continue;let h=Ms(e,o,l);if(h)return Dn({g:h})}else if(o===e.t&&(i==="roll"||i==="card")&&r>800*a){let c=Bi(12);qu(c,Js()),rm(o,Ut,c,null);return}}}}var we=null,Ec=0,oo=()=>{Yt("#acts")._h=null,Ju()},Oc={bid:"\u0633\u0628\u0642\u0643 \u063A\u064A\u0631\u0643 \u0628\u0645\u0632\u0627\u064A\u062F\u0629 \u0623\u0639\u0644\u0649",trade:"\u0645\u0627 \u062A\u0645\u0634\u064A \u0627\u0644\u0635\u0641\u0642\u0629\u060C \u0627\u0644\u0623\u0645\u0644\u0627\u0643 \u0623\u0648 \u0627\u0644\u0641\u0644\u0648\u0633 \u062A\u063A\u064A\u0651\u0631\u062A",late:"\u0627\u0646\u062A\u0647\u0649 \u0647\u0630\u0627 \u0627\u0644\u062F\u0648\u0631",no:"\u0645\u0627 \u062A\u0646\u0641\u0639 \u0647\u0630\u064A \u0627\u0644\u062D\u0631\u0643\u0629 \u0627\u0644\u062D\u064A\u0646"};async function xo(n){let t=xe();if(t<0||!U.g)return;if(wn()&&!oi()){Ec||Ve("\u0646\u062C\u0647\u0651\u0632 \u0627\u0644\u062C\u0644\u0633\u0629\u2026"),Ec++<12?setTimeout(()=>xo(n),600):(Ec=0,oo(),Ve("\u0645\u0627 \u0642\u062F\u0631\u0646\u0627 \u0646\u0648\u0635\u0644 \u0644\u0644\u062C\u0644\u0633\u0629. \u062A\u0623\u0643\u062F \u0645\u0646 \u0627\u0644\u0646\u062A"));return}Ec=0;let e=Bi(12),i={aid:e,p:t,a:n,tn:U.g.tn};if(n.t==="roll"){if(we?.a.t==="roll")return;we={...i,t:re(),k:0},qu(e,Js()),n={t:"roll",c:await eo(e,ri[e])},i.a=n,Uc("c",{id:e,c:n.c},Ut)}if(wn()){if(we=null,!oi())return oo();let s=im(Ut,i);s&&(Ve(Oc[s]??Oc.no),oo());return}we={...i,t:re(),k:0},Ge?.send("m",i,"m"),Ju()}setInterval(()=>{we&&re()-we.t>1300&&(we.k++>7?(we=null,Ve("\u0645\u0627 \u0648\u0635\u0644\u062A \u062D\u0631\u0643\u062A\u0643. \u062A\u0623\u0643\u062F \u0645\u0646 \u0627\u0644\u0646\u062A \u0648\u062C\u0631\u0651\u0628 \u0645\u0631\u0629 \u062B\u0627\u0646\u064A\u0629"),oo()):(we.t=re(),(we.a.t!=="roll"||we.a.c)&&Ge?.send("m",{aid:we.aid,p:we.p,a:we.a,tn:we.tn},"m"))),cm()},300);var Fp="",Uu=!1,Fu="",Op=0,dm=0,Bp="";function Yu(){if(!$e)return;let n=Qe.get("room:"+$e)??{},t=(n.ids??[]).filter(e=>e.id!==Ut);t.push({id:Ut,kind:ai,in:Ze}),Qe.set("room:"+$e,{ids:t.slice(-6),S:U,perm:Me,t:Date.now()})}var Wc=()=>{let n=xe();Ge&&n>=0&&(dm=re(),Ge.send("s",U,n,!0))};function Xc(n){U.by!==Ut&&(wi=Math.max(wi,U.el??0)),Kn(Ut)>=0&&ai==="v"&&(ai="p",Qe.set("last",{room:$e,t:Date.now()}),Ve("\u062C\u0644\u0633\u062A \u0645\u0643\u0627\u0646 \u0644\u0627\u0639\u0628. \u0643\u0645\u0651\u0644 \u0628\u0623\u0645\u0644\u0627\u0643\u0647")),Yu(),zv(),n&&Wc(),we&&(U.done.includes(we.aid)||nm.includes(we.a.t)&&we.tn!==U.g?.tn)&&(we=null),U.al&&U.al.n>Op&&(Op=U.al.n,U.al.k==="reroll"&&Ze&&Ve(`${Nc(U.al.id)} \u0645\u0627 \u0643\u0634\u0641 \u0631\u0642\u0645\u0647. \u062A\u0646\u0639\u0627\u062F \u0627\u0644\u0631\u0645\u064A\u0629 \u0645\u0639 \u0644\u0627\u0639\u0628 \u062B\u0627\u0644\u062B`,5e3));let t=U.g?`${U.gm}.${U.g.sn}`:"";t!==Fp&&(Fp=t,U.g?(ro.push({g:U.g,gm:U.gm}),Vv()):(bn=null,be.set(null))),U.rng?.k==="dice"&&!ao&&be.tumble(),Uv(),cm(),U.on&&!Uu&&(Uu=!0,["invite","qr"].includes(ie)&&(Be=null,Bt(null)),Ze&&(Ve("\u0628\u062F\u0623\u062A \u0627\u0644\u0644\u0639\u0628\u0629"),ze.join(),xe()>=0&&!Qe.get("seen")&&Bt("tips"))),nr()||(ie==="end"&&Bt(null),Fu=""),["invite","join","guest","crowd"].includes(ie)&&Bt(ie,!0),qc(),Hn()}async function Vv(){if(!ao){for(ao=!0;ro.length;){let{g:n,gm:t}=ro.shift();if(!(bn&&bn.gm===t&&n.sn===bn.g.sn+1)||ro.length>4||document.hidden){be.stopDice(),bn={g:n,gm:t},be.set(n),be.turnTo(n.t,n.ph!=="over"),be.setDice(n.d),Hn();continue}let i=bn.g;bn={g:n,gm:t,was:i};let s=li.fast;be.set({...n,p:i.p,own:n.own,h:n.h,m:n.m},{place:!1});for(let r of n.ev)if(r.k==="dice")be.turnTo(r.p),ze.dice(),Hn(),await be.roll(r.d);else if(r.k==="move"){let a=setInterval(ze.step,s?90:170);await be.walk(r.p,r.from,r.n,s),clearInterval(a)}else r.k==="jail"?(ze.jail(),await be.jump(r.p,gc)):r.k==="card"?(ze.card(),Hv(r),await pm(s?60:1700)):{buy:ze.coin,pass:ze.coin,pay:ze.pay,build:ze.build,bid:ze.bid,won:ze.sold,trade:ze.coin,broke:ze.jail,offer:()=>0}[r.k]?.();be.set(n,{place:!n.ev.length}),ro.length||be.turnTo(n.t,n.ph!=="over"),Hn()}ao=!1,Hn(),Bc()}}var pm=n=>new Promise(t=>setTimeout(t,n)),Jn=()=>!ao&&!!bn&&!!U.g&&bn.g.sn===U.g.sn,kp="";function Bc(){if(!U.g)return;let n=U.g,t=xe();if(U.rng?.k==="dice"&&be.tumble(),nr()){aM();let s=`${U.gm}`;Fu!==s&&(Fu=s,setTimeout(()=>{nr()&&Ze&&(ze.end(),Bt("end"))},700));return}if(t<0)return;Si(n)==="card"&&n.t===t&&!U.rng&&!we&&xo({t:"roll"});let e=`${U.gm}.${n.tn}`;if(n.t===t&&n.ph==="roll"&&!n.db&&kp!==e){kp=e,ze.turn();try{navigator.vibrate?.([45,60,45])}catch{}document.hidden&&(document.title="\u062F\u0648\u0631\u0643: "+ym)}let i=n.of.find(s=>s.t===t);i&&U.gm+"."+i.id!==Bp&&(Bp=U.gm+"."+i.id,ze.ask(),ie===null&&Bt("offer"))}var zp;function Hv(n){let t=Ya[n.d][n.i],e=Yt("#pop"),i=n.d==="chance";e.innerHTML=Lc(`<div style="background:${i?"#e9b44c":"#9fc5b0"}"><b>${Ws(i?"chance":"chest","#1b2a25","transparent")}${i?"\u062D\u0638":"\u0635\u0646\u062F\u0648\u0642"}\u060C ${nn(sn(n.p))}</b><p>${t.t}</p>${t.cash?`<i>${t.cash>0?"+":"\u2212"}${Math.abs(t.cash)}</i>`:""}</div>`),e.classList.add("show"),clearTimeout(zp),zp=setTimeout(()=>e.classList.remove("show"),li.fast?300:3600)}function Wv(n,t){if(!oi()||t.k!=="p"||!t.in)return;let e=Kn(n),i=Gc(t.nm);if(e>=0){U.seats[e].nm!==i&&Ou({[e]:{id:n,nm:i}});return}let s=[0,1,2,3].filter(l=>!U.g?.p[l].o),r=s.filter(l=>!U.seats[l]),a=s.filter(l=>U.seats[l]&&U.seats[l].id!==Ut&&ts(U.seats[l].id)>25e3),o=r.includes(t.want)?t.want:r[0]??(a.includes(t.want)?t.want:a[0]);o!==void 0&&Ou({[o]:{id:n,nm:i}})}function Ou(n){Dn({seats:U.seats.map((t,e)=>e in n?n[e]:t),...U.on&&U.g?{rt:(U.rt??[1e3,1e3,1e3,1e3]).map((t,e)=>e in n&&n[e]?.id!==U.seats[e]?.id?em(n[e]?.id):t)}:{}}),!U.on&&Lu()&&U.seats.every((t,e)=>_o(e))&&uo()}var mm=()=>xe()<0&&Ze&&Ln()?[0,1,2,3].find(n=>U.seats[n]&&!U.g.p[n].o&&ts(U.seats[n].id)>25e3):void 0,Gp=0;function Ti(n){let t=re();!Ge||!n&&t-Gp<900||(Gp=t,Ge.send("p",{k:ai,in:Ze,nm:co,rt:se.r,want:Rs,sn:Lv,mic:!!je?.micOn,v:[U.e,U.n],br:Ge.brokers,pm:Me},"p"))}function Xv(n,t,e){if(n==="s"){Xu(t)&&Rp(t,U)>0&&(U=t,Xc(!1));return}if(n==="m"){if(t?.a?.t==="roll"&&Uc("c",{id:t.aid,c:t.a.c},e),!oi()||!Yr(t?.aid))return;let o=im(e,t);o&&Ge.send("r",{aid:t.aid,to:e,w:o},"r");return}if(n==="r"){t.to===Ut&&we?.aid===t.aid&&(we=null,Ve(Oc[t.w]??Oc.no),Hn(),oo());return}if(n==="c"||n==="w"||n==="v")return Uc(n,t,e),lm(n,t,e);if(n==="x"){t.to===Ut&&$c().onSignal(e,t);return}if(n==="t"){if(!oi()||!Ln())return;let o=t.p,l=rn.get(e);zr(o)&&l?.in&&Kn(e)<0&&U.seats[o]&&!U.g.p[o].o&&ts(U.seats[o].id)>25e3&&Ou({[o]:{id:e,nm:l.nm}});return}if(n==="g"){oi()&&Kn(e)>=0&&nr()&&uo();return}if(n!=="p")return;if(t.bye)return rn.delete(e),Bu();let i=zi(e),s={k:t.k==="v"?"v":"p",in:!!t.in,nm:Gc(t.nm),rt:Number.isFinite(t.rt)?Math.max(0,Math.min(4e3,Math.round(t.rt))):null,want:t.want,mic:!!t.mic,sn:t.sn,br:Array.isArray(t.br)?t.br:[],at:re()},r=Ze&&s.in&&!rn.get(e)?.in&&Kn(e)<0;rn.set(e,s),Gr.delete(e),Kn(e)>=0&&qv(t.pm),Wv(e,s),i||Ti(!0),r&&Kn(e)<0&&xe()>=0&&s.k==="v"&&Ve((po(s.nm)||"\u0636\u064A\u0641")+" \u062D\u0636\u0631 \u0627\u0644\u0644\u0639\u0628\u0629");let a={e:+t.v?.[0]||0,n:+t.v?.[1]||0};Rp(U,a)>0&&xe()>=0&&(wn()||ho()===e||!ho())&&re()-dm>700&&Wc(),Bu()}var so=0;function $v(){Ze&&ai==="p"&&xe()<0&&go&&U.by&&U.seats.every((t,e)=>U.g?.p[e].o||t&&ts(t.id)<25e3)?so?re()-so>5e3&&(so=0,ai="v",Ti(!0),Ve("\u0645\u0642\u0639\u062F\u0643 \u0645\u0639 \u0644\u0627\u0639\u0628 \u062B\u0627\u0646\u064A\u060C \u0648\u0623\u0646\u062A \u0636\u064A\u0641 \u0627\u0644\u062D\u064A\u0646",6e3)):so=re():so=0}function Bu(){$v(),Yv(),qc(),Hn(),["join","guest","invite","crowd"].includes(ie)&&Bt(ie,!0)}function qv(n){!n||!zr(n.v)||n.v<=Me.v||!Array.isArray(n.mute)||!Array.isArray(n.q)||(Me={v:n.v,open:!!n.open,mute:n.mute.filter(Yr).slice(0,60),q:n.q.filter(Yr).slice(0,60)},Yu(),qc())}function Zu(n){Me={...Me,...n,v:Me.v+1},Yu(),Ti(!0),qc(),Hn(),ie==="crowd"&&Bt("crowd",!0)}function Yv(){if(!oi())return;let n=Vc(),t=[...Me.q.filter(e=>n.includes(e)),...n.filter(e=>!Me.q.includes(e))];t.join()!==Me.q.join()&&Zu({q:t})}var Ei=n=>!Me.mute.includes(n)&&(Kn(n)>=0||Me.open&&Me.q.filter(t=>!Me.mute.includes(t)).slice(0,jp-U.seats.filter(Boolean).length).includes(n));function $c(){return window.__voice=je??(je=Sp({me:Ut,canTalk:()=>Ei(Ut),ice:li.ice,send:(n,t)=>Ge.send("x",{...t,to:n},"x"),relay:(n,t)=>Ge.audio(n,t.map(e=>rn.get(e)?.br??[]),Ut),onChange:()=>{Hn(),Ti(!0)}}))}function qc(){if(!Ze||!Ge)return;let n=Ei(Ut),t=[],e=0;for(let[i,s]of[...rn].sort(([r],[a])=>r<a?-1:1)){if(!s.in||!zi(i))continue;let r=Ei(i);!n&&!r||t.push({id:i,sn:s.sn,offerer:n&&(!r||Ut<i),talks:r,mate:!0,relayOnly:n&&!r&&e++>=Dv})}$c().setPeers(t),!n&&je.micOn&&(je.setMic(!1),Ve(Me.mute.includes(Ut)||!Me.open?"\u0627\u0644\u0631\u0626\u064A\u0633 \u0643\u062A\u0645 \u0645\u0627\u064A\u0643\u0643":"\u0648\u0635\u0644 \u0627\u0644\u0645\u062A\u0643\u0644\u0645\u0648\u0646 \u0627\u0644\u062D\u062F\u060C \u0645\u0627\u064A\u0643\u0643 \u0645\u0642\u0641\u0648\u0644"))}var Zv={NotAllowedError:"\u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0645\u0627\u0646\u0639 \u0627\u0644\u0645\u0627\u064A\u0643. \u0627\u0633\u0645\u062D \u0644\u0647 \u0645\u0646 \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u0645\u0648\u0642\u0639\u060C \u062B\u0645 \u0627\u0636\u063A\u0637 \u0627\u0644\u0632\u0631 \u0645\u0631\u0629 \u062B\u0627\u0646\u064A\u0629.",NotFoundError:"\u0645\u0627 \u0644\u0642\u064A\u0646\u0627 \u0645\u0627\u064A\u0643 \u0641\u064A \u062C\u0647\u0627\u0632\u0643. \u0648\u0635\u0651\u0644 \u0633\u0645\u0627\u0639\u0629 \u0641\u064A\u0647\u0627 \u0645\u0627\u064A\u0643 \u0648\u062C\u0631\u0651\u0628.",NotReadableError:"\u0627\u0644\u0645\u0627\u064A\u0643 \u0645\u0634\u063A\u0648\u0644 \u0628\u0628\u0631\u0646\u0627\u0645\u062C \u062B\u0627\u0646\u064A. \u0627\u0642\u0641\u0644\u0647 \u0648\u062C\u0631\u0651\u0628 \u0645\u0631\u0629 \u062B\u0627\u0646\u064A\u0629.",Unsupported:"\u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0645\u0627 \u064A\u062F\u0639\u0645 \u0627\u0644\u0645\u0627\u064A\u0643. \u0627\u0641\u062A\u062D \u0627\u0644\u0631\u0627\u0628\u0637 \u0641\u064A \u0633\u0641\u0627\u0631\u064A \u0623\u0648 \u0643\u0631\u0648\u0645."};async function gm(n){if(ze.unlock(),n&&!Ei(Ut))return Ve(Me.open?"\u0627\u0644\u0631\u0626\u064A\u0633 \u0643\u062A\u0645 \u0645\u0627\u064A\u0643\u0643":"\u0627\u0644\u0631\u0626\u064A\u0633 \u0645\u0642\u0641\u0644 \u0645\u0627\u064A\u0643\u0627\u062A \u0627\u0644\u0636\u064A\u0648\u0641");try{await $c().setMic(n)}catch(t){Ve(Zv[t.name]??"\u0645\u0627 \u0642\u062F\u0631\u0646\u0627 \u0646\u0634\u063A\u0651\u0644 \u0627\u0644\u0645\u0627\u064A\u0643. \u062C\u0631\u0651\u0628 \u0645\u0631\u0629 \u062B\u0627\u0646\u064A\u0629.",6e3)}Hn(),Ti(!0)}var Jv=n=>n===Ut?!!je?.micOn:!!rn.get(n)?.mic&&Ei(n);setInterval(()=>{if(!(!je||document.hidden)){Yt("#mic").style.setProperty("--lvl",je.level(Ut).toFixed(2));for(let n of document.querySelectorAll("[data-id]")){let t=je.level(n.dataset.id);n.style.setProperty("--lvl",t.toFixed(2)),n.classList.toggle("talk",t>.06)}}},110);async function Kv(n){let t=(Qe.get("room:"+$e)?.ids??[]).filter(i=>i.kind===n||i.in),e=mo.get("id:"+$e);t.sort((i,s)=>(s.id===e)-(i.id===e)||(s.kind===n)-(i.kind===n));for(let i of t)if((i.kind===n||i.id===e)&&await ku(i.id,i.id===e?1500:450))return i;return null}async function ku(n,t){if(!navigator.locks)return!0;let e=re()+t;do{if(await new Promise(s=>navigator.locks.request(`darb:${$e}:${n}`,{ifAvailable:!0},r=>(s(!!r),r?new Promise(()=>{}):null))))return!0;await pm(120)}while(re()<e);return!1}async function _m(n,t){if(ai=n,t)$e=Bi(12),Ze=!0,Ut=Bi(),history.replaceState(null,"","#"+$e),await ku(Ut,0),U=Kp({e:1,opt:{...Qs},h:Ut,by:Ut}),U.seats[0]={id:Ut,nm:co},Me={v:1,open:!0,mute:[],q:[]};else{let e=await Kv(n),i=Qe.get("room:"+$e);i&&Date.now()-i.t<Wu&&Xu(i.S)&&(U=i.S,wi=U.el??0,i.perm&&(Me={...Me,...i.perm})),e?(Ut=e.id,ai=e.kind,Ze=e.in):(Ut=Bi(),await ku(Ut,0)),Uu=U.on}mo.set("id:"+$e,Ut),Ze&&ai==="p"&&Qe.set("last",{room:$e,t:Date.now()}),document.body.classList.add("in"),Ze?Bt(U.h===Ut&&!U.on?"invite":null):(be.scenicView(),Bt(n==="v"?"guest":"join")),Xc(!1),Ze&&be.resetView(!0),Ge=await vp($e,Ut,{cfg:li,onJson:Xv,onAudio(e,i){let s=i.split("/")[0];s!==Ut&&Ei(s)&&je?.onRelay(s,e)},onLink:e=>{go=e,e&&Dc===1/0&&(Dc=re()),Hn(),e&&Ti()}}),Ge.onUp=()=>{Ti(!0),wn()&&Wc()},setInterval(()=>{Ti();for(let[e,i]of rn)re()-i.at>9e4&&rn.delete(e);for(let e of U.seats)e&&ts(e.id);Bu()},6e3),setInterval(Gv,li.fast?60:200),setInterval(Sm,250),xm()}function Pc(){let n=Yt("#nm");n&&(co=Gc(n.value),Iv(co))}function Iu(n){if(Pc(),Ze=!0,ai==="p"&&Qe.set("last",{room:$e,t:Date.now()}),ze.unlock(),$c().unlock(),Bt(null),be.resetView(),Ti(!0),Xc(!1),Bc(),n){let t=re(),e=()=>Ei(Ut)?gm(!0):re()-t<9e3?setTimeout(e,250):0;e()}}addEventListener("pagehide",()=>Ge?.send("p",{bye:1},"p"));document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&(Ge?.kick(),setTimeout(()=>Ti(!0),300),xm(),document.title=ym)});addEventListener("online",()=>Ge?.kick());addEventListener("pageshow",n=>n.persisted&&Ge?.kick());addEventListener("hashchange",()=>{let n=Pm();n&&n.room!==$e&&location.reload()});async function xm(){try{await navigator.wakeLock?.request("screen")}catch{}}var Vr=null,jv=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===!0,Qv=()=>{let n=navigator.userAgent,t=/iPhone|iPad|iPod/.test(n)||/Macintosh/.test(n)&&navigator.maxTouchPoints>1,e=/Safari/.test(n)&&!/Chrome|Chromium|CriOS|Edg|OPR|Android/.test(n);return t?"\u0627\u0641\u062A\u062D \u0627\u0644\u0644\u0639\u0628\u0629 \u0641\u064A \u0633\u0641\u0627\u0631\u064A\u060C \u0627\u0636\u063A\u0637 \u0632\u0631 \u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629\u060C \u062B\u0645 \xAB\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629\xBB.":e?"\u0645\u0646 \u0642\u0627\u0626\u0645\u0629 \xAB\u0645\u0644\u0641\xBB \u0641\u064A \u0633\u0641\u0627\u0631\u064A \u0627\u062E\u062A\u0631 \xAB\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 Dock\xBB.":/Firefox/.test(n)?"\u0641\u0627\u064A\u0631\u0641\u0648\u0643\u0633 \u0645\u0627 \u064A\u062F\u0639\u0645 \u0627\u0644\u062A\u062D\u0645\u064A\u0644. \u0627\u0641\u062A\u062D \u0627\u0644\u0631\u0627\u0628\u0637 \u0641\u064A \u0643\u0631\u0648\u0645 \u0648\u0627\u0636\u063A\u0637 \u0646\u0641\u0633 \u0627\u0644\u0632\u0631.":"\u0645\u0646 \u0642\u0627\u0626\u0645\u0629 \u0643\u0631\u0648\u0645 (\u0627\u0644\u0646\u0642\u0627\u0637 \u0627\u0644\u062B\u0644\u0627\u062B \u0641\u0648\u0642) \u0627\u062E\u062A\u0631 \u062A\u062B\u0628\u064A\u062A \u0627\u0644\u0635\u0641\u062D\u0629 \u0643\u062A\u0637\u0628\u064A\u0642. \u0625\u0630\u0627 \u0645\u0627 \u0644\u0642\u064A\u062A\u0647\u0627\u060C \u0641\u0627\u0644\u0644\u0639\u0628\u0629 \u0645\u062D\u0645\u0651\u0644\u0629 \u0639\u0646\u062F\u0643 \u0645\u0646 \u0642\u0628\u0644."};addEventListener("beforeinstallprompt",n=>{n.preventDefault(),Vr=n});addEventListener("appinstalled",()=>{Vr=null,Ve("\u062A\u062D\u0645\u0651\u0644\u062A \u0627\u0644\u0644\u0639\u0628\u0629 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643"),ie==="home"&&Bt("home")});var Xr=[];async function tM(){try{if(!li.store){let i=Qe.get("st"),s=i&&Date.now()-i.t<216e5?i.has:null;if(s===null){let r=await fetch("https://api.github.com/users/asam42916-lgtm/repos?per_page=100");if(!r.ok)return;s=(await r.json()).some(a=>a.name==="store"&&a.has_pages),Qe.set("st",{t:Date.now(),has:s})}if(!s)return}let n=await fetch(li.store??"https://asam42916-lgtm.github.io/store/games.json");if(!n.ok)return;let t=await n.json();Xr=((Array.isArray(t)?t:t.games)??[]).map(i=>({n:String(i.name??i.title??i.n??""),u:String(i.url??i.link??i.u??"")})).filter(i=>i.n&&/^https:\/\//.test(i.u)),Xr.length&&["home","menu"].includes(ie)&&Bt(ie,!0)}catch{}}var ym=document.title,kr=(n,t)=>{let e=Yt(n);t=Zn(t),e.textContent!==t&&(e.textContent=t)},vm=(n,t)=>{let e=Yt(n);e._h!==t&&(e._h=t,e.innerHTML=Lc(t))},Vt=(n,t,e="",i="")=>`<button id="${n}" class="${e}"${i}>${t}</button>`,Sn=(n,t,e="",i="")=>`<button data-a="${n}" class="${e}"${i}>${t}</button>`,Vn=n=>At[n].n,zu=n=>`<span class="dot" style="background:${Mi[n]}">${Ws("p"+n,"#fff",Mi[n])}</span>`,As=(n,t,e,i,s)=>n===1?t:n===2?e:n<11?`${n} ${i}`:`${n} ${s}`;function Mm(n){let t=n.p>=0?sn(n.p)+": ":"";switch(n.k){case"dice":return`${t}${n.d[0]} \u0648${n.d[1]}${n.d[0]===n.d[1]?"\u060C \u0645\u062A\u0633\u0627\u0648\u064A\u064A\u0646":""}`;case"buy":return`${t}\u0634\u0631\u0627\u0621 ${Vn(n.i)} \u0628\u0640 ${n.a}`;case"skip":return`${t}\u062A\u0631\u0643 ${Vn(n.i)}`;case"pass":return`${t}\u0627\u0633\u062A\u0644\u0627\u0645 ${Ur} \u0645\u0646 \u0627\u0644\u0628\u062F\u0627\u064A\u0629`;case"pay":return`${t}\u062F\u0641\u0639 ${n.a}${n.to>=0?` \u0644\u0640 ${sn(n.to)}`:" \u0644\u0644\u0628\u0646\u0643"}${n.w==="rent"?`\u060C \u0625\u064A\u062C\u0627\u0631 ${Vn(n.i)}`:n.w==="tax"?`\u060C ${Vn(n.i)}`:""}`;case"card":return`${t}${Ya[n.d][n.i].t}`;case"jail":return`${t}\u0625\u0644\u0649 \u0627\u0644\u0633\u062C\u0646`;case"out":return`${t}\u062E\u0631\u0648\u062C \u0645\u0646 \u0627\u0644\u0633\u062C\u0646 ${{dbl:"\u0628\u062A\u0633\u0627\u0648\u064A \u0627\u0644\u0646\u0631\u062F\u064A\u0646",pay:"\u0628\u062F\u0641\u0639 50",card:"\u0628\u0627\u0644\u0628\u0637\u0627\u0642\u0629"}[n.w]}`;case"build":return`${t}${n.h===5?"\u0641\u0646\u062F\u0642":"\u0628\u064A\u062A"} \u062C\u062F\u064A\u062F \u0641\u064A ${Vn(n.i)}`;case"sell":return`${t}\u0628\u064A\u0639 \u0628\u0646\u0627\u0621 \u0641\u064A ${Vn(n.i)}`;case"mort":return`${t}\u0631\u0647\u0646 ${Vn(n.i)}`;case"free":return`${t}\u0641\u0643 \u0631\u0647\u0646 ${Vn(n.i)}`;case"auc":return`\u0645\u0632\u0627\u062F \u0639\u0644\u0649 ${Vn(n.i)}`;case"bid":return`${t}\u0645\u0632\u0627\u064A\u062F\u0629 ${n.a}`;case"fold":return`${t}\u0627\u0646\u0633\u062D\u0627\u0628 \u0645\u0646 \u0627\u0644\u0645\u0632\u0627\u062F`;case"won":return`${t}\u0641\u0648\u0632 \u0628\u0645\u0632\u0627\u062F ${Vn(n.i)} \u0628\u0640 ${n.a}`;case"unsold":return`\u0645\u0627 \u0623\u062D\u062F \u0623\u062E\u0630 ${Vn(n.i)}`;case"trade":return`\u0635\u0641\u0642\u0629 \u062A\u0645\u062A \u0628\u064A\u0646 ${sn(n.p)} \u0648${sn(n.to)}`;case"offer":return`${t}\u0639\u0631\u0636 \u0635\u0641\u0642\u0629 \u0644\u0640 ${sn(n.to)}`;case"refuse":return`${t}\u0631\u0641\u0636 \u0639\u0631\u0636 ${sn(n.to)}`;case"cancel":return`${t}\u0633\u062D\u0628 \u0627\u0644\u0639\u0631\u0636`;case"broke":return`${t}\u0625\u0641\u0644\u0627\u0633${n.to>=0?`\u060C \u0648\u0627\u0644\u0623\u0645\u0644\u0627\u0643 \u0644\u0640 ${sn(n.to)}`:"\u060C \u0648\u0627\u0644\u0623\u0645\u0644\u0627\u0643 \u0644\u0644\u0628\u0646\u0643"}`;case"over":return`${t}\u0641\u0648\u0632`}return""}function Hn(){if(!$e||!be)return;let n=bn?.g??U.g,t=xe(),e=Ze&&t<0,i=bn?.was;vm("#who",[0,1,2,3].map(y=>{let m=U.seats[y],g=n?.p[y],b=_o(y),I=n?n.own.filter(R=>R===y).length:0,E=i&&g?g.c-i.p[y].c:0,C=!m&&!U.on?"\u0645\u0642\u0639\u062F \u0641\u0627\u0636\u064A":g?.o?"\u0623\u0641\u0644\u0633":m&&!b&&U.on?"\u063A\u0627\u064A\u0628\u060C \u064A\u0644\u0639\u0628 \u0639\u0646\u0647 \u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631":g?.j?"\u0641\u064A \u0627\u0644\u0633\u062C\u0646":n?I?As(I,"\u0645\u0644\u0643 \u0648\u0627\u062D\u062F","\u0645\u0644\u0643\u064A\u0646","\u0623\u0645\u0644\u0627\u0643","\u0645\u0644\u0643"):"\u0628\u062F\u0648\u0646 \u0623\u0645\u0644\u0627\u0643":b?"\u062C\u0627\u0647\u0632":"\u064A\u0646\u0636\u0645\u2026";return`<button class="pl${n&&n.t===y&&Ln()?" turn":""}${m&&!b?" away":""}${g?.o?" gone":""}${m&&Jv(m.id)?" mic":""}" data-p="${y}"${m?` data-id="${nn(m.id)}"`:""}><span class="tk" style="background:${Mi[y]}">${Ws("p"+y,"#fff",Mi[y])}</span><span><b><span>${m||U.on?nn(sn(y)):"\u0641\u0627\u0636\u064A"}</span>${m&&(m.id===Ut||rn.get(m.id)?.rt)?`<em class="rt">${m.id===Ut?se.r:rn.get(m.id).rt}</em>`:""}<i class="ear"></i></b><small>${C}</small></span>${g?`<span class="ca${E>0?" up":E<0?" dn":""}">${g.c}</span>`:""}</button>`}).join(""));let s=U.g,r=s&&Si(s),a=s&&t>=0&&Ln()&&Jn(),o=a&&(r==="debt"&&s.q[0].p===t||r==="auc"&&s.a.in.includes(t)&&s.a.by!==t||["roll","buy","end","card"].includes(r)&&s.t===t),l="",c="";if(!go&&U.seats.filter(Boolean).length>1)l=Ge?"\u0646\u0648\u0635\u0651\u0644\u0643 \u0628\u0627\u0644\u062C\u0644\u0633\u0629\u2026":"";else if(!U.on)l=e&&ai==="p"?"\u0646\u062C\u0647\u0651\u0632 \u0645\u0642\u0639\u062F\u0643\u2026":e?"\u0645\u0627 \u0628\u062F\u0623\u062A \u0627\u0644\u0644\u0639\u0628\u0629 \u0644\u0644\u062D\u064A\u0646":`\u0628\u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646\u060C ${U.seats.filter(Boolean).length} \u0645\u0646 4`;else if(nr())l=`\u0641\u0627\u0632 ${sn(s.win)}`;else if(s){let y=(bn?.g??s).t;Jn()?r==="auc"?l=`\u0645\u0632\u0627\u062F \u0639\u0644\u0649 ${Vn(s.a.i)}`:r==="debt"?l=s.q[0].p===t?`\u0639\u0644\u064A\u0643 ${s.q[0].a}${s.q[0].to>=0?` \u0644\u0640 ${sn(s.q[0].to)}`:" \u0644\u0644\u0628\u0646\u0643"}`:`${sn(s.q[0].p)} \u064A\u062F\u0628\u0651\u0631 ${s.q[0].a}`:s.t===t?l=r==="buy"?Vn(s.p[t].s):s.p[t].j&&r==="roll"?"\u0623\u0646\u062A \u0641\u064A \u0627\u0644\u0633\u062C\u0646":s.db&&r==="roll"?"\u062A\u0633\u0627\u0648\u0649 \u0627\u0644\u0646\u0631\u062F\u060C \u0627\u0631\u0645\u0650 \u0645\u0631\u0629 \u062B\u0627\u0646\u064A\u0629":"\u062F\u0648\u0631\u0643":l=`\u062F\u0648\u0631 ${sn(y)}`:l=y===t?"\u062F\u0648\u0631\u0643":`\u062F\u0648\u0631 ${sn(y)}`;let m=((bn?.g??s).ev.length?(bn?.g??s).ev:(bn?.g??s).lg.slice(-1)).map(Mm).filter(Boolean);c=r==="auc"&&Jn()?s.a.by<0?"\u0645\u0627 \u0623\u062D\u062F \u0632\u0627\u064A\u062F \u0644\u0644\u062D\u064A\u0646":`\u0623\u0639\u0644\u0649 \u0645\u0632\u0627\u064A\u062F\u0629 ${s.a.b} \u0645\u0646 ${sn(s.a.by)}`:r==="debt"&&Jn()&&s.q[0].p===t?Ys(s,t)>=s.q[0].a?"\u0628\u0639 \u0628\u064A\u0648\u062A \u0623\u0648 \u0627\u0631\u0647\u0646 \u0623\u0648 \u0627\u0639\u0631\u0636 \u0635\u0641\u0642\u0629 \u0644\u064A\u0646 \u064A\u0643\u062A\u0645\u0644 \u0627\u0644\u0645\u0628\u0644\u063A":"\u0643\u0644 \u0623\u0645\u0644\u0627\u0643\u0643 \u0645\u0627 \u062A\u0643\u0641\u064A":m.at(-1)??"",U.rng&&Jn()&&(c=U.rng.by===Ut&&U.rng.c&&U.rng.x!==null?"\u0646\u0643\u0634\u0641 \u0631\u0642\u0645\u0643\u2026":U.rng.k==="dice"?"\u0627\u0644\u0646\u0631\u062F \u064A\u0644\u0641\u2026":"\u062A\u0646\u0633\u062D\u0628 \u0627\u0644\u0628\u0637\u0627\u0642\u0629\u2026"),we&&re()-we.t>900&&(c="\u0646\u0631\u0633\u0644 \u062D\u0631\u0643\u062A\u0643\u2026")}e&&U.on&&!ho()&&(c="\u0646\u0646\u062A\u0638\u0631 \u0631\u062C\u0648\u0639 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646"),kr("#status",l),kr("#hint",c),document.body.classList.toggle("mine",!!o);let h=s&&t>=0&&Ln()&&s.of.find(y=>y.t===t);Yt("#ask").hidden=!h||ie==="offer",h&&kr("#askText",`${sn(h.f)} \u064A\u0639\u0631\u0636 \u0639\u0644\u064A\u0643 \u0635\u0641\u0642\u0629`);let f=Vc().length+(e?1:0);Yt("#crowd").hidden=!f,kr("#crowd",`\u0636\u064A\u0648\u0641 ${f}`);let u=!!je?.micOn,p=Yt("#mic");p.classList.toggle("on",u),p.setAttribute("aria-pressed",u),kr("#micLabel",u?"\u0627\u0644\u0645\u0627\u064A\u0643 \u0634\u063A\u0651\u0627\u0644":"\u0634\u063A\u0651\u0644 \u0627\u0644\u0645\u0627\u064A\u0643"),p.style.opacity=Ze&&!Ei(Ut)&&Ge?.5:1;let _=je?[...je.links].filter(([y])=>u||rn.get(y)?.mic).map(([,y])=>y.mode):[];kr("#voice",je?.blocked?"":_.includes("relay")?"\u0627\u0644\u0635\u0648\u062A \u0639\u0628\u0631 \u062E\u0627\u062F\u0645 \u0648\u0633\u064A\u0637 (\u062A\u0623\u062E\u064A\u0631 \u0628\u0633\u064A\u0637)":""),Yt("#hear").hidden=!je?.blocked,Ju(),Sm()}function Ju(){let n=U.g,t=xe(),e="";if(Ze&&U.g&&Ln()){if(t<0){let i=mm();i!==void 0&&(e=Vt("sit",`\u0627\u062C\u0644\u0633 \u0645\u0643\u0627\u0646 ${nn(ki(i))}`,"go",` data-p="${i}"`))}else if(!n.p[t].o){let i=Si(n),s=n.p[t],r=n.t===t,a=we||U.rng||!Jn()?" disabled":"";if(Jn()||a)if(i==="debt"&&n.q[0].p===t)e=Ys(n,t)>=n.q[0].a?Sn("auto","\u0628\u0639 \u0648\u0627\u0631\u0647\u0646 \u062A\u0644\u0642\u0627\u0626\u064A\u0627\u064B","go",a):Sn("broke","\u0623\u0639\u0644\u0646 \u0627\u0644\u0625\u0641\u0644\u0627\u0633","go",a);else if(i==="auc"&&Jn()){let o=n.a;o.in.includes(t)&&o.by!==t?e=[1,10,50,100].map(l=>o.b+l).filter((l,c)=>l<=s.c&&(c||o.b<1||s.c<o.b+10)).slice(0,3).map((l,c)=>Sn("bid",`\u0632\u0627\u064A\u062F ${l}`,c?"":"go",` data-n="${l}"${we?" disabled":""}`)).join("")+Sn("pass","\u0627\u0646\u0633\u062D\u0628","",we?" disabled":""):e=`<button disabled>${o.by===t?"\u0623\u0646\u062A \u0627\u0644\u0623\u0639\u0644\u0649":"\u0637\u0644\u0639\u062A \u0645\u0646 \u0627\u0644\u0645\u0632\u0627\u062F"}</button>`}else if(r&&i==="buy"&&Jn()){let o=At[s.s].p;e=Sn("buy",s.c>=o?`\u0627\u0634\u062A\u0631\u0650 \u0628\u0640 ${o}`:`\u064A\u0646\u0642\u0635\u0643 ${o-s.c}`,"go",s.c>=o?a:" disabled")+Sn("skip",n.auc?"\u0644\u0644\u0645\u0632\u0627\u062F":"\u0627\u062A\u0631\u0643\u0647\u0627","",a)+Vt("here","\u0628\u0637\u0627\u0642\u062A\u0647\u0627")}else r&&i==="roll"&&(Jn()||U.rng||we)?e=(s.j&&Jn()&&!U.rng?Sn("bail",`\u0627\u062F\u0641\u0639 ${Qi} \u0648\u0627\u0637\u0644\u0639`,"",s.c>=Qi?a:" disabled")+(s.k.length?Sn("card","\u0627\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0628\u0637\u0627\u0642\u0629","",a):""):"")+Sn("roll",s.j?"\u062C\u0631\u0651\u0628 \u0627\u0644\u062A\u0633\u0627\u0648\u064A":"\u0627\u0631\u0645\u0650 \u0627\u0644\u0646\u0631\u062F","go",a):r&&i==="end"&&Jn()&&(e=Sn("end","\u0623\u0646\u0647\u0650 \u062F\u0648\u0631\u0643","go",a));e+=((e.match(/<button/g)??[]).length>2?'<i class="br"></i>':"")+Vt("trade","\u0635\u0641\u0642\u0629")+Vt("mine","\u0623\u0645\u0644\u0627\u0643\u064A")}}vm("#acts",e)}function Sm(){let n=Yt("#clock"),t=U.g,e=null,i=10;if(Ln()&&(t.a?e=fm():U.opt.turn?e=U.opt.turn*1e3-(re()-Hc):U.opt.time&&(e=U.opt.time*6e4-(U.by===Ut?wi:U.el),i=120)),n.hidden=e===null,e===null)return;let s=Math.max(0,Math.ceil(e/1e3)),r=Zn(`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`);n.textContent!==r&&(n.textContent=r,n.classList.toggle("low",s<i),t.a&&s<=3&&s>0&&t.a.in.includes(xe())&&t.a.by!==xe()&&ze.tick())}var Vp;function Ve(n,t=3200){let e=Yt("#toast");e.textContent=Zn(n),e.classList.add("show"),clearTimeout(Vp),Vp=setTimeout(()=>e.classList.remove("show"),t)}var Ac=()=>`<label class="field"><span>\u0627\u0633\u0645\u0643 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)</span><input id="nm" maxlength="14" autocomplete="nickname" enterkeyhint="done" value="${nn(co)}"></label>`,Rc=(n,t,e,i)=>`<fieldset class="pickone"><legend>${t}</legend><div class="seg" style="--n:${e.length}">${e.map(([s,r])=>`<button role="radio" aria-checked="${i===s}" data-set="${n}" data-v="${s}">${r}</button>`).join("")}</div></fieldset>`,Hp=n=>[n.time?`${n.time} \u062F\u0642\u064A\u0642\u0629`:"\u0628\u062F\u0648\u0646 \u0648\u0642\u062A",n.auc?"\u0627\u0644\u0645\u0632\u0627\u062F \u0645\u0641\u062A\u0648\u062D":"\u0627\u0644\u0645\u0632\u0627\u062F \u0645\u0642\u0641\u0648\u0644",n.turn?`${n.turn} \u062B\u0627\u0646\u064A\u0629 \u0644\u0644\u062F\u0648\u0631`:"\u0627\u0644\u062F\u0648\u0631 \u0628\u062F\u0648\u0646 \u0648\u0642\u062A"].join("\u060C "),Wp=n=>`<div class="seats">${[0,1,2,3].map(t=>{let e=U.seats[t],i=!U.g?.p[t].o&&(!e||n&&ts(e.id)>25e3);return n&&i?`<button class="seat" data-seat="${t}" aria-pressed="${Rs===t}">${zu(t)}${Rs===t?"\u0645\u0643\u0627\u0646\u0643":U.on?"\u0628\u062F\u0644 \u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631":"\u0627\u062C\u0644\u0633 \u0647\u0646\u0627"}</button>`:`<div class="seat taken">${zu(t)}${e?nn(po(e.nm)||(e.id===Ut?"\u0623\u0646\u062A":`\u0644\u0627\u0639\u0628 ${t+1}`)):U.g?.p[t].o?"\u0623\u0641\u0644\u0633":"\u0641\u0627\u0636\u064A"}</div>`}).join("")}</div>`,bm=n=>At[n].k==="land"?Oe[At[n].g].c:At[n].k==="station"?"#2b3f4a":"#5b6472",Gu=(n,t,e="")=>`<button class="lot${n.m[t]?" mo":""}" style="background-color:${bm(t)}" data-lot="${t}"${e}>${Vn(t)}${n.h[t]?` <small>${n.h[t]===5?"\u0641\u0646\u062F\u0642":As(n.h[t],"\u0628\u064A\u062A","\u0628\u064A\u062A\u064A\u0646","\u0628\u064A\u0648\u062A","\u0628\u064A\u062A")}</small>`:n.m[t]?" <small>\u0645\u0631\u0647\u0648\u0646\u0629</small>":""}</button>`,Xp=(n,t)=>At.map((e,i)=>i).filter(e=>n.own[e]===t).sort((e,i)=>(At[e].g??9)-(At[i].g??9)||e-i),tr=0,Yc=0,kc="P",Ce=null,lo=!1,Hr=!1,eM={set:"\u0627\u0644\u0628\u0646\u0627\u0621 \u064A\u062D\u062A\u0627\u062C \u0643\u0644 \u0634\u0648\u0627\u0631\u0639 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629",mort:"\u0641\u0643 \u0631\u0647\u0646 \u0634\u0648\u0627\u0631\u0639 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0623\u0648\u0644",even:"\u0627\u0628\u0646\u0650 \u0628\u0627\u0644\u062A\u0633\u0627\u0648\u064A: \u0643\u0645\u0651\u0644 \u0628\u0627\u0642\u064A \u0634\u0648\u0627\u0631\u0639 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0623\u0648\u0644",bank:"\u062E\u0644\u0635\u062A \u0627\u0644\u0628\u064A\u0648\u062A \u0623\u0648 \u0627\u0644\u0641\u0646\u0627\u062F\u0642 \u0645\u0646 \u0627\u0644\u0628\u0646\u0643",cash:"\u0641\u0644\u0648\u0633\u0643 \u0645\u0627 \u062A\u0643\u0641\u064A \u0644\u0644\u0628\u0646\u0627\u0621"};function nM(n,t){let[e,i]=t===n.f?[n.r,n.g]:[n.g,n.r],s=U.g,r=e.l.reduce((o,l)=>o+(s.m[l]?Zs(l):0),0),a=(o,l)=>`<div class="side"><h3>${o}</h3><div class="lots">${l.l.map(c=>Gu(s,c,' tabindex="-1"')).join("")}${l.c?`<span class="lot lt" style="background:#ffd772">${l.c} \u0646\u0642\u062F</span>`:""}${l.k?`<span class="lot lt" style="background:#9fc5b0">${As(l.k,"\u0628\u0637\u0627\u0642\u0629 \u062E\u0631\u0648\u062C","\u0628\u0637\u0627\u0642\u062A\u064A\u0646 \u062E\u0631\u0648\u062C","\u0628\u0637\u0627\u0642\u0627\u062A","\u0628\u0637\u0627\u0642\u0629")}</span>`:""}</div></div>`;return a("\u062A\u0627\u062E\u0630",e)+a("\u0648\u062A\u0639\u0637\u064A",i)+(r?`<p class="sub">\u0648\u062A\u062F\u0641\u0639 ${r} \u0644\u0644\u0628\u0646\u0643 \u0631\u0633\u0648\u0645 \u0646\u0642\u0644 \u0627\u0644\u0631\u0647\u0646.</p>`:"")}var fo=["home","setup","join","guest"],zc={last:"\u0622\u062E\u0631 \u0648\u0627\u062D\u062F \u0628\u0627\u0642\u064A",time:"\u0627\u0646\u062A\u0647\u0649 \u0627\u0644\u0648\u0642\u062A\u060C \u0648\u0627\u0644\u0641\u0648\u0632 \u0644\u0644\u0623\u063A\u0646\u0649",host:"\u0635\u0627\u062D\u0628 \u0627\u0644\u062C\u0644\u0633\u0629 \u0623\u0646\u0647\u0649 \u0627\u0644\u0644\u0639\u0628\u0629\u060C \u0648\u0627\u0644\u0641\u0648\u0632 \u0644\u0644\u0623\u063A\u0646\u0649"},iM={home(){let n=Qe.get("last"),t=n&&Date.now()-n.t<Wu&&Qe.get("room:"+n.room)?.S,e=Xu(t)&&t.on&&t.g?.ph!=="over";return`<h1>\u062F\u0631\u0628 \u0627\u0644\u0642\u0648\u0627\u0641\u0644</h1><p>\u0627\u0634\u062A\u0631\u0650 \u0634\u0648\u0627\u0631\u0639\u060C \u0627\u0628\u0646\u0650 \u0628\u064A\u0648\u062A \u0648\u0641\u0646\u0627\u062F\u0642\u060C \u0648\u0641\u0627\u0648\u0636 \u0631\u0628\u0639\u0643 \u0628\u0627\u0644\u0635\u0648\u062A. \u0623\u0631\u0628\u0639 \u0644\u0627\u0639\u0628\u064A\u0646 \u0628\u0631\u0627\u0628\u0637 \u0648\u0627\u062D\u062F\u060C \u0648\u0627\u0644\u0645\u0642\u0627\u0639\u062F \u0627\u0644\u0641\u0627\u0636\u064A\u0629 \u064A\u0644\u0639\u0628\u0647\u0627 \u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631.</p>${oM()}<div class="row">${Vt("setup","\u0627\u0628\u062F\u0623 \u062C\u0644\u0633\u0629","main")}${e?Vt("resume","\u0627\u0631\u062C\u0639 \u0644\u062C\u0644\u0633\u062A\u0643"):Vt("tips","\u0643\u064A\u0641 \u0623\u0644\u0639\u0628")}</div><div class="row slim">${jv()?"":Vt("install","\u062D\u0645\u0651\u0644 \u0627\u0644\u0644\u0639\u0628\u0629 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643")}${Xr.length?Vt("games","\u0623\u0644\u0639\u0627\u0628\u0646\u0627","slimb"):""}</div>`},setup:()=>`<h2>\u062C\u0647\u0651\u0632 \u0627\u0644\u062C\u0644\u0633\u0629</h2>${Rc("time","\u0648\u0642\u062A \u0627\u0644\u0645\u0628\u0627\u0631\u0627\u0629",[[0,"\u0628\u062F\u0648\u0646"],[60,"60 \u062F\u0642\u064A\u0642\u0629"],[90,"90 \u062F\u0642\u064A\u0642\u0629"]],Qs.time)}${Rc("auc","\u0627\u0644\u0645\u0632\u0627\u062F",[[1,"\u0645\u0641\u062A\u0648\u062D"],[0,"\u0645\u0642\u0641\u0648\u0644"]],Qs.auc)}${Rc("turn","\u0648\u0642\u062A \u0627\u0644\u062F\u0648\u0631",[[0,"\u0628\u062F\u0648\u0646"],[60,"60 \u062B\u0627\u0646\u064A\u0629"]],Qs.turn)}${Ac()}<div class="row">${Vt("new","\u0627\u0641\u062A\u062D \u0627\u0644\u062C\u0644\u0633\u0629","main")}${Vt("home","\u0631\u062C\u0648\u0639")}</div>`,install:()=>`<h2>\u062D\u0645\u0651\u0644 \u0627\u0644\u0644\u0639\u0628\u0629 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643</h2><p>${Qv()}</p><div class="row">${Vt("close","\u0631\u062C\u0648\u0639")}</div>`,games:()=>`<h2>\u0623\u0644\u0639\u0627\u0628\u0646\u0627</h2><div class="list">${Xr.map((n,t)=>`<button data-game="${t}">${nn(n.n)}</button>`).join("")}${Vt("close","\u0631\u062C\u0648\u0639")}</div>`,invite(){let n=(e,i)=>`<div class="row">${Vt("share"+e,"\u0623\u0631\u0633\u0644",i)}${Vt("copy"+e,"\u0627\u0646\u0633\u062E")}${Vt("qr"+e,"QR","slimb")}</div>`,t=!Lu();return`<h2>${U.on?"\u0627\u062F\u0639\u064F \u0646\u0627\u0633":"\u0623\u0631\u0633\u0644 \u0627\u0644\u0631\u0627\u0628\u0637 \u0644\u0644\u0627\u0639\u0628\u064A\u0646"}</h2><p class="sub">${Hp(U.opt)}</p>${U.on?"":Wp(!1)}${t?`<div class="inv"><b>\u0631\u0627\u0628\u0637 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646</b><span>${U.on?"\u0627\u0644\u0644\u064A \u064A\u0641\u062A\u062D\u0647 \u064A\u0627\u062E\u0630 \u0645\u0642\u0639\u062F \u0645\u0646 \u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631 \u0628\u0623\u0645\u0644\u0627\u0643\u0647":"\u0643\u0644 \u0648\u0627\u062D\u062F \u064A\u0641\u062A\u062D\u0647 \u064A\u0627\u062E\u0630 \u0645\u0642\u0639\u062F"}</span>${n("P","main")}</div>`:""}<div class="inv"><b>\u0631\u0627\u0628\u0637 \u0627\u0644\u0636\u064A\u0648\u0641</b><span>\u064A\u0634\u0648\u0641\u0648\u0646 \u0627\u0644\u0644\u0639\u0628 \u0648\u064A\u062A\u0643\u0644\u0645\u0648\u0646 \u0645\u0639\u0643\u0645\u060C \u0648\u0645\u0627 \u064A\u0644\u0639\u0628\u0648\u0646</span>${n("G",t?"":"main")}</div>${wn()&&!U.on?`<div class="row slim">${Vt("startNow",U.seats.filter(Boolean).length<2?"\u0627\u0628\u062F\u0623 \u0636\u062F \u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631":"\u0627\u0628\u062F\u0623 \u0628\u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646 \u0627\u0644\u0645\u0648\u062C\u0648\u062F\u064A\u0646")}</div>`:""}${U.on||Be?`<div class="row slim">${Vt("close","\u0631\u062C\u0648\u0639 \u0644\u0644\u0639\u0628\u0629")}</div>`:""}`},qr:()=>`<h2>${kc==="P"?"\u0631\u0627\u0628\u0637 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646":"\u0631\u0627\u0628\u0637 \u0627\u0644\u0636\u064A\u0648\u0641"}</h2><p class="sub">\u064A\u0648\u062C\u0651\u0647 \u0643\u0627\u0645\u064A\u0631\u0627 \u062C\u0648\u0627\u0644\u0647 \u0639\u0644\u0649 \u0627\u0644\u0631\u0645\u0632 \u0648\u062A\u0641\u062A\u062D \u0627\u0644\u0644\u0639\u0628\u0629 \u0639\u0646\u062F\u0647.</p><div class="qr">${sM(kc==="P"?Du():Nu())}</div><div class="row">${Vt("close","\u0631\u062C\u0648\u0639","main")}</div>`,tips:()=>`<h2>\u0643\u064A\u0641 \u0623\u0644\u0639\u0628</h2><ol class="tips"><li><b>\u0627\u0644\u062F\u0648\u0631:</b> \u0627\u0631\u0645\u0650 \u0627\u0644\u0646\u0631\u062F\u064A\u0646 \u0648\u0627\u0645\u0634\u0650. \u062A\u0633\u0627\u0648\u0648\u0627\u061F \u062A\u0644\u0639\u0628 \u0645\u0631\u0629 \u062B\u0627\u0646\u064A\u0629\u060C \u0648\u062B\u0627\u0644\u062B \u062A\u0633\u0627\u0648\u064A \u0648\u0631\u0627 \u0628\u0639\u0636 \u064A\u0648\u062F\u064A\u0643 \u0627\u0644\u0633\u062C\u0646.</li><li><b>\u0627\u0644\u0623\u0631\u0636 \u0627\u0644\u0641\u0627\u0636\u064A\u0629:</b> \u0627\u0634\u062A\u0631\u0647\u0627 \u0628\u0633\u0639\u0631\u0647\u0627\u060C \u0623\u0648 \u062E\u0644\u0647\u0627 \u0644\u0644\u0645\u0632\u0627\u062F \u0648\u0627\u0644\u0643\u0644 \u064A\u0632\u0627\u064A\u062F.</li><li><b>\u0623\u0631\u0636 \u063A\u064A\u0631\u0643:</b> \u062A\u062F\u0641\u0639 \u0625\u064A\u062C\u0627\u0631\u0647\u0627. \u0627\u0644\u0645\u062D\u0637\u0627\u062A 25 \u064850 \u0648100 \u0648200 \u062D\u0633\u0628 \u0627\u0644\u0639\u062F\u062F\u060C \u0648\u0627\u0644\u0634\u0631\u0643\u0629 4 \u0623\u0636\u0639\u0627\u0641 \u0627\u0644\u0646\u0631\u062F\u060C \u0648\u0627\u0644\u062B\u0646\u062A\u064A\u0646 10 \u0623\u0636\u0639\u0627\u0641.</li><li><b>\u0627\u0644\u0628\u0646\u0627\u0621:</b> \u0627\u0645\u0644\u0643 \u0643\u0644 \u0634\u0648\u0627\u0631\u0639 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629\u060C \u0648\u0627\u0628\u0646\u0650 \u0628\u0627\u0644\u062A\u0633\u0627\u0648\u064A 4 \u0628\u064A\u0648\u062A \u062B\u0645 \u0641\u0646\u062F\u0642. \u0639\u0646\u062F \u0627\u0644\u0628\u0646\u0643 32 \u0628\u064A\u062A \u064812 \u0641\u0646\u062F\u0642 \u0628\u0633.</li><li><b>\u0645\u062D\u062A\u0627\u062C \u0641\u0644\u0648\u0633\u061F</b> \u0628\u0639 \u0627\u0644\u0628\u064A\u0648\u062A \u0628\u0646\u0635\u0641 \u0633\u0639\u0631\u0647\u0627\u060C \u0623\u0648 \u0627\u0631\u0647\u0646 \u0627\u0644\u0623\u0631\u0636 \u0648\u0641\u0643\u0647\u0627 \u0628\u0642\u064A\u0645\u062A\u0647\u0627 \u0648\u0632\u064A\u0627\u062F\u0629 10%.</li><li><b>\u0627\u0644\u0633\u062C\u0646:</b> \u062A\u0637\u0644\u0639 \u0628\u062F\u0641\u0639 50\u060C \u0623\u0648 \u0628\u0637\u0627\u0642\u0629\u060C \u0623\u0648 \u062A\u0633\u0627\u0648\u064A \u0627\u0644\u0646\u0631\u062F\u064A\u0646. \u0628\u0639\u062F \u062B\u0627\u0644\u062B \u0645\u062D\u0627\u0648\u0644\u0629 \u062A\u062F\u0641\u0639 \u0648\u062A\u0637\u0644\u0639.</li><li><b>\u0635\u0641\u0642\u0629:</b> \u0641\u064A \u0623\u064A \u0648\u0642\u062A\u060C \u0623\u0631\u0627\u0636\u064A \u0648\u0641\u0644\u0648\u0633 \u0648\u0628\u0637\u0627\u0642\u0627\u062A \u0645\u0646 \u0627\u0644\u0637\u0631\u0641\u064A\u0646.</li><li><b>\u0627\u0644\u0641\u0648\u0632:</b> \u0622\u062E\u0631 \u0648\u0627\u062D\u062F \u0628\u0627\u0642\u064A\u060C \u0623\u0648 \u0627\u0644\u0623\u063A\u0646\u0649 \u0625\u0630\u0627 \u0627\u0646\u062A\u0647\u0649 \u0627\u0644\u0648\u0642\u062A \u0623\u0648 \u0623\u0646\u0647\u0627\u0647\u0627 \u0635\u0627\u062D\u0628 \u0627\u0644\u062C\u0644\u0633\u0629.</li><li><b>\u0627\u0644\u0637\u0627\u0648\u0644\u0629:</b> \u0627\u0636\u063A\u0637 \u0623\u064A \u0645\u0631\u0628\u0639 \u062A\u0634\u0648\u0641 \u0628\u0637\u0627\u0642\u062A\u0647. \u0627\u0633\u062D\u0628 \u0623\u0648 \u0642\u0631\u0651\u0628 \u0628\u0625\u0635\u0628\u0639\u064A\u0646\u060C \u0648\u0632\u0631 \u0627\u0644\u0633\u0647\u0645 \u0627\u0644\u062F\u0627\u0626\u0631\u064A \u062A\u062D\u062A \u064A\u0631\u062C\u0651\u0639\u0647\u0627 \u0644\u0648\u0636\u0639\u0647\u0627.</li><li><b>\u0627\u0644\u0646\u0631\u062F:</b> \u0645\u0627 \u064A\u062A\u062D\u0643\u0645 \u0641\u064A\u0647 \u0623\u062D\u062F. \u0631\u0642\u0645\u0647 \u0645\u0646 \u062C\u0647\u0627\u0632\u064A\u0646\u060C \u0648\u0643\u0644 \u0627\u0644\u0623\u062C\u0647\u0632\u0629 \u062A\u062A\u0623\u0643\u062F \u0645\u0646 \u0627\u0644\u0646\u062A\u064A\u062C\u0629.</li></ol><div class="row">${Vt("tipsOk","\u0641\u0647\u0645\u062A","main")}</div>`,join(){return Lu()&&U.seats.every((t,e)=>_o(e))||U.on&&![0,1,2,3].some(t=>!U.g?.p[t].o&&(!U.seats[t]||ts(U.seats[t].id)>25e3))?`<h2>\u0627\u0644\u0645\u0642\u0627\u0639\u062F \u0645\u0643\u062A\u0645\u0644\u0629</h2><p>\u062A\u0642\u062F\u0631 \u062A\u062F\u062E\u0644 \u0643\u0636\u064A\u0641: \u062A\u0634\u0648\u0641 \u0627\u0644\u0644\u0639\u0628 \u0648\u062A\u062A\u0643\u0644\u0645 \u0645\u0639\u0647\u0645.</p>${Ac()}<div class="row">${Vt("asGuest","\u0627\u062F\u062E\u0644 \u0643\u0636\u064A\u0641","main")}${Vt("fresh","\u0627\u0628\u062F\u0623 \u062C\u0644\u0633\u0629 \u062C\u062F\u064A\u062F\u0629")}</div>`:((Rs===null||U.seats[Rs]||U.g?.p[Rs].o)&&(Rs=[0,1,2,3].find(t=>!U.seats[t]&&!U.g?.p[t].o)??null),`<h2>\u0631\u0628\u0639\u0643 \u064A\u062F\u0639\u0648\u0646\u0643 \u0644\u0644\u0639\u0628</h2><p class="sub">${U.by?Hp(U.opt):"\u0646\u0648\u0635\u0651\u0644\u0643 \u0628\u0627\u0644\u062C\u0644\u0633\u0629\u2026"}</p>${Wp(!0)}${Ac()}<div class="row">${Vt("inMic","\u0627\u062F\u062E\u0644 \u0648\u0643\u0644\u0651\u0645\u0647\u0645","main")}${Vt("inQuiet","\u0627\u062F\u062E\u0644 \u0628\u062F\u0648\u0646 \u0645\u0627\u064A\u0643")}</div>`)},guest:()=>`<h2>\u0623\u0646\u062A \u0645\u062F\u0639\u0648 \u062A\u062D\u0636\u0631 \u0627\u0644\u0644\u0639\u0628\u0629</h2><p>\u062A\u0634\u0648\u0641 \u0627\u0644\u0644\u0639\u0628 \u0648\u062A\u0633\u0645\u0639\u0647\u0645 \u0648\u062A\u062A\u0643\u0644\u0645 \u0645\u0639\u0647\u0645\u060C \u0648\u0645\u0627 \u062A\u0644\u0639\u0628.</p>${Ac()}<div class="row">${Vt("inMic","\u0627\u062F\u062E\u0644 \u0648\u0643\u0644\u0651\u0645\u0647\u0645","main")}${Vt("inQuiet","\u0627\u062F\u062E\u0644 \u0628\u062F\u0648\u0646 \u0645\u0627\u064A\u0643")}</div>`,menu:()=>`<h2>\u062E\u064A\u0627\u0631\u0627\u062A</h2><div class="list">${Vt("invite","\u0627\u062F\u0639\u064F \u0644\u0627\u0639\u0628\u064A\u0646 \u0623\u0648 \u0636\u064A\u0648\u0641")}${Vt("crowdS","\u0627\u0644\u0636\u064A\u0648\u0641 \u0648\u0627\u0644\u0645\u0627\u064A\u0643\u0627\u062A")}${Vt("tips","\u0643\u064A\u0641 \u0623\u0644\u0639\u0628")}${U.g?Vt("logS","\u0633\u062C\u0644 \u0627\u0644\u0644\u0639\u0628 \u0648\u0627\u0644\u0646\u0631\u062F"):""}${Xr.length?Vt("games","\u0623\u0644\u0639\u0627\u0628\u0646\u0627"):""}${wn()&&Ln()?Vt("stopGame",Hr?"\u0645\u062A\u0623\u0643\u062F\u061F \u0627\u0636\u063A\u0637 \u0645\u0631\u0629 \u062B\u0627\u0646\u064A\u0629 \u0648\u062A\u0646\u062A\u0647\u064A \u0627\u0644\u0644\u0639\u0628\u0629":"\u0623\u0646\u0647\u0650 \u0627\u0644\u0644\u0639\u0628\u0629","danger"):""}${Vt("leave",lo?"\u0645\u062A\u0623\u0643\u062F\u061F \u0627\u0636\u063A\u0637 \u0645\u0631\u0629 \u062B\u0627\u0646\u064A\u0629 \u0644\u0644\u062E\u0631\u0648\u062C":"\u0627\u0637\u0644\u0639 \u0645\u0646 \u0627\u0644\u062C\u0644\u0633\u0629","danger")}${Vt("close","\u0631\u062C\u0648\u0639 \u0644\u0644\u0639\u0628\u0629")}</div>`,crowd(){let n=Vc(),t=wn(),e=xe()<0;return`<h2>\u0627\u0644\u0636\u064A\u0648\u0641 \u0648\u0627\u0644\u0645\u0627\u064A\u0643\u0627\u062A</h2>${t?`<div class="row slim">${Vt("openAll",Me.open?"\u0627\u0643\u062A\u0645 \u0643\u0644 \u0627\u0644\u0636\u064A\u0648\u0641":"\u0627\u0641\u062A\u062D \u0645\u0627\u064A\u0643\u0627\u062A \u0627\u0644\u0636\u064A\u0648\u0641",Me.open?"":"main")}</div>`:""}${n.length||e?(e?`<div class="gst"><b>\u0623\u0646\u062A</b><span>${Ei(Ut)?"\u062A\u0642\u062F\u0631 \u062A\u062A\u0643\u0644\u0645":"\u062A\u0633\u0645\u0639 \u0641\u0642\u0637"}</span></div>`:"")+n.map(i=>`<div class="gst"><b>${nn(po(rn.get(i)?.nm??"")||"\u0636\u064A\u0641")}</b><span>${Ei(i)?rn.get(i)?.mic?"\u0645\u0627\u064A\u0643\u0647 \u0634\u063A\u0651\u0627\u0644":"\u0645\u0627\u064A\u0643\u0647 \u0645\u0642\u0641\u0648\u0644":"\u0645\u0643\u062A\u0648\u0645"}</span>${t?`<button data-mute="${nn(i)}">${Me.mute.includes(i)?"\u0627\u0641\u062A\u062D":"\u0627\u0643\u062A\u0645"}</button>`:""}</div>`).join(""):'<p class="sub">\u0645\u0627 \u0641\u064A\u0647 \u0636\u064A\u0648\u0641 \u0627\u0644\u062D\u064A\u0646.</p>'}<p class="sub">\u064A\u062A\u0643\u0644\u0645 ${jp} \u0628\u062D\u062F \u0623\u0642\u0635\u0649\u060C \u0648\u0627\u0644\u0628\u0627\u0642\u064A \u064A\u0633\u0645\u0639\u0648\u0646.</p><div class="row">${Vt("close","\u0631\u062C\u0648\u0639","main")}</div>`},tile(){let n=tr,t=At[n],e=U.g,i=e?e.own[n]:-1,s=xe(),r=i>=0&&i===s&&Ln(),a=["land","station","company"].includes(t.k),o=t.k==="land"?Oe[t.g].ic:t.k==="station"?{7:"plane",17:"train",27:"port",37:"metro"}[n]:t.k==="company"?n===14?"tele":"power":t.k,l=t.p?bm(n):"#d8a63f",c=a?"#fff":"#1b2a25",h=`<header style="background:${l};color:${c}">${Ws(o,c,l)}<div><b>${t.n}</b><span>${t.k==="land"?"\u0645\u062C\u0645\u0648\u0639\u0629 "+Oe[t.g].n:t.k==="station"?"\u0645\u062D\u0637\u0629":t.k==="company"?"\u0634\u0631\u0643\u0629":""}</span></div>${t.p?`<i>${t.p}</i>`:""}</header>`,f=(_,y,m)=>`<dt class="${m?"now":""}">${_}</dt><dd class="${m?"now":""}">${y}</dd>`,u="",p="";if(t.k==="land"){let _=e?.h[n]??0,y=e&&i>=0&&ja(e,n),m=i>=0&&!e.m[n];u=f("\u0627\u0644\u0625\u064A\u062C\u0627\u0631",t.r[0],m&&!_&&!y)+f("\u0645\u0639 \u0643\u0644 \u0634\u0648\u0627\u0631\u0639 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629",t.r[0]*2,m&&!_&&y)+[1,2,3,4].map(g=>f(As(g,"\u0628\u064A\u062A \u0648\u0627\u062D\u062F","\u0628\u064A\u062A\u064A\u0646","\u0628\u064A\u0648\u062A",""),t.r[g],m&&_===g)).join("")+f("\u0641\u0646\u062F\u0642",t.r[5],m&&_===5)+f("\u062A\u0643\u0644\u0641\u0629 \u0627\u0644\u0628\u064A\u062A \u0623\u0648 \u0627\u0644\u0641\u0646\u062F\u0642",Oe[t.g].cost)+f("\u0642\u064A\u0645\u0629 \u0627\u0644\u0631\u0647\u0646",bi(n))}else if(t.k==="station"){let _=i>=0?[7,17,27,37].filter(y=>e.own[y]===i).length:0;u=[1,2,3,4].map(y=>f(As(y,"\u0645\u062D\u0637\u0629 \u0648\u062D\u062F\u0629","\u0645\u062D\u0637\u062A\u064A\u0646","\u0645\u062D\u0637\u0627\u062A",""),25*2**(y-1),_===y&&!e.m[n])).join("")+f("\u0642\u064A\u0645\u0629 \u0627\u0644\u0631\u0647\u0646",bi(n))}else if(t.k==="company"){let _=i>=0?[14,25].filter(y=>e.own[y]===i).length:0;u=f("\u0634\u0631\u0643\u0629 \u0648\u062D\u062F\u0629","4 \u0623\u0636\u0639\u0627\u0641 \u0627\u0644\u0646\u0631\u062F",_===1&&!e.m[n])+f("\u0627\u0644\u0634\u0631\u0643\u062A\u064A\u0646","10 \u0623\u0636\u0639\u0627\u0641 \u0627\u0644\u0646\u0631\u062F",_===2&&!e.m[n])+f("\u0642\u064A\u0645\u0629 \u0627\u0644\u0631\u0647\u0646",bi(n))}else u=`<dt style="grid-column:1/-1">${{start:`\u0643\u0644 \u0645\u0627 \u0645\u0631\u0651\u064A\u062A \u0639\u0644\u064A\u0647\u0627 \u062A\u0627\u062E\u0630 ${Ur}.`,chance:"\u062A\u0646\u0633\u062D\u0628 \u0628\u0637\u0627\u0642\u0629 \u062D\u0638: \u0627\u0646\u062A\u0642\u0627\u0644 \u0623\u0648 \u0631\u0628\u062D \u0623\u0648 \u062E\u0633\u0627\u0631\u0629.",chest:"\u062A\u0646\u0633\u062D\u0628 \u0628\u0637\u0627\u0642\u0629 \u0645\u0646 \u0627\u0644\u0635\u0646\u062F\u0648\u0642.",tax:`\u062A\u062F\u0641\u0639 ${t.a} \u0644\u0644\u0628\u0646\u0643.`,free:"\u0645\u0648\u0642\u0641 \u0645\u062C\u0627\u0646\u064A\u060C \u0645\u0627 \u0641\u064A\u0647 \u0634\u064A.",jail:"\u0625\u0630\u0627 \u0648\u0642\u0641\u062A \u0647\u0646\u0627 \u0628\u0646\u0641\u0633\u0643 \u0641\u0647\u064A \u0632\u064A\u0627\u0631\u0629 \u0641\u0642\u0637.",gojail:"\u062A\u0631\u0648\u062D \u0627\u0644\u0633\u062C\u0646 \u0639\u0644\u0649 \u0637\u0648\u0644 \u0648\u0645\u0627 \u062A\u0627\u062E\u0630 200."}[t.k]}</dt>`;if(r){let _=Qa(e,s,n),y=e.t===s&&["roll","end"].includes(Si(e))&&!U.rng;p=(t.k==="land"&&(!_||_==="cash")?Sn("build",`${e.h[n]===4?"\u0627\u0628\u0646\u0650 \u0641\u0646\u062F\u0642":"\u0627\u0628\u0646\u0650 \u0628\u064A\u062A"} \u0628\u0640 ${Oe[t.g].cost}`,"main",` data-i="${n}"${!_&&y?"":" disabled"}`):"")+(vc(e,s,n)?Sn("sell",`\u0628\u0639 ${e.h[n]===5?"\u0627\u0644\u0641\u0646\u062F\u0642":"\u0628\u064A\u062A"} \u0628\u0640 ${Oe[t.g].cost/2}`,"",` data-i="${n}"`):"")+(Mc(e,s,n)?Sn("mort",`\u0627\u0631\u0647\u0646\u0647\u0627 \u0648\u062E\u0630 ${bi(n)}`,"",` data-i="${n}"`):"")+(e.m[n]?Sn("free",`\u0641\u0643 \u0627\u0644\u0631\u0647\u0646 \u0628\u0640 ${qs(n)}`,"main",` data-i="${n}"${to(e,s,n)?"":" disabled"}`):""),t.k==="land"&&_&&_!=="max"?p+=`</div><p class="sub">${eM[_]}</p><div>`:t.k==="land"&&!_&&!y&&(p+='</div><p class="sub">\u062A\u0628\u0646\u064A \u0641\u064A \u062F\u0648\u0631\u0643.</p><div>')}return`<div class="deed">${h}<dl>${u}</dl></div>${i>=0?`<p>${i===s?"\u0645\u0644\u0643\u0643":`\u0645\u0644\u0643 ${nn(ki(i))}`}${e.m[n]?"\u060C \u0645\u0631\u0647\u0648\u0646\u0629 \u0648\u0645\u0627 \u0639\u0644\u064A\u0647\u0627 \u0625\u064A\u062C\u0627\u0631":""}${e.h[n]?`\u060C \u0639\u0644\u064A\u0647\u0627 ${e.h[n]===5?"\u0641\u0646\u062F\u0642":As(e.h[n],"\u0628\u064A\u062A","\u0628\u064A\u062A\u064A\u0646","\u0628\u064A\u0648\u062A","\u0628\u064A\u062A")}`:""}.</p>`:t.p&&e?"<p>\u0645\u0627 \u0644\u0647\u0627 \u0635\u0627\u062D\u0628.</p>":""}${p?`<div class="row" style="flex-wrap:wrap">${p}</div>`:""}<div class="row slim">${i>=0&&s>=0&&i!==s&&Ln()?Vt("tradeFor","\u0627\u0639\u0631\u0636 \u0635\u0641\u0642\u0629 \u0639\u0644\u064A\u0647\u0627"):""}${Vt("close","\u0631\u062C\u0648\u0639")}</div>`},assets(){let n=U.g,t=Yc,e=xe();if(!n)return`<h2>${nn(sn(t))}</h2><p>\u0645\u0627 \u0628\u062F\u0623\u062A \u0627\u0644\u0644\u0639\u0628\u0629.</p><div class="row">${Vt("close","\u0631\u062C\u0648\u0639")}</div>`;let i=Xp(n,t);return`<h2>${t===e?"\u0623\u0645\u0644\u0627\u0643\u064A":`\u0623\u0645\u0644\u0627\u0643 ${nn(ki(t))}`}</h2><p class="sub">\u0646\u0642\u062F ${n.p[t].c}\u060C \u0648\u0627\u0644\u0645\u062C\u0645\u0648\u0639 \u0645\u0639 \u0627\u0644\u0623\u0645\u0644\u0627\u0643 ${vs(n,t)}${n.p[t].k.length?`\u060C \u0648${As(n.p[t].k.length,"\u0628\u0637\u0627\u0642\u0629 \u062E\u0631\u0648\u062C \u0645\u0646 \u0627\u0644\u0633\u062C\u0646","\u0628\u0637\u0627\u0642\u062A\u064A\u0646 \u062E\u0631\u0648\u062C","\u0628\u0637\u0627\u0642\u0627\u062A","\u0628\u0637\u0627\u0642\u0629")}`:""}.</p>${i.length?`<div class="lots">${i.map(s=>Gu(n,s)).join("")}</div>${t===e?'<p class="sub">\u0627\u0636\u063A\u0637 \u0623\u064A \u0645\u0644\u0643 \u062A\u0628\u0646\u064A \u0623\u0648 \u062A\u0628\u064A\u0639 \u0623\u0648 \u062A\u0631\u0647\u0646.</p>':""}`:"<p>\u0645\u0627 \u0639\u0646\u062F\u0647 \u0623\u0645\u0644\u0627\u0643 \u0644\u0644\u062D\u064A\u0646.</p>"}<p class="sub">\u0628\u0627\u0642\u064A \u0639\u0646\u062F \u0627\u0644\u0628\u0646\u0643 ${Ka(n)} \u0628\u064A\u062A \u0648${Mu(n)} \u0641\u0646\u062F\u0642.</p><div class="row">${t!==e&&e>=0&&Ln()&&!n.p[t].o?Vt("tradeP","\u0627\u0639\u0631\u0636 \u0635\u0641\u0642\u0629","main"):""}${Vt("close","\u0631\u062C\u0648\u0639")}</div>`},trade(){let n=U.g,t=xe();if(!n||!Ce||t<0)return"";let e=Fi(n).filter(a=>a!==t);e.includes(Ce.t)||(Ce.t=e[0]);let i=(a,o,l)=>{let c=Xp(n,o);return l.l=l.l.filter(h=>n.own[h]===o&&!Oi(n,h)),l.k=Math.min(l.k,n.p[o].k.length),`<div class="side"><h3>${a==="g"?"\u062A\u0639\u0637\u064A":"\u062A\u0627\u062E\u0630"}</h3><div class="cash"><span>\u0641\u0644\u0648\u0633</span><button data-cash="${a}" data-n="-50" aria-label="\u0623\u0642\u0644">\u2212</button><input id="c_${a}" inputmode="numeric" value="${Zn(l.c)}" aria-label="\u0641\u0644\u0648\u0633"><button data-cash="${a}" data-n="50" aria-label="\u0623\u0643\u062B\u0631">+</button><span>\u0645\u0646 ${n.p[o].c}</span></div><div class="lots">${c.map(h=>Gu(n,h,` data-side="${a}" aria-pressed="${l.l.includes(h)}"${Oi(n,h)?" disabled":""}`)).join("")||'<span class="sub">\u0628\u062F\u0648\u0646 \u0623\u0645\u0644\u0627\u0643</span>'}${n.p[o].k.length?`<button class="lot lt" style="background:#9fc5b0" data-jail="${a}" aria-pressed="${l.k>0}">\u0628\u0637\u0627\u0642\u0629 \u062E\u0631\u0648\u062C ${l.k?`(${l.k})`:""}</button>`:""}</div></div>`},s={f:t,t:Ce.t,g:Ce.g,r:Ce.r},r=$s(n,s);return`<h2>\u0635\u0641\u0642\u0629</h2>${Rc("tr","\u0645\u0639",e.map(a=>[a,nn(ki(a))]),Ce.t)}${i("g",t,Ce.g)}${i("r",Ce.t,Ce.r)}<p class="sub">${{empty:"\u062D\u0637 \u0634\u064A \u0645\u0646 \u0627\u0644\u0637\u0631\u0641\u064A\u0646.",cashF:"\u0641\u0644\u0648\u0633\u0643 \u0645\u0627 \u062A\u0643\u0641\u064A.",cashT:"\u0641\u0644\u0648\u0633\u0647 \u0645\u0627 \u062A\u0643\u0641\u064A."}[r]??(n.own.some((a,o)=>(a===t||a===Ce.t)&&Oi(n,o))?"\u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0627\u0644\u0644\u064A \u0639\u0644\u064A\u0647\u0627 \u0628\u064A\u0648\u062A \u0645\u0627 \u062A\u062F\u062E\u0644 \u0627\u0644\u0635\u0641\u0642\u0629 \u0644\u064A\u0646 \u062A\u0646\u0628\u0627\u0639 \u0628\u064A\u0648\u062A\u0647\u0627.":"\u062A\u062A\u0646\u0641\u0630 \u0643\u0627\u0645\u0644\u0629 \u0623\u0648\u0644 \u0645\u0627 \u064A\u0648\u0627\u0641\u0642.")}</p><div class="row">${Vt("sendTr","\u0623\u0631\u0633\u0644 \u0627\u0644\u0639\u0631\u0636","main",r?" disabled":"")}${Vt("close","\u0631\u062C\u0648\u0639")}</div>`},offer(){let n=xe(),t=U.g?.of.find(e=>e.t===n);return t?`<h2>\u0639\u0631\u0636 \u0645\u0646 ${nn(ki(t.f))}</h2>${nM(t,n)}<div class="row">${Sn("yes","\u0648\u0627\u0641\u0642","main",` data-id="${t.id}"`)}${Vt("editTr","\u0639\u062F\u0651\u0644")}${Sn("no","\u0627\u0631\u0641\u0636","danger",` data-id="${t.id}"`)}</div><div class="row slim">${Vt("close","\u062E\u0644\u0647 \u0628\u0639\u062F\u064A\u0646")}</div>`:`<h2>\u0627\u0646\u0633\u062D\u0628 \u0627\u0644\u0639\u0631\u0636</h2><div class="row">${Vt("close","\u0631\u062C\u0648\u0639","main")}</div>`},log(){let n=U.fair,t=U.g;return`<h2>\u0633\u062C\u0644 \u0627\u0644\u0644\u0639\u0628 \u0648\u0627\u0644\u0646\u0631\u062F</h2><p class="sub">${Fc?`\u0627\u0646\u062A\u0628\u0647: ${As(Fc,"\u0631\u0645\u064A\u0629 \u0648\u062D\u062F\u0629","\u0631\u0645\u064A\u062A\u064A\u0646","\u0631\u0645\u064A\u0627\u062A","\u0631\u0645\u064A\u0629")} \u0645\u0627 \u0637\u0627\u0628\u0642\u062A.`:"\u0643\u0644 \u0627\u0644\u0631\u0645\u064A\u0627\u062A \u0627\u0644\u0644\u064A \u0634\u0627\u0641\u0647\u0627 \u062C\u0647\u0627\u0632\u0643 \u0645\u0637\u0627\u0628\u0642\u0629."}${n&&!n.solo?` \u0622\u062E\u0631 \u0631\u0642\u0645 \u0645\u0646 \u062C\u0647\u0627\u0632 ${nn(Nc(n.by))} \u0648\u062C\u0647\u0627\u0632 ${nn(Nc(n.w))}.`:""}</p><ul class="log">${[...t?.lg??[]].reverse().map(e=>Mm(e)).filter(Boolean).map(e=>`<li>${nn(e)}</li>`).join("")}</ul><div class="row">${Vt("close","\u0631\u062C\u0648\u0639","main")}</div>`},end(){let n=U.g;if(!n||n.ph!=="over")return"";let t=xe(),e=yo(n);return`<h2>${n.win===t?"\u0641\u0632\u062A":`\u0641\u0627\u0632 ${nn(ki(n.win))}`}</h2><p>${zc[n.why]??zc.last}.</p>${t>=0?lM():""}<ol class="place">${e.map(i=>`<li>${zu(i)}<b>${nn(sn(i))}</b><i>${n.p[i].o?"\u0623\u0641\u0644\u0633":vs(n,i)}</i></li>`).join("")}</ol><div class="row">${t>=0?Vt("again","\u0644\u0639\u0628\u0629 \u062B\u0627\u0646\u064A\u0629","main"):""}${Vt("close","\u0634\u0641 \u0627\u0644\u0644\u0648\u062D\u0629")}</div><div class="row slim">${Vt("shareRes","\u0634\u0627\u0631\u0643 \u0627\u0644\u0646\u062A\u064A\u062C\u0629")}</div>`}};function sM(n){let t=Ep(0,"M");t.addData(n),t.make();let e=t.getModuleCount(),i="";for(let s=0;s<e;s++)for(let r=0;r<e;r++)t.isDark(s,r)&&(i+=`M${r} ${s}h1v1h-1z`);return`<svg viewBox="-3 -3 ${e+6} ${e+6}" role="img" aria-label="\u0631\u0645\u0632 QR \u0644\u0644\u0631\u0627\u0628\u0637" shape-rendering="crispEdges"><rect x="-3" y="-3" width="${e+6}" height="${e+6}" fill="#fff"/><path d="${i}" fill="#12302b"/></svg>`}function Bt(n,t){let e=Yt("#sheet"),i=Yt("#sheetIn"),s=n?iM[n]():"";if(t&&ie===n){if(i._h===s)return;let r=document.activeElement,a=r?.id&&r.tagName==="INPUT"?r.id:null,o=[...i.querySelectorAll("input")].map(h=>[h.id,h.value]),l=a&&r.selectionStart,c=i.scrollTop;i._h=s,i.innerHTML=Lc(s);for(let[h,f]of o)if(h==="nm"||h===a){let u=i.querySelector("#"+h);u&&(u.value=f)}if(a){let h=i.querySelector("#"+a);h?.focus();try{h.setSelectionRange(l,l)}catch{}}return i.scrollTop=c,js()}ie=n,document.body.classList.toggle("home",fo.includes(n)),e.classList.toggle("open",!!n),e.dataset.k=n??"",n&&(i._h=s,i.innerHTML=Lc(s),i.scrollTop=0),Yt("#hud").inert=fo.includes(n),js(),$e&&Hn()}var $p="";function js(){if(!be)return;let n=innerWidth,t=innerHeight,e=n>t,i=document.body.classList.contains("home"),s=ie?Yt("#sheet").offsetHeight:0,r;e?r=i?{t:20,b:20,l:20,r:Yt("#sheet").offsetWidth+20}:{t:12,b:12,l:12,r:(Yt("#hud").offsetWidth||300)+12}:r={t:i?10:Yt("#foe").offsetHeight+6,b:Math.max(i?0:Yt("#dock").offsetHeight+6,[...fo,"invite"].includes(ie)?Math.min(s,t*.62)+6:0),l:2,r:2};let a=JSON.stringify(r);a!==$p&&($p=a,be.setInset(r)),document.documentElement.style.setProperty("--dock",(e?0:Yt("#dock").offsetHeight)+"px"),document.documentElement.style.setProperty("--foe",(e?0:Yt("#foe").offsetHeight)+"px")}async function Vu(n){try{await navigator.clipboard.writeText(n)}catch{let t=Object.assign(document.createElement("textarea"),{value:n});document.body.append(t),t.select(),document.execCommand("copy"),t.remove()}Ve("\u0627\u0646\u062A\u0633\u062E \u0627\u0644\u0631\u0627\u0628\u0637")}async function qp(n){if(navigator.share)try{await navigator.share({url:n})}catch(t){t.name!=="AbortError"&&Vu(n)}else open("https://wa.me/?text="+encodeURIComponent(n),"_blank","noopener")}var wm=null,Yp=()=>{wm=Be,Be="invite",Bt("qr")},Hu=()=>({l:[],c:0,k:0});function Ic(n,t={}){let e=xe();e<0||!Ln()||(Ce={t:n??Fi(U.g).find(i=>i!==e),g:t.g??Hu(),r:t.r??Hu(),re:t.re},Be=null,Bt("trade"))}var Tm={setup(){Bt("setup")},home(){Pc(),Bt("home")},new(){Pc(),Qe.set("opt",Qs),_m("p",!0)},resume(){location.hash=Qe.get("last").room,location.reload()},fresh(){history.replaceState(null,"",location.pathname),location.reload()},invite(){Be="menu",Bt("invite")},crowdS(){Be="menu",Bt("crowd")},logS(){Be="menu",Bt("log")},games(){Be=ie,Bt("games")},tips(){Be=ie==="home"?"home":null,Bt("tips")},tipsOk(){Qe.set("seen",1);let n=Be;Be=null,Bt(n),Bc()},close(){let n=Be==="menu"&&["invite","crowd","log"].includes(ie)?null:Be;Be=ie==="qr"?wm:null,Bt(n),n||Bc()},async install(){if(!Vr)return Pc(),Be=ie,Bt("install");let n=Vr;Vr=null,n.prompt(),(await n.userChoice).outcome!=="accepted"&&(Vr=n),ie==="home"&&Bt("home")},shareP:()=>qp(Du()),copyP:()=>Vu(Du()),shareG:()=>qp(Nu()),copyG:()=>Vu(Nu()),qrP(){kc="P",Yp()},qrG(){kc="G",Yp()},startNow(){oi()&&uo()},inMic:()=>Iu(!0),inQuiet:()=>Iu(!1),asGuest(){ai="v",Iu(!1)},openAll(){wn()&&Zu({open:!Me.open,mute:Me.open?Me.mute:[]})},tradeP(){Ic(Yc)},tradeFor(){Ic(U.g.own[tr],{r:{l:Oi(U.g,tr)?[]:[tr],c:0,k:0}})},sendTr(){let n={t:"offer",to:Ce.t,g:Ce.g,r:Ce.r,re:Ce.re};Bt(null),xo(n),Ve(`\u0627\u0646\u0631\u0633\u0644 \u0627\u0644\u0639\u0631\u0636 \u0644\u0640 ${ki(Ce.t)}`)},editTr(){let n=xe(),t=U.g.of.find(e=>e.t===n);t&&Ic(t.f,{g:{...t.r,l:[...t.r.l]},r:{...t.g,l:[...t.g.l]},re:t.id})},async shareRes(){try{await hM(new File([await Cm()],`darb-${Rm()}.png`,{type:"image/png"}))}catch{Ve("\u0645\u0627 \u0642\u062F\u0631\u0646\u0627 \u0646\u062C\u0647\u0651\u0632 \u0627\u0644\u0635\u0648\u0631\u0629")}},stopGame(){if(!wn()||!Ln())return Bt(null);if(!Hr){Hr=!0,Bt("menu",!0),setTimeout(()=>{Hr=!1,ie==="menu"&&Bt("menu",!0)},4e3);return}if(Hr=!1,!oi())return Ve("\u0646\u062C\u0647\u0651\u0632 \u0627\u0644\u062C\u0644\u0633\u0629. \u062C\u0631\u0651\u0628 \u0628\u0639\u062F \u062B\u0627\u0646\u064A\u062A\u064A\u0646");let n=Ms(U.g,-1,{t:"time"});n&&(n.why="host",Dn({g:n,rng:null}),Bt(null))},again(){wn()?oi()&&uo():Ge?.send("g",{},"g"),Bt(null)},leave(){if(!lo){lo=!0,Bt("menu",!0),setTimeout(()=>{lo=!1,ie==="menu"&&Bt("menu",!0)},4e3);return}Ge?.send("p",{bye:1},"p"),setTimeout(()=>{history.replaceState(null,"",location.pathname),location.reload()},150)}},Em=n=>{let t=n.dataset,e={t:t.a};t.n&&(e.n=+t.n),t.i&&(e.i=+t.i),t.id&&(e.id=+t.id),n.disabled=!0,xo(e)};Yt("#sheet").addEventListener("click",n=>{let t=n.target.closest("button");if(!t)return;let e=t.dataset;if(ze.unlock(),je?.unlock(),e.set)return e.set==="tr"?(Ce.t=+e.v,Ce.r=Hu(),Bt("trade",!0)):(Qs={...Qs,[e.set]:+e.v},Bt("setup",!0));if(e.seat)return Rs=+e.seat,Bt("join",!0);if(e.mute){let i=Me.mute.includes(e.mute);return wn()&&Zu({mute:i?Me.mute.filter(s=>s!==e.mute):[...Me.mute,e.mute]})}if(e.game){location.href=Xr[+e.game].u;return}if(e.side){let i=Ce[e.side],s=+e.lot;return i.l=i.l.includes(s)?i.l.filter(r=>r!==s):[...i.l,s],Bt("trade",!0)}if(e.cash){let i=Ce[e.cash],s=e.cash==="g"?xe():Ce.t;return i.c=Math.max(0,Math.min(U.g.p[s].c,i.c+ +e.n)),document.activeElement?.blur(),Bt("trade",!0)}if(e.jail){let i=Ce[e.jail],s=e.jail==="g"?xe():Ce.t;return i.k=(i.k+1)%(U.g.p[s].k.length+1),Bt("trade",!0)}if(e.lot)return ie==="offer"?void 0:(tr=+e.lot,Be=ie==="assets"?"assets":null,Bt("tile"));if(e.a){Em(t),["yes","no"].includes(e.a)?Bt(null):ie==="tile"&&setTimeout(()=>ie==="tile"&&Bt("tile",!0),wn()?60:700);return}Tm[t.id]?.()});Yt("#sheet").addEventListener("input",n=>{let t=n.target.id.match(/^c_([gr])$/);if(!t)return;let e=t[1]==="g"?xe():Ce.t;Ce[t[1]].c=Math.max(0,Math.min(U.g.p[e].c,parseInt(n.target.value.replace(/[٠-٩]/g,i=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669".indexOf(i)).replace(/\D/g,"")||0,10)))});Yt("#sheet").addEventListener("change",n=>{/^c_[gr]$/.test(n.target.id)&&(n.target.value=Zn(Ce[n.target.id[2]].c),Bt("trade",!0))});Yt("#sheet").addEventListener("keydown",n=>{n.key==="Enter"&&n.target.tagName==="INPUT"&&(n.preventDefault(),n.target.blur())});Yt("#acts").addEventListener("click",n=>{let t=n.target.closest("button");if(!(!t||t.disabled)){if(ze.unlock(),je?.unlock(),t.dataset.a)return Em(t);if(t.id==="trade")return Ic();if(t.id==="mine")return Yc=xe(),Be=null,Bt("assets");if(t.id==="here")return tr=U.g.p[xe()].s,Be=null,Bt("tile");t.id==="sit"&&(Ge?.send("t",{p:+t.dataset.p},"t"),t.disabled=!0)}});Yt("#who").addEventListener("click",n=>{let t=n.target.closest("[data-p]");t&&U.g?(Yc=+t.dataset.p,Be=null,Bt("assets")):t&&wn()&&!U.on&&Bt("invite")});Yt("#pop").onclick=()=>Yt("#pop").classList.remove("show");Yt("#mic").onclick=()=>gm(!je?.micOn);Yt("#flip").onclick=()=>{be.setTop(!be.view.top),Qe.set("top",be.view.top)};Yt("#reset").onclick=()=>be.resetView();Yt("#crowd").onclick=()=>{Be=null,Bt("crowd")};Yt("#see").onclick=()=>Bt("offer");Yt("#menu").onclick=()=>{Be=null,lo=!1,Hr=!1,Bt(ie==="menu"?null:!U.on&&xe()>=0?"invite":nr()?"end":"menu")};Yt("#hear").onclick=()=>{je?.unlock(),Hn()};addEventListener("keydown",n=>{n.key==="Escape"&&ie&&!fo.includes(ie)&&!(ie==="invite"&&!U.on)&&Tm.close()});function rM(n){if(ze.unlock(),je?.unlock(),Yt("#pop").classList.remove("show"),!document.body.classList.contains("home")){if(ie&&!["tile","assets"].includes(ie)){ie==="invite"&&!U.on||(Be=null,Bt(null));return}if(n<0)return ie&&Bt(null);tr=n,Be=null,Bt("tile")}}var $r=[[0,"\u0645\u0628\u062A\u062F\u0626"],[1100,"\u0646\u0634\u064A\u0637"],[1250,"\u0645\u062A\u0645\u0643\u0646"],[1400,"\u062E\u0628\u064A\u0631"],[1600,"\u0623\u0633\u062A\u0627\u0630"],[1800,"\u0623\u0633\u0637\u0648\u0631\u0629"]],Am=1e3,Ku=10,er=n=>$r.reduce((t,[e],i)=>n>=e?i:t,0),Zp={r:1e3,n:0,w:0,l:0,best:1e3,g:{}},se=(n=>n&&[n.r,n.n,n.w,n.l,n.best].every(Number.isFinite)&&n.g&&typeof n.g=="object"?{...Zp,...n}:{...Zp})(Qe.get("rate"));function yo(n){let t=[...(U.out??[]).filter(e=>n.p[e].o),...[0,1,2,3].filter(e=>n.p[e].o&&!(U.out??[]).includes(e))];return[...[0,1,2,3].filter(e=>!n.p[e].o).sort((e,i)=>(i===n.win)-(e===n.win)||vs(n,i)-vs(n,e)),...t.reverse()]}var ju=n=>n.rd>Ku,Zc=()=>$e+":"+U.gm,Qu=n=>U.rt?.[n]??(U.seats[n]?1e3:Am);function tf(n,t,e){let i=yo(n),s=[0,1,2,3].filter(o=>o!==t),r=32/s.length,a=2;for(let o of s)a+=r*((i.indexOf(t)<i.indexOf(o)?1:0)-1/(1+10**((Qu(o)-e)/400)));return Math.max(100,Math.round(e+a))-e}var Jp="";function aM(){let n=U.g,t=xe();if(!n||n.ph!=="over"||!Ze||t<0||!ju(n))return;let e=Zc();if(Jp===e+se.r)return;let i=se.g[e],s=se.r-(i?.d??0),r=tf(n,t,s),a=s+r,o=yo(n)[0]===t?"w":"l";i&&(se[i.x]--,se.n--),se={...se,r:a,n:se.n+1,[o]:se[o]+1,best:Math.max(se.best,a),g:{...se.g,[e]:{d:a-s,x:o}}};let l=Object.keys(se.g);for(let c of l.slice(0,Math.max(0,l.length-80)))delete se.g[c];Qe.set("rate",se),Jp=e+se.r,Ti(!0),Hn(),ie==="end"&&Bt("end",!0),er(a)>er(s)&&!i&&setTimeout(()=>Ve(`\u062A\u0631\u0642\u064A\u062A \u0625\u0644\u0649 \xAB${$r[er(a)][1]}\xBB`,5e3),2600)}function oM(){let n=er(se.r),t=$r[n+1],e=$r[n][0],i=t?Math.round((se.r-e)/(t[0]-e)*100):100;return`<div class="rank"><b>${$r[n][1]}</b><span>${se.r} \u0646\u0642\u0637\u0629</span><i style="--p:${Math.max(3,Math.min(100,i))}%"></i><small>${t?`\u0628\u0627\u0642\u064A ${t[0]-se.r} \u0646\u0642\u0637\u0629 \u0639\u0644\u0649 \xAB${t[1]}\xBB`:"\u0648\u0635\u0644\u062A \u0623\u0639\u0644\u0649 \u0631\u062A\u0628\u0629"}${se.n?`\u060C ${se.n===1?"\u0644\u0639\u0628\u062A \u0644\u0639\u0628\u0629 \u0648\u062D\u062F\u0629":se.n===2?"\u0644\u0639\u0628\u062A \u0644\u0639\u0628\u062A\u064A\u0646":`\u0644\u0639\u0628\u062A ${se.n} ${se.n<=10?"\u0623\u0644\u0639\u0627\u0628":"\u0644\u0639\u0628\u0629"}`} ${se.w?`\u0648\u0641\u0632\u062A \u0641\u064A ${se.w===1?"\u0648\u062D\u062F\u0629":se.w===2?"\u062B\u0646\u062A\u064A\u0646":se.w}`:"\u0648\u0645\u0627 \u0641\u0632\u062A \u0644\u0644\u062D\u064A\u0646"}`:""}</small></div>`}function lM(){let n=U.g;if(!ju(n))return`<p class="rk">\u0627\u0644\u0644\u0639\u0628\u0629 \u0623\u0642\u0644 \u0645\u0646 ${Ku} \u062C\u0648\u0644\u0627\u062A\u060C \u0645\u0627 \u062A\u0646\u062D\u0633\u0628 \u0641\u064A \u0627\u0644\u062A\u0635\u0646\u064A\u0641.</p>`;let t=se.g[Zc()];if(!t)return"";let e=er(se.r)>er(se.r-t.d);return`<p class="rk">${t.d>=0?"+":"\u2212"}${Math.abs(t.d)} \u0646\u0642\u0637\u0629\u060C \u062A\u0635\u0646\u064A\u0641\u0643 \u0635\u0627\u0631 ${se.r}${e?`\u060C \u0648\u062A\u0631\u0642\u064A\u062A \u0625\u0644\u0649 \xAB${$r[er(se.r)][1]}\xBB`:""}.</p>`}var Rm=()=>{let n=new Date,t=e=>String(e).padStart(2,"0");return`${n.getFullYear()}-${t(n.getMonth()+1)}-${t(n.getDate())}`},cM=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=e,i.src=n});async function Cm(){await Promise.all(["600 60px Plex","400 30px Plex"].map(f=>document.fonts?.load(f,"\u062F\u0631\u0628 \u0661\u0662\u0663 abc")));let n=U.g,t=1080,e=1350,i=Object.assign(document.createElement("canvas"),{width:t,height:e}),s=i.getContext("2d"),r=yo(n),a=xe(),o=ju(n),l=t/2;s.direction="rtl",s.textAlign="center",s.textBaseline="alphabetic",s.fillStyle="#12302b",s.fillRect(0,0,t,e),Oe.forEach((f,u)=>{s.fillStyle=f.c,s.fillRect(u*t/8,0,t/8+1,22),s.fillRect(u*t/8,e-22,t/8+1,22)}),s.fillStyle="#f3e7c9",s.font="600 96px Plex, sans-serif",s.fillText("\u062F\u0631\u0628 \u0627\u0644\u0642\u0648\u0627\u0641\u0644",l,190),s.fillStyle="#ffd772",s.font="600 46px Plex, sans-serif",s.fillText(Zn(`\u0641\u0627\u0632 ${ki(n.win)}`),l,282),s.fillStyle="#b9cdbf",s.font="400 32px Plex, sans-serif",s.fillText(zc[n.why]??zc.last,l,336);let c=400,h=182;for(let[f,u]of r.entries()){let p=c+f*h,_=!!U.seats[u],y=!o||!_?null:u===a?se.g[Zc()]?.d??null:tf(n,u,Qu(u));s.fillStyle=f?"#1a3f38":"#24544a",s.beginPath(),s.roundRect(70,p,t-140,h-22,10),s.fill(),f||(s.strokeStyle="#ffd772",s.lineWidth=4,s.stroke()),s.fillStyle="#f3e7c9",s.font="600 56px Plex, sans-serif",s.textAlign="center",s.fillText(Zn(f+1),t-130,p+100),s.fillStyle=Mi[u],s.beginPath(),s.arc(t-240,p+80,46,0,7),s.fill(),s.strokeStyle="#f3e7c9",s.lineWidth=4,s.stroke();let m=await cM("data:image/svg+xml,"+encodeURIComponent(Ws("p"+u,"#fff",Mi[u],60)));s.drawImage(m,t-270,p+50,60,60),s.textAlign="right",s.fillStyle="#f3e7c9",s.font="600 46px Plex, sans-serif";let g=Zn(ki(u));for(;s.measureText(g).width>420&&g.length>2;)g=g.slice(0,-2)+"\u2026";s.fillText(g,t-312,p+76),s.fillStyle="#b9cdbf",s.font="400 32px Plex, sans-serif",s.fillText(n.p[u].o?"\u0623\u0641\u0644\u0633":Zn(`\u0627\u0644\u062B\u0631\u0648\u0629 ${vs(n,u)}`),t-312,p+128),y!==null&&(s.textAlign="left",s.fillStyle=y>=0?"#9fe0b4":"#ffab94",s.font="600 50px Plex, sans-serif",s.fillText(Zn(`${y>=0?"+":"\u2212"}${Math.abs(y)}`),120,p+88),s.fillStyle="#b9cdbf",s.font="400 28px Plex, sans-serif",s.fillText("\u0646\u0642\u0637\u0629",120,p+128))}return s.textAlign="center",s.fillStyle="#b9cdbf",s.font="400 30px Plex, sans-serif",o||s.fillText(`\u0623\u0642\u0644 \u0645\u0646 ${Zn(Ku)} \u062C\u0648\u0644\u0627\u062A\u060C \u0645\u0627 \u0627\u0646\u062D\u0633\u0628\u062A \u0641\u064A \u0627\u0644\u062A\u0635\u0646\u064A\u0641`,l,c+4*h+26),s.fillStyle="#f3e7c9",s.font="400 34px Plex, sans-serif",s.fillText(Zn(Rm().replaceAll("-","/")),l,e-128),s.direction="ltr",s.fillStyle="#ffd772",s.font="600 34px Plex, sans-serif",s.fillText($u().replace(/^https?:\/\//,""),l,e-76),await new Promise(f=>i.toBlob(f,"image/png"))}async function hM(n){if(navigator.canShare?.({files:[n]}))try{await navigator.share({files:[n],title:"\u062F\u0631\u0628 \u0627\u0644\u0642\u0648\u0627\u0641\u0644"});return}catch(e){if(e.name==="AbortError")return}let t=Object.assign(document.createElement("a"),{href:URL.createObjectURL(n),download:n.name});document.body.append(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3),Ve("\u0627\u0646\u062D\u0641\u0638\u062A \u0627\u0644\u0635\u0648\u0631\u0629 \u0641\u064A \u0627\u0644\u062A\u0646\u0632\u064A\u0644\u0627\u062A")}var Pm=()=>{let n=location.hash.match(/^#(g-)?([2-9a-hjkmnp-z]{8,16})$/);return n&&{room:n[2],k:n[1]?"v":"p"}};(async()=>{let n=/[?&][rg]=/.test(location.search);location.search&&history.replaceState(null,"",location.pathname+(n?"":location.hash)),be=await ip(Yt("#board"),{onTap:rM,light:li.light,onView({off:e,top:i}){Yt("#reset").classList.toggle("show",e&&!!$e),Yt("#flip").textContent=i?"\u0645\u062C\u0633\u0651\u0645":"\u0645\u0646 \u0641\u0648\u0642"}}),be.view.top=!!Qe.get("top");let t=Pm();t?($e=t.room,_m(t.k)):(be.scenicView(),Bt("home")),addEventListener("resize",()=>setTimeout(js,30)),new ResizeObserver(()=>js()).observe(Yt("#dock")),new ResizeObserver(()=>js()).observe(Yt("#foe")),new ResizeObserver(()=>js()).observe(Yt("#sheet")),be.start(),document.body.classList.add("ready"),n&&Ve("\u0627\u0644\u0631\u0627\u0628\u0637 \u0645\u0646 \u0646\u0633\u062E\u0629 \u0642\u062F\u064A\u0645\u0629. \u0627\u0628\u062F\u0623 \u062C\u0644\u0633\u0629 \u062C\u062F\u064A\u062F\u0629",6e3),Cv(),tM(),document.fonts?.ready.then(js),window.__game={get S(){return U},get V(){return bn},get me(){return Ut},get perm(){return Me},get links(){return go},get sheet(){return ie},get EL(){return wi},set EL(e){wi=e},table:be,peers:rn,boss:ho,amBoss:wn,mySeat:xe,speaks:Ei,guests:Vc,humans:Qp,idle:Jn,send:xo,act:(e,i)=>{let s=Ms(U.g,e,i);return s&&Dn({g:s}),!!s},put:Dn,goneFor:ts,missing:Gr,secrets:ri,cfg:li,phase:()=>U.g&&Si(U.g),get fairBad(){return Fc},show:Bt,canSit:mm,startGame:uo,get RT(){return se},placing:()=>U.g&&yo(U.g),delta:e=>U.g&&tf(U.g,e,Qu(e)),gameKey:Zc,resultImage:Cm}})();})();
